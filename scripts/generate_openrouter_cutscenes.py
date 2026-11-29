#!/usr/bin/env python3
"""
Generates TowerDeChess story cutscenes through OpenRouter's asynchronous Video Generation API
(`POST /api/v1/videos`) from the same shot manifest as the Veo generator (`scripts/veo_shots.json`).

Each shot is rendered image-to-video from its painted keyframe (sent as a public URL to the
repository's `main` branch), then every cutscene is crossfade-stitched with the Veo generator's
ffmpeg pipeline, re-encoded with a bitrate cap and loudness-normalized to match the Prologue.

Defaults target the cheapest OpenRouter model that renders 8-10s 16:9 clips with sound from a start
frame: `x-ai/grok-imagine-video-1.5-lite` at 720p ($0.03/s + $0.01 per start image at time of writing).

Usage:
    export OPENROUTER_API_KEY="sk-or-..."
    python3 scripts/generate_openrouter_cutscenes.py --dry-run          # plan + cost estimate
    python3 scripts/generate_openrouter_cutscenes.py --max-cost 20      # generate + stitch everything
    python3 scripts/generate_openrouter_cutscenes.py --cutscene level_05 --force
    python3 scripts/generate_openrouter_cutscenes.py --shot level05_02_rift --force

Cutscenes whose final MP4 already exists (e.g. the hand-made Prologue) are skipped unless named with
--cutscene or --force is given. Raw shots and job receipts live in `assets/videos/shots/` (git-ignored);
an interrupted run resumes polling its submitted jobs instead of paying for them twice.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_veo_cutscenes import (  # noqa: E402  (shared manifest, prompt & stitch helpers)
    REPO_ROOT,
    SHOTS_OUT_DIR,
    build_full_prompt,
    load_manifest,
    stitch_cutscene,
)

API_BASE = "https://openrouter.ai/api/v1"
DEFAULT_MANIFEST = REPO_ROOT / "scripts" / "veo_shots.json"
DEFAULT_MODEL = "x-ai/grok-imagine-video-1.5-lite"
DEFAULT_KEYFRAME_BASE_URL = "https://raw.githubusercontent.com/wildvegangoose/TowerDefense/main/"
TERMINAL_STATUSES = {"completed", "failed", "cancelled", "expired"}
# Match the Prologue cinematic's measured loudness so every cutscene plays at the same level
LOUDNORM_FILTER = "loudnorm=I=-16:TP=-1.5:LRA=11"
# Generated shots carry fine film grain that balloons file size: downscale to 480p and cap bitrate
# so ~30s cutscenes land near 2.2-2.9 MB (~50 MB total for all 19 cutscenes in the Android AAB)
DEFAULT_VIDEO_MAXRATE = "900k"
DEFAULT_EXPORT_HEIGHT = 480

_print_lock = threading.Lock()
_abort = threading.Event()
# Jobs currently holding budget on the key (OpenRouter reserves an estimate per running job)
_inflight_lock = threading.Lock()
_inflight = 0


def _track_inflight(delta: int) -> int:
    global _inflight
    with _inflight_lock:
        _inflight += delta
        return _inflight


def log(msg: str) -> None:
    with _print_lock:
        print(msg, flush=True)


# ==================== OPENROUTER HTTP ====================


def api_request(method: str, url: str, api_key: str, body: dict | None = None, timeout: int = 120) -> Any:
    if url.startswith("/"):
        url = "https://openrouter.ai" + url
    data = json.dumps(body).encode() if body is not None else None
    headers = {"Authorization": f"Bearer {api_key}"}
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as res:
        raw = res.read()
        ctype = res.headers.get("Content-Type", "")
        return json.loads(raw) if "json" in ctype else raw


def http_error_text(err: urllib.error.HTTPError) -> str:
    try:
        return err.read().decode("utf-8", "replace")[:600]
    except Exception:  # noqa: BLE001
        return str(err)


def fetch_model_info(model: str) -> dict[str, Any]:
    with urllib.request.urlopen(f"{API_BASE}/videos/models", timeout=60) as res:
        models = json.load(res)["data"]
    for m in models:
        if m["id"] == model:
            return m
    raise SystemExit(f"Model '{model}' is not in OpenRouter's video model list.")


def estimate_shot_cost(model_info: dict[str, Any], duration: int, resolution: str, audio: bool) -> float | None:
    """Best-effort USD estimate from the per-second pricing SKUs OpenRouter advertises."""
    skus = {k: float(v) for k, v in (model_info.get("pricing_skus") or {}).items() if v not in (None, "")}
    res = resolution.lower()
    image_fee = skus.get("cents_per_image_input", 0.0) / 100 + skus.get("image_input", 0.0)

    cents_key = f"cents_per_video_output_second_{res}"
    if cents_key in skus:
        return skus[cents_key] / 100 * duration + image_fee
    if "cents_per_second_output" in skus:
        return skus.get(f"cents_per_second_output_{res}", skus["cents_per_second_output"]) / 100 * duration + image_fee

    audio_tag = "with_audio" if audio else "without_audio"
    for key in (
        f"duration_seconds_{audio_tag}_{res}",
        f"duration_seconds_{audio_tag}",
        f"duration_seconds_{res}",
        "duration_seconds",
    ):
        if key in skus:
            return skus[key] * duration + image_fee
    return None


# ==================== SHOT GENERATION ====================


def strip_to_av(src: Path, dst: Path) -> None:
    """Keeps only the first video + audio stream (drops embedded cover-art streams)."""
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy", str(dst)],
        check=True,
    )


def generate_shot(
    shot: dict[str, Any],
    *,
    api_key: str,
    model: str,
    style_bible: str,
    duration: int,
    resolution: str,
    aspect_ratio: str,
    audio: bool,
    keyframe_base_url: str,
    force: bool,
    poll_seconds: int,
) -> tuple[Path | None, float]:
    """Renders one shot to SHOTS_OUT_DIR/<id>.mp4. Returns (path or None, billed USD)."""
    SHOTS_OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = SHOTS_OUT_DIR / f"{shot['id']}.mp4"
    receipt_path = SHOTS_OUT_DIR / f"{shot['id']}.job.json"

    if out_path.exists() and not force:
        log(f"  [skip] {shot['id']} (already rendered)")
        return out_path, 0.0

    receipt: dict[str, Any] = {}
    if receipt_path.exists() and not force:
        receipt = json.loads(receipt_path.read_text())
        if receipt.get("status") in TERMINAL_STATUSES - {"completed"}:
            receipt = {}  # Previous attempt failed: submit a fresh job

    if not receipt.get("id"):
        if _abort.is_set():
            return None, 0.0
        body: dict[str, Any] = {
            "model": model,
            "prompt": build_full_prompt(shot, style_bible),
            "duration": duration,
            "resolution": resolution,
            "aspect_ratio": aspect_ratio,
            "generate_audio": audio,
        }
        if shot.get("keyframe"):
            body["frame_images"] = [
                {
                    "type": "image_url",
                    "image_url": {"url": keyframe_base_url.rstrip("/") + "/" + shot["keyframe"]},
                    "frame_type": "first_frame",
                }
            ]
        budget_waits = 0
        attempt = 0
        while True:
            try:
                submitted = api_request("POST", f"{API_BASE}/videos", api_key, body)
                break
            except urllib.error.HTTPError as err:
                text = http_error_text(err)
                attempt += 1
                if err.code == 429 and attempt < 5:
                    time.sleep(int(err.headers.get("Retry-After") or 10 * attempt))
                    continue
                budget_error = err.code in (402, 403) and "moderation" not in text.lower()
                # Running jobs' cost holds count toward the key limit: wait for them to settle
                if budget_error and _track_inflight(0) > 0 and budget_waits < 40:
                    budget_waits += 1
                    if budget_waits == 1:
                        log(f"  [wait] {shot['id']}: key budget held by running jobs, retrying as they finish")
                    time.sleep(int(err.headers.get("Retry-After") or 20))
                    continue
                if budget_error:
                    _abort.set()  # Genuinely out of budget: stop submitting new jobs
                log(f"  [FAIL] {shot['id']}: submit HTTP {err.code}: {text}")
                return None, 0.0
        receipt = {"id": submitted["id"], "polling_url": submitted["polling_url"], "status": submitted.get("status")}
        receipt_path.write_text(json.dumps(receipt, indent=1))
        log(f"  [submitted] {shot['id']} -> {receipt['id']}")
    else:
        log(f"  [resume] {shot['id']} -> {receipt['id']}")

    # Poll until terminal
    status: dict[str, Any] = receipt
    _track_inflight(+1)
    try:
        while status.get("status") not in TERMINAL_STATUSES:
            time.sleep(poll_seconds)
            try:
                status = api_request("GET", receipt["polling_url"], api_key)
            except urllib.error.HTTPError as err:
                if err.code >= 500 or err.code == 429:
                    continue
                log(f"  [FAIL] {shot['id']}: poll HTTP {err.code}: {http_error_text(err)}")
                return None, 0.0
            except urllib.error.URLError:
                continue
    finally:
        _track_inflight(-1)
    receipt.update({k: status.get(k) for k in ("status", "usage", "error", "unsigned_urls")})
    receipt_path.write_text(json.dumps(receipt, indent=1))

    if status["status"] != "completed":
        log(f"  [FAIL] {shot['id']}: job {status['status']}: {status.get('error')}")
        return None, 0.0

    cost = float((status.get("usage") or {}).get("cost") or 0.0)
    content_url = (status.get("unsigned_urls") or [f"/api/v1/videos/{receipt['id']}/content?index=0"])[0]
    for attempt in range(6):
        try:
            payload = api_request("GET", content_url, api_key, timeout=600)
            break
        except urllib.error.HTTPError as err:
            if attempt < 5 and (err.code == 409 or err.code >= 500):
                time.sleep(5 * (attempt + 1))
                continue
            log(f"  [FAIL] {shot['id']}: download HTTP {err.code}: {http_error_text(err)}")
            return None, cost
    with tempfile.TemporaryDirectory() as tmp:
        raw_path = Path(tmp) / "raw.mp4"
        raw_path.write_bytes(payload)
        strip_to_av(raw_path, out_path)
    log(f"  [done] {shot['id']} (${cost:.2f})")
    return out_path, cost


def finalize_web_encode(src: Path, dst: Path, maxrate: str, export_height: int = DEFAULT_EXPORT_HEIGHT) -> None:
    """Mobile-optimized 480p bitrate-capped H.264 + loudness-normalized AAC, faststart for streaming playback."""
    bufsize = f"{int(maxrate.rstrip('kK')) * 2}k" if maxrate.lower().endswith("k") else maxrate
    has_audio = bool(
        subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", str(src)],
            capture_output=True, text=True,
        ).stdout.strip()
    )
    audio_args = (
        ["-map", "0:a:0", "-af", LOUDNORM_FILTER, "-ar", "48000", "-c:a", "aac", "-b:a", "96k"] if has_audio else ["-an"]
    )
    vf_args = ["-vf", f"scale=-2:{export_height}:flags=lanczos,fps=24,format=yuv420p"] if export_height > 0 else []
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-map", "0:v:0",
            *vf_args,
            "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p", "-preset", "slow",
            "-crf", "27", "-maxrate", maxrate, "-bufsize", bufsize,
            *audio_args, "-movflags", "+faststart", str(dst),
        ],
        check=True,
    )


def stitch_and_finalize(shot_paths: list[Path], out_path: Path, crossfade: float, maxrate: str) -> None:
    # Intermediate lives in the (git-ignored) shots folder: the Veo stitcher reports repo-relative paths
    stitched = SHOTS_OUT_DIR / f"{out_path.stem}.stitched.mp4"
    try:
        stitch_cutscene(shot_paths, stitched, crossfade=crossfade)
        finalize_web_encode(stitched, out_path, maxrate)
    finally:
        stitched.unlink(missing_ok=True)
    size_mb = out_path.stat().st_size / (1024 * 1024)
    log(f"  => {out_path.relative_to(REPO_ROOT)} ({size_mb:.2f} MB, {maxrate} cap, loudness-normalized)")


# ==================== CLI ====================


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--manifest", type=Path, default=DEFAULT_MANIFEST)
    p.add_argument("--model", default=DEFAULT_MODEL, help=f"OpenRouter video model (default: {DEFAULT_MODEL})")
    p.add_argument("--resolution", default="720p")
    p.add_argument("--aspect-ratio", default="16:9")
    p.add_argument("--duration", type=int, default=None, help="Override every shot's duration_seconds")
    p.add_argument("--no-audio", action="store_true", help="Render silent shots")
    p.add_argument("--cutscene", action="append", default=[], help="Only these cutscene ids (repeatable)")
    p.add_argument("--shot", action="append", default=[], help="Only these shot ids (repeatable)")
    p.add_argument("--force", action="store_true", help="Re-render shots and cutscenes that already exist")
    p.add_argument("--no-stitch", action="store_true", help="Render shots only")
    p.add_argument("--video-maxrate", default=DEFAULT_VIDEO_MAXRATE,
                   help=f"H.264 bitrate cap for stitched cutscenes (default: {DEFAULT_VIDEO_MAXRATE})")
    p.add_argument("--concurrency", type=int, default=3,
                   help="Parallel video jobs (default: 3). Each running job holds an estimated cost against "
                        "your key limit until it finishes, so keep this low on budget-limited keys")
    p.add_argument("--poll-seconds", type=int, default=15)
    p.add_argument("--max-cost", type=float, default=None, help="Abort before submitting if the estimate exceeds this USD")
    p.add_argument("--keyframe-base-url", default=DEFAULT_KEYFRAME_BASE_URL,
                   help="Public base URL that serves the repo's assets/scenes keyframes")
    p.add_argument("--dry-run", action="store_true", help="Print the plan and cost estimate only")
    return p.parse_args()


def main() -> None:
    args = parse_args()
    manifest = load_manifest(args.manifest)
    style_bible = manifest["style_bible"]
    audio = not args.no_audio

    # Choose cutscenes: skip ones that already have a final video unless explicitly requested
    selected = []
    for cs in manifest["cutscenes"]:
        if args.cutscene and cs["id"] not in args.cutscene:
            continue
        if args.shot and not any(s["id"] in args.shot for s in cs["shots"]):
            continue
        final_out = REPO_ROOT / cs["output_file"]
        if final_out.exists() and not (args.force or cs["id"] in args.cutscene or args.shot):
            print(f"[skip] {cs['id']}: {cs['output_file']} already exists (use --cutscene {cs['id']} or --force)")
            continue
        selected.append(cs)

    jobs: list[tuple[dict, dict, int]] = []
    for cs in selected:
        for shot in cs["shots"]:
            if args.shot and shot["id"] not in args.shot:
                continue
            duration = args.duration or int(shot.get("duration_seconds", 8))
            pending = args.force or not (SHOTS_OUT_DIR / f"{shot['id']}.mp4").exists()
            jobs.append((cs, shot, duration if pending else 0))

    model_info = fetch_model_info(args.model)
    for _, shot, duration in jobs:
        d = duration or int(shot.get("duration_seconds", 8))
        for field, allowed in (
            ("duration", model_info.get("supported_durations")),
            ("resolution", model_info.get("supported_resolutions")),
            ("aspect_ratio", model_info.get("supported_aspect_ratios")),
        ):
            value = {"duration": d, "resolution": args.resolution, "aspect_ratio": args.aspect_ratio}[field]
            if allowed and value not in allowed:
                raise SystemExit(f"{args.model} does not support {field}={value} (allowed: {allowed})")

    to_render = [(cs, shot, d) for cs, shot, d in jobs if d]
    per_shot = [estimate_shot_cost(model_info, d, args.resolution, audio) for _, _, d in to_render]
    estimate = sum(c for c in per_shot if c is not None) if all(c is not None for c in per_shot) else None

    print(f"Model      : {args.model} @ {args.resolution} {args.aspect_ratio}, audio={'on' if audio else 'off'}")
    print(f"Cutscenes  : {len(selected)} -> {', '.join(cs['id'] for cs in selected) or '(none)'}")
    print(f"Shots      : {len(to_render)} to render, {len(jobs) - len(to_render)} already rendered")
    print(f"Estimate   : {'$%.2f' % estimate if estimate is not None else 'unknown (no matching pricing SKU)'}")

    if args.dry_run:
        for cs, shot, d in to_render:
            print(f"  - {cs['id']:<10} {shot['id']:<32} {d}s  keyframe={shot.get('keyframe')}")
        return
    if args.max_cost is not None and (estimate is None or estimate > args.max_cost):
        raise SystemExit(f"Estimated cost {estimate} exceeds --max-cost {args.max_cost}; nothing submitted.")

    api_key = os.environ.get("OPENROUTER_API_KEY")
    if not api_key:
        raise SystemExit("Set OPENROUTER_API_KEY to your OpenRouter API key.")
    if not args.no_stitch and not shutil.which("ffmpeg"):
        raise SystemExit("ffmpeg is required to stitch cutscenes (or pass --no-stitch).")

    results: dict[str, Path | None] = {}
    total_cost = 0.0
    with ThreadPoolExecutor(max_workers=max(1, args.concurrency)) as pool:
        futures = {
            pool.submit(
                generate_shot,
                shot,
                api_key=api_key,
                model=args.model,
                style_bible=style_bible,
                duration=d or int(shot.get("duration_seconds", 8)),
                resolution=args.resolution,
                aspect_ratio=args.aspect_ratio,
                audio=audio,
                keyframe_base_url=args.keyframe_base_url,
                force=args.force,
                poll_seconds=args.poll_seconds,
            ): shot["id"]
            for _, shot, d in jobs
        }
        for fut in as_completed(futures):
            path, cost = fut.result()
            results[futures[fut]] = path
            total_cost += cost

    print(f"\nBilled this run: ${total_cost:.2f}")
    failed = [sid for sid, p in results.items() if p is None]
    if failed:
        print(f"Failed shots ({len(failed)}): {', '.join(sorted(failed))} — rerun to retry; finished shots are kept.")

    if args.no_stitch:
        return
    for cs in selected:
        shot_paths = [results.get(s["id"]) or (SHOTS_OUT_DIR / f"{s['id']}.mp4") for s in cs["shots"]]
        if not all(p.exists() for p in shot_paths):
            print(f"[skip stitch] {cs['id']}: missing shots")
            continue
        print(f"Stitching {cs['id']} ({len(shot_paths)} shots)")
        stitch_and_finalize(
            shot_paths, REPO_ROOT / cs["output_file"], float(cs.get("crossfade_seconds", 0.6)), args.video_maxrate
        )


if __name__ == "__main__":
    main()

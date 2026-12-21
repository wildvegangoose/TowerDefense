/**
 * Narrative Lore, Villains, Enemy Bestiary, Level Dispatches & Cutscenes
 * for TowerDeChess: "The Shattered Crown".
 *
 * Every campaign level (Levels 1-18) plus the Epilogue has its own ~30-second
 * cinematic synced shot-for-shot to `assets/videos/<id>.mp4` via `videoStart`
 * cues, with painted slides retained as fallback.
 */

export const CUTSCENES = {
  "prologue": {
    "id": "prologue",
    "levelId": 1,
    "chapter": 1,
    "title": "The Broken Promise",
    "chapterLabel": "LEVEL 1 • PROLOGUE",
    "unlockLevel": 1,
    "musicMode": "prep",
    "particleTheme": "gold",
    "thumbScene": "scene_prologue_1",
    "summary": "Two kingdoms shared one board in peace until King Malakor smashed his crown, leaving a line of ordinary Pawns to hold back the fire.",
    "slides": [
      {
        "scene": "scene_prologue_1",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE STORY BEGINS",
        "caption": "For generations, White and Black shared one sunlit board in peace — two brothers ruling side by side, bound by honor and fair play."
      },
      {
        "scene": "scene_prologue_2",
        "duration": 8.5,
        "videoStart": 10.08,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "MALAKOR",
        "caption": "\"I am done playing by your rules, brother!\" Smashing his own crown into the stone, Malakor tore open the fire beneath the world."
      },
      {
        "scene": "scene_prologue_1",
        "duration": 7.0,
        "videoStart": 20.12,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "THE FIRST LINE",
        "caption": "The great lords scattered in the panic. Tonight, only a quiet line of ordinary Pawns stands between the fire and everyone they love."
      }
    ],
    "video": "prologue"
  },
  "level_02": {
    "id": "level_02",
    "levelId": 2,
    "chapter": 1,
    "title": "The Knight's Leap",
    "chapterLabel": "LEVEL 2 • THE HIGHLAND ROADS",
    "unlockLevel": 2,
    "musicMode": "prep",
    "particleTheme": "gold",
    "thumbScene": "scene_level_02",
    "summary": "After the Pawns hold the border overnight, dark riders pour into the autumn valley until Captain Rowan and the White Knights leap to the rescue.",
    "slides": [
      {
        "scene": "scene_level_02",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "MORNING AFTER",
        "caption": "The Pawns bought the kingdom one more sunrise. Down in the autumn valley, quiet stone roads tremble under the sound of approaching hooves."
      },
      {
        "scene": "scene_prologue_2",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "CAPTAIN ROWAN",
        "caption": "\"They're cutting straight for the villages!\" Dark horsemen tear through the winding pass — far too fast for foot soldiers to catch."
      },
      {
        "scene": "scene_level_02",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "CAPTAIN ROWAN",
        "caption": "\"Hold on! We're coming!\" High on the marble cliffs, Rowan and the White Knights sound the horn and spur their horses toward the edge."
      },
      {
        "scene": "scene_level_02",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "THE HIGHLAND STAND",
        "caption": "Leaping clean over the canyon wall, the Knights slam down between the two roads. Nobody gets past this ridge today."
      }
    ],
    "video": "level_02"
  },
  "level_03": {
    "id": "level_03",
    "levelId": 3,
    "chapter": 1,
    "title": "Light on the Stairs",
    "chapterLabel": "LEVEL 3 • THE MISTY SANCTUARY",
    "unlockLevel": 3,
    "musicMode": "prep",
    "particleTheme": "gold",
    "thumbScene": "scene_level_03",
    "summary": "Hooded healers climb the misty mountain steps using red lanterns to mend the enemy, forcing Sister Elena and the White Bishops to enter the fight.",
    "slides": [
      {
        "scene": "scene_level_03",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE MOUNTAIN STEPS",
        "caption": "High above the valley, cold mist wraps around the temple stairs — a place of quiet prayer that has never known war."
      },
      {
        "scene": "scene_level_03",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "SISTER ELENA",
        "caption": "\"Look at their lanterns... they won't let the fallen rest.\" Hooded strangers climb the steps, using dark red fire to stitch shattered enemies back together."
      },
      {
        "scene": "scene_level_03",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "SISTER ELENA",
        "caption": "\"We swore never to take up swords — so we will fight with light.\" Stepping onto the sunlit landings, the Bishops raise their staves."
      },
      {
        "scene": "scene_level_03",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "SISTER ELENA",
        "caption": "Golden beams slice cleanly through the fog, breaking the dark spell down every diagonal step. The sanctuary will not fall."
      }
    ],
    "video": "level_03"
  },
  "level_04": {
    "id": "level_04",
    "levelId": 4,
    "chapter": 1,
    "title": "Thunder on the Road",
    "chapterLabel": "LEVEL 4 • THE GREAT AVENUE",
    "unlockLevel": 4,
    "musicMode": "battle",
    "particleTheme": "gold",
    "thumbScene": "scene_level_04",
    "summary": "Giant iron golems march down the main avenue toward the city until old Master Torin awakens the stone Rook towers to meet iron with cannon fire.",
    "slides": [
      {
        "scene": "scene_level_04",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE CITY ROAD",
        "caption": "Beyond the mountain stairs, the wide stone avenue leads straight to the heart of the city. Autumn leaves drift over an eerie silence."
      },
      {
        "scene": "scene_level_04",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "SCOUT ON THE WALL",
        "caption": "\"Nothing we throw can dent them!\" Towering iron giants stomp down the avenue, cracking the paving stones and shrugging off every arrow."
      },
      {
        "scene": "scene_level_04",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "MASTER TORIN",
        "caption": "\"Then let's give them something their size!\" Old Torin unlocks the heavy Rook towers and rolls them straight onto the road, cannons loaded."
      },
      {
        "scene": "scene_level_04",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "MASTER TORIN",
        "caption": "Thunder rolls down the long straight avenue as the Rooks open fire — proving that these city walls still have teeth."
      }
    ],
    "video": "level_04"
  },
  "level_05": {
    "id": "level_05",
    "levelId": 5,
    "chapter": 1,
    "title": "The Queen Steps Forward",
    "chapterLabel": "LEVEL 5 • THE SPIRAL COURT",
    "unlockLevel": 5,
    "musicMode": "battle",
    "particleTheme": "gold",
    "thumbScene": "scene_level_05",
    "summary": "Under driving rain, the enemy surrounds the inner courtyard — so Queen Isolde walks straight to the center to draw the storm onto herself.",
    "slides": [
      {
        "scene": "scene_level_05",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "NIGHTFALL",
        "caption": "Cold rain pours over the Spiral Court. Exhausted defenders watch from the windows as dark torches coil closer from every side."
      },
      {
        "scene": "scene_level_05",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "CITY GUARD",
        "caption": "\"We're surrounded! There are too many lanes to guard!\" Footmen, giants, and red-lantern healers press inward, trapping the wounded inside."
      },
      {
        "scene": "scene_level_05",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "QUEEN ISOLDE",
        "caption": "\"You are not alone.\" Stepping calmly into the center of the rain, Queen Isolde lifts her crown, turning the whole courtyard bright as day."
      },
      {
        "scene": "scene_level_05",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "QUEEN ISOLDE",
        "caption": "\"Every road leads to me now.\" Golden lightning arcs outward in all eight directions — breaking the ring before it can close."
      }
    ],
    "video": "level_05"
  },
  "level_06": {
    "id": "level_06",
    "levelId": 6,
    "chapter": 1,
    "title": "The Friend Who Broke His Vow",
    "chapterLabel": "LEVEL 6 • CHAPTER I FINALE",
    "unlockLevel": 6,
    "musicMode": "boss",
    "particleTheme": "ember",
    "thumbScene": "scene_level_06",
    "summary": "Vaelor — once King Aldric's closest friend — smashes through the palace gate in the storm, forcing the King to leave his throne and stand with his people.",
    "slides": [
      {
        "scene": "scene_level_06",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE CITADEL GATE",
        "caption": "Five battles in five days, and the storm still rages. Lightning cracks above the palace gate as the outer stone finally gives way."
      },
      {
        "scene": "scene_level_06",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "VAELOR",
        "caption": "\"Your rules made you soft, Aldric!\" Vaelor — once the King's own best friend and guard captain — smashes through the arch with a burning sword."
      },
      {
        "scene": "scene_level_06",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "KING ALDRIC",
        "caption": "\"I will not hide behind my people while they bleed for me.\" Leaving the throne behind, King Aldric steps into the rain and raises his golden light."
      },
      {
        "scene": "scene_level_06",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "KING ALDRIC",
        "caption": "\"Stand with me, friends — one last time for home!\" With the King beside them, every defender shines brighter against Vaelor's assault."
      }
    ],
    "video": "level_06"
  },
  "chapter2": {
    "id": "chapter2",
    "levelId": 7,
    "chapter": 2,
    "title": "Into the Cold",
    "chapterLabel": "LEVEL 7 • CHAPTER II OPENING",
    "unlockLevel": 7,
    "musicMode": "prep",
    "particleTheme": "snow",
    "thumbScene": "scene_chapter2_1",
    "summary": "Vaelor is defeated, but the march north into the frozen wastes begins — where grieving healer Malyss waits and a mysterious blue crystal wakes beneath the ice.",
    "slides": [
      {
        "scene": "scene_chapter2_1",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE MARCH NORTH",
        "caption": "The city survived, yet Aldric finds no joy in defeating an old friend. To end this war for good, the army marches north into the endless ice."
      },
      {
        "scene": "scene_chapter2_1",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "MALYSS",
        "caption": "\"I will never watch another soldier die.\" Through the blizzard strides Malyss, a grieving healer using stolen red fire to keep her fallen army walking."
      },
      {
        "scene": "scene_chapter2_2",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "QUEEN ISOLDE",
        "caption": "\"What is that beneath the snow?\" As the glacier cracks, a glowing blue crystal rises from the ice — a quiet ancient guardian older than the kingdom."
      },
      {
        "scene": "scene_chapter2_2",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "NEW HOPE",
        "caption": "Cool blue waves ripple out from the Frost Obelisk, slowing the relentless enemy march. For the first time in days, the soldiers breathe again."
      }
    ],
    "video": "chapter2"
  },
  "level_08": {
    "id": "level_08",
    "levelId": 8,
    "chapter": 2,
    "title": "Narrow Ledges",
    "chapterLabel": "LEVEL 8 • THE FROZEN PASS",
    "unlockLevel": 8,
    "musicMode": "prep",
    "particleTheme": "snow",
    "thumbScene": "scene_level_08",
    "summary": "Deep inside an icy canyon, the Frost Obelisk slows Malyss's heavy column at the tight bends so Master Torin's cannons can hold the cliffs.",
    "slides": [
      {
        "scene": "scene_level_08",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE ICE CANYON",
        "caption": "The path winds down narrow snow-covered ledges above a sheer drop. Every step is freezing, and the wind cuts straight through armor."
      },
      {
        "scene": "scene_level_08",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "QUEEN ISOLDE",
        "caption": "\"We don't have to fight the cold — we can let it help us.\" Inside the tightest bends, the Frost Obelisk hums softly and blankets the stone in frost."
      },
      {
        "scene": "scene_level_08",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "THE SLOWED MARCH",
        "caption": "As Malyss's soldiers round the corner, ice creeps up their boots and shields, dragging their unstoppable charge down to a heavy crawl."
      },
      {
        "scene": "scene_level_08",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "MASTER TORIN",
        "caption": "\"Hold them right there!\" From the snowy cliffs above, Torin's Rooks answer the blue chill with warm orange cannon fire."
      }
    ],
    "video": "level_08"
  },
  "level_09": {
    "id": "level_09",
    "levelId": 9,
    "chapter": 2,
    "title": "Blind in the Blizzard",
    "chapterLabel": "LEVEL 9 • THE TWIN RAVINES",
    "unlockLevel": 9,
    "musicMode": "battle",
    "particleTheme": "snow",
    "thumbScene": "scene_level_09",
    "summary": "A blinding whiteout swallows the twin canyons as dark riders ambush from the caves, until King Aldric becomes a golden beacon for Rowan's Knights.",
    "slides": [
      {
        "scene": "scene_level_09",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE WHITEOUT",
        "caption": "A fierce blizzard swallows the twin ravines. You can barely see two paces ahead — only the howling wind and the echo of iron hooves."
      },
      {
        "scene": "scene_level_09",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "CAPTAIN ROWAN",
        "caption": "\"Ambush! Both canyons at once!\" Dark riders burst out of the glowing ice caves, racing down both trails to cut off the army from behind."
      },
      {
        "scene": "scene_level_09",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "KING ALDRIC",
        "caption": "\"Follow my light, Rowan!\" Climbing the icy ridge between the ravines, Aldric lifts a warm golden glow that cuts straight through the storm."
      },
      {
        "scene": "scene_level_09",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "CAPTAIN ROWAN",
        "caption": "\"For the King!\" Trusting Aldric's beacon, the White Knights leap blindly off the cliff into both canyons to stop the stampede."
      }
    ],
    "video": "level_09"
  },
  "level_10": {
    "id": "level_10",
    "levelId": 10,
    "chapter": 2,
    "title": "The Glass Cathedral",
    "chapterLabel": "LEVEL 10 • THE FROZEN HALLS",
    "unlockLevel": 10,
    "musicMode": "prep",
    "particleTheme": "snow",
    "thumbScene": "scene_level_10",
    "summary": "When the blizzard clears, a ruined ice cathedral shines with rainbow light — and Sister Elena and Queen Isolde refuse to let Malyss's red lanterns stain it.",
    "slides": [
      {
        "scene": "scene_level_10",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "AFTER THE STORM",
        "caption": "At last the blizzard parts. Ahead stands a breathless sight — a forgotten cathedral carved from clear blue ice, filled with soft rainbow light."
      },
      {
        "scene": "scene_level_10",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "SISTER ELENA",
        "caption": "\"She's turning even this quiet place red...\" Down the glass stairs march Malyss's hooded healers, staining the clear ice with angry crimson light."
      },
      {
        "scene": "scene_level_10",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "QUEEN ISOLDE",
        "caption": "\"Then let's remind her what real light feels like.\" Standing beside Elena and the Bishops, Isolde gathers the cathedral's falling starlight."
      },
      {
        "scene": "scene_level_10",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "THE HOUSE OF LIGHT",
        "caption": "Bright beams cross the frozen arches, shattering the red lanterns in a shower of sparkling frost and golden warmth."
      }
    ],
    "video": "level_10"
  },
  "level_11": {
    "id": "level_11",
    "levelId": 11,
    "chapter": 2,
    "title": "Holding the Trenches",
    "chapterLabel": "LEVEL 11 • THE FROZEN WALL",
    "unlockLevel": 11,
    "musicMode": "battle",
    "particleTheme": "snow",
    "thumbScene": "scene_level_11",
    "summary": "Frostbitten and exhausted in the snow trenches outside Malyss's stronghold, Master Torin's Rook crews hold one more night against a wall of iron.",
    "slides": [
      {
        "scene": "scene_level_11",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE OUTER TRENCHES",
        "caption": "Only one frozen wall separates the army from Malyss's sea fortress. Small orange fires flicker along the trenches as snow falls through the dusk."
      },
      {
        "scene": "scene_level_11",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "THE IRON WALL",
        "caption": "Out of the gloom marches a solid wall of armored giants, shoulder to shoulder, determined to bury the tired defenders under steel."
      },
      {
        "scene": "scene_level_11",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "MASTER TORIN",
        "caption": "\"Hands warm on the iron, lads — one more night!\" Frostbitten and weary, Torin's Rook crews light the fuses and brace along the snow ridge."
      },
      {
        "scene": "scene_level_11",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "MASTER TORIN",
        "caption": "Blazing shells arc across the twilight snow, lighting up the dark sky as the trenches refuse to break."
      }
    ],
    "video": "level_11"
  },
  "level_12": {
    "id": "level_12",
    "levelId": 12,
    "chapter": 2,
    "title": "The Healer's Grief",
    "chapterLabel": "LEVEL 12 • CHAPTER II FINALE",
    "unlockLevel": 12,
    "musicMode": "boss",
    "particleTheme": "snow",
    "thumbScene": "scene_level_12",
    "summary": "Between two frozen sea islands, Malyss pours everything she has into keeping her soldiers from falling — until Aldric and Isolde help them finally rest.",
    "slides": [
      {
        "scene": "scene_level_12",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE FROZEN SEA",
        "caption": "At the edge of the world rise two jagged islands of ice, linked only by narrow stone bridges above crashing dark waves."
      },
      {
        "scene": "scene_level_12",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "MALYSS",
        "caption": "\"I won't let you take them from me too!\" With trembling hands, Malyss pours all her burning red fire into the warriors crossing the bridge."
      },
      {
        "scene": "scene_level_12",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "QUEEN ISOLDE",
        "caption": "\"This isn't saving them, Malyss — it's hurting them.\" On the far peak, Aldric and Isolde awaken the Frost Obelisks with heavy hearts."
      },
      {
        "scene": "scene_level_12",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "BREAKING THE SPELL",
        "caption": "Golden light and blue frost collide with Malyss's crimson fire in midair. Shatter her lantern so the north — and the fallen — can finally find peace."
      }
    ],
    "video": "level_12"
  },
  "chapter3": {
    "id": "chapter3",
    "levelId": 13,
    "chapter": 3,
    "title": "Where Snow Turns to Ash",
    "chapterLabel": "LEVEL 13 • CHAPTER III OPENING",
    "unlockLevel": 13,
    "musicMode": "boss",
    "particleTheme": "ember",
    "thumbScene": "scene_chapter3_1",
    "summary": "Beyond the melting snow rises Malakor's volcanic fortress — and the Black King steps onto the burning wall to face his brother at last.",
    "slides": [
      {
        "scene": "scene_chapter3_1",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE BORDER OF FIRE",
        "caption": "Malyss's lantern has gone dark, and the blizzard dies behind them. Ahead, soft snow turns to grey ash over cracked, glowing stone."
      },
      {
        "scene": "scene_chapter3_1",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "THE CRIMSON CITADEL",
        "caption": "Across the chasm looms Malakor's fortress — black towers bleeding rivers of lava into the dark, built on the very edge of the world."
      },
      {
        "scene": "scene_chapter3_1",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "MALAKOR",
        "caption": "\"You came all this way just to stop me, Aldric?\" High on the burning wall, Malakor raises his flaming blade — no longer the brother Aldric knew."
      },
      {
        "scene": "scene_chapter3_1",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "NO TURNING BACK",
        "caption": "Carrying blue frost and tattered white banners onto the scorching bridge, the army steps into the heat. The road home goes straight through here."
      }
    ],
    "video": "chapter3"
  },
  "level_14": {
    "id": "level_14",
    "levelId": 14,
    "chapter": 3,
    "title": "Heart of the Maze",
    "chapterLabel": "LEVEL 14 • THE LAVA RINGS",
    "unlockLevel": 14,
    "musicMode": "battle",
    "particleTheme": "ember",
    "thumbScene": "scene_level_14",
    "summary": "Inside the fortress, dark armies circle over rivers of lava — while Aldric and Isolde plant a cool blue Frost Obelisk right at the center.",
    "slides": [
      {
        "scene": "scene_level_14",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "INSIDE THE WALLS",
        "caption": "Past the outer gate, rings of dark stone coil above a glowing pit of lava. Every breath tastes of smoke and hot iron."
      },
      {
        "scene": "scene_level_14",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "THE CLOSING RING",
        "caption": "Malakor's troops pour out of the side tunnels, circling inward in endless rows to crush anyone brave enough to hold the center."
      },
      {
        "scene": "scene_level_14",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "KING ALDRIC",
        "caption": "\"Even in the fire, we bring the cold with us.\" At the heart of the maze, Aldric and Isolde raise a glowing Frost Obelisk as cool steam rises."
      },
      {
        "scene": "scene_level_14",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "FIRE AND ICE",
        "caption": "Blue frost and golden light spill outward from the center stone, turning Malakor's own trap into his undoing."
      }
    ],
    "video": "level_14"
  },
  "level_15": {
    "id": "level_15",
    "levelId": 15,
    "chapter": 3,
    "title": "The Last Vigil",
    "chapterLabel": "LEVEL 15 • THE HALL OF ASH",
    "unlockLevel": 15,
    "musicMode": "battle",
    "particleTheme": "ember",
    "thumbScene": "scene_level_15",
    "summary": "In an ash-choked hall, Malyss's surviving followers weave one final healing circle — and Sister Elena steps forward with sorrow to end their vigil.",
    "slides": [
      {
        "scene": "scene_level_15",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE QUIET HALL",
        "caption": "Deeper inside lies a blackened stone hall where ash falls like slow grey snow. Soft, mournful chanting echoes off the cracked pillars."
      },
      {
        "scene": "scene_level_15",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "THE LOST FOLLOWERS",
        "caption": "Malyss's last healers stand in a tight ring, refusing to let go. Red threads jump from lantern to lantern, keeping their armored guards upright."
      },
      {
        "scene": "scene_level_15",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "SISTER ELENA",
        "caption": "\"She's gone, my friends. Let go of the fire.\" With quiet sorrow, Elena steps beside the Queen and lifts her sunlit staff."
      },
      {
        "scene": "scene_level_15",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "SILENCING THE HALL",
        "caption": "Clean golden rays cut the red threads one by one, breaking the spell and opening the final doorway toward the inner keep."
      }
    ],
    "video": "level_15"
  },
  "level_16": {
    "id": "level_16",
    "levelId": 16,
    "chapter": 3,
    "title": "Across the Burning Moat",
    "chapterLabel": "LEVEL 16 • THE INNER KEEP",
    "unlockLevel": 16,
    "musicMode": "battle",
    "particleTheme": "ember",
    "thumbScene": "scene_level_16",
    "summary": "A river of lava rings the inner keep as Malakor's army storms the outer wall — met head-on by Master Torin's Rooks and glowing Frost Obelisks.",
    "slides": [
      {
        "scene": "scene_level_16",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE INNER KEEP",
        "caption": "Only one stronghold stands below the volcano's peak — an island of dark stone ringed by a glowing moat of liquid fire."
      },
      {
        "scene": "scene_level_16",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "THE SIEGE",
        "caption": "Malakor throws everything he has left at the outer walls — ladders, torches, and wave after wave racing toward the narrow drawbridge."
      },
      {
        "scene": "scene_level_16",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "snow",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "MASTER TORIN",
        "caption": "\"Let 'em run the wall — we'll meet 'em at the bridge!\" Inside the courtyard, Torin's Rooks and twin Frost Obelisks lock onto every crossing."
      },
      {
        "scene": "scene_level_16",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "HOLDING THE MOAT",
        "caption": "Blue frost cools the scorching bridges while golden cannon fire clears the walls. One more climb, and the throne is in sight."
      }
    ],
    "video": "level_16"
  },
  "level_17": {
    "id": "level_17",
    "levelId": 17,
    "chapter": 3,
    "title": "Side by Side",
    "chapterLabel": "LEVEL 17 • THE FINAL RIDGE",
    "unlockLevel": 17,
    "musicMode": "boss",
    "particleTheme": "ember",
    "thumbScene": "scene_level_17",
    "summary": "Under red lightning on the final mountain steps, every friend from the journey — Pawns, Knights, Bishops, Rooks, Queen, King, and Frost Obelisk — stands together.",
    "slides": [
      {
        "scene": "scene_level_17",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE LAST CLIMB",
        "caption": "Red lightning tears the sky above the mountain peak. Steep stone steps wind straight up toward Malakor's burning crown."
      },
      {
        "scene": "scene_level_17",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "THE ROYAL GUARD",
        "caption": "Malakor sends his fiercest giants pouring down the stairs — an unbroken river of horned warriors, steel, and flame."
      },
      {
        "scene": "scene_level_17",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "KING ALDRIC",
        "caption": "\"Look how far we've come together.\" Pawns, Knights, Bishops, Rooks, the Frost Obelisk, and Isolde lock shields on the ridge. Not one steps back."
      },
      {
        "scene": "scene_level_17",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "ALL TOGETHER",
        "caption": "Every lesson, every sacrifice, and every friend answers the storm as one. Break through the ridge and reach the summit!"
      }
    ],
    "video": "level_17"
  },
  "level_18": {
    "id": "level_18",
    "levelId": 18,
    "chapter": 3,
    "title": "Brother Against Brother",
    "chapterLabel": "LEVEL 18 • GRAND FINALE",
    "unlockLevel": 18,
    "musicMode": "boss",
    "particleTheme": "ember",
    "thumbScene": "scene_level_18",
    "summary": "On the cracked chessboard high above the volcano, Malakor confronts his brother Aldric for the final move that will decide the fate of their home.",
    "slides": [
      {
        "scene": "scene_level_18",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "THE SUMMIT",
        "caption": "At the top of the world hangs the last cracked chessboard, glowing red above an erupting volcano. There is nowhere left to run."
      },
      {
        "scene": "scene_level_18",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "MALAKOR",
        "caption": "\"You chose the rules over your own brother, Aldric. Now show me your final move!\" Malakor steps onto the stone, his crown blazing with anger."
      },
      {
        "scene": "scene_level_18",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "gold",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "KING ALDRIC & QUEEN ISOLDE",
        "caption": "\"We didn't fight for rules — we fought for the people we love.\" Side by side, Aldric and Isolde raise their blades among their friends."
      },
      {
        "scene": "scene_level_18",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "ember",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "THE FINAL MOVE",
        "caption": "Golden light and blue frost surge forward against the fire. End Malakor's war, close the burning sky, and bring everyone home."
      }
    ],
    "video": "level_18"
  },
  "epilogue": {
    "id": "epilogue",
    "levelId": 19,
    "chapter": 3,
    "title": "Coming Home",
    "chapterLabel": "EPILOGUE • A NEW MORNING",
    "unlockLevel": 19,
    "musicMode": "prep",
    "particleTheme": "dawn",
    "thumbScene": "scene_epilogue_1",
    "summary": "Malakor's broken crown cools to quiet stone as sunrise heals the sky and Aldric, Isolde, and the Frost Obelisk watch over a peaceful home.",
    "slides": [
      {
        "scene": "scene_epilogue_1",
        "duration": 7.5,
        "videoStart": 0,
        "particleTheme": "dawn",
        "kb": {
          "s0": 1.02,
          "s1": 1.12,
          "x0": -1.8,
          "x1": 1.6,
          "y0": 0.6,
          "y1": -0.8
        },
        "speaker": "QUIET AT LAST",
        "caption": "Checkmate. On the sunlit marble lies Malakor's broken crown, its last angry ember fading into a soft wisp of morning smoke."
      },
      {
        "scene": "scene_epilogue_1",
        "duration": 7.5,
        "videoStart": 7.4,
        "particleTheme": "dawn",
        "kb": {
          "s0": 1.13,
          "s1": 1.03,
          "x0": 1.8,
          "x1": -1.4,
          "y0": -0.8,
          "y1": 0.8
        },
        "speaker": "SUNRISE",
        "caption": "Far across the mountains, the red scar in the sky closes in warm morning gold — bringing sunlight back to the green valleys and melting snow."
      },
      {
        "scene": "scene_epilogue_1",
        "duration": 7.5,
        "videoStart": 14.8,
        "particleTheme": "dawn",
        "kb": {
          "s0": 1.04,
          "s1": 1.15,
          "x0": -0.6,
          "x1": 1.8,
          "y0": 1.0,
          "y1": -1.2
        },
        "speaker": "KING ALDRIC",
        "caption": "\"We made it home.\" On the warm balcony, Aldric and Isolde lower their swords beside the glowing blue crystal — guardians of a healed world."
      },
      {
        "scene": "scene_prologue_1",
        "duration": 7.5,
        "videoStart": 22.2,
        "particleTheme": "dawn",
        "kb": {
          "s0": 1.12,
          "s1": 1.02,
          "x0": 1.2,
          "x1": -1.8,
          "y0": -0.6,
          "y1": 0.6
        },
        "speaker": "THANK YOU FOR PLAYING",
        "caption": "Peace returns to the board — saved not by crowns alone, but by every brave piece that stood its ground. Thank you for playing TowerDeChess."
      }
    ],
    "video": "epilogue"
  }
};

export const CUTSCENE_ORDER = [
  "prologue",
  "level_02",
  "level_03",
  "level_04",
  "level_05",
  "level_06",
  "chapter2",
  "level_08",
  "level_09",
  "level_10",
  "level_11",
  "level_12",
  "chapter3",
  "level_14",
  "level_15",
  "level_16",
  "level_17",
  "level_18",
  "epilogue"
];

export function getCutsceneIdForLevel(levelId) {
  if (levelId === 1) return 'prologue';
  if (levelId === 7) return 'chapter2';
  if (levelId === 13) return 'chapter3';
  const id = `level_${String(levelId).padStart(2, '0')}`;
  return CUTSCENES[id] ? id : 'prologue';
}

export const VILLAINS = [
  {
    id: 'vaelor',
    name: 'Vaelor the Oathbreaker',
    title: 'Former Captain of the Guard',
    chapter: 1,
    bossLevel: 6,
    sprite: 'enemy_warlord',
    scene: 'scene_prologue_2',
    quote: '"Your rules made you soft, Aldric. Strength is the only law that lasts."',
    lore: 'Once King Aldric\'s closest friend and trusted guard captain, Vaelor grew bitter believing mercy made the kingdom weak. When Malakor rebelled, Vaelor was the first to break his vow and march his armored legion straight to the palace gates.',
    tactic: 'Leads heavy Ironclad Bastions and healers at Level 6. Pair King-boosted Rooks and Bishops to crack his armor.',
  },
  {
    id: 'malyss',
    name: 'Malyss of the Cold',
    title: 'The Grieving Healer',
    chapter: 2,
    bossLevel: 12,
    sprite: 'enemy_cleric',
    scene: 'scene_chapter2_1',
    quote: '"I will never watch another soldier die. Rise again!"',
    lore: 'A once-kind healer who lost everyone she tried to save during the first border battles. Consumed by grief, she turned to Malakor\'s red fire to stitch her fallen soldiers back together — refusing to let them rest in the frozen north.',
    tactic: 'Commands relentless healing packs across Chapter II. Slow her column with Frost Obelisks and burst down healers with Bishops and Queens.',
  },
  {
    id: 'malakor',
    name: 'Malakor, the Fallen King',
    title: 'Aldric\'s Estranged Brother',
    chapter: 3,
    bossLevel: 18,
    sprite: 'enemy_warlord',
    scene: 'scene_chapter3_1',
    quote: '"You chose the rules over your own brother, Aldric. Show me your final move!"',
    lore: 'Once the proud Black King who ruled in peace beside his brother Aldric. Resentment and pride slowly drove him to shatter his own crown and unleash the volcanic fire beneath the board, determined to rule without limits or fairness.',
    tactic: 'Leads the 12-wave finale at Level 18. Combine upgraded Queens, Rooks, Bishops, Frost Obelisks, and your King to end his march.',
  },
];

export const CHAPTER_BOSS_BY_LEVEL = {
  6: VILLAINS[0],
  12: VILLAINS[1],
  18: VILLAINS[2],
};

export const ENEMY_LORE = {
  footman: {
    epithet: 'Fallen Foot Soldiers',
    story:
      'Once proud Black Pawns who fought with honor. After Malakor broke his crown, dark embers filled their empty visors, driving them forward without fear or rest.',
  },
  lancer: {
    epithet: 'Wild Shadow Riders',
    story:
      'Dark warhorses that abandoned the Knight\'s noble leap to charge recklessly down straight roads. Fast and dangerous if any corner is left unguarded.',
  },
  bastion: {
    epithet: 'Iron Siege Giants',
    story:
      'Shattered fortress stones forged into heavy walking giants. Their thick iron plates shrug off light hits until cracked open by Bishops or Rooks.',
  },
  cleric: {
    epithet: 'Red-Lantern Healers',
    story:
      'Followers of Malyss carrying glowing red lanterns. Fragile on their own, they pour dark fire into nearby allies to keep bruised giants marching.',
  },
  warlord: {
    epithet: 'Malakor\'s Champions',
    story:
      'Towering horned captains wielding flaming greatswords. Tough to slow down, they tear open a fiery rift at half health to call four fresh soldiers straight onto the road.',
  },
};

export const LEVEL_DISPATCHES = {
  1: 'Night falls over the border. With the high lords gone, a thin line of ordinary Pawns holds the very first road.',
  2: 'Dark riders tear through the autumn valley toward the villages — Captain Rowan and the White Knights leap to stop them.',
  3: 'Hooded healers climb the misty mountain steps with red lanterns. Sister Elena and the Bishops step into the light.',
  4: 'Giant iron golems march down the main city road. Old Master Torin rolls out the stone Rook towers to answer with thunder.',
  5: 'Cold rain pours as enemies surround the Spiral Court — Queen Isolde steps into the center to break the ring.',
  6: 'Vaelor, Aldric\'s former best friend, smashes the palace gate. King Aldric leaves the throne to stand beside his people.',
  7: 'Marching north into the frozen wastes, the army faces Malyss — and discovers a glowing blue Frost Obelisk buried in the ice.',
  8: 'Narrow snowy ledges drop into the abyss. Frost Obelisks chill Malyss\'s column so Torin\'s Rooks can hold the cliffs.',
  9: 'A blinding whiteout hides dark riders in twin canyons. King Aldric lifts his golden light to guide Rowan\'s Knights.',
  10: 'The blizzard parts over a ruined glass cathedral. Isolde and Elena bend the falling light to drive out the red lanterns.',
  11: 'Frostbitten and tired in the snow trenches, Torin\'s Rook crews brace for one more night against a wall of iron.',
  12: 'On two frozen islands above the stormy sea, Aldric and Isolde face Malyss to shatter her burning lantern and end her grief.',
  13: 'Snow melts into grey ash before Malakor\'s volcanic fortress. With no turning back, the army steps onto the scorched bridge.',
  14: 'Stone rings spiral above glowing lava. Aldric and Isolde plant a cool blue Frost Obelisk right in the heart of the heat.',
  15: 'In a hall of falling ash, Malyss\'s last followers refuse to let go. Sister Elena steps forward to gently break their spell.',
  16: 'A river of lava rings the inner keep. Torin\'s Rooks and Frost Obelisks lock together to guard every burning bridge.',
  17: 'Under red lightning on the final ridge, every friend from the journey locks shields together. Not one steps back.',
  18: 'At the top of the world, Malakor awaits his brother on the last cracked board. Make the final move and bring everyone home.',
};

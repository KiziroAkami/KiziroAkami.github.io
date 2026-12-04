// The changelog page's versions, newest first, made from the mod's CHANGELOG.md by tools/changelog.py.
// Do not edit by hand: change the mod's changelog and run the tool again.
const CHANGELOG = [
  {
    "v": "2.4.0",
    "theme": "Vacuum",
    "date": "2026-12-03",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "No air in space.",
            "text": "Past y 1,500 and on the Moon your air bubbles drain: 15 seconds for a new character, up to 5 minutes as your Vitality grows; out of air you lose a tenth of your health each second, and the bubbles refill once you are back below y 1,500. Bio-Androids, Frost Demons, Majins, Glinds and androids upgraded by Dr. Gero breathe there, and so does anyone riding a space pod."
          },
          {
            "lead": "Heat near the Sun.",
            "text": "From Venus's distance the edges of your screen glow and the view shimmers; from Mercury's you take damage each second, more the closer you fly, up to all your health at the Sun's surface. A higher Vitality lets you stand more heat."
          },
          {
            "lead": "Cold in deep space.",
            "text": "Past Mars's distance frost slowly creeps over your screen, faster the farther out; frozen through, you lose health each second until you head back in."
          },
          {
            "lead": "A space helmet and a space suit.",
            "text": "Goku's space suit from the anime, each in a slot of its own over your clothes and armour. The helmet holds 15 more minutes of air, shown on the same bubble bar, and refills back below y 1,500 as your air does (riding a space pod refills your own air, not the helmet's); the suit keeps out the cold. The helmet is crafted like an iron helmet with glass in the middle, the suit like a chestplate of white wool with an iron ingot in the middle."
          },
          {
            "lead": "A space setting for servers.",
            "text": "Which races breathe in space is set by `breathingRaces` in `dmzplus-server.toml`."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Forge 47.2.0 or newer.",
            "text": "The mod now needs Forge 47.2.0 or newer, for surviving space."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Each spot's own sky in the downloaded mod.",
            "text": "Away from Kami's Lookout the Sun, the Moon, the stars and the daylight now follow the time of the spot you stand on; in the downloaded mod they had kept the Lookout's time of day since 2.2.1."
          },
          {
            "lead": "No cloud fog in other worlds.",
            "text": "Leaving the overworld from inside a cloud no longer leaves its thick fog on in the world you arrive in."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.3.2",
    "theme": "Settings",
    "date": "2026-12-03",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "A settings menu.",
            "text": "The mod's options (planet shape, stars, Sun rays and cloud shadows) are in a menu of their own, opened with the Config button beside DragonMine Z Plus in the Mods list, on the title screen or in the pause menu, or by typing `/dmzplus`."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Earth's weather from space.",
            "text": "From far out, Earth's clouds are soft weather systems, swirls and streaks of thin high cloud with clear land and sea between, with the fair-weather clouds a faint grain in them, instead of an even speckle of hard white clouds."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Earth is no longer white from the Moon.",
            "text": "Seen from the Moon, or from far off to one side, the cube Earth shows its land and sea instead of a white haze over the sides in view."
          },
          {
            "lead": "Earth's night side from space.",
            "text": "Clouds and haze over Earth's night side are dark like the land under them instead of white."
          },
          {
            "lead": "No clouds past Earth's edges.",
            "text": "From far out the clouds lie on the land instead of standing out past the cube's edges, or off the ball's rim, as a ragged fringe."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.3.1",
    "theme": "Natural clouds",
    "date": "2026-12-02",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Natural clouds from below.",
            "text": "Seen from the ground, the clouds are soft with wispy edges instead of round puffs: grey bases and bright thin edges by day, a glowing rim in front of the Sun, undersides lit gold to pink at sunrise and sunset, silver by the Moon at night, and grey in rain; from the cloud tops and from space they look as before."
          },
          {
            "lead": "Fair-weather clouds are separate.",
            "text": "In fair weather the clouds are separate, a few hundred blocks across with open sky between them, from the ground, from above and from space; only rain gathers them into decks, closing up along large fronts."
          },
          {
            "lead": "Lens flare behind clouds.",
            "text": "The Sun's lens flare dims when a cloud passes in front of the Sun."
          },
          {
            "lead": "Clouds follow the weather smoothly.",
            "text": "When rain comes in or clears, the clouds grow and thin out gradually instead of changing in a few jumps."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "The Moon in front of the Sun from space.",
            "text": "In an eclipse seen from space, the Moon now covers the Sun and its glare instead of seeming to pass behind it."
          },
          {
            "lead": "The outline in a total eclipse.",
            "text": "When the Moon covers the Sun, a thin white outline of the Sun shows round the Moon, as the Sun looks from afar, instead of its close-up corona and prominences."
          },
          {
            "lead": "No dark film over the sky at dusk.",
            "text": "At dusk and round a low Sun the sky no longer goes dim under a dark film, which from high up showed as a dark band at the horizon; nor does a column of the Sun's glow hang under a setting Sun."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.3.0",
    "theme": "To the Moon",
    "date": "2026-12-01",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Fly to the Moon.",
            "text": "Fly up from Earth and on to the Moon, about a minute away: near it you are carried along with it, a side turns until it is below you, and you land on the spot you see, in the Moon's own world, where you weigh a sixth as much; fly up past 800 to leave it again (the Moon being smaller, you get closer before you switch)."
          },
          {
            "lead": "Real shadows on the Moon.",
            "text": "The Moon's ground casts sharp, near-black shadows that grow long at sunrise and sunset, out to the far ground Distant Horizons draws, and the floors of the deepest polar craters stay dark for good."
          },
          {
            "lead": "Earth's air in an eclipse.",
            "text": "When Earth hides the Sun, seen from the Moon or far out in space, a thin copper ring of sunlight glows round Earth's edge, brightest where the Sun is about to come out."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "The Moon you see is the Moon you land on.",
            "text": "From Earth and from space the Moon's face is drawn from the same map as its ground: in Minecraft pixels from afar, as before, finer as you come closer, and in full detail up close."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Round planets up close.",
            "text": "With the sphere setting, Earth and the Moon no longer lose pieces at their edges or jump as you fly over an edge between two sides."
          },
          {
            "lead": "Clouds from space.",
            "text": "With the sphere setting, the clouds seen from far out stay over the land below them instead of sliding along as you fly."
          },
          {
            "lead": "Flight trail in space.",
            "text": "DragonMine Z's flight trail no longer shows up ahead of you while flying in space, or streaks off into the distance as you switch between space and a planet."
          },
          {
            "lead": "No twitching in space.",
            "text": "When the game's updates come a little late, what you see in space no longer jumps back and forth; near the Moon it jumped hundreds of blocks, which also made flying there look slow."
          },
          {
            "lead": "Korin's pillar from afar.",
            "text": "With Distant Horizons, the pillar under Korin's Tower no longer vanishes in the distance, leaving Korin's and the Lookout floating; it now reaches the ground from any distance."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.2.3",
    "theme": "Sun rays and Moon blocks",
    "date": "2026-11-30",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Moon blocks.",
            "text": "Moon dust in nine greys, from the darkest seas to the brightest crater rays, Moon basalt, Moon anorthosite and Moon ice, in the Natural Blocks tab."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Sun rays only when you look into it.",
            "text": "The Sun's rays show only while you look into the Sun, and fade as you look away."
          },
          {
            "lead": "The dragon night darkens our sky.",
            "text": "When DragonMine Z's dragon darkens the sky, the mod's sky goes dark with it: the stars come out and the Sun and the Moon fade."
          },
          {
            "lead": "The Moon rocks.",
            "text": "Like the real Moon it does not keep quite the same face toward Earth: over its month its face turns a little from side to side and up and down."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.2.2",
    "theme": "The sky as you walk",
    "date": "2026-11-30",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "The sky as you walk.",
            "text": "Every spot on Earth has its own sky, as on a round planet: the Sun, the Moon and the stars move a little with every step instead of swinging over at a side's edge, and toward the north and south the Sun stands lower, only skimming the horizon near each pole's middle, where the undead never burn."
          },
          {
            "lead": "Day and night from space.",
            "text": "Seen from space or high on the climb, a soft line between day and night now crosses Earth's sides, matching the sky on the ground below."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.2.1",
    "theme": "Back on Forge 1.20.1",
    "date": "2026-11-30",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Minecraft 1.20.1 and Forge.",
            "text": "The mod runs on Minecraft 1.20.1 with Forge, beside DragonMine Z 2.2.1 as you download it, so you can play it; it moves to 1.21.1 when DragonMine Z comes out there. Worlds made on 1.21.1 cannot be opened on 1.20.1."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.2.0",
    "theme": "The Moon and the Sun",
    "date": "2026-11-30",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "The Moon and the Sun.",
            "text": "The sky has a real Moon and Sun, as cubes or balls like the planet setting, at their true size and distance but drawn eight times wider, the way your eye sees them outdoors. The Moon has its real face in Minecraft pixels and its phases, on a tilted, egg-shaped orbit, so some nights bring a bigger supermoon; the Sun is a blinding white with a soft glare, its flowing plasma seen only up close."
          },
          {
            "lead": "Sunrises and sunsets.",
            "text": "A low Sun turns orange and the sky glows orange toward it and pink opposite, over Earth's blue-grey shadow, with sunbeams through the haze and a morning haze; on some days high clouds glow pink, and dusty deserts and savannas deepen the reds."
          },
          {
            "lead": "Sun rays.",
            "text": "The Sun has a camera's rays and lens flare; `/dmzplus sunrays on|off` turns them on or off."
          },
          {
            "lead": "Each side of Earth keeps its own time.",
            "text": "Earth spins: when it is noon round Kami's Lookout it is midnight on the bottom side, dusk on the east and dawn on the west, and the north and south sides are poles of endless twilight where the undead never burn. Sunlight, sleeping, burning mobs, spawning, crops and the Moon's phase follow the side you are on; a night is only skipped while nobody awake stands where it is day."
          },
          {
            "lead": "Earth turns, with a day side and a night side.",
            "text": "From space the Sun and the Moon are where they really are, Earth's day side is lit and its night side dark (each side of the cube by its own time, the ball with a soft line between), and the Sun's glare goes when Earth hides it. Far out Earth slowly turns under you while the Sun and the stars hold still, and it is drawn wider from afar as the Moon and the Sun are; near it you turn with it, as on the ground."
          },
          {
            "lead": "Fly into the Sun in creative.",
            "text": "`/dmzplus sun <height>` (operators, in creative or spectator, in space) puts you that high over the Sun, or inside it below 0. Up close its plasma boils in finer and finer pixels under a pearly corona, pink prominences rise and fall at its edge, its surface is a whole horizon, and inside it plasma fills the view down to the white-hot core."
          },
          {
            "lead": "Eclipses.",
            "text": "Now and then the Moon passes in front of the Sun: the light falls as it bites in, and in totality the land goes dark, stars come out, a warm glow rings the horizon and the Sun's corona and pink prominences outline the Moon; with the Moon at its farthest a ring of Sun stays. Solar eclipses come at the new moon, round the bottom side's noon. Now and then the full Moon turns copper in Earth's shadow."
          },
          {
            "lead": "Faster flight in space.",
            "text": "Above the switch you fly faster the farther you are from Earth, the Moon or the Sun, so the Moon is about a minute away; you slow down again as you come near, and no ground loads however fast you go."
          },
          {
            "lead": "The Sun dims the stars",
            "text": "with `/dmzplus stars away`: looking toward the Sun in space the stars fade, and they come back as you look away or when a planet hides it."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.1.0",
    "theme": "The sky of space",
    "date": "2026-11-29",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "The sky of space.",
            "text": "Space and the top of the climb show the Milky Way and 45,000 round stars, the same for everyone."
          },
          {
            "lead": "The Milky Way at night.",
            "text": "With no light pollution in Minecraft, the night sky from the ground shows the Milky Way and the same stars as space, turning through the night."
          },
          {
            "lead": "When the stars show.",
            "text": "`/dmzplus stars always|away` shows the stars of space always, or only once you are far from a planet."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Rain only under clouds.",
            "text": "In rain the clouds grow but leave gaps, and it rains only where a cloud is overhead: under a gap it stays dry and bright even in a storm, and from space the clouds are white on top over parts of Earth."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.0.0",
    "theme": "Earth to space",
    "date": "2026-11-29",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "A taller world.",
            "text": "The overworld reaches up to y 864, and Kami's Lookout hangs from the very top, with a shaft and ladders from the ground up to it."
          },
          {
            "lead": "Clouds to fly through.",
            "text": "A layer of clouds lies between y 620 and 705, with their shadows on the ground and the rain and snow below them."
          },
          {
            "lead": "The climb.",
            "text": "Flying up, the sky turns black overhead, the horizon curves away, and the land too far for the world to draw shows as a map of the planet."
          },
          {
            "lead": "Into space with no loading screen.",
            "text": "At y 1,500 you are in space and nothing on screen changes, and you come back down the same way, with what you ride and everyone riding it."
          },
          {
            "lead": "Earth as a planet.",
            "text": "In space Earth is six real sides of the overworld around Kami's Lookout: fly past it, beside it and under it, and come down on any side."
          },
          {
            "lead": "The Lookout from space.",
            "text": "Kami's Lookout stays in view from the climb into space."
          },
          {
            "lead": "The map bakes as you play.",
            "text": "Each world's planet map is made in the background and saved, the side you are on first."
          },
          {
            "lead": "Others across the switch.",
            "text": "Players see each other on both sides of the switch and all round the planet."
          },
          {
            "lead": "Your own view.",
            "text": "`/dmzplus planet cube|sphere` draws the planet as a cube or a sphere, and `/dmzplus shadows on|off` turns the clouds' shadows on or off."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Minecraft 1.21.1 and NeoForge.",
            "text": "DragonMine Z Plus now runs on NeoForge for Minecraft 1.21.1, beside DragonMine Z 2.1.3, and needs Distant Horizons 3.3.3."
          }
        ]
      }
    ],
    "status": "built"
  }
];

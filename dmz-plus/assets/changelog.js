// The changelog page's versions, newest first, made from the mod's CHANGELOG.md by tools/changelog.py.
// Do not edit by hand: change the mod's changelog and run the tool again.
const CHANGELOG = [
  {
    "v": "5.5.5",
    "theme": "Ten-Day Senzu (Patch)",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Guest beds on Yardrat.",
            "text": "Four stand on the ground floor of the Elder's building, if nobody has been to the capital in your world yet. As with any bed, you come back to life there once you have slept in it."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "A senzu bean keeps you fed for ten days,",
            "text": "less when you train hard. `senzuDays` sets how long."
          },
          {
            "lead": "DragonMine Z's raids are off.",
            "text": "Beating a scout or a Red Ribbon commander brings no waves after you any more. `raids = true` under `[parts]` in `dmzplus-server.toml` brings them back."
          },
          {
            "lead": "The Red Ribbon Army keeps to its own ground.",
            "text": "Its soldiers come only at its headquarters and its towers, and its robots only in the headquarters, no longer all over the plains and snow. Those already in your world stay. `redRibbonAtItsBases = false` lets them roam."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A child's body no longer stretches across the screen",
            "text": "when it is hit while moving, and its shadow keeps its shape with a shader pack."
          },
          {
            "lead": "Instant Transmission finds a master in a crowd.",
            "text": "With others standing round Pybara you often could not aim at him. If your crosshair is on several ki at once, the screen now says so."
          },
          {
            "lead": "The huge purple walls in the Otherworld's distance go away on servers too.",
            "text": "Your game clears the ones it had already stored, once, and loads that land anew."
          },
          {
            "lead": "The Otherworld's clouds reach the horizon.",
            "text": "Past the land your game draws itself there were none, and Hell's coloured blocks stood in the open there."
          },
          {
            "lead": "You no longer fall as you get up from a ship's seat.",
            "text": "With nothing to stand on in front of it you get up beside or behind it, or onto the seat itself."
          }
        ]
      }
    ],
    "status": "testing"
  },
  {
    "v": "5.5.4",
    "theme": "Your Height (Patch)",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Pick how tall you grow.",
            "text": "A new character has a slider for its height full-grown: 1.40 to 2.30 m for most, up to 2.50 m for a Namekian and 1.20 to 2.00 m for a Frost Demon, where 1.75 m is the size everyone had before. A short fighter is harder to hit but its punches and kicks reach up to a tenth less far, a tall one the other way round, and from about 1.95 m you have to crouch through a door two blocks high, or build a higher one from about 2.35 m; `heightCounts` under `[age]`, on, makes heights only looks when turned off."
          },
          {
            "lead": "No names through walls.",
            "text": "Another player's name shows only while you can see the player; glass hides nobody. Players' names in the settings brings back Minecraft's names through walls or hides them all, and a server can set the rule for everyone with `playerNames` under `[players]`."
          },
          {
            "lead": "`/dmzplus height`.",
            "text": "Operators read or set how tall a character grows, their own or another player's with `/dmzplus height <player> <metres>`."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Height marks stack.",
            "text": "For someone taller than one, put another one on top."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Potion effects and your experience stay on the screen",
            "text": "on the way into space, in and out of ships and the egg. They were still there, but the screen showed none until they next changed."
          },
          {
            "lead": "Your Power Pole no longer moves with another player's.",
            "text": "With several players around, the pole, the Brave Sword and Yajirobe's katana in one hand took on how somebody else's body was turned."
          },
          {
            "lead": "On a ladder your body stays at the ladder.",
            "text": "Look round while you climb a ladder or vines and only your head turns, for everyone who sees you too."
          },
          {
            "lead": "No red walls in the Otherworld's distance.",
            "text": "Far land nobody had been near was solid stone from Hell up to the upper clouds. Now it has both layers of clouds with Hell below, in your own worlds from before too. On a server, walls your game has already stored stay until you come near them."
          },
          {
            "lead": "No more dark streaks beside Kami's Lookout.",
            "text": "Distant Horizons drew the Lookout's underside down to the ground, and thin strips between it and Korin's Tower."
          },
          {
            "lead": "Colour codes can be selected, copied and pasted.",
            "text": "Cmd or Ctrl with A, C, X and V work in the creator's colour picker and in the hair editor's."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.5.3",
    "theme": "Short Arms (Patch)",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Kids have short arms.",
            "text": "A kid's punches reach about 2 blocks at 12 and 1.5 at 4 where a grown fighter's reach 3, its kicks are shorter by the same share, and both reach farther every year until it is grown; a sword loses a little, the Power Pole nothing. `kidReach` under `[age]`, on, turns it off for a server."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.5.2",
    "theme": "Solar Flare (Patch)",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Everyone sees a Solar Flare.",
            "text": "A burst of light from the face lights up the ground, throws long shadows and fades, where before only those it blinded saw any light; `solarFlare` under `[techniques]`, on, turns it off for a server."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.5.1",
    "theme": "Younger Days (Patch)",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Masters as old as the story has them.",
            "text": "Goku, Krillin, Yamcha, Tien, Vegeta and Gohan look, greet you and are called as at the story's date or at the mission you have reached, whichever is later: in 749 Goku is a boy in his blue gi, and from 778 on all are DragonMine Z's masters. Each player sees them by their own missions; `youngerMasters` under `[parts]`, off, gives a server DragonMine Z's own."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A scouter that bursts leaves an aura whole.",
            "text": "Its smoke cut pale squares out of an aura or a ki attack behind it."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.5.0",
    "theme": "Faces",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Faces that react.",
            "text": "Characters wear finer faces of their own in place of DragonMine Z's, in their own skin, hair and eye colours: relaxed, serious while you charge ki, at half Power Release and after a hit, mad after a hard hit or from 80%, in a rage while you transform, and hurt at a quarter of your health. They blink, shut their eyes in sleep, while knocked out and for Instant Transmission, and move from one expression into the next."
          },
          {
            "lead": "28 characters' faces, for every age.",
            "text": "From Goku, Vegeta, Bulma and Android 18 to Piccolo, Frieza, Cell and the Majin Buus, each as a kid, a teen, a grown-up and old where they have those years, with a face for each Super Saiyan form and for the forms that change Cell, Buu and Janemba."
          },
          {
            "lead": "Finer wounds.",
            "text": "A hurt fighter has fine grazes, then cuts and running blood, purple on a Namekian; the settings bring back DragonMine Z's or show none."
          },
          {
            "lead": "A new character creator.",
            "text": "Race, body, hair, face, aura, age and class are pages you can go to in any order, with your fighter turning beside them, an undo, a surprise and a table of every expression in every form. Your face is one character's, or eyes, brows, nose and mouth from different ones, and your eyes begin black. A character from before is asked for a face once."
          },
          {
            "lead": "Six styles for it.",
            "text": "Blueprint, fighter select, manga page, King Yemma's book, seven Dragon Balls, and DragonMine Z's own screen with the new faces in it; the Style button switches at any time and keeps what you picked."
          },
          {
            "lead": "Settings for faces.",
            "text": "Faces 32 or 64 pixels across, moving or still, and which wounds you see. For operators, `/dmzplus face` puts on any face or one part of it and holds an expression; for servers, `faces` and `wounds` under `[parts]` bring back DragonMine Z's."
          },
          {
            "lead": "Faces for other mods and resource packs.",
            "text": "They can add faces of their own characters, and a mod can read the expression on a player's face."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Old age shows on Plus's own faces.",
            "text": "The wrinkles that were laid over DragonMine Z's faces are gone; an old character has an old face instead."
          },
          {
            "lead": "Kids and teenagers wear a black suit in place of the gi.",
            "text": "A Human, Saiyan or Glind under 18 with nothing on the chest or the legs is drawn in it there, from the neck to the knees, until they put clothes on; a young Namekian is drawn as DragonMine Z does. In Super Saiyan 4 the fur is seen whole: a boy has nothing but it, and a girl's suit lies under it."
          },
          {
            "lead": "Landings sound like the ground you land on.",
            "text": "A new, softer thump with sand, grass, snow, wood, metal or whatever block is under you over it, louder and deeper from higher up, and a ring of dust in the colour of its top, with crumbs of it, in place of Minecraft's burst of crumbs, for you and everyone near; a carpet or thin snow on top counts first. Landing in the settings brings back the one thump for every block, with Minecraft's crumbs. Suggested by jakethesnakedel."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Letting go of flight right before a wall is a landing like any other.",
            "text": "The pose and the whistle were missing when the place to stop was inside a block."
          },
          {
            "lead": "No thump in water one block deep.",
            "text": "From some heights your own game played it there; coming down into water is Minecraft's splash alone."
          },
          {
            "lead": "Big planets no longer make every trip longer.",
            "text": "With a data pack's planet wider than Earth, such as a Jupiter, a space pod or ship took twice as long to Namek or Yardrat, over an hour; now it is about 35 minutes to Namek again."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.4.0",
    "theme": "Stages",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Start as a small child, or old.",
            "text": "A new character can be as young as 4, a Namekian or a Majin even 0, and as old as nine tenths of its race's life: 72 for a human, 90 for a Saiyan, 495 for a Namekian, 67,500 for a Glind. Under 12 the body is smaller still, down to just under a block tall at 4, and a child under about 7 walks upright through a gap one block high. The dragons' age wishes and `/dmzplus age` now know ages up to 99,999."
          },
          {
            "lead": "Servers and other mods can set a race's stages of life.",
            "text": "For a race another mod adds, or to change DragonMine Z's: the youngest age, when it is a teen, grown and old, and how long it lives, as a line under `races` in the server's settings or a file in a data pack."
          },
          {
            "lead": "Characters can die of old age.",
            "text": "Off until a server turns on `dieOfOldAge`: from 71 for a human, 91 for a Saiyan and 501 for a Namekian there is a small chance on each birthday, more each year, that your last day begins: about 20 minutes of play in which your heart gives out bit by bit. A wish to be younger saves you in time and is the only way back after; `oldAgeRevive` lets Baba and the dragons' revive do it too, and operators can begin someone's last day with `/dmzplus lastday`."
          },
          {
            "lead": "Full moons on the wall calendars.",
            "text": "The days with a full moon that night have a dot under their number, and a small moon on the calendar opened large."
          },
          {
            "lead": "Height marks.",
            "text": "A post, a board for a wall and a tree trunk with its bark peeled off, two blocks tall: right-click one while standing against it and a line is cut at your height with your name and age, and stays. Each is crafted from two of a kind on top of each other: oak fences, oak slabs or oak logs."
          },
          {
            "lead": "Namekians lay eggs.",
            "text": "Lay an Egg in the Actions menu: you give 25 years of your life for each tenth of your strength, and after a Minecraft day a fighter with that strength hatches, a warrior like Nail for a good or neutral Namekian, one like Tambourine or Drum for an evil one. You can have three at once with three fifths of your strength together; four settings under `[age]` change the years, the share and how many."
          },
          {
            "lead": "`/dmzplus hatch`.",
            "text": "Operators have all their eggs hatch at once, or another player's with `/dmzplus hatch <player>`."
          },
          {
            "lead": "Orders by mind.",
            "text": "Hold Y (Z on a German keyboard) and the world goes dim while your fighters stay bright: click on someone to have them attacked or protected, on a pod or the ground to have it guarded, on the sky to call them back, and on a fighter to open its menu. The mouse wheel picks who the order is for, and a tap of the key calls everyone off."
          },
          {
            "lead": "Fighters look after themselves and you.",
            "text": "They always fight back, step in front of a blow that would kill you, eat a senzu from their bag when badly hurt and bring you one, and warn you of someone far too strong; their menu sets these habits, their name and what they carry. They leave the game with you and never keep land loaded."
          },
          {
            "lead": "Senzu beans have their own eating sound.",
            "text": "Two crunches, a chew and a gulp in place of Minecraft's munching and burp, for you and everyone near, and when a fighter eats one; `senzuSound` under `[items]`, on, turns it off for a server."
          },
          {
            "lead": "Taking off and landing have their sounds.",
            "text": "Taking off from the ground with the flight key plays a whoosh, and coming down to the ground still flying plays a thump, for you and everyone near."
          },
          {
            "lead": "The mod's settings are in DragonMine Z's menu too.",
            "text": "Its Configuration menu has a new section, DragonMine Z Plus, with every setting, and a change there is the same as in the mod's own settings menu."
          },
          {
            "lead": "Servers can keep strangers from jumping to you.",
            "text": "`strangers` under `[transmission]`, off, lets Instant Transmission within one world reach only players you have spent 15 minutes near or are in a party with."
          },
          {
            "lead": "Your ship gives air where it lands.",
            "text": "On the Moon and other worlds without air you breathe in every closed room of a ship you built, its doors counting as shut; a hole in a wall lets the air out."
          },
          {
            "lead": "Moon nights are cold.",
            "text": "On worlds without air you freeze through in 5 minutes once the Sun is down, unless you wear a space suit, are in a closed ship or a space pod, or are of a race that lives in space; `coldNights`, off, turns it off for a server."
          },
          {
            "lead": "Space is silent.",
            "text": "In space and on the Moon there is no air to carry sound, so you hear nothing but music and menus; in a space pod, aboard a ship or in its closed rooms on the Moon you hear what is in there with you. Sound in space in the settings makes it muffled or full instead."
          },
          {
            "lead": "Moon ice fills your space helmet.",
            "text": "Hold right-click on Moon ice or frosted dust for two seconds with the helmet on: it gives 5 of the helmet's 15 minutes of air, and the block is plain dust after."
          },
          {
            "lead": "The command table.",
            "text": "A star map table for a whole crew: three blocks by three, as wide as its map, with a bigger screen between its two dials."
          },
          {
            "lead": "Both star map tables can be crafted.",
            "text": "The small one from three iron ingots, two glass panes, glowstone dust and redstone; the command table from a small one, four iron ingots, three glass panes and redstone."
          },
          {
            "lead": "The mods list.",
            "text": "DragonMine Z Plus in Minecraft's Mods screen has a new description of the whole mod and a link to its website."
          },
          {
            "lead": "For other mods and resource packs.",
            "text": "They can name sounds that are always heard in space, such as their own menu clicks: `{\"sounds\": [\"mymod:menu_click\"]}` in `assets/<namespace>/dmzplus/heard_in_space.json`."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Someone stronger than the dragon can refuse a wish.",
            "text": "\"Change someone's age!\" now asks a player whose battle power is above the dragon's, 4,000 for Shenron and 42,000 for both Porungas, and anyone it would make old enough to die of old age; a no costs the one who wishes nothing. `dragonStrength` under `[age]` sets each dragon's strength, and a data pack or another mod can give its own dragon one with `\"strength\"` in the wish."
          },
          {
            "lead": "Dead Yardrats are replaced.",
            "text": "A new Yardrat comes to a town a Minecraft day after one of its people died, never within 24 blocks of a player; until now a town stayed emptier for good. Those killed before this version stay gone."
          },
          {
            "lead": "Kids see the world from lower down.",
            "text": "A kid's view and hitbox are now as small as its body unless a server turns `kidHitbox` off; a world that already has its settings keeps what they say."
          },
          {
            "lead": "Saiyans are full-grown at 18,",
            "text": "a year earlier than before, and a Namekian hatches smaller, passing a 12-year-old's size when it is about 1."
          },
          {
            "lead": "Letting go of flight in the air is a landing.",
            "text": "You stop and come straight down with your hands up and one leg raised, with a whistle that grows until the ground and a thump on it, and it costs no health and no ki from any height; from lower than 7 blocks there is only the thump. A fall because your ki ran out, or a blow that knocks you out of it, hurts as before. `landing = false` under `[parts]` in a world's `dmzplus-server.toml` gives DragonMine Z's own fall back."
          },
          {
            "lead": "Bio-Android eggs give less strength.",
            "text": "An egg now gives at most a quarter of the strongest being's strength, a fortieth for each scan of someone as strong; `eggStrength` still sets it, and a world made before keeps its own number."
          },
          {
            "lead": "A gravity room at 1× is no longer red.",
            "text": "With its Gravity Device set to 1, as you would on the Moon for Earth's gravity, a room keeps its normal colours; from 2 on it turns red as before."
          },
          {
            "lead": "Moon ice looks like the real thing.",
            "text": "The floors of the craters the Sun never reaches are grey dust with frost in patches, pale blue ice only where there is most, instead of one blue sheet; ground made before stays as it is."
          },
          {
            "lead": "A space pod's menu is a map you fly through.",
            "text": "The planets stand where they really are, turning, and the wheel takes you from one to its star system, to all galaxies and into whatever the mouse points at. Click a place for its air, gravity, trip time and distance, your landing pads as red pins and what you have not found yet as \"???\"; a ship's helm opens the same map. Pod menu in the settings brings the list back."
          },
          {
            "lead": "The star map table is new.",
            "text": "A round table with a small screen between two dials, its compass lying in the glass; over it the planets are small turning globes with their real land, and your ships and those of friends in space are yellow dots. Click the left dial for light or real colours and the right one for this star system or all galaxies, for everyone round the table; click the compass with an empty hand to take it out. Star map in the settings brings the plain cubes back."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A landing stands still behind the pause menu.",
            "text": "The pose of someone coming down from flight trembled there."
          },
          {
            "lead": "A friend just across the way into space keeps their age.",
            "text": "Seen from the other side of it, a child or a larva was drawn as a grown one."
          },
          {
            "lead": "Kids and teenagers are always dressed.",
            "text": "Until their race is grown, at 18 for a human whatever a server sets, a character who wears nothing on the chest or the legs is drawn in the gi or clothes of their race, in the world and on every screen; and a girl has a child's body, where she was drawn with a grown woman's shape at every age."
          },
          {
            "lead": "Killing a Yardrat angers the others.",
            "text": "Only one that survived your hit set those near it on you; killing one outright, or draining or absorbing it, left them all calm."
          },
          {
            "lead": "Children and larvae have a shadow of their own size.",
            "text": "Theirs was as wide as a grown player's."
          },
          {
            "lead": "Bio-Androids and Majins leave vehicles alone.",
            "text": "Vital Drain and Absorption worked on pods, clouds, cars, capsules, ships and armour stands as if they were alive; now both go past them to whoever is behind, and whoever sits in a pod, a Capsule Corp. 576 or a ship flying over a planet is out of their reach, and out of a Namekian's Assimilation. `drainVehicles` under `[races]` brings the old way back."
          },
          {
            "lead": "The first player to join no longer makes a server stand still.",
            "text": "After every start the place of Dr. Gero's lab was worked out only as the first player joined, and everything waited for it, for seconds on a busy server and for up to half a minute in single player; now that is done in the background, and joining waits for nothing. In a new world the quests now learn where the lab is once it is found; until now they did only after the world was opened again."
          },
          {
            "lead": "A swapped piece goes back in your hand.",
            "text": "Trading a piece on an armour stand for the one you hold puts the old one in your hand, not in another slot, and in creative the old one is no longer lost."
          },
          {
            "lead": "A shirt that rips off keeps out of a reserved first slot.",
            "text": "With DragonMine Z's setting that keeps your first hotbar slot free, it could still land there."
          },
          {
            "lead": "The trip display keeps clear of your bars.",
            "text": "On smaller screens or at a large GUI scale DragonMine Z's health, ki and stamina lay over its left end, and its tracked quest over the time; now the display goes under them, or shows as the plain line where that leaves no room."
          },
          {
            "lead": "The trip display has room for every distance.",
            "text": "On the way to Yardrat the first digit of the light-years was cut off; from ten million on it now says 13.3M, and on small screens short trips keep the display."
          },
          {
            "lead": "A parked ship stays in sight.",
            "text": "Away from the planets a ship you stepped out of was gone a few steps from its door, and far between the stars you couldn't fly back to it and a friend's ki aboard jumped all over the sky; now it stays where it is, however far out you fly."
          },
          {
            "lead": "The space compass finds your ship in space.",
            "text": "Set to a ship while you are in space, its needle pointed the wrong way once you were far enough from Earth; now it always points to the ship."
          },
          {
            "lead": "You come back to space where you left it.",
            "text": "On a server that ran on while you were gone, leaving the game in space and coming back put you far from where you had been, away from your parked ship or behind the Moon as it went on; now you are where you were, beside the ship or over the same land."
          },
          {
            "lead": "The painted sky has all its stars again.",
            "text": "With Sky look set to Painted, most of the faint stars were missing since 5.2.0."
          },
          {
            "lead": "Joining a server with planet packs works again.",
            "text": "Once the server had drawn the map of a data pack's planet, everyone who joined was thrown out with \"IllegalArgumentException: planet 8\" or a similar number."
          },
          {
            "lead": "Your space pod stays beside you in space.",
            "text": "Away from the planets, a space pod or Nimbus you got off, put down or summoned was gone after a step or two, and an empty one sank out of sight; now it stays where you left it, and you fly slowly near it, as near a ship you built, and faster the farther you are from it."
          },
          {
            "lead": "Big planets are whole from space.",
            "text": "A data pack's planet more than 100,000 blocks wide, such as a Jupiter or a Saturn, was cut down to a smaller ball with a jagged edge inside its own ring of air when seen from a moon or far out; its land and clouds now reach that ring."
          },
          {
            "lead": "Flying at big planets works as at Earth.",
            "text": "Over a data pack's planet much wider than Earth you now turn upright on the way down, its pull reaches you in space, the land below is loaded before you arrive, and flying out of one in the middle of its star system no longer slides you over the land or drops you back into its world."
          },
          {
            "lead": "Big planets stay in sight.",
            "text": "A planet wider than Earth no longer vanishes while it is still large in the sky."
          },
          {
            "lead": "Big planets look the same on both sides of the border to space.",
            "text": "Their clouds no longer change all at once as you cross it, and with the cube setting their land is no longer white toward its edges."
          },
          {
            "lead": "Ki sense works over big planets.",
            "text": "Someone in space close over one counts as near it, so their coming and going warns you, and is shown where they are."
          },
          {
            "lead": "A big ship no longer holds up the server.",
            "text": "Flying a built ship over land nobody had been to, or coming down from space onto it, made the whole server wait while that land was made; now only the ship waits a moment, and everyone else plays on."
          },
          {
            "lead": "A landing pad on a ship stays whole.",
            "text": "A pad laid on a built ship broke when the ship took off, and left two pad items behind; now it flies with the ship, and lies whole where it lands even if the ship turned on the way. It is taken off the pod menu at take-off and can be added again where the ship sets down."
          },
          {
            "lead": "The space compass names a destroyed data pack planet.",
            "text": "Set to a destroyed planet from a data pack and held in space, it showed a line of code; now it says the planet is destroyed."
          },
          {
            "lead": "Yardrat's Elder no longer sells a level that does nothing.",
            "text": "On a server with `acrossWorlds` or `transmission` turned off he still took the training points for Instant Transmission's 11th level; now he says he can't teach it there."
          },
          {
            "lead": "A bare hand and a reserved first slot work together.",
            "text": "With DragonMine Z's own setting to keep the first hotbar slot free, picked-up items could still land in that slot; now both it and the slot in your hand stay free."
          },
          {
            "lead": "A changed wish setting no longer grants the wrong wish.",
            "text": "After `youthWish` was changed while players were online, a wish picked from the dragon's list could come out as the one beside it; everyone now gets the new list at once."
          },
          {
            "lead": "Making a Bio-Android no longer holds up the server.",
            "text": "Starting one at age 0 made the whole server wait while Dr. Gero's lab was loaded, or its land made for the first time; now the newcomer waits a moment and is set in its tank once the lab is there."
          },
          {
            "lead": "Nobody is shut in a tank with ages switched off.",
            "text": "On a server that turned `age` off, a larva that had left the game in a lab tank came back stuck inside its glass; now it comes back standing in front of the tank."
          },
          {
            "lead": "Getting out of your pod beside a friend in space.",
            "text": "Far out, the pod could count as your friend's if they were nearer to it, and at your first move you were thousands of blocks away from it; now it stays beside you."
          },
          {
            "lead": "Your TV is yours.",
            "text": "On a server with a mod that protects bases, a stranger could switch the TV in yours, even through the wall."
          },
          {
            "lead": "A larva stays hidden among the animals.",
            "text": "With `acrossStrangers` or `strangers` off, Instant Transmission refused to jump to a Bio-Android's larva and so gave away which animal it was."
          },
          {
            "lead": "A new character starts afresh.",
            "text": "One made while `age` was off had the age, or was the larva, of the one before it once `age` was on again; now you are asked for its age."
          },
          {
            "lead": "Protected places are whole.",
            "text": "A bed or a door set just outside Dr. Gero's basement, the demon pot or the Glind tree could reach one block into it."
          },
          {
            "lead": "Worlds you have left are let go of.",
            "text": "The game kept every world you had last seen another player in loaded in memory until you left the server."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.3.0",
    "theme": "Weather",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Weather that comes and goes by place.",
            "text": "Clear sky, clouds, grey, rain and storms lie in areas some 6,000 blocks across that move with the wind over Earth and over data packs' planets with air: a storm comes from one side, passes, and can be left behind. Lightning, monsters in a storm, bees and beds go by the weather where they are; a night slept through a storm ends on a dry morning; `/weather` and the dragon still set one sky for the whole world for a time. The server setting `weather` brings Minecraft's own weather back. The clouds go by the same areas, seen from the ground, from above and from space: an open sky where it is clear, a closed one where it rains. Minecraft's own clouds, if you picked them, thin out over a clear area too."
          },
          {
            "lead": "Three TVs with a weather channel.",
            "text": "A tube set, Capsule Corp's two blocks wide and a wall screen three by two show a map of the land round them with the clouds and rain moving over it, when the next rain or storm comes, and the weather of the next days, which comes true. Right-click opens one large, to switch the channel or see the whole side of Earth. They can be crafted, and where there is no weather they say \"No signal\"."
          },
          {
            "lead": "Morning fog in the valleys.",
            "text": "After a clear night fog gathers in low land with hills on both sides, thickest at sunrise and gone about two and a half minutes later; houses and caves stay free of it."
          },
          {
            "lead": "Rainbows.",
            "text": "With the Sun low behind you and rain in front of you a soft rainbow stands in the sky, with a faint second one outside it."
          },
          {
            "lead": "Weather for data packs' planets.",
            "text": "A planet file's `weather` sets how much of the time its sky is clear, grey, rainy or stormy, and its wind; without it a planet with air has Earth's."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.2.0",
    "theme": "Deep Sky",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "The real stars.",
            "text": "The stars in space and in the night sky are the real ones now, the 9,096 of the Bright Star Catalogue at their real places, brightness and colours, so the constellations show, and the Sun stands among them where it does on the calendar's date; fainter made-up stars fill in round them. The Milky Way glows as it looks from the Sun's place in it, brightest toward Sagittarius, with the Great Rift, the Coalsack and the other dark clouds near the Sun where they really are. The sky is seen from where you are: crossing space, the stars round you shift as you go, near ones sliding past, and the Milky Way changes as you cross it. The brightest stars have a soft glare. Andromeda, the Triangulum Galaxy and the two Magellanic Clouds are where they really are; Namek and Yardrat each lie in a galaxy of their own, and from there the Milky Way is a small spiral far off. M81, Centaurus A, the Sombrero, the Whirlpool and 30 more real galaxies within 30 million light-years are where they really are. Far out between the galaxies, faint far-off galaxies show in every direction. The Orion, Carina, Lagoon, North America and 29 more real nebulae, the Crab and the Veil among them, are where they really are. Nebulae glow along the arms of each galaxy: pink star-forming clouds with dark dust lanes, blue haze round young stars, the shells of dying stars and the broken threads of exploded ones. Flying close to a nebula, it becomes a cloud you can fly into and through. The Milky Way's dust hides what lies behind its plane. The new Sky look setting brings back the painted sky."
          },
          {
            "lead": "The Moon's phases.",
            "text": "At night and from space the Moon dims as the real one does away from full: at quarter about a tenth of its full light, and a third brighter in the last nights before full. By day it stays as it was."
          },
          {
            "lead": "Suns from far off.",
            "text": "Among its planets a sun never shrinks to a dot: it stays at least 1.5° wide. Farther out it becomes a star like the others, as bright as its size and distance make it, and other systems' suns shine among the stars, so a pack's system a few light-years away is a bright star in Earth's night sky."
          },
          {
            "lead": "Airglow.",
            "text": "From space over a planet's night side, a faint green line glows just above the air's blue edge."
          },
          {
            "lead": "Aurorae.",
            "text": "From far enough out to see a planet whole, green rings of aurora with red tops glow round its poles over its night side, slowly moving."
          },
          {
            "lead": "Northern lights.",
            "text": "At night near the poles, around the middles of Earth's north and south sides, green curtains with red tops hang in the sky and ripple slowly, stronger on some nights than others."
          },
          {
            "lead": "Nebulae and galaxies from data packs.",
            "text": "A data pack can add nebulae and galaxies to the sky, placed on Universe 7's map as a pack planet's own star system is; a pack's star system inside a pack's galaxy lies among its stars."
          },
          {
            "lead": "Sky detail.",
            "text": "A new setting beside Sky look: High, the default, turns a nebula up close into a cloud you fly into; Low keeps nebulae as pictures on the sky, for a weak PC."
          },
          {
            "lead": "Sitting still in the space pod.",
            "text": "Your body stays fixed to the seat when you look round, only your head turning, and in first person the view leans with the pod, so you look out from your own eyes."
          },
          {
            "lead": "The trip display's distance in light-years.",
            "text": "Between the stars it counts down in light-years, and nearer in blocks as before; it stood still at one huge number for most of a trip to Namek."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "The space pod no longer shakes on autopilot.",
            "text": "Going round a planet just over its re-entry height, or coming in over a landing spot, its nose jumped up and down every tick; now it flies smoothly, no longer sinks back onto a planet near its corners, heads straight for a landing pad on a planet's far side, and it no longer spins round while falling almost straight down just before a landing."
          },
          {
            "lead": "Faint stars over a lit sky.",
            "text": "On Earth's night sky, faint stars no longer show as dark dots where the sky behind them is lit, as over the Milky Way or a moonlit sky; they lighten it a little instead."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.1.0",
    "theme": "Origins",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Dr. Gero's lab pieces.",
            "text": "New decoration blocks in the Plus creative tab: a standing and a lying android pod, hollow so you can step or climb in, whose lids open and whose numbers you write like a sign's words as you place them (Shift and right-click with an empty hand writes it again), Cell's tank (with a larva in it, empty or broken), Dr. Gero's big machine, a console, a wall of computers with blinking lights, a desk, red, green and grey barrels, a dome lamp, a hanging hose, a ceiling girder, Dr. Gero's square double door and a basement hatch that open by hand or redstone, and a thick floor cable that joins up and runs in under the machines; with them three plain blocks: upright dripstone, its streaks running up and down, lilac lab ceiling panels and pale lab wall plates. They have no recipes yet."
          },
          {
            "lead": "A new Bio-Android begins in Dr. Gero's lab.",
            "text": "Made at 0, it floats as a small larva in one of the tanks in the lab's basement, seeing out through the glass, where nothing harms it and it has no powers; the tank shows it to everyone, also while you are logged off. Its spy drone flies out in front of the tank; each new being it scans is a sample, and twenty grow the larva from its newborn size to a year-old's, which it keeps once out. Its strength comes out when it sheds, as from an egg, up to the strongest being scanned; time adds none in a tank. Hold Jump to break out, or it breaks out by itself a year after going in: the larva digs down through the tank's floor and comes up 200 to 400 blocks away, and the tank stays cracked until another newcomer needs it. Where every tank is taken, it begins as its spy drone only, at the basement's computers, its year and its samples counting at once, and its body appears in the first tank that frees; before the lab is placed it begins as its drone where it stands. With `geroLab = false` or where the lab is DragonMine Z's own, it begins as a larva where it stands. `breakableTanks = true` under `[age]` in a world's `dmzplus-server.toml` lets players smash a tank someone floats in, throwing the larva out with its samples to dig away; it is off, so tanks don't break, and a logged-off player's never does."
          },
          {
            "lead": "A spy drone opens doors.",
            "text": "A short press of Use opens or shuts the door, trapdoor or gate the drone looks at, Dr. Gero's door and hatch among them; holding Use still calls it back."
          },
          {
            "lead": "A Majin or a Glind can begin in the Demon Realm.",
            "text": "Right after a new Majin or Glind is made, a box asks where it begins: the Demon Realm or Earth. A Majin is thrown out of an iron pot over a fire in the First Demon World; a Glind drops as a newborn from the Glind tree in the Second Demon World and grows. The camera watches for a few seconds, and players nearby see it too. The pot and the tree are placed the first time someone begins there; nobody but a creative player breaks or builds on the ground round them, and explosions, mobs, ki attacks, water and lava leave it whole. For a minute after landing other players can't hurt you, unless you hit one first. DragonMine Z's story still begins on Earth, and after a death you come back to life on Earth. `raceStarts = false` under `[parts]` in a world's `dmzplus-server.toml` turns the box off."
          },
          {
            "lead": "A wish to change someone else's age.",
            "text": "Shenron and both Porungas offer \"Change someone's age!\": pick a player within 50 blocks of the dragon, then any age their race can be, younger or older, with the slider or by typing it, and watch them take it on. They change in the same white light as with the wish for youth, keep their birthday, strength, skills and story, and are told who wished it. They are not asked first: `askOtherAge = true` under `[age]` in a world's `dmzplus-server.toml` asks them, with 30 seconds to say yes, and a no costs the wish nothing. `otherAgeWish = false` takes the wish from the dragons."
          },
          {
            "lead": "For other mods.",
            "text": "They can ask whether a block is in Dr. Gero's protected basement, through `PlusLab` in `dev.dmzplus.api`, so a claim or building mod can keep out of it. Through `PlusStarts` a mod can give its own race a start of its own on the same box, and any mod can ask where a player's character began."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "A larva can be sensed.",
            "text": "While you search with ki sense, a Bio-Android larva shows as an animal does, with a green flame and from as near as a cow. Its own ki stays hidden: ki sense shows neither who it is nor how strong, and a scouter still reads nothing. In its egg, in a tank or flying its drone it can't be sensed, as before."
          },
          {
            "lead": "Bio-Androids made at 1 or 2.",
            "text": "A new Bio-Android begins as a larva only when it is made at 0; made at 1 or 2 it begins in its first form. Made younger later, by `/dmzplus age` or the wish for youth, it is a larva under 3 as before."
          },
          {
            "lead": "The Moon goes round once a month.",
            "text": "At 365 days a year each of the Moon's 8 phases now lasts 3 or 4 nights instead of one, so a story month has one full moon, 3 or 4 nights long, and a Saiyan's great ape comes on those nights instead of every 8th night. The Moon and the stars in space go by the same year, and on the Moon a day lasts a month. In a world made before, the Moon and the stars move to their new places once. `monthlyMoon = false` under `[parts]` in a world's `dmzplus-server.toml` gives Minecraft's moon back, a phase a night."
          },
          {
            "lead": "Dr. Gero's lab.",
            "text": "In a new part of the world, Dr. Gero's lab is hidden inside a hill in DragonMine Z's rocky land, only its riveted double door showing, and behind it a hall with a metal wall round the door, walls of upright dripstone, lilac ceiling panels, the android pods 17, 18 and 19, 16's lying pod, the computers, his desk and Dr. Gero himself, and a hatch down to a hidden basement with his big machine and Cell's tanks. Nobody breaks or builds in the basement outside creative, and explosions, mobs, water and lava leave it whole; the hall breaks as other rock does. Being only in the rocky land, it can be far from spawn. `geroLab = false` under `[parts]` in a world's `dmzplus-server.toml` makes DragonMine Z's own lab again, where DragonMine Z puts it."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.0.1",
    "theme": "Comforts",
    "date": "2026-12-18",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "A trip's display.",
            "text": "On autopilot to a planet, in a space pod or a ship you built, everyone aboard sees the pod's computer at the top of the screen: green screens in a light blue panel with where you are going, a row of blocks with your pod moving along it, what the pod is doing, the time left until touchdown and the distance in blocks. It slides down and switches on as the trip starts, counts down from the course as the trip goes, drops when you skip, and writes in your scouter lettering. The Trip time setting can show one plain line instead, such as \"Namek 32:10\". `tripTimer = false` under `[parts]` in a world's `dmzplus-server.toml` turns it off."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "A bare hand stays bare.",
            "text": "While the hotbar slot you have selected is empty, items you pick up, items given by a command and items put back from a crafting grid go to the next empty slot instead, and stay on the ground when every other slot is full, so DragonMine Z's techniques and ki weapons keep working; you can still put something there yourself. `freeHand = false` under `[parts]` in a world's `dmzplus-server.toml` gives back Minecraft's way."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A steady aura.",
            "text": "An aura that stays on no longer blinks and fades in again from nothing when the server lags, when its updates come late or when your game skips a few frames; it starts over only after it was really off, or out of sight for more than a second. `steadyAura = false` under `[parts]` in a world's `dmzplus-server.toml` gives back DragonMine Z's way."
          },
          {
            "lead": "Cooking with a ki blast on servers.",
            "text": "A plain ki blast cooked food only in a single-player world; on a server it left the food as it was."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "5.0.0",
    "theme": "Generations",
    "date": "2026-12-18",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "A story calendar.",
            "text": "Every world now keeps a date, from 1 September of Age 749 on. A story year is 365 Minecraft days, a story day for each: the date changes with Minecraft's day, as you wake from a night's sleep too, and stands still while the daylight cycle is off. The sun and the moon are not changed by it. `yearDays` and `startYear` under `[age]` in a world's `dmzplus-server.toml` set the year's length and the year a new world begins in."
          },
          {
            "lead": "The AGE card.",
            "text": "\"AGE . 749\" shows near the top of the screen as you join, when your character is made and at each new year, with a drum: it fades in, grows for two and a half seconds and fades out. DragonMine Z's saga card waits until it is gone."
          },
          {
            "lead": "Your character's age.",
            "text": "Character creation has an Age page before the class page: from 12 to 30 years, Namekians and Bio-Androids from 0. A character from before this update is asked its age and birthday as you join, and plays on only once it has them."
          },
          {
            "lead": "Characters grow up and grow old.",
            "text": "A kid has a small body with a large head, and the hair of old humans and Saiyans turns grey and their faces get wrinkles. A young Frost Demon has no chest armor or shoulder plates; they grow in from 14 to 18. Strength and health stay the same, and so does the hitbox unless a server has it follow. Each race has its own pace: a human is grown at 18, a Saiyan at 19, a Namekian at 3, and Majins are never kids. You also age while you are logged off, but not while you are dead or once Dr. Gero has made you an android. `aging` under `[age]` can stop the looks at full-grown or keep them as picked."
          },
          {
            "lead": "Bio-Androids begin as a larva.",
            "text": "One made with an age under 3 begins as a tiny brown larva on four legs, with two tall horns and only a new character's strength. It grows to about 40% of its full size over its first year, and only eating makes it larger after that; ki sense can't find you. Drain animals and creatures with Vital Drain, which a larva can use every 10 seconds. After 200 health, at most 40 from one creature, you shed your skin and are in your first form. The empty skin stays where you left it until someone breaks it."
          },
          {
            "lead": "A larva glides.",
            "text": "Press Jump in the air and a larva opens its wing covers and glides down, a little faster than a sprint and much slower than an elytra; look down to dive. Jump again while gliding to beat your wings for a lift of about two blocks, three times before you land. Landing from a glide never hurts, and rockets don't push a larva."
          },
          {
            "lead": "A kid's hitbox, if a server wants it.",
            "text": "With `kidHitbox = true` under `[age]` in a world's `dmzplus-server.toml` a kid's hitbox and camera are as small as its body, and sneaking it fits through gaps one block high, until about 13 for humans, Frost Demons and Glinds and 16 for Saiyans. It is off by default."
          },
          {
            "lead": "The wish for youth.",
            "text": "Shenron and both Porungas now offer \"Make me young again!\": choose how young with a slider or type the age, from 12, or 0 for Namekians and Bio-Androids, up to just below your own. White light comes off you and swells into a ball, and you are that age when it clears; everyone nearby sees it. Your birthday, strength, skills and story stay. `youthWish = false` under `[age]` in a world's `dmzplus-server.toml` takes it from the dragons' lists."
          },
          {
            "lead": "Your age on the character screen.",
            "text": "It stands beside your race; point at it for today's date and your birthday."
          },
          {
            "lead": "Your birthday.",
            "text": "You pick it on the Age page too: choose the month with the arrows or the mouse wheel, then click the day. The page opens on a random day, or on today for a character of 0 years. You stay the age you picked until your birthday. A character made in a test build keeps the one it has. Time spent dead adds no years and doesn't move your birthday."
          },
          {
            "lead": "Wall calendars.",
            "text": "Three to craft and hang on any wall, also in a ship: a paper one (red dye over two paper), Capsule Corp's, whose screen glows in the dark (paper over quartz, redstone and quartz over an iron ingot), and a painted scroll whose mountains change with the season (a stick, then paper, blue dye and paper, then a stick). They show the month, today and your party's birthdays, also of players who are offline, and the paper one and the scroll your age. Right-click one to open it large, flip through the months and see how old everyone is and when they turn a year older."
          },
          {
            "lead": "`/dmzplus year`.",
            "text": "Operators read the calendar's date with it, or move it to another year and month, as with `/dmzplus year 761 10`."
          },
          {
            "lead": "`/dmzplus age`.",
            "text": "Operators make one character another age, their own with `/dmzplus age 14` or another player's with `/dmzplus age <player> 14`; without a number it tells the age."
          },
          {
            "lead": "For other mods and data packs.",
            "text": "They can read the story's date, a player's age, their birthday, and whether a Bio-Android is a larva: mods through `PlusAges` in `dev.dmzplus.api`, data packs with the conditions `dmzplus:story_year`, `dmzplus:character_age`, `dmzplus:birthday`, true on the day itself, and `dmzplus:bio_android_stage`, in predicates, advancements and loot tables. A dragon of their own can offer the wish for youth, as the wish type `dmzplus:youth`."
          },
          {
            "lead": "The age part's switch.",
            "text": "`age = false` under `[parts]` in a world's `dmzplus-server.toml` turns the calendar, the card and all ages off; wall calendars stay up, blank."
          },
          {
            "lead": "Plus's clouds or Minecraft's.",
            "text": "Clouds in the mod's settings menu (`/dmzplus`) can show Minecraft's blocky clouds at their usual height instead, and DragonMine Z's on Namek. Plus's cloud shadows are off with them, and rain still falls where Plus's clouds would be. Yardrat and planets seen from space keep Plus's clouds."
          },
          {
            "lead": "Cooking with a ki blast.",
            "text": "Fire DragonMine Z's plain ki blast (Second Function and right-click) at 5% Power Release or less at the ground beside food lying there and it cooks, as a campfire would cook it, with smoke and a sizzle; fired at more, it burns the food to nothing. `kiCooking = false` under `[parts]` in a world's `dmzplus-server.toml` turns it off."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Super Saiyan 4 bares the chest.",
            "text": "In GT's and Daima's Super Saiyan 4 the chest piece you wear is no longer drawn over the fur; while you wear it, it still protects. `superSaiyan4Chest = false` under `[parts]` in a world's `dmzplus-server.toml` draws it again."
          },
          {
            "lead": "The shirt is ripped off.",
            "text": "On the way to Daima's Super Saiyan 4 your character tears its chest piece off with the arm's swing up; it flies aside and fades, and the piece lands in your inventory for you to put on again. With no room there it stays worn. `rippedShirtComesOff = false` under `[forms]` in a world's `dmzplus-server.toml` always keeps it worn."
          },
          {
            "lead": "Kami's Lookout on the ground, if a server wants it.",
            "text": "With `raisedLookout = false` under `[parts]` in `defaultconfigs/dmzplus-server.toml`, new worlds have it where DragonMine Z puts it instead of at the top of the world; a Lookout that already stands doesn't move."
          },
          {
            "lead": "Every command is under `/dmzplus`.",
            "text": "`/kibond` is now `/dmzplus bond`, and with one player named, as in `/dmzplus bond <player> 0.5`, it is your own bond with them."
          },
          {
            "lead": "Trips follow the year.",
            "text": "On a server with a story year shorter than 99 Minecraft days, pod and ship trips get shorter along with it, down to a quarter of their time; `tripsFollowYear = false` under `[age]` keeps them as they are."
          },
          {
            "lead": "Lighter clouds on Fast.",
            "text": "With Clouds at Fast in Minecraft's Video Settings, Plus's clouds seen from the ground cost the graphics chip about half as much: the same clouds, but smoother. Fancy looks as before."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Back from the Other World on the ground.",
            "text": "King Yemma sent a player with no bed or spawn point of their own to the bottom of Earth's world at its spawn, under the bedrock, when nobody had been near the spawn; now you land on its ground. The same goes for coming down with space switched off, a ship's bed that is gone and a destroyed planet."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.12",
    "theme": "Ship Autopilot Fix (Patch)",
    "date": "2026-12-27",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A ship's skip brings it to its landing spot again.",
            "text": "Skipping a trip to a data pack's planet or moon far from Earth left the ship circling a long way off, and it never landed."
          },
          {
            "lead": "A ship waits over its landing spot while the land below is made.",
            "text": "On a world nobody had been to yet it flew on through the planet and all the way round before it could land. A line above the hotbar says so while it waits."
          },
          {
            "lead": "Ships and space pods no longer circle over small planets and moons.",
            "text": "On autopilot a ship flew past its landing spot again and again over a moon about half as wide as ours, and so did a pod on a slow connection; both now slow down as they come near."
          },
          {
            "lead": "Planets round the Sun no longer slip away from you.",
            "text": "A data pack's planet could move as fast as you fly near it, so ships and space pods never reached it; it now takes you along from farther out, through a slept night too."
          },
          {
            "lead": "What you leave near a data pack's planet is still there after a restart.",
            "text": "Starting a world again put ships, pods and players in space about 100,000 blocks away from a planet round the Sun."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.11",
    "theme": "Giant Planets Fix (Patch)",
    "date": "2026-12-23",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Very big planets no longer take hours to land on.",
            "text": "The height where a data pack's planet begins stops at 6,000 blocks, reached by a planet four times as wide as Earth; the widest ones began at up to 700,000, two and a half hours of falling. The flight down to them is as quick as to a planet that wide, by hand and in a pod."
          },
          {
            "lead": "Very big planets keep their size as you come nearer.",
            "text": "With the planet shape set to Sphere, one more than about 15 times as wide as Earth was drawn too small on the way in, and the widest shrank to a tiny ball."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.10",
    "theme": "Loose Ends (Patch)",
    "date": "2026-12-23",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Your Nimbus comes to you only on Earth.",
            "text": "Called in space or on another planet it stays where it is, and you are told so."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A launch climbs evenly on a server.",
            "text": "The server pulled your pod or ship back again and again on the way up, and your pod on its autopilot near a planet and down onto it."
          },
          {
            "lead": "You keep your seat while you are gone.",
            "text": "If you left a server seated in a ship and it climbed to space without you, you came back in the empty sky and fell; now you are aboard, in your seat."
          },
          {
            "lead": "A refused take-off leaves the doors as they are.",
            "text": "A ship kept on the ground by an ID block or a protected area shut all its doors first."
          },
          {
            "lead": "No half beds at a ship's edge.",
            "text": "In a ship in space a bed or a door could be set with one half outside the ship, where nothing can be built; now it is refused."
          },
          {
            "lead": "Less work for big servers.",
            "text": "A ship's take-off and landing no longer write every map and every other mod's file to disk at once, and each spot's own time of day and ki sense take the server less time."
          },
          {
            "lead": "Baba makes you wait exactly a day.",
            "text": "It was up to half a day more or less, by where you died."
          },
          {
            "lead": "Landing holds to the ground.",
            "text": "A dash you had no stamina for ended the landing pose, and leaving the game on the way down hurt you once you were back; now you come down unhurt either way."
          },
          {
            "lead": "No rain above the clouds.",
            "text": "With `space` turned off it still rained up there."
          },
          {
            "lead": "No second Nimbus.",
            "text": "A Nimbus broken while `nimbus` was off, or put down from its item then, could be called as a second one once it was on again."
          },
          {
            "lead": "Being thrown by a Yardrat no longer holds up the server.",
            "text": "It waited for the land you were thrown to; now only you do."
          },
          {
            "lead": "Long wind-ups work.",
            "text": "On a server that makes Instant Transmission's wind-up longer than 8 seconds, the land you jump to could be gone again before you got there."
          },
          {
            "lead": "Ki sense names creatures and masters in your language.",
            "text": "On a server they were always in English."
          },
          {
            "lead": "A changed server setting reaches everyone at once.",
            "text": "The games of players who were online kept the old one until they joined again."
          },
          {
            "lead": "A bed aboard outlasts a crash.",
            "text": "If the server crashed in the minutes after your ship took off or landed, you came back to life at the world's spawn instead of in your bed aboard."
          },
          {
            "lead": "No dead ships in the compass.",
            "text": "A server that stopped while a ship was just taking off left a second row for it in the space compass."
          },
          {
            "lead": "Danger warnings keep their minute.",
            "text": "After a respawn or a change of world the screen could go dark again at once; now the minute between two runs on."
          },
          {
            "lead": "A Nimbus sent away in space is gone.",
            "text": "It was often left hanging out there instead, one more each time."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.9",
    "theme": "Instant Transmission Fix (Patch)",
    "date": "2026-12-23",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Instant Transmission no longer pulls you back.",
            "text": "On a slow connection a jump could throw you back to where you had raised your fingers the moment you arrived, and with the mod Too Fast on the server that froze it for everyone, for minutes after a jump to a ship in space."
          },
          {
            "lead": "Too Fast can no longer freeze the server.",
            "text": "On a server with that mod, or in your own world, a player or a pod that is all at once more than 256 blocks from where it was is put back, where the server used to load all the land in between and stand still; fast flight stays as it was."
          },
          {
            "lead": "In space your fingers stay up.",
            "text": "A ship that flew off without you could lower them as if you had walked."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.8",
    "theme": "Ki Sense Update (Patch)",
    "date": "2026-12-22",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "You feel a friend's death from afar.",
            "text": "When someone you know dies out of your sight, on another planet too, the world goes dark for a second and a streak in their aura's colour crosses your screen from where they were."
          },
          {
            "lead": "You see how hurt someone is.",
            "text": "The more hurt anyone you sense is, the more their aura tears into wisps and loses its colour, and so does the flame on monsters and animals; far away, a dying ki is a loose cloud of specks."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Only being hurt makes an aura unsteady.",
            "text": "Running out of ki no longer makes it flicker, and someone holding back is small but whole."
          },
          {
            "lead": "Danger warnings come less often.",
            "text": "After one has darkened your screen, other strong ki only glow at its edge for a minute, unless one is far stronger than you and the last was not; Danger warnings in the settings makes it shorter, longer or every time."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.7",
    "theme": "Big Ships Fix (Patch)",
    "date": "2026-12-22",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A big ship no longer holds up the server.",
            "text": "Flying a built ship over land nobody had been to, or coming down from space onto it, made the whole server wait while that land was made; now only the ship waits a moment, and everyone else plays on."
          },
          {
            "lead": "A landing pad on a ship stays whole.",
            "text": "A pad laid on a built ship broke when the ship took off, and left two pad items behind; now it flies with the ship, and lies whole where it lands even if the ship turned on the way. It is taken off the pod menu at take-off and can be added again where the ship sets down."
          },
          {
            "lead": "The space compass names a destroyed data pack planet.",
            "text": "Set to a destroyed planet from a data pack and held in space, it showed a line of code; now it says the planet is destroyed."
          },
          {
            "lead": "Yardrat's Elder no longer sells a level that does nothing.",
            "text": "On a server with `acrossWorlds` or `transmission` turned off he still took the training points for Instant Transmission's 11th level; now he says he can't teach it there."
          },
          {
            "lead": "A Nimbus called in space comes again.",
            "text": "Called away from the planets, your Nimbus appeared ahead of you and hung there; now it flies to you as it does on the ground."
          },
          {
            "lead": "Getting out of your pod beside a friend in space.",
            "text": "Far out, the pod could count as your friend's if they were nearer to it, and at your first move you were thousands of blocks away from it; now it stays beside you."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.6",
    "theme": "Big Planets Fix (Patch)",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Big planets are whole from space.",
            "text": "A data pack's planet more than 100,000 blocks wide, such as a Jupiter or a Saturn, was cut down to a smaller ball with a jagged edge inside its own ring of air when seen from a moon or far out; its land and clouds now reach that ring."
          },
          {
            "lead": "Flying at big planets works as at Earth.",
            "text": "Over a data pack's planet much wider than Earth you now turn upright on the way down, its pull reaches you in space, the land below is loaded before you arrive, and flying out of one in the middle of its star system no longer slides you over the land or drops you back into its world."
          },
          {
            "lead": "Big planets stay in sight.",
            "text": "A planet wider than Earth no longer vanishes while it is still large in the sky."
          },
          {
            "lead": "Big planets look the same on both sides of the border to space.",
            "text": "Their clouds no longer change all at once as you cross it, and with the cube setting their land is no longer white toward its edges."
          },
          {
            "lead": "Joining a server with planet packs works again.",
            "text": "Once the server had drawn the map of a data pack's planet, everyone who joined was thrown out with \"IllegalArgumentException: planet 8\" or a similar number."
          },
          {
            "lead": "Your space pod stays beside you in space.",
            "text": "Away from the planets, a space pod or Nimbus you got off, put down or summoned was gone after a step or two, and an empty one sank out of sight; now it stays where you left it, and you fly slowly near it, as near a ship you built, and faster the farther you are from it."
          },
          {
            "lead": "Ki sense works over big planets.",
            "text": "Someone in space close over one counts as near it, so their coming and going warns you, and is shown where they are."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.5",
    "theme": "Far Ships Fix (Patch)",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "A parked ship stays in sight.",
            "text": "Away from the planets a ship you stepped out of was gone a few steps from its door, and far between the stars you couldn't fly back to it and a friend's ki aboard jumped all over the sky; now it stays where it is, however far out you fly."
          },
          {
            "lead": "The space compass finds your ship in space.",
            "text": "Set to a ship while you are in space, its needle pointed the wrong way once you were far enough from Earth; now it always points to the ship."
          },
          {
            "lead": "You come back to space where you left it.",
            "text": "On a server that ran on while you were gone, leaving the game in space and coming back put you far from where you had been, away from your parked ship or behind the Moon as it went on; now you are where you were, beside the ship or over the same land."
          },
          {
            "lead": "Faint stars over a lit sky.",
            "text": "On Earth's night sky, faint stars no longer show as dark dots where the sky behind them is lit, as over the Milky Way; they lighten it a little instead."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.4",
    "theme": "Take-Off and Landing (Patch)",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Taking off and landing have their sounds.",
            "text": "Taking off from the ground with the flight key plays a whoosh, and coming down to the ground still flying plays a thump, for you and everyone near."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Letting go of flight in the air is a landing.",
            "text": "You stop and come straight down with your hands up and one leg raised, with a whistle that grows until the ground and a thump on it, and it costs no health and no ki from any height; from lower than 7 blocks there is only the thump. A fall because your ki ran out, or a blow that knocks you out of it, hurts as before. `landing = false` under `[parts]` in a world's `dmzplus-server.toml` gives DragonMine Z's own fall back."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.3",
    "theme": "Space Pod Shake Fix (Patch)",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "The space pod no longer shakes on autopilot.",
            "text": "Going round a planet just over its re-entry height, or coming in over a landing spot, its nose jumped up and down every tick; now it flies smoothly, no longer sinks back onto a planet near its corners, heads straight for a landing pad on a planet's far side, and no longer spins round while falling almost straight down just before a landing."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.2",
    "theme": "Instant Transmission Freeze Fix (Patch)",
    "date": "2026-12-21",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "No more freezing with the fingers up where planets line up.",
            "text": "Planet names stacked under one ring, as Earth's and the Moon's from Yardrat, could freeze the game the moment Instant Transmission was held."
          },
          {
            "lead": "Names no longer cover one another.",
            "text": "Where people sensed close together spread out under the crosshair, as Dende and Mr. Popo do from far off, a name that would cover another now sits a line higher, and with the fingers up a planet's name moves down under theirs."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.1",
    "theme": "Sun in the Middle (Patch)",
    "date": "2026-12-20",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "A sun in the middle of a pack's star system.",
            "text": "A planet file's own star system can put its one sun in the middle with `middle_sun`, so the pack's other planets go round that sun as planets go round ours; without it the planet stays in the middle, as before."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.3.0",
    "theme": "Signature",
    "date": "2026-12-20",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Planets in Instant Transmission's view.",
            "text": "With your fingers up, every planet you have been to, and Earth, is marked by name where it lies, so you know which way to focus for someone there."
          },
          {
            "lead": "For other mods.",
            "text": "Two entity tags: a mob in `dmzplus:fighters` shows to ki sense as a fighter's aura with its name, as DragonMine Z's people do, and a mob in `dmzplus:no_ki` has no ki, so it is never sensed, read by a scouter or carried along by a jump."
          },
          {
            "lead": "The crater's size.",
            "text": "A server setting, `craterSize`, sets how many blocks across a space pod's crater is, the Ginyu Force's pods' too, and the wider it is the deeper it goes."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Pod craters look like the land they hit.",
            "text": "A space pod's crater shows the ground its dig uncovers, grass, dirt or stone, instead of rocky dirt, with a few magma blocks near where the pod hit, and is 20 blocks across and 6 deep instead of 17 and 5."
          },
          {
            "lead": "Yardrat's buildings have insides.",
            "text": "The buildings in Yardrat's towns, the lone towers out in the land and the landing towers are no longer solid all the way through: each has a doorway on its ground floor and floors every five blocks, with a hole in each to fly up through; only land a world makes from now on gets them, and buildings already standing stay solid."
          },
          {
            "lead": "A step out of Yardrat's ponds.",
            "text": "The ground right round the water of the ponds in Yardrat's towns is a block lower, level with the water, so you can climb out of one; only land a world makes from now on has it."
          },
          {
            "lead": "A heavy planet weighs you as a gravity room does.",
            "text": "On a data pack's planet heavier than Earth, its gravity is DragonMine Z's gravity there: the character screen shows it, it lowers your stats and trains you, and you move as in a gravity room set to that number, no heavier."
          },
          {
            "lead": "A gravity room overrides a planet's gravity.",
            "text": "In the room of a running Gravity Device its setting is the gravity, whatever the planet's: on the Moon a room set to 1 gives Earth's jumps and falls again."
          },
          {
            "lead": "Ki sense's range is a setting.",
            "text": "`range` under `[kisense]` in a world's `dmzplus-server.toml` sets how far Ki Sense 10 reaches, 550 blocks by default, and each level reaches a tenth of it, so level 1 now reaches 55 blocks instead of 100 and level 5 275 instead of 300."
          },
          {
            "lead": "Ki sense reaches its whole range at once.",
            "text": "A press of F4 searches as far as your level reaches straight away, with no holding the key to spread it; a second press stops the search, however long it is held."
          },
          {
            "lead": "Holding back is felt from nearer.",
            "text": "How far someone's ki carries to ki sense now goes by the battle power they show, their power release included, not by what they would show at their full release; someone hiding at 5% or less still carries to the people who know them as they would at 5%."
          },
          {
            "lead": "Far off, only ki you know.",
            "text": "From another planet, ki sense's search and its warnings now reach only the people you know; a stranger or a creature there is found only by standing still and focusing toward its planet, until it comes within about 8,000 blocks of the planet you are on, where it is felt as anyone near."
          },
          {
            "lead": "Instant Transmission to anyone you sense on another planet.",
            "text": "From level 11, a jump to another planet goes not only to people you have met but to anyone your ki sense finds there, a stranger or a creature. `acrossStrangers = false` under `[transmission]` in a world's `dmzplus-server.toml` keeps players you have never met out of reach; creatures stay reachable."
          },
          {
            "lead": "Who a jump takes along.",
            "text": "`takeAlong` under `[transmission]` sets who is carried along by someone else's jump: `EVERYONE` touching them, as before, or `PARTY`, only players in their DragonMine Z party. Only those who will come along flicker with them as they wind up."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "The visor's ARRIVING countdown.",
            "text": "How soon a coming ki arrives now goes by the real clock over the last three seconds, so it no longer shows too few seconds on a lagging server or jumps at a single dash or stop."
          },
          {
            "lead": "Flying out of a big planet.",
            "text": "A data pack's moving planet many times Earth's size, such as a Jupiter, no longer sends you straight back down each time you fly up into space from it."
          },
          {
            "lead": "Long trips no longer freeze between the stars.",
            "text": "On a trip to another star, such as Yardrat to Namek, a space pod could stop for good partway, its rider unable to steer or get off, and a skip left it where it was; it now flies on to the end."
          },
          {
            "lead": "Back from the Other World on the ground.",
            "text": "King Yemma sent a player with no bed or spawn point of their own to the bottom of Earth's world at its spawn, under the bedrock, when nobody had been near the spawn; now you land on its ground. The same goes for coming down with space switched off, a ship's bed that is gone and a destroyed planet."
          },
          {
            "lead": "A steady aura.",
            "text": "An aura that stays on no longer blinks and fades in again from nothing when the server lags, when its updates come late or when your game skips a few frames; it starts over only after it was really off, or out of sight for more than a second. `steadyAura = false` under `[parts]` in a world's `dmzplus-server.toml` gives back DragonMine Z's way."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.2.1",
    "theme": "Neighbours",
    "date": "2026-12-16",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "More Yardrats.",
            "text": "300 live in Yardrat's capital and 100 in each other town, ten times as many as before; towns you have already been to get the new ones when you next come near."
          },
          {
            "lead": "Yardrats on the streets.",
            "text": "Two in five of a town's people stand on its paved streets and they keep to them as they walk about, and a town's people no longer slowly gather round its middle."
          },
          {
            "lead": "Trips to Yardrat land by the capital.",
            "text": "With no landing pad, every pod and ship comes down just outside Yardrat's capital, wherever it comes from, no longer on the side of the planet it reaches first."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Joining on Yardrat no longer crashes.",
            "text": "The game could crash a few seconds after you joined a world or server while standing on Yardrat or its moon."
          },
          {
            "lead": "The landing pad's message.",
            "text": "Clicked in a world that isn't a planet, such as the Nether, a pad says it goes in your pod menu only on planets, no longer only on Earth, the Moon and Namek."
          },
          {
            "lead": "The autopilot no longer stops in space on a slow server.",
            "text": "While the server ran slowly, a space pod could leave its rider behind a few hundred blocks over the planet and hang there for good."
          },
          {
            "lead": "Yardrat's name.",
            "text": "The autopilot, the space compass, landing pads and the star map say Yardrat and Yardrat's Moon instead of `dmzplus.planet.yardrat`."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.2.0",
    "theme": "Residents",
    "date": "2026-12-15",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "The Yardrats.",
            "text": "Yardrat's peaceful people, small round ones in five colours and tall pink ones: they leave you alone until you attack one, then it and the Yardrats near it come after you; their hits do no harm, but each may send you to another planet, a chance set by `throwChance` under `[yardrats]` in a world's `dmzplus-server.toml` (a quarter by default)."
          },
          {
            "lead": "Yardrat's Elder.",
            "text": "Pybara stands on the dais of his hall in Yardrat's capital. Right-click him to learn Instant Transmission, as from Goku."
          },
          {
            "lead": "Instant Transmission level 11.",
            "text": "Yardrat's Elder teaches it to players at level 10 for 4,400 training points, the 11th line of Instant Transmission's costs in DragonMine Z's `skills.json`; DragonMine Z's skill menu no longer upgrades past level 10. Level 11 jumps to another planet, space or a realm: to a player you have spent 15 minutes near in all, unless they hide their ki, or to a master you have met there, at DragonMine Z's fee for changing worlds (from Earth: Namek 2,000 more ki, the Moon 500, space 1,000, Yardrat 3,300). A meeting is remembered until 60 days pass without one. Whoever touches you comes along, and jumping to someone in a ship lands you inside it. `acrossWorlds = false` under `[transmission]` in a world's `dmzplus-server.toml` keeps every jump in one world. Where DragonMine Z reckons by the level, such as how far a shared revive's teleport reaches, it counts as one level more."
          },
          {
            "lead": "The Ginyu Force's space pod.",
            "text": "DragonMine Z's space pod with the Ginyu Force's mark on its sides, in Plus's creative tab. It is ridden, flown, landed and picked up as DragonMine Z's pod is."
          },
          {
            "lead": "The Ginyu Force crash in.",
            "text": "In DragonMine Z's Frieza saga, Guldo, Recoome, Burter, Jeice and Ginyu each come down in a Ginyu Force pod about 24 blocks from you as their fight starts, dig a crater, and climb out to fight; the pods stay. Ginyu in Goku's body comes as before. `ginyuPods = false` under `[parts]` gives DragonMine Z's own arrival back."
          },
          {
            "lead": "Instant Transmission's ki costs as settings.",
            "text": "Under `[transmission]` in a world's `dmzplus-server.toml`, `kiPerBlock` sets what each block of a jump within one world costs (0.2, DragonMine Z's 5 for every 25 blocks), `worldCosts` gives each world a number, a jump between two worlds costing the gap between their numbers, and `otherWorldCost` sets what a jump to or from a world with no number costs (10,000)."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Yardrat needs a Ginyu Force pod the first time.",
            "text": "Yardrat and Yardrat's Moon show as \"???\" in every space pod's and ship's menu until you have been there; a Ginyu Force pod can fly to Yardrat before that. `ginyuPods = false` under `[parts]` in a world's `dmzplus-server.toml` opens both to every pod and ship."
          },
          {
            "lead": "Pods and ships land outside Yardrat's towns.",
            "text": "With no landing pad, a trip to Yardrat comes down clear of the town it would have landed in: a pod's crater and a ship's whole hull stay outside the outer buildings."
          },
          {
            "lead": "Yardrat's Anime look from space.",
            "text": "Anime now wraps the whole planet in thick, dark yellow and green streaks of cloud, with red parts and near-black spots in them; no land shows between them."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "The Elder's hall.",
            "text": "The opening in its floor at the top of the stairs is no longer a block too wide, so there is no drop beside the steps."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.1.0",
    "theme": "Yardrat",
    "date": "2026-12-15",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Yardrat and its moon.",
            "text": "Yardrat, the planet of its own star system past Namek, and its small moon are in the space pod's list and out in space; a pod takes a few minutes longer to Yardrat than to Namek."
          },
          {
            "lead": "Yardrat's blocks.",
            "text": "Its teal sand and rock, the white and purple walls of its cities with their trims, glass, lights, paving, floors, panels and signs, a landing pad's plates, a ship's hull and window, and its moon's dust in seven colours and its rock, in Plus's creative tab; each drops itself."
          },
          {
            "lead": "Yardrat's ground and its cities.",
            "text": "Teal dunes, rock cliffs in one or two steps, rock formations ringed by white spikes, and cities: a green inner city of white towers inside a ring of water and an outer ring of purple buildings, a landing tower by the water with a pad for ships and bridges across. The capital, twice as wide, has the Elder's hall; other towns lie about every 4,000 blocks, and lone purple towers stand in the sands. Each world's land and towns come from its seed."
          },
          {
            "lead": "Yardrat's sky.",
            "text": "Yellow, under yellow clouds that cover most of it, deep amber with glowing clouds at sunset and dark by night, with its sun and its moon in it."
          },
          {
            "lead": "Yardrat from afar.",
            "text": "Distant Horizons draws Yardrat's sands, rock formations and towns far out, from the same rules as the world."
          },
          {
            "lead": "Yardrat's capital from space.",
            "text": "Its buildings show on the planet under its clouds, from space and on the way down."
          },
          {
            "lead": "Yardrat's capital is a master building.",
            "text": "As with Kami's Lookout, ki attacks and fights can't break it; DragonMine Z's game rule `allowKiGriefingMasterStructures` allows it again."
          },
          {
            "lead": "Yardrat's moon's ground.",
            "text": "Pale dust plains and rougher highlands, craters from a few blocks to 700 wide, the big ones with a rim and a peak, and violet and red-violet streaks round it; as on the Moon nothing lives there, no weather comes and no Oozaru, under a black sky."
          },
          {
            "lead": "Yardrat's moon's shadows.",
            "text": "As on the Moon, its craters and hills cast long, near-black shadows at sunrise and sunset, near and far."
          },
          {
            "lead": "Bigger planet files.",
            "text": "A planet file's size may now go past Earth's 25,600, as large as fits inside the world's border round its centre; a bigger planet switches to space higher up."
          },
          {
            "lead": "Planet detail.",
            "text": "A new setting under Planets: Low, the default, draws a planet bigger than Earth from far off as coarsely as its size makes it; High draws it up to twice as sharp once you are on it, for more memory."
          },
          {
            "lead": "Yardrat from space.",
            "text": "A new setting under Clouds: Realistic, the default, shows Yardrat seen from far out as its teal sand under yellow clouds; Anime wraps it in thick yellow and green streaks of cloud with its teal land between them and a teal glow."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.0.2",
    "theme": "Wind-Up",
    "date": "2026-12-15",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Instant Transmission's wind-up as settings.",
            "text": "Under `[transmission]` in a world's `dmzplus-server.toml`, `windUpSeconds` sets how long you flicker before vanishing at level 1, `fastestWindUpSeconds` how long at `fastestWindUpLevel` and above, and the levels between go evenly from one to the other; 6 seconds, 1 second and level 10 by default."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.0.1",
    "theme": "Look Up",
    "date": "2026-12-13",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Masters straight overhead.",
            "text": "With the fingers up, masters on one spot straight overhead, such as King Kai and King Yemma seen from Earth, now hang in a line below it and the crosshair picks each as you look a little lower; before, they split to either side of the crosshair and neither could be picked."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "4.0.0",
    "theme": "Transmission",
    "date": "2026-12-13",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Instant Transmission's switch.",
            "text": "`transmission = false` under `[parts]` in a world's `dmzplus-server.toml` gives Instant Transmission back to DragonMine Z: its tap, its menu and its instant jump; it is apart from ki sense's own switch."
          },
          {
            "lead": "Taking others along.",
            "text": "Anyone touching you when you vanish, players and creatures, comes along and lands beside you; DragonMine Z's masters, items and vehicles stay, and so does anyone hit while you flicker."
          },
          {
            "lead": "For other mods.",
            "text": "`TransmissionEvent` tells other mods when someone commits to a jump, vanishes and lands, and lets them stop the first two."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Instant Transmission.",
            "text": "H raises two fingers to your forehead: the world goes black with a faint grid at your feet, ki sense's search opens at its whole reach, and you stand still. Masters you have met always show, at the spot DragonMine Z remembers. Look at a glow and press H again to commit (someone you follow is picked already, so H twice jumps to them): you flicker for 6 seconds at level 1, down to 1 second at level 10, then vanish. Damage before that breaks it, with the ki spent; Shift lowers your hand before you commit, with nothing spent. Jumps stay within one world, and DragonMine Z's menu and quick hop are gone while the switch is on."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.4.4",
    "theme": "Side by Side",
    "date": "2026-12-14",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Citadel.",
            "text": "The game no longer stops while loading when Citadel (needed by Alex's Mobs, Alex's Caves and others) is installed beside DragonMine Z Plus."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.4.3",
    "theme": "Smooth Crossing",
    "date": "2026-12-14",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Server freezes when a pod crosses.",
            "text": "A player far from the server who rode a space pod between space and a planet could freeze the whole server for up to half a minute, on servers that let fast moves through (such as with Too Fast); now the moves their game sent from the world they left are dropped."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.4.2",
    "theme": "Doorway",
    "date": "2026-12-13",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Sliding doors.",
            "text": "Five doors that slide into the wall round them as they open: the Frieza Force door, whose top slides up and its two wings to the sides; the Capsule Corp door, with a blue band and a round window or plain white, which opens by itself as you walk up and shuts once you have gone; and a door split down the middle, in Capsule Corp white or Frieza Force grey. Placed in a gap in a wall, each fills it from side to side and from floor to top, up to 5 blocks each way (`width` and `height` under `[doors]` in a world's `dmzplus-server.toml`, 1 to 8), and is 2 wide and 3 tall anywhere else. They open by hand from either side and by redstone, and a ship shuts them as it takes off. No recipe yet: they are in the creative tab."
          },
          {
            "lead": "The iris door.",
            "text": "A round hatch for a floor or a ceiling: eight curved blades in a steel ring that turn and draw back into it, leaving a round hole to drop or fly through. Placed in a square hole it fills it, up to 3 blocks across (`irisSize` under `[doors]`, 2 to 8), lying flush with the floor or ceiling round it; anywhere else it is 2 by 2. It opens by hand from above or below and by redstone, and its ring can still be stood on. No recipe yet."
          },
          {
            "lead": "Light strips.",
            "text": "Glowing strips in pale blue, white, red and yellow, laid on a floor, a wall or a ceiling as a carpet is laid: on a wall they run level, or upright when placed sneaking; on a floor they run the way you look. Click near an edge of the face or in its middle to lay it there, at the foot or the top of a wall for a corridor's lines. They give light 10 and drop when what they lie on is broken. No recipe yet."
          },
          {
            "lead": "Floor grating.",
            "text": "A metal floor 2 pixels thick that you see through, with square holes or with slats: a full floor that lies flush with the blocks round it, a slab, and stairs that lead straight up or down. The slats run the way you look as you place it. No recipe yet."
          },
          {
            "lead": "Pipes.",
            "text": "Thin and thick pipes that join every pipe beside them as fences join, with a dark collar where two meet. The end of a run reaches on into the wall, floor or ceiling straight ahead, and a pipe on its own reaches into the block you placed it against. No recipe yet."
          },
          {
            "lead": "The locker.",
            "text": "A Frieza Force locker 1 block wide and 2 tall that holds 27 stacks, as a chest does; its door swings open on its hinge while anyone has it open. Hoppers and comparators work with it, and it keeps what it holds when a ship flies. No recipe yet."
          },
          {
            "lead": "The battle armour stand.",
            "text": "A mannequin in a navy suit on a stone base, 2 blocks tall, that wears a helmet, a chest piece, leggings, boots and a scouter, DragonMine Z's battle armour as well as any other. Use it with a piece of armour or a scouter to put it on; with an empty hand, use it where a piece is worn to take it off. A scouter shows over its left eye in its own lens colour. No recipe yet."
          },
          {
            "lead": "The captain's chair.",
            "text": "A Frieza Force chair with purple or blue cushions, lit buttons on its arms and a tall back. It is a ship seat: use it to sit, and placed in front of the helm it is the pilot's. No recipe yet."
          },
          {
            "lead": "The star map table.",
            "text": "A round table that shows a hologram of the planets once a space compass is put in it: its star system's suns, Earth, and every planet the player who put the compass in has been to, each out along its bearing from the table with its name and distance, the nearest bunched toward the middle and the farthest at the edge. Everyone who looks sees that player's map. Use it with a space compass to put it in, with an empty hand to take it out. No recipe yet."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "The ship's door fits its gap in height.",
            "text": "Placed in an opening up to 5 blocks tall, the ship's door fills it from floor to top, as it already fills it from side to side, and its ramp is as long as the door is tall; anywhere else it stays 3 tall. `shipDoorHeight` under `[ships]` in a world's `dmzplus-server.toml` sets the tallest opening it fills, 3 to 8. Doors already placed keep their height."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.4.1",
    "theme": "Open Horizons",
    "date": "2026-12-12",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Distant Horizons updates.",
            "text": "The mod runs with any Distant Horizons 3.x from 3.3.3 on, 3.4.1 included, instead of only 3.3.3 and 3.4.0, so the game still starts after Distant Horizons updates."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.4.0",
    "theme": "Scouter",
    "date": "2026-12-12",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Two new scouters.",
            "text": "Two of DragonMine Z's scouters, of any colours, make a green Newer Scouter in any crafting grid, the inventory's too, and two Newer Scouters make a blue Scouter Visor. Both are worn where DragonMine Z's scouters are."
          },
          {
            "lead": "The new scouters' looks.",
            "text": "The Newer Scouter is worn as a thin bar of green glass over the left eye, and the Scouter Visor as a band of blue glass across both eyes, each with an earpiece and an icon of its own. They show from the cosmetic slot too, and with the scouter switch off."
          },
          {
            "lead": "The scouter's switch.",
            "text": "`scouter = false` under `[parts]` in a world's `dmzplus-server.toml` gives every scouter back to DragonMine Z, the two new ones too, and a crafting grid mends two worn scouters again instead of making the next; it is apart from ki sense's own switch."
          },
          {
            "lead": "The scouter's own key.",
            "text": "N turns a worn scouter on and off (Controls, DragonMine Z Plus). It stays on when you log out and back in, and goes off when you take it off."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "The scouter's display.",
            "text": "A scouter that is on shows its glass at the left of the screen, in the worn scouter's colour. Look at someone within 20 blocks and it locks on and counts their battle power up over four seconds, with a reticle on them; otherwise it points to the nearest ki stronger than yours in your world, up to about 17,500 blocks off, with how far it is. The Newer Scouter adds whether it is a player, their race and the threat; the Scouter Visor spans both eyes, reads everyone in view and says how soon a ki arrives."
          },
          {
            "lead": "Scouter lettering.",
            "text": "The scouter writes its words in scouter lettering, a pixel version of Hackesta's DBS Scouter, and its numbers in Minecraft's letters. Scouter lettering in the mod's settings menu (Ki sense) can use Minecraft's letters throughout, or scouter lettering for the numbers too, with dots for commas."
          },
          {
            "lead": "The scouter's sounds.",
            "text": "A scouter clicks as it turns on and off, clicks twice as it locks on, its scanning plays while the number climbs, the old scouters' and the newer ones' each their own, and it beeps once the number is read in full. A burst is heard by everyone near; the rest only by the wearer."
          },
          {
            "lead": "A scouter bursts.",
            "text": "An old scouter no longer loses a use for each reading past 150,000,000: it bursts the moment its count passes 200,000, and is gone: it blows up at the wearer's ear in an orange flash with sparks and a little grey smoke, and pink smoke rolls over the wearer's own view for a moment. A Newer Scouter bursts past 1,500,000,000, and a Scouter Visor shows a blank reading past 15,000,000,000 instead."
          },
          {
            "lead": "DragonMine Z's scouters on the face.",
            "text": "DragonMine Z's four scouters show on whoever wears them, story characters too, glass and earpiece, instead of hidden under the face and hair."
          },
          {
            "lead": "F4 with a scouter on.",
            "text": "F4 searches whatever you wear, and putting a scouter on no longer stops a search; DragonMine Z's scouter display no longer shows."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.3.0",
    "theme": "Afar",
    "date": "2026-12-12",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Ki on other worlds.",
            "text": "Searching, focus, following and warnings now reach the Moon, Namek, other planets and space: a ki there shows where its world is in your sky, strangers on a far world blur into one, and your friends stand out."
          },
          {
            "lead": "The Otherworld and the Demon Realm.",
            "text": "People you know in the Otherworld or the Sacred World of the Kais are felt straight overhead, and in the Demon Realm straight underfoot, and they feel the people they know back; the Nether, the End and the Time Chamber stay out of reach."
          },
          {
            "lead": "Coming close.",
            "text": "Someone strong, or someone you know, felt far out in space or on another world warns you again when they come close to your planet, within about 8,000 blocks of it."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Over a planet's edge.",
            "text": "Someone on another side of a planet, just past its edge, is felt where they really are, below your horizon, instead of where the flat land would put them."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.2.5",
    "theme": "Touchdown",
    "date": "2026-12-09",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Everything in 2.8.1, Soft Landing.",
            "text": "Coming down over an edge or a corner of the Moon, Earth or Namek, you and your ship are pushed gently onto the nearest side and come down there, instead of sinking into the planet."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.2.4",
    "theme": "Rewired",
    "date": "2026-12-09",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Everything in 2.8.0, Switchboard.",
            "text": "Space, the time of day per spot and the Nimbus can be turned off under `[parts]` in a world's `dmzplus-server.toml`, beside ki sense's own setting, and a seat placed while sneaking faces you."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.2.3",
    "theme": "Flame",
    "date": "2026-12-09",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "The surge flame.",
            "text": "While you search, everyone you sense wears DragonMine Z's surge flame, the fiery border of a full charge, instead of Minecraft's outline: animals and monsters in the same colours, people in white until you know them and then in their own aura colour, with their aura still round it. It burns thin and calm on something far weaker than you and thick and wild on something far stronger, still through walls and on far ones too. Someone already burning with their own flame, at a full charge or as a supervillain, still wears only one: it keeps its own colours and is sized like the rest. With a shader pack, animals and monsters keep the outline."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.2.2",
    "theme": "Fighters",
    "date": "2026-12-07",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Outlines.",
            "text": "While you search, the animals and monsters you sense glow with Minecraft's outline through walls instead of an aura: red for monsters, yellow for those that fight only when provoked, green for animals. Players and fighters past the five auras shown are outlined in white. A new entry in the Ki actions menu turns outlines off and on."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Auras for fighters.",
            "text": "Only players and DragonMine Z's own people, its masters, saga enemies and villagers, show as auras. Only a player can be \"Unknown ki\": anyone else shows their name."
          },
          {
            "lead": "Danger in a search.",
            "text": "A ki at least about as strong as yours always shows while you search, as far as you can feel, whatever you chose to sense, and never in a crowd. A dark haze pours from its aura in the warnings' colour: gold about as strong, orange stronger, red ten times or more, and the air in it swirls round with the smoke, more the stronger the ki. The one that just warned you pulses for ten seconds. Minecraft's Distortion Effects setting scales the swirl, and Haze distortion in the mod's settings menu makes the air shimmer like heat over a road instead."
          },
          {
            "lead": "Holding back.",
            "text": "How strong someone looks goes by what they show now, their release included, against your full power: their aura's size, the haze, the warnings and whether they always show. Someone holding back looks smaller and gives no warning until they power up. From Ki Sense 5, a faint ghost round their aura shows how big it would be at full power."
          },
          {
            "lead": "Focus by standing still.",
            "text": "From Ki Sense 5, standing still for three seconds while you search focuses your sense, in place of holding your look still. You can look around freely: it reaches far the way you look. Moving ends it; hovering and riding count as standing still."
          },
          {
            "lead": "Sensing: Fighters.",
            "text": "\"Sensing\" in the Ki actions menu goes Everything, Players, Fighters and Friends: Fighters, in place of Creatures, leaves animals and monsters out."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.2.1",
    "theme": "Aura",
    "date": "2026-12-07",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Ki sense's aura.",
            "text": "While you search, each ki you sense shows as DragonMine Z's own sense aura instead of a glow, still through walls: white for a stranger, in their aura colour for someone you know. An aura is as big as it is in the world, with no limit: a ki a hundred times yours has an aura ten times as wide, so a very strong ki is seen from far off, and standing inside its aura tints your screen. An aura flares when its ki powers up, shrinks to a flicker and goes out when its owner hides, and flickers when its owner is hurt."
          },
          {
            "lead": "Streaks at the edges.",
            "text": "White streaks rush in from the edges of the screen when a search starts and while its reach spreads, then stay faint. Focusing one way draws them in toward the middle instead of darkening the edges."
          },
          {
            "lead": "Crowds up close.",
            "text": "Ki near each other show as one aura only when they also look close together from where you stand: up close each has its own, and a group far off is still one."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.2.0",
    "theme": "Danger",
    "date": "2026-12-07",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Feeling ki.",
            "text": "With the Ki Sense skill you are warned without searching, once a second, of three things: a ki coming into your reach, a ki that jumps by 15% or more, and a ki that is gone. A jump carries a ki twice as far for 4 seconds, so a power-up farther off is felt as well, and someone who stops hiding their ki by powering up counts as a jump. A ki that is gone is the ki of someone you know or follow, or of a player at least about as strong as you who hides, dies, logs out or leaves the world; one who only moves out of your reach is not. A ki weaker than yours warns only if you know its owner, and a creature that spawns inside your reach does not warn. A glow shows at the edge of your screen on the side the ki is on and stays on that side as you turn: blue for a weaker ki, gold for one about as strong as yours, orange for a stronger one, a red double beat for one ten times yours or more, pale grey for one that is gone. The glow is broad at Ki Sense 1 and narrow at 10. Feeling reaches as far as your level's whole range, and a bond carries it farther as it does a search. Each ki warns you once in 10 seconds by coming or jumping, and once by being gone."
          },
          {
            "lead": "A stronger ki.",
            "text": "When a ki stronger than yours arrives or surges, everything but players and creatures goes dark for a moment, a streak of light crosses the screen (orange for an arrival, red for a surge), the view shakes, debris lifts off the ground round you and a sound plays. Minecraft's Distortion Effects setting scales the shake and Darkness Pulsing the dark."
          },
          {
            "lead": "Warnings on or off.",
            "text": "A new entry in the Ki actions menu turns these warnings off and on. They are on by default."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.1.0",
    "theme": "Bonds",
    "date": "2026-12-06",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Bonds.",
            "text": "Players who spend time within 32 blocks of each other build a bond: after about an hour together you know each other, and after ten hours the bond is full. Time counts double while both are in the same DragonMine Z party. Time spent idle, with nothing done and the view not turned for a minute, does not count."
          },
          {
            "lead": "Bonds fade.",
            "text": "Apart for more than a day, a bond fades: a full bond is down to a tenth after a month. A bond that once reached half keeps that tenth. After 60 days without meeting nothing is left."
          },
          {
            "lead": "People you know.",
            "text": "While you search, the ki of someone you know glows in the aura colour they picked, with their name on it while your crosshair is on it or it is slid apart from others. It never joins a crowd, always shows besides the five strongest, and is drawn over other glows, with a ring in its colour while it overlaps one."
          },
          {
            "lead": "A bond carries ki farther.",
            "text": "The ki of someone you have a bond with reaches you from farther away: up to ten times as far at a full bond."
          },
          {
            "lead": "Friends.",
            "text": "\"Sensing\" in the Ki actions menu has a fourth choice, Friends: only the players you know."
          },
          {
            "lead": "Suppression.",
            "text": "A new entry in the Ki actions menu, for while you hide at a power release of 5% or less. Partial: the people who know you still sense you. Complete: no one does. Partial is the default."
          },
          {
            "lead": "Mark as enemy.",
            "text": "A new entry in the Ki actions menu marks the player on your crosshair as an enemy: their glow while you search, if you know them, or the player in sight within 64 blocks, glass in between or not; a stranger only where their name tag shows. Choose it again to unmark. Someone you marked senses you no farther than a stranger would, and not at all while you hide. They are not told."
          },
          {
            "lead": "A command to set a bond.",
            "text": "`/kibond <player> <player>` shows an operator the bond between two players who are online, and `/kibond <player> <player> <0 to 1>` sets it: 0.1 is knowing each other, 1 a full bond, 0 none."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "3.0.0",
    "theme": "Sense",
    "date": "2026-12-06",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Searching for ki.",
            "text": "With the Ki Sense skill, tap F4 to search: the world turns grey and every ki that carries to you glows on its owner, through walls and hills, small and dim for a ki weaker than yours, big and bright for a stronger one, and dimmer as its owner loses health and ki. Tap F4 again to stop."
          },
          {
            "lead": "Reach.",
            "text": "A tap reaches two fifths of your level's range. Hold F4 and it spreads to the whole range in 3 seconds and stays where you let go. The range is 100 blocks at Ki Sense 1 and 550 at 10 for a ki of 1,000. A stronger ki is felt from farther, up to ten times that range, and a weaker one from less far: a cow from a third of it. A ki that jumps by 15% or more is felt twice as far for 4 seconds."
          },
          {
            "lead": "Hiding.",
            "text": "A power release of 5% or less hides your ki from everyone, as the anti-ki cloak and an android's upgrade do. An invisibility potion does not hide it."
          },
          {
            "lead": "Crowds.",
            "text": "Ki within 8 blocks of each other show as one glow. Only the five strongest glows show at once, besides the one you follow, a crowd you opened and what focus reaches, and glows that overlap slide apart while your crosshair is on them."
          },
          {
            "lead": "Picking and following.",
            "text": "B picks the glow on your crosshair. A crowd opens into its four strongest. A person is followed: marked with a diamond that stays after you stop searching, until you pick them again, they hide or they leave your range."
          },
          {
            "lead": "What you sense.",
            "text": "A new entry in the Ki actions menu switches your search between everything, players and creatures."
          },
          {
            "lead": "Focus.",
            "text": "From Ki Sense 5, keeping your crosshair on one direction for 3 seconds while you search reaches far past your range that way, from twice your range at level 5 to ten times at level 10."
          },
          {
            "lead": "A server setting for ki sense.",
            "text": "`kiSense` in `dmzplus-server.toml`, on by default: off, F4 is DragonMine Z's own ki sense again."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "No numbers in ki sense.",
            "text": "With the mod's ki sense on, F4 no longer opens DragonMine Z's combat mode with its bars, battle power label and damage numbers. A scouter still takes F4 while you wear one."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.8.1",
    "theme": "Soft Landing",
    "date": "2026-12-09",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Landing over a planet's edge.",
            "text": "Coming down over an edge or a corner of the Moon, Earth or Namek, you and your ship are pushed gently onto the nearest side and come down there, instead of sinking into the planet and coming out high above its ground."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.8.0",
    "theme": "Switchboard",
    "date": "2026-12-09",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Parts a server can turn off.",
            "text": "Under `[parts]` in a world's `dmzplus-server.toml`, a server can turn off space, the time of day per spot or the Nimbus, and what DragonMine Z and Minecraft do comes back; items and blocks stay, and a change counts from the server's next start."
          },
          {
            "lead": "Space off.",
            "text": "DragonMine Z's space pods take you straight to the planet with their own menu, flying up never leaves the overworld, the sky, clouds and weather are DragonMine Z's and Minecraft's, there is air everywhere, helms do not take off and planets cannot be destroyed or restored; whoever joins in space or on the Moon is moved to their spawn point."
          },
          {
            "lead": "Time of day per spot off.",
            "text": "The overworld has Minecraft's one clock for sleeping, phantoms, mob spawning and the sky."
          },
          {
            "lead": "Nimbus off.",
            "text": "The Nimbus is DragonMine Z's own, with no owning it, calling it, standing on it or putting it down in the air; owners count again once it is back on."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Seats facing you.",
            "text": "A seat placed while sneaking faces you, instead of the way you look."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.7.3",
    "theme": "Check-In",
    "date": "2026-12-08",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Earth can be destroyed.",
            "text": "Another mod, or an operator with `/dmzplus planet destroy earth`, can destroy Earth like the Moon and Namek, unless the server lists it in `protectedPlanets`; while it is destroyed nobody can be on it."
          },
          {
            "lead": "Back in the Otherworld.",
            "text": "A player whose spawn point is on a destroyed planet now comes back to life in DragonMine Z's Otherworld, where it puts the dead, instead of at Earth's spawn."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.7.2",
    "theme": "Greenhouse",
    "date": "2026-12-08",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Natural blocks in ships, by server setting.",
            "text": "A server can list natural blocks such as terracotta in `allowedBlocks`, under `ships` in its settings, and a helm then takes them into a ship like any other block, on its outside too."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Farms aboard ships.",
            "text": "Dirt, farmland, crops, water, leaves and other natural blocks inside a ship now fly with it; on the ship's outside, such as a garden on an open deck or a wall of plain stone, they still stay behind and stop the take-off."
          },
          {
            "lead": "Ships must be closed in.",
            "text": "A ship takes off only when a roof, walls, glass or doors close in all its seats; an open ship, such as one with no roof, is turned away and the helm's box marks its gaps."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.7.1",
    "theme": "Charted",
    "date": "2026-12-08",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Planets from data packs (experimental).",
            "text": "A data pack can make any of its worlds a planet with a file in `dmzplus/planets/`: it goes round the Sun or another planet, or has a star system of its own, with its own size, pull and air, and you fly up out of it into space and land on it as on Earth. The page for modders, https://kiziro.com/dmz-plus/docs/, shows the file; its format may still change."
          },
          {
            "lead": "Every planet in the sky.",
            "text": "Space draws every planet in view, from the farthest in, not only the main one of a star system, and you see the others from a planet's ground too."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.7.0",
    "theme": "Shattered",
    "date": "2026-12-08",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Destroyed planets.",
            "text": "Another mod, or an operator with `/dmzplus planet destroy`, can destroy the Moon or Namek, and `/dmzplus planet restore` brings it back as it was: a destroyed planet is gone from every sky, with its eclipses and the full moon, nobody can travel to it, and anyone on it dies. A server can protect a planet with `protectedPlanets` in its settings."
          },
          {
            "lead": "For mod makers.",
            "text": "Other mods can find the Moon in the sky, destroy and restore planets, and hear when it happens: the page for modders, https://kiziro.com/dmz-plus/docs/, has the calls."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.6.5",
    "theme": "Wide Shot",
    "date": "2026-12-07",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "The whole ship in third person.",
            "text": "Sitting at a helm in space, third person shows the whole ship from outside, as it already does while a ship flies in a planet's sky."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.6.4",
    "theme": "Sleep Tight",
    "date": "2026-12-07",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Sleeping pods.",
            "text": "Beds for your ship in three looks, Med, Bunk and Capsule Corp, two blocks long and open on top: you lie down in one and it sets your spawn point, as a bed does."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Beds in space.",
            "text": "A bed in space no longer explodes: you lie down at any time and stay in bed until you get up, and it sets your spawn point, without a night passing."
          },
          {
            "lead": "Beds aboard a ship.",
            "text": "A ship's bed keeps your spawn point wherever the ship flies or lands; you come back in it on the ground, in space or on another planet, and aboard in a seat while it flies."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.6.3",
    "theme": "All Clear",
    "date": "2026-12-06",
    "sections": [
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Blocks in a ship's way.",
            "text": "A ship with blocks inside it that do not go along, such as dirt, crops, leaves or water, no longer lifts off and gets stuck on them: the take-off is stopped, the blocks are named above the hotbar and marked red in the helm's box."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.6.2",
    "theme": "New Horizons",
    "date": "2026-12-06",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Distant Horizons 3.4.0.",
            "text": "The mod now runs with Distant Horizons 3.4.0 as well as 3.3.3; before, the game did not start with 3.4.0."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Far terrain on a Mac with Distant Horizons 3.4.0.",
            "text": "On a Mac, Distant Horizons 3.4.0 stops drawing its far terrain when you join a world, with \"Renderer disabled\" in the chat; with the mod it keeps drawing."
          },
          {
            "lead": "The seatbelt sign when you fly by yourself.",
            "text": "After a ship had brought you down to a planet and landed, the seatbelt sign came on when you flew up into space on your own. It stays off now."
          },
          {
            "lead": "The Moon's edges up close.",
            "text": "Near the Moon as a cube, a strip of space showed between two of its sides. They meet now."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.6.1",
    "theme": "Shipshape",
    "date": "2026-12-06",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Master structures stay put.",
            "text": "A ship can no longer be made from DragonMine Z's master structures, such as Kami's Lookout, Frieza's ship or Vegeta's pod, nor land on or right beside one; `shipsInMasterStructures` in `dmzplus-server.toml` allows it."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "No craters in master structures.",
            "text": "A space pod that comes down on autopilot onto or right beside one of DragonMine Z's master structures lands without a crater."
          },
          {
            "lead": "A creative tab of its own.",
            "text": "Every item of the mod is in its own DragonMine Z Plus tab, after DragonMine Z's tabs, instead of spread over Minecraft's."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.6.0",
    "theme": "Shipyard",
    "date": "2026-12-06",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Autopilot.",
            "text": "In the space pod's menu, Travel to Earth, the Moon or Namek flies you there: from the ground the pod launches, in space it flies on as if held forward, round any planet in the way, and over the planet it drops straight down onto the land at full speed. Any movement key, jump or sneak takes the pod back. The pod glows white with a blue trail all the way, for everyone who sees it. The Moon is in the menu now; the menu's other places teleport you as before."
          },
          {
            "lead": "The skip.",
            "text": "On autopilot, a Skip button in the pod's menu counts down ten seconds, then takes you through a tunnel of blue light to 1,000 blocks above the planet. Any movement key, jump or sneak in the countdown stops it and the autopilot; nothing stops the tunnel."
          },
          {
            "lead": "Landing pads.",
            "text": "A Landing Pad, made from a slime block in the middle of 8 red terracotta, lays a round red mat 5 blocks across with a pale violet rim, flat as a carpet, in one go. Each pad you lay is a row in your space pod's menu under its planet, \"Earth: Kame House\", only for you: name it in the box that opens, rename it by right-clicking it with an empty hand, and shift-right-click anyone's pad to add it to your menu or take it off. Travel on a pad's row and the autopilot comes down on its middle, bounces twice with a puff of dust, and leaves no crater; Travel on the planet's own row lands on the pad you laid or added there last. Breaking any part takes up the whole pad and gives the item back."
          },
          {
            "lead": "Craters.",
            "text": "A space pod that comes down on autopilot hits the ground hard and leaves a crater 17 blocks across and 5 deep, lined with rocky dirt. Chests and other blocks that hold items stay. No crater on water or lava, or on land that is protected."
          },
          {
            "lead": "Standing on a Nimbus.",
            "text": "Stand on Nimbus, in DragonMine Z's Actions menu (X), puts you on your feet on a Flying Nimbus or Black Nimbus in a fighting stance instead of sitting: feet apart, one fist forward. Choose it again to sit. Other players see you stand."
          },
          {
            "lead": "Your own Nimbus.",
            "text": "The first player to ride a Nimbus owns it; others can still ride it, and shift-right-clicking your own Nimbus gives it up. Broken by a hit, its item can only be picked up by you and the Nimbus can still be called; if that item despawns, Master Korin gives you a new one."
          },
          {
            "lead": "Calling your Nimbus.",
            "text": "Call Nimbus, in the Actions menu, brings your Nimbus, even with someone on it, who rides along: it rises over the land, flies to you and comes down in front of you. From far away it comes out of the sky ahead of you; from another world it first sets anyone aboard down there."
          },
          {
            "lead": "Sending your Nimbus away.",
            "text": "Send Nimbus away, in the Actions menu, sets anyone aboard down, then your Nimbus flies off into the sky until you call it."
          },
          {
            "lead": "Putting down a pod or a Nimbus anywhere.",
            "text": "Use a space pod, Flying Nimbus or Black Nimbus with no block in reach and it appears in the air in front of you, in space too."
          },
          {
            "lead": "Settings for skips and craters.",
            "text": "`skipTrips` and `podCraters` in `dmzplus-server.toml` turn the skip and the craters off."
          },
          {
            "lead": "A ship helm.",
            "text": "Place it and everything linked to it is its ship: each block that touches the helm or another block of the ship, corners included. Natural ground such as dirt, stone, sand, water, leaves and plants is never taken. A box shows round the ship for ten seconds after you place the helm and whenever you look at it: green when the ship fits the size limit, red when it is too big."
          },
          {
            "lead": "A ship size setting for servers.",
            "text": "`shipLength`, `shipHeight` and `shipWidth` in `dmzplus-server.toml`: 118, 44 and 117 blocks by default, the size of DragonMine Z's Frieza's ship."
          },
          {
            "lead": "A door width setting for servers.",
            "text": "`shipDoorWidth` in `dmzplus-server.toml`: the widest gap a ship door fills, 5 blocks by default, from 1 to 8."
          },
          {
            "lead": "A door stairs setting for servers.",
            "text": "`shipRampDrop` in `dmzplus-server.toml`: how many blocks below a ship door its stairs look for ground, 8 by default, from 1 to 16."
          },
          {
            "lead": "A ship seat.",
            "text": "A white seat with blue cushions and a headrest. Use it to sit down; sneak to get up."
          },
          {
            "lead": "A ship door.",
            "text": "The Capsule Corp door, 3 blocks tall with an arched top. Placed in a gap in a wall up to 5 blocks wide it fills the gap from one side to the other; in a wider gap or in the open it is 2 blocks wide. Use it and it folds down outward into a ramp 3 blocks long, or lies flat where the ground is level with it; use it again and it folds back up. It needs the 3 blocks in front of it free. Where the ramp would end in the air, as on a ship that stands on legs, the door folds down further and stairs slide out of it down to the ground, one block down for each block out, so you can walk up into the ship. The stairs reach ground up to 8 blocks below the door; with none that near the door opens into its ramp. It plays a 2-second door sound as it opens and as it shuts."
          },
          {
            "lead": "An ID block.",
            "text": "A panel when placed on a wall, a small pedestal when placed on the ground. Whoever places it uses it to list up to 16 players by name."
          },
          {
            "lead": "Recipes.",
            "text": "The seat, the door, the ID block and the helm are crafted from iron ingots, quartz and redstone, the helm with a compass; all four are in the Functional Blocks tab."
          },
          {
            "lead": "Taking off.",
            "text": "Use the helm for its menu. Take off lifts the ship off the ground for you to fly; Launch then climbs straight up, as the space pod's does. The ship needs a ship seat right in front of the helm's panel: that is the pilot's seat. Everyone inside the ship's box is put in the nearest free seat, its doors shut and its blocks are packed up; whoever finds no seat stays behind. Animals, villagers, item frames and whatever else is inside go with the ship. With an ID block aboard, only the players it lists can take off or sit in the pilot's seat. While a ship is packed up or set down, a few seconds for the largest, its blocks cannot be broken and none can be placed in its way."
          },
          {
            "lead": "Flying a ship.",
            "text": "In the sky a ship is flown from the pilot's seat as DragonMine Z's Capsule Corp. 576 is, where you look and at its speed: about 14 blocks a second, about 22 sprinting. It turns toward where you look while you fly forward, a large ship more slowly. It stops at whatever it meets and breaks nothing. DragonMine Z's space pod menu key (H) opens the menu from the pilot's seat."
          },
          {
            "lead": "Landing a ship.",
            "text": "Fly a ship onto the ground and let it rest, or pick Land in the menu and it comes down by itself; jump takes it back. Where it settles it becomes blocks again, turned to the nearest quarter turn, with everyone in their seats. Only grass, flowers and snow give way under it. It does not land on water or lava, nor on land you may not build on: a line above the hotbar says so. With nobody in the pilot's seat for ten seconds it comes down by itself; with nobody aboard at all, over land it may not land on, it waits in the sky until one of its crew is back."
          },
          {
            "lead": "A ship in space.",
            "text": "Flown up into space, a ship is its blocks again and you walk its deck: aboard you breathe and stand as on Earth. Whoever sits in the seat at a helm flies it: hold forward and it flies along its nose, up or down as you look, and turns toward where you look. The ship's blocks stand still and space moves round it. It flies as fast as the space pod, and let go it stops and stays where it is. Only who is aboard goes along: whoever floats beside it stays behind when it flies off, and others come to it only while it stands still. Flown back down into a planet's sky it is one vehicle again, everyone aboard in a seat."
          },
          {
            "lead": "The space compass's menu.",
            "text": "Using the space compass opens a menu like the space pod's, with Set where the pod's has Travel: pick a row and press Set, and the compass points there. It lists Earth, Namek and the Moon, and under them every ship you have been aboard, the last one first. Earth can always be picked; Namek and the Moon once you have been there, and until then they are greyed out. In a world played before this update, the planets you come to from now on count. A ship's row reads \"Earth: Kame Cruiser\": where the ship is, then your name for it, or \"Ship at\" and where it stands if you have not named it. With a ship's row picked, Name opens the box a landing pad is named in, and Forget takes the ship off your list, which holds 16 ships."
          },
          {
            "lead": "Finding your ship.",
            "text": "Set to one of your ships, the space compass's needle points to where the ship is in space, also when it stands on a planet; in the world the ship is in, it points straight to it; in any other world it spins."
          },
          {
            "lead": "A ship seen from outside.",
            "text": "Players flying in space see a ship that is within 320 blocks of them: where it is, as it turns and flies, with what was built on it since it took off. The players aboard it and the players outside see each other within 128 blocks. A ship in space is lit as by day whatever the time on Earth, and so is everything within 160 blocks of it, fading out by 320. Flying in space slows down near the ship you last flew in, as it does near a planet, so you can fly up to it."
          },
          {
            "lead": "Things left in space.",
            "text": "An item dropped in space floats and stays where you dropped it, and a Flying Nimbus or space pod you get off stays where you left it: each keeps its place over the planet and is there when someone comes back, however far you flew meanwhile. An item thrown off a ship's deck floats beside the ship and is left behind when it flies on, and what lies loose on the deck when a ship flies down stays in space where the ship left it."
          },
          {
            "lead": "Autopilot from the helm.",
            "text": "Pick Earth, the Moon or Namek in the helm's menu and press Travel: from the ground the ship takes off and climbs to space, in space it turns its nose onto its course and flies there, going round a planet in the way, and over the place it comes down and lands by itself as with Land. The trip is the ship's: everyone aboard can leave their seats and walk about while it flies. Holding forward or back in the pilot's seat takes the ship back. With nobody aboard a ship in space stops. The menu's other places are greyed out at a helm: a ship you build does not teleport."
          },
          {
            "lead": "A ship onto a landing pad.",
            "text": "Your landing pads are rows in the helm's menu too, each under its planet. Travel on a pad's row and the ship flies to that planet on autopilot and comes down onto the pad's middle."
          },
          {
            "lead": "The skip from the helm.",
            "text": "On a ship's autopilot, Skip in the helm's menu counts down ten seconds, then takes everyone aboard through the tunnel of blue light to 1,000 blocks above where the ship comes down. In space the menu opens from the pilot's seat with DragonMine Z's pod menu key, or by using the helm."
          },
          {
            "lead": "A ship's glow.",
            "text": "A ship you built is drawn in the space pod's white and blue glow while it climbs in its launch and while it comes down on autopilot, with the blue trail behind it. In space a ship glows whenever it moves, flown by hand or on autopilot: for everyone who sees it from outside and, fainter, for everyone aboard. In a planet's sky the glow is not drawn in first person aboard."
          },
          {
            "lead": "The seatbelt sign.",
            "text": "Aboard a ship a small sign at the top of the screen is lit while you have to sit: from take-off until the ship is in space, and from when it sinks toward a planet from about 400 blocks above the height where space ends until it has landed. On autopilot it is lit on the way down only above the place the trip ends, not while the ship goes round a planet. It chimes and says \"Seatbelt sign on\" or \"Seatbelt sign off\" when it changes. While it is lit, pressing the sneak key once or holding it does not get you up from your seat; pressing it twice within a second does."
          },
          {
            "lead": "Seats on the way down.",
            "text": "When a ship leaves space for a planet, everyone aboard who stands is put in the nearest free seat. With nobody at the helm, the pilot's seat goes to the ship's last pilot, or to whoever stands nearest it and may steer. Whoever gets no seat is told so and stays in space."
          },
          {
            "lead": "Doors shut by themselves.",
            "text": "A ship's open doors shut when it takes off, when it starts to fly in space and when it leaves space for a planet."
          },
          {
            "lead": "The helm's menu in the sky.",
            "text": "The pilot of a ship in the sky opens the helm's menu by using the helm in front of their seat, as on the ground, or with DragonMine Z's space pod menu key."
          },
          {
            "lead": "A ship's front.",
            "text": "A helm's menu has two tabs to its left, Flight and Ship. Flight is the menu as it was. On Ship you pick which side of the ship is its front: ahead of the pilot's seat, to the pilot's right, behind the pilot, to the pilot's left or above the pilot, and press Set. The ship flies with that side first: in a planet's sky it turns that side to where the pilot looks, in space its engines push that way and that side turns toward the pilot's look, and on autopilot that side points along the course. The seats, the helm and the rest of the ship stay as built, so the pilot looks toward the front to fly straight on, and can turn their head that far in their seat. A helm that was never set, and every ship built before, leads with the side ahead of the pilot's seat as before. The tabs are there at a helm on the ground and in space; in a planet's sky there are none, so land to change the front. In space only a player who may steer the ship can set its front; on land a server protects, only a player who may break blocks there."
          },
          {
            "lead": "The top as a ship's front.",
            "text": "With Above the pilot picked, the ship stands upright in a planet's sky, as it climbs and as it comes down, and turns as a ship whose front is ahead of the pilot's seat. In space it flies where the pilot looks and its top swings round to point that way: the pilot looks straight up to fly straight on and can look all the way round, and holding back the ship backs straight down. Within 8,000 blocks of a planet the top does not swing, because the planet turns the ship's floor toward it. On autopilot the top points along the course out there, and the ship turns over on the way in and comes down on its base."
          },
          {
            "lead": "The front on a ship's box.",
            "text": "The box round a ship, shown when you place or look at its helm, has the ship's front side filled in."
          },
          {
            "lead": "Building aboard in space.",
            "text": "In space a ship is built on only inside the size it took off with."
          },
          {
            "lead": "Ships and protected land.",
            "text": "A ship does not take off from land where its pilot may not break blocks: the box round it turns red."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Flying vehicles go where you look.",
            "text": "In flight the Flying Nimbus, the Black Nimbus, the space pod, the Capsule Corp. 576 and Frieza's capsule fly along where you look, up and down too: back goes the other way, left and right slide sideways and level, the dash goes where you look, and jump and sneak still climb and sink. Each keeps its own speed and pick-up; on the ground Frieza's capsule and the car drive as before."
          },
          {
            "lead": "Your own flight in space.",
            "text": "Flying on your own in space, you go as fast as your fly level allows: at level 10 as fast as before, at level 5 half as fast, at level 1 a tenth, and a faster fly speed adds nothing there. Riding a vehicle keeps the speed it had."
          },
          {
            "lead": "The space pod points where it goes.",
            "text": "In space a flying space pod turns the way it moves, not the way you look, and tips its nose up or down as it climbs or falls, and you lean with it. On a launch and coming down onto a planet it stays level. Its glow lies along the way it moves, the pod at its front, and goes the moment the pod hits the ground."
          },
          {
            "lead": "No smoke from the space pod.",
            "text": "A flying space pod leaves no trail of smoke behind it."
          },
          {
            "lead": "A faster launch.",
            "text": "The space pod's launch takes about 10 seconds from sea level to space instead of 30, in a white glow with a blue trail instead of flames and smoke."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.5.1",
    "theme": "Landfall",
    "date": "2026-12-05",
    "sections": [
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Namek's land.",
            "text": "Namek's land has the shape it has in the anime: about seven tenths green sea, flat plains of blue grass a few blocks over the water, plateaus with flat tops and straight sides 16 blocks high, some with a second step, shelves along some cliffs, caves under some plateaus that open at a cliff's foot, islands in up to three layers, small low islands dotted over the sea, and a few rock pillars, stout or tall, with grooved sides, buttresses and a low bank at the foot. No mountains, no lava lakes or springs on the surface, and fewer trees. DragonMine Z's blocks, villages, buildings and Dragon Balls stay. In a world you already have, Namek land that was already visited keeps its old shape, with a hard edge where new land begins; Namek's map from space is made again."
          },
          {
            "lead": "Planet maps in a new world.",
            "text": "The map of the planet you are at is made first, so at Namek you no longer wait for all six sides of Earth's."
          },
          {
            "lead": "The mod's name.",
            "text": "The mod is spelled DragonMine Z Plus, with a space, in the Mods list and the settings menu, as DragonMine Z is."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Riding in space.",
            "text": "A space pod, or anything else you ride, no longer flickers after every 256 blocks of a straight flight in space, with the pod's door closing again and \"Press Left Shift to Dismount\" showing, and no longer stops there for good. Crossing y 1,500 the pod's door stays closed too. A Capsule Corp. 576 ridden across y 1,500 no longer plays its door sound."
          }
        ]
      }
    ],
    "status": "built"
  },
  {
    "v": "2.5.0",
    "theme": "Namek",
    "date": "2026-12-05",
    "sections": [
      {
        "name": "Added",
        "items": [
          {
            "lead": "Namek in space.",
            "text": "DragonMine Z's Namek is a planet in space, in a star system of its own with three suns, 8 million light-years from Earth. Fly up past y 1,500 on Namek and you are in space above the spot you left; fly down to it from space and you land on the spot below you. From space it is a green ball with its own land under pale streaks of cloud, and far away its three suns are one point of light that splits into three as you come closer."
          },
          {
            "lead": "Namek's sky.",
            "text": "On Namek it is always day: a green sky with three suns, white, gold and blue-white, that go round the sky, and the mod's clouds in Namek's colours. DragonMine Z's dark sky while the dragon is summoned stays."
          },
          {
            "lead": "The trip to Namek.",
            "text": "A space pod held forward takes about 33 minutes from Earth to Namek. Only a space pod keeps speeding up past the edge of a star system, about 50 times Earth's distance from the Sun; flying on your own or in another vehicle you get no faster beyond it. DragonMine Z's pod menu still teleports you as before."
          },
          {
            "lead": "A launch.",
            "text": "A Launch button in the space pod's menu sends the pod straight up, speeding up like a rocket: from sea level to space in about 30 seconds. Any movement key, jump or sneak stops it. It works on Earth, the Moon and Namek."
          },
          {
            "lead": "A space compass.",
            "text": "Crafted from a compass and an Eye of Ender. In space its needle points to Earth or to Namek; use it to switch between the two. While you hold it in space the planet's name shows above the hotbar, with \"above\" or \"below\" when the planet lies well off your level. Outside space the needle spins."
          },
          {
            "lead": "Space dust and streaks.",
            "text": "Flying in space, faint dust streams past you. At a space pod's speed between the stars, streaks join it and the pod is wrapped in a white glow with a blue trail, which other players see too."
          },
          {
            "lead": "A setting for Namek's clouds.",
            "text": "In the settings menu: the anime's cream clouds (the default), the manga's orange ones, or DragonMine Z's green."
          },
          {
            "lead": "A trip setting for servers.",
            "text": "`tripTime` in `dmzplus-server.toml` shortens trips between the stars: 1.0 is the 33 minutes, 0.25 the least."
          }
        ]
      },
      {
        "name": "Changed",
        "items": [
          {
            "lead": "Suns from far away.",
            "text": "A sun never looks smaller than a bright star, so the Sun stays in view as a point of light until far outside its star system."
          },
          {
            "lead": "Heat near any sun.",
            "text": "Heat now counts every sun of the star system you are in, so Namek's three suns burn as the Sun does."
          },
          {
            "lead": "The space pod's Travel from space.",
            "text": "Used in space, the pod's Travel lands you on the ground of the planet you picked, over the same spot as the land below you; from the ground it works as before."
          }
        ]
      },
      {
        "name": "Fixed",
        "items": [
          {
            "lead": "Far colours with Distant Horizons.",
            "text": "Far terrain built from saved chunks is coloured by its own biomes instead of as plains, so Namek's far water is green, not blue. Far terrain already saved keeps its old colours."
          }
        ]
      }
    ],
    "status": "built"
  },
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

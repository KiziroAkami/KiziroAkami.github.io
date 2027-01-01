// The site's data. FEATURES fills the capsule case on the home page; SPACE_UPDATES is the space page's roadmap,
// KI_UPDATES the ki sense page's, IT_UPDATE the Instant Transmission page's, AGE_UPDATE the Age page's and
// TRAINING_UPDATE the Training page's. Keep them in step with the wiki's wiki/state/roadmap.md, and add a feature here
// when it gets a capsule.

// The capsules: number, name, colour of the label, icon (drawn in index.html), status, what the green screen says,
// and, once it has one, the feature's page (page, from the site's root). locked: true hangs a padlock on a capsule
// whose feature has no page yet; take it off when the page comes.
// A capsule's number is the first number of its versions: Space is 2 and comes as 2.x. Capsule 1 is the old mod, 1.x.
const FEATURES = [
  { no: 1, name: "The first version", color: "#EADFC0", icon: "first", status: "retired",
    text: "The first DragonMine Z Plus, 1.0.0 to 1.1.7: a time limit on the Time Chamber, Dragon Balls that turn to stone after a wish, seven worlds in space and ships you can walk around in. From 2.0 on the mod is built from scratch." },
  { no: 2, name: "Space", color: "#6F95E8", icon: "space", status: "testing",
    text: "Fly from the ground through the clouds and into space, with no loading screen. Then the Moon, Namek and ships of your own.", page: "space/" },
  { no: 3, name: "Ki sense", color: "#5FC7B5", icon: "ki", status: "testing",
    text: "Feel power-ups and danger from far away, search for ki around you without a single number, and find old friends even on other planets. The scouter keeps the numbers.", page: "ki-sense/" },
  { no: 4, name: "Instant Transmission", color: "#A88BE6", icon: "teleport", status: "testing",
    text: "Instant Transmission, reworked.", page: "instant-transmission/" },
  { no: 5, name: "Age and Seasons", color: "#F0B94A", icon: "age", status: "testing",
    text: "The years count up from Age 749 on the story's own calendar, and your character grows up and grows older. Weather drifts over the land; seasons come later.", page: "age/" },
  { no: 6, name: "Training", color: "#A7B0C4", icon: "gravity", status: "sealed",
    text: "Get stronger by what you do, not with training points: push-ups in heavy gravity, fights in your inner world, Korin's Tower, Snake Way, your 48 hours in the Time Chamber. In a fight you take a combat stance.", page: "training/" },
  { no: 7, name: "Dragon Balls", color: "#F08A3C", icon: "dragonball", status: "sealed", locked: true,
    text: "Gather all seven on any world and make a wish. Then they turn to stone for a while, and only the radar finds them again. Planets can be destroyed, and wished back." },
  { no: 8, name: "Dragon World", color: "#4FA36B", icon: "dragonworld", status: "sealed", locked: true,
    text: "Earth is built from the Dragon Ball world map: its coasts, deserts and mountains, and West City and the other towns where the story put them, joined by roads. Start at Goku's house, West City or the village below Korin Tower." },
  { no: 9, name: "Story system", color: "#EE7A6E", icon: "story", status: "sealed", locked: true,
    text: "The story's events come in their own year, ready or not. Miss Namek and Frieza may come for Earth; fail a turning point and your server plays a what-if saga." },
  { no: 10, name: "Fighting", color: "#D9507F", icon: "fighting", status: "sealed", locked: true,
    text: "Fight as in the show: strings of punches, a kick that sends them flying, a chase through the air, and vanishing behind each other until one of you is too slow." },
  { no: 11, name: "Forms", color: "#F2DC4A", icon: "forms", status: "sealed", locked: true,
    text: "Earn each form the way your race does in the story, not with training points: a Namekian merges with a dying warrior, a Frost Demon breaks into the next form when someone stronger beats them down." },
  { no: 12, name: "Technology", color: "#8CCB5E", icon: "tech", status: "sealed", locked: true,
    text: "Build the story's machines at a workbench and upgrade them: Hoi-Poi capsules that hold a whole build, gravity chambers that go higher with each tier, healing tanks, battle armor and scouters." },
  { no: 13, name: "More worlds", color: "#5FB3D9", icon: "worlds", status: "sealed", locked: true,
    text: "Land on the Solar System's other planets and on new ones made for your world, and build bases in space." },
  { no: 14, name: "Roles", color: "#D6B85A", icon: "roles", status: "sealed", locked: true,
    text: "Become Earth's Guardian, a Kai, a God of Destruction or an Angel, with the duties and powers that come with it." },
  { no: 15, name: "Techniques", color: "#8C8FE0", icon: "techniques", status: "sealed", locked: true,
    text: "New techniques from the story: stop time like Hit, travel like a Kai, give a friend your ki, and more." },
  { no: 16, name: "Magic", color: "#C77DDB", icon: "magic", status: "sealed", locked: true,
    text: "A second power, paid from a mana bar: conjure clothes and training weights, make Katchin, heal a friend mid-fight, and, as a Namekian, make your own Dragon Balls." },
  { no: 17, name: "Clothing", color: "#D94F4F", icon: "clothing", status: "sealed", locked: true,
    text: "Dress your character as you like: shirts, gi, trousers, sashes, wristbands and boots in any colour, with outfits saved in a wardrobe. Clothes are only for looks." },
  // Universes, Time travel and Story Beyond stay the last three capsules: a new feature goes in before Universes, and
  // the three take the next numbers.
  { no: 18, name: "Universes", color: "#E07FC0", icon: "universes", status: "sealed", locked: true,
    text: "Reach the other universes, gather the Super Dragon Balls, and at your strongest fly between universes on your own." },
  { no: 19, name: "Time travel", color: "#B5835A", icon: "timetravel", status: "sealed", locked: true,
    text: "Travel back into your server's own past to watch its great fights play out, and step in. A past you change becomes a timeline of its own." },
  { no: 20, name: "Story Beyond", color: "#4E9C9A", icon: "beyond", status: "sealed", locked: true,
    text: "The story after GT: join the Time Patrol, play the sagas of Heroes, and gather the Dragon Balls to get off the Prison Planet." }
];

// The space page's updates, lowest first; zone is where on the climb the card sits (climb, dusk or space), and icon
// the picture on its card (drawn in space/index.html, UPDATE_ICONS).
const SPACE_UPDATES = [
  { v: "2.0.0", theme: "Earth to space", status: "built", zone: "climb", icon: "earth",
    text: "",
    list: [
      "The world is 864 blocks tall, with Kami's Lookout at the very top and a shaft down to the ground",
      "Clouds between y 620 and 705 that cast shadows and rain on the land below",
      "Kami's Lookout stays in view on the way up and from space",
      "The sky turns black overhead first, then all around",
      "At y 1,500 you are in space, with no loading screen up or down",
      "Earth below you as a planet, square or round, your choice",
      "Fly around the whole planet and land on any of its six sides",
      "Made for servers: everyone sees the same planet, and players see each other on both sides of the switch"
    ] },
  { v: "2.1.0", theme: "The sky of space", status: "built", zone: "space", icon: "sky",
    text: "Space gets its own sky: black, with the Milky Way across it as a clear band, and dense round stars, the way space looks in photos taken from a space station. You choose whether stars always show, or only far from planets, the way photos taken on the Moon show a black sky. With no light pollution in Minecraft, you see the Milky Way from the ground at night too. And in rain the clouds keep their gaps: it rains only where they are." },
  { v: "2.2.0", theme: "The Moon and the Sun", status: "built", zone: "space", icon: "moonsun",
    text: "The Moon orbits Earth every 8 Minecraft days, so the phase in the overworld's night sky is where it really is. Its orbit is tilted a little and egg-shaped, so some nights bring a bigger supermoon, and eclipses happen whenever the Sun, Earth and the Moon line up. The Sun lights space and outshines the stars around it, and Earth spins once a day: from far out you watch it turn, and each side of Earth keeps its own time, so it can be noon on one side and midnight on another. The Moon and the Sun are cubes or balls like Earth, drawn in Minecraft pixels, and the Sun is plasma: in creative you can fly right through it. At sunrise and sunset the Sun turns orange and the sky glows orange and pink, pinkest when high clouds catch the light. Out in space you fly faster the farther you are from Earth, the Moon or the Sun, so the Moon is about a minute away." },
  { v: "2.2.1", theme: "Back on Forge 1.20.1", status: "built", zone: "space", icon: "anvil",
    text: "Everything above, now on Minecraft 1.20.1 with Forge, beside DragonMine Z 2.2.1 as you download it, so you can play it. When DragonMine Z comes out for 1.21.1, the mod follows it there." },
  { v: "2.2.2", theme: "The sky as you walk", status: "built", zone: "space", icon: "walk",
    text: "Walk across Earth and the time of day changes a little with every step, the way it would on a round planet, instead of all at once at the edge of a side. Head toward a pole and the Sun hangs lower each day, until around the pole itself it only skims the horizon." },
  { v: "2.2.3", theme: "Sun rays and Moon blocks", status: "built", zone: "space", icon: "rays",
    text: "The sky on Forge looks as it should: one Moon, the Sun round or square with your planet setting, the high clouds and the lens flare back. The Sun's rays now show only while you look into it, DragonMine Z's dragon night darkens the mod's sky and brings out its stars, and the Moon slowly rocks as the real one does. Moon dust in nine greys and Moon rock are in the creative tab, a first piece of the trip to come." },
  { v: "2.3.0", theme: "To the Moon", status: "built", zone: "space", icon: "moon",
    text: "The Moon you see is a place you can reach. Fly there and land on any of its six sides, each 7,168 blocks across, and walk the real Moon in blocks, made from NASA's maps: dark plains, bright highlands, deep craters with peaks in the middle, and ice hidden in polar craters the Sun never reaches. Nothing lives there. You jump five blocks high, a night lasts 80 minutes, shadows fall sharp and black, and Earth hangs in the black sky, slowly wobbling, high over the side that faces it. Mine its grey Moon blocks and take them home." },
  { v: "2.3.1", theme: "Natural clouds", status: "built", zone: "climb", icon: "cloud",
    text: "Clouds seen from below look like real ones: soft and wispy, grey underneath and bright at their thin edges, with a shining rim when one passes in front of the Sun. While the Sun is low their undersides glow gold, orange and pink, and in rain they turn grey and flat. From above and from space they stay as they are." },
  { v: "2.3.2", theme: "Settings", status: "built", zone: "space", icon: "settings",
    text: "The mod gets a settings menu of its own. Choose whether planets are cubes or balls, whether the Sun has rays, when the stars show and whether clouds cast shadows. Open it with the Config button in the Mods list, from the title screen or the pause menu, or by typing /dmzplus." },
  { v: "2.4.0", theme: "Vacuum", status: "built", zone: "space", icon: "helmet",
    text: "Bio-Androids, Frost Demons, Majins, Glinds and Gero's androids breathe in space. Everyone else holds their breath once they leave the atmosphere or land on the Moon: 15 seconds at first, up to 5 minutes as your Vitality grows, and a space helmet carries 15 minutes more. Fly toward the Sun and it gets hotter, as it really does, until touching it burns anyone up; tough fighters can stand more. Far past Mars, frost slowly creeps in, unless you wear a space suit. Helmet and suit go on over your clothes and armour. Riding a space pod you need neither, and your own air comes back while you ride." },
  { v: "2.5.0", theme: "Namek", status: "built", zone: "space", icon: "namek",
    text: "Namek becomes a planet you can fly to. It sits in a ring of three suns, white, gold and blue-white, so it is always day there under a green sky. Press Launch in a space pod and it climbs into space on its own. A space compass points the way: fly about 33 minutes, watch our Sun shrink to a star and three suns grow ahead, and come down anywhere on Namek. Choose the colour of Namek's clouds in the settings. The pod's teleport to Namek still works until the Shipyard." },
  { v: "2.5.1", theme: "Landfall", status: "built", zone: "space", icon: "plateau",
    text: "Namek's land takes the shape it has in the anime: mostly green sea, with flat plains of blue grass, plateaus with straight cliff sides and caves under some of them, islands in layers, small islands dotted over the sea and a few tall rock pillars. No mountains. From space Namek is a green ball under pale streaks of cloud. DragonMine Z's Namek blocks, trees, buildings and Dragon Balls stay." },
  { v: "2.6.0", theme: "Shipyard", status: "built", zone: "space", icon: "ship",
    text: "Build your own ship from any blocks. Place a helm and it outlines the ship, up to the size of Frieza's ship. New blocks: the helm, seats, the Capsule Corp door that folds down into a ramp, and an ID block that sets who may steer. On the helm's Ship tab you pick which side of the ship is its front: it flies with that side first, and the inside stays as you built it. Take off and everyone aboard sits down, and a seatbelt sign is lit while you have to stay seated; fly it by hand anywhere in the sky, as fast as the CC576, or launch it into space, where you get up, walk around and train, with normal gravity and air. Autopilot flies you to Earth, the Moon or Namek in about 33 minutes, or skips the trip through a tunnel of light, and the ship lands itself, though never on water. Use the space compass to pick what it points to: a planet you have been to, or one of your ships, which you can name. The space pod gets the same autopilot and skip, climbs into space in its white and blue glow instead of flames, and crashes in leaving a crater; lay a landing pad, name it, and pick it in the pod's menu to come down onto it with a bounce instead; shift-right-click a friend's pad to add it to your menu too. Your pads are in a ship's helm menu as well, and the ship comes down onto the one you pick. The Flying Nimbus, the space pod and DragonMine Z's other flying vehicles go where you look, and your own flight in space gets faster with each fly level. Stand up on the Nimbus in a fighting stance. The first player to ride a Nimbus owns it: only you can call it from the Actions menu, and it flies to you over the land even with a friend on it, who rides along; or send it away into the sky until you need it. Broken, it can still be called, and if its item despawns, Master Korin gives you a new one. A space pod or a Nimbus can be put down in mid-air, in space too." },
  { v: "2.6.1", theme: "Shipshape", status: "built", zone: "space", icon: "tab",
    text: "Every item of the mod is in one creative tab of its own, DragonMine Z Plus, after DragonMine Z's tabs: the space helmet and suit, the space compass, the landing pad, the ship's blocks and the Moon's blocks. They are no longer spread over Minecraft's own tabs. DragonMine Z's master structures, such as Kami's Lookout, Frieza's ship and Vegeta's pod, can no longer be turned into ships, and ships cannot land on them; servers can allow both with a setting. A space pod that crashes down on or beside one leaves no crater." },
  { v: "2.6.2", theme: "New Horizons", status: "built", zone: "space", icon: "horizon",
    text: "DragonMine Z Plus now runs with Distant Horizons 3.4.0 as well as 3.3.3. Before, the game did not start with Distant Horizons 3.4.0. On a Mac, Distant Horizons 3.4.0 by itself stops drawing its far terrain when you join a world; with the mod it keeps drawing." },
  { v: "2.6.3", theme: "All Clear", status: "built", zone: "space", icon: "clear",
    text: "A ship no longer takes off into blocks it leaves behind. Dirt, crops, leaves and water are never part of a ship, so inside one they stayed where they were and the ship lifted off into them and stuck. Now the take-off is stopped: the bar above the hotbar names those blocks and the helm's box marks them in red. Clear them away and the ship takes off." },
  { v: "2.6.4", theme: "Sleep Tight", status: "built", zone: "space", icon: "bed",
    text: "A bed in space no longer explodes. Lie in it at any time and you stay in bed until you get up, with no night passing, and it sets your spawn point. A bed in your ship keeps your spawn point wherever the ship flies or lands, and if you die while the ship is in the sky you come back in a seat aboard. New sleeping pods for your ship come in three looks, Med, Bunk and Capsule Corp: open on top, and you use them like a bed." },
  { v: "2.6.5", theme: "Wide Shot", status: "built", zone: "space", icon: "wideshot",
    text: "Sit at a ship's helm in space and switch to third person: the camera pulls back to show your whole ship from outside, as it already does while a ship flies through a planet's sky. It no longer stops at your head inside the cabin. Everyone else aboard keeps the usual camera." },
  { v: "2.7.0", theme: "Shattered", status: "built", zone: "space", icon: "shattered",
    text: "The Moon and Namek can be destroyed, by another mod or by a server operator's command; the mod's own way to destroy a planet comes later. A destroyed planet is gone from every sky, the Moon brings no more eclipses or full moons, and its world closes: no pod or ship flies there, and anyone still on it dies. Restored, it comes back as it was. Mod makers can do it from their own mods, and this site shows them how." },
  { v: "2.7.1", theme: "Charted", status: "built", zone: "space", icon: "charted",
    text: "A data pack or another mod can turn any world into a planet with one small file: how big it is, its gravity and air, and where it sits in space. You fly there by pod or ship and land on any side, the pack can give it a row in the pod menu, and from space it looks like its own ground. Only worlds with such a file become planets. The file format is experimental: packs made for it may stop working after a later update." },
  { v: "2.7.2", theme: "Greenhouse", status: "built", zone: "space", icon: "greenhouse",
    text: "Grow a farm aboard your ship. Dirt, farmland, crops, water and leaves inside a ship now fly with it wherever it goes. On the outside of the ship they still stay behind: a wall of plain stone stops the take-off, named above the hotbar and marked in red, as before. A ship must now also be closed in: a roof, walls, glass or doors all round its seats. A ship with no roof, or with a hole beside its seats, does not take off, and the helm's box marks the gaps in red. A server can also let natural blocks, such as terracotta, into ships in its settings." },
  { v: "2.7.3", theme: "Check-In", status: "built", zone: "space", icon: "checkin",
    text: "Earth can be destroyed too, by another mod or a server operator's command, unless the server protects it in its settings. While Earth is destroyed nobody can be on it. If your spawn point is on a destroyed planet, you come back to life in DragonMine Z's Otherworld, where the dead go, instead of on Earth; with Earth gone, you stay there until it is restored." },
  { v: "2.8.0", theme: "Switchboard", status: "built", zone: "space", icon: "switchboard",
    text: "Server owners can switch off parts of the mod and get DragonMine Z's and Minecraft's own back: space, so space pods take you straight to the planet again and the sky and weather are plain; the time of day that changes as you walk, so the whole world has one clock; and the mod's changes to the Nimbus. Ki sense already has its switch. Other mods can ask whether a part is on, so a modpack can keep both mods and switch off only the part where they clash. Distant Horizons is still required. 3.2.4 brings all of it to the 3.x versions, with ki sense." },
  { v: "2.8.1", theme: "Soft Landing", status: "built", zone: "space", icon: "softlanding",
    text: "Coming down over an edge or a corner of the Moon, Earth or Namek, you and your ship are pushed gently onto the nearest side and come down there. Before, you could sink into the planet and come out high above its ground. 3.2.5 brings it to the 3.x versions." },
  { v: "3.4.2", theme: "Doorway", status: "built", zone: "space", icon: "doorway",
    text: "New doors that slide open, and pieces to fit out your ship. The doors: the Frieza Force's door, whose top triangle slides up while its two wings slide to the sides; Capsule Corp's white door, which opens by itself; and a door split down the middle whose halves slide apart. An iris hatch for floors and ceilings opens like a camera's shutter, its blades sliding outward from the middle. Place a door in a gap in a wall and it fills the gap from side to side and from floor to top. The Capsule Corp ship's door now fits the height of its gap too. For your ship: light strips in four colours, see-through floor grating with slabs and stairs, pipes that join up like fences, a locker that holds items, a stand for battle armour and a scouter, a captain's chair, and a star map table: put your space compass in it and its hologram shows where the planets you have been to are from where you stand." },
  { v: "3.4.3", theme: "Smooth Crossing", status: "built", zone: "space", icon: "smoothcrossing",
    text: "A space pod crossing between space and a planet no longer freezes the server when its driver has a slow connection to it, on servers that let fast moves through, such as with Too Fast. Before, the whole server could stand still for up to half a minute." },
  { v: "3.4.4", theme: "Side by Side", status: "built", zone: "space", icon: "sidebyside",
    text: "The game loads with Citadel installed, the library that Alex's Mobs, Alex's Caves and other mods need. Before, it stopped while loading when Citadel and DragonMine Z Plus were installed together." },
  { v: "4.1.0", theme: "Yardrat", status: "built", zone: "space", icon: "yardrat",
    text: "Yardrat becomes a planet you can land on, in its own star system past Namek, with a sun of its own; a space pod takes a few minutes longer to get there than to Namek. Teal dunes and rock cliffs lie under a yellow sky and yellow clouds, with rock formations ringed by white spikes. Its towns are built in rings: an inner city of white towers, a ring of water, purple buildings beyond, and a landing tower with a pad for ships. The capital, twice as wide, holds the Elder's hall, and ki attacks can't break it. Its small moon can be landed on too: pale dust, craters up to 700 blocks wide and violet streaks. In the settings you choose how Yardrat looks from space: realistic, or with the anime's thick yellow and green streaks of cloud." },
  { v: "4.3.1", theme: "Sun in the Middle", status: "built", zone: "space", icon: "sunmiddle",
    text: "A data pack's own star system can have its sun in the middle, so the pack's other planets go round that sun as ours go round the Sun. Without it the system's planet stays in the middle, as Namek is in Namek's." },
  { v: "4.3.6", theme: "Big Planets Fix", status: "built", zone: "space", icon: "bigplanet",
    text: "A data pack's planets much bigger than Earth, such as a Jupiter or a Saturn, are whole from space. Before, they were cut down to a smaller ball with a jagged edge inside their own ring of air. Flying down to one and back out works as at Earth: you turn upright on the way down, its pull reaches you and the land is loaded before you arrive." },
  { v: "5.2.0", theme: "Deep Sky", status: "built", zone: "space", icon: "deepsky",
    text: "A space update of its own. The bright stars are the real ones at their real places, so Earth's night sky shows the real constellations; away from Earth the stars are made by the real mix of stars and change as you travel. The Milky Way is one model: its band across the sky from inside, the whole spiral from outside. The real neighbouring galaxies, Andromeda and the Magellanic Clouds among them, sit at their real places, with a galaxy round Namek's and Yardrat's systems. Real and made-up nebulae, and real light on suns and planets. Near the poles, northern lights ripple across the night sky. Data packs can add nebulae and galaxies. Today's painted sky stays as a choice." },
  { v: "Tech", theme: "Hazards", status: "later", zone: "space", icon: "blackhole",
    text: "No version yet: it comes with the Technology update, along with ship tiers and ship weapons, fired by hand or clearing asteroids from the way by themselves. Space gets dangerous. The trip to Namek crosses an asteroid belt: on autopilot an alarm sounds and rocks hit the ship unless someone at the helm dodges them. Hits and the Sun's heat crack a ship's hull; mend the cracks with iron, and if the hull breaks, the air inside is gone. Gravity now drains your stamina, then your health, and a black hole is the heaviest gravity of all: train near it, but go too deep and only transforming gets you out. It looks like a real one, a dark disk ringed with light that bends the stars behind it, and data packs can add black holes of their own. Meteor showers fill some nights with shooting stars, and a few meteorites land holding Gete and rare Katchin, a new ore whose blocks never crack on a hull. Also solar flares, a comet, and a giant meteor everyone has to blast apart before it hits." }
];

// The ki sense page's updates, lowest first: each card is played out in the same first-person scene at Mount Paozu.
// status is as in SPACE_UPDATES (built, testing, next, planned or later), shown as a chip on the card.
const KI_UPDATES = [
  { v: "3.0.0", theme: "Sense", status: "built", title: "Feel for the ki around you",
    text: "Hold the ki sense key and the world turns grey while your reach spreads out. Every ki strong enough to reach you glows on its owner, even through rock; a village glows as one. Sense everyone, only players or only creatures, and from level 5 look one way to sense far that way. No numbers, and anyone at 5% power or less stays hidden." },
  { v: "3.1.0", theme: "Bonds", status: "built", title: "Know your friends by their ki",
    text: "The more time you spend with someone, the better you know their ki, twice as fast in a party. Friends glow in their own aura colour with their name, and you feel them from up to ten times as far. You can choose to sense only your friends, and when you hide, you choose whether they still can. Mark someone as an enemy and they feel you no farther than a stranger would, and not at all while you hide." },
  { v: "3.2.0", theme: "Danger", status: "built", title: "Feel danger from afar",
    text: "You don't have to search to feel it. When a strong ki shows up or powers up, the edge of your screen pulses from its side: gold for about your strength, orange for stronger, and red, beating like a heart, for far beyond you. When that ki is stronger than yours, everything but people goes dark for a moment, a streak of light crosses your screen, the screen shakes and debris rises off the ground around you: orange when it arrives, red and longer when it powers up." },
  { v: "3.2.1", theme: "Aura", status: "built", title: "See how strong they are",
    text: "Every ki you sense now shows as DragonMine Z's own sense aura instead of a glow, still through walls: white for strangers, in their own colour for friends. An aura is as big as its ki is strong next to yours, with no limit, so a far stronger fighter is a huge aura on the horizon, and up close you stand inside it. It flares when they power up, shrinks and flickers out when they hide, and flickers when they're hurt. White streaks rush in from the edges of your screen when you start searching." },
  { v: "3.2.2", theme: "Fighters", status: "built", title: "Tell fighters from beasts",
    text: "Only players and DragonMine Z's own people, like masters and saga enemies, show as auras, and only a player can be an unknown ki: anyone else shows their name. Animals and monsters glow with Minecraft's outline through walls instead: red for monsters, yellow for those that fight back, green for animals. A ki about as strong as yours or stronger always shows while you search, with dark smoke pouring from its aura in gold, orange or red and the air in it swirling, and it pulses when it has just warned you. Someone holding back looks only as strong as what they show, with no warning, but from level 5 a faint ghost shows the aura they would have at full power. From level 5, stand still to focus your sense the way you look." },
  { v: "3.2.3", theme: "Flame", status: "built", title: "A flame round all you sense",
    text: "Everyone you sense wears DragonMine Z's surge flame, the fiery border round you when your charge bar is full, in place of Minecraft's thin outline. It shows through walls. Monsters burn red, those that fight back yellow, animals green, and players and fighters white until you know them, then in their own aura colour, with their aura still round them. The flame burns thin and calm on something far weaker than you and thick and wild on something far stronger." },
  { v: "3.3.0", theme: "Afar", status: "built", title: "Friends on other planets",
    text: "Look up at night. A friend on Namek or the Moon glows where their world is in your sky. Friends in the Otherworld show straight overhead, in the Demon Realm straight underfoot. At Ki Sense level 10, look toward another planet to feel even strangers there. Someone strong flying in from space warns you when they come close to your planet. The Nether, the End and the Time Chamber stay out of reach." },
  { v: "3.4.0", theme: "Scouter", status: "built", title: "The scouter keeps the numbers",
    text: "Switch it on and it points to the nearest ki stronger than yours, even thousands of blocks away, and reads whoever you look at. Newer models read more, up to a visor that reads everyone in view. The old ones burst when a reading goes past what they can take. Two scouters of one model make the next one up; real recipes come later." },
  { v: "4.3.8", theme: "Ki Sense Update", status: "built", title: "See how hurt someone is",
    text: "The more hurt someone is, the more their aura tears into wisps and loses its colour, and so does the flame on monsters and animals. Someone holding back stays small but whole. When someone you know dies out of your sight, on another planet too, the world goes dark for a second and a streak in their aura's colour crosses your screen from their side. Danger warnings now darken the screen at most once a minute, with a setting for how often." }
];

// The Instant Transmission page: its updates and the cards you transmit through, in order. where is the place each
// card hovers in: kame (Kame House), korin (Korin's Tower), lookout (Kami's Lookout), tunnel, yardrat, namek.
const IT_UPDATE = {
  v: "4.0.0 – 4.3.0", theme: "Instant Transmission",
  steps: [
    { v: "4.0.0", name: "Fingers up", where: "kame", title: "Two fingers to the forehead",
      text: "Press H and you raise two fingers to your forehead: the world goes black, ki sense opens at its full reach and you stand still. Look at a ki and press H again to go. Everyone around sees your fingers rise, and in first person you see your own hand. A quick tap of H no longer hops you behind an enemy." },
    { v: "4.0.0", name: "Flicker", where: "korin", title: "Flicker, then vanish",
      text: "From the moment you commit, your body flickers in place: six seconds at first, down to one as your skill grows. Any damage cancels the jump, and the ki is spent. Anyone touching you, players and mobs alike, flickers too and comes with you. Masters stay where they are, and so does anyone hit while you flicker." },
    { v: "4.0.0", name: "Lock on", where: "lookout", title: "Lock on to their ki",
      text: "You can go to anyone whose ki you sense, and to every master you have talked to, however weak. Someone who hides their ki can't be found: an anti-ki cloak hides them from everyone, and dropping their power to 5% from everyone but the friends they let feel them. If they hide before you vanish, the jump fails." },
    { v: "4.1.0 – 4.2.0", name: "Tunnel", where: "tunnel", title: "To other planets, through the stars",
      text: "Beat the Ginyu Force on Namek and take one of the pods they crash in with: until you have been to planet Yardrat, only theirs fly there. Its people are peaceful, but attack one and its touch may throw you to another planet. Their Elder, Pybara, who taught Goku the technique, teaches you to jump to other planets, to anyone you have met: 15 minutes near each other is enough. Until then, Instant Transmission stays on your own world." },
    { v: "4.2.0", name: "Arrive", where: "yardrat", title: "Arrive, even on Yardrat",
      text: "You flicker in beside Pybara. You met him on your first trip, so from now on Yardrat is only a jump away, and so is any friend you have spent 15 minutes with, wherever they are." },
    { v: "4.3.0", name: "Signature", where: "namek", title: "Lock on across planets",
      text: "With your fingers up, every planet you have been to shows its name where it is in the sky. On another planet you feel only the people you know, unless you stand still and focus toward it: then you feel strangers there too, and from level 11 you can jump to anyone you sense there. Ki sense reaches its whole range the moment you press F4, with no holding the key. Server owners can keep players you have never met out of reach, and choose whether a jump takes everyone touching you or only your party." }
  ]
};

// The Age page's update: one card per part, in the order the years pass on the page; a card of a later update has its own v, and with a picture its icon and status. from and to are the story years
// that go by while the card shows, long how many screens of scrolling it lasts.
const AGE_UPDATE = {
  v: "5.0.0", name: "Generations", theme: "Age and Seasons", status: "built",
  steps: [
    { name: "Calendar", from: 749.677, to: 750.02, long: 1, title: "The story gets a calendar",
      text: "Every world counts the story's years. The first is Age 749, when Goku meets Bulma, and a new one begins every 365 Minecraft days, one day of the story for each Minecraft day, about 122 hours of play. The year appears on your screen when you join, after you make your character, and each time a new year begins." },
    { name: "Your age", from: 750.02, to: 750.4, long: 1, title: "Pick your age",
      text: "When you make a character, you pick how old it is: from 12 to 30, or from 0 if it is a Namekian or a Bio-Android. You pick its birthday too. A kid is as strong as an adult. Since 5.4.0 it is as small to hit as it looks, and since 5.5.3 its punches and kicks reach less far.", slider: true },
    { name: "Growing up", from: 750.4, to: 757.6, long: 1.5, title: "You grow up",
      text: "Kids are small, with a big head. Humans get a little taller each year until they are 18. Saiyans stay small until 16 and are full-grown at 18, and Namekians are full-grown at 3. Young Frost Demons grow their armor in bit by bit. Bio-Androids begin as a tiny larva that grows a little in its first year and only by eating after that, then sheds its skin and is in its first form. Age never decides your form: Semi-Perfect, Perfect and every other transformation are unlocked the way they always were." },
    { name: "Wall calendar", from: 757.6, to: 770.3, long: 1.3, title: "A calendar for your wall",
      text: "Craft one of three calendars, on paper, on a Capsule Corp. screen or on a painted scroll, and hang it up. It shows the date, your age, your birthday and the birthdays of everyone in your party. Your age and the date are on your character screen too." },
    { name: "Growing old", from: 770.3, to: 830.6, long: 2, title: "You grow old",
      text: "Humans turn grey from 50 and look old at 70. Saiyans don't change until 80. Frost Demons, Bio-Androids, Majins and Glinds never look old, and a human turned into an android stops aging. You age while you are logged off too, as long as the server runs. Nobody dies of old age unless a server switches that on, since 5.4.0." },
    { name: "The wish", from: 830.6, to: 831.6, long: 2, title: "Wish to be young again",
      text: "Gather the Dragon Balls, wish for your youth back and choose how young you want to be. White light comes off you, swells into a ball that hides you, and you stand there at that age." },
    { name: "Settings", from: 831.6, to: 832.4, long: 1, title: "Server owners decide",
      text: "Set how many Minecraft days a story year takes, and whether space pod trips get shorter with it. Let everyone's looks stop at full-grown, stop aging completely, or switch off the whole Age system. A kid's hitbox is as small as its body, so it can sneak through gaps one block high; you can give kids a grown-up's instead." },
    { v: "5.1.0", name: "Origins", from: 832.4, to: 833.2, long: 1, title: "Every race begins its own way",
      text: "A new Bio-Android grows in a tank in Dr. Gero's lab, rebuilt underground, and breaks out as a larva once it has gathered enough samples. A new Majin is thrown out of an iron pot in the Demon Realm, and a new Glind drops from the Glind tree there; either can start on Earth instead. A new wish turns another player any age, younger or older. The Moon goes round once a month of the story's year, so the full moon, and a Saiyan's great ape with it, comes on 3 or 4 nights once a month." },
    { v: "5.3.0", name: "Weather", from: 833.2, to: 833.6, long: 1, status: "built", icon: "weather", title: "Weather that moves",
      text: "Clear sky, clouds, rain and storms drift over the world as large areas, so it rains in one place and stays dry in another. Some days the whole sky is clear, and a storm shows on the horizon before it reaches you. With it come morning fog, rainbows after rain and a TV with a weather channel. Data packs can give their planets their own weather, and a server setting brings Minecraft's weather back." },
    { v: "5.4.0", name: "Stages", from: 833.6, to: 834, long: 1, status: "built", icon: "stages", title: "What each age brings",
      text: "Start as young as 4, or old. A server can switch on dying of old age: once a character is fully old, each year brings a small chance of it. A Namekian can spend years of its life to lay eggs that hatch into fighters. The wall calendar marks the full moons, and a post, a board or a tree trunk keeps a mark of your height as you grow." },
    { v: "5.5.0", name: "Faces", from: 834, to: 834.3, long: 1, status: "built", icon: "faces", title: "Faces that react",
      text: "Your face blinks, turns serious in a fight and mad when you release most of your power, and looks hurt while your health is low, each expression moving into the next. You pick the face of a character from the show, or mix eyes, brows, nose and mouth, and it changes with your age. The character creator gets six styles to switch between, DragonMine Z's own among them, and since 5.5.4 a slider for how tall you grow, from 1.40 to 2.30 m. Switched off, you have DragonMine Z's own faces." },
    { v: "5.5.1", name: "Younger Days", from: 834.3, to: 834.6, long: 1, status: "built", icon: "masters", title: "Masters as old as the story has them",
      text: "Goku, Krillin, Yamcha, Tien, Vegeta and Gohan look and talk as they do at the story's date, or at the mission you have reached, whichever is later. In Age 749 Goku is a boy in his blue gi; from 778 on all six are the grown-ups DragonMine Z has. Each player sees them by their own missions, and a server can keep DragonMine Z's." },
    { v: "5.6.0", name: "Wild Weather", from: 834.6, to: 834.8, long: 1, status: "later", icon: "tornado", title: "Tornadoes, sandstorms and hail",
      text: "Comes after the Training update. Tornadoes form under storms: they lift and throw the weak, a strong fighter can stand in one, and a strong ki blast tears it apart. By default they break only fragile blocks such as glass, leaves and plants; a server can set that to all blocks or none. Sandstorms in deserts, blizzards in snowy land, hail, and rare earthquakes." },
    { v: "5.7.0", name: "Seasons", from: 834.8, to: 835.8, long: 1.4, status: "later", icon: "seasons", title: "Spring, summer, autumn, winter",
      text: "Comes after the Training update, too. Spring, summer, autumn and winter follow the story's calendar. Leaves turn from the mountain tops down, trees stand bare in winter, snow lies deeper and lakes freeze. Crops stop growing in winter, so you store food in autumn; a server can turn that off. Summer is the clearest season and has the most storms." }
  ]
};

// The Training page's versions, 6.0 to 6.7, one card each. place names what the scene behind the card shows (two places
// share 6.3's card), long is how many screens of scrolling the card lasts, icon its picture
// (drawn in training/index.html), and status is as in SPACE_UPDATES.
const TRAINING_UPDATE = {
  v: "6.0 to 6.7", theme: "Training", status: "planned",
  steps: [
    { v: "6.0", name: "Bodies", icon: "arm", status: "planned", places: ["meadow"], long: 1.2, title: "Arms and legs that bend",
      text: "Fighters get elbows, knees and a back that bends, and armor bends with them. Running, climbing, meditating and every ki attack get new poses, and you pick how you stand still and how you fly. Powering up lights the ground around you. Pass out in the air and you fall limp." },
    { v: "6.1", name: "Stance", icon: "fists", status: "planned", places: ["stage"], long: 1.2, title: "Take your stance",
      text: "Tap Tab and your fists go up: now you only fight, and your hotbar stays as it is. Stand like Goku, Vegeta, Gohan, Piccolo, Vegetto or Gogeta, or make a stance of your own. Hold Q to weave under hits. At 0 health you are knocked down instead of killed, and a friend can get you up with bandages or their ki." },
    { v: "6.2", name: "No more points", icon: "points", status: "planned", places: ["inner"], long: 1.6, title: "No more training points",
      text: "What you do is what grows: hitting raises Strength, taking hits Toughness, running and dodging Agility. There are nine stats, and unless you want numbers you only feel them. Meditate to enter your inner world and fight yourself there. You learn a technique by watching it and trying it, and a Saiyan reaches Super Saiyan through rage. The opponents in DragonMine Z's missions and tournaments and its world bosses are on the same scale, and the last one of each main saga is as strong as you should be by then. Master Roshi gives you a Power Pole that shoots out at enemies, and a Flying Nimbus that catches you at the press of a key, even mid-fall. Characters you already have keep their strength." },
    { v: "6.3", name: "Training grounds", icon: "hourglass", status: "planned", places: ["gravity", "chamber"], long: 2.4, title: "Heavy gravity and the Time Chamber",
      text: "In a gravity room everything you do counts for more, up to three times as much near your limit, while small robots fire beams at you. Do push-ups, squats and sit-ups, wear weights, or tear a boulder out of the ground and carry it. The Time Chamber gives you 48 hours in your whole life, 40 minutes of play. Stay longer and you are trapped." },
    { v: "6.4", name: "Korin", icon: "tower", status: "planned", places: ["tower"], long: 1.8, title: "Climb Korin's Tower",
      text: "The tower is rebuilt, and you climb it by hand, one arm at a time, in time with your breath. The more Stamina you have, the faster you are up: about an hour for a new fighter, 15 minutes once you need no break. At the top you chase Korin for the Sacred Water. He trains you and gives you two senzu beans each story month, but only if you climbed. The Flying Nimbus gets no higher than the tower, so the way up to Kami is the Power Pole." },
    { v: "6.5", name: "Blood and limbs", icon: "senzu", status: "planned", places: ["waste"], long: 1.3, title: "Fights leave their mark",
      text: "Low on health, a worn-out arm or leg can be cut off. A senzu bean brings it back within one Minecraft day; after that it takes a wish. Namekians and Majins grow theirs back. A beaten Majin bursts into pieces that crawl together again. You can fire ki without arms and fly without legs. Every player can turn blood off." },
    { v: "6.6", name: "Otherworld", icon: "snake", status: "planned", places: ["snake"], long: 1.5, title: "Snake Way, all of it",
      text: "The dead wake at the end of the line of souls and walk up to King Yemma. From there Snake Way runs 38,000 blocks to King Kai's small planet, about an hour's run for a fighter of Raditz's time. Fall off and you land in Hell, and have to get past an ogre to leave. On King Kai's planet you catch Bubbles the monkey and learn Kaioken." },
    { v: "6.7", name: "Yearly tournament", icon: "cup", status: "planned", places: ["cup"], long: 1.3, title: "A tournament every year",
      text: "Once every year of the story, by default about 122 hours of play, there is one tournament for the whole world. Whoever enters is different each time: mostly ordinary humans, and now and then someone much stronger. It takes the place of DragonMine Z's own tournaments, all but the one in the Otherworld. In a new world the arena stands on Papaya Island, with a jetty and a street of houses. It has no stands at first; they are built after the story's 23rd tournament." }
  ]
};

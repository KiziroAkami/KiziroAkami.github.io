// The site's data. FEATURES fills the capsule case on the home page; SPACE_UPDATES is the space page's roadmap.
// Keep SPACE_UPDATES in step with the wiki's wiki/state/roadmap.md, and add a feature here when it gets a capsule.

// The capsules: number, name, colour of the label, icon (drawn in index.html), status, what the green screen says,
// and, once it has one, the feature's page (page, from the site's root). locked: true hangs a padlock on a capsule
// whose feature has no page yet; take it off when the page comes.
const FEATURES = [
  { no: 1, name: "Space", color: "#6F95E8", icon: "space", status: "testing",
    text: "Fly from the ground through the clouds and into space, with no loading screen. Then the Moon, Namek and ships of your own.", page: "space/" },
  { no: 2, name: "Instant Transmission", color: "#A88BE6", icon: "teleport", status: "sealed",
    text: "Instant Transmission, reworked." },
  { no: 3, name: "Age system", color: "#F0B94A", icon: "age", status: "sealed", locked: true,
    text: "Your character grows up and grows older." },
  { no: 4, name: "Story system", color: "#EE7A6E", icon: "story", status: "sealed", locked: true,
    text: "Live through the sagas on your server, one arc at a time." },
  { no: 5, name: "Ki sense", color: "#5FC7B5", icon: "ki", status: "sealed", locked: true,
    text: "Sensing ki, reworked." },
  { no: 6, name: "Gravity training", color: "#A7B0C4", icon: "gravity", status: "sealed", locked: true,
    text: "Gravity training, reworked." }
];

// The space page's updates, lowest first; zone is where on the climb the card sits (climb, dusk or space).
const SPACE_UPDATES = [
  { v: "2.0.0", theme: "Earth to space", status: "testing", zone: "climb",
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
  { v: "2.1.0", theme: "The sky of space", status: "next", zone: "space",
    text: "Space gets its own sky: the Milky Way, nebulae and stars, in three looks. Naked eye shows about 9,000 stars, station photo about 45,000 with a clear Milky Way, and telescope about 160,000 with dust lanes and coloured nebulae. You choose whether stars always show, or only far from planets, the way photos taken on the Moon show a black sky." },
  { v: "2.2.0", theme: "The Moon and the Sun", status: "planned", zone: "space",
    text: "The Moon orbits Earth every 8 Minecraft days, so the phase in the overworld's night sky is where it really is. Its orbit is tilted a little, and eclipses happen whenever the Sun, Earth and the Moon line up. The Sun lights space and outshines the stars around it." },
  { v: "2.3.0", theme: "To the Moon", status: "later", zone: "space",
    text: "The Moon you see is a place you can reach. Fly there and land on any of its six sides, each 7,168 blocks across." },
  { v: "2.4.0", theme: "Surviving space", status: "later", zone: "space",
    text: "Past the edge of the atmosphere you can hold your breath only so long, and longer with better stats. Some races need no air at all. Fly too close to the Sun and it burns." },
  { v: "2.5.0", theme: "Namek", status: "later", zone: "space",
    text: "The long trip. Steer by hand or set a course with a navigation item, and arrive at Namek." },
  { v: "2.6.0", theme: "Block ships", status: "later", zone: "space",
    text: "Build your own ship and fly it with friends aboard. Walk around the ship while it travels." }
];

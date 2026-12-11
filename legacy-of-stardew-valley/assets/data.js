// The mod's roadmap, one floor of the Mines per version, top to bottom in the order they come. Keep it in step with
// the mod's roadmap: a roadmap change is an edit here, and the page, the lift and the dark floors' line follow.
//
// no:     the floor's number, which is the version's number on the roadmap.
// name:   the version's name.
// status: "dark" until work on the version starts; then "design", "building", "testing" or "built" (their labels
//         and colours are STATUS in index.html).
// text:   a dark floor's one-line teaser. Keep it a teaser: its design can still change.
// list:   a lit floor's card, as [what, what it does] pairs.
// scene:  a lit floor's picture, by name (SCENES in index.html); a lit floor without one shows its card alone.
const FLOORS = [
  { no: 1, name: "The first version", status: "built", scene: "kiBlast",
    download: "https://www.nexusmods.com/stardewvalley/mods/56827",
    list: [
      ["The ability slot", "beside Stardew’s own health and energy bars, it holds the attack you fire, as in The Legacy of Goku II."],
      ["Ki blast", "fired from the ability slot. It costs energy, hits monsters, and breaks trees and rocks as well as your best axe and pickaxe."],
      ["Ki trains you", "a monster beaten with a ki blast gives Combat experience."],
      ["Punching", "click with nothing in your hand to throw a quick combo, as in The Legacy of Goku II. It costs no energy, but hits softer than a sword."],
      ["Super Saiyan", "rage wakes it the first time your health would hit 0, once you’ve reached Combat 5. You turn faster and stronger, with five more Combat levels, while it drains your energy."]
    ] },
  { no: 2, name: "The pod", status: "dark",
    text: "One night something falls on your farm, and it isn't a meteorite." },
  { no: 3, name: "The Star Ball hunt", status: "dark",
    text: "Seven balls with stars inside, a radar to find them, and Joja wants them too." },
  { no: 4, name: "More attacks", status: "dark",
    text: "The Kamehameha and more, learned as you level up, from scrolls and from Mr. Qi." },
  { no: 5, name: "Flying", status: "dark",
    text: "Fly over the valley's trees, water and cliffs, and to places from Dragon Ball on a map of the world." },
  { no: 6, name: "Monsters and bosses", status: "dark",
    text: "Something grows from the pod's seeds, and bosses wait in the Mines." },
  { no: 7, name: "Training", status: "dark",
    text: "A Ki skill to raise, a gravity room, and ki on the farm." },
  { no: 8, name: "Together", status: "dark",
    text: "Spar with your friends, and the Fusion Dance at the Flower Dance." },
  { no: 9, name: "The tyrant", status: "dark",
    text: "Everything leads to him. The Martial Arts Tournament comes to the valley." }
];

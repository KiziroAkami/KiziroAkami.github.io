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
// slot:   the ability slot's sprite while the floor is on screen; without one the slot holds the ki blast.
const FLOORS = [
  { no: 1, name: "The first version", status: "built", scene: "kiBlast",
    list: [
      ["The ability slot", "beside Stardew’s own health and energy bars, it holds the attack you fire, as in The Legacy of Goku II."],
      ["Ki blast", "fired from the ability slot. It costs energy, hits monsters, and breaks trees and rocks as well as your best axe and pickaxe."],
      ["Ki trains you", "a monster beaten with a ki blast gives Combat experience."],
      ["Punching", "click with nothing in your hand to throw a quick combo, as in The Legacy of Goku II. It costs no energy, but hits softer than a sword."],
      ["Super Saiyan", "rage wakes it the first time your health would hit 0, once you’ve reached Combat 5. You turn faster and stronger, with five more Combat levels, while it drains your energy."]
    ] },
  { no: 2, name: "The ki year", status: "built", scene: "flying", slot: "slotFlying",
    list: [
      ["A year before it all", "your first year is Age 760, before Dragon Ball Z begins: time to farm, with the story only whispering. Each new year opens with Dragon Ball’s year."],
      ["Your ki wakes", "you don’t start with it any more: the first time a fight goes badly in the Mines, it breaks out with your first blast."],
      ["Mr. Qi’s letters", "he noticed what you can do, and has challenges for you."],
      ["Ki sense", "Linus teaches you to feel the ki around you, through walls and trees."],
      ["The Star Balls", "a round stone in Grandpa’s cave that’s warm on cold nights, and old legends to piece together."],
      ["A stormy night", "lightning brings someone down in Cindersap Forest."],
      ["Flying", "by winter, fly over the valley’s trees, water and cliffs."]
    ] },
  { no: 3, name: "The pod and the Star Balls", status: "building",
    list: [
      ["The pod", "in your second spring Dragon Ball Z starts on a TV channel of its own. Soon after, something falls on your farm, and it isn’t a meteorite."],
      ["Waking them", "find a way to bring the seven back to life, then hunt them down across the valley with a radar."],
      ["The first wish", "make it, then watch the shooting stars. After that, a wish every season."],
      ["Someone to court", "the one the storm brought down comes back to the valley, and you can court her, all the way to marriage."]
    ] },
  { no: 4, name: "Joja’s hunt", status: "dark",
    text: "The shooting stars made the news, and now Joja wants the Star Balls too." },
  { no: 5, name: "More attacks", status: "dark",
    text: "The Kamehameha and more, learned as you level up, from scrolls and from Mr. Qi. A vanishing dodge, and feeling a strong ki coming." },
  { no: 6, name: "The world map", status: "dark",
    text: "Fly to places from Dragon Ball on a map of the world, and be there for Raditz, Vegeta and Namek. Or reach a friend in an instant." },
  { no: 7, name: "Monsters and bosses", status: "dark",
    text: "Something grows from the pod's seeds, and bosses wait in the Mines. Grandpa's Power Pole, the Z-Sword, and a sword like Trunks's." },
  { no: 8, name: "Training", status: "dark",
    text: "A Ki skill to raise, a gravity room with training robots, Korin's Tower, ki on the farm, and a choice of Human or Saiyan." },
  { no: 9, name: "Together", status: "dark",
    text: "Spar with your friends, share your ki, and the Fusion Dance at the Flower Dance." },
  { no: 10, name: "The tyrant", status: "dark",
    text: "Everything leads to him. The Martial Arts Tournament comes to the valley." }
];

// Legacy of Stardew Valley: a second tile effect, the crop. No page loads it. To play it from a tile, load this file
// after fx.js and fx-crop.css after fx.css on the start page, and give the tile's links data-fx="lsv-crop".
// It plays on fx.js's farm (lsvFarm, lsvImg, lsvBlack, rowsSprite) and adds its own art to LSV_ART: the logo as on
// the Legacy of Stardew Valley page, and the soil and the crop's stages, drawn for this scene in the logo's colours.

Object.assign(LSV_ART, {
  logo: { pal: {"a":"#1f4d1c","b":"#3d8a2a","c":"#5b2a0e","d":"#5fb83a","e":"#b4ec6a","f":"#c4561a","g":"#d42a2a","h":"#f0862a","i":"#ffd877","j":"#fff8e6"},
    top: 5,
    rows: [
      "...aa.....aa....",
      "..adda...aeda...",
      ".adddda.adddda..",
      "..adddabaddda...",
      "...aaa.b.aaa....",
      ".......b........",
      ".......b........",
      ".....cccccc.....",
      "...cciiidddcc...",
      "..ciiiidddddhc..",
      ".ciijjdddddhhhc.",
      ".cijjdddgdhhhhc.",
      "ciijdddggghhhhhc",
      "ciidddddghhhhhfc",
      "cidddgdhhhhghffc",
      "cdddggghhhgggffc",
      "cddddghhhhhgfffc",
      "cdddhhhhghfffffc",
      ".cdhhhhgggffffc.",
      ".chhhhhhgfffffc.",
      "..chhhhffffffc..",
      "...cchfffffcc...",
      ".....cccccc....."
    ] },
  soilDry: { pal: {"L":"#b98a52","B":"#9c6a38","S":"#7a4f27","K":"#6a4220"},
    rows: [
      "..LLLLLLLLLLLL..",
      ".LBBBBBBBBBBBBB.",
      "LBBBKBBBBBBBKBBS",
      "LBBBBBBBBBBBBBBS",
      "LBBBBBBBKBBBBBBS",
      "LBKBBBBBBBBBBKBS",
      "LBBBBBBBBBBBBBBS",
      "LBBBBBKBBBBBBBBS",
      "LBBBBBBBBBBKBBBS",
      "LBBBBBBBBBBBBBBS",
      "LBBKBBBBBBBBBBBS",
      "LBBBBBBBBBKBBBBS",
      "LBBBBBBBBBBBBKBS",
      "LBBBBBKBBBBBBBBS",
      ".BBBBBBBBBBBBBS.",
      "..SSSSSSSSSSSS.."
    ] },
  soilWet: { pal: {"L":"#8a5f38","B":"#6e4a2a","S":"#563820","K":"#452c17"},
    rows: [
      "..LLLLLLLLLLLL..",
      ".LBBBBBBBBBBBBB.",
      "LBBBKBBBBBBBKBBS",
      "LBBBBBBBBBBBBBBS",
      "LBBBBBBBKBBBBBBS",
      "LBKBBBBBBBBBBKBS",
      "LBBBBBBBBBBBBBBS",
      "LBBBBBKBBBBBBBBS",
      "LBBBBBBBBBBKBBBS",
      "LBBBBBBBBBBBBBBS",
      "LBBKBBBBBBBBBBBS",
      "LBBBBBBBBBKBBBBS",
      "LBBBBBBBBBBBBKBS",
      "LBBBBBKBBBBBBBBS",
      ".BBBBBBBBBBBBBS.",
      "..SSSSSSSSSSSS.."
    ] },
  seeds: { pal: {"a":"#1f4d1c","b":"#3d8a2a","c":"#5b2a0e","d":"#5fb83a","e":"#b4ec6a","f":"#c4561a","g":"#d42a2a","h":"#f0862a","i":"#ffd877","j":"#fff8e6","u":"#f3d79a","U":"#a8743c"},
    top: 21,
    rows: [
      "......u.........",
      "......U...u.....",
      "....u.....U.....",
      "....U..........."
    ] },
  sprout: { pal: {"a":"#1f4d1c","b":"#3d8a2a","c":"#5b2a0e","d":"#5fb83a","e":"#b4ec6a","f":"#c4561a","g":"#d42a2a","h":"#f0862a","i":"#ffd877","j":"#fff8e6","u":"#f3d79a","U":"#a8743c"},
    top: 19,
    rows: [
      "....aa...aa.....",
      "...adda.adea....",
      "....aaabaaa.....",
      ".......b........",
      ".......b........"
    ] },
  tall: { pal: {"a":"#1f4d1c","b":"#3d8a2a","c":"#5b2a0e","d":"#5fb83a","e":"#b4ec6a","f":"#c4561a","g":"#d42a2a","h":"#f0862a","i":"#ffd877","j":"#fff8e6","u":"#f3d79a","U":"#a8743c"},
    top: 15,
    rows: [
      "...aa.....aa....",
      "..adda...aeda...",
      ".adddda.adddda..",
      "..adddabaddda...",
      "...aaa.b.aaa....",
      ".......b........",
      ".......b........",
      ".......b........",
      ".......b........"
    ] },
  bud: { pal: {"a":"#1f4d1c","b":"#3d8a2a","c":"#5b2a0e","d":"#5fb83a","e":"#b4ec6a","f":"#c4561a","g":"#d42a2a","h":"#f0862a","i":"#ffd877","j":"#fff8e6","u":"#f3d79a","U":"#a8743c"},
    top: 11,
    rows: [
      "...aa.....aa....",
      "..adda...aeda...",
      ".adddda.adddda..",
      "..adddabaddda...",
      "...aaa.b.aaa....",
      ".......b........",
      ".......b........",
      "......aaaa......",
      ".....adddda.....",
      "....adedddda....",
      "....adddddda....",
      "....adddddba....",
      "....addddbba....",
      ".....abbbba.....",
      "......aaaa......"
    ] },
  glint: { pal: {"w":"#fff3c4","W":"#ffffff"},
    rows: [
      "...w...",
      "...w...",
      "..wWw..",
      "wwWWWww",
      "..wWw..",
      "...w...",
      "...w..."
    ] }
});

// The crop: soil is tilled and watered, seeds go in, and the Star Ball grows the way crops grow,
// a stage at a time, ripens with a glint and jumps out of the ground as a harvested crop does.
function lsvCropFx(tile) {
  const S = lsvScale(), fx = lsvFarm(tile, "lsv-crop", S);
  const left = innerWidth / 2 - 8 * S, top = innerHeight / 2 - 18 * S;
  const soil = lsvImg(fx, "soilDry", left, top + 16 * S, S, "lsv-soil");
  const plant = lsvImg(fx, "glint", left, top, S, "lsv-plant");
  Object.assign(plant.style, { width: 16 * S + "px", height: 32 * S + "px", visibility: "hidden" });
  const glint = lsvImg(fx, "glint", left, top + 13 * S, S, "lsv-glint");
  document.body.appendChild(fx);

  // A stage is its sprite drawn at its own height on a crop's canvas, 16 by 32, so every stage stands on the soil.
  const stage = name => {
    const { pal, rows, top: y } = LSV_ART[name], empty = ".".repeat(16);
    plant.src = rowsSprite({ pal, rows: [...Array(y).fill(empty), ...rows, ...Array(32 - y - rows.length).fill(empty)] });
    plant.style.visibility = "";
    plant.classList.remove("grow"); void plant.offsetWidth; plant.classList.add("grow");
  };
  const at = (t, f) => setTimeout(f, t);
  at(420, () => soil.classList.add("on"));
  at(560, () => stage("seeds"));
  at(680, () => { soil.src = lsvUrl("soilWet"); });
  at(800, () => stage("sprout"));
  at(920, () => stage("tall"));
  at(1040, () => stage("bud"));
  at(1160, () => { stage("logo"); glint.classList.add("on"); });
  at(1420, () => plant.classList.add("pop"));
  lsvBlack(fx, 1560);
  return { arrive: "black", arriveKey: "lsv-arrive", after: 1950 };
}

TILE_FX["lsv-crop"] = lsvCropFx;

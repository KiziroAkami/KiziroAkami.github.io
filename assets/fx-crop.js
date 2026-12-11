// Legacy of Stardew Valley: a second tile effect, the crop. No page loads it. To play it from a tile, load this file
// after fx.js and fx-crop.css after fx.css on the start page, and give the tile's links data-fx="lsv-crop".
// It plays on fx.js's farm with fx.js's art (lsvFarm, lsvImg, lsvBlack, lsvStage, LSV_ART): the crop grows as on
// entering, then jumps out of the soil the way a harvested crop does, and the screen fades to black.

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

  const stage = name => {
    plant.src = lsvStage(name); plant.style.visibility = "";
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

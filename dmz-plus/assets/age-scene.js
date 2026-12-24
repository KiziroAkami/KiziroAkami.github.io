// The Age page's world: a small Minecraft scene drawn with WebGL, with no library. It holds the land, the house, the
// tree, the calendar on the wall, one fighter of any of the seven races at any age, and the dragon. age/index.html says
// which year it is; AgeScene draws that moment. One unit is one Minecraft block.

const AgeScene = (() => {
// ---------- matrices: 12 numbers, three axes and a position ----------
const ID = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
const T = (m, x, y, z) => [m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8],
  m[0] * x + m[3] * y + m[6] * z + m[9], m[1] * x + m[4] * y + m[7] * z + m[10], m[2] * x + m[5] * y + m[8] * z + m[11]];
const S = (m, x, y = x, z = x) => [m[0] * x, m[1] * x, m[2] * x, m[3] * y, m[4] * y, m[5] * y, m[6] * z, m[7] * z, m[8] * z, m[9], m[10], m[11]];
function turn(m, a, i, j) {   // turns axis i towards axis j
  if (!a) return m;
  const c = Math.cos(a), s = Math.sin(a), o = m.slice();
  for (let k = 0; k < 3; k++) { o[i * 3 + k] = m[i * 3 + k] * c + m[j * 3 + k] * s; o[j * 3 + k] = m[j * 3 + k] * c - m[i * 3 + k] * s; }
  return o;
}
const RX = (m, a) => turn(m, a, 1, 2), RY = (m, a) => turn(m, a, 2, 0), RZ = (m, a) => turn(m, a, 0, 1);
const rot = (m, r) => r ? RX(RY(RZ(m, r[2] || 0), r[1] || 0), r[0] || 0) : m;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
const mixc = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

// ---------- one picture for everything: 16-pixel block tiles, the calendar, the dragon and the fighter's skin ----------
const AT = 512, atlas = document.createElement("canvas"); atlas.width = atlas.height = AT;
const g = atlas.getContext("2d", { willReadFrequently: true });
const tiles = {};
let tileN = 0;
// A tile: a base colour with Minecraft's speckle, then whatever is painted over it.
function tile(name, base, spread, paint) {
  const x = (tileN % 16) * 18 + 1, y = Math.floor(tileN / 16) * 18 + 1, r = rng(tileN * 97 + 13); tileN++;
  const px = (u, v, c, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x + u, y + v, Math.min(w, 16 - u), Math.min(h, 16 - v)); };
  const shade = (c, k) => "rgb(" + hex(c).map(v => Math.round(clamp(v * k) * 255)).join(",") + ")";
  if (base) for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) px(u, v, shade(base, 1 + (Math.floor(r() * 5) / 4 - 0.5) * spread));
  if (paint) paint(px, r, shade);
  // the edge pixels repeat outwards, so no neighbour shows at a block's seam
  g.drawImage(atlas, x, y, 1, 16, x - 1, y, 1, 16); g.drawImage(atlas, x + 15, y, 1, 16, x + 16, y, 1, 16);
  g.drawImage(atlas, x - 1, y, 18, 1, x - 1, y - 1, 18, 1); g.drawImage(atlas, x - 1, y + 15, 18, 1, x - 1, y + 16, 18, 1);
  return tiles[name] = [x, y, 16, 16];
}
tile("white", "#FFFFFF", 0);
tile("grass", "#79B356", 0.16);
tile("dirt", "#8A6242", 0.22, (px, r) => { for (let i = 0; i < 9; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), "#6E4C32"); });
tile("side", "#8A6242", 0.22, (px, r, sh) => { for (let u = 0; u < 16; u++) { const h = 3 + Math.floor(r() * 2.4); for (let v = 0; v < h; v++) px(u, v, sh("#79B356", 0.92 + r() * 0.14)); px(u, h, "#6B4A30"); } });
tile("path", "#B79C68", 0.12);
tile("stone", "#8E8C88", 0.12, (px, r) => { for (let i = 0; i < 7; i++) px(Math.floor(r() * 13), Math.floor(r() * 16), "#7B7975", 3, 1); });
tile("log", "#6E5232", 0.1, (px, r) => { for (let u = 0; u < 16; u += 3) for (let v = 0; v < 16; v += 5) px(u, Math.floor(r() * 4) + v, "#574026", 1, 4); });
tile("logtop", "#B1905A", 0.06, px => { px(0, 0, "#6E5232", 16, 1); px(0, 15, "#6E5232", 16, 1); px(0, 0, "#6E5232", 1, 16); px(15, 0, "#6E5232", 1, 16); px(4, 4, "#8F7143", 8, 1); px(4, 11, "#8F7143", 8, 1); px(4, 4, "#8F7143", 1, 8); px(11, 4, "#8F7143", 1, 8); });
tile("leaves", "#4E8B3C", 0.3, (px, r) => { for (let i = 0; i < 26; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), "#346428"); for (let i = 0; i < 12; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), "#6BA851"); });
tile("plaster", "#EFE7D6", 0.05);
tile("beam", "#7A4B2C", 0.1, px => { for (let u = 1; u < 16; u += 4) px(u, 0, "#643B21", 1, 16); });
tile("roof", "#C24A36", 0.08, px => { for (let v = 3; v < 16; v += 4) px(0, v, "#96331F", 16, 1); for (let u = 2; u < 16; u += 5) px(u, 0, "#A93B29", 1, 16); });
tile("door", "#9A6238", 0.08, px => { px(0, 0, "#5E3818", 16, 1); px(0, 0, "#5E3818", 1, 16); px(15, 0, "#5E3818", 1, 16); px(7, 0, "#5E3818", 2, 16); px(5, 8, "#FFD43A", 2, 2); px(9, 8, "#FFD43A", 2, 2); });
tile("glass", "#A9D6EE", 0.05, px => { px(0, 0, "#7A4B2C", 16, 2); px(0, 14, "#7A4B2C", 16, 2); px(0, 0, "#7A4B2C", 2, 16); px(14, 0, "#7A4B2C", 2, 16); px(7, 0, "#7A4B2C", 2, 16); px(0, 7, "#7A4B2C", 16, 2); px(3, 3, "#E6F7FF", 2, 1); px(10, 10, "#E6F7FF", 2, 1); });
tile("flower", null, 0, px => { px(7, 8, "#3F7A32", 2, 8); px(5, 4, "#E9584A", 6, 4); px(6, 3, "#E9584A", 4, 6); px(7, 5, "#FFD43A", 2, 2); });
tile("flower2", null, 0, px => { px(7, 9, "#3F7A32", 2, 7); px(5, 5, "#FFD95C", 6, 4); px(6, 4, "#FFD95C", 4, 6); px(7, 6, "#E08A2A", 2, 2); });
tile("tuft", null, 0, (px, r) => { for (let i = 0; i < 9; i++) { const u = 1 + Math.floor(r() * 14), h = 4 + Math.floor(r() * 8); px(u, 16 - h, r() < 0.5 ? "#6BA34A" : "#5C9340", 1, h); } });
tile("sun", "#FFF3B0", 0, px => { px(2, 2, "#FFFBE2", 12, 12); });
tile("moon", "#D8DEE8", 0.04, px => { px(3, 3, "#B8C0CE", 3, 3); px(9, 5, "#B8C0CE", 4, 2); px(6, 10, "#B8C0CE", 4, 3); });
tile("scale", "#4DB567", 0.1, px => { for (let v = 0; v < 16; v += 4) for (let u = (v % 8 ? 2 : 0); u < 16; u += 4) { px(u, v + 3, "#2B7A41", 3, 1); px(u + 3, v + 1, "#2B7A41", 1, 2); } });
tile("belly", "#E2CF93", 0.04, px => { for (let v = 3; v < 16; v += 4) px(0, v, "#B99E5C", 16, 1); });
tile("horn", "#B08A55", 0.1);
tile("shadow", null, 0, px => { for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) { const d = Math.hypot(u - 7.5, v - 7.5) / 8; if (d < 1) px(u, v, "rgba(8,12,26," + (0.55 * (1 - d * d)).toFixed(2) + ")"); } });
// The places each race begins in: grey tiles that each place tints its own colour, added last so the tiles above keep their speckle
tile("rough", "#9C9894", 0.28, (px, r) => { for (let i = 0; i < 14; i++) px(Math.floor(r() * 15), Math.floor(r() * 16), "#7E7A76", 2, 1); for (let i = 0; i < 6; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), "#B4B0AC"); });
tile("metal", "#B9BCC6", 0.04, px => { px(0, 0, "#8E929E", 16, 1); px(0, 0, "#8E929E", 1, 16); px(0, 15, "#D8DBE3", 16, 1); px(15, 0, "#D8DBE3", 1, 16); for (const [u, v] of [[2, 2], [13, 2], [2, 13], [13, 13]]) px(u, v, "#7C808C"); });
tile("bricks", "#8C8A92", 0.14, px => { for (let v = 0; v < 16; v += 8) { px(0, v + 7, "#6A6870", 16, 1); for (let u = v ? 4 : 0; u < 16; u += 8) px(u, v, "#6A6870", 1, 8); } });
tile("bark", "#8F8A84", 0.14, (px, r) => { for (let u = 0; u < 16; u += 3) for (let v = 0; v < 16; v += 5) px(u, Math.floor(r() * 4) + v, "#6F6A65", 1, 4); });
tile("mist", null, 0, (px, r) => { for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) px(u, v, "rgba(255,255,255," + (0.34 + Math.floor(r() * 3) * 0.05).toFixed(2) + ")"); });
tile("shelf", "#7A4B2C", 0.08, (px, r) => { for (const v of [1, 9]) { for (let u = 1; u < 15;) { const w = 1 + Math.floor(r() * 2), c = ["#8E2F3A", "#2F5E8E", "#3E7A3C", "#B08A3A", "#5A3C7A"][Math.floor(r() * 5)]; px(u, v, c, w, 6); u += w + (r() < 0.3 ? 1 : 0); } px(0, v + 6, "#5A3820", 16, 1); } });
tile("nside", "#8A6242", 0.22, (px, r, sh) => { for (let u = 0; u < 16; u++) { const h = 3 + Math.floor(r() * 2.4); for (let v = 0; v < h; v++) px(u, v, sh("#5DB38F", 0.92 + r() * 0.14)); px(u, h, "#6B4A30"); } });

// ---------- the skin: boxes unfolded as Minecraft unfolds them, painted face by face ----------
// Two places for a skin: while a Bio-Android sheds one stage for the next, both are drawn
const SKINS = [{ x: 0, y: 256, w: 320, h: 256 }, { x: 0, y: 58, w: 512, h: 196 }];
let SKIN = SKINS[0];
let sx = 0, sy = 0, sh = 0;
function skinReset() { g.clearRect(SKIN.x, SKIN.y, SKIN.w, SKIN.h); sx = 0; sy = 0; sh = 0; }
const tint = (c, k) => "rgb(" + hex(c).map(v => Math.round(clamp(v * k) * 255)).join(",") + ")";
let grain = rng(5);
// Takes a share of a skin's pixels away, always in the same order: over keeps the first, under the rest
const DUST = (() => { const r = rng(43); return Float32Array.from({ length: 4099 }, () => r()); })();
function dissolve(share, over) {
  const w = SKIN.w, h = Math.min(SKIN.h, sy + sh), im = g.getImageData(SKIN.x, SKIN.y, w, h), d = im.data;
  for (let i = 0, n = w * h; i < n; i++) if ((DUST[(i * 7 + (i >> 5) * 3) % 4099] < share) !== over) d[i * 4 + 3] = 0;
  g.putImageData(im, SKIN.x, SKIN.y);
}
function unfold(w, h, d, base) {
  const W = 2 * (w + d) + 1, H = h + d + 1;
  if (sx + W > SKIN.w) { sx = 0; sy += sh; sh = 0; }
  const x = SKIN.x + sx, y = SKIN.y + sy; sx += W; sh = Math.max(sh, H);
  const f = { left: [x, y + d, d, h], front: [x + d, y + d, w, h], right: [x + d + w, y + d, d, h], back: [x + 2 * d + w, y + d, w, h], top: [x + d, y, w, d], bottom: [x + d + w, y, w, d] };
  const put = (face, u, v, ww, hh, c, k = 0.05) => {
    const q = f[face];
    for (let b = Math.max(0, v); b < Math.min(q[3], v + hh); b++) for (let a = Math.max(0, u); a < Math.min(q[2], u + ww); a++) {
      g.fillStyle = k ? tint(c, 1 + (Math.floor(grain() * 3) - 1) * k) : c; g.fillRect(q[0] + a, q[1] + b, 1, 1);
    }
  };
  if (base) for (const n in f) put(n, 0, 0, f[n][2], f[n][3], base);
  // a band all the way round, v pixels down and hh tall
  f.band = (v, hh, c, k) => ["left", "front", "right", "back"].forEach(n => put(n, 0, v, 99, hh, c, k));
  f.put = put;
  return f;
}

// ---------- the races ----------
// kid and old: how far from a kid (0) to full-grown (1), and from full-grown (0) to old (1), at an age. grey starts earlier
// than the lines on the face. armor: how far a Frost Demon's armor has grown in, from bare (0) to all of it (1).
// stages and sheds: what a Bio-Android is in turn, and from which age to which each gives way to the next. Age never
// gives a form, so it ends at the first; Semi-Perfect and Perfect are drawn but not reached by age.
// origin: the place in PLACES where the race begins, shown on the Origins card.
const RACES = {
  human:    { name: "Human", origin: "home", grow: a => (a - 12) / 6 * 0.9 + 0.1, grey: a => (a - 50) / 14, lines: a => a >= 64, oldAt: 70, greyAt: 50, kidTo: 18, hair: "#222629" },
  saiyan:   { name: "Saiyan", origin: "vegeta", grow: a => a < 16 ? (a - 12) / 4 * 0.12 : 0.12 + (a - 16) / 3 * 0.88, grey: a => (a - 80) / 8, lines: a => a >= 88, oldAt: 90, greyAt: 80, kidTo: 19, hair: "#1B1D22" },
  namekian: { name: "Namekian", origin: "namek", min: 0, grow: a => a / 3, kidTo: 3 },
  frost:    { name: "Frost Demon", origin: "ship", grow: a => (a - 12) / 6 * 0.9 + 0.1, kidTo: 18, armor: a => (a - 13.5) / 4.5 },
  bio:      { name: "Bio-Android", origin: "lab", min: 0, grow: () => 1, kidTo: 0, stages: ["EGG", "LARVA", "FIRST FORM"], sheds: [[-1, 0], [2.4, 3.1]] },
  majin:    { name: "Majin", origin: "magic", grow: () => 1, kidTo: 0 },
  glind:    { name: "Glind", origin: "tree", grow: a => (a - 12) / 6 * 0.9 + 0.1, kidTo: 18 }
};
const blend = (a, b, t) => "#" + mixc(hex(a), hex(b), t).map(v => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const GI = "#EE8427", GI2 = "#CF6A16", BLUE = "#2F57AE", BLUE2 = "#24468F";

// Builds one fighter: paints its skin and lists its boxes, each on a bone, in Minecraft's pixels from the bone's joint.
function build(race, look, stage = 0, place = 0) {
  SKIN = SKINS[place]; skinReset(); grain = rng(77);
  const B = [], add = (bone, x, y, z, w, h, d, uv, r, emit) => B.push({ bone, x, y, z, w, h, d, uv, r, emit });
  const kid = race === "frost" ? look.armor < 0.5 : look.kid, R = RACES[race];
  const eyes = (f, white, iris, brow, y = 4) => {
    f.put("front", 1, y, 2, 1, white, 0); f.put("front", 5, y, 2, 1, white, 0); f.put("front", 2, y, 1, 1, iris, 0); f.put("front", 5, y, 1, 1, iris, 0);
    if (kid) { f.put("front", 1, y - 1, 2, 1, white, 0); f.put("front", 5, y - 1, 2, 1, white, 0); f.put("front", 2, y - 1, 1, 1, iris, 0); f.put("front", 5, y - 1, 1, 1, iris, 0); }
    if (brow) { const by = y - (kid ? 2 : 1); f.put("front", 1, by, 2, 1, brow, 0); f.put("front", 5, by, 2, 1, brow, 0); }
  };
  const limbs = (paintArm, paintLeg) => {
    for (const s of [-1, 1]) {
      const a = paintArm(); add(s < 0 ? "armL" : "armR", -2, -10, -2, 4, 12, 4, a);
      const l = paintLeg(); add(s < 0 ? "legL" : "legR", -2, -12, -2, 4, 12, 4, l);
    }
  };
  const gi = (skin, over, over2, under, under2, boots) => {
    const b = unfold(8, 12, 4, over);
    for (let i = 0; i < 4; i++) { b.put("front", 2 + i * 0.5 | 0, i, 4 - (i * 0.5 | 0) * 2 + 0, 1, under); }
    b.put("front", 3, 0, 2, 2, skin); b.put("front", 0, 0, 1, 12, over2); b.put("front", 7, 0, 1, 12, over2); b.put("back", 0, 0, 1, 12, over2); b.put("back", 7, 0, 1, 12, over2);
    b.band(8, 2, under); b.put("front", 4, 10, 1, 2, under2); b.put("front", 6, 10, 1, 1, under2);
    add("body", -4, 0, -2, 8, 12, 4, b);
    limbs(() => { const a = unfold(4, 12, 4, skin); a.band(0, 3, over); a.band(3, 1, over2); a.put("top", 0, 0, 4, 4, over); a.band(8, 2, under); return a; },
      () => { const l = unfold(4, 12, 4, over); l.band(7, 1, over2); l.band(8, 4, boots); l.band(8, 1, "#D9B45A"); return l; });
  };
  if (race === "human" || race === "saiyan") {
    const skin = "#F4C7AC", skin2 = "#DDA688", hair = look.hair;
    const h = unfold(8, 8, 8, skin);
    h.put("front", 3, 6, 2, 1, skin2, 0); h.put("left", 5, 4, 2, 2, skin2); h.put("right", 1, 4, 2, 2, skin2);
    if (look.lines) {   // an old face: lines under the eyes, beside the mouth and on the forehead
      const ln = "#B77F63"; h.put("front", 1, 5, 2, 1, ln, 0); h.put("front", 5, 5, 2, 1, ln, 0); h.put("front", 2, 6, 1, 1, ln, 0); h.put("front", 5, 6, 1, 1, ln, 0); h.put("front", 2, 7, 1, 1, ln, 0); h.put("front", 5, 7, 1, 1, ln, 0); h.put("front", 2, 2, 4, 1, ln, 0); h.put("left", 6, 5, 1, 2, ln, 0); h.put("right", 1, 5, 1, 2, ln, 0);
    }
    eyes(h, "#FFFFFF", "#1B1D22", look.brow);
    h.put("front", 0, 0, 8, 1, hair); h.put("top", 0, 0, 8, 8, hair); h.put("back", 0, 0, 8, 7, hair); h.put("left", 0, 0, 5, 5, hair); h.put("right", 3, 0, 5, 5, hair); h.put("left", 5, 0, 3, 2, hair); h.put("right", 0, 0, 3, 2, hair);
    add("head", -4, 0, -4, 8, 8, 8, h);
    const lock = (x, y, z, w, hh, d, r) => {   // a strand: a thick root and a thinner tip
      const a = unfold(w, hh, d, hair), b = unfold(Math.max(1, w - 1), Math.ceil(hh * 0.6), Math.max(1, d - 1), hair); a.put("top", 0, 0, 9, 9, hair); a.band(0, 1, look.hairHi); b.band(0, 1, look.hairHi);
      B.push({ bone: "head", piv: [x, y, z], r, x: -w / 2, y: 0, z: -d / 2, w, h: hh, d, uv: a });
      B.push({ bone: "head", piv: [x, y, z], r, x: -(w - 1) / 2, y: hh - 0.4, z: -(d - 1) / 2, w: Math.max(1, w - 1), h: Math.ceil(hh * 0.6), d: Math.max(1, d - 1), uv: b });
    };
    if (race === "saiyan") {   // one tall flame: every strand bends back towards the middle and ends in a point there
      h.put("front", 3, 1, 2, 1, hair, 0); h.put("front", 0, 1, 1, 1, hair, 0); h.put("front", 7, 1, 1, 1, hair, 0);
      const cap = unfold(9, 2, 8, hair); cap.band(0, 1, look.hairHi); add("head", -4.4, 6.8, -4.5, 8.8, 2, 8.2, cap);
      // a strand: its root's place and lean, then pieces [width, height, depth, how far it bends before this piece]
      const flame = (root, lean, parts) => {
        const then = [];
        parts.forEach(([w, hh, d, bend], k) => {
          if (k) then.push([[0, parts[k - 1][1] - 0.7, 0], bend]);
          const a = unfold(Math.ceil(w), Math.ceil(hh), Math.ceil(d), hair); if (k === parts.length - 1) a.band(0, 1, look.hairHi); a.put("top", 0, 0, 9, 9, look.hairHi);
          B.push({ bone: "head", piv: root, r: lean, then: then.slice(), x: -w / 2, y: 0, z: -d / 2, w, h: hh, d, uv: a });
        });
      };
      flame([0, 7.6, -0.4], [-0.1, 0, 0], [[7, 4, 7], [5.4, 4, 5.2, [-0.06, 0, 0]], [3.4, 3.4, 3.2, [0, 0, 0]], [1.6, 2.6, 1.6, [0.06, 0, 0]]]);
      for (const q of [-1, 1]) {
        flame([q * 3.3, 5.6, -0.8], [-0.04, 0, q * -0.42], [[3, 4.4, 6], [2.6, 3.6, 4.4, [0, 0, q * 0.38]], [1.4, 3, 2.2, [0, 0, q * 0.34]]]);
        flame([q * 2.6, 8, 0.2], [-0.05, 0, q * -0.26], [[3, 4.2, 5.4], [2.4, 3.8, 3.6, [0, 0, q * 0.3]], [1.2, 2.8, 1.8, [0, 0, q * 0.3]]]);
        flame([q * 1.9, 8, 2.8], [-0.14, 0, q * -0.14], [[2.8, 3.8, 2], [1.8, 3.2, 1.6, [-0.1, 0, q * 0.26]]]);
      }
      flame([0, 5, -3.6], [-0.6, 0, 0], [[7, 4.4, 3], [4.6, 4, 2.4, [0.4, 0, 0]], [2, 3, 1.6, [0.3, 0, 0]]]);
    } else {   // swept to one side, with a fringe
      const cap = unfold(9, 3, 9, hair); cap.band(0, 1, look.hairHi); add("head", -4.5, 6.2, -4.7, 9, 3, 9, cap);
      lock(-1, 8, 0, 5, 4, 5, [0.1, 0, -0.75]); lock(2.4, 7.6, 1, 4, 4, 5, [0, 0, -1.15]); lock(-3.4, 7.5, 0, 3, 3, 5, [0, 0, 0.55]);
      lock(0, 7, -3.6, 4, 4, 4, [-0.95, 0, -0.1]); lock(2.5, 6, -3.4, 3, 3, 4, [-1.35, 0, 0]); lock(-2.5, 6, -3.4, 3, 3, 4, [-1.4, 0, 0]);
      lock(-2.6, 7.8, 4.1, 3, 2, 2, [2.75, 0, 0.35]); lock(0.6, 8, 4.2, 3, 2, 2, [2.7, 0, 0.4]); lock(3, 7.8, 4, 2, 2, 2, [2.75, 0, 0.35]);
    }
    if (race === "human") gi(skin, GI, GI2, BLUE, BLUE2, BLUE);
    else {
      const suit = "#25356E", white = "#EDEAE0", gold = "#D9A53E";
      const b = unfold(8, 12, 4, suit); add("body", -4, 0, -2, 8, 12, 4, b);
      const ar = unfold(9, 9, 5, white); ar.put("front", 2, 4, 5, 5, gold); ar.put("front", 4, 4, 1, 5, "#B7842A"); ar.put("back", 2, 4, 5, 5, gold); ar.band(8, 1, gold); ar.put("top", 2, 1, 5, 3, suit); add("body", -4.5, 3.4, -2.5, 9, 9, 5, ar);
      for (const s of [-1, 1]) { const p = unfold(6, 2, 5, white); p.band(1, 1, gold); B.push({ bone: "body", piv: [s * 4, 11.4, 0], r: [0, 0, s * -0.18], x: s < 0 ? -5 : -1, y: 0, z: -2.5, w: 6, h: 2, d: 5, uv: p }); }
      limbs(() => { const a = unfold(4, 12, 4, suit); a.band(7, 5, white); a.band(7, 1, "#CFC8B4"); return a; }, () => { const l = unfold(4, 12, 4, suit); l.band(7, 5, white); l.band(7, 1, "#CFC8B4"); l.put("front", 1, 10, 2, 2, gold); return l; });
      const fur = look.tail;
      for (let i = 0; i < 5; i++) { const u = unfold(2, 4, 2, fur); B.push({ bone: "tail" + i, x: -1, y: 0, z: -1, w: 2, h: 4, d: 2, uv: u }); }
    }
  }
  if (race === "namekian") {
    const sk = "#4FA64A", sk2 = "#3D8A3A", pink = "#E59AA0";
    const h = unfold(8, 8, 8, sk); h.put("front", 3, 6, 2, 1, sk2, 0); h.put("front", 1, 2, 2, 1, sk2); h.put("front", 5, 2, 2, 1, sk2); eyes(h, "#FFFFFF", "#1B1D22", sk2); add("head", -4, 0, -4, 8, 8, 8, h);
    for (const s of [-1, 1]) {
      const e = unfold(1, 2, 4, sk), e2 = unfold(1, 2, 2, sk2); B.push({ bone: "head", piv: [s * 4, 4, 0], r: [0.35, s * 0.5, 0], x: -0.5, y: -1, z: -3.4, w: 1, h: 2, d: 4, uv: e }, { bone: "head", piv: [s * 4, 4, 0], r: [0.35, s * 0.5, 0], x: -0.4, y: -0.4, z: -5, w: 1, h: 1, d: 2, uv: e2 });
      const t = unfold(1, 4, 1, sk), k = unfold(1, 1, 2, sk2); B.push({ bone: "head", piv: [s * 1.7, 7.6, 3.4], r: [0.5, 0, s * -0.2], x: -0.5, y: 0, z: -0.5, w: 1, h: 4, d: 1, uv: t }, { bone: "head", piv: [s * 1.7, 7.6, 3.4], r: [0.5, 0, s * -0.2], x: -0.5, y: 3.6, z: -0.5, w: 1, h: 1, d: 2, uv: k });
    }
    gi(sk, "#6A4C9C", "#543A80", "#3F78B8", "#2F5E96", "#8A5A34");
    B.forEach(b => { if (b.bone.startsWith("arm")) { b.uv.put("front", 1, 4, 3, 3, pink); b.uv.put("left", 1, 4, 2, 3, pink); b.uv.put("right", 1, 4, 2, 3, pink); } });
  }
  if (race === "frost") {   // a kid is bare pink skin with white guards; growing up brings the purple and brown armor, bit by bit
    const g0 = look.armor, K = { face: ["#E79092", "#AC90D4"], limb: ["#CC5560", "#E48DA0"], rib: ["#A73E4B", "#BF6379"], guard: ["#EDE8DF", "#E6EDF1"], slat: ["#C9C3B8", "#8C643A"], slat2: ["#AEA79B", "#684725"], tip: ["#E79092", "#553088"], lip: ["#7C2F45", "#5A3487"] }, C = {};
    for (const k in K) C[k] = blend(K[k][0], K[k][1], g0);
    const gem = "#6B38B2", shine = "#A986E8", trunks = "#2B2D38", white = C.guard, edge = "#C6CDD4";
    const h = unfold(8, 8, 8, C.face); h.put("front", 3, 6, 2, 1, C.lip, 0); eyes(h, "#FFFFFF", "#B5202F", null);
    for (const u of [0, 7]) { h.put("front", u, 3, 1, 5, C.limb, 0); h.put("front", u, 5, 1, 1, C.rib, 0); h.put("front", u, 7, 1, 1, C.rib, 0); }
    h.put("left", 5, 4, 3, 4, C.limb); h.put("right", 0, 4, 3, 4, C.limb); h.band(0, 2, white); h.put("front", 1, 2, 2, 1, white, 0); h.put("front", 5, 2, 2, 1, white, 0); h.put("front", 3, 1, 2, 1, gem, 0);
    h.put("left", 0, 0, 6, 6, white); h.put("right", 2, 0, 6, 6, white); h.put("back", 0, 0, 8, 6, white); h.put("top", 0, 0, 8, 8, white); add("head", -4, 0, -4, 8, 8, 8, h);
    const rim = unfold(9, 2, 9, white); rim.band(1, 1, edge); add("head", -4.4, 5.9, -4.4, 8.8, 1.5, 8.8, rim);
    const D = [lerp(6, 7, g0), lerp(2, 3, g0), lerp(6, 7, g0)], dome = unfold(7, 3, 7, gem); dome.put("front", 1, 0, 1, 1, shine, 0); dome.put("top", 1, 1, 1, 3, shine, 0); dome.put("top", 2, 1, 1, 1, shine, 0); add("head", -D[0] / 2, 7.2, 4.1 - D[2], D[0], D[1] - 0.2, D[2], dome);
    const crown = unfold(5, 1, 5, gem); crown.put("top", 0, 1, 1, 2, shine, 0); add("head", 1 - D[0] / 2, 7 + D[1], 5.1 - D[2], D[0] - 2, 0.8, D[2] - 2, crown);
    for (const q of [-1, 1]) {   // the helmet's ear pieces and the horns
      const ear = unfold(2, 4, 4, white); ear.put(q < 0 ? "left" : "right", 1, 1, 2, 2, edge); add("head", q * 4.3 - 0.8, 2, -2, 1.6, 4, 4, ear);
      const a = unfold(2, 3, 2, white), b2 = unfold(2, 3, 2, "#2A2534"), c = unfold(1, 3, 1, "#3A3346"), root = [q * 4, 6, 0.2], lean = [0, 0, q * -1.15];
      B.push({ bone: "head", piv: root, r: lean, x: -1.1, y: 0, z: -1.1, w: 2.2, h: 1.8, d: 2.2, uv: a }, { bone: "head", piv: root, r: lean, x: -0.9, y: 1.6, z: -0.9, w: 1.8, h: 2.4, d: 1.8, uv: b2 }, { bone: "head", piv: root, r: lean, then: [[[0, 3.8, 0], [0, 0, q * 0.25]]], x: -0.5, y: 0, z: -0.5, w: 1, h: 2.4, d: 1, uv: c });
    }
    const b = unfold(8, 12, 4, C.face); b.band(9, 3, trunks);
    b.put("front", 1, 4, 2, 1, C.limb, 0); b.put("front", 5, 4, 2, 1, C.limb, 0); b.put("front", 2, 2, 4, 2, gem, 0); b.put("front", 3, 4, 2, 1, gem, 0); b.put("front", 2, 2, 1, 1, shine, 0); b.put("front", 3, 7, 2, 1, C.limb, 0); b.put("left", 0, 0, 4, 9, C.limb); b.put("right", 0, 0, 4, 9, C.limb); b.put("back", 3, 1, 2, 8, C.limb);
    add("body", -4, 0, -2, 8, 12, 4, b);
    limbs(() => { const a = unfold(4, 12, 4, C.limb); for (const v of [1, 3, 5]) a.band(v, 1, C.rib); a.band(10, 2, C.face); a.put("bottom", 0, 0, 4, 4, C.face); return a; },
      () => { const l = unfold(4, 12, 4, C.limb); l.band(0, 1, trunks); l.put("top", 0, 0, 4, 4, trunks); for (const v of [2, 4, 6]) l.band(v, 1, C.rib); l.band(10, 2, C.face); l.put("front", 0, 11, 1, 1, "#3A2A40", 0); l.put("front", 2, 11, 1, 1, "#3A2A40", 0); return l; });
    const guard = (w, hh) => { const p = unfold(w, hh, w, white); for (const n of ["front", "back"]) for (let v = 1; v < hh - 1; v++) p.put(n, 1, v, w - 2, 1, v % 2 ? C.slat : C.slat2); p.band(hh - 1, 1, edge); return p; };
    for (const q of [-1, 1]) { add(q < 0 ? "armL" : "armR", -2.4, -8.2, -2.4, 4.8, 4.2, 4.8, guard(5, 4)); add(q < 0 ? "legL" : "legR", -2.45, -10.2, -2.45, 4.9, 5.4, 4.9, guard(5, 5)); }
    for (let i = 0; i < 7; i++) { const u = unfold(3, 5, 3, i > 4 ? C.tip : C.limb), w = 3.2 - i * 0.3; if (i < 5) { u.band(1, 1, C.rib); u.band(3, 1, C.rib); } B.push({ bone: "tail" + i, x: -w / 2, y: 0, z: -w / 2, w, h: 5, d: w, uv: u }); }
    if (g0 > 0) {   // last, so the speckle of everything above stays the same while it grows
      const c = unfold(9, 8, 5, gem); c.put("front", 1, 1, 2, 1, shine, 0); c.put("front", 6, 1, 2, 1, shine, 0); c.put("front", 1, 2, 1, 2, shine, 0); c.band(0, 1, white); c.put("front", 4, 1, 1, 3, white); c.put("front", 2, 4, 5, 4, white); c.put("top", 0, 0, 9, 5, white); c.put("top", 2, 1, 5, 3, gem);
      for (let v = 5; v < 8; v++) c.put("front", 3, v, 3, 1, v % 2 ? C.slat : C.slat2);
      // the chest armor spreads pixel by pixel from the gem, over the shoulders and round to the back
      const far = { front: (u, v) => Math.hypot(u - 4, v - 2.5), left: (u, v) => 9 - u + Math.abs(v - 2.5) * 0.5, right: (u, v) => 5 + u + Math.abs(v - 2.5) * 0.5, top: (u, v) => 7 - v + Math.abs(u - 4) * 0.5, back: (u, v) => 14 - Math.abs(u - 4) + Math.abs(v - 2.5) * 0.4, bottom: () => 12 }, rag = rng(19), reach = g0 < 0.65 ? 1 + g0 / 0.65 * 8 : 9 + (g0 - 0.65) / 0.25 * 9;
      for (const n in far) for (let v = 0; v < c[n][3]; v++) for (let u = 0; u < c[n][2]; u++) if (far[n](u, v) + rag() * 2.2 > reach) g.clearRect(c[n][0] + u, c[n][1] + v, 1, 1);
      add("body", -4.5, 4.2, -2.5, 9, 8, 5, c);
      const down = ease((g0 - 0.4) / 0.45), out = ease((g0 - 0.3) / 0.7);
      if (down > 0) { const belly = unfold(5, 3, 1, white); for (let v = 0; v < 2; v++) belly.put("front", 1, v, 3, 1, v % 2 ? C.slat : C.slat2); add("body", -2.5, 4.4 - 2.6 * down, 1.9, 5, 2.6 * down, 0.5, belly); }
      if (out > 0) for (const q of [-1, 1]) {   // the shoulder plates: brown slats in a white frame, growing out like wings
        const w = unfold(6, 2, 6, C.slat); for (const n of ["top", "bottom"]) { w.put(n, 0, 0, 6, 6, white); w.put(n, 1, 1, 4, 4, C.slat); w.put(n, 1, 2, 4, 1, C.slat2); w.put(n, 1, 4, 4, 1, C.slat2); } w.band(0, 1, white); w.band(1, 1, edge);
        const L = 6.4 * out, T = 1.5 * lerp(0.4, 1, out), W = 6.2 * lerp(0.45, 1, out), root = [q * 3.6, 11, 0], lean = [0.5 * out, 0, q * 0.2 * out];
        B.push({ bone: "body", piv: root, r: lean, x: q < 0 ? -0.2 - L : 0.2, y: 0, z: -W / 2, w: L, h: T, d: W, uv: w });
        const tip = ease((out - 0.6) / 0.4); if (tip > 0) { const o = unfold(2, 2, 5, white); B.push({ bone: "body", piv: root, r: lean, then: [[[q * L, 0.2, 0], [0, 0, q * 0.5]]], x: q < 0 ? -1.8 * tip : 0, y: 0, z: -2.5, w: 1.8 * tip, h: 1.2, d: 5, uv: o }); }
      }
    }
  }
  if (race === "bio") {
    const spots = (f, dot, n = 9) => ["left", "front", "right", "back"].forEach(k => { for (let i = 0; i < n; i++) f.put(k, Math.floor(grain() * f[k][2]), Math.floor(grain() * f[k][3]), 1, 1, dot, 0); });
    const bit = (bone, piv, r, then, x, y, z, w, h, d, uv) => B.push({ bone, piv, r, then, x, y, z, w, h, d, uv });
    const both = f => [-1, 1].forEach(f);
    // a tail in seven pieces, the last ones its stinger
    const tail = (c, rib, sting) => { for (let i = 0; i < 8; i++) { const st = i > 5, u = unfold(3, 5, 3, st ? sting : c), w = st ? (i === 6 ? 2.2 : 1) : 3.3 - i * 0.2; if (!st) rib(u); B.push({ bone: "tail" + i, x: -w / 2, y: 0, z: -w / 2, w, h: 5, d: w, uv: u }); } };
    if (stage === 0) {   // the egg: a purple ball with spikes and a double orange band
      const c = "#B766CF", lo = "#94489F", hi = "#CF8BE2", tilt = 0.42, halves = [];
      for (const [a, b, d] of [[7.4, 2.6, 2.6], [6.6, 3.5, 3.1], [5.5, 5.2, 3], [4.7, 4.7, 4.6]]) for (const q of [[a, b, d], [a, d, b], [b, a, d], [d, a, b], [b, d, a], [d, b, a]]) if (!halves.some(o => o.join() === q.join())) halves.push(q);
      const shell = unfold(12, 12, 12, c); for (const n of ["left", "front", "right", "back"]) shell.put(n, 0, 9, 12, 3, lo); shell.put("bottom", 0, 0, 12, 12, lo); shell.put("top", 2, 2, 4, 3, hi);
      for (const [a, b, d] of halves) B.push({ bone: "egg", x: -a, y: -b, z: -d, w: a * 2, h: b * 2, d: d * 2, uv: shell });
      // how far out the shell is in a direction, so the band and the spikes sit on it
      const out = v => Math.max(...halves.map(q => Math.min(...q.map((e, k) => e / Math.max(1e-4, Math.abs(v[k]))))));
      const across = [Math.cos(tilt), Math.sin(tilt), 0], up = [-Math.sin(tilt), Math.cos(tilt), 0], band = unfold(3, 1, 3, "#F2A01E"), groove = unfold(1, 1, 3, "#A8620C");
      for (let k = 0; k < 32; k++) {
        const a = k / 32 * Math.PI * 2, v = [up[0] * Math.cos(a), up[1] * Math.cos(a), Math.sin(a)], far = Math.max(7.5, out(v));
        for (const o of [-1.1, 1.1]) bit("egg", [0, 0, 0], [0, 0, tilt], [[[0, 0, 0], [a, 0, 0]]], o - 0.9, far - 1.6, -0.95, 1.8, 2.1, 1.9, band);
        bit("egg", [0, 0, 0], [0, 0, tilt], [[[0, 0, 0], [a, 0, 0]]], -0.25, far - 1.6, -0.95, 0.5, 1.8, 1.9, groove);
      }
      const wide = unfold(3, 2, 3, c), mid = unfold(2, 2, 2, c), tip = unfold(1, 2, 1, hi); wide.band(1, 1, lo);
      for (let k = 0; k < 34; k++) {   // spikes spread evenly over the shell, none on the band
        const y = 1 - (k + 0.5) / 17, a = k * 2.4, q = Math.sqrt(Math.max(0, 1 - y * y)), v = [Math.sin(a) * q, y, Math.cos(a) * q]; if (Math.abs(v[0] * across[0] + v[1] * across[1]) < 0.4 || y < -0.8) continue;
        const n = 0.85 + (k * 7 % 5) * 0.09, far = out(v) - 0.7, turn = [0, a, 0], lean = [[[0, 0, 0], [Math.acos(clamp(y, -1, 1)), 0, 0]]];
        bit("egg", [0, 0, 0], turn, lean, -1.3 * n, far, -1.3 * n, 2.6 * n, 1.7 * n, 2.6 * n, wide); bit("egg", [0, 0, 0], turn, lean, -0.85 * n, far + 1.6 * n, -0.85 * n, 1.7 * n, 1.4 * n, 1.7 * n, mid); bit("egg", [0, 0, 0], turn, lean, -0.4 * n, far + 2.9 * n, -0.4 * n, 0.8 * n, 1.4 * n, 0.8 * n, tip);
      }
    }
    if (stage === 1) {   // the larva: brown, six-legged, two tall horns and red eyes
      const c = "#8F6220", hi = "#AD7C31", lo = "#654212", part = (x, y, z, w, h, d, base = c, bands) => { const u = unfold(Math.ceil(w), Math.ceil(h), Math.ceil(d), base); u.put("top", 1, 0, 99, 99, hi); u.put("bottom", 0, 0, 99, 99, lo); if (bands) for (const n of ["left", "right", "top"]) { const q = u[n]; u.put(n, n === "left" ? 0 : n === "right" ? q[2] - 1 : 0, 0, n === "top" ? 99 : 1, n === "top" ? 1 : 99, lo); } add("larva", x, y, z, w, h, d, u); return u; };
      const bend = [[4.6, 4.2, 9, 8, 5], [4.4, 3.8, 8.6, 7.6, 4], [4, 3.4, 7.8, 6.8, 4], [3.3, 2.8, 6.4, 5.6, 4], [2.3, 2, 4.6, 4, 3.5]]; let z = -0.5;
      for (const [hw, y, w, h, d] of bend) { z -= d; part(-hw, y - 0.6, z, w, h, d + 0.4, c, true); }   // the ringed belly, dropping to its end
      part(-4, 4, -1, 8, 7, 7); part(-3, 3.2, 1, 6, 2, 5, lo);
      const hd = part(-3.4, 4.2, 5.4, 6.8, 6, 6); hd.put("front", 2, 4, 3, 2, lo); hd.put("front", 1, 1, 5, 1, hi); part(-2, 3, 8, 4, 2, 4, lo);
      both(q => {
        const eye = unfold(2, 2, 2, "#E5283C"); eye.put("front", 0, 0, 1, 1, "#FF8A94", 0); add("larva", q * 2.6 - 1.1, 5.2, 10.2, 2.2, 2, 1.6, eye);
        const ck = unfold(2, 7, 5, c); ck.put("top", 0, 0, 9, 9, hi); bit("larva", [q * 3.6, 4.4, 6], [0, 0, q * -0.12], null, -1, 0, -0.4, 2, 7, 5, ck);
        const a = unfold(3, 8, 3, c), b = unfold(2, 7, 2, hi), t = unfold(1, 3, 1, hi), root = [q * 2, 9.4, 7], lean = [-0.12, 0, q * -0.16];   // the horns
        a.put("front", 1, 0, 1, 8, hi); bit("larva", root, lean, null, -1.5, 0, -1.5, 3, 8, 3, a); bit("larva", root, lean, [[[0, 7.4, 0], [-0.16, 0, q * 0.05]]], -1.1, 0, -1.1, 2.2, 7, 2.2, b); bit("larva", root, lean, [[[0, 7.4, 0], [-0.16, 0, q * 0.05]], [[0, 6.6, 0], [-0.12, 0, 0]]], -0.6, 0, -0.6, 1.2, 3, 1.2, t);
        const wing = unfold(4, 2, 8, hi); wing.put("top", 1, 1, 1, 6, c); wing.put("top", 3, 0, 1, 8, lo); bit("larva", [q * 2.6, 10.6, 2.6], [0.14, q * 0.34, q * -0.3], null, -2, 0, -7.6, 4, 1.3, 8, wing);
        for (const [x, y, zz, out, k] of [[3.4, 5, 6.2, -0.75, 0.8], [3.8, 5, 2, -0.8, 0.9], [4, 5.2, -3.6, -0.55, 1.2]]) {   // three legs a side, each with a clawed foot
          const th = unfold(3, 5, 3, c), shn = unfold(2, 5, 2, c), ft = unfold(3, 1, 4, hi); ft.put("front", 0, 0, 1, 1, lo); ft.put("front", 2, 0, 1, 1, lo); th.put("top", 0, 0, 9, 9, hi);
          bit("larva", [q * x, y, zz], [0, 0, q * (Math.PI + out) * 1], null, -1.4 * k, -0.6, -1.4 * k, 2.8 * k, 4.4, 2.8 * k, th);
          const fx = q * (x + 3.1); add("larva", fx - 1 * k, 0.8, zz - 1 * k, 2 * k, 3.4, 2 * k, shn); add("larva", fx - 1.3 * k, 0, zz - 1 * k, 2.6 * k, 1, 3.6 * k, ft);
        }
      });
    }
    if (stage === 2 || stage === 3) {   // the first form and Semi-Perfect share their build: crest, collar, orange belly, tail
      const semi = stage === 3, sk = semi ? "#3B8A45" : "#6FA844", sk2 = semi ? "#2E6E37" : "#588C35", olive = semi ? "#9AA83A" : "#A9A046", dot = "#22361A", or = semi ? "#DB5F2B" : "#EC8A2C", or2 = semi ? "#B4471C" : "#C46A18", blk = "#17191E", blue = "#4A63AE", mauve = "#857FAC", mauve2 = "#6A6490";
      const h = unfold(8, 8, 8, olive); h.put("top", 0, 0, 8, 8, sk); h.put("back", 0, 0, 8, 6, sk); h.put("left", 0, 0, 5, 5, sk); h.put("right", 3, 0, 5, 5, sk); h.put("left", 2, 5, 3, 3, or); h.put("right", 3, 5, 3, 3, or); h.put("front", 0, 0, 8, 2, sk); h.put("front", 0, 2, 2, 1, sk); h.put("front", 6, 2, 2, 1, sk);
      eyes(h, "#F4EDE6", "#1B1D22", blk); h.put("front", 1, 5, 1, 1, blk, 0); h.put("front", 6, 5, 1, 1, blk, 0);
      if (semi) { h.put("front", 1, 6, 6, 2, or); h.put("front", 2, 6, 4, 1, "#EE9A84", 0); h.put("front", 3, 7, 2, 1, "#7A2416", 0); h.put("front", 3, 5, 2, 1, mauve, 0); }
      add("head", -4, 0, -4, 8, 8, 8, h);
      if (!semi) { const bk = unfold(4, 3, 2, or); bk.put("front", 0, 1, 4, 1, or2, 0); bk.put("front", 1, 2, 2, 1, "#7A3A10", 0); add("head", -2, 0.2, 3.6, 4, 2.8, 1.6, bk); }
      const brow = unfold(9, 2, 9, sk); spots(brow, dot, 3); add("head", -4.4, 6.2, -4.3, 8.8, 2.2, 8.9, brow);
      const gem = unfold(semi ? 4 : 3, 3, semi ? 6 : 1, blk); gem.put("front", 1, 0, 1, 1, semi ? mauve : "#E9ECF2", 0); if (semi) add("head", -2, 7.8, -1.4, 4, 2.2, 5.6, gem); else { const pl = unfold(5, 4, 3, sk); add("head", -2.4, 7.8, 1.6, 4.8, 3.4, 2.6, pl); add("head", -1.3, 7.4, 4, 2.6, 3, 0.7, gem); }
      both(q => {   // the crest's two horns: spread wide at first, straight up once Semi-Perfect
        const a = unfold(3, 6, 4, sk), b = unfold(2, 5, 3, sk), t = unfold(1, 3, 1, sk2), root = [q * 2.7, 7, 0.2], lean = [-0.08, 0, q * (semi ? -0.2 : -0.5)], on = [[[0, 5.5, 0], [-0.05, 0, q * (semi ? 0.04 : 0.12)]]]; spots(a, dot, 4); spots(b, dot, 3);
        if (!semi) a.put(q < 0 ? "right" : "left", 1, 0, 2, 5, blk);
        bit("head", root, lean, null, -1.5, 0, -2, 3, 6, 4, a); bit("head", root, lean, on, -1.05, 0, -1.3, 2.1, semi ? 6 : 4.4, 2.6, b); bit("head", root, lean, [...on, [[0, semi ? 5.6 : 4, 0], [0, 0, 0]]], -0.5, 0, -0.6, 1, 2.6, 1.2, t);
      });
      const b = unfold(8, 12, 4, or); for (const v of [4, 6, 8]) b.band(v, 1, or2); b.band(9, 1, blue); b.band(10, 2, sk); b.put("front", 2, 3, 4, 3, blk, 0.02); b.put("front", 3, 6, 2, 1, blk, 0); b.put("front", 3, 3, 1, 1, "#E9ECF2", 0); b.put("front", 3, 10, 2, 2, or); b.put("back", 0, 0, 8, 9, semi ? blk : sk); add("body", -4, 0, -2, 8, 12, 4, b);
      const col = unfold(9, 3, 6, sk); spots(col, dot, 7); col.put("front", 3, 2, 3, 1, sk2); col.put("top", 3, 1, 3, 4, olive); add("body", -4.5, 9.4, -2.9, 9, 3, 5.8, col);
      both(q => { const pd = unfold(5, 4, 6, sk); spots(pd, dot, 6); pd.band(3, 1, sk2); add(q < 0 ? "armL" : "armR", -2.5, -1.2, -2.8, 5, 4, 5.6, pd); });
      limbs(() => { const a = unfold(4, 12, 4, olive); spots(a, dot, 5); a.band(3, 1, blue); a.band(6, 1, blue); if (semi) { a.band(6, 4, mauve); a.put("back", 0, 6, 4, 4, blk); a.band(9, 1, mauve2); a.band(10, 2, sk); } else { a.band(7, 3, sk); a.band(10, 2, olive); } return a; },
        () => { const l = unfold(4, 12, 4, olive); spots(l, dot, 8); l.band(0, 1, blue); l.put("top", 0, 0, 4, 4, sk); if (semi) { l.band(6, 4, mauve); l.put("back", 0, 6, 4, 4, blk); l.put("front", 0, 6, 1, 4, mauve2); l.band(10, 2, or); l.band(10, 1, or2); } else { l.band(5, 1, blue); l.band(6, 6, sk); } return l; });
      both(q => { const kn = unfold(3, 3, 1, sk); kn.put("front", 1, 1, 1, 1, dot, 0); add(q < 0 ? "legL" : "legR", -1.5, -7.6, 1.6, 3, 2.6, 0.9, kn); if (!semi) { const sh2 = unfold(5, 5, 5, sk); spots(sh2, dot, 5); add(q < 0 ? "legL" : "legR", -2.4, -12, -2.4, 4.8, 4.8, 4.8, sh2); } });
      if (!semi) both(q => { const w = unfold(5, 14, 1, blk); for (const n of ["front", "back"]) { w.put(n, q < 0 ? 0 : 4, 0, 1, 14, sk); w.put(n, 0, 13, 5, 1, sk); } bit("body", [q * 2.6, 11, -2.2], [0.18, 0, q * 0.3], null, -2.5, -13.4, -0.8, 5, 14, 0.8, w); });
      if (semi) tail(or, u => { u.band(2, 1, or2); u.band(4, 1, or2); u.put("back", 0, 0, 9, 9, blk); }, "#CFC3B4"); else tail(sk, u => spots(u, dot, 3), "#DDA92F");
    }
    if (stage === 4) {   // Perfect: pale face, black shoulders and boots, wings on the back
      const sk = "#7DB544", dot = "#3C6425", dark = "#25272C", dk2 = "#3B3E46", pale = "#EDE4D8", yel = "#E9B545", plum = "#6B4B72";
      const h = unfold(8, 8, 8, pale); h.put("front", 3, 6, 2, 1, "#A98C7C", 0); h.put("front", 1, 5, 1, 2, "#7C4C86"); h.put("front", 6, 5, 1, 2, "#7C4C86"); h.put("front", 0, 3, 1, 5, yel); h.put("front", 7, 3, 1, 5, yel); eyes(h, "#FFFFFF", "#C24A78", dark);
      h.put("front", 0, 0, 8, 2, sk); h.put("front", 3, 1, 2, 1, dark, 0); h.put("top", 0, 0, 8, 8, sk); h.put("back", 0, 0, 8, 8, sk); h.put("left", 0, 0, 5, 8, sk); h.put("right", 3, 0, 5, 8, sk); h.put("left", 5, 2, 3, 6, yel); h.put("right", 0, 2, 3, 6, yel); add("head", -4, 0, -4, 8, 8, 8, h);
      const brow = unfold(9, 2, 9, sk); spots(brow, dot, 5); brow.put("front", 4, 0, 1, 2, dark, 0); add("head", -4.4, 6.2, -4.3, 8.8, 2.1, 8.8, brow);
      const cap = unfold(4, 3, 7, dark); cap.put("front", 1, 0, 1, 1, dk2, 0); cap.put("top", 1, 4, 1, 2, "#6B6F7A", 0); add("head", -2, 7.6, -3, 4, 2.4, 7, cap);
      both(q => { const c = unfold(3, 7, 4, sk), c2 = unfold(2, 5, 3, sk), c3 = unfold(1, 3, 1, sk), root = [q * 2.8, 6.8, -0.3], lean = [-0.05, 0, q * -0.24]; spots(c, dot, 5); spots(c2, dot, 3); c.put(q < 0 ? "right" : "left", 1, 0, 2, 7, dark); bit("head", root, lean, null, -1.5, 0, -2, 3, 6.4, 4, c); bit("head", root, lean, [[[0, 6, 0], [0, 0, q * 0.03]]], -1.05, 0, -1.4, 2.1, 5, 2.8, c2); bit("head", root, lean, [[[0, 10.6, 0], [0, 0, q * 0.03]]], -0.5, 0, -0.6, 1, 2.6, 1.2, c3); });
      const b = unfold(8, 12, 4, sk); spots(b, dot, 8); b.band(8, 1, plum); b.band(9, 1, "#543A5A"); b.put("front", 3, 10, 2, 2, dark, 0); b.put("front", 1, 10, 1, 1, plum, 0); b.put("front", 6, 10, 1, 1, plum, 0); add("body", -4, 0, -2, 8, 12, 4, b);
      const ch = unfold(9, 5, 5, dark); ch.put("front", 1, 1, 2, 1, dk2, 0); ch.put("front", 6, 1, 2, 1, dk2, 0); ch.put("front", 4, 1, 1, 4, "#1A1B1F", 0); ch.put("front", 3, 0, 3, 1, pale, 0); ch.put("top", 3, 1, 3, 4, pale); add("body", -4.5, 7.4, -2.5, 9, 5, 5, ch);
      both(q => { const w = unfold(5, 16, 1, "#1E2025"); for (const n of ["front", "back"]) { w.put(n, q < 0 ? 0 : 4, 0, 1, 16, "#5A5D66"); w.put(n, 0, 15, 5, 1, "#5A5D66"); } bit("body", [q * 2.6, 11.4, -2.4], [0.18, 0, q * 0.26], null, -2.5, -15.4, -0.8, 5, 16, 0.8, w); const p = unfold(5, 4, 5, dark); p.put("front", 1, 0, 2, 1, dk2, 0); add(q < 0 ? "armL" : "armR", -2.5, -1.2, -2.5, 5, 3.8, 5, p); });
      limbs(() => { const a = unfold(4, 12, 4, sk); spots(a, dot, 8); a.band(0, 2, dark); a.band(6, 1, dot); a.band(10, 2, pale); return a; }, () => { const l = unfold(4, 12, 4, sk); spots(l, dot, 9); l.band(6, 4, dark); l.put("front", 1, 6, 1, 3, dk2, 0); l.band(10, 2, yel); return l; });
      both(q => { const kn = unfold(3, 3, 1, sk); kn.put("front", 1, 1, 1, 1, dot, 0); add(q < 0 ? "legL" : "legR", -1.5, -7.2, 1.6, 3, 2.6, 0.9, kn); });
    }
  }
  if (race === "majin") {
    const sk = "#F0A6CE", sk2 = "#D983B2", white = "#F3EFE6", gold = "#E2B23E", blk = "#2B2730";
    const h = unfold(8, 8, 8, sk); h.put("front", 2, 6, 4, 1, "#8E3C63", 0); h.put("front", 1, 4, 2, 1, blk, 0); h.put("front", 5, 4, 2, 1, blk, 0); h.put("front", 2, 4, 1, 1, "#E23B3B", 0); h.put("front", 5, 4, 1, 1, "#E23B3B", 0); h.put("top", 1, 2, 1, 1, sk2, 0); h.put("top", 6, 2, 1, 1, sk2, 0); h.put("left", 3, 2, 1, 1, sk2, 0); h.put("left", 3, 4, 1, 1, sk2, 0); h.put("right", 4, 2, 1, 1, sk2, 0); h.put("right", 4, 4, 1, 1, sk2, 0); add("head", -4, 0, -4, 8, 8, 8, h);
    const t = [unfold(3, 4, 3, sk), unfold(3, 4, 3, sk)];
    B.push({ bone: "head", piv: [0, 7.4, 1], r: [-0.25, 0, 0], x: -1.5, y: 0, z: -1.5, w: 3, h: 4, d: 3, uv: t[0] }, { bone: "head", piv: [0, 10.9, 0.2], r: [-0.95, 0, 0.12], x: -1.4, y: -0.4, z: -1.4, w: 2.8, h: 4.4, d: 2.8, uv: t[1] });
    const b = unfold(8, 12, 4, sk); b.put("front", 0, 0, 2, 7, blk); b.put("front", 6, 0, 2, 7, blk); b.put("front", 2, 0, 1, 7, gold); b.put("front", 5, 0, 1, 7, gold); b.put("back", 0, 0, 8, 7, blk); b.put("left", 0, 0, 4, 7, blk); b.put("right", 0, 0, 4, 7, blk); b.band(9, 3, white); b.band(9, 1, blk); b.put("front", 3, 9, 2, 2, gold); add("body", -4, 0, -2, 8, 12, 4, b);
    limbs(() => { const a = unfold(4, 12, 4, sk); a.put("front", 1, 2, 1, 1, sk2, 0); a.put("front", 2, 4, 1, 1, sk2, 0); a.band(7, 4, blk); a.band(7, 1, gold); a.band(10, 1, gold); a.band(11, 1, sk); return a; }, () => { const l = unfold(4, 12, 4, white); l.band(4, 1, "#DDD6C6"); l.band(8, 4, gold); l.band(10, 1, "#B98A24"); return l; });
    for (const s of [-1, 1]) { const p = unfold(5, 7, 5, white); p.band(6, 1, "#DDD6C6"); p.put("front", 2, 1, 1, 5, "#E4DED0"); add(s < 0 ? "legL" : "legR", -2.5, -7.4, -2.5, 5, 7, 5, p); }
  }
  if (race === "glind") {
    const sk = "#B9A6D6", sk2 = "#957FBC", hair = "#F1EFF7", coat = "#B4394A", coat2 = "#8E2838", trim = "#E3B64A", blue = "#3E5FA8";
    const h = unfold(8, 8, 8, sk); h.put("front", 3, 6, 2, 1, sk2, 0); eyes(h, "#FFFFFF", "#1B1D22", "#D8D4E6"); h.put("back", 0, 0, 8, 6, hair); h.put("top", 0, 0, 8, 8, hair); h.put("left", 0, 0, 4, 4, hair); h.put("right", 4, 0, 4, 4, hair); add("head", -4, 0, -4, 8, 8, 8, h);
    const m = unfold(5, 6, 8, hair); m.band(0, 1, "#FFFFFF"); for (let v = 2; v < 6; v += 2) m.band(v, 1, "#D5D1E4"); B.push({ bone: "head", piv: [0, 7, -1], r: [-0.22, 0, 0], x: -2.5, y: 0, z: -3, w: 5, h: 5, d: 8, uv: m });
    for (const s of [-1, 1]) { const e = unfold(1, 2, 4, sk), p = unfold(1, 2, 1, "#FFD43A"); B.push({ bone: "head", piv: [s * 4, 4.4, 0], r: [0.35, s * 0.5, 0], x: -0.5, y: -1, z: -3.6, w: 1, h: 2, d: 4, uv: e }, { bone: "head", piv: [s * 4.3, 1.6, -0.4], r: null, x: -0.5, y: 0, z: -0.5, w: 1, h: 1.8, d: 1, uv: p }); }
    const b = unfold(8, 12, 4, coat); b.put("front", 3, 0, 2, 6, blue); b.put("front", 2, 0, 1, 12, trim); b.put("front", 5, 0, 1, 12, trim); b.band(7, 2, blue); b.put("front", 3, 9, 2, 3, coat2); add("body", -4, 0, -2, 8, 12, 4, b);
    limbs(() => { const a = unfold(4, 12, 4, coat); a.band(0, 1, trim); a.band(5, 1, coat2); a.band(8, 2, trim); a.band(10, 2, sk); return a; }, () => { const l = unfold(4, 12, 4, "#E9E4F2"); l.band(5, 1, "#CFC7E0"); l.band(9, 3, blue); l.band(9, 1, trim); return l; });
    for (const s of [-1, 1]) { const p = unfold(5, 5, 5, coat); p.band(4, 1, trim); p.put("front", 2, 0, 1, 5, coat2); add(s < 0 ? "legL" : "legR", -2.5, -5, -2.5, 5, 5, 5, p); }
  }
  return B;
}

// ---------- geometry: every corner is place, normal, spot on the picture, and a tint with its own glow ----------
const STRIDE = 12;
class Mesh {
  constructor(n) { this.a = new Float32Array(n * STRIDE); this.n = 0; }
  vert(x, y, z, nx, ny, nz, u, v, c, glow) {
    let i = this.n * STRIDE;
    if (i + STRIDE > this.a.length) { const b = new Float32Array(this.a.length * 2); b.set(this.a); this.a = b; }
    const a = this.a; a[i] = x; a[i + 1] = y; a[i + 2] = z; a[i + 3] = nx; a[i + 4] = ny; a[i + 5] = nz; a[i + 6] = u / AT; a[i + 7] = v / AT; a[i + 8] = c[0]; a[i + 9] = c[1]; a[i + 10] = c[2]; a[i + 11] = glow; this.n++;
  }
  // four corners, from the picture's top left round to its bottom left; shade may darken each corner
  quad(p, n, q, c, glow = 0, shade) {
    const e = 0.02, U = [q[0] + e, q[0] + q[2] - e], V = [q[1] + e, q[1] + q[3] - e];
    const uv = [[U[0], V[0]], [U[1], V[0]], [U[1], V[1]], [U[0], V[1]]];
    const flip = shade && shade[0] + shade[2] < shade[1] + shade[3] ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3];
    for (const k of flip) { const s = shade ? shade[k] : 1; this.vert(p[k][0], p[k][1], p[k][2], n[0], n[1], n[2], uv[k][0], uv[k][1], s === 1 ? c : [c[0] * s, c[1] * s, c[2] * s], glow); }
  }
  // a box placed by a matrix; uv is one spot for all faces, or a face list
  box(m, x, y, z, w, h, d, uv, c = [1, 1, 1], glow = 0) {
    const P = (a, b, e) => [m[0] * a + m[3] * b + m[6] * e + m[9], m[1] * a + m[4] * b + m[7] * e + m[10], m[2] * a + m[5] * b + m[8] * e + m[11]];
    const N = (i, s) => { const l = Math.hypot(m[i], m[i + 1], m[i + 2]) || 1; return [m[i] / l * s, m[i + 1] / l * s, m[i + 2] / l * s]; };
    const X = x + w, Y = y + h, Z = z + d, f = Array.isArray(uv) ? { front: uv, back: uv, left: uv, right: uv, top: uv, bottom: uv } : uv;
    if (f.front) this.quad([P(x, Y, Z), P(X, Y, Z), P(X, y, Z), P(x, y, Z)], N(6, 1), f.front, c, glow);
    if (f.back) this.quad([P(X, Y, z), P(x, Y, z), P(x, y, z), P(X, y, z)], N(6, -1), f.back, c, glow);
    if (f.right) this.quad([P(X, Y, Z), P(X, Y, z), P(X, y, z), P(X, y, Z)], N(0, 1), f.right, c, glow);
    if (f.left) this.quad([P(x, Y, z), P(x, Y, Z), P(x, y, Z), P(x, y, z)], N(0, -1), f.left, c, glow);
    if (f.top) this.quad([P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)], N(3, 1), f.top, c, glow);
    if (f.bottom) this.quad([P(x, y, Z), P(X, y, Z), P(X, y, z), P(x, y, z)], N(3, -1), f.bottom, c, glow);
  }
}

// ---------- the land ----------
const HALF = 46, W1 = [1, 1, 1];
const noise = (() => {
  const r = rng(9), G = []; for (let i = 0; i < 4096; i++) G.push(r());
  const at = (x, z) => G[((x & 63) * 64 + (z & 63)) % 4096];
  return (x, z) => { const a = Math.floor(x), b = Math.floor(z), u = ease(x - a), v = ease(z - b); return lerp(lerp(at(a, b), at(a + 1, b), u), lerp(at(a, b + 1), at(a + 1, b + 1), u), v); };
})();
// Mount Paozu's tall rounded peaks: where they stand, how wide and how high
const PEAKS = [[-27, -38, 6, 20], [-15, -44, 5, 27], [4, -43, 7, 17], [17, -40, 5, 24], [30, -37, 7, 19], [-40, -30, 7, 24], [41, -27, 6, 23], [-4, -45, 3.4, 12], [24, -44, 4, 30]];
function height(x, z) {
  const d = Math.max(Math.abs(x + 1), Math.abs(z + 0.5) * 1.1), away = clamp((d - 9) / 18);
  let h = Math.floor(noise(x / 9 + 3, z / 9 + 5) * 4.4 * away + (z < 0 ? away * away : -away * 3));
  for (const [px, pz, r, t] of PEAKS) { const q = Math.hypot(x - px, z - pz) / r; if (q < 1.15) h = Math.max(h, Math.round(t * (1 - Math.pow(q / 1.15, 5)))); }
  return h;
}
const HM = new Map(), H = (x, z) => { const k = x * 1000 + z; let v = HM.get(k); if (v === undefined) HM.set(k, v = height(x, z)); return v; };
function land() {
  const M = new Mesh(60000), r = rng(31);
  const isPath = (x, z) => Math.abs(x + 4 + (z > 2 ? (z - 2) * 0.35 : 0)) < 1.1 && z >= -1 && z < 22;
  const dark = (x, z, h) => H(x, z) > h ? 0.2 : 0;
  for (let x = -HALF; x < HALF; x++) for (let z = -HALF; z < 16; z++) {
    const h = H(x, z), steep = Math.max(h - H(x - 1, z), h - H(x + 1, z), h - H(x, z + 1), h - H(x, z - 1)) > 3 && h > 7;
    const c = [0, 1, 2].map(() => 0.94 + r() * 0.1);
    // corners beside higher ground are darker, as Minecraft's smooth lighting does
    const ao = (dx, dz) => 1 - Math.min(0.42, dark(x + dx, z, h) + dark(x, z + dz, h) + dark(x + dx, z + dz, h) * 0.7);
    M.quad([[x, h, z], [x + 1, h, z], [x + 1, h, z + 1], [x, h, z + 1]], [0, 1, 0], tiles[isPath(x, z) && h === 0 ? "path" : steep ? "stone" : "grass"], c, 0, [ao(-1, -1), ao(1, -1), ao(1, 1), ao(-1, 1)]);
    const side = (nx, nz, n, pts) => { for (let y = h; y > n; y--) { const t = y === h && !steep ? "side" : h > 6 ? "stone" : y > h - 3 ? "dirt" : "stone"; M.quad(pts(y), [nx, 0, nz], tiles[t], c, 0, [1, 1, y - 1 === n ? 0.72 : 1, y - 1 === n ? 0.72 : 1]); } };
    side(0, 1, H(x, z + 1), y => [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y - 1, z + 1], [x, y - 1, z + 1]]);
    side(1, 0, H(x + 1, z), y => [[x + 1, y, z + 1], [x + 1, y, z], [x + 1, y - 1, z], [x + 1, y - 1, z + 1]]);
    side(-1, 0, H(x - 1, z), y => [[x, y, z], [x, y, z + 1], [x, y - 1, z + 1], [x, y - 1, z]]);
    // flowers and tufts: two crossed pictures
    const free = !isPath(x, z) && !(z > 1 && Math.abs(x + 0.5) < 4.5 && r() < 0.8) && !(z > 2 && Math.abs(x) < 3) && !(x < 1 && x > -10 && z < 0 && z > -9) && Math.hypot(x, z) > 1.6 && h < 5;
    if (free && r() < 0.13) { const t = tiles[r() < 0.68 ? "tuft" : r() < 0.5 ? "flower" : "flower2"], o = r() * 0.3; for (const [a, b] of [[0.15, 0.85], [0.85, 0.15]]) { const q = [[x + a, h + 0.9, z + 0.15 + o], [x + b, h + 0.9, z + 0.85 + o], [x + b, h, z + 0.85 + o], [x + a, h, z + 0.15 + o]]; M.quad(q, [0, 1, 0], t, c); } }
    // the trees farther off
    if (free && h < 6 && z < -13 && r() < 0.02) { const t = 3 + Math.floor(r() * 3); tree(M, x + 0.5, h, z + 0.5, t, 2, 1); }
  }
  house(M);
  return M;
}
// A tree: its trunk's height and its crown's reach, in blocks; s shrinks the whole of it
function tree(M, x, y, z, trunk, reach, s) {
  const m = S(T(ID, x, y, z), s), bark = { front: tiles.log, back: tiles.log, left: tiles.log, right: tiles.log, top: tiles.logtop }, r = rng(trunk * 7 + reach);
  for (let i = 0; i < trunk; i++) M.box(m, -0.5, i, -0.5, 1, 1, 1, bark);
  for (let j = -2; j <= reach; j++) { const q = reach - Math.max(0, j) * 0.8 - (j === -2 ? 0.6 : 0); const n = Math.max(1, Math.round(q));
    for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) { const out = Math.hypot(a, b); if (out > n + 0.35 || (out > n - 0.4 && r() < 0.22)) continue; if (out < n - 1.2 && j < reach - 1 && j > -2) continue; const k = 0.86 + r() * 0.2 + j * 0.02; M.box(m, a - 0.5, trunk + j - 0.5, b - 0.5, 1, 1, 1, tiles.leaves, [k, k, k]); } }
}
// The house: white plaster, dark beams, a tiled roof in steps. Its front wall carries the calendar.
const WALL = { x0: -8.5, x1: -1.5, z0: -7.5, z1: -2 };
function house(M) {
  const { x0, x1, z0, z1 } = WALL, w = x1 - x0, d = z1 - z0;
  const face = (x, y, n, q) => M.quad([[x, y + 1, z1], [x + n, y + 1, z1], [x + n, y, z1], [x, y, z1]], [0, 0, 1], [q[0], q[1], 16 * n, 16], W1);
  for (let y = 0; y < 3; y++) { for (let i = 0; i < w; i++) face(x0 + i, y, 1, tiles.plaster); for (let i = 0; i < d; i++) { const n = Math.min(1, d - i); M.quad([[x1, y + 1, z1 - i], [x1, y + 1, z1 - i - n], [x1, y, z1 - i - n], [x1, y, z1 - i]], [1, 0, 0], [tiles.plaster[0], tiles.plaster[1], 16 * n, 16], W1); } }
  for (const x of [x0, x1 - 0.5]) for (let y = 0; y < 3; y++) M.box(ID, x === x0 ? x - 0.04 : x + 0.04, y, z1 - 0.44, 0.5, 1, 0.5, tiles.beam);
  M.box(ID, x1 - 0.1, 0, z0, 0.2, 3, 0.5, tiles.beam);
  for (let i = 0; i < w; i++) { M.box(ID, x0 + i, 2.75, z1 - 0.2, 1, 0.25, 0.3, tiles.beam); M.box(ID, x0 + i, 0, z1 - 0.2, 1, 0.2, 0.26, tiles.stone); }
  for (let y = 0; y < 2; y++) M.box(ID, -5.2, y, z1 - 0.1, 1, 1, 0.16, tiles.door);
  M.box(ID, -7.6, 1, z1 - 0.1, 1.3, 1.2, 0.16, tiles.glass);
  for (let k = 0; k < 4; k++) { const o = 0.8 - k * 0.95, y = 3 + k * 0.5; for (let x = x0 - o; x < x1 + o - 0.01; x += 1) { const n = Math.min(1, x1 + o - x); M.box(ID, x, y, z0 - o, n, 0.5, d + 2 * o, { front: tiles.roof, back: tiles.roof, left: tiles.roof, right: tiles.roof, bottom: tiles.beam }); for (let z = z0 - o; z < z1 + o - 0.01; z += 1) { const e = Math.min(1, z1 + o - z); M.quad([[x, y + 0.5, z], [x + n, y + 0.5, z], [x + n, y + 0.5, z + e], [x, y + 0.5, z + e]], [0, 1, 0], tiles.roof, W1); } } }
  M.box(ID, x0 + 2.4, 5, (z0 + z1) / 2 - 0.4, w - 4.8, 0.3, 0.8, tiles.beam);
}

// ---------- the calendar on the wall ----------
const CAL = { x: 336, y: 256, w: 168, h: 232 };
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"], DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function dateOf(year) { let d = Math.floor((year - Math.floor(year)) * 365), m = 0; while (d >= DAYS[m]) d -= DAYS[m++]; return { y: Math.floor(year), m, d: d + 1 }; }
// Birthdays on the calendar: all four are samples
const BIRTHDAYS = [{ who: "YOU", m: 8, d: 5, c: "#E9584A" }, { who: "NIRA", m: 9, d: 21, c: "#2F7FD0" }, { who: "TOMO", m: 1, d: 12, c: "#2F9A57" }, { who: "KESH", m: 5, d: 30, c: "#B05AC8" }];
function drawCalendar(year, age) {
  const { x, y, w, h } = CAL, t = dateOf(year), txt = (s, a, b, size, c, al = "left") => { g.font = size + "px Silkscreen, monospace"; g.textAlign = al; g.textBaseline = "alphabetic"; g.fillStyle = c; g.fillText(s, x + a, y + b); };
  g.fillStyle = "#FBF6E8"; g.fillRect(x, y, w, h); g.fillStyle = "#C8402F"; g.fillRect(x, y, w, 48); g.fillStyle = "#9B2C1F"; g.fillRect(x, y + 44, w, 4);
  txt("AGE " + t.y, w / 2, 20, 16, "#FFE9A8", "center"); txt(MONTHS[t.m], w / 2, 38, 16, "#FFFFFF", "center");
  const cw = 22, ch = 17, ox = 7, oy = 54;
  for (let d = 1; d <= DAYS[t.m]; d++) { const cx = ox + (d - 1) % 7 * cw, cy = oy + Math.floor((d - 1) / 7) * ch, b = BIRTHDAYS.find(v => v.m === t.m && v.d === d);
    g.fillStyle = d === t.d ? "#FFC83A" : b ? b.c : "#EFE6CF"; g.fillRect(x + cx + 1, y + cy + 1, cw - 2, ch - 2); txt(String(d), cx + cw / 2, cy + 12, 8, b && d !== t.d ? "#FFFFFF" : "#3A3226", "center"); }
  g.fillStyle = "#D9CDAE"; g.fillRect(x + 8, y + 143, w - 16, 2);
  txt("AGE", 10, 158, 8, "#8A7A58"); txt(String(age), 36, 161, 16, "#3A3226");
  txt("BIRTHDAYS", 10, 174, 8, "#8A7A58");
  BIRTHDAYS.forEach((b, i) => { const yy = 188 + i * 12; g.fillStyle = b.c; g.fillRect(x + 10, y + yy - 7, 8, 8); txt(b.who, 24, yy, 8, "#3A3226"); txt(b.d + " " + MONTHS[b.m].slice(0, 3), w - 10, yy, 8, "#3A3226", "right"); });
}

// ---------- the dragon: a long coiling body behind the house, its head over the fighter ----------
// The path its body follows, from the tail to the neck; the head sits at the end.
const COIL = [[-17, 1, -27], [-20, 8, -24], [-15, 14.5, -21], [-5, 16, -19], [5, 13.6, -18], [10.5, 10.4, -17], [7, 7.2, -16], [-1, 7.4, -15], [-8, 8.4, -14], [-10.5, 11, -13], [-6, 12.6, -12], [-0.5, 11, -11.2], [2.6, 8.6, -10.2], [2.9, 7.5, -8.8]];
function dragonAt(t, time) {
  const q = clamp(t, 0, 1.02) * (COIL.length - 1), i = Math.min(COIL.length - 2, Math.floor(q)), f = q - i, P = k => COIL[clamp(k, 0, COIL.length - 1)], a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
  const p = [0, 1, 2].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f));
  const loose = 1 - ease((t - 0.85) / 0.15) * 0.6; p[1] += Math.sin(time * 0.8 + t * 14) * 0.32 * loose; p[0] += Math.cos(time * 0.6 + t * 11) * 0.25 * loose;
  return p;
}
function dragon(M, out, time) {
  const N = 130, glow = 0.42, sc = { front: tiles.scale, back: tiles.scale, left: tiles.scale, right: tiles.scale, top: tiles.scale, bottom: tiles.belly };
  const shown = Math.floor(N * out);
  // it comes up tail last: the whole body slides along its path
  for (let i = 0; i < shown; i++) {
    const t = (i + N - shown) / N, p = dragonAt(t, time), q = dragonAt(t + 1 / N, time), k = 0.4 + Math.min(1, t * 2.6) * 1.0 - ease((t - 0.85) / 0.15) * 0.25;
    const f = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...f) || 1; f.forEach((v, j) => f[j] = v / l);
    let r = [f[2], 0, -f[0]]; const rl = Math.hypot(...r) || 1; r = r.map(v => v / rl);
    const u = [f[1] * r[2] - f[2] * r[1], f[2] * r[0] - f[0] * r[2], f[0] * r[1] - f[1] * r[0]];
    const m = [r[0], r[1], r[2], u[0], u[1], u[2], f[0], f[1], f[2], p[0], p[1], p[2]];
    M.box(m, -k / 2, -k / 2, -l * 0.2, k, k, l * 1.5, sc, W1, glow);
    if (i % 3 === 0 && t < 0.97) M.box(m, -0.07, k / 2, 0, 0.14, 0.38 * k, 0.34, tiles.horn, [0.5, 0.85, 0.55], glow);
  }
  if (out < 0.05) return;
  const h = dragonAt(1, time), m = S(RX(RY(T(ID, h[0], h[1], h[2]), -0.28), 0.5 + Math.sin(time * 0.5) * 0.04), 1.75), b = (x, y, z, w, hh, d, t = "scale", c = W1, e = glow, mm = m) => M.box(mm, x, y, z, w, hh, d, tiles[t], c, e);
  b(-0.78, -0.5, -0.8, 1.56, 1.35, 1.6); b(-0.5, -0.32, 0.8, 1.0, 0.52, 1.5, "scale", [1.12, 1.12, 1.05]); b(-0.56, -0.2, 2.1, 1.12, 0.5, 0.36, "scale", [1.2, 1.2, 1.1]);   // skull, snout, nose
  for (const s of [-1, 1]) b(s * 0.28 - 0.1, 0.02, 2.4, 0.2, 0.14, 0.08, "white", [0.08, 0.2, 0.1]);                        // nostrils
  b(-0.46, -0.86, 0.5, 0.92, 0.26, 1.7, "belly"); b(-0.4, -0.6, 0.7, 0.8, 0.28, 1.4, "white", [0.5, 0.1, 0.1]);           // jaw, mouth
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b(s * 0.46 - 0.05, -0.54, 0.95 + i * 0.3, 0.1, 0.22, 0.1, "white");    // teeth
  for (const s of [-1, 1]) b(s * 0.3 - 0.07, -0.56, 2.3, 0.14, 0.4, 0.12, "white");
  for (const s of [-1, 1]) {
    b(s * 0.5 - 0.26, 0.3, 0.72, 0.52, 0.34, 0.16, "white", [1, 0.2, 0.12], 1);   // eyes
    const br = RZ(T(m, s * 0.5, 0.66, 0.72), s * 0.28); b(-0.4, 0, -0.1, 0.8, 0.2, 0.42, "scale", [0.55, 0.62, 0.55], glow, br);
    const a1 = RX(RZ(T(m, s * 0.5, 0.8, -0.3), s * -0.4), -0.7); b(-0.14, 0, -0.14, 0.28, 1.5, 0.28, "horn", W1, glow, a1); b(-0.1, 1.4, -0.1, 0.2, 1.1, 0.2, "horn", W1, glow, a1); b(-0.09, 0, -0.09, 0.18, 0.8, 0.18, "horn", W1, glow, RZ(T(a1, 0, 0.9, 0), s * -0.9));
    const ear = RZ(T(m, s * 0.8, 0.2, -0.3), s * -1.2); b(-0.2, 0, -0.1, 0.4, 0.9, 0.16, "scale", W1, glow, ear);
    const n = 8; let wk = RY(T(m, s * 0.55, 0.05, 2.2), s * 1.35); for (let i = 0; i < n; i++) { const th = 0.09 - i * 0.007; b(-th / 2, -th / 2, 0, th, th, 0.34, "scale", [1, 1.25, 0.95], glow, wk); wk = RX(T(wk, 0, 0, 0.31), Math.sin(time * 1.1 + i * 0.6 + s) * 0.12 + (i < 3 ? -0.16 : 0.2)); }   // whiskers
    for (let i = 0; i < 3; i++) b(s * (0.72 + i * 0.12) - 0.1, -0.4 - i * 0.12, -0.5 - i * 0.2, 0.2, 0.5, 0.6, "scale", [0.6, 0.95, 0.6], glow);   // beard
  }
}

// ---------- where each race begins: the places of the last card ----------
// The tint that makes a tile whose colour is base look like c
const toward = (base, c) => hex(c).map((v, i) => v / hex(base)[i]);
const ROUGH = "#9C9894", METAL = "#B9BCC6", BRICKS = "#8C8A92", BARK = "#8F8A84", GRASS = "#79B356", LEAVES = "#4E8B3C", PLASTER = "#EFE7D6";
const floor = (M, x, z, t, c, y = 0) => M.quad([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], [0, 1, 0], tiles[t], c);
// Ground in blocks, drawn as the land is: h is each column's height, top and side give a tile and a tint
function ground(M, x0, x1, z0, z1, h, top, side) {
  for (let x = x0; x < x1; x++) for (let z = z0; z < z1; z++) {
    const y = h(x, z), [tt, tc] = top(x, z, y);
    floor(M, x, z, tt, tc, y);
    // only the sides that face the camera, which looks along -z
    const wall = (nx, nz, n, pts) => { for (let k = y; k > n; k--) { const [st, sc] = side(x, z, k, y), d = k - 1 === n ? 0.72 : 1; M.quad(pts(k), [nx, 0, nz], tiles[st], sc, 0, [1, 1, d, d]); } };
    wall(0, 1, h(x, z + 1), k => [[x, k, z + 1], [x + 1, k, z + 1], [x + 1, k - 1, z + 1], [x, k - 1, z + 1]]);
    wall(1, 0, h(x + 1, z), k => [[x + 1, k, z + 1], [x + 1, k, z], [x + 1, k - 1, z], [x + 1, k - 1, z + 1]]);
    wall(-1, 0, h(x - 1, z), k => [[x, k, z], [x, k, z + 1], [x, k - 1, z + 1], [x, k - 1, z]]);
  }
}
// A ball of three crossed boxes, r blocks from its middle to its side
function ball(M, m, r, t, c, glow = 0) { const b = r * 0.66; for (const [w, h, d] of [[r, b, b], [b, r, b], [b, b, r]]) M.box(m, -w, -h, -d, w * 2, h * 2, d * 2, tiles[t], c, glow); }
// A round building's shell in whole blocks, R blocks high, with a row of windows
function dome(M, cx, y0, cz, R, c, win) {
  for (let y = 0; y < R; y++) for (let x = -R; x < R; x++) for (let z = -R; z < R; z++) {
    const d = Math.hypot(x + 0.5, y + 0.5, z + 0.5); if (d >= R || d < R - 1.3) continue;
    const w = win && y === Math.max(1, Math.round(R * 0.4)) && Math.abs(Math.round(Math.atan2(z + 0.5, x + 0.5) * R / 1.5)) % 2 === 0;
    M.box(ID, cx + x, y0 + y, cz + z, 1, 1, 1, tiles[w ? "white" : "plaster"], w ? win : c, w ? 0.3 : 0);
  }
}
// Glowing lines on a floor: a ring of radius R, and a straight line from a to b; w is their width
function ring(M, cx, cz, y, R, w, c, n = 44) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, len = 2 * Math.PI * R / n + 0.02; M.box(RY(T(ID, cx + Math.cos(a) * R, y, cz + Math.sin(a) * R), -a), -w / 2, 0, -len / 2, w, 0.03, len, tiles.white, c, 1); } }
function line(M, a, b, y, w, c) { const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz); M.box(RY(T(ID, (a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2), Math.atan2(dx, dz)), -w / 2, 0, -len / 2, w, 0.03, len, tiles.white, c, 1); }
// A round column of two boxes, one turned an eighth: r blocks from its middle, hh high
function column(M, cx, cz, y0, hh, r, c) { const s = r * 1.66; M.box(ID, cx - s / 2, y0, cz - s / 2, s, hh, s, tiles.metal, c); M.box(RY(T(ID, cx, y0, cz), Math.PI / 4), -s / 2, 0, -s / 2, s, hh, s, tiles.metal, c); }

// Planet Vegeta: red rock under a red sky, the Saiyans' round buildings, rock spires and a space pod
function vegeta() {
  const M = new Mesh(80000), G = new Mesh(64), red = toward(ROUGH, "#BE6544"), red2 = toward(ROUGH, "#A24E36"), dust = toward(ROUGH, "#CF8C63"), sand = toward(PLASTER, "#E2CCA4");
  const h = (x, z) => { const away = clamp((Math.hypot(x + 0.5, z + 1) - 9) / 16); return Math.floor(noise(x / 7 + 11, z / 7 + 2) * 3 * away + away * away * 2); };
  ground(M, -46, 46, -48, 14, h, (x, z, y) => ["rough", y > 2 ? red2 : noise(x / 3 + 5, z / 3) > 0.55 ? dust : red], () => ["rough", red2]);
  for (const [x, z, hh, w] of [[-13, -15, 9, 2.4], [-10, -20, 13, 3], [12, -11, 8, 2.2], [17, -21, 14, 3.2], [-25, -12, 7, 2.4], [26, -15, 10, 2.6], [4, -36, 18, 3.4], [-7, -38, 12, 3]]) {
    const y0 = h(x, z); for (let k = 0; k < hh; k++) { const ww = w * (1 - k / hh * 0.5); M.box(ID, x - ww / 2, y0 + k, z - ww / 2, ww, 1, ww, tiles.rough, k % 4 === 3 ? red2 : red); }
  }
  for (const [x, z, R] of [[-14, -26, 6], [10, -32, 8], [-30, -36, 7], [26, -38, 6], [-2, -46, 9]]) dome(M, x, h(x, z), z, R, sand, [0.16, 0.2, 0.32]);
  const pod = RY(T(ID, -2.4, 0.78, -1.3), 0.6); ball(M, pod, 0.8, "plaster", toward(PLASTER, "#EDEEF2")); M.box(pod, -0.38, -0.02, 0.78, 0.76, 0.46, 0.06, tiles.white, [0.75, 0.2, 0.35], 0.35);
  G.quad([[-3.6, 0.02, -2.5], [-1.2, 0.02, -2.5], [-1.2, 0.02, -0.1], [-3.6, 0.02, -0.1]], [0, 1, 0], tiles.shadow, W1);
  return { solid: M, glass: G };
}
// Namek: blue-green grass, round-topped trees, a Namekian house, the sea and its rock pillars
function namek() {
  const M = new Mesh(90000), G = new Mesh(64), grass = toward(GRASS, "#5DB38F"), sea = toward("#FFFFFF", "#3BA6B0"), rock = toward(ROUGH, "#A29F82"), trunk = toward(BARK, "#8C7A66"), leaf = toward(LEAVES, "#4FA884");
  const h = (x, z) => z < -24 + Math.round(noise(x / 6 + 20, 3) * 4) ? -2 : Math.floor(noise(x / 8 + 4, z / 8 + 9) * 3.4 * clamp((Math.hypot(x + 0.5, z + 1) - 7) / 12));
  ground(M, -46, 46, -64, 14, h, (x, z, y) => y < 0 ? ["white", sea] : ["grass", grass], (x, z, k, y) => [k === y ? "nside" : "dirt", W1]);
  for (const [x, z, t] of [[-11, -13, 4], [7, -15, 4], [-17, -19, 4], [13, -20, 3], [-1, -21, 5], [17, -9, 3], [-21, -9, 4]]) {
    const y0 = h(x, z); if (y0 < 0) continue;
    for (let k = 0; k < t; k++) M.box(ID, x + 0.3, y0 + k, z + 0.3, 0.4, 1, 0.4, tiles.bark, trunk);
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) if (Math.hypot(a, b * 1.15, c) < 2.1) M.box(ID, x + a, y0 + t + 1 + b, z + c, 1, 1, 1, tiles.leaves, leaf);
  }
  dome(M, -6, h(-6, -8), -8, 3, toward(PLASTER, "#E9F1E4"), [0.16, 0.3, 0.28]);
  for (const [x, z, hh, w] of [[-22, -34, 15, 3], [13, -40, 20, 4], [30, -31, 12, 3], [-36, -42, 22, 4], [3, -48, 14, 3], [-9, -55, 18, 4]]) {
    M.box(ID, x - w / 2, -2, z - w / 2, w, hh, w, tiles.rough, rock); M.box(ID, x - w / 2 - 0.1, hh - 2, z - w / 2 - 0.1, w + 0.2, 0.4, w + 0.2, tiles.grass, grass);
  }
  return { solid: M, glass: G };
}
// Inside Frieza's ship: a round room of lilac metal, lights in the floor and ceiling, round windows out to space
function ship() {
  const M = new Mesh(40000), G = new Mesh(64), R = 6.5, cz = -1.5, H = 4.6, wall = toward(METAL, "#ABA4C8"), base = toward(METAL, "#6E6A8C"), dark = toward(METAL, "#57526E"), light = [0.85, 0.6, 1];
  for (let x = -7; x < 7; x++) for (let z = -9; z < 6; z++) if (Math.hypot(x + 0.5, z + 0.5 - cz) < R + 0.4) { floor(M, x, z, "metal", base); M.box(ID, x, H, z, 1, 0.4, 1, tiles.metal, dark); }
  ring(M, 0, cz, 0.012, 3.4, 0.14, light); ring(M, 0, cz, 0.012, 3.0, 0.06, light); ring(M, 0, cz, H - 0.04, 1.6, 0.18, light);
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, m = RY(T(ID, Math.cos(a) * R, 0, cz + Math.sin(a) * R), -a), w = 2 * Math.PI * R / N + 0.06, part = (y0, y1) => M.box(m, -0.3, y0, -w / 2, 0.6, y1 - y0, w, tiles.metal, wall);
    if (Math.sin(a) < -0.3 && i % 2 === 0) {   // a window: the wall below and above it, and corners that round the opening
      part(0, 1.1); part(2.5, H); for (const [y0, y1] of [[1.1, 1.4], [2.2, 2.5]]) for (const s of [-1, 1]) M.box(m, -0.3, y0, s < 0 ? -w / 2 : w / 2 - 0.32, 0.6, y1 - y0, 0.32, tiles.metal, wall);
    } else part(0, H);
    M.box(m, -0.4, 0, -w / 2, 0.12, 0.25, w, tiles.metal, dark); M.box(m, -0.38, H - 0.45, -w / 2, 0.08, 0.1, w, tiles.white, light, 1);
  }
  return { solid: M, glass: G };
}
// Dr. Gero's lab, underground: a cave around the green tank, the round machine with its arm, a screen and pipes
function lab() {
  const M = new Mesh(70000), G = new Mesh(256), rock = toward(ROUGH, "#6E5E6C"), rock2 = toward(ROUGH, "#5A4B5C"), plate = toward(METAL, "#78828E"), steel = toward(METAL, "#9AA4B0"), dark = toward(METAL, "#4E5560");
  for (let x = -9; x < 9; x++) for (let z = -11; z < 7; z++) { const met = Math.abs(x + 0.5) < 3.5 && z > -5 && z < 3; floor(M, x, z, met ? "metal" : "rough", met ? plate : Math.abs(x * 7 + z * 3) % 4 ? rock : rock2); }
  for (let y = 0; y < 7; y++) {   // the cave's walls come and go a block or two
    for (let x = -12; x < 12; x++) { const b = Math.floor(noise(x / 2.2 + 1, y / 2.2 + 7) * 2.8); M.box(ID, x, y, -12, 1, 1, 3 + b, tiles.rough, (x + y) % 3 ? rock : rock2); }
    for (let z = -12; z < 7; z++) { const b = Math.floor(noise(z / 2.2 + 4, y / 2.2 + 2) * 2.8), b2 = Math.floor(noise(z / 2.2 + 9, y / 2.2 + 5) * 2.8); M.box(ID, -12, y, z, 4 - b, 1, 1, tiles.rough, rock); M.box(ID, 8 + b2, y, z, 4 - b2, 1, 1, tiles.rough, rock2); }
  }
  for (let x = -12; x < 12; x++) for (let z = -12; z < 7; z++) { const st = Math.floor(noise(x / 1.7 + 3, z / 1.7 + 8) * 3) * 0.5; M.box(ID, x, 6 - st, z, 1, 1.5 + st, 1, tiles.rough, rock2); }
  // the tank: a metal base and lid, a post at each corner, the green liquid between
  M.box(ID, -1.25, 0, -1.25, 2.5, 0.55, 2.5, tiles.metal, steel); M.box(ID, -1.35, 3.45, -1.35, 2.7, 0.5, 2.7, tiles.metal, steel);
  for (const x of [-1, 1]) for (const z of [-1, 1]) M.box(ID, x * 1.1 - 0.15, 0.55, z * 1.1 - 0.15, 0.3, 2.9, 0.3, tiles.metal, dark);
  ring(M, 0, 0, 0.56, 0.95, 0.08, [0.4, 1, 0.5], 24);
  G.box(ID, -1.0, 0.55, -1.0, 2.0, 2.9, 2.0, tiles.mist, [0.45, 1, 0.55], 0.5);
  M.box(ID, -0.25, 3.95, -0.25, 0.5, 2.3, 0.5, tiles.metal, dark);
  M.box(RY(T(ID, -2.1, 5.2, -1.9), Math.atan2(-4.2, -3.8)), -0.2, 0, -2.83, 0.4, 0.4, 5.66, tiles.metal, dark);
  for (const [y, t] of [[4.4, 0.35], [4.9, 0.25]]) M.box(ID, -12, y, -8.8 + y / 10, 24, t, t, tiles.metal, y > 4.5 ? steel : dark);
  // Gero's round machine, with its lights and an arm reaching for the tank
  const mx = -4.2, mz = -3.8; column(M, mx, mz, 0, 0.9, 1.5, dark); column(M, mx, mz, 0.9, 2.8, 1.1, steel); column(M, mx, mz, 3.7, 0.5, 1.4, dark); column(M, mx, mz, 4.2, 1.8, 0.5, steel);
  [[1, 0.3, 0.3], [1, 0.85, 0.3], [0.4, 1, 0.5]].forEach((c, j) => { for (let row = 0; row < 3; row++) M.box(RY(T(ID, mx, 0, mz), 0.75), -0.4 + j * 0.3, 1.4 + row * 0.45, 0.88, 0.16, 0.16, 0.08, tiles.white, c, 1); });
  const arm = rot(T(ID, -3.3, 3.0, -3.0), [1.25, Math.atan2(2.1, 1.8), 0]); M.box(arm, -0.12, 0, -0.12, 0.24, 2.6, 0.24, tiles.metal, steel); M.box(rot(T(arm, 0, 2.5, 0), [0.9, 0, 0]), -0.1, 0, -0.1, 0.2, 0.7, 0.2, tiles.metal, dark);
  // a desk with a green screen, and lamps hanging from the rock
  M.box(ID, 2.4, 0, -3.6, 2.4, 0.95, 1.0, tiles.metal, steel); M.box(rot(T(ID, 3.6, 0.95, -3.3), [-0.35, 0, 0]), -1.0, 0, -0.05, 2.0, 1.1, 0.1, tiles.white, [0.3, 0.9, 0.45], 0.9);
  for (const [x, z] of [[-2.5, 1.5], [3, 0.5], [0, -5.5]]) { M.box(ID, x - 0.05, 4.9, z - 0.05, 0.1, 1.3, 0.1, tiles.metal, dark); M.box(ID, x - 0.3, 4.75, z - 0.3, 0.6, 0.15, 0.6, tiles.white, [1, 0.95, 0.8], 1); }
  return { solid: M, glass: G };
}
// The tank's bubbles rise through the liquid
function labLive(P, M, time, glass) {
  if (!glass) return;
  for (let i = 0; i < 7; i++) { const q = (time * 0.45 + i * 0.37) % 1; M.box(ID, Math.sin(i * 2.7) * 0.6 - 0.06, 0.6 + q * 2.75, Math.cos(i * 1.9) * 0.6 - 0.06, 0.12, 0.12, 0.12, tiles.mist, [0.85, 1, 0.85], 0.8); }
}
// The dead tree: bare ground at dusk, a big leafless tree with a bud on one branch, more dead trees farther off
function deadTree() {
  const M = new Mesh(90000), G = new Mesh(64), r = rng(23), dry = toward(ROUGH, "#8F8072"), dry2 = toward(ROUGH, "#7A6C61"), bark = toward(BARK, "#7C746E");
  const h = (x, z) => Math.floor(noise(x / 9 + 2, z / 9 + 6) * 3.6 * clamp((Math.hypot(x + 2, z + 2) - 7) / 14) + Math.max(0, -z - 16) / 5);
  ground(M, -46, 46, -50, 14, h, (x, z) => ["rough", noise(x / 2.3 + 9, z / 2.3) > 0.58 ? dry2 : dry], () => ["rough", dry2]);
  for (let x = -14; x < 14; x++) for (let z = -14; z < 8; z++) if (r() < 0.05 && Math.hypot(x + 2, z + 2.5) > 2.5 && Math.hypot(x, z) > 1.5) {
    const y = h(x, z); for (const [a, b] of [[0.15, 0.85], [0.85, 0.15]]) M.quad([[x + a, y + 0.7, z + 0.15], [x + b, y + 0.7, z + 0.85], [x + b, y, z + 0.85], [x + a, y, z + 0.15]], [0, 1, 0], tiles.tuft, [0.85, 0.62, 0.4]);
  }
  // a branch: its box, then two or three thinner ones from its tip, each tilted away and turned round
  const limb = (m, len, t, depth) => {
    M.box(m, -t / 2, 0, -t / 2, t, len, t, tiles.bark, bark);
    const tip = T(m, 0, len - t * 0.3, 0);
    if (!depth) return;
    const n = depth > 2 ? 3 : 2, az = r() * 6.3;
    for (let k = 0; k < n; k++) limb(rot(tip, [0.45 + r() * 0.4, az + k * 6.28 / n + r() * 0.5, 0]), len * 0.7, t * 0.62, depth - 1);
  };
  const tx = -2.4, tz = -2.8, ty = h(-3, -3);
  limb(rot(T(ID, tx, ty, tz), [0.06, 0.4, 0]), 4.2, 1.1, 3);
  // the bud grows at the end of a low branch of its own, reaching towards the fighter
  const low = rot(T(ID, tx, ty + 2.2, tz), [1.05, 0.7, 0]), end = T(low, 0, 1.8, 0), bud = [end[9], end[10], end[11]]; M.box(low, -0.18, 0, -0.18, 0.36, 1.9, 0.36, tiles.bark, bark);
  for (let k = 0; k < 4; k++) M.box(rot(T(ID, tx, ty + 0.5, tz), [1.95, k * 1.6 + 0.3, 0]), -0.25, 0, -0.25, 0.5, 1.2, 0.5, tiles.bark, bark);
  for (const [x, z, s] of [[-14, -18, 0.6], [9, -22, 0.55], [20, -12, 0.5], [-25, -28, 0.7], [2, -34, 0.6]]) limb(S(T(ID, x, h(x, z), z), s), 4.2, 1.1, 2);
  return { solid: M, glass: G, bud, glowAt: bud };
}
// The bud on the dead tree glows softly, in and out
function budLive(P, M, time, glass) {
  if (glass) return;
  const [x, y, z] = P.bud, k = 0.75 + 0.25 * Math.sin(time * 2.2), leaf = toward(LEAVES, "#7FAF5A");
  ball(M, T(ID, x, y + 0.16, z), 0.2, "white", [0.82 * k + 0.15, 0.6 * k + 0.12, 1], 0.7);
  for (const s of [-1, 1]) M.box(rot(T(ID, x, y, z), [0.9, s * 1.6, 0]), -0.1, 0, -0.02, 0.2, 0.32, 0.04, tiles.leaves, leaf);
}
// A wizard's room: dark stone, shelves of books, candles round a glowing magic circle, a cauldron bubbling pink
function magic() {
  const M = new Mesh(60000), G = new Mesh(64), fl = toward(BRICKS, "#4C445E"), wl = toward(BRICKS, "#5A5070"), pil = toward(BRICKS, "#3E3850"), iron = toward(METAL, "#3B3742"), pink = [1, 0.42, 0.78];
  for (let x = -9; x < 9; x++) for (let z = -9; z < 7; z++) floor(M, x, z, "bricks", Math.abs(x + z) % 5 ? fl : pil);
  for (let y = 0; y < 7; y++) { for (let x = -9; x < 9; x++) M.box(ID, x, y, -9, 1, 1, 1, tiles.bricks, wl); for (let z = -9; z < 7; z++) { M.box(ID, -9, y, z, 1, 1, 1, tiles.bricks, wl); M.box(ID, 8, y, z, 1, 1, 1, tiles.bricks, wl); } }
  for (const [x, z] of [[-6, -8], [6, -8], [-8, -3], [7, -3]]) M.box(ID, x - 0.1, 0, z - 0.1, 1.2, 7, 1.2, tiles.bricks, pil);
  const books = { front: tiles.shelf, back: tiles.beam, left: tiles.beam, right: tiles.beam, top: tiles.beam, bottom: tiles.beam };
  for (const x of [-4.5, 1.5]) M.box(ID, x, 0, -8.6, 3, 3, 0.6, books);
  // the circle: two rings, a six-pointed star, and marks between the rings
  ring(M, 0, 0, 0.012, 2.1, 0.1, pink); ring(M, 0, 0, 0.012, 1.8, 0.06, pink);
  for (const t of [0, 1]) { const p = [0, 1, 2].map(j => { const a = (j / 3 + t / 6) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * 1.8, Math.sin(a) * 1.8]; }); for (let j = 0; j < 3; j++) line(M, p[j], p[(j + 1) % 3], 0.014, 0.06, pink); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + 0.13; M.box(RY(T(ID, Math.cos(a) * 1.95, 0.012, Math.sin(a) * 1.95), -a), -0.04, 0, -0.08, 0.08, 0.03, 0.16, tiles.white, pink, 1); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5, x = Math.cos(a) * 2.7, z = Math.sin(a) * 2.7; M.box(ID, x - 0.09, 0, z - 0.09, 0.18, 0.42, 0.18, tiles.plaster, W1); M.box(ID, x - 0.04, 0.44, z - 0.04, 0.08, 0.14, 0.08, tiles.white, [1, 0.7, 0.5], 1); }
  // the cauldron, a Minecraft one a little bigger: four sides, a bottom, four feet, the pink brew
  const c = S(T(ID, -3.9, 0, -2.9), 1.4), it = (x, y, z, w, hh, d) => M.box(c, x, y, z, w, hh, d, tiles.metal, iron);
  it(0, 0.19, 0, 1, 0.81, 0.125); it(0, 0.19, 0.875, 1, 0.81, 0.125); it(0, 0.19, 0, 0.125, 0.81, 1); it(0.875, 0.19, 0, 0.125, 0.81, 1); it(0, 0.19, 0, 1, 0.13, 1);
  for (const [x, z] of [[0, 0], [0.75, 0], [0, 0.75], [0.75, 0.75]]) it(x, 0, z, 0.25, 0.19, 0.25);
  M.box(c, 0.125, 0.78, 0.125, 0.75, 0.04, 0.75, tiles.white, pink, 1);
  return { solid: M, glass: G, pot: [-3.2, 1.2, -2.2] };
}
// Sparks rise from the circle, pink smoke from the cauldron
function magicLive(P, M, time, glass) {
  if (!glass) { for (let i = 0; i < 14; i++) { const q = (time * 0.5 + i * 0.29) % 1, a = i * 2.4; M.box(ID, Math.cos(a) * 2 - 0.04, q * 1.8, Math.sin(a) * 2 - 0.04, 0.08, 0.08, 0.08, tiles.white, [1, 0.5, 0.85], 1); } return; }
  const [cx, cy, cz] = P.pot;
  for (let i = 0; i < 9; i++) { const q = (time * 0.3 + i / 9) % 1, s = 0.18 + q * 0.5, x = cx + Math.sin(i * 2.1 + time * 0.5) * 0.25 * q, z = cz + Math.cos(i * 1.7) * 0.2 * q; M.box(ID, x - s / 2, cy + q * 3, z - s / 2, s, s, s, tiles.mist, [1, 0.55, 0.85].map(v => v * (1 - q * 0.4)), 0.5); }
}
// Every place: its name, how it is built, the camera on it, how far up a phone moves the picture and how much farther
// back its camera stands there (far; never past a room's wall), its sky and light.
// suns are [direction, size, tile, colour]; stars how bright the stars are; glow a light of that colour at glowAt;
// rise how far above the floor the fighter is; live adds what moves.
const PLACES = {
  home:   { name: "EARTH" },
  vegeta: { name: "PLANET VEGETA", build: vegeta, cam: { eye: [1.6, 1.6, 5.2], at: [-0.5, 1.3, -1] }, lift: 0.3, far: 1.3,
            top: "#8E3326", hor: "#F3A262", amb: [0.66, 0.52, 0.48], sun: [0.6, 0.42, 0.3], suns: [[[-0.55, 0.42, -0.72], 7, "sun", [1, 0.82, 0.62]]], clouds: [1, 0.66, 0.54] },
  namek:  { name: "NAMEK", build: namek, cam: { eye: [1.6, 1.6, 5.2], at: [-0.5, 1.3, -1] }, lift: 0.3, far: 1.3,
            top: "#5BAE7C", hor: "#D4F0C6", amb: [0.66, 0.7, 0.66], sun: [0.5, 0.5, 0.42], suns: [[[-0.62, 0.5, -0.6], 2.6, "sun", [1, 1, 0.9]], [[0.05, 0.62, -0.78], 2.6, "sun", [1, 1, 0.9]], [[0.55, 0.44, -0.7], 2.6, "sun", [1, 1, 0.9]]], clouds: [0.94, 1, 0.94] },
  ship:   { name: "FRIEZA'S SHIP", build: ship, cam: { eye: [1.2, 2.0, 4.3], at: [-0.3, 1.2, -2], fov: 1 }, lift: 0.3,
            top: "#020309", hor: "#0A0E26", amb: [0.56, 0.52, 0.7], sun: [0.22, 0.2, 0.32], stars: 1, suns: [[[0.2, 0.1, -1], 16, "moon", [0.55, 0.9, 0.7]]], glow: [0.3, 0.2, 0.45], glowAt: [0, 3.8, -1.5] },
  lab:    { name: "GERO'S LAB", build: lab, cam: { eye: [1.9, 2.4, 5.6], at: [-0.9, 1.7, -1.6] }, lift: 0.3, far: 1.15, rise: 1.5, live: labLive,
            top: "#050407", hor: "#0B0A10", amb: [0.34, 0.36, 0.4], sun: [0.12, 0.12, 0.14], glow: [0.25, 0.8, 0.35], glowAt: [0, 2, 0.4] },
  tree:   { name: "THE DEMON REALM", build: deadTree, cam: { eye: [2.6, 2.6, 7.8], at: [-0.8, 2.0, -2] }, lift: 0.3, far: 1.3, live: budLive,
            top: "#2A2554", hor: "#D38C92", amb: [0.5, 0.45, 0.62], sun: [0.34, 0.24, 0.3], stars: 0.5, suns: [[[-0.45, 0.42, -0.78], 5, "moon", [1, 0.96, 1]]], clouds: [0.46, 0.36, 0.55], glow: [0.5, 0.35, 0.75] },
  magic:  { name: "THE DEMON REALM", build: magic, cam: { eye: [1.4, 2.1, 5.2], at: [-0.6, 1.0, -1] }, lift: 0.3, far: 1.25, live: magicLive,
            top: "#0B0812", hor: "#16101F", amb: [0.36, 0.3, 0.44], sun: [0.14, 0.1, 0.18], glow: [0.85, 0.3, 0.65], glowAt: [0, 0.6, 0.3] }
};

// ---------- WebGL ----------
const VS ="attribute vec3 p;attribute vec3 n;attribute vec2 t;attribute vec4 c;uniform mat4 V;uniform vec3 eye;varying vec2 vt;varying vec4 vc;varying vec3 vn;varying float vd;varying vec3 vp;void main(){gl_Position=V*vec4(p,1.);vt=t;vc=c;vn=n;vp=p;vd=length(p-eye);}";
const FS = "precision mediump float;uniform sampler2D A;uniform vec3 amb,sunc,fog,glowc,glowp;uniform vec3 sd;uniform vec2 fr;uniform float flash;varying vec2 vt;varying vec4 vc;varying vec3 vn;varying float vd;varying vec3 vp;void main(){vec4 a=texture2D(A,vt);if(a.a<.04)discard;vec3 n=normalize(vn);float k=max(dot(n,sd),0.);float face=.86+.14*n.y;vec3 L=amb*face+sunc*k;float gd=length(vp-glowp);L+=glowc*max(0.,1.-gd/16.)*(.55+.45*max(dot(n,normalize(glowp-vp)),0.));L=mix(L,vec3(1.),vc.a);vec3 col=a.rgb*vc.rgb*L;float f=clamp((vd-fr.x)/(fr.y-fr.x),0.,1.)*(1.-step(.999,vc.a));col=mix(col,fog,f*f);col=mix(col,vec3(1.),flash);gl_FragColor=vec4(col,a.a);}";
const SVS = "attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,.9999,1.);}";
const SFS = "precision mediump float;varying vec2 q;uniform vec3 top,hor;uniform float hy,flash;void main(){float t=clamp((q.y-hy)/1.15,0.,1.);gl_FragColor=vec4(mix(mix(hor,top,pow(t,.75)),vec3(1.),flash),1.);}";

function start(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); return p; };
  const P = prog(VS, FS), Q = prog(SVS, SFS), U = (p, n) => gl.getUniformLocation(p, n);
  const u = {}; for (const n of ["V", "eye", "A", "amb", "sunc", "fog", "glowc", "glowp", "sd", "fr", "flash"]) u[n] = U(P, n);
  const us = {}; for (const n of ["top", "hor", "hy", "flash"]) us[n] = U(Q, n);
  const at = ["p", "n", "t", "c"].map(n => gl.getAttribLocation(P, n)), aq = gl.getAttribLocation(Q, "p");
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const upload = () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  const buf = (mesh, how) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (mesh) gl.bufferData(gl.ARRAY_BUFFER, mesh.a.subarray(0, mesh.n * STRIDE), how); return b; };
  const bind = b => { gl.bindBuffer(gl.ARRAY_BUFFER, b); let o = 0; at.forEach((a, i) => { const n = [3, 3, 2, 4][i]; gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, n, gl.FLOAT, false, STRIDE * 4, o); o += n * 4; }); };
  const L = land(), lb = buf(L, gl.STATIC_DRAW), dyn = new Mesh(16000), db = buf(null), sky = new Mesh(3000), sb = buf(null), treeMesh = new Mesh(9000), tb = buf(null), quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const starr = rng(71), STARS = Array.from({ length: 260 }, () => { const a = starr() * Math.PI * 2, e = Math.asin(starr()); return [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e), 0.18 + starr() * 0.3]; });
  const CLOUDS = Array.from({ length: 13 }, () => [starr() * 150 - 75, starr() * 40 - 78, 5 + starr() * 12, 3 + starr() * 5, 25 + starr() * 12]);
  let key = "", boxes = [], calKey = "", treeKey = "";
  // A place is built the first time it is shown, and kept
  const made = {};
  const placeAt = name => {
    if (!made[name]) { const p = Object.assign({}, PLACES[name], PLACES[name].build()); p.sbuf = buf(p.solid, gl.STATIC_DRAW); p.gbuf = buf(p.glass, gl.STATIC_DRAW); made[name] = p; }
    return made[name];
  };

  // The fighter's look at an age: how grown, how grey, whether the face has lines
  function lookAt(race, age) {
    const R = RACES[race], grow = clamp(R.grow(age)), grey = R.grey ? Math.round(clamp(R.grey(age)) * 7) / 7 : 0, dark = hex(R.hair || "#222629"), to = (a, b, t) => "#" + mixc(a, b, t).map(v => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
    let stage = 0, shed = 0; if (R.sheds) R.sheds.forEach(([a, b], i) => { if (age >= b) stage = i + 1; else if (age > a) { stage = i; shed = Math.round((age - a) / (b - a) * 24) / 24; } });
    return { stage, shed, grow, grey, armor: R.armor ? Math.round(clamp(R.armor(age)) * 40) / 40 : 0, kid: age < R.kidTo, lines: !!(R.lines && R.lines(age)), hair: to(dark, hex("#C9CBD0"), grey), hairHi: to(mixc(dark, [1, 1, 1], 0.13), hex("#E4E5E8"), grey), brow: to(dark, hex("#A9ABB0"), grey), tail: to(hex("#6B3E24"), hex("#9C948C"), grey) };
  }
  // Draws one moment. s: year, age, race, day (0 to 1, noon at .5), wish (0 to 1), cam, shift, time, still,
  // place (a key of PLACES; home or none is the house) and rise (how far above the floor the fighter is)
  function draw(s) {
    const dpr = Math.min(devicePixelRatio || 1, 2), cw = Math.round(canvas.clientWidth * dpr), ch = Math.round(canvas.clientHeight * dpr);
    if (!cw || !ch) return;
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    const look = lookAt(s.race, s.age), k = [s.race, look.kid, look.grey, look.lines, look.armor, look.stage, look.shed].join(); let dirty = false;
    if (k !== key) { key = k; boxes = build(s.race, look, look.stage); dirty = true;
      if (look.shed > 0) { dissolve(look.shed, false); boxes = boxes.concat(build(s.race, look, look.stage + 1, 1)); dissolve(look.shed, true); } }
    const dt = dateOf(s.year), ck = dt.y * 400 + dt.m * 31 + dt.d + "," + Math.floor(s.shownAge) + s.font;
    if (ck !== calKey) { calKey = ck; drawCalendar(s.year, Math.floor(s.shownAge)); dirty = true; }
    if (dirty) { gl.bindTexture(gl.TEXTURE_2D, tex); upload(); }
    // the tree beside the fighter grows with the years
    const tg = clamp((s.year - 749.7) / 46), st = Math.round(tg * 24), tk = String(st);
    if (tk !== treeKey) { treeKey = tk; treeMesh.n = 0; const q = st / 24; tree(treeMesh, 7.5, H(7, -9), -8.5, 2 + Math.round(q * 4), q < 0.3 ? 1 : q < 0.75 ? 2 : 3, 0.45 + Math.min(1, q * 1.6) * 0.6); gl.bindBuffer(gl.ARRAY_BUFFER, tb); gl.bufferData(gl.ARRAY_BUFFER, treeMesh.a.subarray(0, treeMesh.n * STRIDE), gl.DYNAMIC_DRAW); }

    // ---------- light: the hour, and the dark sky the dragon brings ----------
    const ang = s.day * Math.PI * 2 - Math.PI / 2, up = Math.sin(ang), dayl = ease((up + 0.18) / 0.5), dusk = clamp(1 - Math.abs(up + 0.02) / 0.32), w = s.wish;
    const gloom = ease(w / 0.16) * (1 - ease((w - 0.86) / 0.12));
    let top = mixc(hex("#0B1030"), hex("#4A86DE"), dayl), hor = mixc(hex("#222C5A"), hex("#BFDDF8"), dayl);
    top = mixc(top, hex("#48509C"), dusk * 0.45); hor = mixc(hor, hex("#F2A36B"), dusk * 0.75);
    top = mixc(top, hex("#070A14"), gloom); hor = mixc(hor, hex("#23352F"), gloom);
    let amb = mixc([0.40, 0.44, 0.66], [0.62, 0.64, 0.70], dayl), sunc = mixc([0.16, 0.18, 0.30], [0.50, 0.47, 0.40], dayl);
    sunc = mixc(sunc, [0.56, 0.36, 0.22], dusk * 0.5); amb = mixc(amb, [0.34, 0.40, 0.46], gloom); sunc = mixc(sunc, [0.13, 0.17, 0.16], gloom);
    const come = ease((w - 0.10) / 0.28) * (1 - ease((w - 0.80) / 0.14)), fl = s.flash;
    let glowc = [0.35, 0.62, 0.32].map(v => v * come * (1 + fl * 2)), glowp = [2.5, 7, -4];
    const PL = s.place && s.place !== "home" ? placeAt(s.place) : null, rise = s.rise || 0;
    if (PL) { top = hex(PL.top); hor = hex(PL.hor); amb = PL.amb; sunc = PL.sun; glowc = PL.glow || [0, 0, 0]; glowp = PL.glowAt || glowp; }

    // ---------- the camera ----------
    const c = s.cam, e = c.eye, f = [c.at[0] - e[0], c.at[1] - e[1], c.at[2] - e[2]], fl2 = Math.hypot(...f); f.forEach((v, i) => f[i] = v / fl2);
    const r = [-f[2], 0, f[0]], rl = Math.hypot(...r); r.forEach((v, i) => r[i] = v / rl); const uu = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    const asp = cw / ch, fy = 1 / Math.tan(c.fov / 2), fx = fy / asp, near = 0.1, far = 160, D = v => v[0] * e[0] + v[1] * e[1] + v[2] * e[2], zz = (far + near) / (near - far), zw = 2 * far * near / (near - far), [ox, oy] = s.shift;
    const VM = new Float32Array(16); for (let i = 0; i < 3; i++) { VM[i * 4] = fx * r[i] + ox * f[i]; VM[i * 4 + 1] = fy * uu[i] + oy * f[i]; VM[i * 4 + 2] = -zz * f[i]; VM[i * 4 + 3] = f[i]; }
    VM[12] = -fx * D(r) - ox * D(f); VM[13] = -fy * D(uu) - oy * D(f); VM[14] = zz * D(f) + zw; VM[15] = -D(f);

    // ---------- the fighter ----------
    dyn.n = 0;
    const body = lerp(0.59, 1, look.grow), head = lerp(0.75, 1, look.grow), px = 0.9375 / 16, br = Math.sin(s.time * 1.7), tw = s.pose;
    const old = look.lines ? 1 : 0, bio = s.race === "bio", size = bio ? lerp(0.7, 1, ease((s.age - 2.4) / 2)) : 1, root = S(RY(T(ID, s.at[0], rise, s.at[1]), s.yaw), px * size), torso = RX(T(root, 0, 12 * body, 0), old * 0.1), bs = m => S(m, body);
    const arm = side => { const a = tw.arm; return rot(T(torso, side * 6 * body, 10 * body, 0), [a[0] + side * tw.leg * 0.8 + br * 0.02 + old * 0.05, 0, side * (a[1] + br * 0.015)]); };
    const bone = { body: bs(torso), head: S(RX(RY(T(torso, 0, 12 * body, 0), Math.sin(s.time * 0.5) * 0.05), tw.head + br * 0.01 - old * 0.04), head), armL: bs(arm(-1)), armR: bs(arm(1)), legL: bs(RX(T(root, -2 * body, 12 * body, 0), tw.leg)), legR: bs(RX(T(root, 2 * body, 12 * body, 0), -tw.leg)) };
    let tl = bs(T(torso, 0, 1 * body, -1.6 * body)); tl = RZ(RX(tl, -2.05), s.race === "frost" || s.race === "bio" ? -0.25 : 0);
    const curl = s.race === "frost" || bio;
    for (let i = 0; i < 8; i++) { bone["tail" + i] = tl; tl = RX(RZ(T(tl, 0, curl ? 4.6 : 3.6, 0), Math.sin(s.time * 1.2 + i * 0.7) * 0.12 + (curl ? -0.42 : 0.12)), curl ? 0.2 : 0.28); }
    if (bio) {   // the larva begins tiny, grows to 40% in its first year, then more as it would by eating in the game, and stands turned to the side
      const rock = ease((s.age - 0.35) / 0.6) * Math.sin(s.time * 11) * 0.09, big = s.age < 1 ? lerp(0.15, 0.4, s.age) * 0.98 : lerp(0.39, 0.98, ease((s.age - 1) / 1.4));
      bone.egg = RZ(RY(T(S(RY(T(ID, s.at[0], 0, s.at[1]), s.yaw), px * 1.15), 0, 7.4, 0), 0.35), rock); bone.larva = S(RY(T(ID, s.at[0], rise + (rise ? Math.sin(s.time * 0.9) * 0.06 : Math.abs(br) * 0.006), s.at[1] - 0.1), s.yaw - 0.85), px * big);
    }
    const glowMe = fl * 0.9;
    for (const b of boxes) { let m = bone[b.bone]; if (b.piv) m = rot(T(m, ...b.piv), b.r); if (b.then) for (const [at, r] of b.then) m = rot(T(m, ...at), r); dyn.box(m, b.x, b.y, b.z, b.w, b.h, b.d, b.uv, W1, glowMe); }
    // the calendar, hung on the wall
    if (!PL) { dyn.box(ID, -3.55, 0.98, WALL.z1, 1.05, 1.45, 0.06, { front: [CAL.x, CAL.y, CAL.w, CAL.h], left: tiles.plaster, right: tiles.plaster, top: tiles.beam, bottom: tiles.plaster }); dyn.box(ID, -3.6, 2.4, WALL.z1, 1.15, 0.08, 0.1, tiles.beam); }
    if (!PL && come > 0.01) dragon(dyn, come, s.time);
    if (PL && PL.live) PL.live(PL, dyn, s.time, false);
    const solid = dyn.n; if (!rise) { const q = 0.62 * lerp(0.7, 1, look.grow); const [sx0, sz0] = s.at; dyn.quad([[sx0 - q, 0.03, sz0 - q], [sx0 + q, 0.03, sz0 - q], [sx0 + q, 0.03, sz0 + q], [sx0 - q, 0.03, sz0 + q]], [0, 1, 0], tiles.shadow, W1); }
    if (PL && PL.live) PL.live(PL, dyn, s.time, true);
    gl.bindBuffer(gl.ARRAY_BUFFER, db); gl.bufferData(gl.ARRAY_BUFFER, dyn.a.subarray(0, dyn.n * STRIDE), gl.DYNAMIC_DRAW);

    // ---------- the sky: sun, moon, stars, clouds ----------
    sky.n = 0; const face = (dir, size, t, col, dist) => { const d = dir, a = Math.hypot(d[0], d[2]) || 1, rx = [-d[2] / a, 0, d[0] / a], ux = [rx[1] * d[2] - rx[2] * d[1], rx[2] * d[0] - rx[0] * d[2], rx[0] * d[1] - rx[1] * d[0]], o = [0, 1, 2].map(i => e[i] + d[i] * dist), pt = (p, q) => [0, 1, 2].map(i => o[i] + rx[i] * p * size + ux[i] * q * size); sky.quad([pt(-1, 1), pt(1, 1), pt(1, -1), pt(-1, -1)], [0, 1, 0], t, col, 1); };
    if (PL) {   // a place's own sky: its stars and its suns, moons or planet stand still
      if (PL.stars) for (const q of STARS) face(q, q[3], tiles.white, mixc(top, [0.95, 0.96, 1], PL.stars * 0.9), 120);
      for (const [d, size, t, col] of PL.suns || []) { const l = Math.hypot(...d); face(d.map(v => v / l), size, tiles[t], col, 110); }
    } else {
      const night = (1 - dayl) * (1 - gloom * 0.6); if (night > 0.03) for (const q of STARS) face(q, q[3], tiles.white, mixc(top, [0.95, 0.96, 1], night * 0.9), 120);
      const orb = o => { const a = ang + o, v = [-Math.cos(a) * 0.82, Math.sin(a) * 0.62, -0.75], l = Math.hypot(...v); return v.map(q => q / l); };
      if (gloom < 0.98) { const k2 = 1 - gloom; face(orb(0), 4.4, tiles.sun, mixc(hor, [1, 1, 1], k2), 110); face(orb(Math.PI), 3.8, tiles.moon, mixc(top, [1, 1, 1], k2), 110); }
    }
    const skySolid = sky.n; const cc = PL ? PL.clouds : mixc(mixc([0.28, 0.32, 0.5], [1, 1, 1], dayl), [0.10, 0.13, 0.15], gloom);
    if (cc) { const cd = mixc(cc, hor, 0.35); for (const q of CLOUDS) { const x = ((q[0] + s.time * 0.35 + s.year * 9 + 75) % 150 + 150) % 150 - 75; sky.box(ID, x, q[4], q[1], q[2], 1.6, q[3], { front: tiles.white, left: tiles.white, right: tiles.white }, cc, 1); sky.box(ID, x, q[4], q[1], q[2], 1.6, q[3], { bottom: tiles.white }, cd, 1); } }
    gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, sky.a.subarray(0, sky.n * STRIDE), gl.DYNAMIC_DRAW);

    gl.viewport(0, 0, cw, ch); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND);
    gl.useProgram(Q); gl.disable(gl.DEPTH_TEST); at.forEach(a => gl.disableVertexAttribArray(a)); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(aq); gl.vertexAttribPointer(aq, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(us.top, top); gl.uniform3fv(us.hor, hor); gl.uniform1f(us.hy, clamp(-f[1] / Math.max(0.2, Math.hypot(f[0], f[2])) * fy + oy, -1, 1)); gl.uniform1f(us.flash, fl * 0.8); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(aq);
    gl.useProgram(P); gl.uniformMatrix4fv(u.V, false, VM); gl.uniform3fv(u.eye, e); gl.uniform3fv(u.amb, amb); gl.uniform3fv(u.sunc, sunc); gl.uniform3fv(u.fog, mixc(hor, top, 0.12)); gl.uniform3fv(u.glowc, glowc); gl.uniform3fv(u.glowp, glowp);
    const sd = [0.42, 0.74, 0.62], sl = Math.hypot(...sd); gl.uniform3fv(u.sd, sd.map(v => v / sl)); gl.uniform2f(u.fr, 18, 78); gl.uniform1f(u.flash, fl * 0.55); gl.uniform1i(u.A, 0); gl.bindTexture(gl.TEXTURE_2D, tex);
    bind(sb); gl.drawArrays(gl.TRIANGLES, 0, skySolid);
    gl.enable(gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, skySolid, sky.n - skySolid);
    if (PL) { bind(PL.sbuf); gl.drawArrays(gl.TRIANGLES, 0, PL.solid.n); } else { bind(lb); gl.drawArrays(gl.TRIANGLES, 0, L.n); bind(tb); gl.drawArrays(gl.TRIANGLES, 0, treeMesh.n); }
    bind(db); gl.drawArrays(gl.TRIANGLES, 0, solid);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, solid, dyn.n - solid);
    // a place's see-through parts, the tank's liquid among them, go over everything solid
    if (PL && PL.glass.n) { bind(PL.gbuf); gl.drawArrays(gl.TRIANGLES, 0, PL.glass.n); }
    gl.depthMask(true);
  }
  return { draw, lookAt };
}
// kit: the drawing tools, for the Training page's own world (assets/training-scene.js)
const kit = { ID, T, S, RX, RY, RZ, rot, hex, mixc, toward, tiles, atlas, AT, STRIDE, Mesh, W1, noise, tree, ground, ball, ring, build, VS, FS, SVS, SFS };
return { start, RACES, PLACES, dateOf, MONTHS, clamp, lerp, ease, kit };
})();

// The Training page's world: a fighter with elbows and knees who runs from place to place as the page scrolls, and does
// in each what that card is about. It is drawn with the Age page's tools (AgeScene.kit), so load age-scene.js first.
// training/index.html says which place and how far through it; TrainScene draws that moment. One unit is one block.

const TrainScene = (() => {
const { ID, T, S, RX, RY, RZ, rot, hex, mixc, toward, tiles, atlas, AT, STRIDE, Mesh, W1, noise, tree, ground, ball, ring, build, VS, FS, SVS, SFS } = AgeScene.kit;
const { clamp, lerp, ease } = AgeScene;
const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
// How far v has come from a to b, 0 to 1, softly
const ramp = (v, a, b) => ease((v - a) / (b - a));
// Up from a to b, held until c, down again by d
const hold = (v, a, b, c, d) => ramp(v, a, b) * (1 - ramp(v, c, d));

// ---------- this world's own tiles, painted where the Age page keeps its wall calendar ----------
const g = atlas.getContext("2d");
let tileN = 0;
function tile(name, base, spread, paint) {
  const x = 336 + (tileN % 9) * 18 + 1, y = 256 + Math.floor(tileN / 9) * 18 + 1, r = rng(tileN * 71 + 29); tileN++;
  const px = (u, v, c, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(x + u, y + v, Math.min(w, 16 - u), Math.min(h, 16 - v)); };
  g.clearRect(x - 1, y - 1, 18, 18);
  if (base) for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) px(u, v, "rgb(" + hex(base).map(c => Math.round(clamp(c * (1 + (Math.floor(r() * 5) / 4 - 0.5) * spread)) * 255)).join(",") + ")");
  if (paint) paint(px, r);
  // the edge pixels repeat outwards, so no neighbour shows at a block's seam
  if (base) { g.drawImage(atlas, x, y, 1, 16, x - 1, y, 1, 16); g.drawImage(atlas, x + 15, y, 1, 16, x + 16, y, 1, 16); g.drawImage(atlas, x - 1, y, 18, 1, x - 1, y - 1, 18, 1); g.drawImage(atlas, x - 1, y + 15, 18, 1, x - 1, y + 16, 18, 1); }
  tiles[name] = [x, y, 16, 16];
}
const glow = (px, top, pow) => { for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) { const d = Math.hypot(u - 7.5, v - 7.5) / 8; if (d < 1) px(u, v, "rgba(255,255,255," + (top * Math.pow(1 - d, pow)).toFixed(3) + ")"); } };
tile("slab", "#DAD7CE", 0.05, px => { px(0, 0, "#B9B5AA", 16, 1); px(0, 0, "#B9B5AA", 1, 16); px(1, 1, "#ECEAE3", 15, 1); });
tile("marble", "#E9E7E4", 0.05, px => { px(0, 15, "#CBC7C6", 16, 1); });
tile("carved", "#E3E0DD", 0.04, px => { for (let u = 0; u < 16; u += 4) { px(u, 2, "#B7B2B4", 1, 12); px(u + 1, 2, "#F4F2F0", 1, 12); } px(0, 0, "#C2BDBE", 16, 1); px(0, 15, "#C2BDBE", 16, 1); });
tile("panel", "#8D8A95", 0.04, px => { px(0, 0, "#6B6874", 16, 1); px(0, 0, "#6B6874", 1, 16); px(1, 1, "#A5A2AD", 14, 1); px(2, 3, "#6B6874"); px(13, 3, "#6B6874"); px(2, 13, "#6B6874"); px(13, 13, "#6B6874"); });
tile("snake", "#B7C3E0", 0.05, (px, r) => { for (let i = 0; i < 4; i++) px(Math.floor(r() * 11), Math.floor(r() * 16), "#A3B0D2", 5, 1); });
tile("scales", "#8F9CCC", 0.05, px => { for (let v = 0; v < 16; v++) for (let u = 0; u < 16; u++) if ((u + v) % 8 === 0 || (u - v + 32) % 8 === 0) px(u, v, "#6976AC"); });
tile("cloud", "#E6CC74", 0.05);
tile("shell", "#7E49B0", 0.08, px => { px(0, 0, "#43246E", 16, 1); px(0, 0, "#43246E", 1, 16); px(0, 8, "#43246E", 16, 1); px(8, 0, "#43246E", 1, 16); px(2, 2, "#B98BE4", 3, 1); px(10, 2, "#B98BE4", 3, 1); px(2, 10, "#A877D8", 3, 1); px(10, 10, "#A877D8", 3, 1); });
tile("bandage", "#EDE9DF", 0.04, px => { for (let v = 3; v < 16; v += 4) px(0, v, "#C9C3B4", 16, 1); });
tile("road", "#C9C6D2", 0.05, px => { for (let v = 7; v < 16; v += 8) px(0, v, "#A9A3B4", 16, 1); px(7, 0, "#A9A3B4", 1, 8); px(3, 8, "#A9A3B4", 1, 8); });
tile("gauge", "#12060A", 0, px => { px(0, 0, "#50545F", 16, 1); px(0, 15, "#50545F", 16, 1); px(0, 0, "#50545F", 1, 16); px(15, 0, "#50545F", 1, 16); for (let i = 0; i < 5; i++) px(3 + i * 2, 11 - i, "#FF5A3C", 1, 2 + i); px(3, 4, "#FFD43A", 4, 1); px(3, 6, "#FF8A5C", 3, 1); });
tile("soft", null, 0, px => glow(px, 0.8, 1.3));
tile("haze", null, 0, px => glow(px, 0.24, 1.1));
tile("flame", null, 0, px => { for (let v = 0; v < 16; v++) { const w = 7.6 * Math.pow((v + 1) / 16, 0.75) * (v > 12 ? 1 - (v - 12) * 0.1 : 1); for (let u = 0; u < 16; u++) { const d = abs(u - 7.5) / w; if (d < 1) px(u, v, "rgba(255,255,255," + (0.62 * (1 - d * d * 0.8) * (0.25 + 0.75 * v / 15)).toFixed(2) + ")"); } } });
tile("spark", null, 0, px => { for (let i = 0; i < 8; i++) { const a = Math.round(255 - i * 8); px(7, i, "rgb(255,255," + a + ")", 2, 1); px(7, 15 - i, "rgb(255,255," + a + ")", 2, 1); px(i, 7, "rgb(255,255," + a + ")", 1, 2); px(15 - i, 7, "rgb(255,255," + a + ")", 1, 2); } px(4, 4, "#FFFFFF", 8, 8); px(5, 3, "#FFFFFF", 6, 10); px(3, 5, "#FFFFFF", 10, 6); });

// ---------- a fighter: the Age page's boxes, cut at the elbow and the knee ----------
const PX = 0.9375 / 16;
// Where a limb folds, in the skin's pixels from the shoulder or the hip
const FOLD = { arm: -4, leg: -6 };
function jointed(boxes) {
  const out = [];
  for (const b of boxes) {
    const m = /^(arm|leg)([LR])$/.exec(b.bone); if (!m) { out.push(b); continue; }
    const J = FOLD[m[1]], low = m[1] + "low" + m[2];
    if (!b.piv && b.y < J - 1 && b.y + b.h > J + 1) {
      const cut = (a, c, top, bottom) => { const o = {}; for (const f of ["left", "front", "right", "back"]) { const q = b.uv[f]; o[f] = [q[0], q[1] + q[3] * a, q[2], q[3] * (c - a)]; } if (top) o.top = b.uv.top; if (bottom) o.bottom = b.uv.bottom; return o; };
      const up = (b.y + b.h - J) / b.h;
      out.push({ ...b, y: J, h: b.y + b.h - J, uv: cut(0, up, true, false) }, { ...b, bone: low, y: b.y - J, h: J - b.y, uv: cut(up, 1, false, true) });
      // a block inside the joint, turned half as far as the fold, so a bent limb shows no gap
      if (b.h >= 10) { const half = 2 / b.h, u = cut(up - half, up + half, false, false); out.push({ ...b, bone: m[1] + "mid" + m[2], x: b.x + 0.05, y: -2, z: b.z + 0.05, w: b.w - 0.1, h: 4, d: b.d - 0.1, uv: { ...u, top: u.front, bottom: u.front } }); }
    } else {
      const mid = b.piv ? b.piv[1] : b.y + b.h / 2;
      out.push(mid >= J ? b : b.piv ? { ...b, bone: low, piv: [b.piv[0], b.piv[1] - J, b.piv[2]] } : { ...b, bone: low, y: b.y - J });
    }
  }
  return out;
}

// A pose, in radians, each the way the body bends: a arm forward, o out to the side, i across the chest, e the elbow;
// l leg forward, s out to the side, k the knee; L is the left side and R the right. h is how high the hips are when the
// feet do not carry the body (free 1).
const REST = { lift: 0, back: 0, pitch: 0, roll: 0, twist: 0, lean: 0, nod: 0, look: 0, aL: 0, oL: 0.1, iL: 0, eL: 0.14, aR: 0, oR: 0.1, iR: 0, eR: 0.14, lL: 0, sL: 0.04, kL: 0.03, lR: 0, sR: 0.04, kR: 0.03, free: 0, h: 12 };
const pose = o => Object.assign({}, REST, o);
const blend = (a, b, t) => { if (t <= 0) return a; if (t >= 1) return b; const o = {}; for (const k in REST) o[k] = lerp(a[k], b[k], t); return o; };
const armAt = (m, side, a, i, o, e) => { const u = rot(T(m, side * 6, 10, 0), [-a, -side * i, side * o]); return [u, RX(T(u, 0, FOLD.arm, 0), -e)]; };
const spot = (m, x, y, z) => [m[0] * x + m[3] * y + m[6] * z + m[9], m[1] * x + m[4] * y + m[7] * z + m[10], m[2] * x + m[5] * y + m[8] * z + m[11]];
// Finds how an arm bends so that its hand is at a spot, in pixels from the middle of the hips, x to the right, z forward
function reach(side, to) {
  const d = Math.min(8.95, Math.hypot(to[0] - side * 6, to[1] - 10, to[2])), e = Math.acos(clamp((d * d - 41) / 40, -1, 1));
  const miss = q => { const p = spot(armAt(ID, side, q[0], q[1], q[2], e)[1], 0, -5, 0); return Math.hypot(p[0] - to[0], p[1] - to[1], p[2] - to[2]) + 0.12 * (abs(q[1]) + abs(q[2])); };
  let best = null, low = 1e9;
  for (const a of [-0.6, 0.6, 1.6, 2.6]) for (const i of [-0.4, 0.5]) {
    let q = [a, i, 0.2], v = miss(q);
    for (let step = 0.4; step > 0.004; step *= 0.7) for (let n = 0; n < 4; n++) for (let j = 0; j < 3; j++) for (const s of [-step, step]) { const p = q.slice(); p[j] += s; const w = miss(p); if (w < v) { q = p; v = w; } }
    if (v < low) { low = v; best = q; }
  }
  const n = side < 0 ? "L" : "R"; return { ["a" + n]: best[0], ["i" + n]: best[1], ["o" + n]: best[2], ["e" + n]: e };
}
const hands = (l, r) => Object.assign({}, l && reach(-1, l), r && reach(1, r));

// Where a fist ends when the arm is thrown straight ahead, high up at the other's face, with the back turned by twist
const straight = (side, twist) => [side * 6 - 8.4 * sin(twist), 13.4, 8.4 * cos(twist)];
const GUARD = pose({ ...hands([-2.5, 11, 6.4], [2.4, 9.4, 4.4]), lean: 0.14, twist: 0.42, look: -0.42, lL: 0.62, kL: 0.72, lR: -0.28, kR: 0.5, sL: 0.1, sR: 0.16 });
const POSES = {
  guard: GUARD,
  jab: { ...GUARD, ...hands(straight(-1, 0.6), [3, 9, 3.4]), twist: 0.6, look: -0.5, lean: 0.26, lL: 0.8, kL: 0.8 },
  cross: { ...GUARD, ...hands([-3, 10, 4], straight(1, -0.6)), twist: -0.6, look: 0.5, lean: 0.32, lL: 0.8, kL: 0.85, lR: -0.5, kR: 0.4 },
  wind: { ...GUARD, twist: 0.2, look: -0.2, lean: -0.05, lR: 1.35, kR: 1.9, lL: 0.05, kL: 0.2 },
  kick: { ...GUARD, ...hands([-6, 9, 4], [6, 8, -1]), twist: -0.5, look: 0.4, lean: -0.42, lR: 1.72, kR: 0.08, sR: 0.05, lL: -0.12, kL: 0.24 },
  weaveIn: { ...GUARD, lean: 0.55, roll: 0.34, look: -0.3, nod: -0.4, lL: 1, kL: 1.4, lR: 0.2, kR: 1.2 },
  weaveOut: { ...GUARD, lean: -0.42, roll: -0.26, nod: 0.3, lL: 0.7, kL: 0.5, lR: -0.1, kR: 0.8 },
  struck: { ...GUARD, ...hands([-7, 7, 3.5], [7, 6, 3]), lean: -0.5, nod: -0.45, twist: 0, lL: 0.5, kL: 0.35, lR: -0.2, kR: 0.5 },
  cup: pose({ ...hands([5.2, 1.6, 4.4], [7.2, 1.4, 1.6]), twist: 0.66, look: -0.6, lean: 0.2, lL: 0.85, kL: 0.9, lR: -0.45, kR: 0.62, sL: 0.12, sR: 0.2 }),
  shoot: pose({ ...hands([-1.4, 10, 7.6], [1.4, 10, 7.6]), lean: 0.3, lL: 1, kL: 1.05, lR: -0.62, kR: 0.34, sL: 0.1, sR: 0.16 }),
  up: pose({ ...hands([-8.5, 4.5, 3], [8.5, 4.5, 3]), lean: 0.1, nod: -0.2, lL: 0.55, kL: 0.95, lR: 0.55, kR: 0.95, sL: 0.42, sR: 0.42 }),
  sit: pose({ ...hands([-1.6, 1.8, 5.4], [1.6, 1.8, 5.4]), lL: 1.42, sL: 0.86, kL: 2.35, lR: 1.42, sR: 0.86, kR: 2.35, free: 1, h: 3, nod: 0.12 }),
  high: { ...hands([-4, 17.6, 3.6], [4, 17.6, 3.6]), lL: 1.62, kL: 1.95, lR: 1.62, kR: 1.95 },
  low: { ...hands([-4.4, 9, 4], [4.4, 9, 4]), lL: 0.42, kL: 0.72, lR: 0.42, kR: 0.72 }
};
// Running at a point of the stride: two steps in one turn of p
function running(p) {
  const leg = q => ({ l: 0.3 + 0.92 * sin(q), k: 0.22 + 1.5 * Math.pow(Math.max(0, cos(q + 0.4)), 1.2) }), L = leg(p), R = leg(p + PI), s = sin(p);
  return pose({ lean: 0.3, nod: -0.2, twist: -0.22 * s, look: 0.2 * s, aL: -0.15 - 0.95 * s, eL: 1.5 - 0.25 * s, oL: 0.14, aR: -0.15 + 0.95 * s, eR: 1.5 + 0.25 * s, oR: 0.14, lL: L.l, kL: L.k, lR: R.l, kR: R.k, lift: 0.8 * abs(cos(p)) });
}
// Hand over hand up a wall: one side reaches while the other pulls
function climbing(p) {
  const w = q => { const f = ((q / (2 * PI)) % 1 + 1) % 1; return f < 0.32 ? ease(f / 0.32) : 1 - (f - 0.32) / 0.68; }, a = w(p), b = w(p + PI), H = POSES.high, W = POSES.low, m = k => lerp(W[k], H[k], k.endsWith("L") ? (k[0] === "l" || k[0] === "k" ? b : a) : (k[0] === "l" || k[0] === "k" ? a : b)), o = {};
  for (const k of ["aL", "iL", "oL", "eL", "aR", "iR", "oR", "eR", "lL", "kL", "lR", "kR"]) o[k] = m(k);
  return pose({ ...o, sL: 0.16, sR: 0.16, roll: 0.09 * (a - b), twist: 0.12 * (a - b), nod: -0.45, free: 1, h: 12, lean: 0.06 });
}
// A push-up, from arms straight (0) to the chest at the floor (1): the hands and the toes stay where they are
function pushup(d) {
  const a = lerp(1.5, 0.12, d), rise = Math.asin((4 * sin(a) + 6 - 1.6) / 22);
  return pose({ aL: a, eL: PI / 2 - a, oL: 0.12, aR: a, eR: PI / 2 - a, oR: 0.12, lL: 0, kL: 0.02, lR: 0, kR: 0.02, pitch: PI / 2 - rise, nod: -0.62, free: 1, h: 1.6 + 12 * sin(rise) });
}
// Standing and breathing
const idle = t => pose({ lift: 0, aL: 0.03, aR: 0.03, oL: 0.12 + 0.02 * sin(t * 1.7), oR: 0.12 + 0.02 * sin(t * 1.7), eL: 0.24, eR: 0.24, nod: 0.02 * sin(t * 1.7), lL: 0.05, kL: 0.08, lR: -0.05, kR: 0.06 });

// Every bone of a fighter standing at a spot and facing yaw (0 towards you, a quarter turn to the right); flip mirrors it in water
function skeleton(at, yaw, p, flip) {
  const foot = (l, k, s) => 6 * cos(l) * cos(s) + 6 * cos(l - k) + 1.6 * abs(sin(l - k));
  const hip = lerp(Math.max(foot(p.lL, p.kL, p.sL), foot(p.lR, p.kR, p.sR)), p.h, p.free) + p.lift, f = flip ? -1 : 1;
  const root = S(RY(T(ID, at[0], at[1] * f, at[2]), yaw), PX, PX * f, PX), hips = RZ(RX(T(root, 0, hip, p.back), p.pitch), p.roll), torso = RX(RY(hips, p.twist), p.lean);
  const [uL, wL] = armAt(torso, -1, p.aL, p.iL, p.oL, p.eL), [uR, wR] = armAt(torso, 1, p.aR, p.iR, p.oR, p.eR);
  const B = { root, hips, body: torso, head: RX(RY(T(torso, 0, 12, 0), p.look), p.nod), armL: uL, armlowL: wL, armR: uR, armlowR: wR, armmidL: RX(T(uL, 0, FOLD.arm, 0), -p.eL / 2), armmidR: RX(T(uR, 0, FOLD.arm, 0), -p.eR / 2) };
  for (const [n, s, l, o, k] of [["L", -1, p.lL, p.sL, p.kL], ["R", 1, p.lR, p.sR, p.kR]]) { const u = rot(T(hips, s * 2, 0, 0), [-l, 0, s * o]), j = T(u, 0, FOLD.leg, 0); B["leg" + n] = u; B["leglow" + n] = RX(j, k); B["legmid" + n] = RX(j, k / 2); }
  return B;
}
const hand = (B, side) => spot(B[side < 0 ? "armlowL" : "armlowR"], 0, -5.4, 0);

// A race full-grown, as the Age page paints it; gold is a Saiyan's hair in a rage
function lookOf(race, gold) {
  const hair = gold ? "#F7D64A" : race === "saiyan" ? "#1B1D22" : "#222629", up = "#" + mixc(hex(hair), [1, 1, 1], gold ? 0.45 : 0.13).map(v => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
  return { grow: 1, grey: 0, armor: 1, kid: false, lines: false, hair, hairHi: up, brow: gold ? "#D9A92E" : hair, tail: gold ? "#E6BE3C" : "#6B3E24" };
}
const made = (race, gold, place) => jointed(build(race, lookOf(race, gold), race === "bio" ? 2 : 0, place));

// Draws a fighter from its bones; without lists the parts that are gone
function figure(M, boxes, B, race, t, tint = W1, light = 0, without) {
  let tl = RZ(RX(T(B.body, 0, 1, -1.6), -2.05), race === "frost" || race === "bio" ? -0.25 : 0); const curl = race === "frost" || race === "bio";
  for (let i = 0; i < 8; i++) { B["tail" + i] = tl; tl = RX(RZ(T(tl, 0, curl ? 4.6 : 3.6, 0), sin(t * 1.2 + i * 0.7) * 0.12 + (curl ? -0.42 : 0.12)), curl ? 0.2 : 0.28); }
  for (const b of boxes) {
    if (without && without.includes(b.bone)) continue;
    let m = B[b.bone]; if (!m) continue;
    if (b.piv) m = rot(T(m, ...b.piv), b.r); if (b.then) for (const [at, r] of b.then) m = rot(T(m, ...at), r);
    M.box(m, b.x, b.y, b.z, b.w, b.h, b.d, b.uv, tint, light);
  }
}
// The turtle hermits' heavy shell, worn on the back
function shell(M, B, tint = W1) {
  const rim = toward("#EFE7D6", "#D9C08A").map((v, i) => v * tint[i]);
  M.box(B.body, -5.6, -0.6, -3.2, 11.2, 13.2, 1.2, tiles.plaster, rim); M.box(B.body, -5, 0, -5.2, 10, 12, 2.2, tiles.shell, tint); M.box(B.body, -3.9, 1.2, -6.8, 7.8, 9.6, 1.7, tiles.shell, tint); M.box(B.body, -2.4, 3, -7.7, 4.8, 6, 1, tiles.shell, tint);
  for (const s of [-1, 1]) M.box(B.body, s * 2.6 - 0.6, 2, 1.9, 1.2, 10.2, 0.5, tiles.bark, toward("#8F8A84", "#6B4A2E"));
}
// How high a fighter's head reaches with its hair, in pixels over the neck
function crown(boxes) {
  let top = 8; for (const b of boxes) { if (b.bone !== "head") continue; let m = ID; if (b.piv) m = rot(T(m, ...b.piv), b.r); if (b.then) for (const [at, r] of b.then) m = rot(T(m, ...at), r); for (const y of [b.y, b.y + b.h]) for (const x of [b.x, b.x + b.w]) for (const z of [b.z, b.z + b.d]) top = Math.max(top, spot(m, x, y, z)[1]); }
  return top;
}
// The ring over a dead fighter's head
function halo(M, B, top) { const m = T(B.head, 0, top + 1.6, -0.4); for (let i = 0; i < 12; i++) M.box(RY(m, i / 12 * PI * 2), -1.1, 0, 3.1, 2.2, 0.9, 0.9, tiles.white, [1, 0.88, 0.36], 1); }

// ---------- light and energy ----------
// A picture that always faces the camera
function sprite(M, cam, p, size, name, tint, tall = 1) {
  const { r, u } = cam, q = (a, b) => [0, 1, 2].map(i => p[i] + r[i] * a * size + u[i] * b * size * tall); M.quad([q(-1, 1), q(1, 1), q(1, -1), q(-1, -1)], [0, 1, 0], tiles[name], tint, 1);
}
// An even, unhurried random number from a whole one
const dice = n => { const s = sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// An aura: a broad flame behind the body and small tongues along its edge, each on its own uneven time, so the whole of
// it burns and never beats. It stands behind the fighter, so the face and the pose stay clear.
function aura(M, cam, at, t, power, tint, core, tall = 1) {
  if (power < 0.02) return;
  const { r, f } = cam, put = (x, y, z, s, c, k) => sprite(M, cam, [0, 1, 2].map(i => at[i] + r[i] * x + f[i] * z + (i === 1 ? y : 0)), s, "flame", c, k);
  for (let i = 0; i < 5; i++) { const n = t * 9 + i * 3.7, a = Math.floor(n), q = n - a, s = 0.56 + 0.12 * lerp(dice(a + i * 31), dice(a + 1 + i * 31), q), x = (i - 2) * 0.13; put(x, 1.02 * tall + 0.1 * dice(a + i), 0.34 + i * 0.01, s * power, i === 2 ? core : tint, (2.1 - abs(i - 2) * 0.22) * tall); }
  for (let i = 0; i < 26; i++) {
    const life = 0.34 + dice(i) * 0.32, n = Math.floor(t / life + dice(i + 50)), q = (t / life + dice(i + 50)) % 1, side = i & 1 ? 1 : -1, y = dice(i + n * 5) * 1.5 * tall, wide = 0.42 - 0.16 * y / (1.5 * tall) + 0.1 * dice(i * 3 + n);
    put(side * wide * (1 - q * 0.35), 0.15 + y + q * 0.75, 0.3, (0.2 + 0.14 * dice(i + n)) * power * (1 - q * 0.6) * Math.min(1, q * 7), i % 3 ? tint : core, 2.4);
  }
}
// A ball of ki: a white heart in a coloured glow
function orb(M, G, cam, p, r, tint, t) { const m = RY(T(ID, ...p), t * 3); ball(M, RX(m, t * 2), r, "white", [1, 1, 1], 1); sprite(G, cam, p, r * (3.1 + 0.3 * dice(Math.floor(t * 24))), "soft", tint); }
// A straight beam from a to b: a white heart in a wider coloured light
function beam(M, G, a, b, w, tint, t) {
  const d = [0, 1, 2].map(i => b[i] - a[i]), len = Math.hypot(...d), m = RX(RY(T(ID, ...a), Math.atan2(d[0], d[2])), -Math.asin(d[1] / len)), k = w * (0.94 + 0.12 * dice(Math.floor(t * 30)));
  M.box(m, -k / 2, -k / 2, 0, k, k, len, tiles.white, [1, 1, 1], 1);
  for (const q of [1.7, 2.5]) G.box(m, -k * q / 2, -k * q / 2, 0, k * q, k * q, len, tiles.mist, tint, 1);
}
const hit = (G, cam, p, f, size = 0.6) => { if (f > 0 && f < 1) { sprite(G, cam, p, size * (0.4 + f), "spark", [1, 0.95, 0.7]); sprite(G, cam, p, size * 2.2 * (0.5 + f), "soft", [1, 0.9, 0.6]); } };

// ---------- building the places ----------
const seeded = n => rng(n * 131 + 7);
// Whole blocks where at gives a tile and a tint, with only the faces you can see from the front
function voxels(M, R, at, o = [0, 0, 0], up = R, down = R) {
  const K = new Map(), key = (x, y, z) => (x + 64) * 65536 + (y + 64) * 256 + z + 64, r = seeded(R);
  for (let y = -down; y <= up; y++) for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) { const v = at(x, y, z); if (v) K.set(key(x, y, z), [x, y, z, v]); }
  for (const [x, y, z, [n, c]] of K.values()) {
    const no = (a, b, d) => !K.has(key(x + a, y + b, z + d)), q = tiles[n], f = {}; let any = false;
    for (const [face, a, b, d] of [["front", 0, 0, 1], ["left", -1, 0, 0], ["right", 1, 0, 0], ["top", 0, 1, 0], ["bottom", 0, -1, 0]]) if (no(a, b, d)) { f[face] = q; any = true; }
    if (any) { const j = 0.95 + r() * 0.08; M.box(ID, o[0] + x - 0.5, o[1] + y, o[2] + z - 0.5, 1, 1, 1, f, c.map(v => v * j)); }
  }
}
const cross = (M, x, y, z, name, c = W1, h = 0.9) => { for (const [a, b] of [[-0.35, 0.35], [0.35, -0.35]]) M.quad([[x + a, y + h, z - 0.35], [x + b, y + h, z + 0.35], [x + b, y, z + 0.35], [x + a, y, z - 0.35]], [0, 1, 0], tiles[name], c); };
// A white cloud of a few blocks
const puff = (M, x, y, z, w, d, c = W1) => { M.box(ID, x - w / 2, y, z - d / 2, w, 1.5, d, tiles.white, c, 0.55); M.box(ID, x - w * 0.3, y + 1.5, z - d * 0.3, w * 0.55, 1.1, d * 0.6, tiles.white, c, 0.55); };

// A column with eight flat sides, R from its middle to a side; rim gives it a top and a bottom of its own
function drum(M, c, R, y, h, face, tint, rim) {
  for (let i = 0; i < 4; i++) { const f = { front: tiles[face], back: tiles[face], left: tiles[face], right: tiles[face] }; if (rim) f.top = f.bottom = tiles[rim]; M.box(RY(T(ID, c[0], c[1] + y, c[2]), i * PI / 4), -R, 0, -R * 0.414, R * 2, h, R * 0.828, f, tint); }
}
// 6.0: a meadow by a lake, wooded hills behind it and tall round peaks farther off
function meadow() {
  const M = new Mesh(90000), r = seeded(3), peaks = [[-34, -40, 6, 19], [-22, -46, 5, 26], [-4, -47, 7, 16], [12, -44, 5, 25], [27, -45, 7, 20], [41, -40, 5, 17]];
  const lake = (x, z) => Math.hypot((x - 9) / 11, (z + 16) / 5) < 1;
  const h = (x, z) => { if (lake(x, z)) return -1; const away = clamp((-z - 7) / 36); let y = Math.floor(noise(x / 11 + 13, z / 11 + 5) * 4.6 * away + away * away * 4); if (Math.hypot((x - 9) / 14, (z + 16) / 8) < 1) y = 0; for (const [a, b, q, t] of peaks) { const d = Math.hypot(x - a, z - b) / q; if (d < 1.15) y = Math.max(y, Math.round(t * (1 - Math.pow(d / 1.15, 5)))); } return y; };
  ground(M, -56, 56, -52, 9, h, (x, z, y) => y < 0 ? ["white", [0.35, 0.62, 0.86]] : y > 8 ? ["stone", W1] : abs(z - 0.3 - sin(x / 7) * 0.6) < 1.2 ? ["path", W1] : ["grass", [0.96 + r() * 0.08, 0.96 + r() * 0.08, 0.96]], (x, z, k, y) => y > 8 ? ["stone", W1] : k === y ? ["side", W1] : ["dirt", W1]);
  for (let i = 0; i < 120; i++) { const x = Math.round(r() * 90 - 45), z = -Math.round(2.4 + r() * 20), y = h(x, z); if (y < 0 || y > 6) continue; cross(M, x + 0.5, y, z + 0.5, r() < 0.62 ? "tuft" : r() < 0.5 ? "flower" : "flower2"); }
  for (const [x, z, t] of [[-15, -9, 4], [-21, -13, 5], [-9, -19, 4], [22, -9, 5], [28, -14, 4], [-28, -8, 5], [2, -24, 4], [15, -25, 5], [-17, -25, 5], [34, -20, 5]]) tree(M, x + 0.5, h(x, z), z + 0.5, t, 2, 1);
  // a boulder a strong fighter has split, and a cliff with a ladder up it
  for (const [x, y, z, s] of [[-6.2, 0, -5, 2.4], [-5, 0, -6.4, 1.8], [-3.1, 0, -4.8, 1.3], [17, 0, -5.6, 1.6]]) { M.box(RY(T(ID, x, y, z), x), -s / 2, 0, -s / 2, s, s * 0.8, s, tiles.rough, [0.96, 0.95, 0.92]); M.box(RY(T(ID, x, y, z), x), -s * 0.32, s * 0.8, -s * 0.3, s * 0.62, s * 0.25, s * 0.6, tiles.rough); }
  return M;
}
// 6.1: the stage of the World Martial Arts Tournament, its hall behind it
function stage() {
  const M = new Mesh(60000), r = seeded(5), on = (x, z) => x >= -15 && x < 15 && z >= -8 && z < 5, cream = toward("#EFE7D6", "#F3EAD2"), red = toward("#7A4B2C", "#B5382C");
  ground(M, -56, 56, -44, 9, (x, z) => on(x, z) ? 0 : -2, (x, z) => on(x, z) ? ["slab", (x + z) & 1 ? [0.95, 0.95, 0.95] : W1] : abs(x) < 3 && z < -8 ? ["path", W1] : ["grass", W1], (x, z, k) => ["slab", [0.82, 0.8, 0.78]]);
  // the hall: a white wall between red posts, under a tiled roof in steps
  const x0 = -19, x1 = 19, z = -19;
  for (let x = x0; x < x1; x += 1) for (let y = 0; y < 6; y++) M.box(ID, x, y - 2, z - 1, 1, 1, 1, { front: abs(x + 0.5) < 3 && y < 4 ? tiles.beam : tiles.plaster, left: tiles.plaster, right: tiles.plaster }, abs(x + 0.5) < 3 && y < 4 ? [0.45, 0.35, 0.35] : cream);
  for (let x = x0; x <= x1; x += 4.75) M.box(ID, x - 0.4, -2, z + 1.2, 0.8, 6, 0.8, tiles.beam, red);
  for (let k = 0; k < 5; k++) { const o = 2.6 - k * 1.1; for (let x = x0 - o; x < x1 + o - 0.01; x += 1) M.box(ID, x, 4 + k * 0.7, z - 4 - o + 1, Math.min(1, x1 + o - x), 0.7, 6 + 2 * o, { front: tiles.roof, left: tiles.roof, right: tiles.roof, top: tiles.roof }, toward("#C24A36", "#D9772E")); }
  M.box(ID, x0 - 2.4, 3.86, z - 5.4, x1 - x0 + 4.8, 0.14, 10.8, tiles.beam, [0.62, 0.42, 0.36]);
  M.box(ID, x0 + 3, 7.5, z - 2.2, x1 - x0 - 6, 0.7, 1.4, tiles.beam, red);
  for (const [x, zz, t] of [[-24, -14, 5], [-29, -20, 6], [25, -13, 5], [31, -19, 6], [-34, -12, 5], [37, -12, 5], [-13, -32, 7], [14, -33, 7]]) tree(M, x, -2, zz, t, 2, 1);
  for (let i = 0; i < 40; i++) { const x = r() * 90 - 45, zz = -9 - r() * 8; if (abs(x) > 4) cross(M, x, -2, zz, "tuft"); }
  return M;
}
// 6.3, first half: the gravity room, its machine behind the fighter
function gravity() {
  const M = new Mesh(40000), wall = [0.95, 0.9, 0.9];
  for (let x = -26; x < 26; x++) { for (let z = -8; z < 6; z++) M.quad([[x, 0, z], [x + 1, 0, z], [x + 1, 0, z + 1], [x, 0, z + 1]], [0, 1, 0], tiles.panel, (x + z) & 1 ? [0.86, 0.84, 0.84] : [0.94, 0.92, 0.92]); for (let y = 0; y < 9; y++) M.quad([[x, y + 1, -8], [x + 1, y + 1, -8], [x + 1, y, -8], [x, y, -8]], [0, 0, 1], tiles.panel, y % 4 === 3 ? [0.7, 0.66, 0.68] : wall); }
  for (let x = -24; x <= 24; x += 8) { M.box(ID, x - 0.5, 0, -8, 1, 9, 0.8, tiles.metal, [0.75, 0.72, 0.74]); M.box(ID, x + 1.6, 7, -7.9, 4.8, 0.35, 0.3, tiles.white, [1, 0.42, 0.3], 1); }
  for (const x of [-12, 4, 12]) for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; M.box(RZ(T(ID, x, 4, -7.85), a), 1.45, -0.32, 0, 0.35, 0.64, 0.3, tiles.metal, [0.7, 0.68, 0.7]); }
  for (const x of [-12, 4, 12]) { ball(M, S(T(ID, x, 4, -7.95), 1, 1, 0.05), 1.5, "white", [0.24, 0.07, 0.1], 0.5); }
  // the machine: a round column up to the ceiling, screens about its foot
  const c = [-4, 0, -4.6]; for (const [R, h, y, k] of [[1.75, 0.5, 0, 0.75], [1.25, 2.3, 0.5, 1], [1.5, 0.35, 2.8, 0.7], [0.85, 6, 3.15, 0.9]]) drum(M, c, R, y, h, "metal", [k, k * 0.97, k], "metal");
  for (const a of [-PI / 4, 0, PI / 4]) M.box(RY(T(ID, ...c), a), -0.4, 1.2, 1.22, 0.8, 0.8, 0.12, { front: tiles.gauge, top: tiles.metal, left: tiles.metal, right: tiles.metal, bottom: tiles.metal }, W1, 0.75);
  return M;
}
// 6.3, second half: the Time Chamber, white in every direction, its entrance with the two hourglasses behind
function chamber() {
  const M = new Mesh(70000), pale = [0.96, 0.97, 1.0], blue = toward("#FFFFFF", "#6FA8C9"), roof = toward("#EFE7D6", "#C9D7DE");
  ground(M, -60, 60, -56, 9, () => 0, (x, z) => ["white", (x % 6 === 0 || z % 6 === 0) && z > -16 && abs(x) < 26 ? [0.93, 0.945, 0.97] : [0.975, 0.98, 0.99]], () => ["white", pale]);
  const O = [-4, 0, -27];
  for (const [w, d, y] of [[30, 11, 0], [27, 9, 0.5], [24, 7, 1]]) M.box(ID, O[0] - w / 2, y, O[2] - d / 2, w, 0.5, d, tiles.marble, [0.9, 0.93, 0.97]);
  for (let x = -5; x <= 5; x += 2.5) M.box(ID, O[0] + x - 0.35, 1.5, O[2] + 2.2, 0.7, 5, 0.7, tiles.carved, [0.94, 0.96, 1]);
  for (let x = -6; x < 6; x++) for (let y = 0; y < 5; y++) if (abs(x + 0.5) > 1.4 || y > 3) M.box(ID, O[0] + x, 1.5 + y, O[2] - 1.5, 1, 1, 1, { front: tiles.marble, left: tiles.marble, right: tiles.marble }, [0.86, 0.9, 0.95]);
  M.box(ID, O[0] - 1.6, 1.5, O[2] - 1.4, 3.2, 4.2, 0.2, tiles.marble, [0.5, 0.55, 0.64]);
  M.box(ID, O[0] - 7, 6.5, O[2] - 3, 14, 0.8, 6.4, tiles.marble, [0.84, 0.88, 0.94]);
  voxels(M, 6, (x, y, z) => { const d = Math.hypot(x, y * 1.15, z); return y >= 0 && d < 5.6 && d > 3.6 ? ["plaster", roof] : null; }, [O[0], 7.3, O[2]], 6, 0);
  // an hourglass: two round glasses, one over the other, their sand run down
  for (const s of [-1, 1]) { const o = [O[0] + s * 10, 1.5, O[2]];
    for (const y of [0, 8.4]) M.box(ID, o[0] - 2.2, o[1] + y, o[2] - 2.2, 4.4, 0.6, 4.4, tiles.metal, [0.86, 0.8, 0.62]);
    for (const a of [-1.8, 1.8]) M.box(ID, o[0] + a - 0.2, o[1] + 0.6, o[2] + 1.4, 0.4, 7.8, 0.4, tiles.metal, [0.86, 0.8, 0.62]);
    for (let y = 0; y < 8; y++) { const w = 0.5 + 1.5 * Math.pow(abs(y - 3.5) / 3.5, 0.7); M.box(ID, o[0] - w, o[1] + 0.6 + y * 0.975, o[2] - w, w * 2, 0.98, w * 2, tiles.white, y < 3 ? toward("#FFFFFF", "#4E9C8E") : y > 6 ? toward("#FFFFFF", "#4E9C8E") : blue, 0.25); } }
  return M;
}
// 6.4: Korin's Tower from its clearing up to the bowl and dome on top; H is how high the fighter can climb
const H = 46, POLE = [2.2, 0.3, 0.24];
function tower() {
  const M = new Mesh(140000), r = seeded(9), cx = 4.2, bowl = y => 3.4 + 8.6 * Math.pow(clamp(y / 6), 0.62);
  ground(M, -46, 50, -44, 9, (x, z) => { const d = Math.hypot(x - cx, z); return d < 15 ? 0 : Math.floor(noise(x / 8 + 40, z / 8 + 9) * 3 * clamp((d - 15) / 12)); }, (x, z) => [Math.hypot(x - cx, z) < 5.4 ? "slab" : "grass", W1], (x, z, k, y) => [k === y ? "side" : "dirt", W1]);
  for (const [x, z, t] of [[-13, -11, 6], [-19, -5, 6], [-8, -20, 7], [2, -22, 7], [16, -15, 6], [23, -8, 7], [-26, -16, 7], [28, -20, 7], [12, -28, 7], [-15, -29, 7], [34, -10, 6], [-33, -8, 6]]) tree(M, x + 0.5, Math.max(0, Math.floor(noise(x / 8 + 40, z / 8 + 9) * 3 * clamp((Math.hypot(x - cx, z) - 15) / 12))), z + 0.5, t, 3, 1);
  // the pillar: washed white stone in drums, a wider ring between them, every other drum carved
  for (let y = 0; y < H + 2; y++) { const band = y % 8 === 7, carved = (y >> 3) & 1; drum(M, [cx, 0, 0], band ? 3.45 : 3.14, y, 1, band || !carved ? "marble" : "carved", band ? [0.86, 0.85, 0.88] : [0.97, 0.97, 0.98], band ? "marble" : null); }
  voxels(M, 13, (x, y, z) => { const d = Math.hypot(x, z);
    if (y < 7) { const w = bowl(y); return d < w && (d > w - 2.4 || y === 6) ? [y === 5 ? "carved" : "marble", y === 5 ? [0.9, 0.92, 1] : [0.97, 0.97, 0.98]] : null; }
    if (y === 7) return d < 11.6 && d > 10.4 ? ["carved", [0.82, 0.9, 1]] : null;
    if (y < 12) return null;
    const w = 13.2 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 12) / 9, 2))); return d < w && (d > w - 2.6 || y === 12) ? [y < 14 ? "carved" : "marble", [0.94, 0.94, 0.96]] : null; }, [cx, H + 1, 0], 21, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; M.box(ID, cx + cos(a) * 9.6 - 0.4, H + 8, sin(a) * 9.6 - 0.4, 0.8, 5.2, 0.8, tiles.marble, [0.86, 0.92, 1]); }
  // the Power Pole, from the tower's tip to Kami's palace, out of sight
  M.box(ID, cx - 0.3, H + 21, -0.3, 0.6, 60, 0.6, tiles.white, [0.82, 0.16, 0.13], 0.2); M.box(ID, cx - 0.5, H + 21, -0.5, 1, 1.6, 1, tiles.white, [0.95, 0.74, 0.26], 0.2);
  for (let i = 0; i < 26; i++) { const a = r() * PI * 2, d = 17 + r() * 24; puff(M, cx + cos(a) * d, 13 + r() * (H - 2), -abs(sin(a) * d) - 5, 5 + r() * 8, 3 + r() * 4); }
  return M;
}
// 6.6: Snake Way over the yellow clouds. The road repeats every LOOP blocks, so it never ends
const LOOP = 96, wayZ = x => 5 * sin(x / LOOP * 2 * PI) + 1.7 * sin(x / LOOP * 6 * PI), wayY = x => 1.6 * sin(x / LOOP * 4 * PI + 1);
function snake() {
  const M = new Mesh(140000), way = Math.round;
  for (let x = -40; x < LOOP + 78; x++) {
    const z = way(wayZ(x + 0.5)), y = way(wayY(x + 0.5) * 2) / 2, j = 0.97 + dice(((x % LOOP) + LOOP) % LOOP) * 0.05, c = [j, j, j];
    for (let k = -2; k <= 2; k++) M.box(ID, x, y - 0.5, z + k - 0.5, 1, 0.5, 1, { top: tiles.snake, front: tiles.scales, left: tiles.snake, right: tiles.snake }, abs(k) === 2 ? c.map(v => v * 0.92) : c);
    M.box(ID, x, y - 1.6, z - 2, 1, 1.1, 4, { front: tiles.scales, left: tiles.scales, right: tiles.scales }, c); M.box(ID, x, y - 2.4, z - 1.2, 1, 0.8, 2.4, { front: tiles.scales, left: tiles.scales, right: tiles.scales, bottom: tiles.scales }, c.map(v => v * 0.86));
    if (((x % 6) + 6) % 6 === 0) for (const s of [-1, 1]) M.box(ID, x + 0.2, y, z + s * 2.2 - 0.2, 0.6, 0.45, 0.4, tiles.scales, [1.1, 1.1, 1.15]);
  }
  // the clouds: a floor of big soft blocks, the same again every LOOP blocks
  const s = 3, tint = ["#E9D07A", "#E2C566", "#F0DB91", "#DDBB58"].map(c => toward("#E6CC74", c));
  for (let x = -60; x < LOOP + 84; x += s) for (let z = -66; z < 12; z += s) {
    const u = (((x + 60) % LOOP) + LOOP) % LOOP, n = noise(cos(u / LOOP * 2 * PI) * 5 + 20, sin(u / LOOP * 2 * PI) * 5 + z / 7 + 30), q = dice(u * 3.7 + z * 11), hh = -11 + Math.round(n * 6 + q * 2) * (z < -30 ? 1.5 : 1), c = tint[Math.floor(q * 4)];
    M.box(ID, x, hh - 8, z, s, 8, s, { front: tiles.cloud, left: tiles.cloud, right: tiles.cloud, top: tiles.cloud }, c, 0.12);
  }
  return M;
}
// King Kai's planet, a green ball with one road round it, his house and a tree on top
function kai() {
  const M = new Mesh(60000), R = 9, green = ["#8ABF62", "#7FB457", "#95C96C"].map(c => toward("#79B356", c));
  voxels(M, R, (x, y, z) => { const d = Math.hypot(x, y, z); return d < R - 0.2 && d > R - 2.4 ? abs(x * 0.94 + z * 0.34 - 1.5) < 1.25 ? ["road", [1, 1, 1]] : ["grass", green[Math.floor(dice(x * 7 + y * 13 + z * 29) * 3)]] : null; });
  voxels(M, 3, (x, y, z) => { const d = Math.hypot(x, z); return y < 2 ? d < 2.5 ? ["plaster", y === 0 && x === 0 && z > 1 ? [0.5, 0.4, 0.42] : W1] : null : Math.hypot(x, (y - 2) * 1.3, z) < 3 ? ["plaster", toward("#EFE7D6", "#E39A45")] : null; }, [-3, R - 1.6, 1], 5, 0);
  M.box(ID, -3.1, R + 2, 0.9, 0.16, 2.6, 0.16, tiles.metal); tree(M, 5.2, R - 3.4, 1.4, 2, 1, 1);
  M.box(RY(T(ID, 1.6, R - 0.6, 3), 0.3), -0.6, 0, -1, 1.2, 0.7, 2, tiles.white, [0.82, 0.16, 0.16]);
  return M;
}
// 6.5: a wasteland after a long fight: mesas, craters and an evening sky
function wasteland() {
  const M = new Mesh(90000), r = seeded(15), rock = toward("#9C9894", "#B98560"), dark = toward("#9C9894", "#94623F"), dust = toward("#9C9894", "#CFA072"), pits = [[-9, -9, 4.4], [10, -13, 6], [-20, -17, 6], [24, -9, 4.6], [1, -23, 5]];
  const h = (x, z) => { let y = Math.floor(noise(x / 10 + 70, z / 10 + 20) * 3.4 * clamp((-z - 6) / 14)); for (const [a, b, q] of pits) { const d = Math.hypot(x - a, z - b) / q; if (d < 1) y = -Math.round((1 - d * d) * q * 0.55); else if (d < 1.28) y += 1; } return z > -5 ? 0 : y; };
  ground(M, -56, 56, -54, 9, h, (x, z, y) => ["rough", y < 0 ? dark : noise(x / 3 + 5, z / 3) > 0.56 ? dust : rock], () => ["rough", dark]);
  for (const [x, z, hh, w] of [[-17, -28, 13, 7], [-31, -34, 18, 9], [15, -33, 16, 8], [33, -30, 12, 7], [-4, -44, 20, 10], [44, -44, 19, 10], [-46, -26, 12, 7]]) for (let k = 0; k < hh; k++) { const ww = w * (1.12 - k / hh * 0.32 + (k % 5 === 4 ? 0.06 : 0)); M.box(ID, x - ww / 2, h(x, z) + k, z - ww / 2, ww, 1, ww, tiles.rough, k % 5 === 4 ? dark : k % 3 ? rock : dust); }
  for (let i = 0; i < 46; i++) { const x = r() * 70 - 35, z = -2.2 - r() * 18, s = 0.2 + r() * 0.7; M.box(RY(T(ID, x, h(Math.floor(x), Math.floor(z)), z), r() * 3), -s / 2, 0, -s / 2, s, s * 0.7, s, tiles.rough, r() < 0.5 ? rock : dark); }
  return M;
}

// ---------- the places: their light, their sky, their camera ----------
// cam: where the camera stands and what it looks at, from the fighter; phone moves it back on a narrow screen.
// top and hor are the sky's colours, amb and sun its light, fog where the distance begins and ends to blur.
const DAY = { top: "#4A86DE", hor: "#BFDDF8", amb: [0.62, 0.64, 0.7], sun: [0.5, 0.47, 0.4], fog: [24, 78], clouds: W1 };
const PLACES = {
  meadow: { ...DAY, build: meadow, cam: { eye: [0.3, 1.75, 6.3], at: [0, 1.15, 0] } },
  stage: { ...DAY, build: stage, cam: { eye: [1.4, 2.1, 7.2], at: [1.25, 1.1, 0] } },
  // 6.7: the same stage towards evening
  cup: { build: stage, top: "#5C6FC4", hor: "#FBCF9A", amb: [0.62, 0.58, 0.62], sun: [0.58, 0.45, 0.32], fog: [24, 78], clouds: [1, 0.86, 0.74], cam: { eye: [-0.5, 1.5, 7.4], at: [1, 1.25, 0] } },
  inner: { top: "#0B0A24", hor: "#1B1740", amb: [0.5, 0.5, 0.72], sun: [0.3, 0.28, 0.42], fog: [60, 150], stars: 1, cam: { eye: [1.7, 1.55, 6.9], at: [1.3, 0.95, 0] } },
  gravity: { build: gravity, top: "#2A0709", hor: "#571614", amb: [0.6, 0.42, 0.42], sun: [0.4, 0.25, 0.23], fog: [16, 60], glow: [0.42, 0.1, 0.07], glowAt: [-4, 5, -2], cam: { eye: [0.5, 2.1, 6.2], at: [-0.1, 1.05, 0] } },
  chamber: { build: chamber, top: "#F1F4FA", hor: "#F7F9FC", amb: [0.8, 0.82, 0.88], sun: [0.24, 0.23, 0.2], fog: [22, 62], cam: { eye: [0.3, 1.8, 6.4], at: [0, 1.5, 0] } },
  tower: { ...DAY, build: tower, fog: [34, 120], cam: { eye: [-1.6, 0.7, 7.6], at: [0.9, 1.6, 0] } },
  snake: { build: snake, top: "#C98AD0", hor: "#F6B9C6", amb: [0.74, 0.66, 0.74], sun: [0.4, 0.36, 0.34], fog: [30, 96], cam: { eye: [-4.6, 2.5, 5.6], at: [2.2, 0.9, -1.2] } },
  waste: { build: wasteland, top: "#4B3F78", hor: "#F2A068", amb: [0.56, 0.5, 0.58], sun: [0.56, 0.4, 0.28], fog: [22, 76], clouds: [1, 0.74, 0.62], suns: [[[-0.5, 0.17, -0.84], 6, "sun", [1, 0.86, 0.6]]], cam: { eye: [1.3, 1.7, 7], at: [1.15, 1.05, 0] } }
};
const MIST = "#E8EEF8";

// ---------- what the fighter does in each place. Each gives its pose; fx draws what goes with it ----------
const CLASH = 3;   // seconds from one meeting of fists in the inner world to the next
// One, two and a kick: which pose at a time, in seconds from the first punch
function combo(t, base) {
  let p = base; p = blend(p, POSES.jab, hold(t, 0, 0.12, 0.2, 0.42)); p = blend(p, POSES.cross, hold(t, 0.4, 0.54, 0.62, 0.86)); p = blend(p, POSES.wind, hold(t, 0.84, 1.04, 1.06, 1.18)); return blend(p, POSES.kick, hold(t, 1.06, 1.2, 1.34, 1.72));
}
const stance = (t, o = 0) => { const b = sin(t * 5 + o); return { ...POSES.guard, lift: 0, lL: 0.62 + 0.07 * b, kL: 0.72 + 0.14 * b, lR: -0.28 + 0.04 * b, kR: 0.5 + 0.12 * b, lean: 0.14 + 0.02 * b }; };

const KA = 7.4;   // seconds from one Kamehameha to the next
const ACTS = {
  meadow(t) { const f = t % KA, up = hold(f, 0.5, 0.9, 1.7, 2.1), cup = hold(f, 1.7, 2.15, 4.1, 4.24), out = hold(f, 4.1, 4.24, 5.7, 6.3), shake = cup * 0.02 * (dice(Math.floor(t * 30)) - 0.5); let p = blend(idle(t), POSES.up, up); p = blend(p, POSES.cup, cup); p = blend(p, POSES.shoot, out); return { pose: { ...p, lean: p.lean + shake, back: -1.6 * out * ramp(f, 4.2, 5.6) }, yaw: -PI / 2 + 0.34, charge: ramp(f, 2.1, 4) * (f < 4.2 ? 1 : 0), beam: f > 4.16 && f < 5.8 ? f - 4.16 : 0, fade: 1 - ramp(f, 5.4, 5.8), aura: hold(f, 0.6, 1.2, 5.4, 6.2) }; },
  stage(t) {
    const f = t % 6, a = hold(f, 1.02, 1.2, 1.32, 1.6), b = hold(f, 1.5, 1.66, 1.8, 2.15), q = f - 2.45, me = blend(blend(q > 0 && q < 1.8 ? combo(q, stance(t)) : stance(t), POSES.weaveOut, a), POSES.weaveIn, b);
    let foe = stance(t, 2); foe = blend(foe, POSES.cross, hold(f, 0.98, 1.16, 1.26, 1.5)); foe = blend(foe, POSES.jab, hold(f, 1.48, 1.64, 1.74, 2)); foe = blend(foe, POSES.struck, Math.max(hold(f, 2.55, 2.62, 2.7, 2.9), hold(f, 2.97, 3.03, 3.1, 3.4), hold(f, 3.64, 3.7, 4.05, 4.7)));
    const back = 0.12 * ramp(f, 2.55, 2.7) + 0.16 * ramp(f, 2.97, 3.1) + 1.5 * ramp(f, 3.64, 4.1), come = ramp(f, 4.7, 5.8);
    return { pose: me, yaw: PI / 2 - 0.14, side: 0.42 * b - 0.3 * a, x: 0.5 * hold(f, 2.45, 2.6, 4.3, 5.2), foe: { pose: foe, x: 1.85 + back * (1 - come), yaw: -PI / 2 + 0.14 }, hits: [[f - 2.56, 0.92, 1.45], [f - 2.98, 0.98, 1.5], [f - 3.65, 1, 1.25]] };
  },
  cup(t) {
    const f = t % 5, q = f - 0.5, me = q > 0 && q < 1.8 ? combo(q, stance(t)) : stance(t), struck = Math.max(hold(f, 0.6, 0.67, 0.75, 0.95), hold(f, 1.02, 1.08, 1.15, 1.45), hold(f, 1.69, 1.75, 2.2, 3));
    const back = 0.12 * ramp(f, 0.6, 0.75) + 0.16 * ramp(f, 1.02, 1.15) + 2 * ramp(f, 1.69, 2.2), come = ramp(f, 3.1, 4.6);
    return { pose: me, yaw: PI / 2 - 0.14, x: 0.5 * hold(f, 0.5, 0.65, 2.5, 3.6), foe: { pose: blend(stance(t, 2), POSES.struck, struck), x: 1.85 + back * (1 - come), yaw: -PI / 2 + 0.14 }, hits: [[f - 0.61, 0.92, 1.45], [f - 1.03, 0.98, 1.5], [f - 1.7, 1, 1.25]] };
  },
  inner(t, k) { const sit = 1 - ramp(k, 0.4, 0.5), f = t % CLASH, m = f - 1.1; let p = m > -0.05 && m < 0.6 ? blend(stance(t), POSES.jab, hold(m, 0, 0.12, 0.26, 0.6)) : m > 0.7 && m < 1.4 ? blend(stance(t), POSES.cross, hold(m, 0.75, 0.88, 1, 1.4)) : stance(t); p = blend(p, POSES.sit, sit); return { pose: p, yaw: lerp(PI / 2 - 0.1, 0.5, sit), y: sit * (0.34 + 0.05 * sin(t * 1.1)), sit, aura: sit * 0.85, foe: { pose: blend(p, m > 0 ? p : stance(t), 1), x: 1.9, yaw: -PI / 2 + 0.1, rise: ramp(k, 0.3, 0.46) }, meet: k > 0.5 ? [m - 0.1, m - 0.86] : [] }; },
  gravity(t) { const f = (t % 2.6) / 2.6; return { pose: pushup(f < 0.45 ? ease(f / 0.45) : 1 - ease((f - 0.5) / 0.46)), yaw: PI / 2 - 0.28, robots: 1, press: 1 }; },
  chamber(t) { const f = t % 3; return { pose: f < 1.8 ? combo(f, stance(t)) : stance(t), yaw: PI / 2 - 0.3, swish: f }; },
  waste(t, k, race) {
    const f = t % 7.5, w = f - 0.6, me = stance(t), kick = w > 0 && w < 1.1 ? blend(blend(me, POSES.wind, hold(w, 0, 0.22, 0.24, 0.38)), POSES.kick, hold(w, 0.24, 0.4, 0.56, 1)) : me;
    // a Namekian's or a Majin's arm grows back in the quiet part of each round
    return { pose: kick, yaw: PI / 2 - 0.2, burst: f - 0.98, foe: { race: "majin", pose: f > 6.1 || f < 0.9 ? stance(t, 1) : idle(t), x: 1.75, yaw: -PI / 2 + 0.3 }, hits: [[f - 0.97, 1.05, 1.3]], aura: 0.75, arm: race === "namekian" || race === "majin" ? ramp(f, 2.6, 4.2) : 0 };
  }
};

// ---------- WebGL, as on the Age page ----------
function start(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); return p; };
  const P = prog(VS, FS), Q = prog(SVS, SFS), u = {}, us = {};
  for (const n of ["V", "eye", "A", "amb", "sunc", "fog", "glowc", "glowp", "sd", "fr", "flash"]) u[n] = gl.getUniformLocation(P, n);
  for (const n of ["top", "hor", "hy", "flash"]) us[n] = gl.getUniformLocation(Q, n);
  const at = ["p", "n", "t", "c"].map(n => gl.getAttribLocation(P, n)), aq = gl.getAttribLocation(Q, "p"), tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const fill = (mesh, how) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (mesh) gl.bufferData(gl.ARRAY_BUFFER, mesh.a.subarray(0, mesh.n * STRIDE), how); return b; };
  const bind = b => { gl.bindBuffer(gl.ARRAY_BUFFER, b); let o = 0; at.forEach((a, i) => { const n = [3, 3, 2, 4][i]; gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, n, gl.FLOAT, false, STRIDE * 4, o); o += n * 4; }); };
  const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  // Three lists, filled anew each moment: the sky, what is solid, and what light shines through
  const sky = new Mesh(6000), solid = new Mesh(16000), clear = new Mesh(9000), sb = fill(null), db = fill(null), cb = fill(null);
  const r0 = rng(71), STARS = Array.from({ length: 420 }, () => { const a = r0() * PI * 2, e = Math.asin(r0()); return [cos(a) * cos(e), sin(e), sin(a) * cos(e), 0.16 + r0() * 0.3, r0()]; });
  // patches of coloured mist among the stars: which way, how high, how big, which colour
  const NEBULA = Array.from({ length: 64 }, () => { const u = r0(), a = -PI / 2 + (u - 0.5) * 2.5, w = (r0() + r0() - 1) * 0.3; return [a, 0.4 + 0.24 * sin(u * 7) + w, 9 + r0() * 15, [[0.44, 0.2, 0.66], [0.2, 0.28, 0.78], [0.56, 0.22, 0.55], [0.16, 0.38, 0.66]][Math.floor(r0() * 4)]]; });
  const CLOUDS = Array.from({ length: 13 }, () => [r0() * 150 - 75, r0() * 40 - 78, 5 + r0() * 12, 3 + r0() * 5, 24 + r0() * 12]);
  // A place is built the first time it is near, and kept
  const sets = {}, keep = mesh => ({ b: fill(mesh, gl.STATIC_DRAW), n: mesh.n });
  const setAt = n => sets[n] || (sets[n] = PLACES[n].build ? keep(PLACES[n].build()) : { n: 0 });
  let ball9 = null, high0 = 8, mine = "", theirs = "", me = [], foe = [], lastX = null, lastPlace = "", phase = 0, run = 0, way = 1, turnTo = PI / 2;

  // Draws one moment: place, k (how far through it, 0 to 1), first and last (no running in or out), race, time, dt, still,
  // wide (a card beside the fighter), room (the space the card leaves free, in screen heights: with wide its width, else its height) and shift (where on the
  // screen the fighter is). Returns how high up the tower the fighter is.
  function draw(s) {
    const dpr = Math.min(devicePixelRatio || 1, 2), cw = Math.round(canvas.clientWidth * dpr), ch = Math.round(canvas.clientHeight * dpr); if (!cw || !ch) return null;
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    const { place, k, time: t, race } = s, L = PLACES[place], set = setAt(place), says = {};

    // ---------- where the fighter is, and how fast ----------
    const climb = place === "tower", road = place === "snake", IN = 0.2, OUT = 0.8;
    let x = !s.first && k < IN ? lerp(-11, 0, k / IN) : !s.last && k > OUT && !climb ? lerp(0, 11, (k - OUT) / (1 - OUT)) : 0, y = 0, z = 0;
    const far = road ? k * 90 + (s.still ? 0 : t * 5.6) : 0, high = climb ? clamp((k - IN) / 0.62) * (H - 1.4) : 0;
    if (road) { x = far % LOOP; z = wayZ(x); y = wayY(x); }
    const now = road ? far : climb && high > 0 ? high : x, v = lastPlace === place && lastX !== null ? (now - lastX) / Math.max(s.dt, 0.001) : 0; lastX = now; lastPlace = place;
    const pace = road ? 1 : climb && high > 0 ? 0 : clamp(abs(v) / 2.4); run += (pace - run) * (1 - Math.exp(-s.dt * 9)); if (s.still) run = road ? 1 : 0;
    if (abs(v) > 0.4 && !road) way = v > 0 ? 1 : -1; if (road) way = 1;
    phase += (climb && high > 0 ? v * s.dt * 2.9 : abs(road ? 5.6 : v) * s.dt * 1.9);

    // ---------- the pose ----------
    const here = k > IN - 0.03 || s.first, on = here && (k < OUT + 0.03 || s.last), act = ACTS[place] && on ? ACTS[place](t, k, race) : null;
    let p = act ? act.pose : idle(t), yaw = act ? act.yaw : PI / 2 - 0.3;
    if (climb && high > 0) { p = climbing(s.still ? 1 : phase); yaw = PI / 2 - 0.12; y = high; x = 0.32; }
    else if (climb) x = lerp(-11, 0.1, clamp(k / IN));
    if (act) { x += act.x || 0; y += act.y || 0; z += act.side || 0; }
    const ahead = road ? Math.atan2(1, (wayZ(x + 0.6) - wayZ(x - 0.6)) / 1.2) : way * (PI / 2 - 0.22), w = ease(run);
    p = blend(p, running(phase), w); turnTo += (lerp(yaw, ahead, w) - turnTo) * (s.still ? 1 : 1 - Math.exp(-s.dt * 10)); if (road) turnTo = ahead;
    const calm = 1 - w, spotMe = [x, y, z], B = skeleton(spotMe, turnTo, p);

    // ---------- who is there: skins are painted again only when someone changes ----------
    const gold = place === "waste" && race === "saiyan", other = place === "waste" ? "majin" : race === "saiyan" ? "human" : "saiyan", mk = race + gold, fk = other;
    if (mk !== mine || fk !== theirs) { if (mk !== mine) { me = made(race, gold, 0); high0 = crown(me); mine = mk; } if (fk !== theirs) { foe = made(other, false, 1); theirs = fk; } gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas); }

    // ---------- the camera ----------
    const C = L.cam, base = road ? spotMe : [x * 0.82, climb ? y : 0, 0], top = climb ? ramp(k, 0.7, 0.84) : 0;
    let o = C.at.slice(), e = C.eye.slice();
    if (climb) { const q = ramp(high, 0, 9); o = [lerp(0.9, 1.3, q), lerp(1.3, 1.3, q), 0]; e = [lerp(-1.6, -3.4, q), lerp(1.4, 0.1, q), lerp(7.6, 7.4, q)]; o = mixc(o, [4, 12.5, 0], top); e = mixc(e, [-17, 3, 40], top); }
    if (place === "inner") { const q = (1 - ramp(k, 0.3, 0.46)) * C.at[0]; o[0] -= q; e[0] -= q; }   // alone at first, the fighter is in the middle
    // the camera steps back until two fighters fit beside the card, or on a narrow screen one fits over it
    const D0 = Math.hypot(e[0] - o[0], e[1] - o[1], e[2] - o[2]), back = lerp(s.wide ? clamp(3.4 / (s.room * 0.917 * D0), 1, 2) : clamp(2.7 / (s.room * 1.09 * D0), 1.05, 2.6), s.wide ? 1 : 1.12, top);
    const look = [0, 1, 2].map(i => base[i] + o[i]), eye = [0, 1, 2].map(i => look[i] + (base[i] + e[i] - look[i]) * back), fov = 0.86 * (s.wide ? 1 : 1.16);
    const f = [0, 1, 2].map(i => look[i] - eye[i]), fl = Math.hypot(...f); f.forEach((q, i) => f[i] = q / fl);
    const r = [-f[2], 0, f[0]], rl = Math.hypot(...r); r.forEach((q, i) => r[i] = q / rl); const up = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], cam = { r, u: up, f };
    const fy = 1 / Math.tan(fov / 2), fx = fy / (cw / ch), near = 0.1, end = 190, D = q => q[0] * eye[0] + q[1] * eye[1] + q[2] * eye[2], zz = (end + near) / (near - end), zw = 2 * end * near / (near - end), [ox, oy] = s.shift, V = new Float32Array(16);
    for (let i = 0; i < 3; i++) { V[i * 4] = fx * r[i] + ox * f[i]; V[i * 4 + 1] = fy * up[i] + oy * f[i]; V[i * 4 + 2] = -zz * f[i]; V[i * 4 + 3] = f[i]; }
    V[12] = -fx * D(r) - ox * D(f); V[13] = -fy * D(up) - oy * D(f); V[14] = zz * D(f) + zw; V[15] = -D(f);

    // ---------- the light; between two places mist closes in and hides the change ----------
    const mist = Math.max(s.first ? 0 : 1 - ease(k / 0.13), s.last ? 0 : ease((k - 0.88) / 0.12)), M0 = hex(MIST);
    const skyTop = mixc(hex(L.top), M0, mist), skyHor = mixc(hex(L.hor), M0, mist), amb = mixc(L.amb, [0.8, 0.82, 0.88], mist), sun = mixc(L.sun, [0.2, 0.2, 0.2], mist);
    let glowC = L.glow || [0, 0, 0], glowP = L.glowAt || [x, 1, z];

    // ---------- the fighters and what they do ----------
    solid.n = 0; clear.n = 0; sky.n = 0;
    const ki = race === "frost" ? [0.86, 0.5, 1] : race === "majin" ? [1, 0.56, 0.84] : race === "namekian" ? [0.62, 1, 0.6] : race === "glind" ? [0.86, 0.72, 1] : race === "bio" ? [0.7, 1, 0.5] : [0.5, 0.8, 1], gone = [];
    const shade = (q, size) => { if (place === "inner") return; const h = q[1] + 0.03; clear.quad([[q[0] - size, h, q[2] - size], [q[0] + size, h, q[2] - size], [q[0] + size, h, q[2] + size], [q[0] - size, h, q[2] + size]], [0, 1, 0], [tiles.shadow[0] + 0.5, tiles.shadow[1] + 0.5, tiles.shadow[2] - 1, tiles.shadow[3] - 1], W1); };
    if (place === "waste") {   // the arm that was cut off: a bandage where it ended, or the new one growing
      const grown = act ? act.arm : 0; if (grown < 1) gone.push("armlowL", "armmidL"); if (grown > 0.02 && grown < 1) figure(solid, me.filter(b => b.bone === "armlowL"), { ...B, armlowL: S(B.armlowL, 0.55 + 0.45 * grown, grown, 0.55 + 0.45 * grown) }, race, t); if (!grown) solid.box(B.armL, -2.25, -4.3, -2.25, 4.5, 3, 4.5, tiles.bandage);
    }
    figure(solid, me, B, race, s.still ? 0 : t, W1, 0, gone);
    if (!climb || high < 0.05) shade(place === "meadow" && act ? [spot(B.hips, 0, 0, 0)[0], 0, spot(B.hips, 0, 0, 0)[2]] : spotMe, place === "gravity" && act && calm > 0.5 ? 1 : 0.62);
    if (place === "gravity") shell(solid, B);
    if (road) halo(solid, B, high0);

    if (act && calm > 0.4) {
      const lh = hand(B, -1), rh = hand(B, 1), mid = [0, 1, 2].map(i => (lh[i] + rh[i]) / 2), dir = [sin(turnTo), 0, cos(turnTo)];
      if (act.charge > 0.02) { orb(solid, clear, cam, mid.map((q, i) => q + dir[i] * 0.06), 0.05 + 0.15 * act.charge, ki, t); for (let i = 0; i < 5; i++) { const q = (t * 1.7 + i / 5) % 1, a = i * 2.4 + Math.floor(t * 1.7 + i / 5) * 1.3; sprite(clear, cam, [mid[0] + cos(a) * (1 - q) * 0.9, mid[1] + sin(a * 1.7) * (1 - q) * 0.7, mid[2] + 0.2], 0.05 + 0.05 * q, "spark", ki); } }
      if (act.beam > 0) { const from = mid.map((q, i) => q + dir[i] * 0.3), len = Math.min(46, act.beam * 90); beam(solid, clear, from, from.map((q, i) => q + dir[i] * len), 0.52 * act.fade * Math.min(1, act.beam * 8), ki, t); orb(solid, clear, cam, from, 0.3 * act.fade, ki, t); }
      const power = Math.max(act.aura || 0, act.beam ? act.fade : 0) * ease((calm - 0.4) / 0.5), hue = gold ? [1, 0.84, 0.3] : place === "inner" ? [0.55, 0.6, 1] : ki;
      aura(clear, cam, [spot(B.hips, 0, 0, 0)[0], y, z], s.still ? 0.3 : t, power, hue, [1, 1, 1], act.sit > 0.5 ? 0.78 : 1);
      if (power > 0 && !L.glow) { glowC = hue.map(q => q * (0.62 + 0.1 * dice(Math.floor(t * 20))) * power * (1 + (act.charge || 0) * 0.6)); glowP = act.charge || act.beam ? mid : [x, 0.7, z + 0.3]; }
      for (const [q, a, b] of act.hits || []) hit(clear, cam, [x + a, b, z + 0.35], q / 0.2);

      if (act.foe) {
        const F = act.foe, dark = place === "inner", from = dark ? (1 - F.rise) * -2.3 : 0, FB = skeleton([F.x, from, 0], F.yaw, F.pose), whole = act.burst === undefined || act.burst < 0 || act.burst > 5;
        if (whole && (!dark || F.rise > 0.02)) figure(solid, dark ? me : foe, FB, dark ? race : other, t + 1, dark ? [0.2, 0.13, 0.32] : W1); if (!dark && whole) shade([F.x, 0, 0], 0.62);
        if (dark && F.rise > 0.3) { aura(clear, cam, [F.x, from, -0.1], t + 9, 0.7 * F.rise, [0.62, 0.2, 0.75], [0.35, 0.1, 0.5]); }
        if (!whole) for (let i = 0; i < 46; i++) {   // a Majin in pieces: they fly, land, crawl back and pile up into him again
          const b = act.burst, hx = (dice(i) - 0.5) * 0.62, hy = 0.12 + dice(i + 90) * 1.75, hz = (dice(i + 180) - 0.5) * 0.36, vx = 1 + dice(i + 270) * 3.6 - 1.2, vy = 1.5 + dice(i + 360) * 4.2, vz = (dice(i + 450) - 0.62) * 3.4;
          const land = (vy + Math.sqrt(vy * vy + 2 * 11 * hy)) / 11, a = Math.min(b, land), size = 0.1 + dice(i + 540) * 0.1, lie = [hx + vx * land, size * 0.6, hz + vz * land], c0 = 1.9 + dice(i + 630) * 0.8, c = ease((b - c0) / 1.5), rise2 = ease((b - 3.9 - hy * 0.35) / 0.5);
          let q = b < land ? [hx + vx * a, Math.max(size * 0.6, hy + vy * a - 5.5 * a * a), hz + vz * a] : [lerp(lie[0], hx, c), lie[1] + (c > 0 && c < 1 ? abs(sin(b * 9 + i)) * 0.07 : 0), lerp(lie[2], hz, c)]; q[1] = lerp(q[1], hy, rise2);
          const flat = b > land && rise2 < 0.1 ? 0.62 : 1; solid.box(RY(T(ID, F.x + q[0], q[1], q[2]), i), -size, -size * flat, -size, size * 2, size * 2 * flat, size * 2, tiles.white, i % 4 ? [0.94, 0.65, 0.81] : [0.85, 0.51, 0.7]);
        }
      }
      for (const q of act.meet || []) { hit(clear, cam, [0.95, 1.45, 0.2], q / 0.22, 0.55); if (q > 0 && q < 1.4) for (let i = 0; i < 2; i++) ring(solid, 0.95, 0, -0.02, 0.4 + (q + i * 0.24) * 3.2, 0.05, mixc([0.55, 0.6, 1], hex(L.hor), clamp(q / 1.3 + i * 0.2)), 40); }

      if (act.robots) for (let i = 0; i < 3; i++) {   // round robots hover about, each lens lighting up a moment before its thin white beam
        const a = t * 0.35 + i * 2.1, q = [x + cos(a) * 2.5 + (i - 1) * 0.5, 1.95 + 0.22 * sin(t * 1.3 + i * 2) + i * 0.16, -1.1 + sin(a) * 1.1], f2 = (t * 0.42 + i / 3) % 1, aim = spot(B.body, (i - 1) * 3, 7, -7.6), d = [0, 1, 2].map(j => aim[j] - q[j]), m = RX(RY(T(ID, ...q), Math.atan2(d[0], d[2])), Math.atan2(-d[1], Math.hypot(d[0], d[2])));
        ball(solid, m, 0.27, "metal", [1.15, 1.12, 1.15]); solid.box(m, -0.12, -0.12, 0.22, 0.24, 0.24, 0.1, tiles.white, f2 > 0.7 && f2 < 0.94 ? [1, 0.25, 0.15] : [0.2, 0.06, 0.08], 1);
        if (f2 > 0.88 && f2 < 0.95) { beam(solid, clear, q, aim, 0.045, [1, 0.8, 0.75], t); hit(clear, cam, aim, (f2 - 0.88) / 0.07, 0.3); }
      }
      if (act.press) for (let i = 0; i < 9; i++) {   // the weight: short white strokes that flash in groups along the back
        const n = Math.floor(t * 9 + i * 0.61); if (dice(n * 3 + i) < 0.55) continue; const q = spot(B.body, (dice(n + i * 7) - 0.5) * 9, 1 + dice(n * 5 + i) * 13, -9 - dice(n + i) * 5); clear.box(T(ID, ...q), -0.012, 0, 0, 0.024, 0.2 + dice(n + 3 * i) * 0.24, 0.024, tiles.white, [1, 0.86, 0.82], 1);
      }
      if (act.sit > 0.5) for (let i = 0; i < 3; i++) { const q = (t * 0.3 + i / 3) % 1; ring(solid, x, z, -0.02, 0.3 + q * 2.4, 0.03, mixc([0.45, 0.5, 0.95], hex(L.hor), q), 40); }
    }
    if (place === "inner") {   // still water: everyone again, upside down and darker
      figure(solid, me, skeleton(spotMe, turnTo, p, true), race, t, [0.36, 0.36, 0.52]);
      if (act && act.foe && act.foe.rise > 0.98) figure(solid, me, skeleton([act.foe.x, 0, 0], act.foe.yaw, act.foe.pose, true), race, t + 1, [0.09, 0.06, 0.16]);
    }

    // ---------- the sky: suns, stars, clouds ----------
    const face = (d, size, n, c, dist) => { const a = Math.hypot(d[0], d[2]) || 1, rx = [-d[2] / a, 0, d[0] / a], ux = [rx[1] * d[2] - rx[2] * d[1], rx[2] * d[0] - rx[0] * d[2], rx[0] * d[1] - rx[1] * d[0]], q = (m, n2) => [0, 1, 2].map(i => eye[i] + d[i] * dist + rx[i] * m * size + ux[i] * n2 * size); sky.quad([q(-1, 1), q(1, 1), q(1, -1), q(-1, -1)], [0, 1, 0], tiles[n], c, 1); };
    if (L.stars && mist < 0.95) {
      for (const [a, e, size, c] of NEBULA) for (const s of [1, -1]) face([cos(a) * cos(e), s * sin(e), sin(a) * cos(e)], size, "haze", mixc(skyHor, c, (1 - mist) * (s > 0 ? 1 : 0.4)), 120);
      const lit = 1 - mist; for (const q of STARS) { const tw = 0.72 + 0.28 * sin(t * (0.6 + q[4]) + q[4] * 40); face(q, q[3], "white", mixc(skyHor, q[4] > 0.8 ? [0.74, 0.82, 1] : [1, 0.97, 0.92], lit * tw), 118); if (q[1] < 0.75) face([q[0], -q[1], q[2]], q[3] * 0.9, "white", mixc(skyHor, [0.7, 0.72, 0.95], lit * tw * 0.42), 118); }
    }
    for (const [d, size, n, c] of L.suns || []) { const l = Math.hypot(...d); face(d.map(q => q / l), size, n, mixc(skyHor, c, 1 - mist), 130); }
    const flat = sky.n; if (L.clouds && mist < 0.98) { const c = mixc(L.clouds, M0, mist), under = mixc(c, skyHor, 0.35); for (const q of CLOUDS) { const cx = ((q[0] + t * 0.35 + 75) % 150 + 150) % 150 - 75 + base[0]; if (climb) continue; sky.box(ID, cx, q[4], q[1], q[2], 1.6, q[3], { front: tiles.white, left: tiles.white, right: tiles.white }, c, 1); sky.box(ID, cx, q[4], q[1], q[2], 1.6, q[3], { bottom: tiles.white }, under, 1); } }

    // ---------- onto the screen ----------
    for (const [b, m] of [[sb, sky], [db, solid], [cb, clear]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, m.a.subarray(0, m.n * STRIDE), gl.DYNAMIC_DRAW); }
    gl.viewport(0, 0, cw, ch); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    gl.useProgram(Q); at.forEach(a => gl.disableVertexAttribArray(a)); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(aq); gl.vertexAttribPointer(aq, 2, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(us.top, skyTop); gl.uniform3fv(us.hor, skyHor); gl.uniform1f(us.hy, clamp(-f[1] / Math.max(0.2, Math.hypot(f[0], f[2])) * fy + oy, -1, 1)); gl.uniform1f(us.flash, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disableVertexAttribArray(aq);
    gl.useProgram(P); gl.uniform3fv(u.eye, eye); gl.uniform3fv(u.amb, amb); gl.uniform3fv(u.sunc, sun); gl.uniform3fv(u.fog, mixc(skyHor, skyTop, 0.12)); gl.uniform3fv(u.glowc, glowC); gl.uniform3fv(u.glowp, glowP); gl.uniform1f(u.flash, 0);
    const sd = [-0.36, 0.74, 0.62], sl = Math.hypot(...sd); gl.uniform3fv(u.sd, sd.map(q => q / sl)); gl.uniform1i(u.A, 0); gl.bindTexture(gl.TEXTURE_2D, tex);
    const blur = (a, b) => gl.uniform2f(u.fr, a, b), view = (mx, my = 0, mz = 0) => { const W = V.slice(); for (let i = 0; i < 4; i++) W[12 + i] += V[i] * mx + V[4 + i] * my + V[8 + i] * mz; gl.uniformMatrix4fv(u.V, false, W); };
    gl.uniformMatrix4fv(u.V, false, V); blur(400, 401);
    bind(sb); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, flat); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, flat, sky.n - flat);
    // the mist closes over everything but the fighter
    const away = top * 30, near2 = lerp(L.fog[0] + away, 0.4, mist), far2 = lerp(L.fog[1] + away, 3, mist);
    if (set.n) { blur(near2, far2); bind(set.b); gl.drawArrays(gl.TRIANGLES, 0, set.n); }
    if (road) {   // King Kai's planet, nearer the farther you run
      if (!ball9) ball9 = keep(kai()); const q = ease(k), d = lerp(1.75, 0.68, q), K = [x + 62 * d, y - 3 + 3 * d, z - 43 * d]; view(...K); gl.uniform3fv(u.eye, eye.map((v, i) => v - K[i])); blur(lerp(70, 0.4, mist), lerp(230, 3, mist)); bind(ball9.b); gl.drawArrays(gl.TRIANGLES, 0, ball9.n); gl.uniformMatrix4fv(u.V, false, V); gl.uniform3fv(u.eye, eye);
    }
    blur(400, 401); bind(db); gl.drawArrays(gl.TRIANGLES, 0, solid.n);
    gl.enable(gl.BLEND); gl.depthMask(false); bind(cb); gl.drawArrays(gl.TRIANGLES, 0, clear.n); gl.depthMask(true);
    says.high = high / (H - 1.4); return says;
  }
  // Builds a place ahead of time, so nothing stops while you scroll into it
  const ready = n => { setAt(n); if (n === "snake" && !ball9) ball9 = keep(kai()); };
  return { draw, ready };
}
return { start, PLACES };
})();

// kiziro.com click effects: Aevum's tile draws a circle of mana, DragonMine Z Plus's gathers the dragon balls,
// Legacy of Stardew Valley's sprouts the Star Ball and glides into the Mines, mina.exe's corrupts the page.

// DragonMine Z Plus: its tile opens the site with the seven dragon balls.
// The pixel art comes from the DragonMine Z Plus site itself (dmz-plus/assets/pixel.js, space/index.html),
// so the hub draws the same dragon balls.

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function pixelSprite(w, h, draw, outline = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"), r = rng(w * 131 + h);
  const P = (x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); };
  const R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); };
  const D = (cx, cy, rad, col, keep) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
      if (dx * dx + dy * dy <= rad * rad && (!keep || keep(x, y))) P(x, y, col);
    }
  };
  draw({ P, R, D, pick: list => list[Math.floor(r() * list.length)] });
  if (outline) {
    const d = g.getImageData(0, 0, w, h).data;
    const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
    const edge = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++)
      if (!solid(x, y) && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) edge.push([x, y]);
    edge.forEach(([x, y]) => P(x, y, "#0A0F24"));
  }
  return c.toDataURL();
}

// a square pixel dragon ball, like a block (dmz-plus/space/index.html)
const BALL_STARS = {
  2: [[7, 10], [12, 10]],
  3: [[10, 7], [7, 12], [13, 12]],
  4: [[7, 7], [12, 7], [7, 12], [12, 12]],
  5: [[10, 10], [7, 7], [13, 7], [7, 13], [13, 13]],
  6: [[10, 10], [10, 6], [14, 8], [13, 14], [7, 14], [6, 8]],
  7: [[10, 10], [10, 6], [14, 8], [14, 12], [10, 14], [6, 12], [6, 8]]
};
function dragonBall(n) {
  return pixelSprite(20, 20, ({ P, R }) => {
    R(2, 2, 16, 16, "#FF9A1F");
    R(2, 2, 16, 2, "#FFB347"); R(2, 2, 2, 16, "#FFB347");
    R(2, 16, 16, 2, "#E0700F"); R(16, 2, 2, 16, "#E0700F");
    P(16, 2, "#F08A1A"); P(17, 2, "#F08A1A"); P(2, 16, "#F08A1A"); P(2, 17, "#F08A1A");
    const star = "#D7261E";
    if (n === 1) {
      ["..#..", ".###.", "#####", ".###.", ".#.#."].forEach((row, j) => [...row].forEach((ch, i) => { if (ch === "#") P(8 + i, 8 + j, star); }));
    } else {
      for (const [x, y] of BALL_STARS[n]) { P(x, y, star); P(x - 1, y, star); P(x + 1, y, star); P(x, y - 1, star); P(x, y + 1, star); }
    }
    R(4, 4, 2, 1, "#FFFFFF"); P(4, 5, "#FFFFFF");
  });
}

// The sky darkens, the seven balls gather in a ring, glow, and their light fills the screen white.
// The DragonMine Z Plus page starts under the same light and lets it fade ("light": no smoke puffs).
function dragonBallsFx(tile) {
  const cx = innerWidth / 2, cy = innerHeight / 2;
  const fx = document.createElement("div");
  fx.className = "fx balls";
  fx.style.setProperty("--x", cx + "px"); fx.style.setProperty("--y", cy + "px");
  const ring = document.createElement("div"); ring.className = "ball-ring";
  const rad = Math.min(innerWidth, innerHeight) * 0.26;
  for (let n = 1; n <= 7; n++) {
    const a = -Math.PI / 2 + ((n - 1) / 7) * Math.PI * 2;
    const b = new Image(); b.className = "ball"; b.alt = ""; b.src = dragonBall(n);
    b.style.left = (cx + Math.cos(a) * rad) + "px"; b.style.top = (cy + Math.sin(a) * rad) + "px";
    b.style.setProperty("--i", n - 1);
    ring.appendChild(b);
  }
  fx.appendChild(ring);
  const flash = document.createElement("div"); flash.className = "flash"; fx.appendChild(flash);
  document.body.appendChild(fx);
  return { arrive: "light", after: 1900 };
}

// Aevum: its tile opens the site with a circle of mana, drawn the way the game draws one.
// Everything here is the mod's own (magic-mod-code, book/draw): the letters are the Galactic Alphabet as pen
// strokes on a grid three wide and five high (Letters.java), words are set out along their ring top-outward
// (Shapes.java), the parts and their sizes come from Composer.java, the ink from Ink.java, and a circle of mana
// in the air is fine (FineInk.java): hairline rings, thin letters, #BFE6FF with a #3F7FFF glow. It is drawn ring
// by ring from the middle outward and, cast, grows 12% while it fades (MagicCircles.java).
//
// The circle is a real spell, as every circle must be: a ball of mana; all within fly forth; when opened.
// A standing circle, set off by being opened, which is what a click on the tile does.

const AEVUM_SPELL = { figure: "ball", words: ["all within fly forth", "opened"], carries: 3 };

const GRID = {
  a: "04-14-10-20-21", b: "10-12-22-24-04", c: "00 02-03-13-14", d: "00-20 02-24", e: "00-04-24 20", f: "01-21 03 13 23",
  g: "20-24 02-22", h: "00-20 01-21 11-14", i: "10-11 13-14", j: "10-11 12 13-14", k: "10-14 02 22", l: "00-04 11 13",
  m: "20-24-04 00", n: "00-01 20-22-04", o: "00-20-22-04", p: "00 02-04 20-22 24", q: "10 02-22-24-04", r: "01 21 03 23",
  s: "00-02-12-14", t: "00-20-22 24", u: "01 21 03-23", v: "10-13 03-23 04-24", w: "11 03 23", x: "00 21-03",
  y: "00-04 20-24", z: "04-01-10-21-24"
};
const U = 7.4, FRAME = 21.5, TURNS = [2.5, -2.2, 0.6, -0.4], TAU = Math.PI * 2;

function letterOf(ch) {
  if (ch === " ") return { dot: true };
  const strokes = GRID[ch].split(" ").map(s => s.split("-").map(p => [+p[0], +p[1]]));
  const xs = strokes.flat().map(p => p[0]), ys = strokes.flat().map(p => p[1]);
  const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  return { dot: false, strokes, box };
}
// Shapes.setOut: each letter advances its width plus three units, a dot between words 3.4 units
function setOut(letters, r, turn) {
  const adv = letters.map(l => l.dot ? U * 3.4 : l.box[2] * U + U * 3);
  const total = adv.reduce((s, v) => s + v, 0), span = total / r;
  let a = turn - span / 2;
  const from = a, at = [];
  adv.forEach(v => { at.push(a + v / 2 / r); a += v / r; });
  return { at, from: from - 2 / r, to: a + 2 / r, span };
}
// Shapes.glyph: a letter's strokes standing on the ring at angle a, its top outward
function glyph(l, a, r) {
  const ux = Math.cos(a), uy = Math.sin(a), tx = -uy, ty = ux;
  const cx = l.box[0] + l.box[2] / 2, cy = l.box[1] + l.box[3] / 2;
  return l.strokes.map(st => st.map(([sx, sy]) => {
    const x = (sx - cx) * U, y = (sy - cy) * U;
    return [ux * (r - y) + tx * x, uy * (r - y) + ty * x];
  }));
}
// Composer: the parts of the circle and how far each reaches
function compose(spell) {
  let reach = 0;
  const parts = [];
  if (spell.figure === "ball") { reach = Math.max(reach + 20, 62); parts.push({ kind: "ball", r: reach }); }
  spell.words.forEach(text => {
    const letters = [...text].map(letterOf);
    const r = Math.max(reach + FRAME + 11, setOut(letters, 100).span * 100 / 5.7);
    parts.push({ kind: "word", r, letters });
    reach = r + FRAME;
  });
  parts.push({ kind: "seal", r: reach + 26 });
  return { parts, reach: reach + 26 };
}

const SVGNS = "http://www.w3.org/2000/svg";
function el(name, attrs, parent) {
  const n = document.createElementNS(SVGNS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}
const pt = ([x, y]) => x.toFixed(2) + " " + y.toFixed(2);
function arcPath(r, a0, a1) {
  const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) * 22)), p = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([r * Math.cos(a), r * Math.sin(a)]); }
  return "M" + p.map(pt).join(" L");
}

// Builds the circle as SVG, every mark with the moment it is drawn (ms from the start, K stretches the pace).
function aevumCircle(spell, K) {
  const { parts, reach } = compose(spell);
  const pad = 34, fine = reach * 0.005; // FineInk: a word's frame is a hairline of 0.5% of the reach, figures 1.5x
  const svg = el("svg", { viewBox: `${-reach - pad} ${-reach - pad} ${2 * (reach + pad)} ${2 * (reach + pad)}`, class: "mc", "aria-hidden": "true" });
  const g = el("g", { class: "mc-all" }, svg);
  const draw = (node, t, dur) => { node.setAttribute("pathLength", "1"); node.classList.add("mc-draw"); node.style.setProperty("--t", Math.round(t * K) + "ms"); node.style.setProperty("--d", Math.round(dur * K) + "ms"); return node; };
  const show = (node, t) => { node.classList.add("mc-show"); node.style.setProperty("--t", Math.round(t * K) + "ms"); return node; };

  let t = 250;
  show(el("circle", { cx: 0, cy: 0, r: 7, class: "mc-ink" }, g), t); // the dot of mana in the middle
  let words = 0, sealR = 0;
  parts.forEach(p => {
    if (p.kind === "ball") {
      t += 120;
      show(el("circle", { cx: 0, cy: 0, r: p.r, class: "mc-wash" }, g), t + 300);
      draw(el("path", { d: arcPath(p.r, -Math.PI / 2, -Math.PI / 2 + TAU), class: "mc-line", "stroke-width": fine * 1.5 }, g), t, 340);
      t += 380;
    } else if (p.kind === "word") {
      const row = setOut(p.letters, p.r, TURNS[words++]);
      const out = p.r + FRAME, inn = p.r - FRAME, sw = fine;
      const ca = a => [[out * Math.cos(a), out * Math.sin(a)], [inn * Math.cos(a), inn * Math.sin(a)]];
      draw(el("path", { d: arcPath(out, row.from, row.to), class: "mc-line", "stroke-width": sw }, g), t, 260);
      draw(el("path", { d: arcPath(inn, row.from, row.to), class: "mc-line", "stroke-width": sw }, g), t, 260);
      draw(el("path", { d: "M" + ca(row.from).map(pt).join(" L"), class: "mc-line", "stroke-width": sw }, g), t, 60);
      draw(el("path", { d: "M" + ca(row.to).map(pt).join(" L"), class: "mc-line", "stroke-width": sw }, g), t + 200, 60);
      if (row.span < 6) draw(el("path", { d: arcPath(p.r, row.to, row.from + TAU), class: "mc-line", "stroke-width": sw }, g), t + 120, 320);
      // the letters are written one after another along the row
      const step = Math.min(34, 420 / p.letters.length);
      p.letters.forEach((l, i) => {
        const lt = t + 120 + i * step;
        if (l.dot) { show(el("circle", { cx: p.r * Math.cos(row.at[i]), cy: p.r * Math.sin(row.at[i]), r: 4.6 * 0.7, class: "mc-ink" }, g), lt); return; }
        glyph(l, row.at[i], p.r).forEach(st => {
          if (st.length === 1) show(el("circle", { cx: st[0][0], cy: st[0][1], r: 2.5 * 0.7, class: "mc-ink" }, g), lt);
          else draw(el("path", { d: "M" + st.map(pt).join(" L"), class: "mc-line mc-letter", "stroke-width": 1.6 }, g), lt, 90);
        });
      });
      t += 120 + p.letters.length * step + 80;
    } else {
      sealR = p.r;
      draw(el("path", { d: arcPath(p.r, -Math.PI / 2, -Math.PI / 2 + TAU), class: "mc-line", "stroke-width": fine * 1.5 }, g), t, 320);
      t += 300;
    }
  });
  // Ink.page: the closing ring's notches, one for each thing it carries (at least 3); they fill as mana flows in
  const n = Math.max(3, spell.carries);
  for (let j = 0; j < n; j++) {
    const a = -Math.PI / 2 + (j + 0.5) * TAU / n + Math.PI;
    const notch = el("circle", { cx: sealR * Math.cos(a), cy: sealR * Math.sin(a), r: 8.5, class: "mc-notch", "stroke-width": fine * 1.5 }, g);
    show(notch, t + j * 40);
    notch.style.setProperty("--fill", Math.round((t + 180 + j * 110) * K) + "ms");
  }
  t += 180 + n * 110 + 150;
  return { svg, cast: Math.round(t * K) };
}

function aevumFx(tile) {
  const art = tile.querySelector(".art"), r = art.getBoundingClientRect();
  const fx = document.createElement("div");
  fx.className = "fx aevum";
  fx.style.setProperty("--x", (r.left + r.width / 2) + "px"); fx.style.setProperty("--y", (r.top + r.height / 2) + "px");
  const K = 0.82; // the pace: under a second and a half to draw, then the cast
  const { svg, cast } = aevumCircle(AEVUM_SPELL, K);
  fx.appendChild(svg);
  document.body.appendChild(fx);
  setTimeout(() => fx.classList.add("cast"), cast);
  return { arrive: null, after: cast + 420 };
}

// Legacy of Stardew Valley: its tile opens the site from the farm, where the Star Ball sprouts below the door of
// the Mines before the view glides into the Mines' dark. The sprites and tiles are the ones drawn for the Legacy of
// Stardew Valley page (legacy-of-stardew-valley/assets/sprites.js), so the hub draws the same farm; the soil and the
// crop's stages are drawn for this scene in the logo's colours.
const LSV_ART = {
  grass: { pal: {"a":"#6cc43c","b":"#59ad33","c":"#3f8f2a","d":"#86d856"},
    rows: [
      "aaaaaabacdaaaaaaaaaaaaaaaaaaaaaa",
      "aaaaaaaacbaaaaaaaadaaabaaaabbdaa",
      "cdbaaadabaabaaaaaaaacaadadaaabaa",
      "caaaaaaaaaaaaaaaaabacaaaaaabaaaa",
      "aaaaaaaaaadaaaababaaaaaaaabcaaaa",
      "aaaaaabbbaacaaaacaaaaaadabacaaaa",
      "aaaaaaaaaaacadaacaabaaaaaaaaaaaa",
      "aacaadaaaaaaaaaaababaaaaaaaaaaaa",
      "aacbaaaabdaaaadaaaaaaaaaaaaaaaaa",
      "aaaaaaabadaaadaaaaaaaaaaaaadaaca",
      "aaaaaaaaaaaaadaaaadaadaaaaaaadca",
      "aaaaadabaaaaaaaaaaaaaaaaaadaaaaa",
      "baabaaaaaabaaaacabaaaaaaaaaaaaaa",
      "aaaaaadaaaaaaaacaabdaaaaabaaaaaa",
      "adaaaaaaaaaaadaaaaaaaaaaaadaaaca",
      "aaaaaaabdaaaaaaaaaaadadaadaaaaca"
    ] },
  cliff: { pal: {"a":"#bfb19a","b":"#8b7d6c","c":"#a3957f","d":"#6c6052"},
    rows: [
      "aaaaaaaaaaaaaaaa",
      "bbbbbbbcbbbbbbbb",
      "bcbbbbbbbbbbbbcb",
      "bbbbbbbbcbbbbbbb",
      "bbdbbbbbbbbbbbbd",
      "bbbbbbbbbcbbbbbb",
      "bbbcbbbbbbbbbbbb",
      "bbbbbbbbbbcbbbbb",
      "bbbbdbbbbbbbbbbb",
      "bbbbbbbbbbbcbbbb",
      "bbbbbcbbbbbbbbbb",
      "bbbbbbbbbbbbcbbb",
      "bbbbbbdbbbbbbbbb",
      "cbbbbbbbbbbbbcbb",
      "bbbbbbbcbbbbbbbb",
      "bcbbbbbbbbbbbbcb"
    ] },
  lip: { pal: {"a":"#4e9e3a","b":"#6fbf4e","c":"#2a5a22"},
    rows: [
      "aaaaaaaaaaaaaaaa",
      "baaabaaaabaaaaab",
      "abaaaaabaaaaabaa",
      "cacaacaaacaacaac",
      ".c.cc.cc.c.cc.c.",
      "........c......."
    ] },
  dirt: { pal: {"a":"#c18d58","b":"#a8743f","c":"#d6a874"},
    rows: [
      "aaaaaaaaaaaaaaaa",
      "aaabaaaaaaaacaaa",
      "aaaaaaacaaaaaaaa",
      "acaaaaaaaaaabaaa",
      "aaaaabaaaaaaaaaa",
      "aaaaaaaaaacaaaaa",
      "aabaaaaaaaaaaaba",
      "aaaaaaacaaaaaaaa",
      "aaaaaaaaaaabaaaa",
      "acaaaaaaaaaaaaaa",
      "aaaaaabaaaaaacaa",
      "aaaaaaaaaaaaaaaa",
      "aaacaaaaabaaaaaa",
      "aaaaaaaaaaaaaaba",
      "abaaaaacaaaaaaaa",
      "aaaaaaaaaaaaaaaa"
    ] },
  entrance: { pal: {"a":"#0d0705","b":"#160c08","c":"#4a2a12","d":"#8a5524","e":"#b7793a"},
    rows: [
      "eeeeeeeeeeeeeeeeeeeeeeee",
      "eeeeeeeeeeeeeeeeeeeeeeee",
      "dddddddddddddddddddddddd",
      "cccccccccccccccccccccccc",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcbbbbbbbbbbbbbbbbcded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded",
      "dedcaaaaaaaaaaaaaaaacded"
    ] },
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
};

// A sprite from rows of palette letters ("." is empty), as an image address; the CSS enlarges it with
// image-rendering: pixelated, so it stays sharp.
function rowsSprite({ pal, rows }) {
  const c = document.createElement("canvas"); c.width = rows[0].length; c.height = rows.length;
  const g = c.getContext("2d");
  rows.forEach((row, y) => [...row].forEach((k, x) => { if (k !== ".") { g.fillStyle = pal[k]; g.fillRect(x, y, 1, 1); } }));
  return c.toDataURL();
}
const lsvUrls = {};
const lsvUrl = name => lsvUrls[name] || (lsvUrls[name] = rowsSprite(LSV_ART[name]));

// A stage of the crop: its sprite drawn at its own height on a crop's canvas, 16 by 32, so every stage stands on the soil.
function lsvStage(name) {
  const { pal, rows, top } = LSV_ART[name], empty = ".".repeat(16);
  return rowsSprite({ pal, rows: [...Array(top).fill(empty), ...rows, ...Array(32 - top - rows.length).fill(empty)] });
}

// The size of one sprite pixel on screen, in screen pixels: as big as the screen allows, from 4 to 12.
const lsvScale = () => Math.max(4, Math.min(12, Math.floor(Math.min(innerWidth, innerHeight) / 48)));

// An image of a sprite, placed in screen pixels by its top-left corner.
function lsvImg(parent, name, left, top, S, cls) {
  const im = document.createElement("img");
  im.src = lsvUrl(name); im.alt = ""; im.className = "lsv-px" + (cls ? " " + cls : "");
  const { rows } = LSV_ART[name];
  Object.assign(im.style, { left: left + "px", top: top + "px", width: rows[0].length * S + "px", height: rows.length * S + "px" });
  parent.appendChild(im);
  return im;
}

// The farm's grass fills the screen from the tile; the scenes play on it.
function lsvFarm(tile, kind, S) {
  const r = tile.querySelector(".art").getBoundingClientRect();
  const fx = document.createElement("div");
  fx.className = "fx lsv " + kind;
  fx.style.setProperty("--x", (r.left + r.width / 2) + "px"); fx.style.setProperty("--y", (r.top + r.height / 2) + "px");
  fx.style.setProperty("--s", S + "px");
  fx.style.backgroundImage = `url(${lsvUrl("grass")})`;
  return fx;
}

// Stardew's fade to black on the way to a new place; the Legacy of Stardew Valley page fades in out of it.
function lsvBlack(fx, at) {
  const black = document.createElement("div"); black.className = "lsv-black";
  fx.appendChild(black);
  setTimeout(() => black.classList.add("on"), at);
}

// Entering: on the grass below the cliff and the door of the Mines, the Star Ball sprouts and grows the way crops
// grow, a stage at a time, and ripens with a glint; then the view glides up to the door and into its dark, which
// fills the screen, and the page fades in out of it. The view is drawn afresh every frame at that moment's pixel
// size, rather than enlarged as a picture, so the pixel art stays sharp all the way in.
function lsvEnterFx(tile) {
  // the whole scene, from the top of the cliff to the foot of the crop, 84 pixels high, fits the screen at first
  const S0 = Math.max(4, Math.min(lsvScale(), Math.floor(innerHeight / 84))), fx = lsvFarm(tile, "lsv-enter", S0);
  // the scene in sprite pixels: x from the middle of the door, y from the foot of the cliff; x null runs full width
  const scene = [];
  const put = (node, x, y, w, h) => { scene.push({ node, x, y, w, h }); fx.appendChild(node); return node; };
  const div = cls => { const d = document.createElement("div"); d.className = cls; return d; };
  const img = (name, cls) => { const im = document.createElement("img"); im.src = lsvUrl(name); im.alt = ""; im.className = "lsv-px " + cls; return im; };
  put(div("lsv-band lsv-lip"), null, -40, null, 6);
  put(div("lsv-band lsv-cliff"), null, -34, null, 34);
  put(div("lsv-path"), -12, 0, 24, 8);
  put(img("entrance", "lsv-door"), -12, -26, 24, 26);
  const soil = put(img("soilDry", "lsv-soil"), -8, 22, 16, 16);
  const plant = put(img("glint", "lsv-plant"), -8, 6, 16, 32);
  plant.style.visibility = "hidden";
  const glint = put(img("glint", "lsv-glint"), -8, 19, 7, 7);
  fx.style.setProperty("--cliff", `url(${lsvUrl("cliff")})`);
  fx.style.setProperty("--lip", `url(${lsvUrl("lip")})`);
  fx.style.setProperty("--dirt", `url(${lsvUrl("dirt")})`);

  // Places everything for a view of pixel size S centred on height camY; the tiles stay fixed to the ground.
  const view = (S, camY) => {
    const ox = innerWidth / 2, oy = innerHeight / 2 - camY * S;
    fx.style.setProperty("--s", S + "px");
    fx.style.backgroundPosition = `${ox}px ${oy}px`;
    scene.forEach(({ node, x, y, w, h }) => {
      const st = node.style;
      st.top = oy + y * S + "px"; st.height = h * S + "px";
      if (x === null) { st.left = "0"; st.width = "100%"; st.backgroundPosition = `${ox}px 0`; }
      else { st.left = ox + x * S + "px"; st.width = w * S + "px"; st.backgroundPosition = "0 0"; }
    });
  };
  const camFrom = -1, camTo = -11; // the scene's middle, then the middle of the door's dark opening
  view(S0, camFrom);
  document.body.appendChild(fx);

  const at = (t, f) => setTimeout(f, t);
  const stage = name => {
    plant.src = lsvStage(name); plant.style.visibility = "";
    plant.classList.remove("grow"); void plant.offsetWidth; plant.classList.add("grow");
  };
  at(420, () => soil.classList.add("on"));
  at(540, () => stage("seeds"));
  at(650, () => { soil.src = lsvUrl("soilWet"); });
  at(760, () => stage("sprout"));
  at(870, () => stage("tall"));
  at(980, () => stage("bud"));
  at(1090, () => { stage("logo"); glint.classList.add("on"); });

  // The glide: the view rises to the door while it zooms, slowly at first, until the door's dark is wider and
  // taller than the screen. The rise eases in and out; the zoom gathers speed (its share squared).
  const S1 = Math.max(innerWidth / 16, innerHeight / 22) * 1.25, GLIDE = 950;
  const ease = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
  let begun = null;
  const glide = now => {
    if (!fx.isConnected) return;
    if (begun === null) begun = now;
    const t = Math.min(1, (now - begun) / GLIDE), e = ease(t);
    view(S0 * (S1 / S0) ** (e * e), camFrom + (camTo - camFrom) * e);
    if (t < 1) requestAnimationFrame(glide);
  };
  at(1380, () => requestAnimationFrame(glide));
  lsvBlack(fx, 2050);
  return { arrive: "black", arriveKey: "lsv-arrive", after: 2420 };
}

// mina.exe: its tile opens the site by corrupting the start page. The farmhouse window in the tile goes dark, then
// the page tears into glitching strips from the edges of the screen in towards the tile, until nothing else is
// left; the screen goes black but for the title, which glitches once and cuts out, and the mina.exe page switches
// on like an old screen. The strips are copies of the start page itself, so the page is what breaks apart.

// The title's pixel letters, the same as on the mina.exe page (mina-exe/index.html), one unit to a pixel.
const MINA_TITLE = "M0 2h4v1h-4zM0 3h1v1h-1zM2 3h1v1h-1zM4 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM4 4h1v1h-1zM0 5h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM0 6h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM7 0h1v1h-1zM6 2h2v1h-2zM7 3h1v1h-1zM7 4h1v1h-1zM7 5h1v1h-1zM6 6h3v1h-3zM10 2h4v1h-4zM10 3h1v1h-1zM14 3h1v1h-1zM10 4h1v1h-1zM14 4h1v1h-1zM10 5h1v1h-1zM14 5h1v1h-1zM10 6h1v1h-1zM14 6h1v1h-1zM17 2h3v1h-3zM20 3h1v1h-1zM17 4h4v1h-4zM16 5h1v1h-1zM20 5h1v1h-1zM17 6h4v1h-4zM22 6h1v1h-1zM25 2h3v1h-3zM24 3h1v1h-1zM28 3h1v1h-1zM24 4h5v1h-5zM24 5h1v1h-1zM25 6h3v1h-3zM30 2h1v1h-1zM34 2h1v1h-1zM31 3h1v1h-1zM33 3h1v1h-1zM32 4h1v1h-1zM31 5h1v1h-1zM33 5h1v1h-1zM30 6h1v1h-1zM34 6h1v1h-1zM37 2h3v1h-3zM36 3h1v1h-1zM40 3h1v1h-1zM36 4h5v1h-5zM36 5h1v1h-1zM37 6h3v1h-3z";
// The farmhouse window in the tile's picture (assets/mina-exe-cover.png, drawn on 320 by 180 pixels): x, y, size.
const MINA_WINDOW = [220, 136, 4];
const GLITCH_CHARS = "█▓▒░#%&@$?!<>/\\|=+*~01ØΞ";

// Static: a few tiles of grey noise, drawn once and shown in torn strips at random offsets.
let minaNoise = null;
function minaNoiseUrls() {
  if (minaNoise) return minaNoise;
  minaNoise = [0, 1, 2].map(k => {
    const c = document.createElement("canvas"); c.width = c.height = 96;
    const g = c.getContext("2d"), r = rng(71 + k * 977), img = g.createImageData(96, 96);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = r() < 0.5 ? 20 + r() * 60 : 140 + r() * 115;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c.toDataURL();
  });
  return minaNoise;
}

// Swaps letters of a copy's text for glitch characters; the share swapped grows with the corruption.
function minaScramble(root, share) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    if (n.minaText === undefined) n.minaText = n.nodeValue;
    n.nodeValue = n.minaText.replace(/\S/g, ch => (Math.random() < share ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : ch));
  }
}

// Plays the corruption over the start page; tells the mina.exe page to switch on as it arrives.
function minaFx(tile) {
  const page = document.querySelector(".page"), pr = page.getBoundingClientRect();
  const art = tile.querySelector(".art"), ar = art.getBoundingClientRect();
  const cx = ar.left + ar.width / 2, cy = ar.top + ar.height / 2;
  const W = innerWidth, H = innerHeight;
  const fx = document.createElement("div");
  fx.className = "fx mina"; fx.setAttribute("aria-hidden", "true");

  // The window going dark: the tile's picture fills its box, cut at the sides, so the window is found through
  // the same fit.
  const img = art.querySelector("img"), ir = img.getBoundingClientRect();
  const k = Math.max(ir.width / 320, ir.height / 180);
  const light = document.createElement("div"); light.className = "mina-light";
  Object.assign(light.style, {
    left: ir.left + (ir.width - 320 * k) / 2 + MINA_WINDOW[0] * k + "px", top: ir.top + (ir.height - 180 * k) / 2 + MINA_WINDOW[1] * k + "px",
    width: MINA_WINDOW[2] * k + "px", height: MINA_WINDOW[2] * k + "px" });

  // The strips: bands down the screen, each holding its own copy of the page, lined up with the real one.
  const noise = minaNoiseUrls(), bands = [];
  for (let y = 0; y < H;) {
    const h = Math.min(H - y, 8 + Math.floor(Math.random() * 52));
    const band = document.createElement("div"); band.className = "mina-band";
    band.style.top = y + "px"; band.style.height = h + "px"; band.style.clipPath = "inset(0 100% 0 0)";
    const inner = document.createElement("div"); inner.className = "mina-in";
    const copy = page.cloneNode(true); copy.classList.add("mina-copy"); copy.inert = true;
    Object.assign(copy.style, { left: pr.left + "px", top: pr.top - y + "px", width: pr.width + "px" });
    inner.appendChild(copy); band.appendChild(inner); fx.appendChild(band);
    bands.push({ band, inner, copy, mid: y + h / 2, h });
    y += h;
  }
  fx.appendChild(light);

  // The end: black, but for the title.
  const end = document.createElement("div"); end.className = "mina-end";
  end.innerHTML = `<svg viewBox="-0.5 -0.25 42 7.75" shape-rendering="crispEdges"><defs><path id="mina-t" d="${MINA_TITLE}"/></defs>`
    + `<use href="#mina-t" class="mina-r" fill="#a3122c"/><use href="#mina-t" class="mina-c" fill="#1f8f8b"/><use href="#mina-t" fill="#e6e2dc"/></svg>`;
  fx.appendChild(end);
  document.body.appendChild(fx);

  // The corruption closes in from every edge at once: the untouched part is an oval that starts just around the
  // screen and shrinks onto the tile's middle, gone at CLOSE ms. Each step reshuffles the strips, as a broken
  // signal jumps rather than glides.
  const START = 140, CLOSE = 1750, STEP = 55;
  const t0 = performance.now();
  const step = () => {
    if (!fx.isConnected) return;
    const t = performance.now() - t0;
    if (t >= CLOSE + 120) return;
    const p = Math.min(1, Math.max(0, (t - START) / (CLOSE - START))), e = p ** 1.3;
    const ox = W / 2 + (cx - W / 2) * e, oy = H / 2 + (cy - H / 2) * e;
    const rx = (W / 2) * Math.SQRT2 * (1 - e), ry = (H / 2) * Math.SQRT2 * (1 - e);
    if (rx < ar.width / 2) light.remove();
    for (const b of bands) {
      // the hole each strip leaves in the oval, its edge ragged
      const dy = Math.abs(b.mid - oy) / Math.max(ry, 1e-6), jag = (Math.random() - 0.5) * (12 + 50 * p);
      if (dy >= 1) b.band.style.clipPath = "none";
      else {
        const half = Math.max(0, rx * Math.sqrt(1 - dy * dy) + jag), xl = ox - half, xr = ox + half;
        b.band.style.clipPath = `polygon(evenodd, 0 0, ${W}px 0, ${W}px 100%, 0 100%, 0 0, ${xl}px 0, ${xr}px 0, ${xr}px 100%, ${xl}px 100%, ${xl}px 0)`;
      }
      const roll = Math.random();
      const mode = roll < 0.05 + 0.25 * p ? "static" : roll < 0.08 + 0.38 * p ? "dark" : roll < 0.3 + 0.2 * p ? "split" : roll < 0.36 + 0.2 * p ? "invert" : "shift";
      b.band.className = "mina-band " + mode;
      const shift = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * (10 + 120 * p));
      b.inner.style.transform = mode === "dark" ? "" : `translateX(${shift.toFixed(0)}px)`;
      if (mode === "static") {
        b.band.style.backgroundImage = `url(${noise[Math.floor(Math.random() * noise.length)]})`;
        b.band.style.backgroundPosition = `${Math.floor(Math.random() * 96)}px ${Math.floor(Math.random() * 96)}px`;
      }
      if (Math.random() < 0.2 + 0.5 * p) minaScramble(b.copy, 0.1 + 0.6 * p);
    }
    setTimeout(step, STEP);
  };
  setTimeout(step, START);
  setTimeout(() => end.classList.add("on"), CLOSE + 60);
  setTimeout(() => end.classList.add("off"), CLOSE + 520);
  return { arrive: "crt", arriveKey: "mina-arrive", after: CLOSE + 680 };
}

// Each tile's effect, by its links' data-fx; a file loaded after this one can add its own (assets/fx-crop.js).
const TILE_FX = { aevum: aevumFx, "dmz-plus": dragonBallsFx, "legacy-of-stardew-valley": lsvEnterFx, "mina-exe": minaFx };

// Plays a mod's effect when its tile is clicked, then opens its site. A click on the effect, or Esc, skips
// straight to the site. With reduced motion, or a click meant for a new tab, the links are plain links.
(function () {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const preview = window.HUB_PREVIEW || null;
  let skip = null;

  function land(kind, href) {
    skip = null;
    if (preview) { preview.land(kind); return; }
    location.href = href;
  }

  function play(kind, tile, href) {
    const res = (TILE_FX[kind] || dragonBallsFx)(tile);
    // the DragonMine Z Plus page clears its own arrival cover when it finds this (dmz-plus/assets/case.js),
    // the Legacy of Stardew Valley page fades in out of black and the mina.exe page switches on (their head scripts)
    if (res.arrive && !preview) { try { sessionStorage.setItem(res.arriveKey || "dmzplus-arrive", res.arrive); } catch (e) { /* the page just loads */ } }
    const timer = setTimeout(() => land(kind, href), res.after);
    skip = () => { clearTimeout(timer); land(kind, href); };
  }

  document.addEventListener("click", e => {
    if (skip && e.target.closest(".fx")) { skip(); return; }
    const a = e.target.closest("a[data-fx]");
    if (!a || skip || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (still.matches && !preview) return;
    e.preventDefault();
    if (still.matches) { land(a.dataset.fx, a.href); return; }
    play(a.dataset.fx, a.closest(".mod"), a.href);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && skip) skip(); });
  // Coming back with the browser's back button can restore the page mid-effect; clear it.
  window.addEventListener("pageshow", e => {
    if (!e.persisted) return;
    document.querySelectorAll(".fx").forEach(n => n.remove());
    skip = null;
  });
})();

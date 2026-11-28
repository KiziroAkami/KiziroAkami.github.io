// Pixel art for the whole site, drawn in the browser: a seeded random number generator, and pixelSprite,
// which draws a sprite on a tiny grid and outlines it in the site's dark ink. Every page loads this first.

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
  const E = (cx, cy, rx, ry, col, keep) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1 && (!keep || keep(x, y))) P(x, y, col);
    }
  };
  const pick = list => list[Math.floor(r() * list.length)];
  draw({ P, R, D, E, pick });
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

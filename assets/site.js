/* Aevum site: shared script. A still, faint star field behind every page, drawn into <canvas id="sky">. */
(function () {
  const sky = document.getElementById("sky");
  if (!sky || !sky.getContext) return;
  const ctx = sky.getContext("2d");
  function drawSky() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), w = window.innerWidth, h = window.innerHeight;
    sky.width = w * dpr; sky.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    let seed = 27112026;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const n = Math.round(w * h / 7000);
    for (let k = 0; k < n; k++) {
      const x = rnd() * w, y = rnd() * h, r = .35 + rnd() * rnd() * 1.3, a = .12 + rnd() * .45, blue = rnd() < .3;
      ctx.fillStyle = blue ? "rgba(169,213,255," + a + ")" : "rgba(236,236,255," + a + ")";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  drawSky();
  let t; window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(drawSky, 150); });
})();

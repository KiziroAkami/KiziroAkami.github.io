// The capsule case, shared by every page. It draws the capsules, pops them, and turns the page into the feature
// inside, as in the anime: the capsule's button is pressed, it is thrown, lands with a plop and bursts into smoke
// that fills the screen; the feature's page loads, and the smoke clears.
// On a feature's own page it also fills the case that drops down from the bar, so you can switch features.
// Coming from kiziro.com's dragon balls, the page starts under their white light, which simply fades.
// Needs pixel.js and data.js first. Each page's <body> says where the site's root is (data-base) and, on a
// feature's page, which capsule it is (data-feature).
(function () {
  const base = document.body.dataset.base || "";
  const here = Number(document.body.dataset.feature || 0);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const STATUS = { retired: "Retired", testing: "In testing", sealed: "Sealed" };

  // ---------- one icon per feature ----------
  const ICONS = {
    // The first version: the red Z of the old mod's logo, dark red below as there, and a golden plus
    first: pixelSprite(18, 18, ({ P }) => {
      const col = { l: "#FF4A38", r: "#E8231B", d: "#C01A16", k: "#6E0E10", y: "#FFE84A", g: "#FFC21A", o: "#E8890F" };
      [
        "..................",
        ".lllllllllll......",
        ".rrrrrrrrrrr......",
        ".rrrrrrrrrrr......",
        ".kkkkkkrrrrr......",
        "......rrrrrk......",
        ".....rrrrrk..yy...",
        "....rrrrrk...gg...",
        "...ddddrk..yyggyy.",
        "..ddddkk...gggggg.",
        ".dddddddddd..gg...",
        ".dddddddddd..oo...",
        ".dddddddddd.......",
        ".kkkkkkkkkk.......",
        ".kkkkkkkkkk......."
      ].forEach((row, y) => [...row].forEach((c, x) => { if (col[c]) P(x, y + 1, col[c]); }));
    }),
    // Space: a square Earth with its little square Moon
    space: pixelSprite(18, 18, ({ R, P, pick }) => {
      for (let y = 4; y < 16; y++) for (let x = 2; x < 14; x++) P(x, y, pick(["#2F6FD0", "#2A64C0", "#3478D8"]));
      R(4, 6, 4, 3, "#3FA34D"); R(5, 9, 3, 2, "#3FA34D"); R(9, 11, 3, 3, "#3FA34D"); R(10, 6, 2, 2, "#3FA34D");
      R(2, 4, 12, 1, "#6FA0E8");
      R(14, 1, 3, 3, "#D3D6DD"); P(15, 2, "#A9AEB9");
    }),
    // Age: an hourglass
    age: pixelSprite(18, 18, ({ R, P }) => {
      R(3, 1, 12, 2, "#8A5A2B"); R(3, 15, 12, 2, "#8A5A2B");
      for (let i = 0; i < 6; i++) { R(4 + i, 3 + i, 10 - 2 * i, 1, "#CFE6FF"); R(4 + i, 14 - i, 10 - 2 * i, 1, "#CFE6FF"); }
      R(6, 5, 6, 1, "#F3C96A"); R(7, 6, 4, 1, "#F3C96A"); R(8, 7, 2, 1, "#F3C96A");
      P(8, 9, "#F3C96A"); P(9, 10, "#F3C96A"); R(6, 13, 6, 1, "#F3C96A"); R(5, 14, 8, 1, "#F3C96A"); R(7, 12, 4, 1, "#F3C96A");
    }),
    // Story: an open book
    story: pixelSprite(18, 18, ({ R, P }) => {
      R(1, 4, 16, 11, "#B02A22");
      R(2, 3, 7, 11, "#FBF8F0"); R(9, 3, 7, 11, "#FBF8F0"); R(8, 3, 2, 12, "#E2DCCB");
      for (let y = 5; y <= 11; y += 2) { R(3, y, 5, 1, "#8C8676"); R(10, y, 5, 1, "#8C8676"); }
      P(12, 11, "#FBF8F0"); P(13, 11, "#FBF8F0");
    }),
    // Instant Transmission: a figure, hand to the forehead, breaking up into vertical streaks as it goes
    teleport: pixelSprite(18, 18, ({ P, R, D, pick }) => {
      D(9, 4, 2.6, "#3E2A78"); R(6, 7, 7, 10, "#3E2A78"); R(12, 3, 2, 5, "#3E2A78"); R(11, 3, 2, 1, "#3E2A78");
      [1, 3, 5, 6, 8, 10, 11, 13, 15, 16].forEach(x => {
        const top = Math.floor(pick([0, 1, 2, 3, 5])), len = 7 + Math.floor(pick([0, 3, 5, 7, 9]));
        for (let y = top; y < Math.min(18, top + len); y++) {
          const end = y === top || y === top + len - 1;
          P(x, y, end ? "#CDB8F5" : pick(["#FFFFFF", "#FFFFFF", "#EEE6FF"]));
        }
      });
    }, false),
    // Ki sense: an eye inside a ring of aura
    ki: pixelSprite(18, 18, ({ D, R, P }) => {
      D(9, 9, 8, "#7FD8F0", (x, y) => Math.hypot(x + 0.5 - 9, y + 0.5 - 9) > 6.5);
      D(9, 9, 5.5, "#FFFFFF", (x, y) => Math.abs(y + 0.5 - 9) < 3.2);
      D(9, 9, 2.6, "#1F9E8F"); R(8, 8, 2, 2, "#0A0F24"); P(10, 7, "#FFFFFF");
    }),
    // Training: a push-up in the turtle shell, the elbow bent, on the gravity room's red floor
    training: pixelSprite(18, 18, ({ P }) => {
      const col = { D: "#43246E", p: "#7E49B0", l: "#B98BE4", k: "#2C2C40", h: "#6A6A94", e: "#20202B", s: "#F2C79A", S: "#D9A877",
        o: "#F07A2A", O: "#FF9A4A", d: "#C85A18", b: "#2F5FD0", R: "#E0392E", r: "#9E1F22" };
      [
        ".............h....",
        "..........h.hk.h..",
        "....lll...hkhkkh..",
        "..llppppp..hkkkkh.",
        ".llpDDDppp.kkhkk..",
        ".lpDpppDppDkkksss.",
        ".DDDpppDDDDkksess.",
        ".pDpDDDppDDssssss.",
        "..DDDDDDDDD.sssS..",
        ".OOOOOOOOOOOSs....",
        ".oooobbooooooss...",
        "ooood.....SSss....",
        "boo......Sss......",
        "bb.......bbb......",
        "bb........sss.....",
        "RRRRRRRRRRRRRRRRRR",
        "rrrRrrrrrRrrrrrRrr"
      ].forEach((row, y) => [...row].forEach((c, x) => { if (col[c]) P(x, y, col[c]); }));
    }),
    // Forms: Super Saiyan Blue's hair standing up in spikes
    forms: pixelSprite(18, 18, ({ R, P }) => {
      const tips = [[1.5, 5], [5, 0.5], [9, 0], [13, 0.5], [16.5, 5]];
      for (let x = 0; x < 18; x++) {
        const top = Math.min(...tips.map(([tx, ty]) => ty + Math.abs(x + 0.5 - tx) * 3.2));
        for (let y = Math.max(0, Math.ceil(top)); y < 12; y++) P(x, y, y < top + 1.2 ? "#C8F2FF" : "#2F9BE8");
      }
      R(1, 10, 2, 3, "#2F9BE8"); R(15, 10, 2, 3, "#2F9BE8");
      R(4, 11, 10, 6, "#F2C79A"); R(4, 11, 10, 1, "#2F9BE8"); P(6, 12, "#2F9BE8"); P(11, 12, "#2F9BE8");
      R(5, 14, 3, 1, "#3A2A1A"); R(10, 14, 3, 1, "#3A2A1A"); P(6, 14, "#2F9BE8"); P(11, 14, "#2F9BE8");
    }),
    // Dragon Balls: the four-star ball, square like a block
    dragonball: pixelSprite(18, 18, ({ R, P }) => {
      R(2, 2, 14, 14, "#FF9A1F");
      R(2, 2, 14, 2, "#FFB347"); R(2, 2, 2, 14, "#FFB347");
      R(2, 14, 14, 2, "#E0700F"); R(14, 2, 2, 14, "#E0700F");
      for (const [x, y] of [[6, 6], [11, 6], [6, 11], [11, 11]]) { P(x, y, "#D7261E"); P(x - 1, y, "#D7261E"); P(x + 1, y, "#D7261E"); P(x, y - 1, "#D7261E"); P(x, y + 1, "#D7261E"); }
      R(4, 4, 2, 1, "#FFFFFF"); P(4, 5, "#FFFFFF");
    }),
    // Fighting: a fist coming straight at you, four knuckles over a folded thumb, and Goku's blue wristband
    fighting: pixelSprite(18, 18, ({ R, P }) => {
      R(2, 2, 14, 10, "#F2C79A");
      for (const x of [2, 6, 9, 13]) R(x, 2, 3, 1, "#FFE6C8");
      for (const x of [5, 9, 12]) R(x, 2, 1, 6, "#8A5636");
      P(2, 2, "#F2C79A"); R(2, 7, 14, 1, "#D9A877"); for (const x of [5, 9, 12]) P(x, 7, "#8A5636");
      R(2, 8, 10, 1, "#8A5636"); R(2, 9, 9, 2, "#FFDDB8"); R(2, 11, 9, 1, "#D9A877"); R(11, 9, 1, 2, "#8A5636");
      R(12, 8, 4, 4, "#E3B285"); R(15, 3, 1, 9, "#D9A877");
      R(4, 12, 10, 4, "#2F5FD0"); R(4, 12, 10, 1, "#5B86E8"); R(4, 15, 10, 1, "#21449C"); R(13, 12, 1, 4, "#21449C");
    }),
    // Technology: a circuit board, green and specked with parts
    tech: pixelSprite(18, 18, ({ R, P, pick }) => {
      R(2, 2, 14, 14, "#2F7A2F");
      for (let y = 3; y < 15; y++) for (let x = 3; x < 15; x++) P(x, y, pick(["#2F7A2F", "#2F7A2F", "#3E9A3A", "#D7261E", "#F3C24A", "#3D5BE8", "#1F5A22"]));
    }),
    // Dragon World: the world map on folded paper, a green continent in a blue sea, its desert, snowy north-east,
    // islands and two red city dots
    dragonworld: pixelSprite(18, 18, ({ R, P }) => {
      R(1, 3, 16, 13, "#E8D5A0");
      R(1, 15, 16, 1, "#C9AE6E"); R(16, 3, 1, 13, "#C9AE6E");
      R(6, 3, 1, 13, "#D2BC82"); R(11, 3, 1, 13, "#D2BC82");
      R(2, 4, 14, 10, "#3D7FD6");
      R(6, 4, 1, 10, "#3571C0"); R(11, 4, 1, 10, "#3571C0");
      for (const [y, a, b] of [[5, 4, 9], [6, 3, 12], [7, 3, 13], [8, 4, 13], [9, 5, 12], [10, 6, 10], [11, 3, 5], [12, 3, 6]]) R(a, y, b - a + 1, 1, "#3FA34D");
      R(7, 8, 3, 2, "#E2C27A");
      R(10, 6, 3, 1, "#F4F7FA"); P(12, 7, "#F4F7FA");
      P(14, 10, "#3FA34D"); P(15, 11, "#3FA34D"); P(13, 12, "#3FA34D");
      P(4, 7, "#D7261E"); P(11, 9, "#D7261E");
    }),
    // More worlds: a ringed planet, its ring passing behind it and in front, and a small red planet beside it
    worlds: pixelSprite(18, 18, ({ D, E, R, P }) => {
      const band = (x, y) => ((x + 0.5 - 9) / 6.2) ** 2 + ((y + 0.5 - 10) / 1.1) ** 2 > 1;
      E(9, 10, 7.8, 2.4, "#B98E52", (x, y) => y < 10 && band(x, y));
      D(9, 9, 5.2, "#E39A55");
      D(9, 9, 5.2, "#C77B3A", (x, y) => y === 6 || y === 11);
      R(6, 5, 2, 1, "#F2BE84"); P(5, 6, "#F2BE84");
      E(9, 10, 7.8, 2.4, "#F4DDA8", (x, y) => y >= 10 && band(x, y));
      R(14, 1, 3, 3, "#D9583A"); P(14, 1, "#F08A6E");
    }),
    // Roles: a staff with an orb floating over it, as the story's Guardians and Angels carry
    roles: pixelSprite(18, 18, ({ D, R, P }) => {
      D(9, 4.5, 3.6, "#7FE0F5"); D(9.8, 5.3, 2, "#4FB8D8"); R(7, 2, 2, 1, "#FFFFFF"); P(7, 3, "#FFFFFF");
      R(5, 9, 8, 1, "#E3B64A"); R(4, 7, 1, 2, "#E3B64A"); R(13, 7, 1, 2, "#E3B64A"); R(6, 10, 6, 1, "#B8892E");
      R(8, 11, 2, 6, "#B8892E"); R(8, 11, 1, 6, "#E3B64A");
    }),
    // Techniques: a pane of glass shattered from one point, as when Hit stops time
    techniques: pixelSprite(18, 18, ({ P }) => {
      const cx = 9, cy = 8.5, rays = [-150, -95, -40, 5, 55, 100, 150].map(d => d * Math.PI / 180);
      const cols = ["#7FD3EE", "#3F7FC4", "#A6E6F6", "#7FD9A0", "#2E5FA8", "#C9F0F8", "#5FB0E0"];
      for (let y = 2; y < 16; y++) for (let x = 2; x < 16; x++) {
        const w = rays.findIndex(r => Math.atan2(y + 0.5 - cy, x + 0.5 - cx) < r);
        P(x, y, cols[Math.max(w, 0)]);
      }
      rays.forEach(r => {
        for (let t = 0; t < 12; t += 0.5) {
          const x = Math.floor(cx + t * Math.cos(r)), y = Math.floor(cy + t * Math.sin(r));
          if (x >= 2 && x < 16 && y >= 2 && y < 16) P(x, y, "#F2FFF6");
        }
      });
    }),
    // Magic: a four-pointed flash of conjuring, white at its heart, with two small sparks beside it
    magic: pixelSprite(18, 18, ({ R, P }) => {
      for (let d = 0; d < 8; d++) {
        const h = d < 2 ? 2 : d < 4 ? 1 : 0, col = d < 3 ? "#FFFFFF" : d < 5 ? "#F0C8FF" : "#7E3BA8";
        R(8 - h, 8 - d, 2 + 2 * h, 1, col); R(8 - h, 9 + d, 2 + 2 * h, 1, col);
        R(8 - d, 8 - h, 1, 2 + 2 * h, col); R(9 + d, 8 - h, 1, 2 + 2 * h, col);
      }
      [[3, 3, "#E6B8FF"], [14, 14, "#9FD8FF"]].forEach(([x, y, c]) => { R(x - 1, y, 3, 1, c); R(x, y - 1, 1, 3, c); P(x, y, "#FFFFFF"); });
    }),
    // Clothing: an orange gi over a blue undershirt, tied with a blue sash, a white emblem on the chest
    clothing: pixelSprite(18, 18, ({ R, P }) => {
      R(1, 3, 16, 5, "#F07A2A"); R(4, 3, 10, 13, "#F07A2A"); R(1, 3, 16, 1, "#FF9A4A");
      R(1, 7, 3, 1, "#2E4FA8"); R(14, 7, 3, 1, "#2E4FA8");
      R(6, 3, 6, 1, "#2E4FA8"); R(7, 4, 4, 1, "#2E4FA8"); R(8, 5, 2, 2, "#2E4FA8");
      for (let i = 0; i < 6; i++) P(12 - i, 3 + i, "#C85A18");
      R(12, 5, 2, 2, "#FFFFFF"); P(13, 6, "#1A1A1A");
      R(4, 11, 10, 2, "#2E4FA8"); R(4, 11, 10, 1, "#4A6FD0"); R(8, 13, 1, 3, "#2E4FA8"); R(10, 13, 1, 2, "#2E4FA8");
    }),
    // Time travel: Future Trunks's time machine from the front: a glass egg on a teal ring studded yellow, a yellow body
    // with black panels, a tank on each side and four legs
    timetravel: pixelSprite(18, 18, ({ P }) => {
      const col = { d: "#C9E4F2", h: "#F4FBFF", s: "#9FC3DA", t: "#2F8C9C", y: "#F2CF3A", o: "#D4A92A", k: "#262A33" };
      [
        ".......hdds.......",
        "......hdddds......",
        ".....hdddddds.....",
        ".....hdddddds.....",
        ".....hdddddds.....",
        ".....hdddddds.....",
        "....tyttyyttyt....",
        "...ytttttttttty...",
        "..y..yyyyyyyy..y..",
        ".yyy.ykkyykky.yyy.",
        ".ykyoykkyykkyoyky.",
        ".yky.ykkyykky.yky.",
        ".yyy.ykkyykky.yyy.",
        ".ttt..oooooo..ttt.",
        "....y..oooo..y....",
        "...y...y..y...y...",
        "...y...y..y...y...",
        "..yy..yy..yy..yy.."
      ].forEach((row, y) => [...row].forEach((c, x) => { if (col[c]) P(x, y, col[c]); }));
    }),
    // Story Beyond: a Time Scroll, as the Time Patrol keeps history in, open between its two golden rollers
    beyond: pixelSprite(18, 18, ({ R, P }) => {
      R(4, 4, 10, 10, "#F4E7C4"); R(4, 13, 10, 1, "#E2D2A6");
      R(6, 6, 6, 1, "#9C8A62"); R(6, 8, 6, 1, "#9C8A62"); R(6, 10, 3, 1, "#9C8A62");
      R(10, 10, 2, 2, "#C8352B"); P(10, 10, "#E8645A");
      [1, 14].forEach(x => {
        R(x, 3, 3, 12, "#D9AE4E"); R(x, 3, 1, 12, "#F0CF7A"); R(x + 2, 3, 1, 12, "#A97F33");
        P(x + 1, 2, "#8A5A2B"); P(x + 1, 15, "#8A5A2B");
      });
    }),
    // Universes: the twelve universes, bubbles in a ring, two of each colour
    universes: pixelSprite(18, 18, ({ D, R, P }) => {
      D(9, 9, 8.8, "#0A0F24");
      const pairs = [["#7FE0F5", "#E6FBFF"], ["#C86DE8", "#F2D6FF"], ["#4FD08A", "#D8FFE8"], ["#3D5BE8", "#C9D4FF"], ["#F0607A", "#FFD9E0"], ["#F0D35A", "#FFF6C9"]];
      for (let i = 0; i < 12; i++) {
        const a = (-105 + 30 * i) * Math.PI / 180;
        const x = Math.round(8 + 6.4 * Math.cos(a)), y = Math.round(8 + 6.4 * Math.sin(a));
        const [col, hi] = pairs[Math.floor(i / 2)];
        R(x, y, 2, 2, col); P(x, y, hi);
      }
    })
  };

  // a little cloud of pixel smoke
  const POOF = pixelSprite(30, 20, ({ D }) => {
    [[8, 12, 6], [15, 9, 7.5], [22, 12, 6], [12, 14, 5], [19, 14, 5]].forEach(([x, y, r]) => D(x, y, r, "#FFFFFF"));
    [[8, 14, 4], [22, 14, 4], [15, 15, 5]].forEach(([x, y, r]) => D(x, y, r, "#DDE4F2", (px, py) => py >= 14));
  });

  // a gold padlock, hung on a capsule whose feature has no page yet
  const LOCK = pixelSprite(11, 15, ({ R }) => {
    R(3, 1, 5, 1, "#C9CFDA"); R(2, 2, 1, 5, "#EEF1F6"); R(8, 2, 1, 5, "#C9CFDA");
    R(1, 6, 9, 8, "#F3C24A"); R(1, 6, 9, 1, "#FFE08A"); R(1, 13, 9, 1, "#C98F1E");
    R(4, 8, 3, 2, "#0A0F24"); R(5, 10, 1, 2, "#0A0F24");
  });

  // ---------- a capsule ----------
  function capsule(f, small) {
    const b = document.createElement("button");
    const status = f.no === here ? "You are here" : STATUS[f.status];
    b.type = "button"; b.className = "capsule " + f.status + (f.locked ? " locked" : "") + (small ? " small" : "");
    b.style.setProperty("--c", f.color);
    b.setAttribute("aria-label", "Capsule " + f.no + ": " + f.name + ", " + status + (f.locked ? ", locked" : ""));
    if (f.no === here) b.setAttribute("aria-current", "page");
    b.innerHTML = '<span aria-hidden="true"></span><span class="label"><span class="txt"><span class="num"></span><span class="name"></span><span class="st"></span></span><img alt=""></span>' +
      '<span aria-hidden="true"></span><span class="neck" aria-hidden="true"></span><span class="knob" aria-hidden="true"></span>';
    b.querySelector(".label img").src = ICONS[f.icon];
    b.querySelector(".num").textContent = String(f.no).padStart(3, "0");
    b.querySelector(".name").textContent = f.name;
    b.querySelector(".st").textContent = status.toUpperCase();
    if (f.locked) { const l = new Image(); l.className = "lock"; l.alt = ""; l.src = LOCK; b.appendChild(l); }
    b.addEventListener("click", () => go(f, b));
    return b;
  }
  function slot(b) { const s = document.createElement("div"); s.className = "slot"; s.appendChild(b); return s; }

  function puff(b) {
    if (still.matches) return;
    b.classList.remove("popping"); void b.offsetWidth; b.classList.add("popping");
    const p = new Image(); p.className = "poof"; p.alt = ""; p.src = POOF;
    b.appendChild(p); p.addEventListener("animationend", () => p.remove());
  }

  function smoke(x, y, clearing, bare) {
    const s = document.createElement("div");
    s.className = "smoke" + (clearing ? " clearing" : "");
    s.style.setProperty("--x", x + "px"); s.style.setProperty("--y", y + "px");
    for (let i = 0; i < (bare ? 0 : 12); i++) {
      const a = (i / 12) * Math.PI * 2, d = 30 + (i % 3) * 18;
      const p = new Image(); p.className = "smoke-puff"; p.alt = ""; p.src = POOF;
      p.style.left = x + "px"; p.style.top = y + "px";
      p.style.setProperty("--dx", (Math.cos(a) * d).toFixed(1) + "vmax");
      p.style.setProperty("--dy", (Math.sin(a) * d).toFixed(1) + "vmax");
      s.appendChild(p);
    }
    document.body.appendChild(s);
    return s;
  }

  // Open a capsule: a feature with a page turns this page into it; a sealed one, or the one you are on, only pops.
  function go(f, b) {
    if (!f.page || f.no === here) { puff(b); return; }
    const url = base + f.page;
    if (still.matches) { location.href = url; return; }
    throwCapsule(b, (x, y) => {
      smoke(x, y, false);
      try { sessionStorage.setItem("dmzplus-arrive", "1"); } catch (e) { /* no storage: the page just loads */ }
      setTimeout(() => { location.href = url; }, 600);
    });
  }

  // Throwing a capsule, as in the anime: its button is pressed, it flies in an arc into the middle of the screen,
  // tumbling once and getting smaller as it goes away from you, lands with a plop, and bursts.
  function throwCapsule(b, burst) {
    const r = b.getBoundingClientRect();
    const fly = b.cloneNode(true);
    fly.classList.remove("popping"); fly.classList.add("thrown");
    fly.removeAttribute("aria-current"); fly.setAttribute("aria-hidden", "true"); fly.tabIndex = -1;
    Object.assign(fly.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(fly);
    b.classList.add("gone");
    const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    const x1 = innerWidth / 2, y1 = innerHeight * 0.6, end = 0.4, lift = Math.min(260, innerHeight * 0.3);
    // its shadow on the ground grows as it comes down
    const shadow = document.createElement("div");
    shadow.className = "landing";
    shadow.style.left = x1 + "px"; shadow.style.top = (y1 + r.height * end / 2 + 4) + "px";
    document.body.appendChild(shadow);
    const path = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const x = (x1 - x0) * t, y = (y1 - y0) * t - lift * 4 * t * (1 - t);
      path.push({ offset: t, transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(-360 * t).toFixed(1)}deg) scale(${(1 - (1 - end) * t).toFixed(3)})` });
    }
    const landed = path[path.length - 1].transform;
    fly.querySelector(".knob").animate([{ transform: "none" }, { transform: "translateX(-6px)" }, { transform: "none" }], { duration: 160 });
    shadow.animate([{ opacity: 0, transform: "translate(-50%, -50%) scale(0.3)" }, { opacity: 0.4, transform: "translate(-50%, -50%) scale(1)" }],
      { duration: 560, delay: 140, easing: "ease-in", fill: "forwards" });
    fly.animate(path, { duration: 560, delay: 140, fill: "forwards" }).onfinish = () => {
      fly.animate([{ transform: landed }, { transform: landed + " scale(1.22, 0.7)" }, { transform: landed }], { duration: 130, fill: "forwards" }).onfinish = () => {
        fly.remove(); shadow.remove();
        const p = new Image(); p.className = "poof landed"; p.alt = ""; p.src = POOF;
        p.style.left = x1 + "px"; p.style.top = y1 + "px";
        document.body.appendChild(p); p.addEventListener("animationend", () => p.remove());
        burst(x1, y1);
      };
    };
  }

  // Arriving through a capsule: the smoke clears to show the page. From the hub's dragon balls ("light"), their light fades.
  let arriving = null;
  try { arriving = sessionStorage.getItem("dmzplus-arrive"); sessionStorage.removeItem("dmzplus-arrive"); } catch (e) { /* no storage */ }
  if (arriving && !still.matches) {
    const s = smoke(innerWidth / 2, innerHeight / 2, true, arriving === "light");
    setTimeout(() => s.remove(), 900);
  }
  document.documentElement.classList.remove("arriving");
  // Coming back with the browser's back button can restore the page mid-smoke; clear it.
  window.addEventListener("pageshow", e => {
    if (!e.persisted) return;
    document.querySelectorAll(".smoke, .capsule.thrown, .landing, .poof.landed").forEach(n => n.remove());
    document.querySelectorAll(".capsule.popping").forEach(n => n.classList.remove("popping"));
    document.querySelectorAll(".capsule.gone").forEach(n => n.classList.remove("gone"));
  });

  // ---------- the hatch for modders, beside the case's name ----------
  function hatch() {
    const a = document.createElement("a");
    a.className = "hatch"; a.href = base + "docs/";
    a.setAttribute("aria-label", "For modders: how other mods and data packs work with DragonMine Z Plus");
    a.innerHTML = '<span class="recess" aria-hidden="true">OPEN \u2192</span><span class="plate" aria-hidden="true">' +
      '<span class="screw"></span><span class="screw"></span><span class="screw"></span><span class="screw"></span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12.8 11.2 5 19"/><path d="M19.2 4.8A4.5 4.5 0 1 0 19.2 11.2"/></svg>FOR MODDERS</span>';
    return a;
  }
  const homeTitle = document.getElementById("boxTitle");
  if (homeTitle) homeTitle.after(hatch());

  // ---------- the case in the bar, on a feature's own page ----------
  const btn = document.getElementById("caseBtn"), panel = document.getElementById("casePanel");
  if (btn && panel) {
    panel.innerHTML = '<div class="box small"><div class="box-top"><h2>ROADMAP CAPSULE CASE</h2><a class="all"></a></div><div class="slots"></div></div>';
    const all = panel.querySelector(".all"); all.href = base || "./"; all.textContent = "All features";
    panel.querySelector(".box-top h2").after(hatch());
    const slots = panel.querySelector(".slots");
    FEATURES.forEach(f => slots.appendChild(slot(capsule(f, true))));
    // The capsules may reach only to the screen's bottom edge, less the panel's own padding and shadow below them.
    const fit = () => { if (!panel.hidden) slots.style.maxHeight = Math.max(160, innerHeight - slots.getBoundingClientRect().top - 34) + "px"; };
    addEventListener("resize", fit);
    const toggle = open => { panel.hidden = !open; btn.setAttribute("aria-expanded", String(open)); fit(); };
    btn.addEventListener("click", e => { e.stopPropagation(); toggle(panel.hidden); });
    document.addEventListener("click", e => { if (!panel.hidden && !panel.contains(e.target)) toggle(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { toggle(false); btn.focus(); } });
  }

  window.CASE = { ICONS, STATUS, capsule, slot, go };
})();

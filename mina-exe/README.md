# mina.exe website

## TL;DR

The public page for mina.exe, a Stardew Valley mod: a mystery to investigate. It is one page, plain HTML, CSS and JavaScript with no build step, served by GitHub Pages like the site's other pages. A pixel-art valley at night under a glitching title, then a console window that types out what the mod needs and how to install it. The mod is a mystery, so the page says nothing about what happens in it: what it is in a line, what it needs, how to install it.

## The page

| Part | What it is |
|---|---|
| The valley | A pixel-art valley at night: dithered sky, stars, a crescent moon, two wooded hills, a farmhouse with one lit window and a fence. The script draws it into a canvas, a whole number of screen pixels to each of its pixels, so it stays crisp and fills any screen. Some stars twinkle, and the window's light now and then goes out for a moment. |
| The title | "mina.exe" in its own pixel letters, an SVG with a red and a teal copy behind the pale one; every 7 s a slice of it jumps sideways and the red copy slips. Under it the mod's line and a chip with the version. |
| Run mina.exe | The button at the foot of the valley, down to the console. |
| The console | A window titled mina.exe with three commands and their answers: what it needs, how to install it, and the note to keep comments and bug reports free of spoilers. When it scrolls into view, each command is typed out and the lines after it appear one by one. Then the "Download on Nexus Mods" button. |
| The sign | "『Kiziro』 / mina.exe" and the download, fixed at the top left: the way back to kiziro.com, as on the site's other pages. |
| Arriving | Opened from its tile on kiziro.com's start page, the start page tears apart into glitching strips from the edges in, goes black but for the glitching title, and this page switches on like an old screen: a bright line across the middle opens up and down into the page, which flickers. |

With reduced motion, nothing moves: the stars and window stay still, the title does not glitch and the console shows at once. Without the script, the valley is a plain gradient and the console shows whole.

## How to update

- **Nothing on the page gives the mystery away:** no list of what is in a version, no teasers, no roadmap. A changelog-style line says "fixes" or "new things to find", never what.
- **A new version:** the chip under the title and the console's "version" line.
- **What it needs and how to install it:** the console's lines in `index.html`, each a `<span class="ln">`; a command is a line whose text sits in `<span class="cmd">`, which is what gets typed.
- **The valley** is `drawValley` in the script: its colours are the constants above it, and the stars, trees and fence come from a seeded random source, so it looks the same on every visit at the same size.
- **The tile's effect on the start page** is `minaFx` in the root's `assets/fx.js`, with its styles in `assets/fx.css`; the tile's links carry `data-fx="mina-exe"`. It copies the title's pixel letters (`MINA_TITLE`) and the window's place in the cover (`MINA_WINDOW`), so a change to either here is copied there. This page's side is the script at the top of `index.html` and `html.booting` in its styles.
- **The cover and the favicons** are drawn by `tools/draw.py` (pure Python, no image library): run `python3 -I tools/draw.py` from this folder to write the start page's tile (`../assets/mina-exe-cover.png`, 960×540), `favicon.png` and `apple-touch-icon.png`; `python3 -I tools/draw.py <out.png> 6` writes the 1920×1080 cover of the Nexus page. The valley there and on the page are the same drawing, so a change to one is copied to the other.

## Files

- `index.html`: the page, its styles and the script that draws the valley and types the console.
- `favicon.png` (64 px) and `apple-touch-icon.png` (180 px): the crescent moon.
- `tools/draw.py`: the cover and the favicons.
- The font, Silkscreen, comes from the site's root (`/assets/fonts/`); the console uses the computer's own monospace font.

## Trying it locally

From the repo's root: `python3 -m http.server 8000`, then open <http://localhost:8000/mina-exe/>. The page links the legal pages and its font from the site's root, so serve the whole repo, not just this folder.

## Where it is served

Live at <https://kiziro.com/mina-exe/>, by GitHub Pages from the `mina-exe/` folder of the kiziro.com repo (`KiziroAkami/KiziroAkami.github.io`), branch `dev`. Every push to `dev` deploys. The page loads nothing from other servers. Opened from the start page's tile, it reads and deletes one note in session storage, `mina-arrive`, which the privacy page lists.

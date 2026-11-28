# DragonMineZ Plus website

## TL;DR

The public site for the Minecraft mod DragonMineZ Plus, an addon for DragonMineZ. It is plain HTML, CSS and JavaScript with no build step, made to be served by GitHub Pages, where pushing is the whole deploy, like the Aevum site. The home page is a Capsule Corp capsule case with one capsule per feature. Each feature that has opened gets its own page; the first is space. Everything is written for players: no internal notes, no unreleased changes beyond the roadmap.

## Pages

| Address | File | What it is |
|---|---|---|
| `/` | `index.html` | The capsule case: one numbered Hoi-Poi capsule per feature. Clicking one pops it open and shows what is inside on the case's green screen; a feature with a page links to it. |
| `/space/` | `space/index.html` | Feature 1, space. The page opens on the ground and you scroll **up** to fly up: Kame House, the clouds, Korin's Tower, Kami's Lookout, then space at y 1,500. Each update sits at its height, with its dragon ball. |

A new feature's page goes in its own folder (`/instant-transmission/`, `/age/`, …), copies the top bar from an existing page, and gets a link in every other page's bar. Its capsule in `assets/data.js` gets `link: true` and the address.

## How to update

- **The space roadmap** is `SPACE_UPDATES` in `assets/data.js`. Keep it in step with the wiki's `wiki/state/roadmap.md` (in `dmz-plus-2-wiki`). `zone` is where on the climb a card sits: `climb` (below the Lookout), `dusk` (the sky turning black) or `space`.
- **The capsules** are `FEATURES` in `assets/data.js`: number, name, label colour, icon, status (`testing` or `sealed`) and the line the green screen shows. The icons are drawn in `index.html` (`ICONS`).
- **Pixel art** is drawn in the browser, not stored as images: `assets/pixel.js` holds the shared helper (`pixelSprite`), and each page draws its own sprites with it (the space page's waypoints, ships and dragon balls; the home page's capsule icons and clouds).
- **The logo** is `assets/logo.webp`, cut out of the old mod's `logo.jpg`. The favicons are a pixel dragon ball.

## Shared files

- `assets/pixel.js`: the seeded random numbers and `pixelSprite`, loaded first by every page.
- `assets/data.js`: the features and the space roadmap, loaded second.
- `assets/fonts/`: Fredoka, Rubik and Silkscreen, served from this site so that no visitor's browser contacts Google. Every page links `assets/fonts/fonts.css`; never link Google Fonts directly. To change the fonts, re-run `python3 -I tools/get_fonts.py fonts.css "<the css2 query>"` with the full query (it is written at the top of `fonts.css`). The fonts' licences (OFL) are kept beside them.
- `.nojekyll` makes GitHub Pages serve the files as they are.

## Trying it locally

From this folder: `python3 -m http.server 8000`, then open <http://localhost:8000>. Links between pages are relative, so the site also works under a GitHub Pages project address.

## Going live

Not live yet. The repository is private. To publish it with GitHub Pages: make the repository public (or use a paid plan), then in its Settings → Pages choose "Deploy from a branch", branch `main`, folder `/`. A domain can be added later with a `CNAME` file, as the Aevum site does.

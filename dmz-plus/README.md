# DragonMine Z Plus website

## TL;DR

The public site for the Minecraft mod DragonMine Z Plus, an addon for DragonMine Z. It is plain HTML, CSS and JavaScript with no build step, made to be served by GitHub Pages, where pushing is the whole deploy, like the Aevum site. The home page is a Capsule Corp capsule case with one capsule per feature. Each feature that has opened gets its own page; the first is space. Everything is written for players: no internal notes, no unreleased changes beyond the roadmap.

## Pages

| Address | File | What it is |
|---|---|---|
| `/` | `index.html` | The capsule case: one numbered Hoi-Poi capsule per feature. Hovering a capsule shows what is inside on the case's green screen; clicking one turns the page into that feature, as in the anime: its button is pressed, it is thrown into the middle of the screen, lands with a plop and bursts into smoke, which fills the screen and clears on the feature's page. A sealed capsule only pops. |
| `/space/` | `space/index.html` | Feature 1, space. The page opens on the ground and you scroll **up** to fly up: Kame House, the clouds, Korin's Tower, Kami's Lookout, then space at y 1,500. Each update sits at its height, with a picture of what it brings. |
| `/ki-sense/` | `ki-sense/index.html` | Feature 2, ki sense (3.0.0 to 3.4.0), in first person at Mount Paozu: each scroll, swipe or arrow key plays the next update in the same place. Searching greys the world and glows appear, friends take their colours, a red pulse turns you toward danger, the old scouter reads a fighter and bursts, then night falls and a friend glows on Namek. The dots on the right jump straight to an update. |
| `/changelog/` | `changelog/index.html` | The mod's changelog, newest first: one white casing per version with its date, its status (built or in testing) and its Added and Changed lines, word for word from the mod's `CHANGELOG.md`. Version tags at the top jump to each. The home page's bar links to it. |
| `/instant-transmission/` | `instant-transmission/index.html` | Feature 3, Instant Transmission (4.0.0 to 4.4.0), in first person: a Minecraft view filling the window, one card hovering in front, drawn over the hand. Each scroll, swipe or arrow key is one Instant Transmission to the next card: Kame House, Korin's Tower with Korin, Kami's Lookout with Dende, the star tunnel, Yardrat with a Yardrat. The dots on the right jump straight to a card. |
| `/docs/` | `docs/index.html` | For modders: how other mods and data packs work with the mod, as Capsule Corp blueprints on blue grid paper. One sheet per part (IDs, data packs, the API), each with a line drawing, its words and a title block saying which version it arrived in. One sheet is on the page at a time (the user, 2026-12-08): the drawing index beside it lists every sheet with its version and every name on it, and picking one there, or a button under the sheet, rolls the shown sheet up and unrolls the picked one like a blueprint, gold pins going into its corners and its line drawing tracing itself in. An address such as `docs/#api` or `docs/#destroy` opens that sheet or name, and Back returns to the sheet before. On phones the index opens from an Index button. With reduced motion a sheet just appears; without the script every sheet shows, one under the other. Reached through the hatch on the capsule case and a "For modders" link in every page's footer, not the bar (the user, 2026-12-07). |

A new feature's page goes in its own folder (`/instant-transmission/`, `/age/`, …) and copies the top bar from the space page, with its "Capsules" button and the empty `casePanel` under it: the case drops down from there on every feature's page, so people switch features through it. Its `<body>` gets `data-base="../"` and `data-feature="<its number>"`, and its capsule in `assets/data.js` gets `page: "<folder>/"`. The bar has no per-feature links; the capsules are the way in.

On the first-person pages, scrolling never waits for an animation: a new scroll, swipe or key press cancels the one playing and moves on at once (the user, 2026-11-29).

## How to update

- **The space roadmap** is `SPACE_UPDATES` in `assets/data.js`. Keep it in step with the wiki's `wiki/state/roadmap.md` (in `dmz-plus-2-wiki`). `status` is `built`, `testing`, `next`, `planned` or `later` (their labels are `STATUS` in `space/index.html`, their chip colours its `.chip.<status>` styles). `zone` is where on the climb a card sits: `climb` (below the Lookout), `dusk` (the sky turning black) or `space`. An update stays on the roadmap once it is there, built ones too: never drop one to make room, and there is no cap on how many (the user, 2026-11-30). Each card shows a picture of what its update brings: `icon` names it, and the pictures are drawn in `UPDATE_ICONS` in `space/index.html`, so a new update needs its own picture there (a card without one shows none, and the page still loads). The "Space isn't finished" line at the top of the space page lists the space still to place before 3.0.0 (the roadmap's "Parked, no slot yet"); keep it in step, and drop it once space is complete.
- **The ki sense page** is `KI_UPDATES` in `assets/data.js`: one card per version, 3.0.0 to 3.4.0, each played out in the page's scene in that order, with a `status` as in `SPACE_UPDATES`, shown as the same chip on its card (`STATUS` and `.chip` in `ki-sense/index.html`). Keep it in step with 3.0.0 to 3.4.0 in the wiki's roadmap.
- **The Instant Transmission page** is `IT_UPDATE` in `assets/data.js`: its versions, theme and five cards, each with its version (`where` names the place each one hovers in). Keep it in step with 4.0.0 to 4.4.0 in the wiki's roadmap.
- **The capsules** are `FEATURES` in `assets/data.js`: number, name, label colour, icon, status (`testing` or `sealed`), the line the green screen shows, and `page` once the feature has one. `locked: true` hangs a gold padlock on a capsule whose feature has no page yet; drop it when the page comes. The icons are drawn in `assets/case.js` (`ICONS`). A locked capsule may tease a feature with no version yet (Story system, Training, Dragon Balls, Technology, More worlds, Roles, Techniques, Universes); keep its line a teaser, since its design can still change. Universes is always the last capsule (the user, 2026-12-02): a new capsule goes in before it, and Universes takes the next number. The case holds two capsules a row, and an odd last one sits in the middle of its row; at 1280 × 800 the whole case, green screen included, still fits on the first screen. Since nine capsules (2026-12-02) the home page uses the small capsule, as the bar's case does, to keep that so; since eleven (2026-12-03) the capsules scroll inside the case on a wide screen once they outgrow it (`#slots` in `index.html`).
- **The page for modders** is `docs/index.html`, written by hand. A sheet is added or filled when the version that brings it is built, never before: only what modders can use today is on it, and the API sheet stays a blank, dashed sheet with a stamp until 2.7.0. A name on a sheet never changes once it is there. A sheet is a `.slot` around its `section.sheet`, its `data-label` the roll's words (`SHEET 2 OF 3 · DATA PACKS`); a new one also gets a row in the drawing index (`#index`) with its number, title and version, and every "OF 3" on the page changes with the count. Each name on a sheet gets an `id` and a line under its sheet's row in the index.
- **The changelog page** is `assets/changelog.js`, made by `python3 -I tools/changelog.py ~/Projects/dmz-plus-2/CHANGELOG.md` (run from this folder); never edit it by hand. Run it whenever the mod's `CHANGELOG.md` gets a new version or a corrected entry, and again after a version's tag is pushed: a tagged version shows as built, one not yet tagged as in testing. Its `## Unreleased` part never shows.
- **Pixel art** is drawn in the browser, not stored as images: `assets/pixel.js` holds the shared helper (`pixelSprite`), and each page draws its own sprites with it (the space page's waypoints, ships and update pictures; the home page's clouds); the capsule icons are in `assets/case.js`.
- **The logo** is `assets/logo.webp`, cut out of the old mod's `logo.jpg`. The favicons are a pixel dragon ball.

## At a release

Once the mod's tag is pushed (the code repo's rules file, "A release"):

1. `git fetch` and pull: other sessions push here too.
2. Mark the version released: its `status` in `SPACE_UPDATES` or `KI_UPDATES`, a capsule's `status` in `FEATURES` if the release changes it, and the "NOW" and "NEXT" screens, which `space/index.html` writes out by hand. A released version is `built`, never "out" (the user, 2026-11-29: 2.0.0 was the first): its label is in `STATUS` and its look is `.chip.built` in `space/index.html`; a capsule that is done needs the same in `assets/case.js` and `index.html`'s status line.
3. Rebuild the changelog page: `python3 -I tools/changelog.py ~/Projects/dmz-plus-2/CHANGELOG.md`, so the version shows as built. Do the same when a released version's entry there is corrected.
4. Commit and push `dev`.

## Shared files

- `assets/pixel.js`: the seeded random numbers and `pixelSprite`, loaded first by every page.
- `assets/data.js`: the features and the space roadmap, loaded second.
- `assets/changelog.js`: the changelog page's versions, made by `tools/changelog.py`.
- `assets/case.js` and `assets/case.css`: the capsule case on every page, with the hatch for modders beside its name (a plate with four screws that swings up on hover and leads to `docs/`; hidden on phones, where the footer link stays). The capsules, the puff when one pops, the throw, the smoke that carries you from one page to the next (a flag in `sessionStorage` tells the next page to clear it; when the flag says `light`, set by the dragon balls on kiziro.com, the page clears a plain white cover with no puffs; a short script in each page's `<head>` covers the page until then, for at most 1.5 s), and the case that drops down from the bar on a feature's page. With reduced motion there is no smoke; the page just loads.
- `assets/fonts/`: Fredoka, Rubik and Silkscreen, served from this site so that no visitor's browser contacts Google. Every page links `assets/fonts/fonts.css`; never link Google Fonts directly. To change the fonts, re-run `python3 -I tools/get_fonts.py fonts.css "<the css2 query>"` with the full query (it is written at the top of `fonts.css`). The fonts' licences (OFL) are kept beside them. The ki sense page's scouter lettering is `dbs-scouter.woff`, Hackesta's DBS Scouter (SIL OFL 1.1, `OFL-dbs-scouter.txt`), declared in that page itself, since `fonts.css` is generated.
- `.nojekyll` makes GitHub Pages serve the files as they are.

## Trying it locally

From this folder: `python3 -m http.server 8000`, then open <http://localhost:8000>. Links between pages are relative, so the site also works under a GitHub Pages project address.

## Where it is served

Live at <https://kiziro.com/dmz-plus/>, by GitHub Pages from the `dmz-plus/` folder of the kiziro.com repo (`KiziroAkami/KiziroAkami.github.io`), branch `dev`. Every push to `dev` deploys. The page for modders moved from `/modders/` to `/docs/` on 2026-12-08; `404.html` forwards the old address. Until 2026-11-28 the site had its own repo, `dmz-plus-site` (now private); its old address forwards here.

# Legacy of Stardew Valley website

## TL;DR

The public page for Legacy of Stardew Valley, a Stardew Valley mod that adds Dragon Ball fighting. It is one page, plain HTML, CSS and JavaScript with no build step, served by GitHub Pages like the Aevum and DragonMine Z Plus sites. You start on the farm and go down the Mines: one floor per version of the mod, with a lift to jump between them. Floors stay dark until their version's work starts. Everything is written for players: no internal notes, nothing beyond the roadmap.

## The page

| Part | What it is |
|---|---|
| The surface | The valley seen from above, Stardew style: grass and bushes, the title board with the logo, the cliff with the Mines' door, the farmer, and "Enter the Mines". |
| A lit floor | The Mines' wall and floor, a picture of what the version brings (its scene) and a card listing it, with a chip for its status. Floor 1, the first version: on a loop, the farmer turns Super Saiyan, fires a ki blast at a slime that spends energy in the bar, and turns back. Floor 2, the ki year: on a loop, the farmer takes off in the mod's flying pose, flies across the floor over a rock, lands, and flies back. |
| A dark floor | The same floor unlit, with the version's name and a one-line teaser. The first dark floor also says the rest light up as they come. |
| The lift | A button per floor down the left side (a bar along the bottom on phones). The floor on screen is lit blue, lit floors are cream, dark ones brown. |
| The bars | Stardew's health and energy bars and the ability slot, fixed in the corner of the screen on every floor. The slot holds the ki blast, or the ability of the lit floor on screen if it names one: flying on floor 2. |
| The sign | "『Kiziro』 / Legacy of Stardew Valley" on a wooden sign, fixed at the top left on every floor: the way back to kiziro.com, as on the site's other pages. |
| Arriving | Opened from its tile on kiziro.com's start page, the Star Ball sprouts below the Mines' door there and the view glides into the door's dark; this page fades in out of it. |

## How to update

- **The roadmap** is `FLOORS` in `assets/data.js`, one entry per version in order. Keep it in step with the mod's roadmap (`wiki/state/roadmap.md` in the mod's design wiki). The page, the lift and the dark floors' line are built from it, so a roadmap change is one edit there.
- **Lighting a floor:** when work on a version starts, set its `status` from `dark` to `design`, give it a `list` of what it brings, and drop its teaser `text`. Later statuses are `building`, `testing` and `built`; their labels and chip colours are `STATUS` in `index.html`. A floor stays on the page once it is there.
- **A floor's picture** is its `scene`, which names an entry in `SCENES` in `index.html`: the sprites standing on that floor, each with where it stands. A lit floor without a scene shows its card alone.
- **The ability slot** follows the floor in the middle of the screen: a lit floor's `slot` in `FLOORS` names the slot sprite it shows (`slotFlying` on floor 2), and every other place shows `slotKiBlast`.
- **Sprites and tiles** are text in `assets/sprites.js`: rows of letters, one per pixel, and a palette. They are drawn in the browser at four times their size, the scale Stardew draws at; the logo is drawn at eight. The farmer, its Super Saiyan form and the frames of turning Super Saiyan are Stardew Valley's own farmer, built from the game's farmer sheets; so are the head, shirt and standing frame of floor 2's farmer (`farmerSide`, `farmerFly`), whose flying body is the mod's own flying pose in that farmer's colours, put together as the mod puts it together in the game. Every other sprite, the dust included, is drawn new, and the flying icon in `slotFlying` is the mod's own. To swap a sprite for new art, replace its rows and palette and keep its size.
- **The ki blast** on floor 1 is five CSS animations on one 2.8 s run (`kiFire`, `kiHit`, `kiHurt`, `kiCost`, `kiSpent` in `index.html`): the blast, the violet splash where it lands (the `kiHit` sprite), the slime's red flash (`slimeHit`, a red copy of the slime laid over it), the "-E" that rises from the farmer, and the energy bar's spent pixels (the letter marked `ki-spent` in the energy bar's sprite). They play once in each lap of floor 1's loop (below); with reduced motion they stand still mid-blast.
- **Floor 1's loop** runs while its picture is on screen, in three phases the script puts on `<body>` in turn, each a class for as long as its animations last: `tf-up`, turning Super Saiyan (3.92 s: `farmer`, `farmerCrouch`, `farmerYell`, `farmerGoldA` and `farmerGoldB` with `dustA` and `dustB`, `farmerSsj`); `tf-shoot`, one blast (the 2.8 s run above, with `farmerFiring`); and `tf-down`, turning back (1.4 s: `farmerSsj`, `farmerCalm`, `farmerFade`, `farmerBrown`, `farmerRest`). The phases and their lengths are `PHASES` in the script; each phase's animations are in the CSS under `prefers-reduced-motion: no-preference`, so change a length in both. Every frame lasts 0.28 s, the GBA games' pace, or a multiple of it; the two gold frames swap eight times so the hair swings from side to side (`tfSwapA`, `tfSwapB`). Scrolling away stops the loop and it starts over on the way back. With reduced motion it never starts, and floor 1 stands still mid-blast.
- **Floor 2's loop** runs while its picture is on screen, as the class `flying` on `<body>`, which the script adds once half the picture shows and takes off once it is gone. One lap is 7.1 s, both halves alike: standing, the rise into the hover, the flight, the landing and standing again, the second half facing left. The rise (0.4 s, 6 pixels) and the landing (0.55 s) are the mod's, a pixel at a time as the game rounds the height (`flyLift`); the flight (`flyPath`) moves every part of the farmer by `margin-left`, in % of the picture like the scene's lefts; the standing and flying farmers swap by opacity (`flyStandR`, `flyUpR`, `flyStandL`, `flyUpL`). The keyframes' percentages come from those times, so a change of time means working them out again. With reduced motion it never starts, and floor 2 stands still with the farmer hovering over the rock.
- **The tile's effect on the start page** is `lsvEnterFx` in the root's `assets/fx.js`, with its styles in `assets/fx.css`; the tile's links carry `data-fx="legacy-of-stardew-valley"`. It draws the surface's cliff, door and tiles and the logo's Star Ball, copied into `LSV_ART` there, so a change to those sprites here is copied there too; the soil and the crop's earlier stages are drawn there for it. This page's side is the script at the top of `index.html` and `html.arriving` in its styles.
- **A second effect, the crop,** is kept in the root's `assets/fx-crop.js` and `assets/fx-crop.css`, which no page loads: the Star Ball grows as on entering, then jumps out of the soil like a harvested crop, with no door or zoom. It uses `fx.js`'s art. To use it, load both on the start page after `fx.js` and `fx.css`, and set the tile's `data-fx` to `lsv-crop`.
- **The favicons** (`favicon.png`, 64 px, and `apple-touch-icon.png`, 180 px) are the logo's Star Ball; redraw them from its sprite if it changes.

## Files

- `index.html`: the page, its styles, `STATUS`, `SCENES` and the script that builds the floors and the lift.
- `assets/data.js`: `FLOORS`, the roadmap.
- `assets/sprites.js`: the sprites and tiles, and `spriteSvg` and `tileUrl`, which draw them.
- `assets/fonts/`: Pixelify Sans, Rubik and Silkscreen, served from this site so no visitor's browser contacts Google. Never link Google Fonts directly. To change the fonts, run `python3 -I tools/get_fonts.py fonts.css "<the css2 query>"` from this folder with the full query (it is written at the top of `fonts.css`). The fonts' licences (OFL) are kept beside them.

## Trying it locally

From the repo's root: `python3 -m http.server 8000`, then open <http://localhost:8000/legacy-of-stardew-valley/>. The page links the legal pages from the site's root (`/impressum/`, `/privacy/`), so serve the whole repo, not just this folder.

## Where it is served

Live at <https://kiziro.com/legacy-of-stardew-valley/>, by GitHub Pages from the `legacy-of-stardew-valley/` folder of the kiziro.com repo (`KiziroAkami/KiziroAkami.github.io`), branch `dev`. Every push to `dev` deploys. The page loads nothing from other servers. Opened from the start page's tile, it reads and deletes one note in session storage, `lsv-arrive`, which the privacy page lists.

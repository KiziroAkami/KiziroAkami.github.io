# Aevum website

## TL;DR

The public site for the Minecraft mod Aevum, served at https://kiziro.com/aevum/ by GitHub Pages from the `aevum/` folder of the kiziro.com repo (`KiziroAkami/KiziroAkami.github.io`), branch `dev`. Pushing is the whole deploy. The roadmap's data lives in `index.html`; the changelog page is built from the mod's `CHANGELOG.md` by `tools/build_changelog.py` after each release. Everything is written for players: no internal notes, no unreleased changes, no spoilers.

## Pages

| Address | File | How it is updated |
|---|---|---|
| `/` | `index.html` | The roadmap. Edit the lists `P1`, `P1X`, `ECHOES` and `BEYOND` near the bottom of the file when the vault's `wiki/state/roadmap.md` changes. |
| `/changelog/` | `changelog/index.html` (built, never edited by hand) | After a release, run `python3 -I tools/build_changelog.py` from this folder. It reads `../../magic-mod-code/CHANGELOG.md`, keeps only released versions and fills `tools/changelog-template.html`. Change the page's look in the template, then rebuild. |
| `/saga/` | `saga/index.html` (built, never edited by hand) | After a release, run `python3 -I tools/build_saga.py`. The story so far, told as journal entries in `tools/saga.json`: the prose is the site's, every fact in it is one the game holds, and the game lines it quotes are read from the mod's `en_us.json` at the newest release tag, so an entry appears only once its version is released. No vault lore beyond what the game shows, no how-to. `--ref dev --preview OUT.html` builds a private look ahead. |

## At a release

1. `git fetch` (other sessions push here too).
2. `python3 -I tools/build_changelog.py` and `python3 -I tools/build_saga.py`.
3. In the roadmap's lists in `index.html`, mark the version released (`status:"released"` and its `date`), move anything else the release moved, and set the "Updated" date at the top of the page.
4. Commit and push `dev`.

When a released version's entry in the mod's `CHANGELOG.md` is corrected, rebuild `/changelog/` the same way (steps 1, 2 and 4).

## Shared files

- `assets/site.css`: colours, fonts, the top bar with the page links, the footer. Every page links it and adds its own layout in its own `<style>`.
- `assets/site.js`: the star field behind every page.
- `assets/fonts/`: the fonts, served from this site so that no visitor's browser contacts Google (privacy). Every page links `assets/fonts/fonts.css`; never link Google Fonts directly. To add a font or weight, re-run `python3 -I tools/get_fonts.py fonts.css "<the css2 query>"` with the full query (it is written at the top of `fonts.css`). The fonts' licences (OFL) are kept beside them.
- `assets/fonts/saga-fonts.css`: the Saga page's symbol fonts for the carved letters, made the same way (`get_fonts.py saga-fonts.css`, query at its top). The Saga preview inlines both font files.
- A new page copies the top bar from an existing page, marks its own link with `aria-current="page"`, and gets a link in every other page's bar.
- The domain (`CNAME`) and `.nojekyll`, which makes Pages serve the files as they are, sit at the root of the kiziro.com repo.

## Domain

The site's first address, aevum-eras.com, is registered at Hostinger (domain only, no hosting) and still points at GitHub: four A records for `@` (185.199.108.153 to 185.199.111.153) and a CNAME from `www` to `kiziroakami.github.io`. The repo `KiziroAkami/aevum-eras-redirect` holds that domain and forwards every address on it to the same page under https://kiziro.com/aevum/, so old links keep working.

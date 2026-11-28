# Aevum website

## TL;DR

The public site for the Minecraft mod Aevum, served at https://aevum-eras.com by GitHub Pages from branch `main`. Pushing is the whole deploy. The roadmap's data lives in `index.html`; the changelog page is built from the mod's `CHANGELOG.md` by `tools/build_changelog.py` after each release. Everything is written for players: no internal notes, no unreleased changes, no spoilers.

## Pages

| Address | File | How it is updated |
|---|---|---|
| `/` | `index.html` | The roadmap. Edit the lists `P1`, `P1X`, `ECHOES` and `BEYOND` near the bottom of the file when the vault's `wiki/state/roadmap.md` changes. |
| `/changelog/` | `changelog/index.html` (built, never edited by hand) | After a release, run `python3 -I tools/build_changelog.py` from this folder. It reads `../magic-mod-code/CHANGELOG.md`, keeps only released versions and fills `tools/changelog-template.html`. Change the page's look in the template, then rebuild. |

## Shared files

- `assets/site.css`: colours, fonts, the top bar with the page links, the footer. Every page links it and adds its own layout in its own `<style>`.
- `assets/site.js`: the star field behind every page.
- `assets/fonts/`: the fonts, served from this site so that no visitor's browser contacts Google (privacy). Every page links `assets/fonts/fonts.css`; never link Google Fonts directly. To add a font or weight, re-run `python3 -I tools/get_fonts.py fonts.css "<the css2 query>"` with the full query (it is written at the top of `fonts.css`). The fonts' licences (OFL) are kept beside them.
- A new page copies the top bar from an existing page, marks its own link with `aria-current="page"`, and gets a link in every other page's bar.
- `CNAME` holds the domain for GitHub Pages; `.nojekyll` makes Pages serve the files as they are.

## Domain

The domain is registered at Hostinger (domain only, no hosting). DNS: four A records for `@` pointing at GitHub's 185.199.108.153 to 185.199.111.153, and a CNAME from `www` to `kiziroakami.github.io`.

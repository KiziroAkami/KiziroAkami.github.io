# kiziro.com

The source of https://kiziro.com: the start page, and the sites for Aevum (`aevum/`), DragonMine Z Plus (`dmz-plus/`), Legacy of Stardew Valley (`legacy-of-stardew-valley/`) and mina.exe (`mina-exe/`).

## Legal pages

`impressum/` and `privacy/`, styled by `assets/legal.css`. Every page links both: in its footer, or on the full-screen DragonMine Z Plus pages in the bottom-left corner (`.legal-corner` in `dmz-plus/assets/case.css`). Sudoku (its own repo, served at `/sudoku/`) links them at the bottom of its page. A new page links both too.

The privacy page lists everything the site keeps in a visitor's browser and everything it loads from elsewhere. Anything new of that kind (browser storage, a font or script from another server, an embed) goes on that page in the same change; anything that tracks or isn't needed for a feature the visitor uses would need a consent banner, so it stays off the site.

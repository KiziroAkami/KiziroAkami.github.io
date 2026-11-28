# kiziro.com

The hub page for Kiziro's projects: one tile per mod, each linking to that mod's own site. Plain HTML and CSS, no build step, served by GitHub Pages from branch `dev`, folder `/`; every push to `dev` deploys.

- `index.html`: the page. The mods are the `<li class="mod">` tiles; a new mod copies one and gets its own `art--<name>` background.
- `assets/`: the mods' logos and the fonts (Manrope, Silkscreen), served from this site so no visitor's browser contacts Google. Their licences (OFL) sit beside them.
- `CNAME` gives the site its domain, kiziro.com. Because this is the account's user site, every other Pages repo of the account without its own domain is served at `kiziro.com/<repo-name>/`.

Try it locally with `python3 -m http.server 8000` in this folder, then open <http://localhost:8000>.

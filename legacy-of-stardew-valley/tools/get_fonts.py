"""Copy Google Fonts into this site once, so no visitor's browser ever contacts Google.

    python3 -I tools/get_fonts.py fonts.css "family=Pixelify+Sans:wght@400..700&family=Rubik:wght@400;500;700&family=Silkscreen:wght@400;700&display=swap"

Asks Google Fonts' css2 API for the query (as a current browser would, so the files come as woff2), saves
every font file into assets/fonts/, and writes assets/fonts/<first argument> with the same @font-face rules
pointing at the local copies. Every subset Google lists is kept: a browser downloads only the subsets whose
characters a page actually shows. The fonts are under the SIL Open Font License, which asks that the licence
travels with the files, so each family's OFL text is saved beside them as OFL-<family>.txt.
"""
import pathlib
import re
import sys
import time
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / "assets" / "fonts"
# A current desktop browser: Google picks the file format by the user agent, and only browsers get woff2.
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
# A rule may follow a subset comment such as /* latin */ or /* [3] */; a font with a single file has none.
BLOCK = re.compile(r"(?:/\* ([^*]+?) \*/\s*)?@font-face \{(.*?)\}", re.S)


def get(url):
    # one request a second, so the font servers never see a burst
    time.sleep(1)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def field(body, name):
    m = re.search(rf"{name}:\s*([^;]+);", body)
    return m.group(1).strip().strip("'\"") if m else ""


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    out_name, query = sys.argv[1], sys.argv[2]
    css = get("https://fonts.googleapis.com/css2?" + query).decode("utf-8")
    FONTS.mkdir(parents=True, exist_ok=True)
    by_url, taken, families, rules = {}, {}, set(), []
    blocks = BLOCK.findall(css)
    if len(blocks) != css.count("@font-face"):
        sys.exit(f"read {len(blocks)} of {css.count('@font-face')} @font-face rules; the css2 format changed")
    for label, body in blocks:
        subset = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-") or "all"
        family, style, weight = field(body, "font-family"), field(body, "font-style"), field(body, "font-weight")
        url = re.search(r"url\((https://[^)]+\.woff2)\)", body).group(1)
        slug = re.sub(r"[^a-z0-9]+", "-", family.lower()).strip("-")
        families.add((family, slug))
        if url not in by_url:
            name = f"{slug}-{style}-{subset}.woff2"
            if taken.get(name, url) != url:  # a static font: one file per weight
                name = f"{slug}-{style}-{weight}-{subset}.woff2"
            taken[name] = url
            by_url[url] = name
            (FONTS / name).write_bytes(get(url))
        rules.append(f"/* {label or 'all'} */\n@font-face {{{body.replace(url, by_url[url])}}}")
    for family, slug in sorted(families):
        ofl = get(f"https://raw.githubusercontent.com/google/fonts/main/ofl/{slug.replace('-', '')}/OFL.txt")
        (FONTS / f"OFL-{slug}.txt").write_bytes(ofl)
    header = (f"/* Self-hosted fonts, made by tools/get_fonts.py; do not edit by hand.\n"
              f"   Query: {query}\n   Licence: SIL Open Font License 1.1, see the OFL-*.txt files here. */\n")
    (FONTS / out_name).write_text(header + "\n".join(rules) + "\n", encoding="utf-8")
    print(f"wrote assets/fonts/{out_name}: {len(rules)} rules, {len(by_url)} files, {len(families)} families")


if __name__ == "__main__":
    main()

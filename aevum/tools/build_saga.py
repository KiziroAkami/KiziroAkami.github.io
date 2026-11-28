"""Build the site's Saga page, the story so far, from tools/saga.json and the game's own lines.

    python3 -I tools/build_saga.py                    # newest release tag, writes saga/index.html
    python3 -I tools/build_saga.py --ref dev          # another git ref of the mod, for a look ahead
    python3 -I tools/build_saga.py --ref dev --preview OUT.html   # a self-contained page to preview

The story is told as journal entries (tools/saga.json). Its prose is the site's; every fact in it is one
the game holds, and the lines it quotes are read from the mod's en_us.json at the chosen ref of
../../magic-mod-code with git, so they are always word for word. An entry whose keys are missing at that ref
is left out, which is how a later version's story stays off the site until its release is tagged.
"""
import argparse
import base64
import html
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CODE = ROOT.parent.parent / "magic-mod-code"
LANG = "src/main/resources/assets/aevum/lang/en_us.json"
MANIFEST = ROOT / "tools" / "saga.json"
TEMPLATE = ROOT / "tools" / "saga-template.html"
OUTPUT = ROOT / "saga" / "index.html"

# The Galactic Alphabet as the vault's approved circle previews draw it (circle-builder-preview.html).
SGA = {"a": "ᔑ", "b": "ʖ", "c": "ᓵ", "d": "↸", "e": "ᒷ", "f": "⎓", "g": "⊣", "h": "⍑", "i": "╎", "j": "⋮", "k": "ꖌ",
       "l": "ꖎ", "m": "ᒲ", "n": "リ", "o": "𝙹", "p": "!¡", "q": "ᑑ", "r": "∷", "s": "ᓭ", "t": "ℸ̣", "u": "⚍", "v": "⍊",
       "w": "∴", "x": "/̇", "y": "||", "z": "⨅"}
ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi"]


def git(*args):
    return subprocess.run(["git", "-C", str(CODE), *args], check=True, capture_output=True, text=True).stdout


def newest_tag():
    tags = git("tag", "--sort=-creatordate").split()
    if not tags:
        sys.exit("The mod has no release tag yet")
    return tags[0]


def marked(text):
    """Escape, then keep the light marks the game and the prose use: Journal links as text, **x** and *x* as italics."""
    out = html.escape(text, quote=False)
    out = re.sub(r"\{key:[^}]+\}", "", out)
    out = re.sub(r"\[\[[^\]|]+\|([^\]]+)\]\]", r"\1", out)
    out = re.sub(r"\[\[(?:[a-z_]+:)?([^\]]+)\]\]", r"\1", out)
    out = re.sub(r"\*\*(.+?)\*\*", r"<em>\1</em>", out)
    out = re.sub(r"(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])", r"<em>\1</em>", out)
    return re.sub(r"\s{2,}", " ", out).strip()


def galactic(text):
    return " ".join("".join(SGA.get(ch, ch) for ch in word) for word in text.lower().split())


def keys_of(entry):
    keys = list(entry.get("requires", []))
    for b in entry["blocks"]:
        keys += b.get("quote", []) + ([b["note"]] if "note" in b else [])
    return keys


def render_block(b, lang):
    if "p" in b:
        return f'<p class="prose">{marked(b["p"])}</p>'
    if "quote" in b:
        lines = "".join(f"<p>{marked(lang[k])}</p>" for k in b["quote"])
        return f'<figure class="found-text"><blockquote>{lines}</blockquote><figcaption>{html.escape(b["source"])}</figcaption></figure>'
    if "note" in b:
        return (f'<figure class="found-text note"><blockquote><p>{marked(lang[b["note"]])}</p></blockquote>'
                f'<figcaption>His notes · page {html.escape(b["folio"])}</figcaption></figure>')
    if "carving" in b:
        words = html.escape(b["carving"])
        return (f'<figure class="stone"><p class="sga" aria-hidden="true">{galactic(b["carving"])}<span class="cut-gap"></span></p>'
                f'<figcaption class="carve-en"><span>{words}</span><span class="cut-gap" title="Left unsaid"></span></figcaption></figure>')
    sys.exit(f"unknown block {b}")


def render_entry(e, number, lang):
    body = "".join(render_block(b, lang) for b in e["blocks"])
    title = html.escape(e["title"])
    return (f'<article class="entry" id="{e["id"]}" aria-labelledby="{e["id"]}-t">'
            f'<header class="e-head"><p class="e-n">Entry {ROMAN[number]}</p><h3 id="{e["id"]}-t">{title}</h3>'
            f'<p class="found"><span>In the game</span>{html.escape(e["found"])}</p></header>'
            f'<div class="veil" data-open="false"><div class="veil-body" inert>{body}</div>'
            f'<button class="veil-btn" type="button" aria-label="Open the entry: {title}"><span class="seal" aria-hidden="true"></span>Open the entry</button></div>'
            f'</article>')


def build(lang, manifest):
    toc, chapters, number = [], [], 0
    for ch in manifest["chapters"]:
        entries = [e for e in ch["entries"] if all(k in lang for k in keys_of(e))]
        if not entries:
            continue
        roman = ROMAN[len(chapters)]
        rendered = []
        links = []
        for e in entries:
            rendered.append(render_entry(e, number, lang))
            links.append(f'<li><a href="#{e["id"]}"><span class="t-n">{ROMAN[number]}</span>{html.escape(e["title"])}</a></li>')
            number += 1
        toc.append(f'<li class="ch rb-{ch["ribbon"]}"><a class="ch-a" href="#{ch["id"]}"><span class="rib" aria-hidden="true"></span>'
                   f'<span><span class="ch-n">Chapter {roman}</span>{html.escape(ch["title"])}</span></a><ol>{"".join(links)}</ol></li>')
        chapters.append(f'<section class="chapter rb-{ch["ribbon"]}" id="{ch["id"]}" aria-labelledby="{ch["id"]}-t">'
                        f'<header class="ch-head"><span class="rib" aria-hidden="true"></span><p class="eyebrow">Chapter {roman}</p>'
                        f'<h2 id="{ch["id"]}-t">{html.escape(ch["title"])}</h2></header>'
                        + '<span class="mark" aria-hidden="true"></span>'.join(rendered) + "</section>")
    return "\n".join(toc), "\n\n".join(chapters), number


def inline_fonts(link):
    """A font stylesheet link replaced by the stylesheet itself, its font files inlined as data, for the preview."""
    sheet = ROOT / "assets" / "fonts" / link.group(1)
    def data(url):
        return "url(data:font/woff2;base64," + base64.b64encode((sheet.parent / url.group(1)).read_bytes()).decode() + ")"
    return "<style>\n" + re.sub(r"url\(([\w.-]+\.woff2)\)", data, sheet.read_text(encoding="utf-8")) + "</style>"


def preview(page):
    """The page as one self-contained file: shared CSS and JS inlined, no document wrapper, links to the live site."""
    css = (ROOT / "assets" / "site.css").read_text(encoding="utf-8")
    js = (ROOT / "assets" / "site.js").read_text(encoding="utf-8")
    page = page.replace('<link rel="stylesheet" href="../assets/site.css">', f"<style>\n{css}</style>")
    page = page.replace('<script src="../assets/site.js"></script>', f"<script>\n{js}</script>")
    page = re.sub(r'<link rel="stylesheet" href="\.\./assets/fonts/([\w-]+\.css)">', inline_fonts, page)
    page = re.sub(r'<link rel="(?:icon|apple-touch-icon)"[^>]*>\s*', "", page)
    page = re.sub(r'(href|src)="\.\./([^"]*)"', r'\1="https://kiziro.com/aevum/\2"', page)
    logo = base64.b64encode((ROOT / "favicon.png").read_bytes()).decode()
    page = page.replace('src="https://kiziro.com/aevum/favicon.png"', f'src="data:image/png;base64,{logo}"')
    page = re.sub(r"<!doctype html>\s*<html[^>]*>\s*<head>\s*", "", page, flags=re.I)
    for tag in ("</head>", "<body>", "</body>", "</html>"):
        page = page.replace(tag, "")
    return page.strip() + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ref", help="git ref of the mod to read (default: its newest release tag)")
    ap.add_argument("--preview", help="write a self-contained preview here instead of saga/index.html")
    args = ap.parse_args()
    ref = args.ref or newest_tag()
    lang = json.loads(git("show", f"{ref}:{LANG}"))
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    toc, body, shown = build(lang, manifest)
    page = TEMPLATE.read_text(encoding="utf-8")
    for key, value in {"{{TOC}}": toc, "{{CHAPTERS}}": body, "{{REF}}": html.escape(ref)}.items():
        assert key in page, f"template lacks {key}"
        page = page.replace(key, value)
    out = pathlib.Path(args.preview) if args.preview else OUTPUT
    out.parent.mkdir(exist_ok=True)
    out.write_text(preview(page) if args.preview else page, encoding="utf-8")
    print(f"wrote {out}: {shown} entries from {ref}")


if __name__ == "__main__":
    main()

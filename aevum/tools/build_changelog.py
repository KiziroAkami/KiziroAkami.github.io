"""Build the site's changelog page from the mod's CHANGELOG.md.

    python3 -I tools/build_changelog.py [path/to/CHANGELOG.md]

Run it from the site repo's root after a release, then commit and push. It reads the mod's
CHANGELOG.md (by default ../../magic-mod-code, beside the kiziro-site folder), keeps only released versions
(the "Unreleased" section never reaches the site) and writes changelog/index.html from
tools/changelog-template.html. The code repo is private, so the page is built here, not fetched.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = ROOT.parent.parent / "magic-mod-code" / "CHANGELOG.md"
TEMPLATE = ROOT / "tools" / "changelog-template.html"
OUTPUT = ROOT / "changelog" / "index.html"

RELEASE = re.compile(r"^## (?P<v>\d+\.\d+\.\d+)\s+[–-]\s+(?P<theme>.+?)\s+\((?P<date>\d{4}-\d{2}-\d{2})\)\s*$")
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def inline(text):
    """The Markdown the changelog uses inside a line: **bold**, `code`, *italics*, [links](url)."""
    out = html.escape(text, quote=False)
    out = re.sub(r"`([^`]+)`", r"<code>\1</code>", out)
    out = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", out)
    out = re.sub(r"(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])", r"<em>\1</em>", out)
    out = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2">\1</a>', out)
    return out


def nice_date(iso):
    y, m, d = (int(x) for x in iso.split("-"))
    return f"{d} {MONTHS[m - 1]} {y}"


def vid(version):
    return "v-" + version.replace(".", "-")


def parse(source):
    """Released versions, newest first: each with its intro lines and its groups of changes."""
    releases, current, group = [], None, None
    for raw in source.splitlines():
        line = raw.rstrip()
        if line.startswith("## "):
            m = RELEASE.match(line)
            current = {**m.groupdict(), "intro": [], "groups": []} if m else None
            if current:
                releases.append(current)
            group = None
            continue
        if current is None:
            continue  # the file's own header, and the Unreleased section
        if line.startswith("### "):
            group = {"name": line[4:].strip(), "items": [], "notes": []}
            current["groups"].append(group)
        elif line.startswith("- "):
            if group is None:
                group = {"name": "Changes", "items": [], "notes": []}
                current["groups"].append(group)
            group["items"].append(line[2:].strip())
        elif line.strip():
            if group is None:
                current["intro"].append(line.strip())
            elif group["items"] and not raw.startswith(("#", "-")) and raw[:1] == " ":
                group["items"][-1] += " " + line.strip()  # a bullet wrapped onto the next line
            else:
                group["notes"].append(line.strip())
    return releases


def render(releases):
    index, body, total = [], [], 0
    for i, r in enumerate(releases):
        count = sum(len(g["items"]) for g in r["groups"])
        total += count
        rid, date = vid(r["v"]), nice_date(r["date"])
        index.append(
            f'<a href="#{rid}"><span class="v">{r["v"]}</span><span class="t">{html.escape(r["theme"])}</span>'
            f'<span class="d">{date}</span></a>'
        )
        parts = [f'<section class="rel" id="{rid}" aria-labelledby="{rid}-t">',
                 '<header class="rel-head">',
                 f'<span class="rel-v">{r["v"]}</span>',
                 f'<h2 class="rel-t" id="{rid}-t">{html.escape(r["theme"])}</h2>',
                 f'<time class="rel-d" datetime="{r["date"]}">{date}</time>',
                 '<span class="latest">Latest</span>' if i == 0 else "",
                 f'<a class="anchor" href="#{rid}" aria-label="Link to {r["v"]}">#</a>',
                 "</header>"]
        if r["intro"]:
            parts.append('<div class="rel-intro">' + "".join(f"<p>{inline(p)}</p>" for p in r["intro"]) + "</div>")
        for g in r["groups"]:
            parts.append('<div class="grp">')
            parts.append(f'<h3>{html.escape(g["name"])} <span>{len(g["items"])}</span></h3>')
            parts.extend(f'<p class="grp-note">{inline(n)}</p>' for n in g["notes"])
            parts.append('<ul class="changes">' + "".join(f"<li>{inline(it)}</li>" for it in g["items"]) + "</ul>")
            parts.append("</div>")
        parts.append("</section>")
        body.append("\n".join(p for p in parts if p))
    return "\n".join(index), "\n\n".join(body), total


def main():
    source_path = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SOURCE
    releases = parse(source_path.read_text(encoding="utf-8"))
    if not releases:
        sys.exit(f"No released versions found in {source_path}")
    index, body, total = render(releases)
    page = TEMPLATE.read_text(encoding="utf-8")
    for key, value in {
        "{{INDEX}}": index,
        "{{RELEASES}}": body,
        "{{TOTAL}}": str(total),
        "{{COUNT}}": str(len(releases)),
        "{{LATEST}}": f'{releases[0]["v"]}, {nice_date(releases[0]["date"])}',
    }.items():
        assert key in page, f"template lacks {key}"
        page = page.replace(key, value)
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_text(page, encoding="utf-8")
    print(f"wrote {OUTPUT.relative_to(ROOT)}: {len(releases)} releases, {total} changes, newest {releases[0]['v']}")


if __name__ == "__main__":
    main()

"""Rebuild the changelog page's data from the mod's own changelog.

    python3 -I tools/changelog.py ~/Projects/dmz-plus-2/CHANGELOG.md

Reads every version in the mod's CHANGELOG.md (its "## Unreleased" part is left out: the site shows only versions)
and writes assets/changelog.js, which changelog/index.html draws. Each entry keeps its words exactly: a section
(Added, Changed, Fixed, Removed) holds lines, each with its bold lead-in and the rest; `code` stays in backticks
for the page to draw. Stops on any line it does not understand, so nothing is dropped without notice.

A version's status comes from the mod's repo, the folder the changelog is in: tagged (v1.2.3) is built, not yet
tagged is in testing. So run it again after tagging a version.
"""
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "changelog.js"
VERSION = re.compile(r"^## (\d+\.\d+\.\d+) [–-] (.+?) \((\d{4}-\d{2}-\d{2})\)$")
SECTION = re.compile(r"^### (\w+)$")
ITEM = re.compile(r"^- (?:\*\*(.+?)\*\* ?)?(.*)$")


def parse(text):
    versions, current, section, skipping = [], None, None, False
    for n, line in enumerate(text.splitlines(), 1):
        line = line.rstrip()
        if not line or line.startswith("# ") or (current is None and not line.startswith("## ") and not skipping):
            continue
        if line.startswith("## "):
            skipping = line == "## Unreleased"
            if skipping:
                current = None
                continue
            m = VERSION.match(line)
            if not m:
                sys.exit(f"line {n}: a version heading should read '## 1.2.3 – Theme (YYYY-MM-DD)': {line}")
            current = {"v": m[1], "theme": m[2], "date": m[3], "sections": []}
            versions.append(current)
            section = None
            continue
        if skipping:
            continue
        m = SECTION.match(line)
        if m:
            section = {"name": m[1], "items": []}
            current["sections"].append(section)
            continue
        m = ITEM.match(line)
        if m and section is not None:
            lead, rest = (m[1] or "").strip(), m[2].strip()
            if "**" in rest:
                sys.exit(f"line {n}: bold is only read at the start of a line: {line}")
            section["items"].append({"lead": lead, "text": rest})
            continue
        sys.exit(f"line {n}: not understood: {line}")
    if not versions:
        sys.exit("no versions found")
    return versions


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    path = pathlib.Path(sys.argv[1]).expanduser().resolve()
    versions = parse(path.read_text(encoding="utf-8"))
    tags = subprocess.run(["git", "-C", str(path.parent), "tag", "--list"], capture_output=True, text=True, check=True).stdout.split()
    for v in versions:
        v["status"] = "built" if "v" + v["v"] in tags else "testing"
    body = json.dumps(versions, ensure_ascii=False, indent=2)
    OUT.write_text(
        "// The changelog page's versions, newest first, made from the mod's CHANGELOG.md by tools/changelog.py.\n"
        "// Do not edit by hand: change the mod's changelog and run the tool again.\n"
        f"const CHANGELOG = {body};\n",
        encoding="utf-8",
    )
    print(f"{OUT.relative_to(ROOT)}: " + ", ".join(v["v"] + " " + v["status"] for v in versions))


if __name__ == "__main__":
    main()

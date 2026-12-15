"""Draws mina.exe's pictures: the cover (the night valley with the title) and the favicons.

Usage, from the mina-exe folder: python3 -I tools/draw.py
Writes ../assets/mina-exe-cover.png (the start page's tile, 960x540), favicon.png (64 px) and
apple-touch-icon.png (180 px). Give a path and a scale to write the cover alone at another size:
python3 -I tools/draw.py <out.png> <scale>; scale 6 makes the 1920x1080 cover of the Nexus page.
Pure Python (zlib only): no image library, and none of the game's art.
"""
import math
import os
import random
import struct
import sys
import zlib

W, H = 320, 180
img = [[(0, 0, 0)] * W for _ in range(H)]
img = [[(0, 0, 0)] * W for _ in range(H)]


def hexc(h):
    """A colour from "#rrggbb"."""
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def put(x, y, c):
    """Sets one pixel of the scene, ignoring pixels off the edge."""
    if 0 <= x < W and 0 <= y < H:
        img[y][x] = c


BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]

# Sky: banded colours, dithered between bands.
bands = [hexc(c) for c in ("#07070f", "#0b0b18", "#111226", "#181a33", "#211c3a", "#2a1f3d")]
for y in range(H):
    t = min(y / 150, 0.999) * (len(bands) - 1)
    i, f = int(t), t - int(t)
    for x in range(W):
        img[y][x] = bands[i + 1] if f * 16 > BAYER[y % 4][x % 4] + 0.5 else bands[i]

# Stars.
rnd = random.Random(7)
for _ in range(70):
    x, y = rnd.randrange(W), rnd.randrange(0, 110)
    put(x, y, hexc("#8d8aa6") if rnd.random() < 0.75 else hexc("#d9d6e8"))

# Moon: a pale disc with a thin halo, cut into a crescent by the sky behind it.
sky = [row[:] for row in img]
mx, my, mr = 262, 34, 11
for y in range(my - mr - 3, my + mr + 4):
    for x in range(mx - mr - 3, mx + mr + 4):
        d = math.hypot(x - mx, y - my)
        if mr < d <= mr + 2 and BAYER[y % 4][x % 4] < 6:
            r, g, b = img[y][x]
            put(x, y, (r + 10, g + 9, b + 14))
        if d <= mr:
            put(x, y, hexc("#d8d3bf") if math.hypot(x - mx + 4, y - my + 2) > mr - 1 else hexc("#c9c3ad"))
for y in range(my - mr - 3, my + mr + 4):
    for x in range(mx - mr - 3, mx + mr + 4):
        if math.hypot(x - mx + 5, y - my + 3) <= mr - 1:
            put(x, y, sky[y][x])


def hill(base, a1, p1, ph1, a2, p2, ph2):
    """A hill's top edge: its height at each column, two waves around a base line."""
    return [int(base + a1 * math.sin(x / p1 + ph1) + a2 * math.sin(x / p2 + ph2)) for x in range(W)]


def tree(cx, by, h, col):
    """A pine's silhouette, three tiers on a trunk, h pixels tall standing at (cx, by)."""
    tiers = 3
    for k in range(tiers):
        top = by - h + k * h // 4
        bot = top + h // 2
        for y in range(top, bot + 1):
            half = (y - top) * 0.55 + k * 0.6
            for x in range(int(cx - half), int(cx + half) + 1):
                put(x, y, col)
    for y in range(by - h // 4, by + 2):
        put(cx, y, col)


def fill_below(line, col):
    """Fills everything under a hill's edge with its colour."""
    for x in range(W):
        for y in range(line[x], H):
            img[y][x] = col


back = hill(118, 9, 37, 0.0, 5, 13, 1.0)
fill_below(back, hexc("#121528"))
for x in range(4, W, 7):
    if rnd.random() < 0.8:
        tree(x + rnd.randrange(-2, 3), back[x] + 2, rnd.randrange(10, 18), hexc("#0e1120"))

front = hill(142, 7, 51, 2.0, 3, 17, 0.5)
fill_below(front, hexc("#08090f"))

# The farmhouse on the front hill, one window lit.
hx = 226
hy = min(front[hx - 12:hx + 13]) + 2
body = hexc("#06070c")
for y in range(hy - 12, hy + 6):
    for x in range(hx - 11, hx + 12):
        put(x, y, body)
for i in range(10):
    for x in range(hx - 14 + i, hx + 15 - i):
        put(x, hy - 13 - i, body)
for y in range(hy - 24, hy - 15):
    for x in range(hx + 6, hx + 9):
        put(x, y, body)
for y in range(hy - 8, hy - 4):
    for x in range(hx - 6, hx - 2):
        put(x, y, hexc("#e9b949") if (x, y) != (hx - 6, hy - 8) else hexc("#b88a2e"))
for x in range(hx - 6, hx - 2):
    put(x, hy - 6, hexc("#7a5a1e"))
for y in range(hy - 8, hy - 4):
    put(hx - 4, y, hexc("#7a5a1e"))

# A farm fence along the front hill by the house.
for x in range(hx - 46, hx + 40):
    if hx - 16 <= x <= hx + 16:
        continue
    gy = front[x] - 1
    if x % 5 == 0:
        for y in range(gy - 6, gy + 1):
            put(x, y, hexc("#05060b"))
    put(x, gy - 4, hexc("#05060b"))
    put(x, gy - 2, hexc("#05060b"))

for x in list(range(2, 196, 9)) + list(range(252, W, 9)):
    if rnd.random() < 0.85:
        tree(x + rnd.randrange(-2, 3), front[x] + 3, rnd.randrange(16, 28), hexc("#040509"))

# Title: a hand-made lowercase pixel font, with a red and teal ghost behind it.
GLYPHS = {
    "m": [".....", ".....", "####.", "#.#.#", "#.#.#", "#.#.#", "#.#.#"],
    "i": [".#.", "...", "##.", ".#.", ".#.", ".#.", "###"],
    "n": [".....", ".....", "####.", "#...#", "#...#", "#...#", "#...#"],
    "a": [".....", ".....", ".###.", "....#", ".####", "#...#", ".####"],
    ".": [".", ".", ".", ".", ".", ".", "#"],
    "e": [".....", ".....", ".###.", "#...#", "#####", "#....", ".###."],
    "x": [".....", ".....", "#...#", ".#.#.", "..#..", ".#.#.", "#...#"],
}
TEXT, FS = "mina.exe", 4
width = sum(len(GLYPHS[c][0]) for c in TEXT) + len(TEXT) - 1
tx, ty = (W - width * FS) // 2, 40


def draw_text(ox, oy, col):
    """Draws the title in one colour, its top left at (ox, oy)."""
    x = ox
    for c in TEXT:
        g = GLYPHS[c]
        for r, row in enumerate(g):
            for k, ch in enumerate(row):
                if ch == "#":
                    for dy in range(FS):
                        for dx in range(FS):
                            put(x + k * FS + dx, oy + r * FS + dy, col)
        x += (len(g[0]) + 1) * FS


draw_text(tx - 1, ty, hexc("#a3122c"))
draw_text(tx + 1, ty + 1, hexc("#1f8f8b"))
draw_text(tx, ty, hexc("#e6e2dc"))

# One glitch slice through the title.
for y0, h0, dx in ((ty + 17, 1, 2),):
    for y in range(y0, y0 + h0):
        row = img[y][:]
        for x in range(W):
            img[y][x] = row[(x - dx) % W]


def chunk(kind, data):
    """One PNG chunk: length, type, data and its checksum."""
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)


def write_png(path, pixels, scale, scanlines):
    """Writes a grid of RGB pixels, each drawn as a scale-by-scale block; scanlines dim every third row."""
    h, w = len(pixels), len(pixels[0])
    raw = bytearray()
    for y in range(h * scale):
        raw.append(0)
        dim = 0.82 if scanlines and y % 3 == 2 else 1.0
        for x in range(w * scale):
            r, g, b = pixels[y // scale][x // scale]
            raw += bytes((int(r * dim), int(g * dim), int(b * dim)))
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w * scale, h * scale, 8, 2, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(bytes(raw), 9)) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)
    print("wrote", path, len(png), "bytes")


def icon(n):
    """The favicon: a crescent moon and a star on the night sky, n by n pixels."""
    k = n / 16
    grid = [[hexc("#0b0b18")] * n for _ in range(n)]
    for y in range(n):
        for x in range(n):
            cx, cy = x + 0.5, y + 0.5
            if math.hypot(cx - 8.6 * k, cy - 8 * k) <= 6 * k and math.hypot(cx - 6.2 * k, cy - 6.4 * k) > 5 * k:
                grid[y][x] = hexc("#d8d3bf")
    grid[int(3 * k)][int(3 * k)] = hexc("#8d8aa6")
    return grid


if len(sys.argv) == 3:
    write_png(sys.argv[1], img, int(sys.argv[2]), True)
else:
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    write_png(os.path.join(here, "..", "assets", "mina-exe-cover.png"), img, 3, True)
    write_png(os.path.join(here, "favicon.png"), icon(16), 4, False)
    write_png(os.path.join(here, "apple-touch-icon.png"), icon(20), 9, False)

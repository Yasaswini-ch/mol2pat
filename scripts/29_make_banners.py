"""Draw the README's pixel banners.

Generated, not hand-drawn, for the same reason every other figure here is:
a committed image whose source is a person's memory of what they did in an
editor cannot be remade. Run this and you get the same pixels.

The art is real pixel art - drawn on a canvas a couple of hundred pixels
wide and scaled up with NEAREST, so every block is an actual pixel of the
source rather than a smooth shape pretending to be one. The palette is the
project's own chart palette from `scripts/_report.py`, so the README and the
figures in `results/` look like one piece of work.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path("assets")
SCALE = 5

# The house palette, same hexes as scripts/_report.py.
INK = (25, 25, 25)
SOFT = (102, 102, 102)
BLUE = (37, 125, 224)
ORANGE = (244, 114, 48)
GRID = (228, 228, 228)
PAPER = (255, 255, 255)
BAND = (197, 221, 249)      # blue at ~25%, precomputed so it stays exact

# Each glyph is SEVEN rows of FIVE characters, written out as rows rather
# than one flat string. The first version of this file used flat strings and
# three glyphs had a miscounted run, which rendered "PATIENT" as "PPTIENT" -
# wrong but perfectly plausible-looking. The shape below makes that mistake
# visible on the page, and _check_font() makes it fatal.
FONT = {
    "A": (".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"),
    "B": ("####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."),
    "C": (".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."),
    "D": ("####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."),
    "E": ("#####", "#....", "#....", "####.", "#....", "#....", "#####"),
    "F": ("#####", "#....", "#....", "####.", "#....", "#....", "#...."),
    "G": (".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".###."),
    "H": ("#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"),
    "I": ("#####", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"),
    "J": ("..###", "...#.", "...#.", "...#.", "...#.", "#..#.", ".##.."),
    "K": ("#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"),
    "L": ("#....", "#....", "#....", "#....", "#....", "#....", "#####"),
    "M": ("#...#", "##.##", "#.#.#", "#...#", "#...#", "#...#", "#...#"),
    "N": ("#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"),
    "O": (".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."),
    "P": ("####.", "#...#", "#...#", "####.", "#....", "#....", "#...."),
    "Q": (".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"),
    "R": ("####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"),
    "S": (".###.", "#...#", "#....", ".###.", "....#", "#...#", ".###."),
    "T": ("#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."),
    "U": ("#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."),
    "V": ("#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."),
    "W": ("#...#", "#...#", "#...#", "#.#.#", "#.#.#", "##.##", "#...#"),
    "X": ("#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"),
    "Y": ("#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."),
    "Z": ("#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"),
    "0": (".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."),
    "1": ("..#..", ".##..", "..#..", "..#..", "..#..", "..#..", "#####"),
    "2": (".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"),
    "3": ("#####", "...#.", "..##.", "....#", "....#", "#...#", ".###."),
    "4": ("...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."),
    "5": ("#####", "#....", "####.", "....#", "....#", "#...#", ".###."),
    "6": (".###.", "#...#", "#....", "####.", "#...#", "#...#", ".###."),
    "7": ("#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."),
    "8": (".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."),
    "9": (".###.", "#...#", "#...#", ".####", "....#", "#...#", ".###."),
    "-": (".....", ".....", ".....", "#####", ".....", ".....", "....."),
    ".": (".....", ".....", ".....", ".....", ".....", ".....", "..#.."),
    "%": ("##..#", "##..#", "...#.", "..#..", ".#...", "#..##", "#..##"),
    " ": (".....", ".....", ".....", ".....", ".....", ".....", "....."),
}


def _check_font():
    """A glyph of the wrong shape must fail loudly, not draw something wrong."""
    for ch, rows in FONT.items():
        if len(rows) != 7 or any(len(r) != 5 for r in rows):
            raise ValueError(
                "glyph %r is %d rows of widths %s; every glyph must be 7x5"
                % (ch, len(rows), [len(r) for r in rows]))
        if any(set(r) - {"#", "."} for r in rows):
            raise ValueError("glyph %r uses characters other than # and ." % ch)


_check_font()

GW, GH = 5, 7


def glyph(draw, ch, x, y, colour):
    rows = FONT.get(ch.upper())
    if rows is None:
        raise KeyError("no glyph for %r - add it to FONT rather than "
                       "letting it silently vanish from the banner" % ch)
    for r, row in enumerate(rows):
        for c, bit in enumerate(row):
            if bit == "#":
                draw.point((x + c, y + r), fill=colour)


def text(draw, s, x, y, colour, space=1):
    for i, ch in enumerate(s):
        glyph(draw, ch, x + i * (GW + space), y, colour)
    return x + len(s) * (GW + space) - space


def width_of(s, space=1):
    return len(s) * (GW + space) - space


def molecule(draw, ox, oy):
    """A hexagon with a tail bond - the 'structure' end of the pipeline."""
    ring = [(6, 0), (11, 3), (11, 9), (6, 12), (1, 9), (1, 3)]
    for i in range(6):
        draw.line([(ox + ring[i][0], oy + ring[i][1]),
                   (ox + ring[(i + 1) % 6][0], oy + ring[(i + 1) % 6][1])], fill=INK)
    # inner double-bond marks
    draw.line([(ox + 4, oy + 3), (ox + 8, oy + 3)], fill=SOFT)
    draw.line([(ox + 4, oy + 9), (ox + 8, oy + 9)], fill=SOFT)
    # tail bond to a substituent
    draw.line([(ox + 11, oy + 3), (ox + 16, oy + 1)], fill=INK)
    draw.rectangle([ox + 16, oy, ox + 18, oy + 2], fill=ORANGE)


def person(draw, ox, oy):
    """A standing figure - the 'patient' end."""
    draw.ellipse([ox + 4, oy, ox + 9, oy + 5], outline=INK, fill=PAPER)
    draw.line([(ox + 6, oy + 6), (ox + 6, oy + 14)], fill=INK)     # spine
    draw.line([(ox + 1, oy + 10), (ox + 11, oy + 10)], fill=INK)   # arms
    draw.line([(ox + 6, oy + 14), (ox + 2, oy + 20)], fill=INK)    # legs
    draw.line([(ox + 6, oy + 14), (ox + 10, oy + 20)], fill=INK)


def curve(draw, ox, oy, w, h):
    """A decay curve inside its confidence band - the thing we actually ship."""
    import math
    for px in range(w):
        t = px / max(w - 1, 1)
        centre = math.exp(-3.2 * t)
        lo = max(centre * 0.42, 0.015)
        hi = min(centre * 2.4, 1.0)
        y_lo = oy + h - int(lo * h)
        y_hi = oy + h - int(hi * h)
        draw.line([(ox + px, y_hi), (ox + px, y_lo)], fill=BAND)
    prev = None
    for px in range(w):
        t = px / max(w - 1, 1)
        y = oy + h - int(math.exp(-3.2 * t) * h)
        if prev:
            draw.line([prev, (ox + px, y)], fill=BLUE)
        prev = (ox + px, y)
    draw.line([(ox, oy + h + 1), (ox + w - 1, oy + h + 1)], fill=GRID)


def arrow(draw, ox, oy, length=9, colour=SOFT):
    draw.line([(ox, oy), (ox + length, oy)], fill=colour)
    for i in range(3):
        draw.line([(ox + length - 1 - i, oy - (i + 1)),
                   (ox + length - 1 - i, oy + (i + 1))], fill=colour)


def save(img, name):
    OUT.mkdir(parents=True, exist_ok=True)
    big = img.resize((img.width * SCALE, img.height * SCALE), Image.NEAREST)
    big.save(OUT / name)
    print(f"wrote {OUT / name}  ({big.width}x{big.height})")


def main() -> int:
    W, H = 240, 72
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    title = "MOLECULE TO PATIENT"
    text(d, title, (W - width_of(title)) // 2, 6, INK)
    sub = "UNCERTAINTY-AWARE HUMAN PK"
    text(d, sub, (W - width_of(sub)) // 2, 17, BLUE)
    d.line([(20, 28), (W - 20, 28)], fill=GRID)

    molecule(d, 14, 38)
    arrow(d, 40, 44)
    curve(d, 60, 34, 110, 26)
    arrow(d, 178, 44)
    person(d, 206, 38)
    save(img, "banner.png")

    # A thin divider in the same language, for section breaks.
    W2, H2 = 240, 9
    strip = Image.new("RGB", (W2, H2), PAPER)
    ds = ImageDraw.Draw(strip)
    for x in range(0, W2, 6):
        ds.rectangle([x, 3, x + 2, 5], fill=BLUE if (x // 6) % 3 else ORANGE)
    save(strip, "divider.png")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

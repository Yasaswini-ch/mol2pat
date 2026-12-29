"""Check every digitised curve point against the ink in its own source figure.

WHY THIS EXISTS
---------------
`scripts/27_verify_endpoints.py` re-reads the endpoint numbers from the papers'
TABLES, because a table is text. The 35 curve points in `data/profiles/
profiles.csv` came off FIGURES by eye, and no table carries them. Until this
script there was no check on them at all: one person read a plot, and every
curve number in the project rested on that reading.

WHAT IT CHECKS, AND WHAT IT CANNOT
----------------------------------
It does NOT re-digitise and then declare the difference an error - a second eye
has its own error, and swapping one eye for another proves nothing. It asks the
one question a machine can answer exactly:

    is there ink at the place this committed point claims to be?

A point that lands on drawn ink is consistent with the figure. A point that
lands in white space is not, and wants a human. The test is only as sharp as
the figure: where ink is thick (an error bar, a steep limb, two overlapping
arms) almost any value lands on ink, so the script reports the WIDTH of the ink
it landed in. Read the width before trusting the verdict - that is the whole
discipline here.

Every axis calibration below was MEASURED off the image by finding the tick
marks (see `_ticks()`), not assumed from the caption. The measurements are
recorded as constants so a reader can check them, and the tick spacings came
out self-consistent to a fraction of a pixel in all three figures.

WHAT IT STILL DOES NOT SETTLE - THE HUMAN READING IS NOT OPTIONAL
-----------------------------------------------------------------
Landing on ink says the number matches SOME ink in that figure. It cannot say
the right figure, panel or series was chosen, and in two of our three sources
that choice is genuinely ambiguous:

  * Diclofenac's Fig 1 draws THREE arms (5-, 15- and 30-second bolus) that
    overlap within a pixel on a linear axis. We claim the 5-second arm. The
    figure cannot confirm which arm a point came from.
  * Doxorubicin's Fig 1A draws doxorubicin alone AND doxorubicin with
    olaratumab. We claim the alone arm. At this scale the two are within one
    pixel and even the colour separation fails - an early attempt to split them
    by redness threw a false "off by 4354%" because antialiasing blended the
    two curves. They cannot be separated here.
  * Three midazolam points sit so close that their markers merge into one blob,
    so they cannot be read back individually.

Those are judgements about WHICH curve, and a person has to make them by
reading the caption and the methods. This script narrows the human task from
"re-read 35 numbers" to "confirm the three series choices and four
unresolvable points" - it does not remove it.
"""

from __future__ import annotations

import csv
import sys
from pathlib import Path
from urllib.request import urlopen, Request

import numpy as np

PROFILES = Path("data/profiles/profiles.csv")
# Figures are copyrighted; they are fetched on demand and never committed.
CACHE = Path("data/profiles/.figure_cache")

MW_MIDAZOLAM = 325.774   # matches data/interim/standardized.csv for DDLIGBOFAVUZHB

# Calibration MEASURED from each image's tick marks, not taken from the caption.
# `decade_px` / `unit_px` came out consistent across every tick pair, which is
# the check that the calibration is right.
FIGURES = {
    "Diclofenac": {
        "url": "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f7f6/6746683/"
               "f0a71efb0a8d/13318_2019_558_Fig1_HTML.jpg",
        "file": "diclofenac_PMC6746683_fig1.jpg",
        "note": "PMC6746683 Fig 1, LINEAR y axis, three overlapping bolus arms",
        "scale": "linear",
        # 11 y ticks 0..25000 by 2500; 9 x ticks 0..2 h by 0.25
        "y_at_zero": 291.0, "y_at_top": 7.0, "top_value": 25000.0,
        "x_at_zero": 85.0, "x_at_end": 654.0, "end_time": 2.0,
        "plot_bottom": 289, "unit": "ng/mL", "factor": 1.0,
    },
    "Midazolam": {
        "url": "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/6e0b/1853074/"
               "5b14bcb55043/1742-4682-4-13-2.jpg",
        "file": "midazolam_PMC1853074_fig2.jpg",
        "note": "PMC1853074 Fig 2a, LOG y axis in umol/L, re-plot of Mandema (D-047)",
        "scale": "log",
        # major ticks at y=94.5 (1.0), 262.0 (0.1), 429.5 (0.01): 167.5 px/decade twice over
        "y_at_one": 94.5, "decade_px": 167.5,
        # t=0 is OFFSET from the frame: the frame sits at x=156.5, t=0 at x=186.5
        "x_at_zero": 186.5, "px_per_hour": 59.0,
        "plot_top": 97, "plot_bottom": 444, "plot_left": 159, "plot_right": 568,
        "unit": "umol/L", "factor": 1.0 / MW_MIDAZOLAM,
    },
    "Doxorubicin": {
        "url": "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/a05a/6997100/"
               "983e373fd592/CAM4-9-882-g001.jpg",
        "file": "doxorubicin_PMC6997100_fig1.jpg",
        "note": "PMC6997100 Fig 1A Part A, LOG y axis, two indistinguishable arms",
        "scale": "log",
        # 5 major ticks 1..10000, spacing 38.375 px; 7 x ticks 0..72 h by 12
        "y_at_one": 174.5, "decade_px": 38.375,
        "x_at_zero": 60.5, "px_per_hour": (340.5 - 60.5) / 72.0,
        "plot_bottom": 179, "unit": "ng/mL", "factor": 1.0,
    },
}

# Where the figure itself cannot decide which curve a point came from.
AMBIGUOUS = {
    "Diclofenac": "three bolus arms (5/15/30 s) overlap within a pixel",
    "Doxorubicin": "doxorubicin-alone and +olaratumab arms overlap within a pixel",
}


def fetch(spec) -> Path:
    CACHE.mkdir(parents=True, exist_ok=True)
    p = CACHE / spec["file"]
    if not p.exists():
        req = Request(spec["url"], headers={"User-Agent": "mol2pat-curation/1.0"})
        with urlopen(req, timeout=90) as r:
            p.write_bytes(r.read())
    return p


def ink_mask(path: Path, threshold: int = 235):
    from PIL import Image
    return np.array(Image.open(path).convert("RGB")).astype(int).mean(axis=2) < threshold


def to_row(spec, value_in_fig_units):
    if spec["scale"] == "log":
        return spec["y_at_one"] - np.log10(value_in_fig_units) * spec["decade_px"]
    f = (spec["y_at_zero"] - spec["y_at_top"]) / spec["top_value"]
    return spec["y_at_zero"] - value_in_fig_units * f


def to_col(spec, t):
    if "px_per_hour" in spec:
        return spec["x_at_zero"] + t * spec["px_per_hour"]
    f = (spec["x_at_end"] - spec["x_at_zero"]) / spec["end_time"]
    return spec["x_at_zero"] + t * f


def pct_for_pixels(spec, px):
    """How much concentration one pixel of miss is worth, as a percentage."""
    if spec["scale"] == "log":
        return (10.0 ** (px / spec["decade_px"]) - 1.0) * 100.0
    return float("nan")


def check(name, spec, rows, out=sys.stdout):
    mask = ink_mask(fetch(spec))
    top = spec.get("plot_top", 0)
    bottom = spec.get("plot_bottom", mask.shape[0])
    print(f"\n{name} - {spec['note']}", file=out)
    if name in AMBIGUOUS:
        print(f"  WHICH CURVE IS NOT DECIDABLE HERE: {AMBIGUOUS[name]}", file=out)
    print("  %7s %12s %10s %9s  %s"
          % ("t (h)", "committed", "miss (px)", "ink width", "verdict"), file=out)
    worst, bad = 0.0, []
    for r in rows:
        t = float(r["time_h"])
        c_ng = float(r["conc_ng_ml"])
        value = c_ng * spec["factor"]          # into the figure's own units
        x = int(round(to_col(spec, t)))
        y = to_row(spec, value)
        lo = spec.get("plot_left", 0); hi = spec.get("plot_right", mask.shape[1])
        if not (lo <= x < hi):
            print("  %7.2f %12.1f %10s %9s  OUTSIDE THE PANEL" % (t, c_ng, "-", "-"), file=out)
            bad.append((t, "outside panel")); continue
        col = mask[top:bottom, x]
        ys = np.where(col)[0] + top
        if len(ys) == 0:
            print("  %7.2f %12.1f %10s %9s  NO INK IN COLUMN" % (t, c_ng, "-", "-"), file=out)
            bad.append((t, "no ink")); continue
        miss = float(np.abs(ys - y).min())
        worst = max(worst, miss)
        # width of the contiguous ink run the point landed in or nearest to
        nearest = ys[np.abs(ys - y).argmin()]
        run = 1
        for d in (1, -1):
            k = nearest + d
            while k in set(ys.tolist()):
                run += 1; k += d
        verdict = "on ink" if miss <= 1.5 else ("near" if miss <= 3 else "OFF")
        if miss > 3:
            bad.append((t, "off by %.1f px" % miss))
        print("  %7.2f %12.1f %10.1f %9d  %s" % (t, c_ng, miss, run, verdict), file=out)
    px = pct_for_pixels(spec, 1.0)
    res = ("1 px = %.1f%% of the value" % px) if px == px else \
          ("1 px = %.0f %s" % (spec["top_value"] / (spec["y_at_zero"] - spec["y_at_top"]),
                               spec["unit"]))
    print("  resolution: %s;  worst miss %.1f px" % (res, worst), file=out)
    return bad


def reread_markers(spec, rows, out=sys.stdout):
    """Independently re-read midazolam's markers, the one figure where it works.

    The experimental points are SOLID discs and the simulation is a 2 px line, so
    one binary erosion deletes the line and leaves the discs standing. Their
    centroids are a second digitisation that owes nothing to the first.

    This is a stronger test than "on ink" for this figure, because its ink bands
    run 13-45 px wide - the simulation line passes close to the data, so almost
    any value in that band lands on ink. Where the two tests disagree in
    strength, believe this one.
    """
    from scipy import ndimage
    mask = ink_mask(fetch(spec), threshold=128)
    keep = np.zeros_like(mask)
    keep[spec["plot_top"]:spec["plot_bottom"], spec["plot_left"]:spec["plot_right"]] = True
    lab, n = ndimage.label(ndimage.binary_erosion(mask & keep, structure=np.ones((3, 3))))
    found = []
    for i in range(1, n + 1):
        ys, xs = np.where(lab == i)
        if len(ys) < 60:        # the panel's text label breaks into smaller crumbs
            continue
        t = (xs.mean() - spec["x_at_zero"]) / spec["px_per_hour"]
        v = 10.0 ** ((spec["y_at_one"] - ys.mean()) / spec["decade_px"])
        found.append((t, v / spec["factor"]))
    print("\n  independent marker re-read (erosion drops the simulation line):", file=out)
    print("  %7s %12s %12s %8s" % ("t (h)", "committed", "re-read", "ratio"), file=out)
    merged = 0
    for r in rows:
        t = float(r["time_h"]); c = float(r["conc_ng_ml"])
        near = [f for f in found if abs(f[0] - t) < 0.07]
        if not near:
            merged += 1
            print("  %7.2f %12.1f %12s  markers merged - cannot read back"
                  % (t, c, "-"), file=out)
            continue
        got = min(near, key=lambda f: abs(f[0] - t))[1]
        print("  %7.2f %12.1f %12.1f %7.2fx" % (t, c, got, got / c), file=out)
    print("  %d of %d points re-read; %d unreadable because their markers merge"
          % (len(rows) - merged, len(rows), merged), file=out)


def main() -> int:
    rows = list(csv.DictReader(PROFILES.open(encoding="utf-8")))
    problems = {}
    for name, spec in FIGURES.items():
        mine = [r for r in rows if r["name"] == name]
        if not mine:
            print(f"{name}: not in {PROFILES}", file=sys.stderr); continue
        bad = check(name, spec, mine)
        if name == "Midazolam":
            reread_markers(spec, mine)
        if bad:
            problems[name] = bad
    print()
    if problems:
        for n, b in problems.items():
            print("PROBLEM %s: %s" % (n, b))
        return 1
    print("Every committed curve point lies on ink in its own source figure.")
    print("That is NOT the same as verified: see this file's docstring for the")
    print("three series choices and the merged points a person still has to settle.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

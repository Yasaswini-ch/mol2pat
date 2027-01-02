"""Draw the architecture diagram the review deck needs.

assets/arch_proposed.png  - ours, whose difference is the calibration branch
                            fed by a split the predictor never sees.

The EXISTING system needs no drawing of ours: the base paper's own Figure 1
is that architecture, and the review deck reproduces it whole. See
assets/jia2025_fig1_workflow.LICENSE.txt - it is CC-BY-NC-ND, so it must
never be redrawn or annotated on top of.

Committed as a script rather than a drawing so the diagrams regenerate and
can be reused in the paper.  Run:  python scripts/32_make_architecture.py
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets"

DEEP, SEA, AMBER, RED = "#025E73", "#02A6A6", "#F2A81D", "#C1292E"
GREY, TINT, INK = "#5C7A89", "#EAF2F4", "#04252E"
GAP = 0.013          # breathing space so every arrowhead is visible


def box(ax, x, y, w, h, title, body=None, fill=TINT, edge=None, tc=INK,
        fs=11, bs=9):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.010,rounding_size=0.018",
        linewidth=1.5, edgecolor=edge or fill, facecolor=fill, zorder=2))
    if body:
        ax.text(x + w / 2, y + h * 0.70, title, ha="center", va="center",
                fontsize=fs, fontweight="bold", color=tc, zorder=3)
        ax.text(x + w / 2, y + h * 0.33, body, ha="center", va="center",
                fontsize=bs, color=tc, zorder=3, linespacing=1.5)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=fs, fontweight="bold", color=tc, zorder=3)


def arrow(ax, p, q, color=SEA, lw=2.0, ls="-"):
    ax.add_patch(FancyArrowPatch(
        p, q, arrowstyle="-|>", mutation_scale=16, linewidth=lw, color=color,
        zorder=4, linestyle=ls, shrinkA=0, shrinkB=0))


def line(ax, p, q, color=SEA, lw=2.0):
    ax.plot([p[0], q[0]], [p[1], q[1]], color=color, lw=lw, zorder=1,
            solid_capstyle="round")


def layer(ax, y, h, label, color):
    """A faint band with its name in a left gutter, clear of every box."""
    ax.add_patch(FancyBboxPatch(
        (0.018, y), 0.964, h, boxstyle="round,pad=0.003,rounding_size=0.012",
        linewidth=0, facecolor=color, alpha=0.32, zorder=0))
    ax.text(0.055, y + h / 2, label, ha="center", va="center", fontsize=9.2,
            fontweight="bold", color=GREY, rotation=90, zorder=1)


def canvas(w, h):
    fig, ax = plt.subplots(figsize=(w, h))
    ax.set_xlim(0, 1); ax.set_ylim(0, 1); ax.axis("off")
    fig.patch.set_facecolor("white")
    return fig, ax


# three columns, right of the gutter
X0, XW = 0.100, 0.875
CW = (XW - 2 * 0.030) / 3
XS = [X0, X0 + CW + 0.030, X0 + 2 * (CW + 0.030)]
CX = [x + CW / 2 for x in XS]


# ---------------------------------------------------------------- proposed
def proposed():
    fig, ax = canvas(13.2, 7.6)

    layer(ax, 0.775, 0.175, "DATA", "#CFE3E8")
    layer(ax, 0.550, 0.155, "SPLIT", "#DCE9EC")
    layer(ax, 0.295, 0.235, "MODEL + CALIBRATION", "#CFE8E3")
    layer(ax, 0.040, 0.235, "OUTPUT + EVALUATION", "#EFE2C8")

    # ---- data
    dy, dh = 0.800, 0.125
    for x, (t, b) in zip(XS, [
            ("Lombardo 2018", "1,283 human IV drugs\nvia PKSmart"),
            ("Standardise", "Salts, tautomers, InChIKey\ndrop above 900 Da"),
            ("Curated set", "1,218 drugs with\nboth CL and VDss")]):
        box(ax, x, dy, CW, dh, t, b, fill="white", edge="#A9C7D0")
    for i in (0, 1):
        arrow(ax, (XS[i] + CW + GAP, dy + dh / 2), (XS[i + 1] - GAP, dy + dh / 2), DEEP)

    # ---- fan out of the curated set into the three splits
    bus = 0.748
    line(ax, (CX[2], dy - GAP), (CX[2], bus), DEEP)
    line(ax, (CX[0], bus), (CX[2], bus), DEEP)
    sy, sh = 0.570, 0.115
    for cx in CX:
        arrow(ax, (cx, bus), (cx, sy + sh + GAP), DEEP)
    ax.text(0.5, bus + 0.016, "Bemis\u2013Murcko scaffold split  \u00B7  pairwise disjoint by "
            "InChIKey, asserted on every test run", ha="center", va="bottom",
            fontsize=9.2, color=GREY, style="italic")

    box(ax, XS[0], sy, CW, sh, "Train   852", "Fits the model",
        fill="white", edge="#A9C7D0")
    box(ax, XS[1], sy, CW, sh, "Calibrate   183", "NEVER trained on",
        fill="#FBE3E4", edge="#E59A9D", tc="#5C1416")
    box(ax, XS[2], sy, CW, sh, "Test   183", "Only ever measured on",
        fill="white", edge="#A9C7D0")

    # ---- model + calibration
    my, mh = 0.315, 0.140
    box(ax, XS[0], my, CW, mh, "Random forest",
        "500 trees, per target\nFingerprint, plus descriptors\nfor VDss", fill="white",
        edge="#8FC9C0", bs=8.6)
    box(ax, XS[1], my, CW, mh, "Conformal quantile",
        "\u2308(n+1)(1\u2212\u03B1)\u2309 \u00F7 n of the\ncalibration residuals\n\u2192 the band's half-width",
        fill="#E3F4EF", edge="#7FC4B4", tc="#04352C", bs=8.6)
    box(ax, XS[2], my, CW, mh, "Calibrated endpoint band",
        "AUC and Cmax \u2014 each depends\non ONE parameter, so the\ntransfer is exact", fill="#E3F4EF",
        edge="#7FC4B4", tc="#04352C", bs=8.6)
    arrow(ax, (CX[0], sy - GAP), (CX[0], my + mh + GAP), SEA)
    arrow(ax, (CX[1], sy - GAP), (CX[1], my + mh + GAP), RED)
    arrow(ax, (XS[0] + CW + GAP, my + mh * 0.5), (XS[1] - GAP, my + mh * 0.5), SEA)
    arrow(ax, (XS[1] + CW + GAP, my + mh * 0.5), (XS[2] - GAP, my + mh * 0.5), SEA)
    ax.text(CX[0] + 0.012, sy - 0.038, "CL, VDss  +  ensemble spread", ha="left",
            va="top", fontsize=8.8, color=GREY)

    # ---- output + evaluation
    oy, oh = 0.065, 0.140
    box(ax, XS[0], oy, CW, oh, "Simulator",
        "One-compartment IV curve\ncarrying the band, plus a\nseparate population band",
        fill="white", edge="#E3C78A", bs=8.6)
    box(ax, XS[1], oy, CW, oh, "Agent",
        "Reads the intervals and\ndeclines to rank drugs\nwhose bands overlap",
        fill="white", edge="#E3C78A", bs=8.6)
    box(ax, XS[2], oy, CW, oh, "Coverage measured",
        "Did the band deliver what\nit promised?  Measured\non the test split",
        fill="#FDF0D6", edge="#DDB15C", tc="#5C4200", bs=8.6)
    for cx, col in zip(CX, (AMBER, AMBER, AMBER)):
        arrow(ax, (cx, my - GAP), (cx, oy + oh + GAP), col)

    # test split skirts down the right-hand side to the evaluation box
    rx = 0.988
    line(ax, (XS[2] + CW + GAP * 0.4, sy + sh / 2), (rx, sy + sh / 2), GREY, 1.4)
    line(ax, (rx, sy + sh / 2), (rx, oy + oh / 2), GREY, 1.4)
    arrow(ax, (rx, oy + oh / 2), (XS[2] + CW + GAP * 0.4, oy + oh / 2), GREY, 1.4)

    ax.text(0.5, 0.988, "Proposed system  \u2014  the difference is the calibration branch",
            ha="center", va="top", fontsize=14, fontweight="bold", color=DEEP)
    ax.text(0.5, 0.030, "Population variability is simulated separately and never merged with the "
            "conformal band: one is measured and carries a coverage claim, the other is assumed "
            "and carries none.", ha="center", va="top", fontsize=9.2, color=GREY, style="italic")

    fig.tight_layout(pad=0.25)
    p = OUT / "arch_proposed.png"
    fig.savefig(p, dpi=200, facecolor="white"); plt.close(fig)
    return p


if __name__ == "__main__":
    from PIL import Image
    OUT.mkdir(exist_ok=True)
    for p in (proposed(),):
        print(f"  wrote {p.relative_to(ROOT)}  {Image.open(p).size}")

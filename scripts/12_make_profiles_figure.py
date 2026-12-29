"""Plot the curated evaluation curves: what we will score the model against.

    python scripts/12_make_profiles_figure.py

Writes `results/fig2_profiles.png` and `.pdf`.

This is the evaluation DATA, not a result. No prediction appears on it, and
none can until D-056 settles where an observed endpoint comes from. What it
shows is the three human IV curves curated so far, each with its dose,
cohort size and source, on the log concentration axis that pharmacokinetics
is read on.

**It plots `data/profiles/profiles.csv`**, the contract path named in
CLAUDE.md section 6. That file exists as of `8f09c3c`; this script read the
separate PILOT_*.csv copies until 28 Dec, which meant the figure and the
contract could drift apart without anything noticing. Each curve still
carries a stated limitation (D-047, D-049, D-054), and the figure says so
rather than implying a finished evaluation set.

Small multiples rather than one panel, because the three differ by three
orders of magnitude in concentration and by 36x in duration - overlaying
them would make the shape of the shortest unreadable. Each panel carries
one series and names it in the title, so colour is not asked to carry
identity and there is no legend.
"""
from __future__ import annotations

import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import pandas as pd  # noqa: E402

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from _report import GRID, INK, INK_SOFT, SURFACE  # noqa: E402

RESULTS = Path("results")
PROFILES = Path("data/profiles")
SERIES = "#257de0"

# Each curve's one-line limitation, from the decision that curated it. The
# figure carries these because a curve without its caveat invites a reader
# to assume it has none. Keyed by InChIKey, the only safe compound key.
CURVES_CSV = PROFILES / "profiles.csv"
CURVES = [
    ("DDLIGBOFAVUZHB-UHFFFAOYSA-N", "Midazolam",
     "Vossen 2007, PMC1853074", "semi-log source"),
    ("AOJJSUZBOXZQNB-TZSSRYMLSA-N", "Doxorubicin",
     "Villalobos 2020, PMC6997100", "semi-log source"),
    ("DCOPUUMXTXDBNB-UHFFFAOYSA-N", "Diclofenac",
     "Leuratti 2019, PMC6746683", "linear source - Cmax only (D-054)"),
]


def style(axis) -> None:
    axis.set_facecolor(SURFACE)
    axis.grid(True, color=GRID, lw=0.7, zorder=0)
    axis.set_axisbelow(True)
    for side in ("top", "right"):
        axis.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        axis.spines[side].set_color(GRID)
    axis.tick_params(colors=INK_SOFT, labelsize=8.5, length=3)


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    if not CURVES_CSV.exists():
        print(f"missing {CURVES_CSV}")
        return 1
    curves = pd.read_csv(CURVES_CSV)
    frames = []
    for key, name, source, caveat in CURVES:
        curve = curves[curves["inchikey"] == key].sort_values("time_h")
        if curve.empty:
            print(f"missing {name} ({key}) in {CURVES_CSV} - skipping")
            continue
        frames.append((curve, name, source, caveat))
    if not frames:
        print("no curated profiles found")
        return 1

    fig, axes = plt.subplots(1, len(frames), figsize=(10.6, 3.9))
    axes = [axes] if len(frames) == 1 else list(axes)

    for axis, (curve, name, source, caveat) in zip(axes, frames):
        time = curve["time_h"].to_numpy(float)
        conc = curve["conc_ng_ml"].to_numpy(float)
        axis.semilogy(time, conc, color=SERIES, lw=1.6, zorder=3)
        axis.plot(time, conc, "o", ms=4.2, color=SERIES, zorder=4,
                  markeredgecolor=SURFACE, markeredgewidth=1.0)
        style(axis)
        axis.set_title(name, fontsize=10.5, color=INK, pad=9, loc="left")
        axis.set_xlabel("time (h)", fontsize=9, color=INK_SOFT)
        dose = float(curve["dose_mg_kg"].iloc[0])
        axis.text(
            0.97, 0.95,
            f"{dose:g} mg/kg\n{len(curve)} points\n{source}\n{caveat}",
            transform=axis.transAxes, ha="right", va="top",
            fontsize=7.4, color=INK_SOFT, linespacing=1.55,
        )

    axes[0].set_ylabel("plasma concentration (ng/mL)", fontsize=9,
                       color=INK_SOFT)
    fig.text(
        0.008, 0.015,
        "Curated human IV curves, digitised by eye from published figures, "
        "read from data/profiles/profiles.csv. Each carries a stated "
        "limitation. No prediction is shown.",
        fontsize=7.4, color=INK_SOFT,
    )
    fig.tight_layout(rect=(0, 0.055, 1, 1))
    RESULTS.mkdir(exist_ok=True)
    for suffix in ("png", "pdf"):
        out = RESULTS / f"fig2_profiles.{suffix}"
        fig.savefig(out, dpi=220 if suffix == "png" else None,
                    facecolor=SURFACE)
        print(f"wrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

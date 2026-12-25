"""Shared reporting helpers for the results and study scripts.

Not part of `mol2pat`. This is presentation code: it must never be the only
place a number is computed, and it defines no metric of its own. Accuracy
comes from `predict.evaluate_baseline` (which uses `mol2pat.evaluate` for
the fold-error metrics) and coverage from `mol2pat.conformal`.

The one piece of statistics here is `wilson`, which is about how precisely
a proportion is known rather than about PK, and is tested in
`tests/test_results_figure.py`.
"""
from __future__ import annotations

import subprocess
from pathlib import Path

import numpy as np
import pandas as pd

from mol2pat.conformal import conformal_quantile, coverage_curve
from mol2pat.data import SPLITS, SPLITS_BALANCED
from mol2pat.predict import TARGET_COLUMNS, TARGETS, evaluate_baseline, predict_batch

ALPHAS = (0.05, 0.1, 0.2, 0.3)

#: The split variants that can be reported on. `data/splits/` is the frozen
#: one (D-013); the balanced one is the D-021 experiment. Which the project
#: ADOPTS is D-020's open question and P1's call - reporting on one here
#: does not decide it.
VARIANTS = {
    "v1 frozen": (SPLITS, Path("models/baseline_rf.joblib")),
    "v2 balanced": (
        SPLITS_BALANCED,
        Path("models/baseline_rf_splits_scaffold_balanced.joblib"),
    ),
}

ENDPOINT = {"cl": "AUC(0\u2192\u221e)", "vdss": "Cmax(bolus)"}
LABEL = {"cl": "Clearance", "vdss": "VDss"}

# Validated categorical slots 1 and 2 on a light surface, with the system's
# text inks. Orange is below 3:1 on white, so the relief rule applies:
# series carry direct labels, never colour alone.
SERIES_COLOUR = {"v1 frozen": "#257de0", "v2 balanced": "#f47230"}
INK = "#191919"
INK_SOFT = "#666666"
GRID = "#e4e4e4"
SURFACE = "#ffffff"

X_LO, X_HI, Y_LO, Y_HI = 0.66, 0.99, 0.60, 1.02


def wilson(successes: int, n: int, z: float = 1.96) -> tuple[float, float]:
    """Wilson 95% interval for a proportion.

    Needed because n is only ~183. A coverage estimate from 183 compounds
    carries about +/-4 points of sampling error, the same size as the
    effects being discussed, so it is always shown rather than implied.
    """
    if n == 0:
        return (float("nan"), float("nan"))
    p = successes / n
    denominator = 1.0 + z**2 / n
    centre = (p + z**2 / (2 * n)) / denominator
    half = (z / denominator) * np.sqrt(p * (1 - p) / n + z**2 / (4 * n**2))
    return (max(0.0, centre - half), min(1.0, centre + half))


def residuals(split_path: Path, model_path: Path, target: str) -> np.ndarray:
    """Absolute log10 residuals of the fitted model on one split file."""
    frame = pd.read_csv(split_path)
    batch = predict_batch(frame["smiles"], str(model_path))
    observed = frame[TARGET_COLUMNS[target]].to_numpy(float)
    point = batch[target]["point"]
    ok = np.isfinite(point)
    return np.abs(point[ok] - observed[ok])


def collect(name: str) -> dict:
    """Accuracy and coverage for one split variant.

    The model is fitted on train. `calib.csv` supplies calibration
    residuals only and is never fitted on (I-4).
    """
    splits, model = VARIANTS[name]
    if not model.exists():
        raise SystemExit(
            f"{model} not found - fit it first:\n"
            f"  python scripts/07_fit_baseline.py {splits}"
        )
    accuracy = evaluate_baseline(
        test_csv=str(splits / "test.csv"), model_path=str(model)
    )
    coverage = {}
    for target in TARGETS:
        cal = residuals(splits / "calib.csv", model, target)
        test = residuals(splits / "test.csv", model, target)
        rows = []
        for alpha, nominal, empirical in coverage_curve(cal, test, ALPHAS):
            q = conformal_quantile(cal, alpha)
            lo, hi = wilson(int(round(empirical * test.size)), test.size)
            rows.append(
                {
                    "nominal": nominal,
                    "empirical": empirical,
                    "ci_lo": lo,
                    "ci_hi": hi,
                    "half_width_log10": q,
                    "fold_either_side": 10.0**q,
                    "n": test.size,
                }
            )
        coverage[target] = rows
    return {"accuracy": accuracy, "coverage": coverage, "splits": splits}


def style_calibration_axis(axis, target: str) -> None:
    """The shared frame of a calibration panel: diagonal, shading, ticks."""
    axis.set_facecolor(SURFACE)
    edge = (X_LO, X_HI)
    # The diagonal is the reference, so it stays recessive. Drawn across the
    # full axis so neither it nor the shading stops short of the edge.
    axis.plot(edge, edge, color=INK_SOFT, lw=1.0, ls=(0, (4, 3)), zorder=1)
    axis.fill_between(edge, edge, Y_LO, color="#f6f6f6", zorder=0)
    axis.text(
        X_HI - 0.004, Y_LO + 0.008, "interval over-promises",
        ha="right", va="bottom", fontsize=7.5, color=INK_SOFT, style="italic",
    )
    axis.set_title(
        f"{LABEL[target]}  \u2192  {ENDPOINT[target]}",
        fontsize=10.5, color=INK, pad=9,
    )
    axis.set_xlabel("nominal coverage", fontsize=9, color=INK_SOFT)
    axis.set_xlim(X_LO, X_HI)
    axis.set_ylim(Y_LO, Y_HI)
    axis.set_xticks([0.70, 0.80, 0.90, 0.95])
    axis.set_yticks([0.60, 0.70, 0.80, 0.90, 1.00])
    axis.xaxis.set_major_formatter(lambda v, _: f"{v:.0%}")
    axis.yaxis.set_major_formatter(lambda v, _: f"{v:.0%}")
    axis.grid(True, color=GRID, lw=0.7, zorder=0)
    axis.set_axisbelow(True)
    for side in ("top", "right"):
        axis.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        axis.spines[side].set_color(GRID)
    axis.tick_params(colors=INK_SOFT, labelsize=8.5, length=3)


def plot_coverage_series(axis, rows, colour: str) -> None:
    """One calibration series with its Wilson intervals."""
    nominal = [r["nominal"] for r in rows]
    empirical = [r["empirical"] for r in rows]
    lower = [r["empirical"] - r["ci_lo"] for r in rows]
    upper = [r["ci_hi"] - r["empirical"] for r in rows]
    axis.errorbar(
        nominal, empirical, yerr=[lower, upper],
        color=colour, lw=2.0, marker="o", markersize=5.5,
        markeredgecolor=SURFACE, markeredgewidth=1.4,
        capsize=2.5, elinewidth=1.2, zorder=3,
    )


def direct_label(axis, x, y, text: str, above: bool) -> None:
    """A label on the mark itself, so identity never rests on colour."""
    axis.annotate(
        text, xy=(x, y), xytext=(0, 13 if above else -15),
        textcoords="offset points", fontsize=8.5, color=INK,
        va="center", ha="center",
        bbox=dict(boxstyle="round,pad=0.18", fc=SURFACE, ec="none", alpha=0.85),
    )


#: Directories these scripts generate. Excluded from the dirty check: a
#: generated file being new or changed says nothing about whether the CODE
#: that produced the numbers is committed, which is what section 8 asks.
GENERATED = ("results", "studies")


def provenance(output_dir: Path | None = None,
               depends_on: tuple[str, ...] | None = None) -> tuple[str, bool]:
    """The commit that produced a result, and whether its inputs were dirty.

    CLAUDE.md section 8: a number without a hash is not a result.

    `depends_on`, when given, names the paths whose state can change this
    result's numbers - its own script, the modules it imports, the data and
    models it reads. Left out, the whole tree is checked, which is the safe
    default and stays the behaviour for every caller that does not opt in.

    **Why a study may narrow it (D-061).** The default marks a result dirty
    when ANY file in the repository is uncommitted, including work that
    cannot reach it - a frontend bundle, another member's half-finished
    script. On a four-person repository that is most of the time, so no study
    could ever be stamped while anyone was mid-change, and the rule that
    makes a hash mean something would instead stop results existing.

    Narrowing it is more precise, not weaker: the hash still names the whole
    snapshot, and the flag now answers the question it was always meant to -
    is anything that FEEDS this number uncommitted. A study that narrows it
    must name its inputs honestly; the list is in the script, in the open,
    and if it omits a real input the flag lies, so review it as carefully as
    the numbers.
    """
    commit = subprocess.run(
        ["git", "rev-parse", "--short", "HEAD"], capture_output=True, text=True
    ).stdout.strip() or "UNKNOWN"
    paths = list(depends_on) if depends_on else ["."]
    dirty = bool(
        subprocess.run(
            ["git", "status", "--porcelain", "--"] + paths
            + [f":(exclude){d}" for d in GENERATED],
            capture_output=True, text=True,
        ).stdout.strip()
    )
    return commit, dirty


def accuracy_rows(name: str, data: dict) -> list[dict]:
    rows = []
    for target in TARGETS:
        r = data["accuracy"][target]
        rows.append(
            {
                "split": name,
                "target": LABEL[target],
                "n": r["n"],
                "R2 (log10)": round(r["r2_log10"], 3),
                "RMSE (log10)": round(r["rmse_log10"], 3),
                "GMFE": round(r["gmfe"], 2),
                "AFE": round(r["afe"], 2),
                "within 2-fold": f"{r['within_2fold']:.1%}",
                "within 3-fold": f"{r['within_3fold']:.1%}",
            }
        )
    return rows


def coverage_rows(name: str, data: dict) -> list[dict]:
    rows = []
    for target in TARGETS:
        for r in data["coverage"][target]:
            rows.append(
                {
                    "split": name,
                    "endpoint": ENDPOINT[target],
                    "nominal": f"{r['nominal']:.0%}",
                    "empirical": f"{r['empirical']:.1%}",
                    "95% CI": f"{r['ci_lo']:.1%} - {r['ci_hi']:.1%}",
                    "gap (pts)": round((r["empirical"] - r["nominal"]) * 100, 1),
                    "half-width (log10)": round(r["half_width_log10"], 3),
                    "fold either side": f"{r['fold_either_side']:.1f}x",
                    "n": r["n"],
                }
            )
    return rows


def write_tables(output_dir: Path, stem: str, frame: pd.DataFrame) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    frame.to_csv(output_dir / f"{stem}.csv", index=False)
    (output_dir / f"{stem}.md").write_text(
        frame.to_markdown(index=False), encoding="utf-8"
    )

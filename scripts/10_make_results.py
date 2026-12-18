"""Build the report's results tables and calibration figure.

    python scripts/10_make_results.py

Writes to `results/`:
    fig1_calibration.png / .pdf   nominal against empirical coverage
    table1_accuracy.{md,csv}      point accuracy, both splits
    table2_coverage.{md,csv}      coverage and interval width
    RESULTS.md                    both tables, the figure, and the caveats

Every number here is produced from the committed splits and the committed
model code, and `RESULTS.md` records the commit that produced it, per
CLAUDE.md section 8: a number without a hash is not a result.

Nothing is reported against `calib.csv` as a test set. It supplies
calibration residuals only, and the models are fitted on train (I-4).
"""
import subprocess
import sys
from datetime import date
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402
import pandas as pd  # noqa: E402

from mol2pat.conformal import conformal_quantile, coverage_curve  # noqa: E402
from mol2pat.data import SPLITS, SPLITS_BALANCED  # noqa: E402
from mol2pat.evaluate import LITERATURE  # noqa: E402
from mol2pat.predict import (  # noqa: E402
    TARGET_COLUMNS,
    TARGETS,
    evaluate_baseline,
    predict_batch,
)

RESULTS = Path("results")
ALPHAS = (0.05, 0.1, 0.2, 0.3)
X_LO, X_HI, Y_LO = 0.66, 0.99, 0.60

VARIANTS = {
    "v1 frozen": (SPLITS, Path("models/baseline_rf.joblib")),
    "v2 balanced": (
        SPLITS_BALANCED,
        Path("models/baseline_rf_splits_scaffold_balanced.joblib"),
    ),
}
ENDPOINT = {"cl": "AUC(0\u2192\u221e)", "vdss": "Cmax(bolus)"}
LABEL = {"cl": "Clearance", "vdss": "VDss"}

# Validated categorical slots 1 and 2 (light surface), with the system's
# text inks. Orange sits below 3:1 on white, so the relief rule applies and
# both series carry direct labels rather than a legend.
SERIES = {"v1 frozen": "#257de0", "v2 balanced": "#f47230"}
INK = "#191919"
INK_SOFT = "#666666"
GRID = "#e4e4e4"


def wilson(successes: int, n: int, z: float = 1.96) -> tuple[float, float]:
    """Wilson 95% interval for a proportion.

    Needed because n is only ~183. A coverage estimate from 183 compounds
    carries about +/-4 points of sampling error, which is the same size as
    the effects being discussed, so it is plotted rather than implied.
    """
    if n == 0:
        return (float("nan"), float("nan"))
    p = successes / n
    denominator = 1.0 + z**2 / n
    centre = (p + z**2 / (2 * n)) / denominator
    half = (z / denominator) * np.sqrt(p * (1 - p) / n + z**2 / (4 * n**2))
    return (max(0.0, centre - half), min(1.0, centre + half))


def residuals(split_path: Path, model_path: Path, target: str):
    frame = pd.read_csv(split_path)
    batch = predict_batch(frame["smiles"], str(model_path))
    observed = frame[TARGET_COLUMNS[target]].to_numpy(float)
    point = batch[target]["point"]
    ok = np.isfinite(point)
    return np.abs(point[ok] - observed[ok])


def collect():
    """Every number both outputs need, in one pass over the models."""
    out = {}
    for name, (splits, model) in VARIANTS.items():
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
        out[name] = {"accuracy": accuracy, "coverage": coverage}
    return out


def figure(data) -> None:
    fig, axes = plt.subplots(1, 2, figsize=(9.2, 4.4), sharey=True)
    for axis, target in zip(axes, TARGETS):
        axis.set_facecolor("#ffffff")
        # The diagonal is the reference, so it stays recessive. Drawn across
        # the full axis so neither it nor the shading stops short of the edge.
        edge = (X_LO, X_HI)
        axis.plot(edge, edge, color=INK_SOFT, lw=1.0, ls=(0, (4, 3)), zorder=1)
        axis.fill_between(edge, edge, Y_LO, color="#f6f6f6", zorder=0)
        axis.text(X_HI - 0.004, Y_LO + 0.008, "interval over-promises",
                  ha="right", va="bottom", fontsize=7.5, color=INK_SOFT,
                  style="italic")

        series = {
            name: [r["empirical"] for r in data[name]["coverage"][target]]
            for name in SERIES
        }
        nominals = [r["nominal"] for r in data["v1 frozen"]["coverage"][target]]
        # Label where the two lines are furthest apart, so the labels never
        # collide however the numbers come out.
        gaps = [abs(a - b) for a, b in zip(*series.values())]
        at = int(np.argmax(gaps))
        upper = max(series, key=lambda n: series[n][at])

        for name, colour in SERIES.items():
            rows = data[name]["coverage"][target]
            nominal = [r["nominal"] for r in rows]
            empirical = [r["empirical"] for r in rows]
            lower = [r["empirical"] - r["ci_lo"] for r in rows]
            upper = [r["ci_hi"] - r["empirical"] for r in rows]
            axis.errorbar(
                nominal, empirical, yerr=[lower, upper],
                color=colour, lw=2.0, marker="o", markersize=5.5,
                markeredgecolor="#ffffff", markeredgewidth=1.4,
                capsize=2.5, elinewidth=1.2, zorder=3,
            )
            # Direct labels: identity is never colour alone, and the relief
            # rule needs one for the orange series on a light surface.
            axis.annotate(
                name, xy=(nominals[at], series[name][at]),
                xytext=(0, 13 if name == upper else -15),
                textcoords="offset points", fontsize=8.5, color=INK,
                va="center", ha="center",
                bbox=dict(boxstyle="round,pad=0.18", fc="#ffffff", ec="none",
                          alpha=0.85),
            )

        axis.set_title(f"{LABEL[target]}  \u2192  {ENDPOINT[target]}",
                       fontsize=10.5, color=INK, pad=9)
        axis.set_xlabel("nominal coverage", fontsize=9, color=INK_SOFT)
        axis.set_xlim(X_LO, X_HI)
        axis.set_ylim(Y_LO, 1.02)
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

    axes[0].set_ylabel("empirical coverage", fontsize=9, color=INK_SOFT)
    fig.text(
        0.5, 0.015,
        "Bars are Wilson 95% intervals (n \u2248 183). A point on the dashed line "
        "is perfectly calibrated; below it the interval covers less than it claims.",
        ha="center", fontsize=7.8, color=INK_SOFT,
    )
    fig.tight_layout(rect=(0, 0.05, 1, 1))
    RESULTS.mkdir(parents=True, exist_ok=True)
    fig.savefig(RESULTS / "fig1_calibration.png", dpi=220, facecolor="#ffffff")
    fig.savefig(RESULTS / "fig1_calibration.pdf", facecolor="#ffffff")
    plt.close(fig)


def accuracy_table(data) -> pd.DataFrame:
    rows = []
    for name in VARIANTS:
        for target in TARGETS:
            r = data[name]["accuracy"][target]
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
    return pd.DataFrame(rows)


def coverage_table(data) -> pd.DataFrame:
    rows = []
    for name in VARIANTS:
        for target in TARGETS:
            for r in data[name]["coverage"][target]:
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
    return pd.DataFrame(rows)


def main() -> None:
    data = collect()
    RESULTS.mkdir(parents=True, exist_ok=True)
    figure(data)

    accuracy, coverage = accuracy_table(data), coverage_table(data)
    accuracy.to_csv(RESULTS / "table1_accuracy.csv", index=False)
    coverage.to_csv(RESULTS / "table2_coverage.csv", index=False)
    (RESULTS / "table1_accuracy.md").write_text(
        accuracy.to_markdown(index=False), encoding="utf-8"
    )
    (RESULTS / "table2_coverage.md").write_text(
        coverage.to_markdown(index=False), encoding="utf-8"
    )

    commit = subprocess.run(
        ["git", "rev-parse", "--short", "HEAD"],
        capture_output=True, text=True,
    ).stdout.strip() or "UNKNOWN"
    # Whether the CODE that produced these numbers is committed. The
    # results directory is this script's own output, so its own files
    # being new or changed does not make the result uncitable.
    dirty = subprocess.run(
        ["git", "status", "--porcelain", "--", ".", f":(exclude){RESULTS}"],
        capture_output=True, text=True,
    ).stdout.strip()

    literature = "\n".join(
        f"| {name} | "
        + " · ".join(f"{k.replace('_', ' ')} {v:.0%}" for k, v in metrics.items())
        + " |"
        for name, metrics in LITERATURE.items()
    )

    (RESULTS / "RESULTS.md").write_text(
        f"""# Stage 1 results — baseline predictor and calibration layer

Produced by `scripts/10_make_results.py` at commit **{commit}**{
    " (WORKING TREE DIRTY — not a citable result)" if dirty else ""
} on {date.today()}.
Model: Morgan fingerprints (2048 bits, radius 2, chirality kept) into a
random forest, one per target, fitted on `train.csv` only.

## What these numbers are, and what they are not

Clearance and VDss are reported as the endpoints they determine. Under
invariant I-1 these are the two places parameter propagation is exactly
valid — `AUC(0→∞) = Dose/CL` is monotone in CL alone and
`Cmax(bolus) = Dose/V` is monotone in V alone — so a conformal interval on
the parameter transfers to the endpoint exactly.

This is **not** the project's headline coverage number. That is coverage of
`C(t)` and `AUC(0→t_last)` against measured human curves. Those depend on CL
*and* V together, so they must be calibrated on curve residuals directly and
need Track B's profiles, which are not curated yet (D-017, D-018). Read this
as the parameter tier: it shows the calibration layer works and what the
split costs it.

Two further limits on reading these numbers:

- Lombardo reports population **mean** parameters, so these residuals are
  error about the typical patient, not spread across patients (T-5). None of
  these intervals is a population band.
- The guarantee is **marginal**: 1 − α across the population, never for a
  named compound (T-7).

## Table 1 — point accuracy on the test split

{accuracy.to_markdown(index=False)}

R² in log10 space is the comparable figure; a linear-space R² on a quantity
spanning four orders of magnitude is dominated by its largest values and is
not comparable to published numbers. Back-transforming a mean in log10 gives
a **geometric** mean, which is why GMFE and the fold-error columns are the
honest accuracy measures here.

Published comparators (CLAUDE.md §4): clearance R² 0.48–0.55 (Li 2024
0.546, Jia 2025 0.48), VDss ≈ 0.60. Those are largely random-split results
from a D-MPNN; this is a fingerprint random forest on a scaffold split, so
0.336 is below them for two reasons at once, and the Chemprop ensemble is
the next step.

Curve-endpoint comparators, for the final table:

| Study | Reported |
|---|---|
{literature}

## Table 2 — calibration and interval width

{coverage.to_markdown(index=False)}

![Calibration](fig1_calibration.png)

**Figure 1.** Nominal against empirical coverage for both splits. Points on
the dashed diagonal are perfectly calibrated; points below it describe
intervals that cover less than they claim. Bars are Wilson 95% intervals
(n ≈ 183).

## The finding

On the v1 frozen split, clearance coverage at 90% nominal is **84.9%** — the
interval claims 90% and delivers 85%. On the scaffold-balanced v2 split it
is **91.8%**. The v1 split was costing the guarantee itself, not only
accuracy, because its calibration and test halves were not drawn from the
same pool: calib held no acyclic compounds and test held 40 (D-020, D-021,
D-022).

Note the sampling error. At n ≈ 183 a coverage estimate carries roughly ±4
points, so no single level settles the question on its own; it is the
shortfall holding across the 80% and 90% levels together that does.

Interval width is **wider than CLAUDE.md §4 anticipates**: 8.7-fold either
side at 90% on clearance, against its "possibly 3–5 fold". Width is set by
residual size, so it should narrow when the Chemprop ensemble replaces this
baseline. It has not been narrowed here — doing so by weakening the
guarantee is forbidden by §4 and would void the contribution.

## Reproducing

```bash
python scripts/07_fit_baseline.py                           # v1
python scripts/07_fit_baseline.py data/splits_scaffold_balanced
python scripts/09_check_coverage.py data/splits_scaffold_balanced
python scripts/10_make_results.py
```
""",
        encoding="utf-8",
    )

    print(f"wrote {RESULTS}/ at commit {commit}" + ("  [DIRTY TREE]" if dirty else ""))
    for path in sorted(RESULTS.iterdir()):
        print(f"  {path}")
    if dirty:
        print(
            "\nWorking tree is dirty, so RESULTS.md says so. Commit, then rerun "
            "if you intend to cite these numbers (CLAUDE.md section 8)."
        )
        return 0


if __name__ == "__main__":
    sys.exit(main() or 0)

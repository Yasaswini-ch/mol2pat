"""Build the paper's headline results: one split, both endpoints.

    python scripts/10_make_results.py                 # v2 balanced (default)
    python scripts/10_make_results.py "v1 frozen"

Writes to `results/`:
    fig1_calibration.png / .pdf   nominal against empirical coverage
    table1_accuracy.{md,csv}      point accuracy on the test split
    table2_coverage.{md,csv}      coverage and interval width
    RESULTS.md                    both tables, the figure, and the caveats

Comparisons BETWEEN splits are not here. They are a methods study and live
in `studies/split_degeneracy/`, built by `scripts/11_make_split_study.py`.
This file reports the pipeline as the paper will present it, on one split.

WHICH SPLIT. The default is the scaffold-balanced split, which has been
the project's split of record since 19 Dec 2026 (D-026), because on the
superseded v1 the calibration layer does not hold at 90% on clearance
(D-022). RESULTS.md names the split it used on its first line so a table
can never travel without it. Pass another split to report on it instead;
the first line will say so.

Every number is produced from the committed splits and committed model
code, and RESULTS.md records the commit, per CLAUDE.md section 8.
"""
import sys
from datetime import date
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import pandas as pd  # noqa: E402

from _report import (  # noqa: E402
    INK,
    INK_SOFT,
    X_LO,
    Y_HI,
    SERIES_COLOUR,
    SURFACE,
    VARIANTS,
    accuracy_rows,
    collect,
    coverage_rows,
    plot_coverage_series,
    provenance,
    style_calibration_axis,
    write_tables,
)
from mol2pat.evaluate import LITERATURE  # noqa: E402
from mol2pat.predict import TARGETS  # noqa: E402

RESULTS = Path("results")
DEFAULT_SPLIT = "v2 balanced"


def figure(name: str, data: dict) -> None:
    fig, axes = plt.subplots(1, 2, figsize=(9.2, 4.4), sharey=True)
    colour = SERIES_COLOUR[name]
    for axis, target in zip(axes, TARGETS):
        style_calibration_axis(axis, target)
        rows = data["coverage"][target]
        plot_coverage_series(axis, rows, colour)
        # One series, so no legend and no identity label. Call out the 90%
        # level, which is the one the project reports, in the panel's empty
        # upper-left rather than on the mark, where it would sit on the line.
        at90 = next(r for r in rows if round(r["nominal"], 2) == 0.90)
        axis.text(
            X_LO + 0.012, Y_HI - 0.02,
            f"at 90% nominal: {at90['empirical']:.1%}\n"
            f"95% CI {at90['ci_lo']:.1%}\u2013{at90['ci_hi']:.1%}",
            ha="left", va="top", fontsize=8.5, color=INK, linespacing=1.5,
        )
    axes[0].set_ylabel("empirical coverage", fontsize=9, color=INK_SOFT)
    fig.text(
        0.5, 0.015,
        f"Split: {name}. Bars are Wilson 95% intervals (n = "
        f"{data['coverage']['cl'][0]['n']}). A point on the dashed line is "
        f"perfectly calibrated; below it the interval covers less than it claims.",
        ha="center", fontsize=7.8, color=INK_SOFT,
    )
    fig.tight_layout(rect=(0, 0.05, 1, 1))
    RESULTS.mkdir(parents=True, exist_ok=True)
    fig.savefig(RESULTS / "fig1_calibration.png", dpi=220, facecolor=SURFACE)
    fig.savefig(RESULTS / "fig1_calibration.pdf", facecolor=SURFACE)
    plt.close(fig)


def main() -> int:
    name = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_SPLIT
    if name not in VARIANTS:
        raise SystemExit(f"unknown split {name!r}; choose from {list(VARIANTS)}")

    data = collect(name)
    figure(name, data)

    accuracy = pd.DataFrame(accuracy_rows(name, data)).drop(columns="split")
    coverage = pd.DataFrame(coverage_rows(name, data)).drop(columns="split")
    write_tables(RESULTS, "table1_accuracy", accuracy)
    write_tables(RESULTS, "table2_coverage", coverage)

    commit, dirty = provenance(RESULTS)
    literature = "\n".join(
        f"| {study} | "
        + " \u00b7 ".join(f"{k.replace('_', ' ')} {v:.0%}" for k, v in metrics.items())
        + " |"
        for study, metrics in LITERATURE.items()
    )
    cl90 = next(r for r in data["coverage"]["cl"] if round(r["nominal"], 2) == 0.90)

    (RESULTS / "RESULTS.md").write_text(
        f"""# Stage 1 results \u2014 baseline predictor and calibration layer

**Split: {name}** (`data/{Path(data['splits']).name}`) \u00b7 produced by
`scripts/10_make_results.py` at commit **{commit}**{
    " \u00b7 WORKING TREE DIRTY \u2014 not a citable result" if dirty else ""
} on {date.today()}.

Model: Morgan fingerprints (2048 bits, radius 2, chirality kept) into a
random forest, one per target, fitted on `train.csv` only. `calib.csv`
supplies calibration residuals and is never fitted on (I-4).

This is the project's split of record, adopted 19 Dec 2026 (D-026), and the
contract in CLAUDE.md \u00a76 points at it. The superseded v1 split stays in the
repository, frozen, and the numbers reported against it stay attached to it.
Why {name} is reported rather than that one is the subject of
`studies/split_degeneracy/`, and the decision is argued in `documents/notes/D-020-NOTE.md`.

## What these numbers are, and what they are not

Clearance and VDss are reported as the endpoints they determine. Under
invariant I-1 these are the two places parameter propagation is exactly
valid \u2014 `AUC(0\u2192\u221e) = Dose/CL` is monotone in CL alone and
`Cmax(bolus) = Dose/V` is monotone in V alone \u2014 so a conformal interval on
the parameter transfers to the endpoint exactly.

This is **not** the project's headline coverage number. That is coverage of
`C(t)` and `AUC(0\u2192t_last)` against measured human curves. Those depend on CL
*and* V together, so they must be calibrated on curve residuals directly and
need Track B's profiles, which are not curated yet (D-017, D-018). Read this
as the parameter tier: it shows the calibration layer works.

Two further limits on reading these numbers:

- Lombardo reports population **mean** parameters, so these residuals are
  error about the typical patient, not spread across patients (T-5). None of
  these intervals is a population band.
- The guarantee is **marginal**: 1 \u2212 alpha across the population, never for a
  named compound (T-7).

## Table 1 \u2014 point accuracy on the test split

{accuracy.to_markdown(index=False)}

R\u00b2 in log10 space is the comparable figure; a linear-space R\u00b2 on a quantity
spanning four orders of magnitude is dominated by its largest values and is
not comparable to published numbers. Back-transforming a mean in log10 gives
a **geometric** mean, which is why GMFE and the fold-error columns are the
honest accuracy measures here.

Published comparators (CLAUDE.md \u00a74): clearance R\u00b2 0.48\u20130.55 (Li 2024
0.546, Jia 2025 0.48), VDss \u2248 0.60. Those are largely random-split results
from a D-MPNN; this is a fingerprint random forest on a scaffold split, so
it sits below them for two reasons at once, and the Chemprop ensemble is
the next step.

Curve-endpoint comparators, for the final table:

| Study | Reported |
|---|---|
{literature}

## Table 2 \u2014 calibration and interval width

{coverage.to_markdown(index=False)}

![Calibration](fig1_calibration.png)

**Figure 1.** Nominal against empirical coverage. Points on the dashed
diagonal are perfectly calibrated; points below it describe intervals that
cover less than they claim. Bars are Wilson 95% intervals.

## Reading the result

Clearance coverage at 90% nominal is **{cl90['empirical']:.1%}**
(95% CI {cl90['ci_lo']:.1%}\u2013{cl90['ci_hi']:.1%}, n = {cl90['n']}). At this n a
coverage estimate carries roughly \u00b14 points, so no single level settles
calibration on its own \u2014 read the levels together.

Interval width is **wider than CLAUDE.md \u00a74 anticipates**:
{cl90['fold_either_side']:.1f}-fold either side at 90% on clearance, against its
"possibly 3\u20135 fold". Width is set by residual size, so it should narrow when
the Chemprop ensemble replaces this baseline. It has not been narrowed here
\u2014 doing so by weakening the guarantee is forbidden by \u00a74 and would void the
contribution.

## Reproducing

```bash
python scripts/07_fit_baseline.py data/splits_scaffold_balanced
python scripts/10_make_results.py "{name}"
```
""",
        encoding="utf-8",
    )

    print(f"wrote {RESULTS}/ for {name} at commit {commit}"
          + ("  [DIRTY TREE]" if dirty else ""))
    for path in sorted(RESULTS.iterdir()):
        print(f"  {path}")
    if dirty:
        print("\nTree is dirty, so RESULTS.md says so. Commit, then rerun to cite.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

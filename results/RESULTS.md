# Stage 1 results — baseline predictor and calibration layer

**Split: v2 balanced** (`data/splits_scaffold_balanced`) · produced by
`scripts/10_make_results.py` at commit **50b1614** · WORKING TREE DIRTY — not a citable result on 2026-12-21.

Model: Morgan fingerprints (2048 bits, radius 2, chirality kept) into a
random forest, one per target, fitted on `train.csv` only. `calib.csv`
supplies calibration residuals and is never fitted on (I-4).

This is the project's split of record, adopted 19 Dec 2026 (D-026), and the
contract in CLAUDE.md §6 points at it. The superseded v1 split stays in the
repository, frozen, and the numbers reported against it stay attached to it.
Why v2 balanced is reported rather than that one is the subject of
`studies/split_degeneracy/`, and the decision is argued in `D-020-NOTE.md`.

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
as the parameter tier: it shows the calibration layer works.

Two further limits on reading these numbers:

- Lombardo reports population **mean** parameters, so these residuals are
  error about the typical patient, not spread across patients (T-5). None of
  these intervals is a population band.
- The guarantee is **marginal**: 1 − alpha across the population, never for a
  named compound (T-7).

## Table 1 — point accuracy on the test split

| target    |   n |   R2 (log10) |   RMSE (log10) |   GMFE |   AFE | within 2-fold   | within 3-fold   |
|:----------|----:|-------------:|---------------:|-------:|------:|:----------------|:----------------|
| Clearance | 183 |        0.336 |          0.531 |   2.48 |  0.96 | 50.3%           | 67.8%           |
| VDss      | 183 |        0.503 |          0.453 |   2.22 |  0.87 | 56.8%           | 71.6%           |

R² in log10 space is the comparable figure; a linear-space R² on a quantity
spanning four orders of magnitude is dominated by its largest values and is
not comparable to published numbers. Back-transforming a mean in log10 gives
a **geometric** mean, which is why GMFE and the fold-error columns are the
honest accuracy measures here.

Published comparators (CLAUDE.md §4): clearance R² 0.48–0.55 (Li 2024
0.546, Jia 2025 0.48), VDss ≈ 0.60. Those are largely random-split results
from a D-MPNN; this is a fingerprint random forest on a scaffold split, so
it sits below them for two reasons at once, and the Chemprop ensemble is
the next step.

Curve-endpoint comparators, for the final table:

| Study | Reported |
|---|---|
| Jia 2025 hierarchical ML | auc within 2fold 60% · auc within 5fold 92% |
| Jia 2025 hybrid PBPK | auc within 2fold 43% · auc within 5fold 80% |
| Li 2024 ML-PBPK | auc within 2fold 65% · auc within 3fold 82% |
| Geci 2024 best free (PO) | auc within 2fold 39% · auc within 5fold 66% |
| Jost 2026 CMT-PINN (rat) | conc within 2fold 66% · conc within 3fold 84% |

## Table 2 — calibration and interval width

| endpoint    | nominal   | empirical   | 95% CI        |   gap (pts) |   half-width (log10) | fold either side   |   n |
|:------------|:----------|:------------|:--------------|------------:|---------------------:|:-------------------|----:|
| AUC(0→∞)    | 95%       | 96.7%       | 93.0% - 98.5% |         1.7 |                1.344 | 22.1x              | 183 |
| AUC(0→∞)    | 90%       | 91.8%       | 86.9% - 95.0% |         1.8 |                0.941 | 8.7x               | 183 |
| AUC(0→∞)    | 80%       | 82.0%       | 75.8% - 86.9% |         2   |                0.634 | 4.3x               | 183 |
| AUC(0→∞)    | 70%       | 67.8%       | 60.7% - 74.1% |        -2.2 |                0.479 | 3.0x               | 183 |
| Cmax(bolus) | 95%       | 95.6%       | 91.6% - 97.8% |         0.6 |                0.951 | 8.9x               | 183 |
| Cmax(bolus) | 90%       | 90.7%       | 85.6% - 94.1% |         0.7 |                0.769 | 5.9x               | 183 |
| Cmax(bolus) | 80%       | 79.2%       | 72.8% - 84.5% |        -0.8 |                0.556 | 3.6x               | 183 |
| Cmax(bolus) | 70%       | 68.3%       | 61.2% - 74.6% |        -1.7 |                0.42  | 2.6x               | 183 |

![Calibration](fig1_calibration.png)

**Figure 1.** Nominal against empirical coverage. Points on the dashed
diagonal are perfectly calibrated; points below it describe intervals that
cover less than they claim. Bars are Wilson 95% intervals.

## Reading the result

Clearance coverage at 90% nominal is **91.8%**
(95% CI 86.9%–95.0%, n = 183). At this n a
coverage estimate carries roughly ±4 points, so no single level settles
calibration on its own — read the levels together.

Interval width is **wider than CLAUDE.md §4 anticipates**:
8.7-fold either side at 90% on clearance, against its
"possibly 3–5 fold". Width is set by residual size, so it should narrow when
the Chemprop ensemble replaces this baseline. It has not been narrowed here
— doing so by weakening the guarantee is forbidden by §4 and would void the
contribution.

## Reproducing

```bash
python scripts/07_fit_baseline.py data/splits_scaffold_balanced
python scripts/10_make_results.py "v2 balanced"
```

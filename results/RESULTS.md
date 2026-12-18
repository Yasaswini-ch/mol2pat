# Stage 1 results — baseline predictor and calibration layer

Produced by `scripts/10_make_results.py` at commit **7375d6e** on 2026-12-19.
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

| split       | target    |   n |   R2 (log10) |   RMSE (log10) |   GMFE |   AFE | within 2-fold   | within 3-fold   |
|:------------|:----------|----:|-------------:|---------------:|-------:|------:|:----------------|:----------------|
| v1 frozen   | Clearance | 185 |        0.073 |          0.665 |   2.93 |  1.04 | 41.1%           | 65.4%           |
| v1 frozen   | VDss      | 185 |        0.422 |          0.444 |   2.22 |  1.05 | 50.3%           | 71.9%           |
| v2 balanced | Clearance | 183 |        0.336 |          0.531 |   2.48 |  0.96 | 50.3%           | 67.8%           |
| v2 balanced | VDss      | 183 |        0.46  |          0.472 |   2.29 |  0.92 | 51.9%           | 69.4%           |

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
| Jia 2025 hierarchical ML | auc within 2fold 60% · auc within 5fold 92% |
| Jia 2025 hybrid PBPK | auc within 2fold 43% · auc within 5fold 80% |
| Li 2024 ML-PBPK | auc within 2fold 65% · auc within 3fold 82% |
| Geci 2024 best free (PO) | auc within 2fold 39% · auc within 5fold 66% |
| Jost 2026 CMT-PINN (rat) | conc within 2fold 66% · conc within 3fold 84% |

## Table 2 — calibration and interval width

| split       | endpoint    | nominal   | empirical   | 95% CI        |   gap (pts) |   half-width (log10) | fold either side   |   n |
|:------------|:------------|:----------|:------------|:--------------|------------:|---------------------:|:-------------------|----:|
| v1 frozen   | AUC(0→∞)    | 95%       | 94.6%       | 90.3% - 97.0% |        -0.4 |                1.127 | 13.4x              | 185 |
| v1 frozen   | AUC(0→∞)    | 90%       | 84.9%       | 79.0% - 89.3% |        -5.1 |                0.816 | 6.6x               | 185 |
| v1 frozen   | AUC(0→∞)    | 80%       | 73.5%       | 66.7% - 79.3% |        -6.5 |                0.584 | 3.8x               | 185 |
| v1 frozen   | AUC(0→∞)    | 70%       | 67.6%       | 60.5% - 73.9% |        -2.4 |                0.512 | 3.3x               | 185 |
| v1 frozen   | Cmax(bolus) | 95%       | 99.5%       | 97.0% - 99.9% |         4.5 |                1.089 | 12.3x              | 185 |
| v1 frozen   | Cmax(bolus) | 90%       | 92.4%       | 87.7% - 95.4% |         2.4 |                0.844 | 7.0x               | 185 |
| v1 frozen   | Cmax(bolus) | 80%       | 83.2%       | 77.2% - 87.9% |         3.2 |                0.646 | 4.4x               | 185 |
| v1 frozen   | Cmax(bolus) | 70%       | 78.9%       | 72.5% - 84.2% |         8.9 |                0.555 | 3.6x               | 185 |
| v2 balanced | AUC(0→∞)    | 95%       | 96.7%       | 93.0% - 98.5% |         1.7 |                1.344 | 22.1x              | 183 |
| v2 balanced | AUC(0→∞)    | 90%       | 91.8%       | 86.9% - 95.0% |         1.8 |                0.941 | 8.7x               | 183 |
| v2 balanced | AUC(0→∞)    | 80%       | 82.0%       | 75.8% - 86.9% |         2   |                0.634 | 4.3x               | 183 |
| v2 balanced | AUC(0→∞)    | 70%       | 67.8%       | 60.7% - 74.1% |        -2.2 |                0.479 | 3.0x               | 183 |
| v2 balanced | Cmax(bolus) | 95%       | 96.7%       | 93.0% - 98.5% |         1.7 |                1.013 | 10.3x              | 183 |
| v2 balanced | Cmax(bolus) | 90%       | 90.7%       | 85.6% - 94.1% |         0.7 |                0.83  | 6.8x               | 183 |
| v2 balanced | Cmax(bolus) | 80%       | 83.6%       | 77.6% - 88.3% |         3.6 |                0.595 | 3.9x               | 183 |
| v2 balanced | Cmax(bolus) | 70%       | 71.6%       | 64.7% - 77.6% |         1.6 |                0.489 | 3.1x               | 183 |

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

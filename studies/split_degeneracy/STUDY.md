# A scaffold split can pass its leakage test and still be degenerate

Produced by `scripts/11_make_split_study.py` at commit **599f531** on 2026-12-21.

## The claim

A scaffold split is normally checked by asserting that no Murcko scaffold
appears in two splits. Our v1 split passes that assertion. It is still
degenerate: half its test set sits on one scaffold, and every acyclic
compound in the dataset is in test with none in train. The consequence is
not a worse accuracy number, which would be visible and honest. It is that
split conformal stops delivering its stated coverage — the failure the
assertion is there to prevent, arriving by a route the assertion does not
look at.

The usual check asks whether scaffolds CROSS splits. It never asks how
scaffolds are DISTRIBUTED within one.

## Composition

| split       | part   |   n |   scaffolds |   largest group | largest as % of part   |   acyclic |
|:------------|:-------|----:|------------:|----------------:|:-----------------------|----------:|
| v1 frozen   | train  | 852 |         641 |               9 | 1%                     |         0 |
| v1 frozen   | calib  | 181 |         150 |               6 | 3%                     |         0 |
| v1 frozen   | test   | 185 |          45 |              89 | 48%                    |        40 |
| v2 balanced | train  | 852 |         571 |              89 | 10%                    |        34 |
| v2 balanced | calib  | 183 |         145 |               9 | 5%                     |         3 |
| v2 balanced | test   | 183 |         122 |               9 | 5%                     |         3 |

v1 test holds 45 scaffolds against train's 641, with 89 of its 185
compounds on a single benzene scaffold. All 40 acyclic compounds in the
dataset are in v1 test, and v1 train has none — so 22% of that test set is
pure extrapolation.

**Why it happened.** Groups are assigned whole, and the two largest (benzene
with 89 members, and the acyclic compounds, which share the empty Murcko
scaffold and so form one group of 40) were enough to fill a 15% split by
themselves. The long tail of small groups went to train.

## Point accuracy

| split       | target    |   n |   R2 (log10) |   RMSE (log10) |   GMFE |   AFE | within 2-fold   | within 3-fold   |
|:------------|:----------|----:|-------------:|---------------:|-------:|------:|:----------------|:----------------|
| v1 frozen   | Clearance | 185 |        0.073 |          0.665 |   2.93 |  1.04 | 41.1%           | 65.4%           |
| v1 frozen   | VDss      | 185 |        0.422 |          0.444 |   2.22 |  1.05 | 50.3%           | 71.9%           |
| v2 balanced | Clearance | 183 |        0.336 |          0.531 |   2.48 |  0.96 | 50.3%           | 67.8%           |
| v2 balanced | VDss      | 183 |        0.503 |          0.453 |   2.22 |  0.87 | 56.8%           | 71.6%           |

Clearance R² moves from 0.073 to 0.336 on the same model and the same code.
A scaffold-grouped 5-fold cross-validation *within* v1 train gives 0.224, so
the split, not the model, accounts for most of the gap.

## Calibration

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
| v2 balanced | Cmax(bolus) | 95%       | 95.6%       | 91.6% - 97.8% |         0.6 |                0.951 | 8.9x               | 183 |
| v2 balanced | Cmax(bolus) | 90%       | 90.7%       | 85.6% - 94.1% |         0.7 |                0.769 | 5.9x               | 183 |
| v2 balanced | Cmax(bolus) | 80%       | 79.2%       | 72.8% - 84.5% |        -0.8 |                0.556 | 3.6x               | 183 |
| v2 balanced | Cmax(bolus) | 70%       | 68.3%       | 61.2% - 74.6% |        -1.7 |                0.42  | 2.6x               | 183 |

![Calibration, v1 against v2](fig_calibration_v1_vs_v2.png)

**Figure.** Nominal against empirical coverage for both splits. Points on
the dashed diagonal are perfectly calibrated; points below describe
intervals that cover less than they claim. Bars are Wilson 95% intervals.

At 90% nominal on clearance, v1 gives **84.9%**
(95% CI 79.0%–89.3%) and v2 gives
**91.8%** (95% CI 86.9%–95.0%),
both at n ≈ 183.

**On the strength of this.** At this n a coverage estimate carries about ±4
points, so the v1 90% point alone does not exclude nominal with much room.
The claim rests on the shortfall holding at 80% and 90% together, and on
having a mechanism that predicts it: calibration and test were not drawn
from the same pool, because calib held no acyclic compounds and test held
40. A reviewer should be given both the interval and the mechanism, not the
point estimate alone.

## What this is not

T-8 says a scaffold split breaks exchangeability on purpose and coverage
degrades out-of-distribution, and that this is a finding rather than a
defect. That remains true and is not what is reported here. v1's shortfall
is not the honest out-of-distribution result; v2's is.

## The fix

Assign any group larger than a quarter of the smallest split to train
before anything else is placed, and key acyclic molecules by their InChIKey
connectivity block rather than by the empty scaffold they all share. On
this dataset any threshold from 0.10 to 0.35 gives the identical split, so
the result does not turn on the constant.

Keying acyclic molecules individually has one trap worth stating, because
the first implementation here fell into it: key them by the connectivity
block, not by the full InChIKey. The full key distinguishes stereoisomers
by design, so using it lets two enantiomers — which differ in a handful of
fingerprint bits — fall on opposite sides of the split.

## Status

**v2 was adopted on 19 Dec 2026 (D-026), on the strength of this study.**
`data/splits_scaffold_balanced/` is the split of record;
`data/splits/` stays in the repository, frozen, and every number reported
against it stays reported against it (I-2). The decision was taken by P1
alone and P2's sign-off is still outstanding - see `../../documents/notes/D-020-NOTE.md`.

This study reported what the choice cost; it did not make it. The numbers
below are the ones the decision was made on and are left as they were.

## Provenance

| | |
|---|---|
| decisions | D-020, D-021, D-022 |
| code | `src/mol2pat/data.py` `_assign_scaffold_groups_balanced`, `src/mol2pat/standardize.py` `split_group_key` |
| tests | `tests/test_splits_balanced.py`, `tests/test_coverage_baseline.py` |
| rebuild | `python scripts/08_make_balanced_splits.py` then `scripts/07_fit_baseline.py` for each split |

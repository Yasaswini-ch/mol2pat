# P2 Track E — Alternative Difficulty Estimates (Clearance)

**Run by:** Divya (P2) · **Date:** 2 Jan 2027 · **Model:** `models/baseline_rf_splits_scaffold_balanced.joblib` (500-tree RF, `splits_scaffold_balanced`)

## Question
`TASKS.md` (Track E) asks for a stronger difficulty estimate than the random forest's tree standard deviation (`tree_sd`, which measured Spearman +0.122 on `calib` and +0.307 on `test` for clearance).

## Method
Five candidate uncertainty scores were evaluated against absolute log10 clearance error `|y - y_pred|` on `calib.csv` (n=183) and `test.csv` (n=183) using Spearman rank correlation:

| Metric | `calib_rho` | `test_rho` |
|---|---|---|
| `tree_sd` (current baseline) | +0.122 | +0.307 |
| `tree_iqr` (`q75 - q25` of trees) | +0.215 | +0.250 |
| `tree_mad` (median abs. dev. of trees) | +0.156 | +0.264 |
| `tan_dist` (1 - max Morgan FP Tanimoto to train) | +0.142 | +0.002 |
| `pred_ext` (`|y_pred - train_mean|`) | -0.026 | +0.011 |

## Conclusion
No candidate clearly dominates `tree_sd` across both splits.
* `tree_iqr` is stronger and more consistent on `calib` (+0.215 vs +0.122) but drops on `test` (+0.250 vs +0.307).
* `tree_mad` sits between the two.
* `tan_dist` confirms D-030 (no signal on `test`, +0.002).
* `pred_ext` carries no signal on either split.

**Decision:** Keep `tree_sd` unchanged in `conformal.py` / `agent.py` (no §6 change or silent swap). Record this as a negative/modest result closing the Track E exploration item.

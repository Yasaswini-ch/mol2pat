# Does the simulator reproduce a measured human curve?

Commit `6646a07`  **INPUTS DIRTY**

Non-compartmental analysis on each measured curve, against the
analytic `AUC = Dose/CL`. Both sides use the **frozen Lombardo
parameters**, not model predictions, so what is tested here is the
simulator and the one-compartment assumption - not the predictor.

| Compound | n | t_first | t_last | obs t½ | param t½ | AUC(0→t) | AUC(0→∞) | tail extrap | head omitted | Dose/CL | fold trunc | fold extrap |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Diclofenac | 11 | 0.05 h | 2.0 h | 0.47 h | 0.73 h | 3731 | 3833 | 2.7% | ≥23.2% | 5290 | 1.42 | **1.38** |
| Doxorubicin | 9 | 0.25 h | 72.0 h | 32.89 h | 16.94 h | 2099 | 2502 | 16.1% | ≥27.0% | 1940 | 0.92 | **0.78** |
| Midazolam | 15 | 0.08 h | 5.0 h | 1.67 h | 2.4 h | 150 | 165 | 9.5% | ≥1.1% | 314 | 2.1 | **1.9** |

## What it says

Fold error against the extrapolated observation runs **0.78 to 1.9** across 3 curves, worst on **Midazolam** at 1.9.

**Fixing T-2 is not what closes the gap.** Extrapolating the tail moves each fold error by at most 0.20, while the errors themselves sit 0.22 to 0.90 away from unity. The integration range was never the dominant term here; it is worth correcting because it is free and wrong otherwise, not because it rescues the comparison.

**Where the gap does come from.** Two sources this design cannot separate, and both are real. The frozen parameters are population means from Lombardo's compilation, while each curve is one particular cohort - so part of the disagreement is simply two studies of the same drug. And a one-compartment model reading a multi-exponential curve will not match exactly (T-3): compare each row's observed half-life with the half-life its parameters imply.

Every curve extrapolates less than 20% of its `AUC(0→∞)` (worst 16.1%), so each estimate rests on measurement rather than on the tail fit.

**The bigger hole is at the front, not the tail.** The trapezoid starts at the first sample, and an IV bolus peaks before anyone draws blood. At least 27.0% of Doxorubicin's `AUC(0→∞)` is simply missing, from the stretch before 0.25 h - and that figure is a floor, since it assumes the concentration held flat back to zero, which a falling curve cannot do. **No C0 is fitted and D-071 records the measurement behind that:** back-extrapolating doxorubicin's first two points gave a C0 of 11,269 ng/mL against a first observation of 2,700, which would have added 70% to its AUC, while `Dose/VDss` gave 79 ng/mL - *below* the first observation, because VDss is the steady-state volume and C0 belongs to the smaller central one (T-3). An omission you can bound beats a correction you cannot trust.

**So prefer the authors' own AUC wherever a paper prints one.** `scripts/26_three_curves.py` already does, taking the reported value for diclofenac and doxorubicin and the trapezoid only for midazolam - whose head omission is the smallest of the three. That study is not affected by this limitation; a future one that integrates a digitised curve instead would be.

## What this is not

This is not a coverage result and not a prediction-accuracy result. It does not run NCA on a simulated curve (T-1), which would return `Dose/CL` by construction. It says only that the closed form behind the simulator, given measured parameters, lands within the fold errors above of what the curve actually shows.


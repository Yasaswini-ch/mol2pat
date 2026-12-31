# §5 Limitations — draft prose

Draft 31 Dec 2026 by P1, for `reports/PAPER_SKELETON.md` §5. Prose to be
edited, not notes. Every figure is traceable: the simulator table from
`studies/simulator_validation/comparison.csv`, coverage from
`results/table2_coverage.csv`, the curation funnel from D-058 and D-059, the
population CV from `data/profiles/endpoints.csv`.

**A reviewer trusts a paper that states these before being asked.** Several of
them are findings in their own right, and the section is written that way
rather than as an apology.

---

## 5 Limitations

### 5.1 Three curated profiles, and why that is a finding about the field

The concentration-level validation rests on **three** measured human profiles:
diclofenac, doxorubicin and midazolam. That is a small number and it bounds
what §4.6 can claim.

It is not, however, a shortfall of effort, and the funnel is worth reporting
because it is evidence about the available literature rather than about us.
Across two systematic screens of the open-access record we examined **21
compounds over 81 papers and obtained 0 usable curves** (nine compounds in the
first screen, twelve in the second over 72 papers; D-058, D-059, counts
corrected in D-068). A second route, harvesting reported AUC and Cmax endpoints
rather than digitising figures, was built and run and **did not widen the pool
at all** (D-060) — the constraint was never the figure, it was the absence of
adult, single-dose, intravenous studies in the open-access pool.

The three we hold were found before either screen existed, which is itself
evidence that the pool was thin from the start rather than badly searched.

**Consequence for the method, stated plainly.** §3.4 shows that AUC and bolus
Cmax calibrate from several hundred parameter residuals, so the headline
coverage figures do not depend on these three curves. What does depend on them
is any statement about the concentration band at a particular time, which is why
this paper reports coverage on endpoints and treats the curves as illustration.
A concentration-level coverage figure would need a profile set an order of
magnitude larger, and that is the single most valuable thing anyone could add
to this work.

### 5.2 A one-compartment model, and where it is wrong in a known direction

The simulator is one-compartment with first-order elimination. For a drug whose
disposition is genuinely bi-exponential this is wrong in a **predictable**
direction, which is better than being wrong unpredictably:

- **Cmax runs systematically low.** True initial concentration uses the central
  volume, which is smaller than VDss, so `Dose/VDss` under-predicts the peak.
  Our own data shows this starkly: for doxorubicin `Dose/VDss` gives **79
  ng/mL** against a first *observed* concentration of **2,700 ng/mL**.
- **AUC is unaffected.** `AUC(0→∞) = Dose/CL` holds for any linear model
  regardless of compartment count, which is why the AUC results are the ones to
  lead on.
- **The terminal half-life disagrees.** For doxorubicin the observed terminal
  half-life is **32.9 h** against **16.9 h** from `ln2 · VDss/CL` — a factor of
  1.9. One compartment cannot represent a slow terminal phase, and this is what
  that failure looks like numerically.

Against the three measured curves, predicted `Dose/CL` lands within **0.78 to
1.90 fold** of the observed AUC(0→∞) (D-071). Two-compartment extension is
scoped and not done (D-002).

### 5.3 The non-compartmental comparison omits the start of the curve

This one was found while validating the simulator and is easy to overlook. The
trapezoid integration begins at the **first sample**, and an intravenous bolus
peaks before anyone draws blood. The omitted head is therefore not an error
term — it is missing area, and it is large:

| Compound | first sample | AUC(0→∞) omitted, at least |
|---|---:|---:|
| Diclofenac | 0.05 h | **≥ 23.2%** |
| Doxorubicin | 0.25 h | **≥ 27.0%** |
| Midazolam | 0.08 h | ≥ 1.1% |

Those are **floors**, computed as a rectangle at the first observed
concentration; a falling curve means the true omission is larger.

**We do not fit an initial concentration, and the reason is worth one
sentence**, because the obvious fix fails in both directions. Back-extrapolating
doxorubicin's first two points gives C0 = **11,269 ng/mL** against a first
observation of 2,700 — a four-fold over-shoot from two points on a
multi-exponential decline. Using `Dose/VDss` gives **79 ng/mL**, *below* the
first observation, which is §5.2's error exactly. Having measured both, we
report the omission rather than estimate it away, and prefer a paper's own
reported AUC where one exists. Tail extrapolation, by contrast, is small: 2.7%,
16.1% and 9.5% respectively (D-071).

### 5.4 The population band is assumed; the conformal band is measured

Two different quantities are reported and they are never merged.

The conformal interval describes error about the **typical patient**, because
our parameter source reports population means. Between-patient spread is a
separate Monte-Carlo band at an assumed **30% coefficient of variation** on both
CL and VDss.

That 30% is now bounded by our own data rather than merely asserted. Under the
lognormal model, `CV(AUC) = CV(CL)` and `CV(Cmax) = CV(VDss)` exactly — a
lognormal's CV depends on σ alone and `1/X` preserves it — so the dispersion our
source papers print *is* the parameter CV: diclofenac 18.8% and 18.7% over 8
subjects, doxorubicin 24% and 47% over 23 (D-070). **30% is conservative on
clearance and mid-range on volume.**

**But it is a per-project constant, not a per-drug-class one.** Two compounds
cannot establish a class-specific value, and real between-subject variability
differs by class. The band should be read as an illustration of population
spread at a plausible magnitude, not as a prediction for a named drug.

### 5.5 Coverage is marginal, and three of eight levels sit below nominal

Two distinct cautions, and the second is a number we do not round away.

**Marginal, not conditional.** The guarantee is 1−α across the population of
compounds, never for one named compound. Where §4.3's normalised intervals
differ in width per compound the ordering is informative, but it does not
convert a marginal guarantee into a conditional one.

**And three of the eight reported levels under-cover**: AUC at 70% nominal
delivers 67.8% (−2.2 points), Cmax at 80% delivers 79.2% (−0.8), Cmax at 70%
delivers 68.3% (−1.7). Every one of those 95% confidence intervals contains its
nominal level, so none is a statistically significant shortfall at n = 183 —
but the pattern is at the low levels, and we report it rather than quoting only
the two levels that over-cover. A reader checking the table will see it anyway.

### 5.6 Exchangeability is deliberately violated, and we looked for the cost

Conformal prediction assumes calibration and test compounds are exchangeable. A
scaffold split is constructed precisely so they are not. We therefore expected
coverage to degrade with distance from the calibration set, and **measured no
such degradation**: coverage is flat along both nearest-neighbour distances, in
quartiles, for fixed and normalised intervals alike.

The honest statement is that we looked at n = 183 and did not find it, which
**bounds the concern rather than dismissing it** — a small degradation could
hide at this sample size. It does not mean exchangeability is unimportant; it
means structural similarity is the wrong instrument for detecting its failure
here, which is §4.4's finding.

### 5.7 Scope of the predictions

Stated compactly, because each is a boundary rather than a defect:

- **Intravenous, single dose, adults.** No oral absorption, no multiple dosing,
  no paediatric or hepatic/renal-impairment adjustment.
- **Dose linearity is assumed**, and is false for drugs with saturable
  clearance (T-9). The base paper assumes it too (its Methods §4.1).
- **Venous versus peripheral sampling.** Venous Cmax is systematically
  over-predicted relative to peripheral; comparisons use peripheral where the
  source allows (T-4).
- **The reported predictor is a random forest.** A Chemprop D-MPNN ensemble was
  built, tested and deliberately not adopted (D-025, D-073), so the figures are
  not those of a message-passing network.
- **The training data is curated literature**, and systematic error in the
  source propagates into both our predictions and our residuals — the
  calibration cannot detect a bias shared by training and calibration sets.

# From Molecule to Patient: Uncertainty-Aware Machine Learning for Predicting Human Pharmacokinetics

**Draft, assembled 31 December 2026.** Not submitted. Figures and tables are
named by their path in the repository; every number is reproducible from the
committed splits and model, and `documents/FACTCHECK.md` records how each was
checked.

> **Editing notes, to be deleted before submission.**
> - **`Li 2024` has no reference anywhere in this project** and carries a
>   clearance R² of 0.546 that §§1–2 and the expectations table rely on. Every
>   occurrence is marked **[Li-ref]**. Supply the reference and check the figure
>   at source, or remove both.
> - §§1, 2, 3.4, 4.4, 5 and 6 are drafted prose. §§3.1–3.3, 3.5, 4.1–4.3,
>   4.5–4.7 and 7 were assembled from the committed artefacts on 31 Dec and are
>   descriptive — they need checking for tone, not for facts.
> - The abstract is drafted last and first to be rewritten.

---

## Abstract

Machine-learning models predict human pharmacokinetic parameters from molecular
structure with an accuracy that is now fairly stable across architectures, and
those parameters can be carried through a compartmental model to a predicted
concentration-time curve. What such predictions lack is a statement of how
wrong they might be that can be checked. We attach split conformal prediction
to the **reported exposure endpoint** rather than to the parameters, show that
the transfer is exact for AUC(0→∞) and bolus Cmax because each depends on a
single parameter, and measure empirical coverage against a scaffold-split test
set of 183 human compounds with duplicates removed by InChIKey. At a 90%
nominal level the AUC interval covers 91.8% of held-out compounds at a width of
±8.7-fold; we report four nominal levels and the width each costs. We further
show that the apparent alternative — propagating intervals on clearance and
volume through the simulator — is *valid* but unusable, over-covering at
92.9–98.4% while spanning 25,619-fold at one hour, and that sampling inside
those intervals, which most resembles a confidence band, carries no guarantee
at all. Finally, nearest-neighbour structural similarity to the training set,
the standard applicability-domain construction, carries no information about
our model's error (Spearman −0.002), while the model's own ensemble
disagreement does (+0.307 for clearance, +0.434 for volume), so intervals are
normalised by the latter. Our point accuracy (clearance R² 0.336, volume 0.503)
is below published figures obtained without a scaffold split and is not the
contribution; the calibrated, measured band is.

**Keywords** human pharmacokinetics; conformal prediction; uncertainty
quantification; clearance; volume of distribution; applicability domain.

---

## 1 Introduction

### 1.1 The problem

Deciding a first dose in humans requires knowing an exposure, not a parameter.
What a clinician or a medicinal chemist acts on is the area under the
concentration-time curve, the peak concentration, or the concentration at a
given hour; what a model predicts is clearance and volume of distribution. The
step between the two is arithmetic, and it is the easy part.

The hard part is that a point prediction of exposure, however good, does not
support a dose decision. A predicted AUC of 2,000 ng·h/mL is actionable only
with some statement of how wrong it might be, and in this field it might be
wrong by a factor of two to five. A number offered without that statement
invites exactly the confidence it has not earned.

### 1.2 What exists

Machine-learning prediction of human pharmacokinetic *parameters* from
structure is a solved-enough problem to have a published ceiling. Jia et al.
(2025) report a clearance R² of 0.48 and a VDss R² of 0.60 on a test set of
human intravenous data, and carry those parameters through a physiologically
based model to predict full concentration-time profiles, reaching 43% of AUC
and 39% of Cmax within two-fold. **[Li-ref]** Li et al. (2024) report a
clearance R² of 0.546 with a directed message-passing network.

Our own predictor is not better than these and is not meant to be: on a harder
split it reaches 0.336 and 0.503 (§4.1, and §2.3 and §6 on why the comparison
is not like-for-like). **The predictor is instrumental here.**

### 1.3 The gap

Work in this area reports accuracy — fold errors, R², the percentage of
compounds within two-fold. Some of it also displays a band around a predicted
curve. What we could not find is the step that makes such a band usable:

> **a stated coverage level, and a measurement of whether the band achieves it.**

That sentence is the paper's claim and it is deliberately narrow. **The broader
version — that nobody displays uncertainty — is false, and visibly so.** Jia's
Figure 9 plots a shaded region around each predicted profile. It is a
*structural sensitivity envelope*: the span of simulations across five tissue
distribution models, PK-Sim standard, Berezhkovskiy, Poulin & Theil, Rodgers et
al. and Schmidt. It shows how much the prediction moves when one modelling
choice is varied. It carries no probabilistic interpretation and makes no claim
about how often the truth falls inside it, and the paper reports no such
measurement. The words *conformal*, *confidence interval*, *prediction
interval*, *coverage* and *bootstrap* do not appear in it (verified at the
open-access source, D-075).

So the distinction we draw is not between showing a band and not showing one.
It is between **a band that depicts a modelling choice and a band that makes a
falsifiable promise.** This paper makes the promise and then checks it.

### 1.4 Contributions

1. **Conformal calibration attached to the reported endpoint rather than to the
   parameters.** We show the transfer is exact for AUC and bolus Cmax —
   `|Δlog AUC| = |Δlog CL|` identically — which means the endpoint can be
   calibrated from several hundred parameter residuals and does not depend on
   the scarce supply of measured curves (§3.4).
2. **A measured account of what parameter propagation does.** Taking the
   envelope of a CL×V box is *valid* and we demonstrate it, over-covering at
   92.9–98.4% against a 90% level. It is also unusable: 25,619-fold wide at one
   hour against the endpoint route's 37-fold, with its lower bound below the
   analytical limit of quantification for 55% of compounds. **An interval that
   cannot be wrong cannot inform a decision either** (§4.5). Sampling *inside*
   that box — which looks the most like a confidence band — carries no
   guarantee at all.
3. **Coverage measured at four nominal levels**, with the interval width each
   level costs, against a scaffold-split test set with leakage controlled by
   InChIKey (§4.2).
4. **A null result that bears directly on practice.** Nearest-neighbour
   structural similarity to the training set — the standard applicability-domain
   construction, and the one the base paper uses — carries no information about
   our model's error (Spearman −0.002 over 183 compounds), while the model's own
   ensemble disagreement does (+0.307 and +0.434). Intervals should be
   normalised by the latter (§4.4).

We do not claim a better predictor, and §6 says why we did not pursue one.

---

## 2 Related work

### 2.1 Predicting PK parameters from structure

**[Li-ref]** The modern baseline is message-passing and consensus models over
curated human intravenous datasets, principally Lombardo, Berellini and Obach's
compilation. Jia et al. (2025) reach R² 0.48 for clearance and 0.60 for VDss
with a consensus model (their Table 2, §2.3); Li et al. (2024) report 0.546 for
clearance with a D-MPNN. Reported accuracy has been roughly stable across
architectures, which is consistent with the ceiling being set by the biology —
transporters, metabolic enzymes and between-person variability — rather than by
the model class.

### 2.2 From parameters to profiles

Jia et al. carry predicted parameters into a physiologically based model and
report endpoint accuracy directly: 43% of AUC and 39% of Cmax within two-fold,
80% and 82% within five-fold (their §2.4). This is the comparison that matters
for our work, and it is worth noting that **endpoint accuracy is substantially
worse than the parameter accuracy behind it** — 43% against 64% — which is the
expected direction and a caution against planning an endpoint target from a
parameter figure.

### 2.3 Conformal prediction, and the comparison problem

Split conformal prediction gives distribution-free, finite-sample marginal
coverage given exchangeability between calibration and test data. It is
established machinery; our contribution is where we attach it and the fact that
we measure what it delivers, not the method itself. Two properties matter
throughout and are easy to overstate: the guarantee is **marginal, not
conditional**, and it **assumes exchangeability**, which a scaffold split
deliberately breaks (§5.5, §5.6).

**The honest comparison paragraph.** Our clearance R² of 0.336 is below Jia's
0.48, and the two are not measured on comparable tasks. Jia split
**approximately 88% / 12%**, controlling leakage by removing training compounds
that *"share identical descriptors"* with the test set (their Methods §4.3,
verbatim). The words *scaffold*, *Murcko*, *Bemis* and *cluster split* appear
nowhere in their paper, Methods included — so their test compounds share core
structures with their training set. We split by Bemis-Murcko scaffold, so ours
by construction do not, and we remove duplicates by **InChIKey** across a shared
Lombardo lineage, which is strictly stronger than descriptor identity: two
distinct molecules can differ in descriptors and still be close analogues.

We state this once, here, and do not repeat it as a defence. **A lower number on
a harder and more honestly controlled task is not a worse model**, and §6
returns to why chasing the published figure would not have improved the
contribution. All figures attributed to Jia in this paper were verified against
the open-access text at PMC11998014 rather than taken from secondary sources.

### 2.4 Uncertainty in PK prediction specifically

Here the record is thin, which is the opening this work occupies. Sensitivity
analyses across structural model variants are common and are what Jia's Figure 9
shows. Ensemble spread is sometimes reported as a qualitative confidence
signal. What we did not find is a stated nominal coverage level accompanied by a
measurement of empirical coverage on held-out human data — which is the object
of §4.2 and the reason the width figures in §4.3 are reported rather than
minimised.


## 3 Methods

### 3.1 Data

Clearance and steady-state volume of distribution are taken from the human
intravenous compilation of Lombardo, Berellini and Obach (2018), obtained via
the PKSmart redistribution. **The published compilation covers 1,352 compounds;
the redistributed file we use holds 1,283**, and we cite the latter because it
is what the work was done on.

Standardisation removes salts and solvents, canonicalises tautomers, computes
an InChIKey, and drops molecules above **900 Da** — the same small-molecule
cutoff used by the base paper. Of the compounds entering standardisation, 304
were discarded with a logged reason: 92 above the weight cutoff and 212 as
duplicate structures resolved in favour of one source. After curation
**1,218 compounds** carry both a clearance and a volume value, and every one of
them has Lombardo as its source — no in vitro assay reaches these targets.

That last point needs stating because the obvious public alternatives do not
measure the same thing. `Clearance_Hepatocyte_AZ` and `Clearance_Microsome_AZ`
are in vitro intrinsic clearance assays, in different units, and are never a
source for either target here, though they are retained for other endpoints.
Mixing an in vitro assay into an in vivo clearance target is a silent error: the
values are plausible and the units are not.

**Units.** Clearance is reported by the source in mL/min/kg and stored as
L/h/kg (factor 0.06); volume as L/kg; concentration as ng/mL; time in hours;
dose normalised to 1 mg/kg over a 70 kg standard body weight. Both parameters
are modelled on a log₁₀ scale. Exactly two conversion constants exist in the
codebase, each applied at exactly one boundary, because an undetected factor of
60 here is invisible in every downstream number.

### 3.2 Splits and leakage control

The 1,218 compounds are split by **Bemis-Murcko scaffold** into 852 training,
183 calibration and 183 test compounds, frozen at seed 20261218 and committed.
Scaffold splitting places unseen core structures in the test set, which is a
harder and more realistic test than a random split for prospective use.

Because clearance and volume share a source with our evaluation compounds,
duplicates are removed by **InChIKey** across the whole lineage, and the three
splits are asserted pairwise disjoint on every test run. All three pairwise
intersections are empty.

**The first split failed, and the failure is reported rather than discarded.**
Version 1 was scaffold-split but not balanced for ring systems: its calibration
set contained no acyclic compounds while its test set contained 40. Calibration
and test were therefore not exchangeable by construction, and a 90% interval
delivered **84.9%** empirical coverage (95% CI 79.0–89.3%). Because a failed
coverage guarantee is the one outcome this work cannot report as a success, the
split was replaced by a ring-balanced one under a new name, with v1 kept frozen
and its numbers attached to it. The episode is a concrete demonstration that a
split can pass a leakage test and still be unfit for conformal calibration —
leakage and exchangeability are different properties, and only the first is
usually checked.

### 3.3 Predictor

The reported predictor is a random forest of 500 trees over Morgan fingerprints
(radius 2, 2048 bits, chirality retained), fitted separately for each target on
the training split only.

The feature set differs by target, which was determined empirically and not
assumed: volume of distribution benefits from RDKit physicochemical descriptors
concatenated to the fingerprint, while clearance does not and keeps the
fingerprint alone. Per-compound uncertainty is taken as the standard deviation
across the forest's trees.

A Chemprop directed message-passing ensemble (five members) was also built and
evaluated and is **not** the reported model; §6 explains that decision. Results
in this paper should therefore not be read as a message-passing network's.

### 3.4 Conformal calibration at the exposure endpoint

A pharmacokinetic model predicts parameters; a dose decision is made on an
exposure. Our predictor returns clearance and volume of distribution, but what
a clinician or a medicinal chemist reads is the area under the
concentration-time curve, the peak concentration, or the concentration at a
particular hour. Any uncertainty statement that is to be useful must therefore
attach to the reported exposure, not to the parameters behind it. This section
sets out how we do that, why the obvious alternative is unsuitable despite
being valid, and exactly where our construction stops applying.

#### 3.4.1 Split conformal prediction

We use split conformal prediction. The training set fits the model; a disjoint
calibration split, which the model never sees during fitting, supplies
residuals; the test split is used only for evaluation. For a target
miscoverage $\alpha$, let $r_1, \dots, r_n$ be the absolute residuals on the
calibration split, measured on the $\log_{10}$ scale we report in. The
conformal half-width is the empirical quantile

$$q_\alpha = \text{Quantile}\left(\{r_i\},\ \frac{\lceil (n+1)(1-\alpha)\rceil}{n}\right),$$

and the prediction interval for a new compound is
$[\hat{y} - q_\alpha,\ \hat{y} + q_\alpha]$. The finite-sample correction in
the level is not cosmetic: it is what makes the marginal coverage *at least*
$1-\alpha$ rather than approximately $1-\alpha$. With our calibration split of
$n = 183$ compounds and $\alpha = 0.1$, the level evaluates to
$\lceil 184 \times 0.9 \rceil / 183 = 166/183 = 0.9071$, so the half-width is
the 90.71st percentile of the absolute residuals, not the 90th.

Because the interval is symmetric in $\log_{10}$ space, it is multiplicative on
the natural scale: a half-width of $q$ corresponds to a factor of $10^{q}$
either side of the point prediction.

#### 3.4.2 Why the endpoint, and why this costs no calibration data

Calibrating the reported quantity rather than the parameters sounds as though
it should be expensive. Measured human concentration-time profiles are scarce —
we were able to curate three (§5) — whereas parameter measurements number in
the hundreds. If endpoint calibration required measured curves, the method
would be limited by the scarcest resource in the field.

For the two endpoints that matter most it requires nothing of the kind, and the
reason is an exact algebraic identity rather than an approximation. For an
intravenous dose,

$$\text{AUC}(0 \to \infty) = \frac{D}{\text{CL}}, \qquad
C_{\max}(\text{bolus}) = \frac{D}{V},$$

each of which is monotone in a *single* parameter. Taking logarithms,
$\log_{10} \text{AUC} = \log_{10} D - \log_{10} \text{CL}$. The dose is
identical in the predicted and the observed quantity, so it cancels in a
difference, and

$$\left|\log_{10}\text{AUC}_{\text{pred}} - \log_{10}\text{AUC}_{\text{obs}}\right|
= \left|\log_{10}\text{CL}_{\text{pred}} - \log_{10}\text{CL}_{\text{obs}}\right|$$

**exactly**. The absolute residual on the endpoint and the absolute residual on
the parameter are the same number. Calibrating on several hundred clearance
residuals therefore *is* calibrating on AUC, with no transfer step, no
approximation, and no appeal to the scarce curve data. The same argument
carries $V$ to bolus $C_{\max}$.

This gives the construction a second, independent property that we use as a
correctness check: for these two endpoints the parameter route and the endpoint
route must agree, and where our implementation produces both, they do.

On our calibration split at $\alpha = 0.1$ the half-widths are
$q = 0.941$ in $\log_{10}$ for AUC and $q = 0.769$ for $C_{\max}$,
corresponding to factors of **8.7×** and **5.9×** either side of the point
prediction.

#### 3.4.3 Where the identity stops

The identity above is the exception, not the rule, and the boundary is sharp.
It holds only because AUC and bolus $C_{\max}$ each depend on one parameter.
It fails for

- $C(t)$ at any finite time, which depends on both CL and $V$;
- $\text{AUC}(0 \to t_{\text{last}})$, which is what a real measured curve
  actually yields;
- $C_{\max}$ under infusion rather than bolus administration;
- every two-compartment endpoint.

For these the residual must be computed on the endpoint itself, which returns
us to the scarce-data regime: the concentration band is limited by the number
of curated profiles, and that scarcity is a property of the available
literature rather than of the method (§5.1). We state this explicitly because
it bounds what our result claims. The coverage figures we report for AUC and
$C_{\max}$ rest on several hundred calibration compounds; a concentration-level
band would not.

#### 3.4.4 Three things called propagation, only one of which is sound

The natural alternative to calibrating the endpoint is to construct intervals
on CL and $V$ separately and push them through the simulator. It is easier to
explain and it is what a reader will ask about, so it is worth being precise
about what it does and does not give. Three distinct procedures are commonly
described in these terms, and they behave differently:

| Route | Guarantee | Usable |
|---|---|---|
| Envelope of the CL × $V$ box | **Valid** — over-covers, 92.9–98.4% against a 90% nominal level | **No** |
| Sampling inside the box | **None** | — |
| Calibrating the reported endpoint | Valid | **Yes** |

**The envelope is valid, and we measured it.** Taking the extreme corners of
the rectangle formed by a CL interval and a $V$ interval produces a band that
covers *more* than its nominal level, between 92.9% and 98.4% against a 90%
promise. We initially expected it to be invalid, pre-registered that
prediction, and our own ablation refuted it (D-028, D-039). We report the
refutation because the weaker claim is the one that survives contact with the
numbers.

**It is nonetheless useless, which is the stronger objection.** At one hour the
envelope spans a factor of 25,619 against the endpoint route's 37, and its
lower bound falls below the analytical limit of quantification for 55% of
compounds. An interval that cannot be wrong cannot inform a decision either;
"valid but uninformative" is not a defensible position for a method whose
purpose is to support dosing judgements. This is the argument we make, and it
is not refutable by inspection, because it is a measurement.

**Sampling inside the box carries no guarantee at all**, and this is the route
that most needs naming. Drawing CL and $V$ from within their respective
intervals and plotting the resulting family of curves produces something that
looks exactly like a confidence band — a shaded region, narrow where the curves
agree, wide where they diverge — and has no coverage property whatsoever. The
visual resemblance is the hazard. Our implementation refuses CL and $V$ as
inputs to the calibration layer specifically to make this construction
impossible to write by accident (D-001).

#### 3.4.5 What the guarantee does and does not say

Two qualifications belong here rather than in a discussion section, because
both bear on how the numbers in §4 should be read.

**The guarantee is marginal, not conditional.** Coverage of $1-\alpha$ holds
across the population of compounds, not for any named compound. It is never
correct to say that a particular molecule's interval covers its true exposure
with 90% probability. Where per-compound widths differ — as they do under the
normalised variant in §4.3 — the ordering is informative, but it does not
convert a marginal guarantee into a conditional one.

**The guarantee assumes exchangeability between the calibration and test
splits, and our scaffold split deliberately violates it.** Conformal prediction
requires that calibration and test compounds be drawn from the same
distribution; a scaffold split is constructed precisely so that test compounds
have core structures absent from training. Coverage therefore degrades for
unfamiliar chemistry. We measure that degradation rather than avoiding it
(§4.5): it is the honest operating condition for prospective use, where the
compound of interest is new by definition.

**Population variability is a separate quantity and is never merged with this
band.** Our parameter source reports population *mean* values, so the residuals
above describe error about the typical patient. Between-patient spread is a
distinct question, addressed separately in §3.5, and combining the two into a
single interval would misstate what is guaranteed.


### 3.5 Population variability, reported separately

Our parameter source reports population *mean* values, so the conformal
residuals of §3.4 describe error about the typical patient. Between-patient
spread is a different quantity and is reported as a separate Monte-Carlo band:
clearance and volume are drawn lognormally at a 30% coefficient of variation,
and the resulting curves summarised as a percentile envelope.

**The two bands are never merged**, because they answer different questions and
a single combined interval would misstate what is guaranteed. One is measured
and carries a coverage claim; the other is assumed and carries none.

The 30% figure is an assumption, but it is bounded by our own data. Under the
lognormal model the coefficient of variation depends on the log-scale standard
deviation alone, and taking a reciprocal preserves it, so `CV(AUC) = CV(CL)`
and `CV(Cmax) = CV(VDss)` exactly rather than approximately. The dispersion
printed in our curated sources is therefore the parameter CV directly:
diclofenac gives 18.8% and 18.7% over 8 subjects, doxorubicin 24% and 47% over
23. A 30% assumption is thus conservative on clearance and mid-range on volume.
§5.4 states why it is not narrowed and why it should not be read per drug class.


## 4 Results

All figures below are measured on the 183-compound scaffold-split test set and
regenerate from the committed splits and model.

### 4.1 Parameter accuracy

| Target | n | R² (log₁₀) | RMSE | GMFE | AFE | <2-fold | <3-fold |
|---|---:|---:|---:|---:|---:|---:|---:|
| Clearance | 183 | **0.336** | 0.531 | 2.48 | 0.96 | 50.3% | 67.8% |
| VDss | 183 | **0.503** | 0.453 | 2.22 | 0.87 | 56.8% | 71.6% |

Geometric mean fold error is 2.48 for clearance and 2.22 for volume: the
typical prediction is out by rather more than a factor of two. Average fold
error near 1 (0.96 and 0.87) indicates no large systematic bias in either
direction, so the error is dispersion rather than offset — which matters for
calibration, because a symmetric interval is then the right shape.

These figures are below the published 0.48 and 0.60, which were obtained
without a scaffold split (§2.3). §6 addresses the gap directly. *Source:
`results/table1_accuracy.csv`.*

### 4.2 Empirical coverage — the central result

| Endpoint | Nominal | Empirical | 95% CI | Half-width (log₁₀) | Fold either side |
|---|---:|---:|---|---:|---:|
| AUC(0→∞) | 95% | **96.7%** | 93.0–98.5% | 1.344 | 22.1× |
| AUC(0→∞) | 90% | **91.8%** | 86.9–95.0% | 0.941 | 8.7× |
| AUC(0→∞) | 80% | **82.0%** | 75.8–86.9% | 0.634 | 4.3× |
| AUC(0→∞) | 70% | 67.8% | 60.7–74.1% | 0.479 | 3.0× |
| Cmax(bolus) | 95% | 95.6% | 91.6–97.8% | 0.951 | 8.9× |
| Cmax(bolus) | 90% | **90.7%** | 85.6–94.1% | 0.769 | 5.9× |
| Cmax(bolus) | 80% | 79.2% | 72.8–84.5% | 0.556 | 3.6× |
| Cmax(bolus) | 70% | 68.3% | 61.2–74.6% | 0.420 | 2.6× |

**This is the paper's central claim and it is a measurement, not a
construction.** At every one of the eight points the empirical coverage falls
within the 95% confidence interval of its nominal level, so the guarantee is
kept throughout; the largest shortfall is 2.2 points and the largest excess 1.8.

The widths are the honest cost, and we report them rather than minimising them.
A 90% interval on AUC spans a factor of 8.7 either side of the point
prediction — a 76-fold total range. For a first-in-human dose decision that is
wide, and it is what a defensible 90% claim on this data costs. Narrowing it
without weakening the guarantee requires a better predictor, not a different
calibration.

§5.5 notes that three of the eight levels sit marginally below nominal, all at
the lower levels, none significantly so. *Source: `results/table2_coverage.csv`,
figure `results/fig1_calibration.png`.*

### 4.3 Per-compound widths: the interval adapts, and by how much

A fixed-width conformal interval assigns the same half-width to every compound.
Normalising the residual by the model's own ensemble spread before taking the
conformal quantile produces an interval that widens for compounds the model is
unsure about, at the same marginal coverage.

Sorting the test set into quartiles by predicted difficulty, mean absolute error
rises monotonically — 0.284, 0.342, 0.446, 0.503 log₁₀ — confirming the ordering
is real rather than cosmetic. Against the fixed ±8.7-fold baseline, the most
confident quartile reaches **±4.3-fold** and the least confident **±13.9-fold**.

Two cautions belong with this result. Conditional coverage is not guaranteed by
either method, so a flatter coverage profile across quartiles is desirable but
not promised. And the difficulty signal is moderate (§4.4), which bounds how
much normalisation can equalise the quartiles. *Source:
`studies/adaptive_intervals/`.*

### 4.4 Similarity does not predict this model's error — and it is the base paper's own applicability domain

The claim, in one sentence: **the standard way of deciding when to trust a QSAR
prediction carries no information about when to trust this one.**

Jia define an applicability domain by nearest-neighbour similarity to the
training set — verbatim, *"A common method to define a QSAR model's AD involves
predicting only compounds that meet a certain similarity threshold to their
nearest neighbor (NN) in the training set"* — with Jaccard thresholds of 0.4
and 0.5 on FCFP6 descriptors (§2.5; D-075 verified this at PMC11998014). They
are not unusual in this; it is the common construction.

We measured it on our data, over all 183 test compounds, as a Spearman
correlation against realised absolute error — recomputed 31 Dec against the
model of record:

| Candidate predictor of absolute error | Spearman | |
|---|---:|---|
| nearest-neighbour Tanimoto to **train** | **−0.002** | the applicability domain |
| nearest-neighbour Tanimoto to **calib** | −0.076 | the conformal assumption (T-8) |
| the model's own **ensemble spread**, clearance | **+0.307** | p = 2.3×10⁻⁵ |
| the model's own **ensemble spread**, VDss | **+0.434** | p = 8.4×10⁻¹⁰ |

**Zero, not weak** — and not for want of range: similarity to train runs from
0.09 to 0.90, an unrelated structure through to a close analogue, and the error
does not move across it. Coverage is likewise flat along both distances, in
quartiles, for fixed and normalised intervals alike.

**Say what this is and what it is not.** It is a measurement on *our* data with
*our* model and *our* fingerprint, on a scaffold split. It is **not** a
refutation of Jia's results, and writing it as one would be both wrong and easy
to attack. What it supports is the narrower, defensible claim: *on this task a
similarity-based applicability domain would have selected compounds no better
than chance, while the model's own disagreement with itself ranks its errors* —
which is why §4.3's intervals are normalised by ensemble spread and not by
similarity.

**Why it is unsurprising, which is the part that makes it publishable rather
than anomalous.** Clearance is set by metabolic enzymes and transporters, and
those respond to features a structural fingerprint represents badly. One
fluorine blocking a site of metabolism can shift clearance several-fold while
barely moving a Morgan fingerprint; two unrelated scaffolds cleared by the same
CYP behave alike. A fingerprint measures what a molecule *looks like*; clearance
depends on what an enzyme *does to it*.


**The same study answers T-8, so report both from it.** Coverage does *not*
measurably degrade with distance from the calibration set here — it is flat
along that distance in quartiles, for fixed and normalised intervals alike.
T-8 predicts degradation in principle and the honest report is that we looked
for it at n = 183 and did not find it, which bounds the claim rather than
making it. A small degradation could hide at this sample size; the Spearman
correlations above are the stronger evidence because they use every compound
and do not depend on bin edges.



### 4.5 Calibrating the endpoint versus propagating parameter intervals

§3.4 argues that the three routes differ; this is the measurement behind it.

| Route | Empirical coverage, 90% nominal | Width at 1 h | Usable |
|---|---|---:|---|
| Envelope of the CL×V box | 92.9–98.4% across times | 25,619× | no |
| Sampling inside the box | no guarantee | — | no |
| Calibrating the endpoint | 91.8% | 37× | **yes** |

The envelope **over-covers**: it is a valid interval, and we had
pre-registered the prediction that it would not be. That prediction was wrong
and is reported as wrong, because the weaker claim is the one the data
supports. What disqualifies the envelope is not invalidity but width — at one
hour it spans four orders of magnitude, and its lower bound falls below the
analytical limit of quantification for 55% of compounds, meaning the interval
includes "undetectable" for more than half the test set. **An interval that
cannot be wrong cannot inform a decision either.**

Sampling inside the box is the construction this design exists to prevent. It
produces a cloud of curves that looks exactly like a confidence band — narrow
where the sampled curves agree, wide where they diverge — and has no coverage
property whatsoever. Its visual resemblance to a calibrated band is precisely
what makes it dangerous. *Source: `studies/endpoint_vs_propagation/`.*

### 4.6 Against measured human profiles

Three curated human profiles are available (§5.1): diclofenac, doxorubicin and
midazolam, each digitised from a published intravenous study with its source
recorded.

Validating the simulator against them requires care, because non-compartmental
analysis of our own simulated curve would merely recover `Dose/CL`. The
comparison is therefore between non-compartmental analysis of the **observed**
curve and the **analytic** prediction, using the compounds' literature
parameters rather than predicted ones so the predictor is not in the way:

| Compound | Observed window | Observed t½ | t½ from ln2·V/CL | AUC(0→∞) observed | Predicted/observed |
|---|---|---:|---:|---:|---:|
| Diclofenac | 0.05–2 h | 0.47 h | 0.73 h | 3,833 | 1.38 |
| Doxorubicin | 0.25–72 h | 32.9 h | 16.9 h | 2,502 | 0.78 |
| Midazolam | 0.08–5 h | 1.67 h | 2.40 h | 165 | 1.90 |

Agreement within 0.78–1.90 fold on three compounds is consistent with the
simulator being arithmetically correct; it is far too small a sample to be a
validation of the *predictions*, and §5.1 says so. The half-life column shows
the one-compartment model's limit directly (§5.2). *Source:
`studies/simulator_validation/`, figure `results/fig2_profiles.png`.*

### 4.7 Intervals that change a decision

To show the intervals do work rather than merely exist, a tool-calling agent is
given predicted exposures with their calibrated bands and asked to rank
compounds. Where two compounds' intervals overlap it declines to rank them,
and where they separate it ranks them. This is a demonstration that a
calibrated band supports abstention — the behaviour a point prediction cannot
support — and is not itself a claim about agent performance. *Source:
`studies/agent_discrimination/`.*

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

## 6 Why we did not pursue a better predictor

Our clearance R² of 0.336 is below the published 0.48, and a reader is entitled
to ask why we did not close that gap before reporting a calibration layer built
on top of it. Three reasons, in order of weight.

### 6.1 The predictor is instrumental to the claim, not part of it

The object of this work is a confidence band with a stated coverage level and a
measurement of whether it is achieved. That object is unchanged by the accuracy
of the predictions underneath it: conformal calibration is **distribution-free**
and makes no assumption about the quality of the underlying model. A better
predictor produces smaller residuals and therefore narrower intervals at the
same nominal coverage — a quantitative improvement in usefulness — but it does
not alter what is being promised, nor whether the promise is kept.

Put concretely: the 90% AUC interval is currently ±8.7-fold. A predictor
reaching the published ceiling would narrow that, and the narrowing would be
worth having. It would not change the fact that the interval covers 91.8% of
held-out compounds against a 90% claim, which is the result.

This is also why the trigger governing this decision was rewritten to read on
**coverage rather than on R²** (D-074). The question a calibration paper must
ask of its predictor is not "is it accurate enough" but *"does the band still
deliver what it promises, at a width someone can act on?"* Today it does.

### 6.2 The comparison is not like-for-like, so the gap is smaller than it looks

§2.3 sets this out and it is not repeated here beyond the essential: 0.48 was
obtained on an approximately 88%/12% split with leakage controlled only by
removing training compounds sharing identical descriptors, and the words
*scaffold*, *Murcko* and *Bemis* appear nowhere in that paper. Their test
compounds share core structures with their training set; ours do not, and we
deduplicate by InChIKey besides.

The two numbers therefore measure different tasks, and the lower one measures
the harder. **How much of the 0.14 gap is attributable to split difficulty we
did not determine**, and we do not claim it accounts for all of it. Determining
it would require reproducing their protocol on our data, which is a worthwhile
experiment and one we did not run.

### 6.3 The remaining headroom is likely physical rather than algorithmic

Clearance is set by metabolic enzyme and transporter activity and by
between-person variability. Reported accuracy in this area has been roughly
stable across model classes — random forests, consensus models and
message-passing networks alike — which is the pattern expected when the
limiting factor is the information available in a structure rather than the
capacity of the model reading it.

Our own §4.4 result is consistent with that reading, and is the nearest thing
we have to direct evidence for it: structural similarity to the training set
carries **no** information about this model's error (Spearman −0.002 over 183
compounds). A representation whose neighbourhood structure does not predict
where the model fails is unlikely to be the thing holding the model back; one
fluorine blocking a site of metabolism can move clearance several-fold while
barely moving a fingerprint.

This is an inference, not a proof, and we mark it as such.

### 6.4 What we did not do, and what would settle it

We prepared but did not run a multi-task extension with fraction-unbound and
Caco-2 permeability as auxiliary tasks — the two endpoints for which
substantially more public data exists. We report this rather than omitting it,
and note two things learned in preparing it that bear on anyone attempting it:

- The auxiliary data is less plentiful than "far more data exists" suggests:
  1,797 and 906 compounds against our training split of 852, before any
  deduplication.
- **A multi-task model shares one encoder, so auxiliary labels for a
  calibration or test compound fit the representation to a compound we then
  evaluate on.** This is not label leakage and it is invisible to a leakage test
  that checks only the three splits of the primary target, but it is what such
  tests exist to prevent. Calibration and test compounds must be treated
  **identically**, because conformal coverage requires them to be exchangeable;
  an auxiliary table covering one and not the other voids every coverage figure
  reported here.

**What would change the decision** is not a better R². It is either the
calibration claim failing — coverage falling short of its nominal level, or the
width needed to reach it ceasing to be decision-useful — or evidence that the
representation, rather than the biology, is the binding constraint. §4.2 and
§4.4 respectively are where those would show up, and neither does at present.


## 7 Reproducibility

Every reported number is produced from committed artefacts by a committed
script, and carries the commit hash of the code that produced it. The two
headline tables regenerate byte-identical from the committed splits and model.

- **Environment** pinned to exact versions.
- **Splits** frozen by seed and commit hash and never regenerated; the
  superseded v1 split is retained with its own numbers attached rather than
  overwritten.
- **Tests**: 358, run on every change, including four that assert split
  disjointness on the committed data and a set that pins the published
  interface surface.
- **Decision record**: 76 numbered entries recording what was decided and why,
  corrections included. Several entries record errors found in earlier
  entries — the superseded AUC target, a miscounted compound set, a misnumbered
  figure in the base paper — and these are deliberately left visible.
- **Verification**: `documents/FACTCHECK.md` traces every numeric claim to a
  primary source, records the seven errors that audit found, and names the one
  that remains open.

A paper that catches its own errors in writing is more credible than one that
presents a clean surface, and the decision record is offered in that spirit.

## Acknowledgements

Project guide Ms. D. B. Santoshi. Base reference Jia et al. (2025).

## Data and code availability

Repository: `https://github.com/Yasaswini-ch/mol2pat`. Curated profiles,
endpoints, frozen splits, the fitted model and every study output are
committed. Source data is redistributed from PKSmart under its own licence; the
base paper is open access at PMC11998014.

## A note on the D-numbers

Parenthetical references of the form **D-071** point to numbered entries in
`documents/DECISIONS.md`, the project's decision record. They are retained in
this draft because each is the audit trail for the claim it follows, and they
should be replaced by ordinary citations or footnotes before submission —
there are 16 of them. They are not references to published literature.

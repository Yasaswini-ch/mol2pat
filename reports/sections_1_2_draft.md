# §§1-2 Introduction and Related work — draft prose

Draft 31 Dec 2026 by P1, for `reports/PAPER_SKELETON.md`. Prose to be edited,
not notes. These two sections carry the novelty claim, which is the one thing in
the paper a reviewer will attack first, so the wording of §1's third paragraph
and §2's last are deliberate and should survive editing.

> **One blocker before submission, flagged here because §2 cannot be finished
> without it: `Li 2024` has no reference.** It is cited ten times across the
> repository — including in CLAUDE.md §4's target table and the glossary —
> carrying a clearance R² of **0.546**, with no DOI, journal, volume or author
> list recorded anywhere. Jia is fully referenced and now verified at source
> (D-075); Li is not, and a paper cannot cite it as it stands. Either supply the
> reference and check the 0.546 at source, or drop the citation and the figure
> with it. The draft below marks every place it appears with **[Li-ref]**.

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

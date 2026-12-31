# §3.4 Conformal calibration at the exposure endpoint — draft prose

Draft 31 Dec 2026 by P1, for `reports/PAPER_SKELETON.md` §3.4. Prose to be
edited, not notes. Every number is traceable: `q` values from
`results/`, the ablation from `studies/endpoint_vs_propagation/`, the
decisions from D-001, D-028, D-039.

---

## 3.4 Conformal calibration at the exposure endpoint

A pharmacokinetic model predicts parameters; a dose decision is made on an
exposure. Our predictor returns clearance and volume of distribution, but what
a clinician or a medicinal chemist reads is the area under the
concentration-time curve, the peak concentration, or the concentration at a
particular hour. Any uncertainty statement that is to be useful must therefore
attach to the reported exposure, not to the parameters behind it. This section
sets out how we do that, why the obvious alternative is unsuitable despite
being valid, and exactly where our construction stops applying.

### 3.4.1 Split conformal prediction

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

### 3.4.2 Why the endpoint, and why this costs no calibration data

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

### 3.4.3 Where the identity stops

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

### 3.4.4 Three things called propagation, only one of which is sound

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

### 3.4.5 What the guarantee does and does not say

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

# Results

Every measured number in the project, in one place, with the commit that
produced it. Working tables are regenerated into `results/` and
`studies/`; this document is the reading version and says what each
number means.

Last reviewed 25 Dec 2026. Split of record: `data/splits_scaffold_balanced/`
(852 train / 183 calibration / 183 test).

---

## 1. The headline: does the band hold?

This is the project's claim. Measured on 183 test compounds the model never
trained on, produced by `scripts/10_make_results.py`.

### AUC(0→∞)

| Nominal | Empirical | 95% CI | Gap | Half-width (log10) | Fold either side |
|---|---|---|---:|---:|---|
| 95% | **96.7%** | 93.0 – 98.5% | +1.7 | 1.344 | 22.1× |
| 90% | **91.8%** | 86.9 – 95.0% | +1.8 | 0.941 | 8.7× |
| 80% | **82.0%** | 75.8 – 86.9% | +2.0 | 0.634 | 4.3× |
| 70% | **67.8%** | 60.7 – 74.1% | −2.2 | 0.479 | 3.0× |

### Cmax(bolus)

| Nominal | Empirical | 95% CI | Gap | Half-width (log10) | Fold either side |
|---|---|---|---:|---:|---|
| 95% | **95.6%** | 91.6 – 97.8% | +0.6 | 0.951 | 8.9× |
| 90% | **90.7%** | 85.6 – 94.1% | +0.7 | 0.769 | 5.9× |
| 80% | **79.2%** | 72.8 – 84.5% | −0.8 | 0.556 | 3.6× |
| 70% | **68.3%** | 61.2 – 74.6% | −1.7 | 0.420 | 2.6× |

**Every row lands within about two points of its promise, and every
confidence interval contains the nominal level.** The calibration layer
works. This is measured, not asserted, and it is the result the project
exists to produce.

**The intervals are wide** — 8.7-fold either side at 90% on AUC. That is the
honest answer, not a defect to hide. Narrowing an interval by weakening its
guarantee would destroy the only thing the project has.

Two things stop that being the end of the story, and a reader should not
leave this section without them. **The 8.7× is an average handed to every
compound equally**; section 3.2 shows the most confident quarter gets
±4.3× at the same 90% guarantee. And **the width is a property of the
problem, not of this model**: Jia et al. land AUC within 2-fold for only
43% of compounds (section 4), so errors of this size are what the field
actually produces. A band that honestly covers 90% of them has to be wide.
The choice is not between a wide honest band and a narrow honest one — it
is between a wide honest band and a narrow wrong one.

**A note on which direction is safe**, since the intuition runs the other
way. The band is symmetric in log space, so lowering the confidence level
pulls the *upper* bound on exposure down as well. Upper exposure is the
toxicity-relevant end. Narrowing the band therefore makes a compound look
safer than the evidence supports, which is the one direction an uncertainty
estimate must never fail in. Report the level you promised.

---

## 2. Point accuracy

| Target | n | R² (log10) | RMSE | GMFE | AFE | Within 2× | Within 3× |
|---|---:|---:|---:|---:|---:|---|---|
| Clearance | 183 | **0.336** | 0.531 | 2.48 | 0.96 | 50.3% | 67.8% |
| VDss | 183 | **0.503** | 0.453 | 2.22 | 0.87 | 56.8% | 71.6% |

### How to read these against the literature

| Target | Ours | Published | Source |
|---|---|---|---|
| Clearance | 0.336 | 0.48 – 0.55 | Li 2024 (0.546), Jia 2025 (0.48) |
| VDss | 0.503 | ~0.60 | Jia 2025 |

**VDss is at the published level. Clearance is below it**, and the live
trigger in the plan was "below 0.4", so this is a known open item.

Two things make a direct comparison unfair in our favour and must be stated
whenever these numbers are:

1. **Jia used no scaffold split** — 88/12, with leakage controlled only by
   removing training compounds sharing identical descriptors. Their test set
   shares scaffolds with training, so 0.48 is measured on an easier task.
2. **Our InChIKey removal is the stronger control** (invariant I-3).

So a lower R² here is not necessarily a worse model. It is verified from the
paper rather than assumed (D-042).

### Why ~0.5 is the ceiling, not a failure

Clearance depends on liver enzyme expression, transporter proteins and
between-person genetic variation. None of that is present in a 2D structural
drawing. The limit is physical, not algorithmic, and chasing 0.8 is chasing
something that is not there.

**Do not read the endpoint accuracy off the parameter accuracy.** Jia's
within-2-fold figures are 43% on AUC and 39% on Cmax, against 64% and 62% on
the parameters those endpoints come from. Endpoints are harder than their
parameters. An earlier version of our own notes had merged these two rows and
was wrong (D-042).

---

## 3. The seven studies

Each answers one question with a committed script and its own `STUDY.md`.

### 3.1 Endpoint calibration vs parameter propagation
`studies/endpoint_vs_propagation/`, commit `348b7fc`

**Question.** I-1 forbids assembling an interval by propagating CL and V
intervals. Is that actually necessary, or is it over-caution?

**Finding — and it corrected our own documentation.** We had written that
propagation *fails* and produces an invalid interval. That was too strong.
Measured, the envelope of the CL×V box **over-covers**: 92.9–98.4% against a
90% promise. It is valid. It is also **25,619-fold wide at 1 h** against the
endpoint route's 37-fold, with the lower bound under the assay floor for 55%
of compounds.

So the honest claim is stronger than the one we started with: the envelope is
not wrong, it is *useless*. **An interval that cannot be wrong cannot inform a
decision either.** CLAUDE.md I-1 was rewritten to say this (D-028, D-039).

The genuinely forbidden route is the third one: **sampling inside the box**,
which looks exactly like a confidence band and carries no guarantee at all.

### 3.2 Does a normalised interval adapt to difficulty?
`studies/adaptive_intervals/`, commit `348b7fc`

**Question.** A constant-width interval cannot widen for unfamiliar chemistry
(trap T-6). Does the normalised version fix that?

**Finding — yes, and this is where a wide band becomes usable.** The
ensemble spread ranks difficulty correctly *before any truth is known*, and
normalising moves width onto that ranking at no cost to the marginal
guarantee.

| Quartile (by the model's own spread) | Mean abs error | Fixed | Normalised |
|---|---:|---:|---:|
| Q1 easiest | 0.284 | ±8.7× | **±4.3×** |
| Q2 | 0.342 | ±8.7× | ±6.3× |
| Q3 | 0.446 | ±8.7× | ±8.3× |
| Q4 hardest | 0.503 | ±8.7× | ±13.9× |

Mean error rises monotonically across the quartiles, which is exactly the
property trap T-6 needs. **For the most confident quarter of compounds the
interval is half the headline width at the same 90% guarantee** — 4.3-fold
either side against 8.7. The interval is not uniformly narrower; it is
narrower where the model earns it and wider where it does not.

Marginal coverage is unchanged at 91.8% either way, so marginal coverage
alone cannot tell the two methods apart — which is why the quartile view
exists.

> **This section used to say the opposite** — that the widths "do not track
> error on this data, because nothing we have measured predicts this model's
> error". That generalised 3.3's *structural similarity* null (Tanimoto,
> Spearman −0.002) to the ensemble spread, which is a different predictor
> with real signal (+0.307). 3.3 had it right and this section contradicted
> it. The error mattered: it wrote off the one result that answers "an
> 8.7-fold band is too wide to use".

**Do NOT claim normalising fixes conditional coverage.** The quartile
coverages move the right way, but their confidence intervals overlap and
n ≈ 46 per quartile cannot settle it. Conditional coverage is guaranteed by
neither method (T-7).

### 3.3 Can we tell when the model is out of its depth?
`studies/ood_degradation/`, commit `348b7fc`

**Question.** T-8 says coverage degrades out of distribution. Out of *which*
distribution, and can we detect it per compound?

**Finding — a null for structure, a signal for the model itself.** Three
predictors of absolute error were measured on all 183 test compounds:

| Predictor of absolute error | Spearman |
|---|---:|
| nearest-neighbour Tanimoto to train | **−0.002** |
| nearest-neighbour Tanimoto to calib | −0.076 |
| the model's own ensemble spread | **+0.307** |

**Consequence.** Do not build an applicability domain on structural
similarity: it would flag the wrong compounds. The ensemble spread is the
candidate that has signal, and D-057 acts on it. It is weak — the same
correlation on the calibration split is only +0.12 on clearance — so it is
enough to rank compounds by difficulty and not enough to claim per-compound
coverage.

**Why structure fails here, which makes it less surprising.** Clearance is
set by metabolic enzymes and transporters. One fluorine blocking a site of
metabolism can shift clearance several fold while barely moving a Morgan
fingerprint, and two unrelated compounds cleared by the same enzyme behave
alike. Structural neighbourhood is a poor proxy for pharmacokinetic
neighbourhood.

### 3.4 A scaffold split can pass its test and still be degenerate
`studies/split_degeneracy/`, commit `599f531`

**Question.** Our v1 split passes the standard check — no Murcko scaffold in
two splits. Is passing that check enough?

**Finding — no, and this one changed the project.** v1's calibration set held
**no acyclic compounds** while its test set held **40**. The two sets were
not exchangeable by construction, which is precisely the assumption conformal
prediction needs. A 90% interval delivered **84.9%**.

**Consequence.** The balanced split became the split of record (D-026); v1 is
kept frozen and superseded, with its numbers still attached to it (I-2).
Every coverage figure in section 1 is on the balanced split.

### 3.5 Do RDKit descriptors help?
`studies/descriptors/`, commit `2975c65`

**Question.** Li 2024 reports that adding physicochemical descriptors to a
fingerprint improves prediction. Does it here?

**Finding.** Yes for **VDss**, adopted. Not for clearance. The asymmetry is
measured rather than assumed, and `predict.py` reflects it (D-032).

### 3.6 Does the agent discriminate once widths vary?
`studies/agent_discrimination/`, commit `48dac6c`

**Question.** D-048 found `rank_compounds` declining 183 of 183, because one
shared interval width makes every threshold all-or-none. Does a per-compound
width let it choose?

**Finding.** Yes, and the choice is informative. With a constant width
nothing is accepted at any budget. With per-compound widths and a 50% accept
budget set on calibration, clearance accepts 117 of 183 and the accepted
group's mean log10 error is **0.350 against 0.473 for the declined** - the
agent keeps the compounds it is actually better on. VDss accepts 86 of 183,
0.236 against 0.443.

**What it does not settle.** The budget is set on calib and the realised test
fraction differs - a 25% budget accepts 34% of clearance - which is stated
rather than corrected. The accepted group's coverage is measured, not
promised: the conformal guarantee is marginal (T-7), and selecting a subgroup
is exactly what it does not cover. **The section 6 change is additive but
still unratified; it needs P2** (D-057).

### 3.7 Do the predictions match measured patients?
`studies/three_curves/`, commit `25f5f48`

**Question.** Every other number here takes its truth from Lombardo, the same
database the model trains on - different compounds, disjoint by InChIKey, so
not leakage, but the same measurement tradition. Do the predictions match
data measured in people?

**Finding.** On the two compounds whose papers report AUC(0→∞) themselves,
so no digitisation enters: **doxorubicin 0.98× and diclofenac 1.08×.**
Midazolam, whose truth is a trapezoid off the curve, reads 1.59× once the
prediction is truncated to the same window (3.23× if that is not done - trap
T-2). Diclofenac's Cmax reads 0.47×, under-predicted two-fold, which is the
direction trap T-3 requires.

**The useful part is not the agreement.** Midazolam's residual 1.59× is not
model error against Lombardo: Lombardo's own parameters give 1.61× on the
same basis. Model and database agree with each other and both overshoot
these particular subjects, which only a real curve can show. Going the other
way, Lombardo reproduces the trials' own AUC to 0.98× and 0.75×, which is
weak evidence that the 183-compound result is not an artefact of scoring a
database against itself.

**n = 3 measures nothing.** All three land inside the band at every level,
and the exact binomial interval on 3 of 3 runs from roughly 29% to 100% -
consistent with a well-calibrated band and equally with a broken one. **This
must never be quoted against the 91.8%.** What three curves can do is catch a
gross failure - a unit slip, a systematic 10×, a shape the simulator cannot
produce - and they found none.

---

## 4. The curated human curves

Three so far, and since 28 Dec they live at the contract path:
`data/profiles/profiles.csv` holds all three curves and
`data/profiles/endpoints.csv` the two reported endpoint rows (D-062). The
`PILOT_*.csv` copies are kept rather than deleted. Each curve carries its own
limitation in its own `source` column, because a limit travels with the data
or it does not travel at all.

**The pool these came from is measured, not unexplored.** Across D-058,
D-059 and D-060, **0 usable curves came out of 21 compounds and 81 papers**,
and the reported-endpoint route adds none - not one paper that survived the
screens lacked an AUC table, so the figure requirement was never the
constraint. All three curves here were found before either screen existed.
Treat n = 3 as close to what open-access PMC will give, not as a number that
grows with more effort.

| Drug | Points | Dose | Source | Limitation |
|---|---:|---|---|---|
| Midazolam | 15 | 0.1 mg/kg | PMC1853074 | semi-log source, good |
| Doxorubicin | 9 | 1.746 mg/kg | PMC6997100 | mg/m² dosing, Part A means, ±2.6% from BSA rounding (D-063); sarcoma patients, not healthy adults |
| Diclofenac | 11 | 1.1108 mg/kg | PMC6746683 | **linear axis — Cmax only** |

Plotted in `results/fig2_profiles.png`.

### Digitisation accuracy was measured, not assumed (D-050)

Against the source paper's own reported table:

| Quantity | Error |
|---|---|
| Cmax | +5.1% |
| AUC, linear trapezoid | −6.3% |
| AUC, log trapezoid | −19.4% |
| Terminal half-life | −9.7% |

A 20% reading error is **8.4% of the 90% half-width**, and the paper's own
between-patient variation is 47% on Cmax and 24–25% on AUC. **The source is
noisier than our reading of it.** Report ±5% on read points and ±10% on
derived AUC.

### A linear y-axis gives Cmax and nothing else (D-054)

Diclofenac came from a linear-axis figure. Cmax read to **+0.5%**. AUC came
out **−30.7%** and half-life **−63.7%**, because the tail is unreadable when
the axis is linear. This is now a curation rule, not a one-off.

---

## 5. What has not worked yet

**The agent declines 183 of 183 compounds** at every confidence level
(D-048). Full interval widths are 2.688 / 1.882 / 1.268 / 0.958 log10 against
a usability threshold of 0.7. Not a threshold to tune: one scalar `q` applies
to every compound, so any threshold is all-or-nothing. Its reported
false-accept rate of **0.00 is vacuous** — an agent that declines everything
can never falsely accept.

**Nothing is known to predict difficulty** (3.3), which is what a per-compound
width would need.

**`endpoints.py` is imported by nothing but its own checker and tests —
but `endpoints.csv` is read.** `scripts/26_three_curves.py` takes the AUC
of doxorubicin and diclofenac from it, so two of the three fold errors in
`studies/three_curves/STUDY.md` already rest on stated endpoints rather
than digitised curves. D-056 was signed off by P2 on 26 Dec 2026, so the
route is neither waiting on a decision nor unused; what is still unused is
the module's validators and its `dispersion` column. This paragraph read
"`endpoints.py` is read by nothing" until 29 Dec 2026.

---

## 6. Rules for quoting these numbers

- **Never write that a particular compound has 90% coverage.** The guarantee
  is marginal — across the population, not conditional on one compound
  (trap T-7).
- **Never merge the population band with the conformal band.** The 30% CV
  population spread is assumed, not measured; the conformal interval is
  guaranteed. They answer different questions (I-7).
- **Always name the split.** A coverage number without its split is
  meaningless, which is why `results/RESULTS.md` names it on line one.
- **Always carry the commit.** A number without a hash is not a result
  (CLAUDE.md §8).

---

## 7. Sources

- Machine-generated tables: `results/table1_accuracy.md`,
  `results/table2_coverage.md`, `results/RESULTS.md`
- Studies: `studies/*/STUDY.md`
- Figures: `results/fig1_calibration.{png,pdf}`,
  `results/fig2_profiles.{png,pdf}`, and one per study
- Reasoning behind every choice: [DECISIONS.md](DECISIONS.md)

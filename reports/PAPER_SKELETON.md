# Paper skeleton

**From Molecule to Patient: Uncertainty-Aware Machine Learning for Predicting
Human Pharmacokinetics**

Status: skeleton only, 31 Dec 2026, by P1. Every number below already exists in
the repository and is cited to the decision or study that produced it — nothing
here needs new experiments. **Write the prose; do not re-derive the results.**

> **Deadline reality.** Submission 1 Mar 2027. P1 unavailable from 3 Feb. The
> sections marked **[P1]** need someone who knows why the numbers are what they
> are, and should be drafted before 3 Feb. The rest can be assembled after.

---

## The claim, in one sentence

Write this on a card and check every section against it:

> **Point predictions of human PK at our accuracy already exist. What does not
> exist is a confidence band carried through to the reported endpoint with a
> stated coverage level and measured against it.**

D-042 is the authority for the sharp form. The blunt version — "nobody shows a
band" — is **refutable by one glance at Jia's Figure 9**, which plots a spread
across five tissue-distribution models. That band has no probabilistic reading
and no coverage claim, which is the whole difference. A reviewer who knows the
paper will raise this, so pre-empt it in the introduction rather than defending
it in rebuttal.

---

## 1. Introduction  **[P1]**

> **Drafted in full: `reports/sections_1_2_draft.md`** (31 Dec), with §2.
> Prose, not notes. **It flags one submission blocker: `Li 2024` has no
> reference anywhere in this repository** - no DOI, journal or authors -
> while carrying a clearance R² of 0.546 that sits in CLAUDE.md §4's target
> table. Every place it appears is marked [Li-ref] in the draft. Supply the
> reference and check 0.546 at source, or drop both.

- The problem: structure → human concentration-time curve, and why a point
  prediction is not usable for a dose decision.
- What exists: Jia 2025 (DOI 10.1021/acs.jmedchem.5c00340), Li 2024.
- The gap, in the sharp form above.
- Contribution list, three items:
  1. Conformal calibration **attached to the reported endpoint**, not to the
     parameters (I-1, D-001).
  2. A measured demonstration that the obvious alternative — propagating
     parameter intervals — is valid but useless (D-028, D-039).
  3. Coverage measured at four levels against curated human profiles, with the
     widths that buy it.

Do **not** claim a better predictor. Section 6 explains why we do not have one
and why that is fine.

## 2. Related work  **[P1]**

- Jia 2025 and Li 2024 for parameter prediction. Cite Jia as *J. Med. Chem.*
  68(7) 7737–7750, DOI 10.1021/acs.jmedchem.5c00340, **open access at
  PMC11998014**, and give the section with each figure — Table 2 §2.3 for the
  parameters, §2.4 for the endpoints, §4.3 for the split — so a reader can
  check each at source (D-075).
- Conformal prediction: split conformal, and why marginal not conditional (T-7).
- **The honest comparison paragraph.** Jia reports R² 0.48 (CL) and 0.60 (VDss)
  on an 88/12 split (**Methods §4.3**) with `scaffold` appearing **zero times**
in the paper, Methods included, with
  leakage controlled only by removing training compounds sharing identical
  descriptors (D-042). State this plainly once, here, so §5 can refer back.

## 3. Methods

### 3.1 Data  *(assemblable)*
Lombardo, Berellini & Obach 2018 via the PKSmart redistribution. **The paper
covers 1,352 drugs; the redistribution we use holds 1,283** - cite the number
for the file the methods describe, not the paper (DECISIONS.md:234).
CL in mL/min/kg converted by **0.06** to L/h/kg (I-5, D-012). Explicitly: TDC's
`Clearance_Hepatocyte_AZ` and `Clearance_Microsome_AZ` are **in vitro** assays
in different units and are never a source (I-3).

### 3.2 Splits and leakage  *(assemblable, cite D-026)*
Bemis-Murcko scaffold split, 70/15/15, **seed 20261218, commit `3bd6aaa`**.
Deduplication by **InChIKey** against a shared Lombardo lineage, asserted by
`tests/test_leakage.py`.

**Include the v1 failure — it is a result, not an embarrassment.** v1's
calibration set held no acyclic compounds while its test set held 40, so a 90%
interval delivered **84.9%** (95% CI 79.0–89.3). The guarantee failing is the
one thing the project cannot ship, so the split was replaced and v1 kept frozen
(D-020, D-022, D-026). → `studies/split_degeneracy/`, which the index marks for
**Methods or a supplement**: it is a general point about scaffold splitting.

### 3.3 Predictor  *(assemblable)*
Random forest of record; feature set **per target** — VDss takes RDKit
descriptors alongside the fingerprint, clearance keeps the fingerprint alone
(D-031, D-032). Chemprop ensemble built, tested, **kept but not adopted**
(D-025); say so rather than omitting it.

### 3.4 Conformal calibration at the endpoint  **[P1]** — *the core section*

> **Drafted in full: `reports/section_3_4_draft.md`** (31 Dec). Prose, not
> notes. The outline below is what it covers; edit the draft rather than
> starting again.

State the exactness result first, because it is what makes the method legitimate:

> `AUC(0→∞) = Dose/CL` and `Cmax(bolus) = Dose/V` are each monotone in **one**
> parameter, so an interval on that parameter transfers across **exactly**.
> Both routes must agree here, and that agreement is the correctness check.

Then where it stops: `C(t)` at finite t, `AUC(0→t_last)`, infusion Cmax and
every two-compartment endpoint depend on CL **and** V.

Then the **three-way distinction** (I-1, D-039) — this table, or its prose
equivalent, is the paper's most important paragraph:

| Route | Guarantee | Usable |
|---|---|---|
| Envelope of the CL×V box | **valid** — over-covers, 92.9–98.4% against a 90% promise | **no** — 25,619-fold wide at 1 h vs the endpoint's 37-fold; lower bound under the assay floor for 55% of compounds |
| Sampling inside the box | **none at all** | — |
| Calibrating the endpoint | valid | **yes** |

The middle row is the one that looks like a confidence band and carries no
guarantee. The envelope is **not wrong** — say "useless", which is the stronger
and more defensible claim: *an interval that cannot be wrong cannot inform a
decision either.*

### 3.5 Population variability, kept separate  *(assemblable, D-070)*
30% CV on CL and VDss, lognormal. **Reported separately from the conformal band
and never merged** (I-7, T-5) — they answer different questions.

Justification, now measured rather than assumed: under the lognormal model
`CV(AUC) = CV(CL)` and `CV(Cmax) = CV(VDss)` **exactly**, because a lognormal's
CV depends on σ alone and `1/X` keeps that σ. So the dispersion our source
papers print *is* the parameter CV: diclofenac (n=8) 18.8% / 18.7%,
doxorubicin (n=23) 24% / 47%. **30% is conservative on CL and mid-range on
VDss**, and is not narrowed because understating between-patient spread is the
unsafe direction.

---

## 4. Results

### 4.1 Parameter accuracy  → `results/table1_accuracy.csv`
Report as-is, n = 183:

| Target | R² | RMSE | GMFE | AFE | <2-fold | <3-fold |
|---|---:|---:|---:|---:|---:|---:|
| Clearance | **0.336** | 0.531 | 2.48 | 0.96 | 50.3% | 67.8% |
| VDss | **0.503** | 0.453 | 2.22 | 0.87 | 56.8% | 71.6% |

One sentence, no hedging, pointing at §2's comparison paragraph: **a lower
number on a strictly harder and more honestly controlled task.** D-073 is the
decision not to chase it; §6 carries the argument.

### 4.2 Coverage — the headline  → `results/fig1_calibration.png`  **[P1]**
The four-level table, with the width each level costs. This is the paper's
central result and the one nobody else reports.

### 4.3 Width is the finding, not a caveat  → `studies/adaptive_intervals/`
Normalised (per-compound) widths against the fixed-width baseline at matched
marginal coverage: the most confident quartile reaches **±4.3×** against the
fixed **±8.7×**, the least confident **±13.9×**. Mean absolute error rises
monotonically across those quartiles (0.284 → 0.342 → 0.446 → 0.503), which is
what makes the ordering real rather than cosmetic.

**Be careful here, and D-030 is why.** Nearest-neighbour Tanimoto carries **no**
information about this model's error (Spearman −0.00) — do not build an
applicability domain on it. Ensemble spread does (+0.31 CL, +0.43 VDss) and is
what the normalised interval uses. RESULTS.md §3.2 once said the opposite and
was corrected; do not reintroduce it.

### 4.4 Similarity does not predict this model's error — and it is the base
paper's own applicability domain  **[P1]**  → `studies/ood_degradation/`

*Added 31 Dec. This is a second contribution the project already owns and had
not been reporting. The study is run, committed and needs nothing new.*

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

Cite D-030 (the null result, with the caveat that it is one model on one split)
and D-075 (the base paper's AD, verified at source).

**The same study answers T-8, so report both from it.** Coverage does *not*
measurably degrade with distance from the calibration set here — it is flat
along that distance in quartiles, for fixed and normalised intervals alike.
T-8 predicts degradation in principle and the honest report is that we looked
for it at n = 183 and did not find it, which bounds the claim rather than
making it. A small degradation could hide at this sample size; the Spearman
correlations above are the stronger evidence because they use every compound
and do not depend on bin edges.

**One caution for whoever writes this up.** `predict_batch` defaults to the
superseded v1 model, so the same four correlations computed without naming the
model of record come out at **+0.746 and +0.768** — 2.4× and 1.8× inflated,
because v2's test compounds sit in v1's training set. Pass the model explicitly;
see D-076.

### 4.5 Endpoint vs propagation  → `studies/endpoint_vs_propagation/`
The ablation behind §3.4's table. This is the section that converts I-1 from an
assertion into a measurement.

### 4.6 Against measured human curves  → `results/fig2_profiles.png`
- `studies/three_curves/` — the three curated curves, n = 3.
- `studies/simulator_validation/` — NCA on each measured curve against the
  analytic prediction, using **frozen parameters** so the predictor is not in
  the way: `Dose/CL` lands within **0.78–1.90 fold** (D-071).

### 4.7 The agent  → `studies/agent_discrimination/`
It declines to rank compounds whose intervals do not separate (D-048). Keep
this short; it is a demonstration, not a claim.

---

## 5. Limitations  **[P1]** — *write this section properly; it is the strongest one*

> **Drafted in full: `reports/section_5_draft.md`** (31 Dec). Prose, not notes,
> in seven subsections. Edit that rather than starting again. It adds three
> limitations this outline omitted: the half-life disagreement (5.2), the
> three levels that under-cover (5.5), and that the reported model is a forest
> rather than the D-MPNN (5.7).

A reviewer trusts a paper that states these before being asked.

1. **n = 3 curated curves.** Not a shortfall of effort: **21 compounds and 81
   papers screened, 0 usable curves** (D-058, D-059, D-060, counts corrected in
   D-068). The endpoint-oriented route reached nothing the figure route did not
   — the bottleneck is the open-access IV single-dose adult pool itself. Report
   the funnel; it is evidence about the field, not about us.
2. **One-compartment model.** Under-predicts Cmax for bi-exponential drugs
   because true C0 uses the central volume, smaller than VDss (T-3). AUC is
   unaffected: `AUC = Dose/CL` holds for any linear model.
3. **Population CV is per-project, not per-class** (D-070). Two compounds cannot
   establish a per-class value and real CV varies by class.
4. **NCA omits the head of the curve** (D-071). The trapezoid starts at the
   first sample and an IV bolus peaks before anyone draws blood: **≥23% of
   diclofenac's and ≥27% of doxorubicin's AUC(0→∞) is absent**, and those are
   floors. No C0 is fitted because both estimates fail — back-extrapolation
   gave doxorubicin 11,269 ng/mL against an observed 2,700, and `Dose/VDss`
   gave 79, *below* observed. Prefer a paper's reported AUC where one exists.
5. **Coverage is marginal, not conditional** (T-7). Never write that a
   particular compound has 90% coverage.
6. **Dose linearity assumed**; false under saturable clearance (T-9).
7. **Population band is assumed, conformal band is measured.** Never merge.

## 6. Why we did not chase a better predictor  **[P1]**

> **Drafted in full: `reports/section_6_draft.md`** (31 Dec). Prose, not
> notes. **It uses only three of D-073's six reasons.** The other three -
> that a swap invalidates 24 files across 8 studies, P1 away from 3 Feb,
> submission 1 Mar - are project-management reasons. They decided this
> correctly and they stay in the decision record: in a paper they would read
> as having run out of time.

Short, and it belongs in the paper rather than only in the repository. D-073:
the calibration layer is the contribution; the published ceiling is physical,
not algorithmic; and the multi-task fallback was prepared, costed and declined
on a measured basis. Pair with §2's split argument so the 0.336 is read as
context, not as apology.

## 7. Reproducibility  *(assemblable)*
Pinned environment, frozen splits by seed and commit, **358 tests**, every
reported number committed with the hash of the code that produced it, and 73
decision entries recording what was decided and why — including the corrections.
Name the corrections (D-068, D-069) rather than hiding them: a project that
catches its own errors in writing is more credible, not less.

---

## Figures and tables, checklist

| Asset | Exists | Section |
|---|---|---|
| `results/table1_accuracy.csv` | yes | 4.1 |
| `results/fig1_calibration.{png,pdf}` | yes | 4.2 |
| `results/fig2_profiles.{png,pdf}` | yes | 4.6 |
| Three-way propagation table | in CLAUDE.md I-1 and D-039 | 3.4 |
| Four-level coverage table | in README and RESULTS.md §1 | 4.2 |
| Adaptive-width quartile table | RESULTS.md §3.2 | 4.3 |
| Curation funnel (21 / 81 / 0) | D-058 – D-060 | 5.1 |
| Simulator validation table | `studies/simulator_validation/STUDY.md` | 4.6 |

**No new figure is needed for a first full draft.**

## Before submission

- Re-read **D-042** before writing §1 or §2; it is the only source for the
  novelty claim in its defensible form.
- Re-run `make test` and regenerate any study whose inputs moved; every figure
  carries the commit that produced it (§8 of CLAUDE.md).
- **D-069 is unresolved**: D-010 still states the AUC target as ~60% where the
  verified figure is 43%. It needs P2's sign-off. Do not quote D-010's target
  in the paper until it is settled.

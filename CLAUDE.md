# CLAUDE.md

Guidance for Claude Code when working in this repository.

Read this fully before your first edit in a session. It contains domain
constraints you cannot infer from the code, and several traps that produce
silently wrong results rather than errors.

---

## 1. What this project is

We predict a drug's human blood concentration-time curve from its molecular
structure, and we attach a calibrated confidence band to it.

Four stages:

1. **Predict** log10 clearance (CL) and log10 volume of distribution (VDss)
   from SMILES, with a Chemprop ensemble.
2. **Calibrate and simulate** — attach a conformal interval, run a
   compartmental PK model, sample a virtual patient population.
3. **Agent** — an LLM tool loop that reads the intervals and declines to rank
   compounds it cannot be confident about.
4. **Evaluate** — fold error and, crucially, empirical interval coverage
   against measured human profiles.

**The contribution is the calibration layer, not the predictor.** Point
predictions at our accuracy already exist in the literature. What does not
exist is a calibrated band carried through to the curve with its coverage
measured. Keep that distinction sharp in anything you write.

The team has a machine-learning background and no pharmacokinetics training.
When a PK consideration drives a code decision, explain it in one or two
sentences rather than assuming it is known.

`documents/OVERVIEW.md` is the plain-language version of all this — what the project
is, why the biology caps R², what the terms mean, and how to describe the
work without misstating it. Read it first if any of the above is unfamiliar.

---

## 2. Invariants — never change these silently

If a request would break one of these, say so and ask before proceeding.

### I-1. Conformal calibration attaches to the reported endpoint

This is the project's whole claim. State it precisely, because the loose
version is wrong:

**Where parameter propagation IS exact.** `AUC(0→∞) = Dose/CL` and
`Cmax(bolus) = Dose/V`. Each is a monotone function of a single parameter, so
a conformal interval on that parameter transfers across exactly. Both routes
must agree here — that agreement is our correctness check.

**Where it stops being usable.** `C(t)` at any finite t, `AUC(0→t_last)`
(which is what a real curve actually gives you), infusion Cmax, and every
two-compartment endpoint depend on CL *and* V.

**Three different things get called "propagation" and they are not the
same.** This section used to say propagation FAILS and produces an invalid
interval. Our own ablation measured it and that was too strong - corrected
21 Dec, see D-028 and D-039:

| Route | Guarantee | Usable |
|---|---|---|
| Envelope of the CL×V box | **valid** - it OVER-covers: 92.9-98.4% measured against a 90% promise | **no.** 25,619-fold wide at 1 h against the endpoint's 37-fold, with the lower bound under the assay floor for 55% of compounds |
| **Sampling inside the box** | **none at all** | — |
| Calibrating the endpoint | valid | yes |

**The middle row is what this invariant exists to forbid.** It is the
tempting one: a cloud of curves sampled from inside two parameter intervals
looks exactly like a confidence band and carries no guarantee whatever.

The envelope is not wrong and we must not say it is - we measured it
over-covering. It is *useless*, which is a different claim and a stronger
one: **an interval that cannot be wrong cannot inform a decision either.**

So: calibrate on the quantity being reported. Never "simplify" this back to
sampling inside parameter intervals. See `documents/DECISIONS.md` D-001, D-028, D-039.

### I-2. Frozen splits are never regenerated

A frozen split is never rebuilt in place. Regenerating invalidates every
result reported against it. If more data arrives, or a split turns out to be
chemically degenerate, that is a **new experiment under a new name** — the
old one stays in the repository, untouched, and its numbers stay attached to
it.

Two exist. Both are frozen; neither may be regenerated.

| Directory | Frozen | Status |
|---|---|---|
| `data/splits/` | 2026-12-18, D-013 | kept, superseded |
| `data/splits_scaffold_balanced/` | 2026-12-19, D-026 | **split of record** |

`SPLITS_OF_RECORD` in `data.py` names the second, and every default points
there. Code that must use v1 names it explicitly and says why — the profile
worked example is the one such case.

Why the change: v1's calibration and test sets were not exchangeable by
construction (its calib held no acyclic compounds and its test held 40), so
a 90% interval delivered 84.9%. The guarantee failing is the one thing the
project cannot ship. See D-020, D-022, D-026 and `documents/notes/D-020-NOTE.md`.

### I-3. Evaluation compounds are removed from training by InChIKey

Our CL and VDss both come from Lombardo 2018 — the same source as our
evaluation drugs. Without deduplication we test on training data.
`tests/test_leakage.py` asserts this. Never weaken or skip that assertion.

TDC's `VDss_Lombardo` shares that lineage. TDC's clearance sets do **not**:
`Clearance_Hepatocyte_AZ` and `Clearance_Microsome_AZ` are AstraZeneca in
vitro assays, in different units, and are never a source for either target.
See `documents/DECISIONS.md` D-012.

### I-4. The calibration split is disjoint from train and test

Split conformal has no guarantee otherwise. If any code path trains on
`calib.csv`, every coverage number in the project is void.

### I-5. Units are fixed

| Quantity | Unit | Scale |
|---|---|---|
| CL | L/h/kg | log10 |
| VDss | L/kg | log10 |
| Concentration | ng/mL | log10 |
| Time | hours | linear |
| Infusion | minutes | linear |
| Dose | mg/kg, normalised to 1.0 | linear |

Standard body weight 70 kg. The table above is how every quantity is held
internally; converting happens only at a boundary — where data enters, or
where a result is reported. Exactly two conversion constants exist, each
used in exactly one place. Do not introduce a third.

| Constant | Lives in | Applied |
|---|---|---|
| `NG_PER_ML_FROM_MG_PER_L = 1000.0` | `types.py` | mg/L to ng/mL, at reporting |
| `CL_ML_MIN_KG_TO_L_H_KG = 0.06` | `data.py` | Lombardo's CL to ours, in `load_lombardo()` |

Sources disagree: Lombardo reports CL in **mL/min/kg**, as do several tools;
we store L/h/kg. The factor is 0.06 and getting it wrong is invisible and
fatal, so `tests/test_splits.py` checks the split medians for exactly that
slip. See `documents/DECISIONS.md` D-012.

### I-6. `data/raw/` is append-only

Never edit a raw download in place.

### I-7. Population variability and conformal intervals are reported separately

They answer different questions and must never be merged into one band. See
trap T-5.

---

## 3. Domain traps

These produce plausible-looking wrong answers, not exceptions.

**T-1. Circular evaluation.** Do not run non-compartmental analysis on our own
simulated curve — for a one-compartment model that just recovers Dose/CL. NCA
goes on the *observed* curve; compare it to the *analytic* prediction.

**T-2. Mismatched integration ranges.** Observed AUC from a real curve is
usually AUC(0→t_last). Predicted AUC is to infinity. Comparing them directly
overstates error. Truncate the prediction or extrapolate the observation, and
say which.

**T-3. One-compartment under-predicts Cmax.** For a bi-exponential drug, true
initial concentration uses the central volume, which is smaller than VDss. So
our Cmax runs systematically low. AUC is unaffected — `AUC = Dose/CL` holds
for any linear model regardless of compartment count.

**T-4. Venous vs peripheral concentrations.** Venous Cmax is systematically
over-predicted. Use peripheral for comparison, as Li et al. do.

**T-5. Lombardo reports population means.** Conformal residuals against it
describe error about the *typical patient*, not spread across patients. The
Monte-Carlo population band is a separate, assumed quantity (30% CV, stated
not measured). Label them distinctly everywhere.

**T-6. Chemprop's built-in conformal gives constant-width intervals.**
`RegressionConformalCalibrator` without a quantile model returns the same
half-width for every molecule, so it cannot widen for unfamiliar chemistry.
`normalised_conformal_quantile()` is what fixes that. The comparison between
the two is a result we report, not a bug to hide.

**T-7. Conformal guarantees are marginal, not conditional.** Never write that
a particular compound has 90% coverage. The guarantee is across the
population.

**T-8. Scaffold splits break exchangeability.** (Measured: the degradation
is real in principle but is NOT detectable by structural similarity here -
nearest-neighbour Tanimoto carries no information about this model's error,
Spearman -0.00. Do not build an applicability domain on it. See D-030.) Conformal assumes calibration
and test come from the same pool; a scaffold split deliberately violates this.
Coverage will degrade out-of-distribution. That is the finding, not a defect.

**T-9. Dose linearity is assumed.** False for drugs with saturable clearance.
Keep it stated as a limitation.

---

## 4. Expectations — read before optimising

Published accuracy on this data:

Measured here, for comparison: clearance 0.336, VDss 0.503 (D-032).

| Target | Realistic R² | GMFE | <2-fold | Source, with where to check it |
|---|---|---|---|---|
| Clearance | 0.48 – 0.55 | 2.00 | 64% | Li 2024 (0.546); **Jia Table 2, §2.3** (Consensus: 0.48 / 2.00 / 64%) |
| VDss | ~0.60 | 1.88 | 62% | **Jia Table 2, §2.3** (Consensus: 0.60 / 1.88 / 62%) |
| **AUC** | — | — | **43%** (80% within 5-fold) | **Jia §2.4**, the paragraph after Figure 7 |
| **Cmax** | — | — | **39%** (82% within 5-fold) | **Jia §2.4**, same sentence |

Jia et al. 2025, *J. Med. Chem.* **68(7) 7737–7750**, DOI
10.1021/acs.jmedchem.5c00340. **Open access at PMC11998014 — cite that, not
the ACS PDF, so anyone can check a figure at its section.** Every figure in
this table was re-verified verbatim there on 31 Dec (D-075), as was the
split below. D-042 did the original reading.
**The earlier "AUC within 2-fold 60-65%" was wrong**: 64% and 62% are the CL
and VDss *parameter* accuracies, and Jia's *endpoint* accuracy is 43% of AUC
and 39% of Cmax within 2-fold. A parameter and an endpoint had been merged
into one row. Endpoints are harder than the parameters they come from — do
not plan against the parameter number.

**Jia used no scaffold split** — 88%/12%, with leakage controlled only by
removing training compounds sharing identical descriptors. Both halves of
that are verbatim from **Methods §4.3**, and *scaffold*, *Murcko*, *Bemis*
and *cluster split* appear nowhere in the article, Methods included (D-075).
Their applicability domain is nearest-neighbour Jaccard similarity on FCFP6
at 0.4 and 0.5 (**§2.5**) — the construction D-030 measured here and found
uninformative (Spearman −0.00), which is T-8 and a result worth reporting. Their test set
shares scaffolds with training, so 0.48 is measured on an easier task than
ours, and our InChIKey removal (I-3) is the stronger control. This is why a
lower R² here is not a worse model, and it is verified from the paper rather
than assumed.

**Hitting R² ≈ 0.5 on clearance is success.** The limit is physical —
transporters, metabolic enzymes, between-person variability — not
algorithmic. Do not suggest architecture changes to chase 0.8; it is not
there.

**Do not trigger the fallback on R². Trigger it on coverage.**
Rewritten 31 Dec (D-073, D-074). This section used to say that if
clearance stalled below 0.4 we switch to multi-task learning with
fraction-unbound and Caco-2 as auxiliary tasks. Clearance is **0.336**,
so that fired, and it was deliberately not acted on - because the rule
itself was unsound. The 0.4 was written in the scaffold commit `72e48e6`
before a single number existed, and reads as "just under Jia's 0.48" - a
figure D-042 verified was measured with **no scaffold split**. Comparing
our scaffold-split R² against it compares two different measurements, and
0.336 < 0.4 may mean only that our task is harder.

The replacement is not a better R² threshold, because **R² is the wrong
quantity to trigger on.** Section 1 holds that the calibration layer is
the contribution and the predictor is instrumental, so the question is
never "is R² high enough" but **"does the band still deliver what it
promises, at a width someone can act on?"** Accordingly:

> **Start the fallback if empirical coverage falls short of its nominal
> level on the split of record, or if the width needed to reach nominal
> coverage stops being decision-useful. Not for a low R² alone.**

Today coverage is **91.8% against a 90% promise** at ±8.7-fold, so the
condition is not met and a better predictor would buy narrower intervals
rather than a different conclusion. Swapping it would also invalidate the
24 files and 8 studies measured against the current forest. The fallback
stays prepared behind a go/no-go that needs no training - D-073 - and
**any auxiliary table must treat calib and test identically or it voids
every coverage number** (D-072).

Expect calibrated intervals to be wide — possibly 3–5 fold at 90%. That is the
honest result and the point of the project. Never narrow an interval by
weakening the guarantee.

---

## 5. Layout and ownership

**Owner is who a track belongs to. Written by is who has committed to it.
They are not the same thing yet, and this table says both** — a status of
DONE against a name nobody has committed under is the kind of claim that
falls apart when someone asks about it.

| Module | What | Owner | Written by | State |
|---|---|---|---|---|
| `types.py` | shared types, frozen units | P1 | scaffold | 68 lines, scaffold content; one docs path updated 25 Dec |
| `data.py` | dataset loading, frozen splits | P1 | **P1** | 51 → 423 lines |
| `standardize.py` | InChIKey standardisation, leakage | P1 | **P1** | 59 → 226 lines |
| `predict.py` | structure → CL, VDss | P1 | **P1** | 66 → 743 lines, baseline + Chemprop |
| `conformal.py` | split conformal at the endpoint | P2 | **P1** | 141 → 157 lines, per-compound widths (D-048, `01ca532`) |
| `simulate.py` | one-compartment IV simulator | P3 | scaffold | **183 lines**; the SIMULATOR is still scaffold - D-070 added 37 lines of constants and docstrings on 31 Dec, no logic |
| `evaluate.py` | fold error, GMFE, coverage | P4 | **P4** | 78 → 139 lines; `coverage()` added 30 Dec, and `tests/test_evaluate.py` written the same day — the file had no tests at all |
| `profiles.py` | curated curves, trap checks | P4 | **P1** | written 19 Dec, D-034 |
| `pipeline.py` | end-to-end integration | all | **P1** | 61 → 98 lines |
| `agent.py` | tool-calling agent | P2 | **P2**, then P1 | 42 → 194 lines; Track E by P2 (`c61603a`), D-048 by P1 |

**Contribution to date. Recounted 2 Jan 2027: 198 commits excluding merges,
P1 159, P4 25, P2 12, P3 2** (`git log --no-merges --format=%an | sort | uniq -c`).
This paragraph read "179 commits: P1 146, P4 24, P2 9" and was true on
31 Dec; before that "101 commits: P1 84, P4 11, P2 6" (28 Dec), and before
that "62 commits: P1 45, P4 11, P2 6", counted from a history starting at
`99679fc` — see the correction below. Each figure is restated rather than
quietly replaced, because the staleness is the point: the command is
recorded here so the number can always be rechecked rather than believed.

**Track D has commits from its owner as of 2 Jan 2027.** This paragraph
said "Track D still has no commits from its owner" until today. P3's two
are `e6cc535`, a test that the virtual-patient band widens with higher CV,
and `44bc004`, the five diagnostic IV curves of PR #22 — the evidence
behind D-077. **Neither touches `simulate.py`**, which still holds scaffold
content: `git diff 72e48e6 HEAD -- src/mol2pat/simulate.py` is 37
insertions and 2 deletions, all D-070's constants and docstrings, no logic.
So the distinction this table exists to draw still holds, in a narrower
form — **Track D's owner has started, at the track's edges rather than its
core.** A test of the simulator and data to diagnose it are real work and
are P3's own; the simulator itself is still the scaffold's. Four names
against DONE would read as four people's work and is not, which is why the
Written by column is here.

**Track B left that position on 30 Dec**: P4 implemented the `coverage()`
this section's own module row names, and wrote the module's first tests.
This paragraph read "Tracks B and D" until then.

**P2 is no longer absent from the history.** `c61603a` (22 Dec) is P2's own
Track E work in `agent.py`, both sign-off commits are P2's, and three more
landed on 2 Jan: `181c466` (five calibration and results diagrams),
`0bead68` (the Track E difficulty-estimate note) and `8a9db6e`, which fixed
this handbook's own §6 track owner labels and closed D-016.

Git author names do not match the names below, which makes a sign-off hard
to audit. The mapping:

| Git identity | Who |
|---|---|
| `Yasaswini-ch` | P1, Yasaswini |
| `Sridurga` (`sridurgacsm.genai@gmail.com`) | P2, Divya — same person, two names |
| `maddusirivalli-cloud` | works P4's track; identity not confirmed here |
| `SRAVANILAGUDU` (`sravanilagudu2005@gmail.com`) | P3, Sravani — first commits 2 Jan 2027 |

**The scaffold commit is in this repository, and this section's numbers
come from it.** `72e48e6`, 18 Dec, "Initial scaffold: simulator, conformal
calibration, contracts and tests", is the **root commit** of `main` — not
missing, and not unreachable. This paragraph used to say the opposite, and
told a reader that any claim resting on it could not be checked here. Every
such claim can be, and the table above is the main one: its "before"
figures are that commit's line counts, exactly.

| | scaffold | now |
|---|---|---|
| `types.py` | 68 | 68 |
| `data.py` | 51 | 423 |
| `standardize.py` | 59 | 226 |
| `predict.py` | 66 | 736 |
| `conformal.py` | 141 | 157 |
| `simulate.py` | 148 | 183 |
| `evaluate.py` | 78 | 139 |
| `pipeline.py` | 61 | 98 |
| `agent.py` | 42 | 194 |

`git diff 72e48e6 HEAD -- src/mol2pat/evaluate.py` was empty until 30 Dec,
which is how "untouched since the first commit" was a checkable fact rather
than a recollection. It is no longer empty, and the same diff is the check
for what replaced it: `coverage()`, the owner line, nothing else.
`types.py` and `simulate.py` still differ from the scaffold by exactly the
one docs-path line each that the table records.

Corrected 28 Dec 2026 by P4. Verified with `git merge-base --is-ancestor
72e48e6 main` and `git rev-list --max-parents=0 main`, which returns
`72e48e6` and nothing else.

| | Name | Role | Owns |
|---|---|---|---|
| P1 | **Yasaswini** | Project lead | Stage 1 predictor (`predict.py`, baseline and Chemprop), data pipeline, leakage control, integration **until 15 Jan**. Also completing Track C's uncertainty work — see below |
| P2 | **Divya** | Second lead | Uncertainty and metrics (`conformal.py`) and the agent that consumes the intervals (`agent.py`, moved from P4, D-037). Scheduled to take integration and become driver **from 15 Jan** |
| P3 | **Sravani** | Member | Stage 2 simulator and virtual patients |
| P4 | **Siri** | Member | Stage 4 evaluation harness, profile curation, docs |

The P-numbers stay because every decision entry and commit message uses
them. The names are the same four people.

**The 15 Jan handover is still a plan, not a fact, but it is no longer at
risk for want of a second lead.** P2 has worked here since 22 Dec, and §6's
"do not change without both leads agreeing" is working as intended: D-026,
D-032, D-048 and D-056 all carry P2 sign-off (`aa234c2`, 22 Dec;
`60cd63a`, 26 Dec). What the handover still needs is P2 taking integration
itself, which has not happened; until it does, P1 holds integration by
default.

**P1 is completing Track C's uncertainty work (21 Dec, D-037).** The
predictor moved from P2 to P1 earlier; the second-lead responsibilities that
go with `conformal.py` have not been taken up, and the project cannot wait on
them. This is the TASKS.md rule for a blocking task whose owner has not
started, used as intended: **P2 keeps the track and the role** — taking the
work is not taking the ownership, and if P2 starts, these items go back.
What P1 cannot do alone is ratify a §6 contract change, because that needs a
second lead by definition. Those are now ratified rather than outstanding:
P2 signed D-026 and D-032 on 22 Dec and D-048 and D-056 on 26 Dec.

Stay inside a track's module and the contracts in §6, and do not refactor
another track's file to make yours tidier. That discipline holds whoever is
working: the interfaces are frozen so that parallel work is *possible*, and
loosening them because only one person is here now is how the project loses
the option.

---

## 6. Interface contracts — do not change without both leads agreeing

```python
# Track C (P1) provides
predict_params(smiles: list[str]) -> dict[str, ParamPrediction]
    # keys "cl" and "vdss"; .point and .ensemble, both log10

# Track E (P2) provides
conformal_quantile(cal_residuals, alpha) -> float

# Track D (P3) provides
simulate(cl, vdss, dose_mg_per_kg, times_h, infusion_min=0.0) -> np.ndarray
auc_iv(cl, dose_mg_per_kg) -> float
cmax_iv(vdss, dose_mg_per_kg, cl=None, infusion_min=0.0) -> float

# Track B (P4) provides
fold_error / gmfe / within_fold / coverage
```

File contracts:

```
data/splits_scaffold_balanced/{train,calib,test}.csv      <- split of record
data/splits/{train,calib,test}.csv                        <- kept, superseded
    inchikey, smiles, cl_log10, vdss_log10, source

data/profiles/profiles.csv
    inchikey, name, time_h, conc_ng_ml, dose_mg_kg, infusion_min, source

data/profiles/endpoints.csv           <- adopted, D-056 (P2 signed 26 Dec)
    inchikey, name, auc_ng_h_ml, auc_basis, cmax_ng_ml,
    dose_mg_kg, n_subjects, dispersion, source
```

**endpoints.csv is read, and one of its numbers is already a reported
result.** D-056 carries Divya's (P2) sign-off as of 26 Dec 2026, and it is
implemented and tested in `src/mol2pat/endpoints.py`.
`scripts/26_three_curves.py` reads it for the observed AUC of doxorubicin
and diclofenac: the two rows of `studies/three_curves/STUDY.md` marked
"reported in the paper" carry `auc_observed` 2580.0 and 5409.8 out of this
file, and `fold_model` and `fold_lombardo` are computed against them.
`scripts/25_build_frontend.py` reads it for the page's AUC.

This paragraph said "adopted but still read by nothing", that "wiring it in
is a change nobody has made yet", and to "treat a number from it as curated
data, not as a reported result". All three were false by 29 Dec. Corrected
29 Dec 2026 by P4; `grep -rn 'endpoints.csv' scripts/ src/` is the check,
and it returns five readers. **No contract changed here** — the path and
columns above are untouched; what changed is the sentence describing who
reads them.

The path above is authoritative. `PILOT_endpoints.csv` is a leftover copy of
the same two rows: `endpoints.py`, `scripts/07_check_endpoints.py`,
`scripts/25_build_frontend.py`, `scripts/26_three_curves.py` and
`scripts/27_verify_endpoints.py` all read the contract path, and anything
new must too. Two readers have had to be moved to it — the verifier until
28 Dec, and the frontend builder until 29 Dec, which was building the
published page's AUC from the copy. Both times the two files agreed on the
columns being read, so nothing failed and no number was wrong; the copy has
drifted all the same, because D-063 corrected doxorubicin's `dose_mg_kg` to
1.746 in the contract file and left the copy at 1.796.
`tests/test_contract_paths.py` fails if any module reads the copy, so there
is no third time.

---

## 7. Commands

```bash
make test      # 359 tests, no data required. Must be green on main at all
               # times. 7 skip until a model is fitted.
make data      # pull, standardise, split  (P1, implemented)
make pipeline  # end-to-end demo; runs today against mock predictions
```

Run `make test` before and after any change to `simulate.py` or
`conformal.py`. Those two modules are the correctness anchor for everything
else — every claim in them has a closed form and is tested against it.

---

## 8. Working rules

- Python 3.11+. Pinned versions in `requirements.txt`; do not bump silently.
- Every reported number is committed with the hash of the code that produced
  it. A number without a hash is not a result.
- Prefer small, tested functions over notebooks. Notebooks are for
  exploration; anything that produces a reported number lives in `src/`.
- Log every data exclusion — a dropped compound, a removed outlier — with its
  reason, in the same commit.
- When adding a decision that would be expensive to reverse, append an entry
  to `documents/DECISIONS.md` using the template at its end.
- `TASKS.md` is the task board: tick the box in the same commit as the code.
  `WORKFLOW.md` is the team routine — pull, branch, test, push.

---

## 9. When you are unsure

- A PK question you cannot answer from this file: say so rather than guessing.
  Wrong pharmacology here looks exactly like right pharmacology.
- A request that conflicts with §2: name the invariant and ask.
- A request to make intervals narrower, drop the calibration split, merge the
  population and conformal bands, or regenerate the splits: stop and ask.
  These all look like reasonable simplifications and all destroy the result.

---

## 10. Glossary

- **CL** clearance, volume of blood cleared per hour. Sets how fast the curve falls.
- **VDss** volume of distribution. Sets the curve's starting height.
- **AUC** area under the concentration-time curve; total exposure. `= Dose/CL` for IV.
- **Cmax** peak concentration. `= Dose/V` for an IV bolus.
- **Fold error** ratio of predicted to observed. "Within 2-fold" = between half and double.
- **GMFE** geometric mean fold error. 2.0 means the typical prediction is out by 2×.
- **Coverage** fraction of truths falling inside their stated interval. The thing we measure.
- **Marginal vs conditional** across the whole population vs for a particular subgroup. We guarantee the first only.
- **Exchangeability** calibration and test drawn from the same pool. Conformal needs it; scaffold splits break it.
- **Scaffold split** test molecules have unseen core structures. A harder, more honest test.
- **InChIKey** fixed-length structural identifier. The only safe compound key.
- **NCA** non-compartmental analysis — reading AUC and Cmax off a curve without a model.
- **Applicability domain** the chemical space where predictions can be trusted.

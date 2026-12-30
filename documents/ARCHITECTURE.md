# Architecture

How the system is put together, what each piece does, and why it is shaped
this way. Read [OVERVIEW.md](OVERVIEW.md) first if the pharmacology is new to
you; this document assumes you know what clearance and AUC are and is about
the software.

Last reviewed 25 Dec 2026.

---

## 1. What the system does

One sentence: **a drug's chemical structure goes in, and its predicted human
blood concentration-time curve comes out with a calibrated confidence band
attached.**

The band is the contribution. Point predictions of clearance and volume at
our accuracy already exist in the literature; what does not exist is a band
carried through to the reported endpoint with its coverage measured against
real human data.

---

## 2. The shape of the whole thing

```
  SMILES string
  "CC(=O)OC1=CC=CC=C1C(=O)O"
         |
         |  standardize.py     canonical form, InChIKey
         v
  +--------------------------------------------------+
  |  STAGE 1   predict.py                            |
  |  Morgan fingerprint (2048 bit) -> two regressors  |
  |  out: cl_log10, vdss_log10  (+ ensemble spread)  |
  +--------------------------------------------------+
         |
         |  two numbers. NOT a curve.
         |
    +----+--------------------------+
    |                               |
    v                               v
  +---------------------+   +-----------------------------+
  | STAGE 3 simulate.py |   | STAGE 2 conformal.py        |
  | one-compartment IV  |   | sorted residuals on the     |
  | C(t), auc_iv,       |   | CALIBRATION split -> q      |
  | cmax_iv             |   | interval on log10 AUC       |
  | + virtual patients  |   +-----------------------------+
  +---------------------+                 |
    |                                     |
    | population spread                   | calibrated interval
    | (ASSUMED 30% CV)                    | (GUARANTEED coverage)
    |                                     |
    +------------------+------------------+
                       |
                       |  pipeline.py keeps these two SEPARATE
                       v
  +--------------------------------------------------+
  |  STAGE 4   evaluate.py / profiles.py             |
  |  real human curves read from published papers    |
  |  -> did the truth land inside the band, and how  |
  |     often?                                       |
  +--------------------------------------------------+
                       |
                       v
              results/RESULTS.md
```

The entry point for the whole flow is `pipeline.predict_curve_with_band()`.

---

## 3. Why two numbers instead of a curve

We never predict the curve directly. We predict **clearance (CL)** and
**volume of distribution (VDss)**, then compute the curve from them.

This is the decision the whole architecture rests on, and it buys three
things:

1. **Training data exists.** There are ~1200 drugs with published CL and
   VDss. There are nowhere near that many published human curves.
2. **The physics is closed-form.** For a one-compartment IV model,
   `C(t) = (Dose/V) * exp(-CL/V * t)`. No learned decoder.
3. **Two endpoints propagate exactly.** `AUC(0->inf) = Dose/CL` and
   `Cmax(bolus) = Dose/V`. Each is monotone in a *single* parameter, so an
   interval on that parameter transfers to the endpoint without
   approximation.

Point 3 is what makes the calibration honest, and it is narrower than it
looks. See section 6.

---

## 4. Stage by stage

### Stage 1 — Predict  (`predict.py`, 732 lines, owner P1)

| | |
|---|---|
| In | a list of SMILES strings |
| Out | `dict[str, ParamPrediction]` with keys `cl` and `vdss` |
| Contract | `predict_params(smiles) -> dict[str, ParamPrediction]`, CLAUDE.md §6 |

A molecule becomes a **Morgan fingerprint**: 2048 bits, radius 2. Every atom's
local neighbourhood up to two bonds out is hashed into a slot. Two similar
molecules light up similar slots.

Two separate regressors are fitted, one per target, on `train.csv` only.
`_assert_not_calibration()` guards every fit path — the calibration split
must never be trained on, and this is the code that enforces it.

VDss additionally uses **RDKit descriptors** (computed physical properties
such as weight and lipophilicity) alongside the fingerprint, because they
measurably help there. Clearance does not use them. That asymmetry was
measured, not assumed — see `studies/descriptors/`.

Each prediction carries `.point` and `.ensemble`, both log10. The ensemble
spread was intended as a difficulty signal; it is not one (section 7).

### Stage 2 — Calibrate  (`conformal.py`, 141 lines, owner P2)

| | |
|---|---|
| In | absolute residuals from the calibration split, and a target `alpha` |
| Out | one scalar half-width `q`, and an `Interval` |
| Contract | `conformal_quantile(cal_residuals, alpha) -> float` |

**Split conformal prediction**, and the method is as simple as it sounds:

1. Take 183 compounds the model never trained on.
2. Predict each; record `|predicted - observed|` in log10.
3. Sort those 183 errors.
4. For 90% coverage, take the error at the 90th percentile. That is `q`.
5. Every future prediction gets the band `point ± q`.

No distributional assumption. The guarantee comes from the sorting, which is
why it works with any model underneath.

**The residual we sort is the AUC residual**, and it equals the CL residual
exactly. `log10 AUC = log10 Dose - log10 CL`, the dose is identical on both
sides of a residual, so it cancels:

```
|log10 AUC_pred - log10 AUC_obs|  ==  |log10 CL_pred - log10 CL_obs|
```

Not approximately. Exactly. That identity is the reason calibrating on CL
residuals satisfies invariant I-1, and it is documented in full in the
docstring of `pipeline.auc_calibration_residuals()`.

`normalised_conformal_quantile()` also lives here. It returns a *per-compound*
width instead of one scalar, and it is written, tested and **currently
unused**. Switching it on is the open problem in section 7.

### Stage 3 — Simulate  (`simulate.py`, 148 lines, owner P3)

| | |
|---|---|
| In | `cl`, `vdss`, dose, a time grid |
| Out | a concentration array, plus `auc_iv` and `cmax_iv` |
| Contract | `simulate(cl, vdss, dose_mg_per_kg, times_h, infusion_min=0.0)` |

A **one-compartment IV model**: the body is one well-stirred tank, the drug
distributes instantly, and elimination is first-order. The curve is a single
exponential decay.

`sample_population()` and `simulate_population()` generate a crowd of virtual
patients by varying the parameters, producing the 5th-95th percentile spread
that `pipeline.py` returns as `band_lo` / `band_hi`.

**That population spread is not a calibrated interval.** It uses an assumed
30% coefficient of variation, stated rather than measured, and invariant I-7
forbids merging it with the conformal band. They answer different questions:
one is "how much do people differ", the other is "how wrong is our model".

### Stage 4 — Evaluate  (`evaluate.py` + `profiles.py`, owner P4)

| | |
|---|---|
| In | predictions, and real human curves |
| Out | fold error, GMFE, coverage |

`evaluate.py` is the scorekeeper: `fold_error`, `gmfe`, `within_fold`, `afe`,
`trapezoid_auc`. Small, and every reported number passes through it.

`profiles.py` holds the curated curves and, more importantly, the trap
checks. `physical_warnings()` reads a curve and shouts when it is physically
implausible — a unit slip, an impossible half-life, too few points to fit a
terminal slope. `disjointness_errors()` enforces invariant I-3: no evaluation
compound may sit in train or calib.

`endpoints.py` is newer. It lets an evaluation use the summary numbers a
paper *states* (AUC, Cmax in its own table) instead of values derived from a
digitised figure. It is implemented with 19 tests and signed off by P2 on
26 Dec 2026 (D-056).

**The route is in use; the module is not.** `scripts/26_three_curves.py`
reads `endpoints.csv` directly and uses the stated AUC as the truth for
doxorubicin and diclofenac, so two of the three fold errors in
`studies/three_curves/STUDY.md` rest on stated endpoints. What nothing
imports is `endpoints.py` itself — only `07_check_endpoints.py` and its
tests do — so its validators and the `dispersion` column are the unused
part. This section said "adopted but read by nothing" and "no evaluation
does yet" until 29 Dec 2026, which conflated the file with the module.

---

## 5. Module map

| File | Lines | Owner | Job |
|---|---:|---|---|
| `types.py` | 68 | P1 | shared dataclasses; frozen units |
| `data.py` | 412 | P1 | download, unit conversion, frozen splits |
| `standardize.py` | 226 | P1 | canonical SMILES, InChIKey, leakage checks |
| `predict.py` | 732 | P1 | fingerprints, descriptors, both models |
| `conformal.py` | 141 | P2 | the band |
| `agent.py` | 129 | P2 | ranks compounds, declines unconfident ones |
| `simulate.py` | 148 | P3 | the PK model and virtual patients |
| `evaluate.py` | 78 | P4 | fold error, GMFE, coverage |
| `profiles.py` | 290 | P4 | curated curves and physical trap checks |
| `endpoints.py` | 174 | P4 | reported endpoints (proposed) |
| `pipeline.py` | 98 | shared | the end-to-end entry point |

Supporting: 32 scripts in `scripts/`, 37 test files holding 339 tests.

---

## 6. The invariants the architecture exists to protect

Seven rules in CLAUDE.md §2 cannot be broken quietly. Three of them are
structural — the code is shaped the way it is *because* of them.

### I-1. Calibrate on the reported endpoint

Three different things get called "propagation" and they are not the same:

| Route | Guarantee | Usable |
|---|---|---|
| Envelope of the CL×V box | valid — it over-covers, 92.9–98.4% measured against a 90% promise | **no.** 25,619-fold wide at 1 h against the endpoint's 37-fold |
| **Sampling inside the box** | **none at all** | — |
| Calibrating the endpoint | valid | **yes** |

The middle row is the trap. A cloud of curves sampled from inside two
parameter intervals looks exactly like a confidence band and carries no
guarantee whatever. The envelope is not *wrong* — we measured it
over-covering — it is *useless*, which is a stronger claim: an interval that
cannot be wrong cannot inform a decision either.

### I-3 / I-4. The three splits never mix

```
  train.csv   852 compounds   fit the model here
  calib.csv   183 compounds   measure residuals here, NEVER fit
  test.csv    183 compounds   report here, touched once
```

If any code path fits on `calib.csv`, every coverage number in the project is
void — not degraded, void. `predict._assert_not_calibration()` enforces it and
`tests/test_leakage.py` asserts it.

Evaluation compounds are removed from training **by InChIKey**, because our
parameters and our evaluation drugs come from the same source (Lombardo
2018). Without that removal we would test on training data.

### I-2. Frozen splits are never regenerated

Two split directories exist. Both are frozen; neither may be rebuilt in
place, because every reported number is attached to the split it was measured
on. A better split is a **new experiment under a new name**, and the old one
stays in the repository untouched.

`data/splits/` is v1, kept and superseded. `data/splits_scaffold_balanced/`
is the split of record since 19 Dec (D-026). v1's calibration set held no
acyclic compounds while its test set held 40, so it was not exchangeable by
construction and a 90% interval delivered 84.9%. The guarantee failing is the
one thing the project cannot ship.

---

## 7. What is not finished

Honest list, so nobody reads this document and assumes a working whole.

**The agent declines everything.** `agent.rank_compounds()` declines 183 of
183 compounds at 95, 90, 80 and 70%. This is not a threshold to tune: the
pipeline applies **one scalar `q` to every compound**, so any threshold
accepts the whole set or none of it. The fix is per-compound widths —
`normalised_conformal_quantile()`, already written and unused. It changes what
Stage 2 hands Stage 4, so it is a §6 contract call. (D-048)

**The difficulty estimate is weak, not absent.** A normalised interval needs
something to scale by. Of the two candidates D-030 measured, nearest-neighbour
Tanimoto similarity carries nothing (Spearman −0.002) but the model's own
**ensemble spread does: +0.307** on clearance, +0.43 on VDss. D-057 acts on
it, and the agent now discriminates. It is a *weak* estimate — on the
calibration split the same correlation is only +0.12 on clearance — so a
stronger one is open research, and the widths it produces are not yet a
guarantee of per-compound coverage (trap T-7).

**The evaluation set is three curves, and three is now the agreed count.**
`data/profiles/profiles.csv` exists: 35 rows on the §6 contract path —
midazolam 15 points, diclofenac 11, doxorubicin 9 — all three compounds in
the test split, so none was trained or calibrated on. This paragraph said the
file "does not exist yet" and that "we want roughly twenty" until 30 Dec 2026.
Both were stale: twenty is not reachable by digitising open-access figures,
because D-058, D-059 and D-060 measured **0 usable curves from 21 compounds
and 81 papers**, and D-066 records n = 3 against the one honest alternative,
going outside open-access PMC. The ranked queue still carries the 15 untried
compounds for whoever takes that on.

**It is still the narrowest point in the project**, which is why this entry
stays on an honest list. Three curves cannot measure a coverage rate — all
three sit inside the interval at every nominal level, and
`studies/three_curves/STUDY.md` refuses to call that a coverage result,
because the binomial interval behind 3/3 runs from roughly 29% to 100%. What
three can do is catch a gross failure: a unit slip, a systematic 10×, a curve
shape the simulator cannot produce. They caught none.

The three `PILOT_*.csv` curve files are still here and are not superseded.
They are the digitisation of record behind D-047, D-049 and D-054, and
`scripts/25_build_frontend.py` reads them for the published page.

**`endpoints.py` is imported by nothing but its own checker and tests.**
D-056 is signed — P2, 26 Dec — and `endpoints.csv` itself has five readers,
listed in CLAUDE.md §6. What is unused is the module: its validators and the
`dispersion` column. This said "read by nothing, pending D-056" until 30 Dec,
conflating the file with the module — the same slip the endpoints section
above corrected on 29 Dec, which this list was not updated to match.

---

## 8. Running it

```bash
make test      # 339 tests, no data required. Green on main at all times.
               # 7 skip until a model is fitted.
make data      # pull, standardise, split
make pipeline  # end-to-end demo
```

Reported numbers are regenerated by `scripts/10_make_results.py`, which writes
`results/` and records the commit that produced them. A number without a
commit hash is not a result (CLAUDE.md §8).

---

## 9. Where to go next

| You want | Read |
|---|---|
| the plain-language version, no jargon | [OVERVIEW.md](OVERVIEW.md) |
| every measured number | [RESULTS.md](RESULTS.md) |
| what a term means | [GLOSSARY.md](GLOSSARY.md) |
| why a choice was made | [DECISIONS.md](DECISIONS.md) |
| how curves are curated | [PROFILES.md](PROFILES.md) |
| the rules an agent must follow | [../CLAUDE.md](../CLAUDE.md) |
| who is doing what | [../TASKS.md](../TASKS.md) |

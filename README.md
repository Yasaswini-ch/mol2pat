<p align="center">
  <img src="assets/banner.png" alt="Molecule to Patient - uncertainty-aware human PK" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/tests-310%20passing%2C%207%20skipped-2ea043?style=flat-square" alt="310 tests passing, 7 skipped">
  <img src="https://img.shields.io/badge/python-3.11%2B-257de0?style=flat-square" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/90%25%20band-91.8%25%20covered-257de0?style=flat-square" alt="90% interval covers 91.8%">
  <img src="https://img.shields.io/badge/decision%20records-64-666666?style=flat-square" alt="64 decision records">
  <img src="https://img.shields.io/badge/curated%20curves-3-f47230?style=flat-square" alt="3 curated human curves">
  <img src="https://img.shields.io/badge/submission-Mar%202027-191919?style=flat-square" alt="Target submission March 2027">
</p>

# From Molecule to Patient

Calibrated, uncertainty-aware machine-learning pharmacokinetics, from
molecular structure to a predicted human concentration-time curve with an
honest confidence band.

Final-year project · team of 4 · target submission 1 March 2027

**New here, or not sure what any of this means?** Read
[documents/OVERVIEW.md](documents/OVERVIEW.md) — the project in plain language, with no
pharmacology assumed.

**Everything written down lives in [documents/](documents/README.md)**: the
architecture, every measured result, the glossary, and the 64 numbered
decision records explaining why each choice was made.
Base paper: Jia et al. 2025, *J. Med. Chem.* 68(7):7737–7750

<img src="assets/divider.png" alt="" width="100%">

## What this does, and what makes it new

Predicting pharmacokinetic parameters from structure: done, by several
groups. Feeding them into a simulator to get a curve: done. Conformal
prediction for calibrated intervals: done, in other domains.

Nobody has joined them. Every molecule-to-curve pipeline in the literature
reports point predictions — at most a spread over tool choices, never a
calibrated interval, and never one carried through to the curve. Jost et al.
(2026) close by calling for uncertainty quantification with confidence
intervals and implement none; Geci et al. (2024) propose ensembling PBK
variants to obtain a confidence interval and state it was not done.

This repository carries a distribution-free guarantee from the molecule to
the reported exposure, and measures whether the guarantee actually holds.

## The headline number

A conformal band built to cover 90% of compounds covers **91.8%** of them —
168 of 183 held-out test compounds, on a scaffold split, for AUC(0→∞).

It holds at every level we promised, not just one. AUC(0→∞), 183 held-out
compounds:

| Promised | Measured | 95% CI | Width (± fold) |
|---|---|---|---:|
| 95% | **96.7%** | 93.0 – 98.5% | 22.1× |
| 90% | **91.8%** | 86.9 – 95.0% | 8.7× |
| 80% | **82.0%** | 75.8 – 86.9% | 4.3× |
| 70% | **67.8%** | 60.7 – 74.1% | 3.0× |

Every row lands within about two points of its promise and every confidence
interval contains the nominal level. Clearance R² 0.336, VDss R² 0.503.

**The width is the result, not an embarrassment.** An 8.7-fold band is what
honesty costs at this accuracy, and the project's claim is that the band is
*right*, not that it is narrow. Compare the alternative in
[DECISIONS.md](documents/DECISIONS.md) D-039: propagating intervals through
the CL×V box over-covers at 92.9–98.4% and is 25,619-fold wide at 1 hour. An
interval that cannot be wrong cannot inform a decision either.

**And 8.7× is an average, not every compound's lot.** Per-compound widths
scale with the model's own ensemble spread, known before any truth is:

| Quartile by model confidence | Fixed | Adaptive |
|---|---:|---:|
| most confident 25% | ±8.7× | **±4.3×** |
| least confident 25% | ±8.7× | ±13.9× |

Same 90% guarantee either way. Narrower where the model earns it, wider
where it does not — see [RESULTS.md](documents/RESULTS.md) §3.2.

R² of 0.336 sits below the ~0.48 published by Jia et al., and the comparison
is not like-for-like: Jia used an 88/12 random split whose test compounds
share scaffolds with training, while this uses a scaffold split with
InChIKey-level leakage removal. A lower number on a harder task is not a
worse model. See [CLAUDE.md](CLAUDE.md) §4.

<img src="assets/divider.png" alt="" width="100%">

## Quick start

```bash
git clone <repo> && cd molecule-to-patient
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
make test          # 317 tests, no data needed
make data          # pull, standardise, split
```

PyTDC is not a dependency: `make data` downloads TDC's files straight from
Harvard Dataverse and checksums them into `data/raw/MANIFEST.csv`. See
`documents/DECISIONS.md` D-011.

`make test` passes on a clean clone today — **317 tests**, of which 7 skip
until a model is fitted. The data pipeline, the predictor, the simulator, the
conformal machinery and the agent are all written.

**What is not finished is the evaluation set**, and that limitation is
measured rather than estimated. Three human IV curves are curated. Searching
21 further compounds across 81 open-access papers yielded **zero** more
(D-058, D-059, D-060), so the open-access pool is effectively exhausted and
a larger target is not reachable by the same route. The three curves are a
sanity check, not validation; the coverage result above stands on 183
compounds and does not depend on them. See
[documents/RESULTS.md](documents/RESULTS.md).

**Working on this project?** [WORKFLOW.md](WORKFLOW.md) is the routine — pull
first, branch, test, push. [TASKS.md](TASKS.md) is what is done and what is
next. Read both before your first commit.
Curating evaluation curves? [documents/PROFILES.md](documents/PROFILES.md).
Everything else is indexed in [documents/](documents/README.md).

<img src="assets/divider.png" alt="" width="100%">

## Layout

```
src/mol2pat/
  types.py        shared types, frozen units            P1   scaffold
  data.py         dataset loading, frozen splits        P1   written by P1
  standardize.py  InChIKey standardisation, leakage     P1   written by P1
  predict.py      structure -> CL, VDss                 P1   written by P1
  conformal.py    split conformal at the endpoint       P2   written by P1
  simulate.py     one-compartment IV simulator          P3   scaffold
  evaluate.py     fold error, GMFE, coverage            P4   scaffold
  profiles.py     curated curves, trap checks           P4   written by P1
  pipeline.py     end-to-end integration                all  written by P1
  agent.py        tool-calling agent                    P2   written by P2, then P1
tests/            run with `make test`
scripts/          numbered, run in order
data/raw/         append-only, never edit in place
data/splits_scaffold_balanced/  FROZEN - the split of record (D-026)
data/splits/      FROZEN, kept, superseded - never regenerate either
data/profiles/    curated concentration-time curves     P4
```

The owner column says who a track belongs to; the last column says where the
code came from. "scaffold" means unchanged since the first commit — and two
tracks are still in that state, which is the honest reading of the table.

**Contributors to date: 132 commits** — Yasaswini 112, Siri 12, Divya 8. An
earlier version of this file said every commit was P1's; that stopped being
true on 22 December. See [CLAUDE.md](CLAUDE.md) §5.

## The one thing to understand before contributing

Conformal calibration attaches to the **exposure endpoint** (log AUC, log
Cmax, log C(t)) — never to CL and VDss separately. Two marginally valid
parameter intervals do not compose into a valid interval for a nonlinear
function of both.

If you are about to "simplify" this by sampling inside parameter intervals,
read `documents/DECISIONS.md` D-001 first. That simplification silently destroys the
only guarantee the project has.

## Working rules

- `data/raw/` is append-only. Never edit a raw file.
- Splits are frozen and committed. They are never regenerated.
- Every reported number is committed with the hash of the code that made it.
- `pytest` must be green on `main` at all times.
- Changing an interface contract needs both leads to agree.

## Expectations

Published accuracy on this data: clearance R² ≈ 0.55 (Li 2024), ≈ 0.48 (Jia
2025); volume of distribution ≈ 0.60. For **endpoints**, Jia reports AUC
within 2-fold for **43%** of compounds and Cmax for **39%**.

> An earlier version of this section said "AUC within 2-fold for 60–65%".
> That was wrong, and the error is worth naming: 64% and 62% are the
> *parameter* accuracies for CL and VDss. Endpoints are harder than the
> parameters they are built from. Corrected in D-042.

**Matching that is success.** The limit is physical, not algorithmic.
Chasing R² 0.8 for clearance will cost you the project.

Our contribution is not better point predictions. It is knowing, and proving,
how wrong they are.

## Compute

No GPU required. A Chemprop ensemble on ~1,300 molecules trains in about an
hour on CPU; conformal calibration is a quantile of residuals; Monte-Carlo
sampling of the analytical simulator is seconds for 10⁵ virtual patients. A
free Colab or Kaggle session covers hyperparameter sweeps.

<img src="assets/divider.png" alt="" width="100%">

<sub>Banners in `assets/` are generated by `scripts/29_make_banners.py` in the
project's own chart palette — run it to remake them.</sub>

# From Molecule to Patient

Calibrated, uncertainty-aware machine-learning pharmacokinetics, from
molecular structure to a predicted human concentration-time curve with an
honest confidence band.

Final-year project · team of 4, one active contributor to date · target
submission 1 March 2027

**New here, or not sure what any of this means?** Read
[documents/OVERVIEW.md](documents/OVERVIEW.md) — the project in plain language, with no
pharmacology assumed.

**Everything written down lives in [documents/](documents/README.md)**: the
architecture, every measured result, the glossary, and the 56 numbered
decision records explaining why each choice was made.
Base paper: Jia et al. 2025, *J. Med. Chem.* 68(7):7737–7750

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

## Quick start

```bash
git clone <repo> && cd molecule-to-patient
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
make test          # 275 tests, no data needed
make data          # pull, standardise, split
```

PyTDC is not a dependency: `make data` downloads TDC's files straight from
Harvard Dataverse and checksums them into `data/raw/MANIFEST.csv`. See
`documents/DECISIONS.md` D-011.

`make test` passes on a clean clone today — 275 tests, of which 265
pass and 10 skip until a model is fitted. The data pipeline,
the predictor, the simulator, the conformal machinery and the agent are all
written. What is not finished is the evaluation set: three curated human
curves against a target of roughly twenty. See
[documents/RESULTS.md](documents/RESULTS.md) section 5.

**Working on this project?** [WORKFLOW.md](WORKFLOW.md) is the routine — pull
first, branch, test, push. [TASKS.md](TASKS.md) is what is done and what is
next. Read both before your first commit.
Curating evaluation curves? [documents/PROFILES.md](documents/PROFILES.md).
Everything else is indexed in [documents/](documents/README.md).

## Layout

```
src/mol2pat/
  types.py        shared types, frozen units            P1   scaffold
  data.py         dataset loading, frozen splits        P1   written by P1
  standardize.py  InChIKey standardisation, leakage     P1   written by P1
  predict.py      structure -> CL, VDss                 P1   written by P1
  conformal.py    split conformal at the endpoint       P2   scaffold
  simulate.py     one-compartment IV simulator          P3   scaffold
  evaluate.py     fold error, GMFE, coverage            P4   scaffold
  profiles.py     curated curves, trap checks           P4   written by P1
  pipeline.py     end-to-end integration                all  written by P1
  agent.py        tool-calling agent                    P4   scaffold, stub
tests/            run with `make test`
scripts/          numbered, run in order
data/raw/         append-only, never edit in place
data/splits_scaffold_balanced/  FROZEN - the split of record (D-026)
data/splits/      FROZEN, kept, superseded - never regenerate either
data/profiles/    curated concentration-time curves     P4
```

The owner column says who a track belongs to; the last column says where the
code came from. "scaffold" means unchanged since the first commit. As of
19 Dec 2026 every commit here is P1's — see CLAUDE.md §5.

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
- Changing an interface contract needs both leads to agree, at the Monday sync.

## Expectations

Published accuracy on this data: clearance R² ≈ 0.55 (Li 2024), ≈ 0.48 (Jia
2025); volume of distribution ≈ 0.60; AUC within 2-fold for 60–65% of
compounds. **Matching that is success.** The limit is physical, not
algorithmic. Chasing R² 0.8 for clearance will cost you the project.

Our contribution is not better point predictions. It is knowing, and proving,
how wrong they are.

## Compute

No GPU required. A Chemprop ensemble on ~1,300 molecules trains in about an
hour on CPU; conformal calibration is a quantile of residuals; Monte-Carlo
sampling of the analytical simulator is seconds for 10⁵ virtual patients. A
free Colab or Kaggle session covers hyperparameter sweeps.

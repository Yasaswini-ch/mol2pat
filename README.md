# From Molecule to Patient

Calibrated, uncertainty-aware machine-learning pharmacokinetics, from
molecular structure to a predicted human concentration-time curve with an
honest confidence band.

Final-year project · team of 4 · target submission 1 March 2027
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
make test          # 26 tests, no data needed
make data          # Track A: pull, standardise, split  (not yet implemented)
```

PyTDC is not in `requirements.txt`: every release caps numpy below 2 and
rdkit below 2024.3.1. Install `requirements-data.txt` in a separate virtual
environment for the TDC download only. See `DECISIONS.md` D-011.

`make test` passes on a clean clone today. The simulator and the conformal
machinery are complete and validated against closed forms; the predictor and
the data pipeline are stubs with contracts.

## Layout

```
src/mol2pat/
  types.py        shared types, frozen units            P1
  data.py         dataset loading, frozen splits        P1   stub
  standardize.py  InChIKey standardisation, leakage     P1   stub
  predict.py      structure -> CL, VDss                 P2   stub
  conformal.py    split conformal at the endpoint       P4   DONE
  simulate.py     one-compartment IV simulator          P4   DONE
  evaluate.py     fold error, GMFE, coverage            P3   DONE
  pipeline.py     end-to-end integration                all
  agent.py        tool-calling agent                    P4   stub
tests/            run with `make test`
scripts/          numbered, run in order
data/raw/         append-only, never edit in place
data/splits/      frozen in week 3, committed
data/profiles/    curated concentration-time curves     P3
```

## The one thing to understand before contributing

Conformal calibration attaches to the **exposure endpoint** (log AUC, log
Cmax, log C(t)) — never to CL and VDss separately. Two marginally valid
parameter intervals do not compose into a valid interval for a nonlinear
function of both.

If you are about to "simplify" this by sampling inside parameter intervals,
read `DECISIONS.md` D-001 first. That simplification silently destroys the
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

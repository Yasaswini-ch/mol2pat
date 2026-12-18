"""Structure to pharmacokinetic parameters.

OWNER: P2 (Track C). THIS IS A STUB - implement it.

Contract (frozen, see the handbook section 4):

    predict_params(smiles) -> {"cl": ParamPrediction, "vdss": ParamPrediction}

both in log10 units. Track D consumes this and nothing else.

EXPECTATION SETTING, read before you start:
  Li 2024 reached test R2 0.546 for clearance with a D-MPNN.
  Jia 2025 reached 0.48 with a consensus model.
  Volume of distribution reaches about 0.60.
Hitting R2 around 0.5 for clearance IS SUCCESS. Do not spend three weeks
chasing 0.8; the limit is physical, not algorithmic.

Build order:
  1. Morgan fingerprint + random forest baseline (two days, gives a number)
  2. Chemprop v2 D-MPNN on the frozen splits
  3. Ensemble of 5-10 seeds; the spread is what Track D calibrates
  4. Optionally concatenate RDKit descriptors (Li 2024 found this helped)

If clearance stalls below R2 0.4 by week 6, switch to multi-task with
fraction-unbound and Caco-2 permeability as auxiliary tasks rather than
tuning further. See the risk register.
"""
from __future__ import annotations

import numpy as np

from .types import ParamPrediction

TARGETS = ("cl", "vdss")


def predict_params(smiles: list[str]) -> dict[str, ParamPrediction]:
    """Predict log10 CL and log10 VDss for each SMILES string."""
    raise NotImplementedError("Track C: implement the baseline first")


def fit_baseline(train_csv: str, out_path: str) -> None:
    """Morgan fingerprint + random forest. Start here, it takes two days."""
    raise NotImplementedError("Track C: week 1 deliverable")


def fit_chemprop_ensemble(train_csv: str, out_dir: str, n_models: int = 5) -> None:
    """Chemprop v2 D-MPNN ensemble on the frozen splits."""
    raise NotImplementedError("Track C: week 3 deliverable")


def _mock_predict(smiles: list[str], seed: int = 0) -> dict[str, ParamPrediction]:
    """Deterministic fake predictions so other tracks can build before C lands.

    DELETE THIS once predict_params is real. It exists only to unblock
    integration tests in weeks 1 to 3.
    """
    rng = np.random.default_rng(seed)
    out = {}
    for target, centre in (("cl", -0.7), ("vdss", 0.2)):
        point = centre + 0.1 * rng.standard_normal()
        out[target] = ParamPrediction(
            point=float(point),
            ensemble=point + 0.15 * rng.standard_normal(5),
        )
    return out

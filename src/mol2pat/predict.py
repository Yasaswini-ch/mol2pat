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

from pathlib import Path

import numpy as np

from .data import SPLIT_SEED, SPLITS
from .types import ParamPrediction

TARGETS = ("cl", "vdss")
TARGET_COLUMNS = {"cl": "cl_log10", "vdss": "vdss_log10"}

MODELS = Path(__file__).resolve().parents[2] / "models"
BASELINE_PATH = MODELS / "baseline_rf.joblib"

FINGERPRINT_BITS = 2048
FINGERPRINT_RADIUS = 2

# Chirality is kept in the fingerprint. Two enantiomers are distinct
# compounds with genuinely different clearance (D-015), so a fingerprint
# that ignored chirality would hand the model identical features for rows
# carrying different labels.
FINGERPRINT_CHIRALITY = True

# Liver blood flow, about 20.7 mL/min/kg = 1.24 L/h/kg. A drug cleared only
# by the liver cannot exceed it. Higher total clearance is possible with
# renal or other extrahepatic routes, so this is a flag to look at, never a
# clamp: clamping a prediction is a pharmacological claim and needs P1.
HEPATIC_BLOOD_FLOW_L_H_KG = 1.24


def morgan_fingerprint(smiles: str) -> np.ndarray | None:
    """Binary Morgan fingerprint, or None if the SMILES will not parse."""
    from rdkit import Chem, RDLogger
    from rdkit.Chem import rdFingerprintGenerator

    RDLogger.DisableLog("rdApp.*")
    mol = Chem.MolFromSmiles(smiles) if isinstance(smiles, str) else None
    if mol is None:
        return None
    generator = rdFingerprintGenerator.GetMorganGenerator(
        radius=FINGERPRINT_RADIUS,
        fpSize=FINGERPRINT_BITS,
        includeChirality=FINGERPRINT_CHIRALITY,
    )
    return np.asarray(generator.GetFingerprintAsNumPy(mol), dtype=np.uint8)


def featurise(smiles_list) -> tuple[np.ndarray, np.ndarray]:
    """Fingerprint a list of SMILES.

    Returns (X, usable) where `usable` is a boolean mask of the rows that
    parsed. Unparseable structures are dropped rather than imputed - a
    zero fingerprint is a different molecule, not a missing value.
    """
    rows, usable = [], []
    for smiles in smiles_list:
        fingerprint = morgan_fingerprint(smiles)
        usable.append(fingerprint is not None)
        if fingerprint is not None:
            rows.append(fingerprint)
    matrix = np.vstack(rows) if rows else np.empty((0, FINGERPRINT_BITS), dtype=np.uint8)
    return matrix, np.asarray(usable, dtype=bool)


def _assert_not_calibration(path: Path) -> None:
    """Invariant I-4: no code path may fit on the calibration split.

    Split conformal has no guarantee if the model saw the calibration
    compounds. Breaking this voids every coverage number in the project,
    silently, so it is checked rather than remembered.
    """
    # Matched by name, not by one known path: a new split experiment brings
    # a new calib.csv with it, and the guard has to cover that one too.
    if path.name == "calib.csv":
        raise ValueError(
            "refusing to train on calib.csv: invariant I-4. The calibration "
            "split must stay disjoint from training, or split conformal "
            "guarantees nothing."
        )


def fit_baseline(
    train_csv: str = None,
    out_path: str = None,
    n_estimators: int = 500,
    seed: int = SPLIT_SEED,
) -> dict:
    """Morgan fingerprint + random forest. Start here, it takes two days.

    One forest per target, fitted on the training split only. The saved
    bundle carries the fingerprint settings so predictions can never be
    made with different features from the ones fitted.
    """
    import joblib
    import pandas as pd
    from sklearn.ensemble import RandomForestRegressor

    train_path = Path(train_csv) if train_csv else SPLITS / "train.csv"
    _assert_not_calibration(train_path)
    destination = Path(out_path) if out_path else BASELINE_PATH

    frame = pd.read_csv(train_path)
    features, usable = featurise(frame["smiles"])
    dropped = int((~usable).sum())
    if dropped:
        print(f"  dropped {dropped} unparseable structures")
    frame = frame[usable]

    models = {}
    for target in TARGETS:
        forest = RandomForestRegressor(
            n_estimators=n_estimators,
            random_state=seed,
            n_jobs=-1,
            # OOB needs enough trees to be meaningful; tiny forests in the
            # tests would only warn.
            oob_score=n_estimators >= 50,
            bootstrap=True,
        )
        forest.fit(features, frame[TARGET_COLUMNS[target]].to_numpy(float))
        models[target] = forest

    bundle = {
        "models": models,
        "config": {
            "bits": FINGERPRINT_BITS,
            "radius": FINGERPRINT_RADIUS,
            "chirality": FINGERPRINT_CHIRALITY,
            "n_estimators": n_estimators,
            "seed": seed,
            "trained_on": str(train_path),
            "n_train": int(len(frame)),
        },
    }
    destination.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(bundle, destination)
    return {
        "path": str(destination),
        "n_train": int(len(frame)),
        "dropped": dropped,
        "oob_r2": {
            t: float(getattr(models[t], "oob_score_", float("nan"))) for t in TARGETS
        },
    }


def _load_bundle(model_path=None) -> dict:
    import joblib

    path = Path(model_path) if model_path else BASELINE_PATH
    if not path.exists():
        raise FileNotFoundError(
            f"{path} not found - fit it first with `python scripts/07_fit_baseline.py`"
        )
    return joblib.load(path)


def predict_batch(smiles_list, model_path=None) -> dict[str, dict]:
    """Batch prediction with per-compound ensemble spread, in log10.

    Internal to Track C - the frozen contract is `predict_params`, which is
    one molecule per call. This exists so evaluating 185 test compounds
    does not mean 185 separate model loads.

    `spread` is the standard deviation across the forest's trees. It is the
    raw difficulty signal that `normalised_conformal_quantile` scales by,
    never an interval in itself.
    """
    bundle = _load_bundle(model_path)
    features, usable = featurise(smiles_list)
    out = {}
    for target in TARGETS:
        point = np.full(len(usable), np.nan)
        spread = np.full(len(usable), np.nan)
        if features.size:
            forest = bundle["models"][target]
            per_tree = np.stack(
                [tree.predict(features) for tree in forest.estimators_]
            )
            point[usable] = per_tree.mean(axis=0)
            spread[usable] = per_tree.std(axis=0)
        out[target] = {"point": point, "spread": spread}
    return out


def predict_log10(smiles_list, model_path=None) -> dict[str, np.ndarray]:
    """Batch point estimates per target, in log10."""
    batch = predict_batch(smiles_list, model_path)
    return {target: batch[target]["point"] for target in TARGETS}


def predict_params(smiles: list[str], model_path=None) -> dict[str, ParamPrediction]:
    """Predict log10 CL and log10 VDss for each SMILES string.

    Contract, frozen in CLAUDE.md section 6: a list in, and
    {"cl": ParamPrediction, "vdss": ParamPrediction} out, both log10.
    `ParamPrediction.point` is a scalar, so one molecule per call - which
    is how `pipeline.predict_curve_with_band` uses it.

    `.ensemble` holds one value per tree in the forest. That spread is the
    raw uncertainty signal Track D calibrates; it is NOT itself a
    calibrated interval, and must never be reported as one.
    """
    smiles_list = [smiles] if isinstance(smiles, str) else list(smiles)
    if len(smiles_list) != 1:
        raise ValueError(
            f"predict_params takes one molecule per call, got {len(smiles_list)}. "
            f"Use predict_log10 for batches."
        )

    bundle = _load_bundle(model_path)
    features, usable = featurise(smiles_list)
    if not usable[0]:
        raise ValueError(f"could not parse SMILES {smiles_list[0]!r}")

    out = {}
    for target in TARGETS:
        forest = bundle["models"][target]
        per_tree = np.array(
            [tree.predict(features)[0] for tree in forest.estimators_], dtype=float
        )
        out[target] = ParamPrediction(point=float(per_tree.mean()), ensemble=per_tree)
    return out


def evaluate_baseline(test_csv=None, model_path=None) -> dict:
    """Score the baseline on a held-out split, in log10 and linear space.

    Fold-error metrics come from `mol2pat.evaluate`, so they stay
    comparable with the published numbers. Nothing is redefined here.
    """
    import pandas as pd
    from sklearn.metrics import r2_score

    from .evaluate import afe, gmfe, within_fold

    path = Path(test_csv) if test_csv else SPLITS / "test.csv"
    _assert_not_calibration(path)
    frame = pd.read_csv(path)
    predicted = predict_log10(frame["smiles"], model_path)

    results = {}
    for target in TARGETS:
        observed_log = frame[TARGET_COLUMNS[target]].to_numpy(float)
        predicted_log = predicted[target]
        ok = np.isfinite(predicted_log)
        observed_log, predicted_log = observed_log[ok], predicted_log[ok]

        # Back-transforming a mean in log10 gives a GEOMETRIC mean, which is
        # the right central estimate for a quantity spanning decades - and
        # the reason the fold-error metrics below are the honest ones.
        observed_linear = 10.0**observed_log
        predicted_linear = 10.0**predicted_log

        results[target] = {
            "n": int(ok.sum()),
            "r2_log10": float(r2_score(observed_log, predicted_log)),
            "rmse_log10": float(np.sqrt(np.mean((predicted_log - observed_log) ** 2))),
            "r2_linear": float(r2_score(observed_linear, predicted_linear)),
            "rmse_linear": float(
                np.sqrt(np.mean((predicted_linear - observed_linear) ** 2))
            ),
            "gmfe": gmfe(predicted_linear, observed_linear),
            "afe": afe(predicted_linear, observed_linear),
            "within_2fold": within_fold(predicted_linear, observed_linear, 2.0),
            "within_3fold": within_fold(predicted_linear, observed_linear, 3.0),
        }
        if target == "cl":
            results[target]["above_hepatic_flow"] = int(
                (predicted_linear > HEPATIC_BLOOD_FLOW_L_H_KG).sum()
            )
    return results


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

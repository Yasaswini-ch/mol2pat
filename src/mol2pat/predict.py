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

from functools import lru_cache
from pathlib import Path

import numpy as np

from .data import SPLIT_SEED, SPLITS, SPLITS_OF_RECORD
from .types import ParamPrediction

TARGETS = ("cl", "vdss")
TARGET_COLUMNS = {"cl": "cl_log10", "vdss": "vdss_log10"}

MODELS = Path(__file__).resolve().parents[2] / "models"
#: The default for every predict_* helper - and it is the SUPERSEDED v1 model,
#: fitted on data/splits/, NOT on the split of record. A caller that omits
#: model_path gets a model that trained on some of v2's test compounds, which
#: inflates anything measured against them: the spread-vs-error Spearman reads
#: +0.746 here against +0.307 on the model of record. I-2 says code using v1
#: must name it explicitly; this default inverts that, so PASS model_path.
#: See D-076 and tests/test_default_model_hazard.py.
BASELINE_PATH = MODELS / "baseline_rf.joblib"
CHEMPROP_DIR = MODELS / "chemprop_ensemble"

# Each ensemble member is a separate D-MPNN with its own seed. Five is the
# low end of what gives a usable spread; more members narrow the spread's
# own sampling error but cost linearly (about 3.3 min a model on CPU here).
ENSEMBLE_SIZE = 5
CHEMPROP_EPOCHS = 50

# Held out of TRAIN for early stopping. Never calib: that split exists to
# calibrate, and a model that has been early-stopped on it has seen it
# (I-4). Grouped by scaffold so a core cannot sit on both sides.
VAL_FRACTION = 0.1

FINGERPRINT_BITS = 2048
FINGERPRINT_RADIUS = 2

# Chirality is kept in the fingerprint. Two enantiomers are distinct
# compounds with genuinely different clearance (D-015), so a fingerprint
# that ignored chirality would hand the model identical features for rows
# carrying different labels.
FINGERPRINT_CHIRALITY = True

# Targets whose model takes RDKit descriptors alongside the fingerprint.
# Adopted 2026-12-19 for VDss only (D-032), because descriptors measure the
# lipophilicity and basicity that set volume of distribution and say little
# about the enzyme recognition that sets clearance. Measured in D-031: VDss
# R2 0.460 -> 0.503 with the interval narrowing at unchanged coverage;
# clearance 0.336 -> 0.313.
DESCRIPTOR_TARGETS = ("vdss",)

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


_DESCRIPTOR_TABLE = None


def _descriptor_table():
    """RDKit's name -> function map, built once.

    Rebuilding it per molecule tripled the test suite's runtime, and the
    suite is what the team runs before every push.
    """
    global _DESCRIPTOR_TABLE
    if _DESCRIPTOR_TABLE is None:
        from rdkit.Chem import Descriptors

        _DESCRIPTOR_TABLE = dict(Descriptors.descList)
    return _DESCRIPTOR_TABLE


@lru_cache(maxsize=8192)
def _all_descriptor_values(smiles: str):
    """Every RDKit descriptor for one molecule, computed once per molecule.

    Cached because the same compounds are featurised repeatedly - fitting,
    scoring, each study, every test - and the full descriptor set is the
    slowest step in the pipeline by a wide margin. The cache changes no
    number, only how often they are recomputed.
    """
    from rdkit import Chem, RDLogger

    RDLogger.DisableLog("rdApp.*")
    mol = Chem.MolFromSmiles(smiles) if isinstance(smiles, str) else None
    if mol is None:
        return None

    values = {}
    for name, function in _descriptor_table().items():
        try:
            values[name] = float(function(mol))
        except Exception:
            # Several descriptors raise or overflow on particular
            # structures (Ipc is the usual offender). A NaN here is
            # filtered out by the column selection rather than imputed -
            # a made-up descriptor is a made-up molecule.
            values[name] = float("nan")
    return values


def rdkit_descriptors(smiles: str, names=None):
    """Physicochemical descriptors for one molecule, or None if unparseable.

    Returns (values, names). RDKit's full descriptor list is used when no
    names are given; pass the stored names to reproduce a fitted model's
    features exactly.
    """
    computed = _all_descriptor_values(smiles) if isinstance(smiles, str) else None
    if computed is None:
        return None, []

    wanted = list(names) if names is not None else list(computed)
    values = [computed.get(name, float("nan")) for name in wanted]
    return np.asarray(values, dtype=float), wanted


def choose_descriptors(smiles_list) -> list[str]:
    """Descriptor columns worth keeping, decided on TRAINING data only.

    A column is kept when it is finite for every training molecule and not
    constant. Both judgements must be made on train alone: deciding them
    with the calibration or test split in view would leak information about
    those splits into the feature set, which is the quiet kind of leakage
    that never shows up as an error.
    """
    rows, names = [], None
    for smiles in smiles_list:
        values, used = rdkit_descriptors(smiles)
        if values is None:
            continue
        names = names or used
        rows.append(values)
    if not rows:
        return []

    matrix = np.vstack(rows)
    finite = np.isfinite(matrix).all(axis=0)
    varying = np.nanstd(matrix, axis=0) > 0
    return [n for n, keep in zip(names, finite & varying) if keep]


def descriptor_names_for(config, target) -> list[str]:
    """Which descriptor columns a fitted model uses for one target.

    Three bundle shapes are in circulation and all must keep working, since
    a bundle that silently featurises differently from how it was fitted
    produces confident nonsense rather than an error:

      missing   fitted before descriptors existed - fingerprint only
      list      fitted with descriptors for every target (D-031's variant)
      dict      per-target, which is what is written now (D-032)
    """
    stored = config.get("descriptors")
    if not stored:
        return []
    if isinstance(stored, dict):
        return list(stored.get(target) or [])
    return list(stored)


def featurise(smiles_list, descriptor_names=None) -> tuple[np.ndarray, np.ndarray]:
    """Fingerprint a list of SMILES, optionally with descriptors appended.

    Returns (X, usable) where `usable` is a boolean mask of the rows that
    parsed. Unparseable structures are dropped rather than imputed - a
    zero fingerprint is a different molecule, not a missing value.

    `descriptor_names` must come from the fitted model's bundle, so that
    prediction uses the same columns, in the same order, as fitting did.
    """
    rows, usable = [], []
    for smiles in smiles_list:
        fingerprint = morgan_fingerprint(smiles)
        ok = fingerprint is not None
        if ok and descriptor_names:
            values, _ = rdkit_descriptors(smiles, descriptor_names)
            if values is None or not np.isfinite(values).all():
                # A molecule whose descriptors will not compute cannot be
                # scored by a model that was fitted on them.
                ok = False
            else:
                fingerprint = np.concatenate([fingerprint, values])
        usable.append(ok)
        if ok:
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
    use_descriptors=DESCRIPTOR_TARGETS,
) -> dict:
    """Morgan fingerprint + random forest, descriptors where they earn it.

    `use_descriptors` takes False, True, or the target names that get RDKit
    descriptors alongside the fingerprint. It defaults to the adopted set,
    `DESCRIPTOR_TARGETS` - VDss only (D-032).
 Start here, it takes two days.

    One forest per target, fitted on the training split only. The saved
    bundle carries the fingerprint settings so predictions can never be
    made with different features from the ones fitted.
    """
    import joblib
    import pandas as pd
    from sklearn.ensemble import RandomForestRegressor

    train_path = Path(train_csv) if train_csv else SPLITS_OF_RECORD / "train.csv"
    _assert_not_calibration(train_path)
    destination = Path(out_path) if out_path else BASELINE_PATH

    frame = pd.read_csv(train_path)

    # `use_descriptors` is False, True for every target, or the target names
    # that take them. The feature set is per target because descriptors earn
    # their place for VDss and not for clearance (D-031, D-032).
    if use_descriptors is True:
        wanted = set(TARGETS)
    elif not use_descriptors:
        wanted = set()
    else:
        wanted = set(use_descriptors)

    chosen = choose_descriptors(frame["smiles"]) if wanted else []
    if wanted:
        print(f"  {len(chosen)} descriptors kept, chosen on train only, "
              f"for {', '.join(sorted(wanted))}")

    models, descriptors, n_fitted = {}, {}, {}
    for target in TARGETS:
        names = chosen if target in wanted else []
        features, usable = featurise(frame["smiles"], names)
        dropped = int((~usable).sum())
        if dropped:
            print(f"  {target}: dropped {dropped} structures that would not "
                  f"featurise")
        observed = frame[usable][TARGET_COLUMNS[target]].to_numpy(float)

        forest = RandomForestRegressor(
            n_estimators=n_estimators,
            random_state=seed,
            n_jobs=-1,
            # OOB needs enough trees to be meaningful; tiny forests in the
            # tests would only warn.
            oob_score=n_estimators >= 50,
            bootstrap=True,
        )
        forest.fit(features, observed)
        models[target] = forest
        descriptors[target] = names
        n_fitted[target] = int(usable.sum())

    dropped = len(frame) - min(n_fitted.values())
    frame = frame[featurise(frame["smiles"])[1]]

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
            "descriptors": descriptors,
            "n_fitted": n_fitted,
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


def _is_chemprop(path) -> bool:
    """A directory holding ensemble.json is a Chemprop ensemble."""
    return path is not None and Path(path).is_dir()


def predict_batch(smiles_list, model_path=None) -> dict[str, dict]:
    """Batch prediction with per-compound ensemble spread, in log10.

    Internal to Track C - the frozen contract is `predict_params`, which is
    one molecule per call. This exists so evaluating 185 test compounds
    does not mean 185 separate model loads.

    `spread` is the standard deviation across the forest's trees. It is the
    raw difficulty signal that `normalised_conformal_quantile` scales by,
    never an interval in itself.
    """
    if _is_chemprop(model_path):
        return predict_chemprop_batch(smiles_list, model_path)

    bundle = _load_bundle(model_path)
    # Targets can take different features (D-032), so featurise once per
    # distinct feature set and reuse it. `usable` can differ between them:
    # a molecule whose descriptors will not compute is scoreable for
    # clearance and not for VDss, and that must not silently misalign.
    cache = {}

    def features_for(target):
        names = descriptor_names_for(bundle["config"], target)
        key = tuple(names)
        if key not in cache:
            cache[key] = featurise(smiles_list, list(names))
        return cache[key]

    out = {}
    for target in TARGETS:
        features, usable = features_for(target)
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

    if _is_chemprop(model_path):
        batch = predict_chemprop_batch(smiles_list, model_path)
        if not np.isfinite(batch[TARGETS[0]]["point"][0]):
            raise ValueError(f"could not parse SMILES {smiles_list[0]!r}")
        return {
            target: ParamPrediction(
                point=float(batch[target]["point"][0]),
                ensemble=batch[target]["members"][:, 0].astype(float),
            )
            for target in TARGETS
        }

    bundle = _load_bundle(model_path)
    cache = {}

    def features_for(target):
        names = descriptor_names_for(bundle["config"], target)
        key = tuple(names)
        if key not in cache:
            cache[key] = featurise(smiles_list, list(names))
        return cache[key]

    # Parsing is judged on the fingerprint alone, so the error says the
    # SMILES is unreadable rather than blaming a descriptor.
    if not featurise(smiles_list)[1][0]:
        raise ValueError(f"could not parse SMILES {smiles_list[0]!r}")

    out = {}
    for target in TARGETS:
        features, usable = features_for(target)
        if not usable[0]:
            raise ValueError(
                f"descriptors could not be computed for {smiles_list[0]!r}, "
                f"which the {target} model was fitted with"
            )
        forest = bundle["models"][target]
        per_tree = np.array(
            [tree.predict(features)[0] for tree in forest.estimators_], dtype=float
        )
        out[target] = ParamPrediction(point=float(per_tree.mean()), ensemble=per_tree)
    return out


def evaluate_baseline(test_csv=None, model_path=None) -> dict:
    """Score a fitted model on a held-out split, in log10 and linear space.

    Works for either model: pass the forest's .joblib or the ensemble's
    directory. Named for the baseline because that is what it was written
    for; the metrics are identical either way.

    Fold-error metrics come from `mol2pat.evaluate`, so they stay
    comparable with the published numbers. Nothing is redefined here.
    """
    import pandas as pd
    from sklearn.metrics import r2_score

    from .evaluate import afe, gmfe, within_fold

    path = Path(test_csv) if test_csv else SPLITS_OF_RECORD / "test.csv"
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


def _grouped_validation_split(frame, fraction: float, seed: int):
    """Split TRAIN into fit and validation parts, whole scaffolds together.

    Early stopping needs data the weights never saw. It has to come out of
    train: using calib would mean the model was tuned on the split that
    certifies its intervals, which is I-4 and voids every coverage number.
    """
    import numpy as np

    from .standardize import split_group_key

    keys = [
        split_group_key(s, k) for s, k in zip(frame["smiles"], frame["inchikey"])
    ]
    groups: dict[str, list[int]] = {}
    for i, key in enumerate(keys):
        groups.setdefault(key, []).append(i)

    order = sorted(groups)
    rng = np.random.default_rng(seed)
    rng.shuffle(order)

    target = int(round(fraction * len(frame)))
    val: list[int] = []
    for key in order:
        if len(val) >= target:
            break
        val.extend(groups[key])
    val_set = set(val)
    fit = [i for i in range(len(frame)) if i not in val_set]
    return fit, sorted(val_set)


def fit_chemprop_ensemble(
    train_csv: str = None,
    out_dir: str = None,
    n_models: int = ENSEMBLE_SIZE,
    epochs: int = CHEMPROP_EPOCHS,
    seed: int = SPLIT_SEED,
) -> dict:
    """Chemprop v2 D-MPNN ensemble, fitted on the training split only.

    One multi-task model per seed, each predicting log10 CL and log10 VDss
    together. The point estimate is the mean across members and the spread
    across members is the uncertainty signal the conformal layer scales by
    (T-6) - a better-grounded one than a single forest's tree variance,
    because the members differ in initialisation and data order, not just
    in which rows they bagged.

    Expectation, before anyone reads the number: at this training size a
    D-MPNN does not reliably beat a tuned fingerprint forest. Published
    0.546 on clearance comes from larger, mostly random-split setups. See
    CLAUDE.md section 4; do not tune towards 0.8.
    """
    # I-4 first, before the heavy imports: on a machine where torch or
    # chemprop failed to install, the guard must still fire, or the invariant
    # is never exercised on this path. `fit_baseline` does the same.
    train_path = Path(train_csv) if train_csv else SPLITS_OF_RECORD / "train.csv"
    _assert_not_calibration(train_path)

    import lightning.pytorch as pl
    import numpy as np
    import pandas as pd
    import torch
    from chemprop import data as cpdata
    from chemprop import featurizers, models, nn as cpnn

    destination = Path(out_dir) if out_dir else CHEMPROP_DIR
    destination.mkdir(parents=True, exist_ok=True)

    frame = pd.read_csv(train_path)
    fit_rows, val_rows = _grouped_validation_split(frame, VAL_FRACTION, seed)
    targets = frame[[TARGET_COLUMNS[t] for t in TARGETS]].to_numpy(float)
    featurizer = featurizers.SimpleMoleculeMolGraphFeaturizer()

    def dataset(rows):
        return cpdata.MoleculeDataset(
            [
                cpdata.MoleculeDatapoint.from_smi(frame["smiles"].iloc[i], targets[i])
                for i in rows
            ],
            featurizer,
        )

    fit_set, val_set = dataset(fit_rows), dataset(val_rows)
    scaler = fit_set.normalize_targets()
    val_set.normalize_targets(scaler)
    print(f"  {len(fit_rows)} fit / {len(val_rows)} validation (grouped, out of train)")

    paths = []
    for member in range(n_models):
        torch.manual_seed(seed + member)
        model = models.MPNN(
            cpnn.BondMessagePassing(),
            cpnn.MeanAggregation(),
            cpnn.RegressionFFN(
                n_tasks=len(TARGETS),
                output_transform=cpnn.UnscaleTransform.from_standard_scaler(scaler),
            ),
            batch_norm=True,
            metrics=[cpnn.metrics.RMSE()],
        )
        trainer = pl.Trainer(
            max_epochs=epochs,
            accelerator="cpu",
            devices=1,
            logger=False,
            enable_checkpointing=False,
            enable_progress_bar=False,
            enable_model_summary=False,
            callbacks=[
                pl.callbacks.EarlyStopping(monitor="val_loss", patience=10, mode="min")
            ],
        )
        trainer.fit(
            model,
            cpdata.build_dataloader(fit_set, batch_size=50, num_workers=0, shuffle=True),
            cpdata.build_dataloader(val_set, batch_size=50, num_workers=0, shuffle=False),
        )
        path = destination / f"member_{member}.pt"
        models.save_model(path, model)
        paths.append(str(path))
        print(f"  member {member}: {trainer.current_epoch} epochs -> {path.name}")

    import json

    config = {
        "members": [Path(p).name for p in paths],
        "targets": list(TARGETS),
        "epochs": epochs,
        "seed": seed,
        "trained_on": str(train_path),
        "n_fit": len(fit_rows),
        "n_val": len(val_rows),
    }
    (destination / "ensemble.json").write_text(json.dumps(config, indent=2))
    return {"path": str(destination), "n_members": len(paths), **config}


def predict_chemprop_batch(smiles_list, model_dir=None) -> dict[str, dict]:
    """Per-member predictions from the ensemble, in log10.

    Returns point (mean over members), spread (standard deviation over
    members) and members (one row per model) for each target.
    """
    import json

    import numpy as np
    import torch
    from chemprop import data as cpdata
    from chemprop import featurizers, models

    directory = Path(model_dir) if model_dir else CHEMPROP_DIR
    manifest = directory / "ensemble.json"
    if not manifest.exists():
        raise FileNotFoundError(
            f"{manifest} not found - fit it first with "
            f"`python scripts/12_fit_chemprop.py`"
        )
    config = json.loads(manifest.read_text())

    smiles_list = list(smiles_list)
    usable, points = [], []
    for smiles in smiles_list:
        from rdkit import Chem, RDLogger

        RDLogger.DisableLog("rdApp.*")
        mol = Chem.MolFromSmiles(smiles) if isinstance(smiles, str) else None
        usable.append(mol is not None)
        if mol is not None:
            points.append(cpdata.MoleculeDatapoint.from_smi(smiles))
    usable = np.asarray(usable, dtype=bool)

    stacked = []
    if points:
        dataset = cpdata.MoleculeDataset(
            points, featurizers.SimpleMoleculeMolGraphFeaturizer()
        )
        # chemprop's build_dataloader sets drop_last=True when
        # len(dataset) % batch_size == 1, to keep batch norm from seeing a
        # batch of one while TRAINING. At inference that silently discards
        # the final batch: one molecule in, nothing out. Pick a batch size
        # that cannot trigger it. Inference is batch-independent, so this
        # changes no prediction.
        # Shrink rather than grow: for a single molecule n % b == 1 holds
        # for every b above 1, so only b = 1 escapes. Batch norm is in eval
        # mode here and uses running statistics, so a batch of one is fine.
        batch_size = min(50, len(points))
        while batch_size > 1 and len(points) % batch_size == 1:
            batch_size -= 1
        loader = cpdata.build_dataloader(
            dataset, batch_size=batch_size, num_workers=0, shuffle=False
        )
        for name in config["members"]:
            model = models.load_model(directory / name).eval()
            with torch.no_grad():
                batches = [model(batch.bmg) for batch in loader]
            stacked.append(torch.cat(batches).numpy())

    out = {}
    for index, target in enumerate(TARGETS):
        point = np.full(len(usable), np.nan)
        spread = np.full(len(usable), np.nan)
        members = np.full((len(stacked), len(usable)), np.nan)
        if stacked:
            values = np.stack([s[:, index] for s in stacked])
            point[usable] = values.mean(axis=0)
            spread[usable] = values.std(axis=0)
            members[:, usable] = values
        out[target] = {"point": point, "spread": spread, "members": members}
    return out

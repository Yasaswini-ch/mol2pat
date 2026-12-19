"""The Chemprop ensemble: the I-4 guard, the validation split, the contract.

Training a real D-MPNN takes minutes, so the tests that need a fitted
ensemble are skipped unless one exists on disk. What is always tested is
the part that can go wrong silently: where the validation data comes from,
and whether the frozen contract still holds when the ensemble is behind it.
"""
import numpy as np
import pytest

pytest.importorskip("rdkit")
pd = pytest.importorskip("pandas")

from mol2pat.data import SPLITS, SPLITS_BALANCED  # noqa: E402
from mol2pat.predict import (  # noqa: E402
    CHEMPROP_DIR,
    TARGETS,
    VAL_FRACTION,
    _grouped_validation_split,
    _is_chemprop,
    fit_chemprop_ensemble,
)

ENSEMBLE = CHEMPROP_DIR.parent / f"{CHEMPROP_DIR.name}_{SPLITS_BALANCED.name}"
needs_ensemble = pytest.mark.skipif(
    not (ENSEMBLE / "ensemble.json").exists(),
    reason="no fitted ensemble (python scripts/12_fit_chemprop.py)",
)


def test_fitting_on_the_calibration_split_is_refused():
    """I-4 again, on the second model. The guard is per entry point."""
    with pytest.raises(ValueError, match="I-4"):
        fit_chemprop_ensemble(train_csv=str(SPLITS / "calib.csv"))


@pytest.fixture(scope="module")
def train_frame():
    if not (SPLITS / "train.csv").exists():
        pytest.skip("splits not built yet")
    return pd.read_csv(SPLITS / "train.csv")


def test_validation_split_covers_every_row_once(train_frame):
    fit, val = _grouped_validation_split(train_frame, VAL_FRACTION, 0)
    assert sorted(fit + val) == list(range(len(train_frame)))
    assert not set(fit) & set(val)


def test_validation_split_is_about_the_right_size(train_frame):
    _, val = _grouped_validation_split(train_frame, VAL_FRACTION, 0)
    assert 0.5 * VAL_FRACTION < len(val) / len(train_frame) < 2 * VAL_FRACTION


def test_no_scaffold_spans_the_validation_boundary(train_frame):
    """Early stopping on a scaffold the weights also trained on would make
    the stopping point optimistic, and the spread with it."""
    from mol2pat.standardize import split_group_key

    fit, val = _grouped_validation_split(train_frame, VAL_FRACTION, 0)
    keys = [
        split_group_key(s, k)
        for s, k in zip(train_frame["smiles"], train_frame["inchikey"])
    ]
    assert not {keys[i] for i in fit} & {keys[i] for i in val}


def test_validation_split_is_deterministic(train_frame):
    assert _grouped_validation_split(train_frame, VAL_FRACTION, 7) == (
        _grouped_validation_split(train_frame, VAL_FRACTION, 7)
    )


def test_a_directory_routes_to_chemprop_and_a_file_does_not():
    assert _is_chemprop(SPLITS) is True
    assert _is_chemprop(SPLITS / "train.csv") is False
    assert _is_chemprop(None) is False


@needs_ensemble
def test_the_ensemble_honours_the_frozen_contract():
    from mol2pat.predict import predict_params
    from mol2pat.types import ParamPrediction

    out = predict_params(["CC(=O)Oc1ccccc1C(=O)O"], model_path=str(ENSEMBLE))
    assert set(out) == set(TARGETS)
    for target in TARGETS:
        assert isinstance(out[target], ParamPrediction)
        assert isinstance(out[target].point, float)
        assert -5.0 < out[target].point < 3.0


@needs_ensemble
def test_the_ensemble_gives_one_value_per_member():
    import json

    from mol2pat.predict import predict_params

    members = len(json.loads((ENSEMBLE / "ensemble.json").read_text())["members"])
    out = predict_params(["CC(=O)Oc1ccccc1C(=O)O"], model_path=str(ENSEMBLE))
    assert out["cl"].ensemble.shape == (members,)
    assert out["cl"].point == pytest.approx(out["cl"].ensemble.mean(), abs=1e-5)
    assert out["cl"].spread > 0.0


@needs_ensemble
def test_the_members_actually_differ():
    """A spread of zero would mean five copies of one model, and the
    uncertainty signal the calibration layer consumes would be empty."""
    from mol2pat.predict import predict_chemprop_batch

    frame = pd.read_csv(SPLITS_BALANCED / "test.csv").head(25)
    batch = predict_chemprop_batch(frame["smiles"], str(ENSEMBLE))
    spread = batch["cl"]["spread"]
    assert np.isfinite(spread).all()
    assert spread.mean() > 0.01


@needs_ensemble
@pytest.mark.parametrize("n", [1, 51, 101])
def test_every_molecule_comes_back(n):
    """chemprop drops the last batch when len % batch_size == 1, which is a
    training guard that silently loses data at inference. These sizes hit
    it at batch_size 50."""
    from mol2pat.predict import predict_chemprop_batch

    frame = pd.read_csv(SPLITS_BALANCED / "test.csv")
    smiles = list(frame["smiles"])[:n]
    while len(smiles) < n:
        smiles += smiles
    batch = predict_chemprop_batch(smiles[:n], str(ENSEMBLE))
    for target in TARGETS:
        assert batch[target]["point"].shape == (n,)
        assert np.isfinite(batch[target]["point"]).all()


@needs_ensemble
def test_unparseable_input_raises():
    from mol2pat.predict import predict_params

    with pytest.raises(ValueError, match="could not parse"):
        predict_params(["not_a_molecule"], model_path=str(ENSEMBLE))

"""The Stage 1 baseline: features, the I-4 guard, and the frozen contract."""
import numpy as np
import pytest

pytest.importorskip("rdkit")
pytest.importorskip("sklearn")
pd = pytest.importorskip("pandas")

from mol2pat.data import SPLITS  # noqa: E402
from mol2pat.predict import (  # noqa: E402
    FINGERPRINT_BITS,
    TARGETS,
    _assert_not_calibration,
    featurise,
    fit_baseline,
    morgan_fingerprint,
    predict_params,
)
from mol2pat.types import ParamPrediction  # noqa: E402

NICOTINE = "CN1CCC[C@H]1c1cccnc1"
ASPIRIN = "CC(=O)Oc1ccccc1C(=O)O"


def test_fingerprint_shape_and_binary():
    fingerprint = morgan_fingerprint(ASPIRIN)
    assert fingerprint.shape == (FINGERPRINT_BITS,)
    assert set(np.unique(fingerprint)) <= {0, 1}


def test_unparseable_smiles_gives_none():
    assert morgan_fingerprint("not_a_molecule") is None
    assert morgan_fingerprint(None) is None


def test_enantiomers_get_different_fingerprints():
    """D-015 keeps stereoisomers as distinct compounds with distinct labels.

    If the fingerprint ignored chirality the model would be handed identical
    features for rows whose clearance genuinely differs.
    """
    s_form = morgan_fingerprint(NICOTINE)
    r_form = morgan_fingerprint(NICOTINE.replace("[C@H]", "[C@@H]"))
    assert not np.array_equal(s_form, r_form)


def test_featurise_masks_the_unparseable():
    matrix, usable = featurise([ASPIRIN, "not_a_molecule", NICOTINE])
    assert usable.tolist() == [True, False, True]
    assert matrix.shape == (2, FINGERPRINT_BITS)


def test_fitting_on_the_calibration_split_is_refused():
    """Invariant I-4. Fitting on calib voids every coverage number."""
    with pytest.raises(ValueError, match="I-4"):
        _assert_not_calibration(SPLITS / "calib.csv")
    with pytest.raises(ValueError, match="I-4"):
        fit_baseline(train_csv=str(SPLITS / "calib.csv"))


def test_other_splits_are_allowed():
    _assert_not_calibration(SPLITS / "train.csv")
    _assert_not_calibration(SPLITS / "test.csv")


@pytest.fixture(scope="module")
def tiny_model(tmp_path_factory):
    """A deliberately tiny forest, so the suite stays fast."""
    if not (SPLITS / "train.csv").exists():
        pytest.skip("splits not built yet")
    tmp = tmp_path_factory.mktemp("baseline")
    train = pd.read_csv(SPLITS / "train.csv").head(40)
    train_csv = tmp / "train_subset.csv"
    train.to_csv(train_csv, index=False)
    out = tmp / "tiny.joblib"
    fit_baseline(train_csv=str(train_csv), out_path=str(out), n_estimators=5)
    return out


def test_predict_params_honours_the_contract(tiny_model):
    out = predict_params([ASPIRIN], model_path=str(tiny_model))
    assert set(out) == set(TARGETS) == {"cl", "vdss"}
    for target in TARGETS:
        assert isinstance(out[target], ParamPrediction)
        assert isinstance(out[target].point, float)
        # log10 L/h/kg and log10 L/kg: a point estimate outside this is a
        # unit slip, not a bad prediction
        assert -5.0 < out[target].point < 3.0


def test_ensemble_is_one_value_per_tree(tiny_model):
    out = predict_params([ASPIRIN], model_path=str(tiny_model))
    assert out["cl"].ensemble.shape == (5,)
    assert out["cl"].spread >= 0.0
    assert out["cl"].point == pytest.approx(out["cl"].ensemble.mean())


def test_batch_calls_are_rejected(tiny_model):
    """The contract is one molecule per call; .point is a scalar."""
    with pytest.raises(ValueError, match="one molecule"):
        predict_params([ASPIRIN, NICOTINE], model_path=str(tiny_model))


def test_unparseable_input_raises(tiny_model):
    with pytest.raises(ValueError, match="could not parse"):
        predict_params(["not_a_molecule"], model_path=str(tiny_model))


def test_predict_batch_returns_point_and_spread(tiny_model):
    from mol2pat.predict import predict_batch

    batch = predict_batch([ASPIRIN, "not_a_molecule", NICOTINE], str(tiny_model))
    for target in TARGETS:
        assert batch[target]["point"].shape == (3,)
        assert np.isnan(batch[target]["point"][1])  # unparseable stays NaN
        assert np.isfinite(batch[target]["point"][[0, 2]]).all()
        assert (batch[target]["spread"][[0, 2]] >= 0).all()


def test_batch_and_single_prediction_agree(tiny_model):
    """predict_batch must not drift from the frozen contract's answer."""
    from mol2pat.predict import predict_batch

    single = predict_params([ASPIRIN], model_path=str(tiny_model))
    batch = predict_batch([ASPIRIN], str(tiny_model))
    for target in TARGETS:
        assert batch[target]["point"][0] == pytest.approx(single[target].point)
        assert batch[target]["spread"][0] == pytest.approx(single[target].spread)

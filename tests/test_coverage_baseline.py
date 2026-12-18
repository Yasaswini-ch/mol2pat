"""Conformal coverage of the baseline, end to end on real residuals.

`test_conformal.py` checks the conformal functions against their closed
forms. This checks the wiring: that a model fitted on train, calibrated on
calib and scored on test actually produces valid marginal coverage, and
that nothing in the chain fits on calib (I-4).
"""
import numpy as np
import pytest

pytest.importorskip("rdkit")
pytest.importorskip("sklearn")
pd = pytest.importorskip("pandas")

from mol2pat.conformal import conformal_quantile, coverage_curve  # noqa: E402
from mol2pat.data import SPLITS, SPLITS_BALANCED  # noqa: E402
from mol2pat.predict import (  # noqa: E402
    TARGET_COLUMNS,
    TARGETS,
    fit_baseline,
    predict_batch,
)

ALPHA = 0.1


@pytest.fixture(scope="module")
def fitted(tmp_path_factory):
    """Fit on train only. Small forest so the suite stays quick."""
    if not (SPLITS / "train.csv").exists():
        pytest.skip("splits not built yet")
    out = tmp_path_factory.mktemp("coverage") / "rf.joblib"
    fit_baseline(train_csv=str(SPLITS / "train.csv"), out_path=str(out), n_estimators=60)
    return str(out)


def _residuals(frame, model_path, target):
    batch = predict_batch(frame["smiles"], model_path)
    observed = frame[TARGET_COLUMNS[target]].to_numpy(float)
    point = batch[target]["point"]
    ok = np.isfinite(point)
    return np.abs(point[ok] - observed[ok]), batch[target]["spread"][ok]


@pytest.mark.parametrize("target", TARGETS)
def test_coverage_is_in_a_sane_range(fitted, target):
    """Marginal coverage near nominal. Not exact: a scaffold split breaks
    exchangeability on purpose (T-8), so it is allowed to fall short."""
    cal, _ = _residuals(pd.read_csv(SPLITS / "calib.csv"), fitted, target)
    test, _ = _residuals(pd.read_csv(SPLITS / "test.csv"), fitted, target)
    q = conformal_quantile(cal, ALPHA)
    covered = float(np.mean(test <= q))
    assert 0.70 < covered < 1.0


def test_coverage_rises_as_the_interval_widens(fitted):
    """Monotonicity. A calibration curve that is not monotone is a bug."""
    cal, _ = _residuals(pd.read_csv(SPLITS / "calib.csv"), fitted, "cl")
    test, _ = _residuals(pd.read_csv(SPLITS / "test.csv"), fitted, "cl")
    curve = coverage_curve(cal, test, (0.3, 0.2, 0.1, 0.05))
    empirical = [point[2] for point in curve]
    assert empirical == sorted(empirical)


def test_calibration_residuals_are_larger_than_training_residuals(fitted):
    """A sanity check on I-4 with teeth.

    If calib had leaked into training, the model would fit it about as well
    as it fits train, and these would be comparable. They must not be.
    """
    train = pd.read_csv(SPLITS / "train.csv")
    calib = pd.read_csv(SPLITS / "calib.csv")
    train_res, _ = _residuals(train, fitted, "cl")
    calib_res, _ = _residuals(calib, fitted, "cl")
    assert calib_res.mean() > 1.5 * train_res.mean()


@pytest.mark.skipif(
    not (SPLITS_BALANCED / "calib.csv").exists(),
    reason="v2 splits not built (python scripts/08_make_balanced_splits.py)",
)
def test_the_balanced_split_covers_at_least_as_well(tmp_path):
    """D-021: the v1 split under-covered on clearance. Guards the fix."""
    out = tmp_path / "rf_v2.joblib"
    fit_baseline(
        train_csv=str(SPLITS_BALANCED / "train.csv"),
        out_path=str(out),
        n_estimators=60,
    )
    cal, _ = _residuals(pd.read_csv(SPLITS_BALANCED / "calib.csv"), str(out), "cl")
    test, _ = _residuals(pd.read_csv(SPLITS_BALANCED / "test.csv"), str(out), "cl")
    covered = float(np.mean(test <= conformal_quantile(cal, ALPHA)))
    assert covered > 0.85

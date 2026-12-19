"""The integration path on real predictions, not mocks.

`_mock_predict` and the fabricated calibration residuals are gone; these
tests pin the properties that replaced them.
"""
from pathlib import Path

import numpy as np
import pytest

pd = pytest.importorskip("pandas")

from mol2pat.data import SPLITS_OF_RECORD  # noqa: E402
from mol2pat.pipeline import auc_calibration_residuals  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
MODEL = ROOT / "models" / f"baseline_rf_{SPLITS_OF_RECORD.name}.joblib"
needs_model = pytest.mark.skipif(
    not MODEL.exists(), reason="no fitted baseline; run make baseline"
)


def test_the_mock_predictor_is_gone():
    """It existed to unblock weeks 1-3 and is a liability afterwards: a
    silent fallback to fake predictions is indistinguishable from real ones
    in the output."""
    import mol2pat.predict as predict

    assert not hasattr(predict, "_mock_predict")


def test_the_runner_does_not_fabricate_residuals():
    """The old demo built cal_residuals from standard_normal(300) * 0.30,
    which prints an interval that looks calibrated and guarantees nothing."""
    source = (ROOT / "scripts" / "04_run_pipeline.py").read_text(encoding="utf-8")
    # The docstring quotes the old line on purpose, so look for the
    # mechanism - a local RNG - rather than any mention of it.
    assert "default_rng" not in source
    assert "auc_calibration_residuals" in source


@needs_model
def test_auc_residuals_come_from_calibration_and_match_cl_residuals():
    """AUC(0->inf) = Dose/CL, so the dose cancels in a residual and the AUC
    residual equals the CL residual exactly. If this ever drifts, the
    interval is no longer calibrated on the reported endpoint (I-1)."""
    from mol2pat.predict import predict_batch

    frame = pd.read_csv(SPLITS_OF_RECORD / "calib.csv")
    residuals = auc_calibration_residuals(MODEL)

    predicted = predict_batch(frame["smiles"], MODEL)["cl"]["point"]
    observed = frame["cl_log10"].to_numpy(dtype=float)
    expected = np.abs(predicted - observed)
    expected = expected[np.isfinite(expected)]

    assert residuals.shape == expected.shape
    np.testing.assert_allclose(residuals, expected)
    assert (residuals >= 0).all()


@needs_model
def test_residuals_are_measured_on_calib_not_test():
    """Calibrating on test would make every coverage number circular."""
    n_calib = len(pd.read_csv(SPLITS_OF_RECORD / "calib.csv"))
    assert len(auc_calibration_residuals(MODEL)) == n_calib


@needs_model
def test_the_demo_compound_is_held_out():
    """A demo on a training compound is not a demo. Adopting v2 moved 157 of
    v1's test compounds into training, which is how the previous demo
    compound (paracetamol) became one."""
    from mol2pat.standardize import standardize_smiles, to_inchikey

    source = (ROOT / "scripts" / "04_run_pipeline.py").read_text(encoding="utf-8")
    smiles = source.split('SMILES = "')[1].split('"')[0]
    key = to_inchikey(standardize_smiles(smiles))

    for part in ("train", "calib"):
        frame = pd.read_csv(SPLITS_OF_RECORD / f"{part}.csv")
        assert key not in set(frame["inchikey"]), f"demo compound is in {part}"
    assert key in set(pd.read_csv(SPLITS_OF_RECORD / "test.csv")["inchikey"])

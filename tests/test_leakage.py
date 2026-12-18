"""The project gate. Nothing downstream is trustworthy without this."""
import pytest

from mol2pat.standardize import assert_no_leakage


def test_disjoint_splits_pass():
    assert_no_leakage(["A", "B"], ["C"], ["D"])


def test_overlap_is_caught():
    with pytest.raises(AssertionError, match="train and test"):
        assert_no_leakage(["A", "B"], ["C"], ["B"])


def test_calib_test_overlap_is_caught():
    """Calibration must be disjoint from test, or conformal guarantees nothing."""
    with pytest.raises(AssertionError, match="calib and test"):
        assert_no_leakage(["A"], ["B"], ["B"])


def test_real_splits_are_disjoint():
    """Runs for real once Track A has frozen the splits."""
    pd = pytest.importorskip("pandas")
    from mol2pat.data import SPLITS

    paths = {n: SPLITS / f"{n}.csv" for n in ("train", "calib", "test")}
    if not all(p.exists() for p in paths.values()):
        pytest.skip("splits not built yet - Track A week 3 deliverable")

    keys = {n: pd.read_csv(p)["inchikey"].tolist() for n, p in paths.items()}
    assert_no_leakage(keys["train"], keys["calib"], keys["test"])

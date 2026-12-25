"""The n=3 comparison against measured human curves.

The study itself needs models and network-free data files, so what is tested
here is the arithmetic that decides its numbers: the T-2 truncation, which
halved midazolam's apparent error, and the bolus threshold, which decides
whether a Cmax comparison is made at all.
"""
import importlib.util
from pathlib import Path

import numpy as np
import pytest

pytest.importorskip("pandas")
ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def study():
    import sys
    sys.path.insert(0, str(ROOT / "scripts"))
    sys.path.insert(0, str(ROOT / "src"))
    spec = importlib.util.spec_from_file_location(
        "three_curves", ROOT / "scripts" / "26_three_curves.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_untruncated_auc_is_dose_over_clearance(study):
    """The closed form the whole project rests on."""
    auc = study.auc_to(cl_log10=0.0, vdss_log10=0.0, dose=1.0, t_last=None)
    assert auc == pytest.approx(1000.0)      # 1 mg/kg / 1 L/h/kg -> ng.h/mL


def test_truncation_always_reduces_the_prediction(study):
    """T-2: AUC(0->t) < AUC(0->inf), always, so the mismatch inflates error."""
    full = study.auc_to(-0.5, 0.0, 1.0, None)
    for t in (0.5, 5.0, 24.0):
        assert study.auc_to(-0.5, 0.0, 1.0, t) < full


def test_truncation_approaches_the_full_auc_for_long_windows(study):
    full = study.auc_to(-0.5, 0.0, 1.0, None)
    assert study.auc_to(-0.5, 0.0, 1.0, 1000.0) == pytest.approx(full, rel=1e-6)


def test_the_truncation_matches_the_closed_form(study):
    cl, v, dose, t = 10 ** -0.685, 10 ** 0.3, 0.1, 5.0
    expected = dose / cl * 1000.0 * (1 - np.exp(-(cl / v) * t))
    assert study.auc_to(-0.685, 0.3, dose, t) == pytest.approx(expected)


def test_a_five_second_push_counts_as_a_bolus(study):
    """Diclofenac's infusion_min is 0.0833. Treating it as an infusion threw
    away the only Cmax comparison the three curves support."""
    assert 0.0833 <= study.BOLUS_MAX_MIN


def test_a_fifteen_minute_infusion_is_not_a_bolus(study):
    """Midazolam and doxorubicin. Cmax = Dose/V does not hold for these."""
    assert 15.0 > study.BOLUS_MAX_MIN


def test_the_three_curves_are_all_test_split_compounds(study):
    """I-3. If one of these ever moves into train or calib, the comparison
    is void and this must fail rather than quietly report a number."""
    import pandas as pd
    from mol2pat.data import SPLITS_OF_RECORD
    test = set(pd.read_csv(SPLITS_OF_RECORD / "test.csv")["inchikey"])
    for key, (name, _) in study.CURVES.items():
        assert key in test, f"{name} is no longer a test compound"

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
    for key, name in study.CURVES.items():
        assert key in test, f"{name} is no longer a test compound"


def test_the_membership_count_goes_through_the_contract_function(study):
    """The study must not hold a third copy of the comparison.

    `conformal.empirical_coverage` has the arithmetic and `evaluate.coverage`
    is the name section 6 promises (D-065). If this import disappears, the
    count has been reimplemented inline again.
    """
    from mol2pat.evaluate import coverage
    assert study.coverage is coverage


def test_log_space_membership_equals_the_round_trip(study):
    """Routing the count through log10 changed no number, and this is why.

    The study used to test `10**(log10(pred) - q) <= obs <= 10**(log10(pred)
    + q)`. Taking logs of all three is the same test, so the counts must
    agree - including on a case that sits exactly on the bound.
    """
    pred = np.array([2532.3, 5841.8, 238.6])
    obs = np.array([2580.0, 5409.8, 149.7])
    for q in (0.479, 0.634, 0.941, 1.344, 0.001):
        round_trip = sum(
            (10.0 ** (np.log10(p) - q)) <= o <= (10.0 ** (np.log10(p) + q))
            for p, o in zip(pred, obs)
        )
        log_space = study.coverage(
            np.log10(pred) - q, np.log10(pred) + q, np.log10(obs))
        assert int(round(log_space * len(pred))) == round_trip, q


def test_the_study_separates_the_conformal_band_from_the_population_band():
    """I-7, stated rather than left to omission.

    The page carries no population band, and before 30 Dec it also said
    nothing to that effect - a reader had no way to tell these intervals
    were not one. The board's headline item asks for the two to be reported
    separately, so the separation has to be written down.
    """
    study_md = (ROOT / "studies" / "three_curves" / "STUDY.md").read_text(
        encoding="utf-8")
    assert "not population bands (I-7)" in study_md
    assert "30% CV" in study_md

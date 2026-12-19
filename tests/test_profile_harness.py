"""The profile harness: each trap gets a test that proves it still fires.

Every curve here is GENERATED from a real test compound's frozen CL and
VDss, so a correct curve is correct by construction, and each test then
breaks it in exactly one way. That is the point: the checks are claims about
pharmacology, and a test that hand-wrote its numbers would only be a claim
about the numbers.
"""
from pathlib import Path

import numpy as np
import pytest

pd = pytest.importorskip("pandas")

from mol2pat.data import SPLITS_OF_RECORD  # noqa: E402
from mol2pat.profiles import (  # noqa: E402
    COLUMNS,
    disjointness_errors,
    expected_half_life_h,
    load_profiles,
    physical_warnings,
    terminal_half_life,
)
from mol2pat.simulate import simulate  # noqa: E402

TIMES = np.array([0.25, 0.5, 1.0, 2.0, 4.0, 8.0])
DOSE = 1.0
SOURCE = "Fabricated for tests, PMID 0000000, mean of 6 subjects"


def _compound(which=0):
    test = pd.read_csv(SPLITS_OF_RECORD / "test.csv")
    row = test.iloc[which]
    return row["inchikey"], 10.0 ** row["cl_log10"], 10.0 ** row["vdss_log10"]


def _curve(times=TIMES, conc=None, key=None, source=SOURCE, dose=DOSE):
    """A correct profile for a real test compound, unless told otherwise."""
    inchikey, cl, vdss = _compound()
    if conc is None:
        conc = simulate(cl, vdss, dose, times)
    return pd.DataFrame(
        {
            "inchikey": key or inchikey,
            "name": "Testonium",
            "time_h": times,
            "conc_ng_ml": conc,
            "dose_mg_kg": dose,
            "infusion_min": 0.0,
            "source": source,
        },
        columns=COLUMNS,
    )


def test_a_correct_curve_raises_nothing():
    """The guard for every other test here. If this fails, the thresholds
    are too tight and the warnings would become noise people ignore."""
    frame = _curve()
    assert disjointness_errors(frame, SPLITS_OF_RECORD) == []
    assert physical_warnings(frame, SPLITS_OF_RECORD) == []


def test_half_life_matches_the_frozen_parameters():
    """A one-compartment curve's half-life IS ln2*VDss/CL, so this is an
    identity, and it is what lets the unit checks use the gap between 2x
    and 60x."""
    _, cl, vdss = _compound()
    frame = _curve()
    measured = terminal_half_life(frame["time_h"], frame["conc_ng_ml"])
    expected = expected_half_life_h(np.log10(cl), np.log10(vdss))
    assert measured == pytest.approx(expected, rel=1e-6)


def test_micrograms_recorded_as_nanograms_is_caught():
    """Trap T-B. The commonest curation error, and silent: the curve has a
    perfectly good shape and every value is 1000x too small."""
    frame = _curve()
    frame["conc_ng_ml"] = frame["conc_ng_ml"] / 1000.0
    warnings = physical_warnings(frame, SPLITS_OF_RECORD)
    assert any("concentration unit" in w for w in warnings)
    assert any("1000" in w for w in warnings), warnings


def test_minutes_recorded_as_hours_is_caught():
    """Trap T-B on the time axis. The shape survives again - only the
    half-life gives it away, against the frozen parameters.

    The error is reading "15, 30, 60 min" off a figure into `time_h`: the
    CONCENTRATIONS are the ones from 0.25, 0.5, 1 h, while the times say 15,
    30, 60. Simulating at 15-480 h instead would just be a correct long
    curve, which is what makes this trap invisible without the parameters.
    """
    conc = simulate(*_compound()[1:], DOSE, TIMES)
    frame = _curve(times=TIMES * 60.0, conc=conc)
    warnings = physical_warnings(frame, SPLITS_OF_RECORD)
    assert any("time unit" in w for w in warnings)
    assert any("60" in w for w in warnings), warnings


def test_a_flat_tail_is_caught():
    """Trap T-E: non-detects written in as if they were measurements."""
    conc = simulate(*_compound()[1:], DOSE, TIMES).copy()
    conc[-4:] = conc[-4]
    warnings = physical_warnings(_curve(conc=conc), SPLITS_OF_RECORD)
    assert any("limit of" in w for w in warnings), warnings


def test_a_source_without_a_subject_count_is_caught():
    """Trap T-D. Lombardo's parameters are population means, so a curve
    has to be one, and the reader cannot tell without the count."""
    frame = _curve(source="Some Paper 1999, PMID 1234567")
    warnings = physical_warnings(frame, SPLITS_OF_RECORD)
    assert any("how many subjects" in w for w in warnings), warnings


@pytest.mark.parametrize("split_file,invariant", [("train", "I-3"), ("calib", "I-4")])
def test_a_training_or_calibration_compound_is_an_error(split_file, invariant):
    """I-3 and I-4. This is the check that protects every coverage number
    in the project, so it is an error and never a warning."""
    leaked = pd.read_csv(SPLITS_OF_RECORD / f"{split_file}.csv")["inchikey"].iloc[0]
    errors = disjointness_errors(_curve(key=leaked), SPLITS_OF_RECORD)
    assert any(invariant in e for e in errors), errors


def test_loading_rejects_a_file_with_the_wrong_columns(tmp_path):
    path = tmp_path / "bad.csv"
    _curve().rename(columns={"conc_ng_ml": "concentration"}).to_csv(path, index=False)
    with pytest.raises(ValueError, match="contract"):
        load_profiles(path)


def test_loading_rejects_missing_values(tmp_path):
    path = tmp_path / "holes.csv"
    frame = _curve()
    frame.loc[2, "conc_ng_ml"] = np.nan
    frame.to_csv(path, index=False)
    with pytest.raises(ValueError, match="missing values"):
        load_profiles(path)


def test_a_non_declining_tail_has_no_half_life():
    """Returning None rather than a negative or infinite half-life, so the
    caller cannot accidentally report one."""
    assert terminal_half_life([0.0, 1.0, 2.0, 3.0], [1.0, 1.0, 1.0, 1.0]) is None
    assert terminal_half_life([0.0, 1.0, 2.0, 3.0], [1.0, 2.0, 3.0, 4.0]) is None

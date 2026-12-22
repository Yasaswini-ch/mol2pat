"""Reported endpoints (D-056, awaiting P2 sign-off).

Nothing in the project reads this module yet. The tests exist so the
proposal can be reviewed as working code rather than as a sketch.
"""
import numpy as np
import pandas as pd
import pytest

from mol2pat.endpoints import (ENDPOINT_COLUMNS, endpoint_errors,
                               endpoint_warnings, expected_auc_ng_h_ml,
                               load_endpoints, observed_auc)

DICLOFENAC = "DCOPUUMXTXDBNB-UHFFFAOYSA-N"


def _row(**over):
    row = {
        "inchikey": DICLOFENAC, "name": "Diclofenac",
        "auc_ng_h_ml": 5409.8, "auc_basis": "0-inf", "cmax_ng_ml": 17712.5,
        "dose_mg_kg": 1.1108, "n_subjects": 8, "dispersion": "SD 1017.54",
        "source": "PMC6746683 Table 2",
    }
    row.update(over)
    return pd.DataFrame([row])


# --- units -------------------------------------------------------------------

def test_expected_auc_is_dose_over_clearance_in_ng_h_per_ml():
    """1 mg/kg at CL 1 L/h/kg is 1 mg*h/L, which is 1000 ng*h/mL."""
    assert expected_auc_ng_h_ml(1.0, 0.0) == pytest.approx(1000.0)
    assert expected_auc_ng_h_ml(2.0, np.log10(0.5)) == pytest.approx(4000.0)


# --- hard errors -------------------------------------------------------------

def test_a_clean_file_raises_no_error():
    assert endpoint_errors(_row()) == []


def test_an_auc_basis_that_is_neither_kind_is_an_error():
    """0-inf and 0-tlast are different quantities; mixing them silently
    is worse than leaving the column empty."""
    errors = endpoint_errors(_row(auc_basis="0-24h"))
    assert any("auc_basis" in e for e in errors)


def test_a_duplicate_compound_is_an_error():
    frame = pd.concat([_row(), _row()], ignore_index=True)
    assert any("duplicate" in e for e in endpoint_errors(frame))


def test_a_missing_source_is_an_error():
    assert any("source" in e for e in endpoint_errors(_row(source="")))


@pytest.mark.parametrize("column", ["auc_ng_h_ml", "cmax_ng_ml", "dose_mg_kg"])
def test_a_non_positive_measurement_is_an_error(column):
    assert any(column in e for e in endpoint_errors(_row(**{column: 0.0})))


def test_a_compound_in_train_or_calib_is_an_error(tmp_path):
    """I-3, exactly as for curves."""
    (tmp_path / "train.csv").write_text(
        f"inchikey\n{DICLOFENAC}\n", encoding="utf-8")
    errors = endpoint_errors(_row(), splits=tmp_path)
    assert any("I-3" in e for e in errors)


# --- soft warnings -----------------------------------------------------------

def test_an_auc_far_from_dose_over_clearance_warns():
    """Dose/CL is exact for any linear model, so unlike Cmax this gap
    cannot be explained away by multi-compartment distribution."""
    warnings = endpoint_warnings(_row(auc_ng_h_ml=5409800.0))
    assert any("Dose/CL" in w for w in warnings)


def test_a_truncated_auc_warns_about_the_comparison():
    warnings = endpoint_warnings(_row(auc_basis="0-tlast"))
    assert any("Truncate the simulation" in w for w in warnings)


def test_a_missing_subject_count_warns():
    warnings = endpoint_warnings(_row(n_subjects=None))
    assert any("population mean" in w for w in warnings)


def test_the_real_diclofenac_row_is_consistent_with_the_frozen_clearance():
    """Measured: reported AUC and Dose/CL agree to about 2% (D-056)."""
    assert endpoint_warnings(_row()) == []


# --- the resolver ------------------------------------------------------------

def _curve():
    """The real digitised diclofenac curve (D-054).

    Not a three-point sketch: a coarse curve OVERestimates AUC, because a
    wide trapezoid cuts the corner the wrong way, so a sketch would have
    hidden the very loss this fixture is here to show.
    """
    points = [(0.05, 17800), (0.10, 11900), (0.17, 7400), (0.33, 3600),
              (0.50, 2000), (0.67, 1450), (0.83, 900), (1.0, 650),
              (1.25, 450), (1.5, 300), (2.0, 150)]
    return pd.DataFrame({
        "inchikey": [DICLOFENAC] * len(points),
        "time_h": [t for t, _ in points],
        "conc_ng_ml": [float(c) for _, c in points],
    })


def test_the_reported_value_is_preferred_over_the_curve():
    value, how = observed_auc(DICLOFENAC, _row(), _curve())
    assert value == pytest.approx(5409.8)
    assert how == "reported (0-inf)"


def test_it_falls_back_to_the_curve_when_no_endpoint_is_recorded():
    value, how = observed_auc(DICLOFENAC, None, _curve())
    assert how == "digitised (0-tlast)"
    # Measured, not assumed: 3730.8 against the reported 5409.8 (D-054).
    assert value == pytest.approx(3730.8, rel=0.01)
    assert value < 5409.8 * 0.8


def test_provenance_is_always_returned():
    """A number whose origin is not recorded is not a measurement."""
    for endpoints in (_row(), None):
        _, how = observed_auc(DICLOFENAC, endpoints, _curve())
        assert how


def test_an_unknown_compound_raises_rather_than_guessing():
    with pytest.raises(KeyError):
        observed_auc("NOPE-NOPE-N", _row(), _curve())


def test_the_loader_rejects_a_file_missing_a_column(tmp_path):
    path = tmp_path / "endpoints.csv"
    path.write_text("inchikey,name\nX,Y\n", encoding="utf-8")
    with pytest.raises(ValueError, match="missing columns"):
        load_endpoints(path)


def test_the_schema_is_the_one_in_section_6():
    assert ENDPOINT_COLUMNS == [
        "inchikey", "name", "auc_ng_h_ml", "auc_basis", "cmax_ng_ml",
        "dose_mg_kg", "n_subjects", "dispersion", "source"]

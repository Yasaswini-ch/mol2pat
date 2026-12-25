"""Provenance check on the committed endpoints.

The script needs PMC, so what is tested here is the cell-finding and
number-parsing that decide whether a committed number is called a match - the
parts that could silently agree with the wrong cell.
"""
import importlib.util
from pathlib import Path

import pytest

pytest.importorskip("pandas")
ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def verify():
    import sys
    sys.path.insert(0, str(ROOT / "scripts"))
    spec = importlib.util.spec_from_file_location(
        "verify_endpoints", ROOT / "scripts" / "27_verify_endpoints.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


ROWS = [
    {"table": "Table 2", "row_label": "AUC 0-\u221e (ng\u00b7h/mL), mean \u00b1 SD",
     "columns": [("5-s i.v. bolus", "5409.80 \u00b1 1017.54"),
                 ("30-s i.v. bolus", "5582.57 \u00b1 1039.01")]},
    {"table": "Table 3", "row_label": "AUC 0-\u221e (ng\u00b7h/mL), mean \u00b1 SD",
     "columns": [("Test solution", "5233.37 \u00b1 1292.31")]},
]


def test_a_thousands_comma_is_not_a_decimal_point(verify):
    """'17,712.50' must read as 17712.5, not 17."""
    assert verify.number("17,712.50 \u00b1 3315.95") == pytest.approx(17712.50)


def test_the_standard_deviation_is_not_taken_as_the_value(verify):
    assert verify.number("5409.80 \u00b1 1017.54") == pytest.approx(5409.80)


def test_a_footnote_letter_does_not_break_the_number(verify):
    assert verify.number("2240 (25) a") == pytest.approx(2240.0)


def test_an_empty_cell_yields_no_number(verify):
    assert verify.number("\u2013") is None


def test_the_right_column_is_read(verify):
    value, why = verify.cell(ROWS, "Table 2", "AUC 0-\u221e", "5-s i.v. bolus")
    assert why is None and value == pytest.approx(5409.80)


def test_the_same_row_in_another_table_is_not_confused(verify):
    """Both tables carry an identical AUC row label. Picking the wrong table
    would report a plausible number from the wrong study arm."""
    value, _ = verify.cell(ROWS, "Table 3", "AUC 0-\u221e", "Test solution")
    assert value == pytest.approx(5233.37)


def test_a_missing_column_reports_why_instead_of_guessing(verify):
    value, why = verify.cell(ROWS, "Table 2", "AUC 0-\u221e", "i.m. injection")
    assert value is None and "not in" in why


def test_a_missing_row_reports_why_instead_of_guessing(verify):
    value, why = verify.cell(ROWS, "Table 2", "Cmax", "5-s i.v. bolus")
    assert value is None and "no row" in why


def test_every_committed_compound_has_a_recorded_source(verify):
    """If a row is added to the CSV without its table and column, the check
    cannot see it, so this fails rather than passing a silent gap."""
    import pandas as pd
    frame = pd.read_csv(ROOT / "data" / "profiles" / "PILOT_endpoints.csv")
    missing = set(frame["inchikey"]) - set(verify.SOURCES)
    assert not missing, f"no table/column recorded for {missing}"


def test_the_tolerance_is_tight_enough_to_catch_a_transposition(verify):
    """0.5% passes print rounding and fails any real error."""
    assert verify.TOLERANCE <= 0.01

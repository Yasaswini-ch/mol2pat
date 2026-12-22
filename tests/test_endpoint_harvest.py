"""Harvesting reported PK parameters (script 23).

D-054 measured why this exists: diclofenac's table gives AUC(0-inf) as
5409.80 ng*h/mL and the best reading of its figure gives 3832.8, 29% low,
because the figure's linear axis does not contain the terminal phase. The
reported number is better, not merely cheaper.
"""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    "harvest23", Path(__file__).resolve().parents[1]
    / "scripts" / "23_harvest_endpoints.py")
hv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(hv)


def _table(head_cells, body_rows, caption="PK parameters", label="Table 2"):
    head = "".join(f"<th>{c}</th>" for c in head_cells)
    body = "".join(
        "<tr>" + "".join(f"<td>{c}</td>" for c in row) + "</tr>"
        for row in body_rows)
    return (f"<table-wrap><label>{label}</label>"
            f"<caption><p>{caption}</p></caption><table>"
            f"<thead><tr>{head}</tr></thead><tbody>{body}</tbody>"
            f"</table></table-wrap>")


# --- alignment, the silent-error guard --------------------------------------

def test_a_header_with_a_stub_cell_aligns():
    pairs = hv.align(["Parameter", "5-s bolus", "15-s bolus"], ["1", "2"])
    assert pairs == [("5-s bolus", "1"), ("15-s bolus", "2")]


def test_a_header_without_a_stub_cell_aligns():
    pairs = hv.align(["5-s bolus", "15-s bolus"], ["1", "2"])
    assert pairs == [("5-s bolus", "1"), ("15-s bolus", "2")]


def test_an_unreconcilable_header_is_reported_unknown_not_guessed():
    """Doxorubicin was shifted by one, attributing the drug-alone numbers
    to the combination arm. Better to say nothing than to say it wrongly."""
    pairs = hv.align(["a", "b"], ["1", "2", "3"])
    assert pairs == [("?", "1"), ("?", "2"), ("?", "3")]


# --- extraction --------------------------------------------------------------

def test_it_finds_the_parameters_we_evaluate_on():
    xml = _table(["Parameter", "Test"],
                 [["AUC 0-\u221e (ng\u00b7h/mL)", "5409.80 \u00b1 1017.54"],
                  ["C max (ng/mL)", "17,712.50 \u00b1 3315.95"],
                  ["t \u00bd (h)", "1.30 \u00b1 0.29"],
                  ["Sex", "Female"]])
    got = {r["parameter"]: r["columns"][0][1] for r in hv.harvest(xml)}
    assert got["AUC"] == "5409.80 \u00b1 1017.54"
    assert got["Cmax"] == "17,712.50 \u00b1 3315.95"
    assert got["t_half"] == "1.30 \u00b1 0.29"
    assert "Sex" not in got


def test_the_heading_comes_from_thead_not_from_the_widest_row():
    """Guessing by width reported diclofenac's columns as its own data."""
    xml = _table(["Parameter", "5-s i.v. bolus"],
                 [["C max (ng/mL)", "17,712.50 \u00b1 3315.95"]])
    assert hv.harvest(xml)[0]["columns"][0][0] == "5-s i.v. bolus"


def test_every_arm_is_offered_and_none_is_chosen():
    """The tool presents; the curator picks (D-055)."""
    xml = _table(["Parameter", "drug alone", "with co-drug"],
                 [["AUC(0-\u221e)", "2580", "2570"]])
    columns = hv.harvest(xml)[0]["columns"]
    assert columns == [("drug alone", "2580"), ("with co-drug", "2570")]


def test_a_filter_narrows_to_one_parameter():
    xml = _table(["Parameter", "Test"],
                 [["AUC 0-t", "5383"], ["C max", "17712"]])
    assert {r["parameter"] for r in hv.harvest(xml, "AUC")} == {"AUC"}


def test_a_paper_with_no_parameter_table_yields_nothing():
    assert hv.harvest("<article><p>no tables here</p></article>") == []

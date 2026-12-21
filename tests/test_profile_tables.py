"""The concentration-table screen (scripts/18_find_profile_tables.py).

Network calls are not exercised here; the parsing and the two filters are.
The filters are the whole point: ng/mL on its own matches bioanalytical
validation tables, which is what the first version of this screen found.
"""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "find_profile_tables", ROOT / "scripts" / "18_find_profile_tables.py"
)
mod = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(mod)


def _table(caption: str, rows: list[list[str]], label: str = "Table 1") -> str:
    body = "".join(
        "<tr>" + "".join(f"<td>{c}</td>" for c in row) + "</tr>" for row in rows
    )
    return (f"<table-wrap><label>{label}</label><caption><p>{caption}</p></caption>"
            f"<table>{body}</table></table-wrap>")


CURVE = [
    ["Time (h)", "Concentration (ng/mL)"],
    ["0.25", "820"], ["0.5", "610"], ["1", "395"],
    ["2", "210"], ["4", "96"], ["8", "31"],
]


def test_finds_a_concentration_time_table():
    hits = mod.tables_from_xml(_table("Plasma concentrations after IV dosing", CURVE))
    assert len(hits) == 1
    assert hits[0]["has_ng_ml"] is True
    assert hits[0]["decline"] == 1.0


def test_rejects_an_assay_validation_table():
    """ng/mL plus a time column, but it is method validation, not a curve.

    This is the exact shape the first screen returned: spiked levels with
    intra-day and inter-day precision.
    """
    rows = [
        ["Analyte", "Spiked (ng/mL)", "Intra-day (%)", "Inter-day (%)"],
        ["midazolam", "1", "4.2", "5.1"], ["midazolam", "10", "3.8", "4.4"],
        ["midazolam", "100", "2.9", "3.7"], ["midazolam", "500", "2.1", "3.0"],
        ["midazolam", "1000", "1.8", "2.6"],
    ]
    assert mod.tables_from_xml(_table("Assay validation", rows)) == []


def test_rejects_a_table_with_no_time_column():
    rows = [["Parameter", "Value (ng/mL)"]] + [[f"p{i}", str(100 - i)] for i in range(6)]
    assert mod.tables_from_xml(_table("PK parameters", rows)) == []


def test_rejects_a_table_too_short_to_be_a_curve():
    assert mod.tables_from_xml(_table("Time course", CURVE[:3])) == []


def test_decline_fraction_distinguishes_a_curve_from_a_flat_tail():
    falling = [["t", "c"], ["0", "100"], ["1", "80"], ["2", "60"],
               ["3", "40"], ["4", "20"], ["5", "10"]]
    flat = [["t", "c"], ["0", "50"], ["1", "50"], ["2", "50"],
            ["3", "50"], ["4", "50"], ["5", "50"]]
    assert mod._decline_fraction(falling) == 1.0
    assert mod._decline_fraction(flat) == 0.0


def test_caption_alone_can_supply_the_time_signal():
    """Some tables head the column just 'Concentration' and say time in the caption."""
    rows = [["Sample", "Concentration (ng/mL)"],
            ["1", "800"], ["2", "600"], ["3", "400"], ["4", "200"], ["5", "90"]]
    hits = mod.tables_from_xml(_table("Concentrations by time after infusion", rows))
    assert len(hits) == 1

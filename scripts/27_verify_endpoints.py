"""Check the committed endpoint rows against the papers they came from.

    python scripts/27_verify_endpoints.py

Every endpoint in `endpoints.csv` was read off a table by hand. A
transcription slip there is invisible: the number is plausible, the checker
in `scripts/07_check_endpoints.py` only tests it against Dose/CL to a
tolerance, and nothing else would ever disagree with it. So this script goes
back to the paper, pulls the named cell out of the named table, and compares.

It does NOT read endpoints.csv into an evaluation. D-056 carries its P2
sign-off as of 26 Dec 2026, so that is now permitted, but wiring it in is a
separate change and nothing here does it. This is a provenance check on
curated data, which needed no contract change even before the sign-off.

It reads the contract path `data/profiles/endpoints.csv`, which is the file
`endpoints.py` loads and section 6 names. It read `PILOT_endpoints.csv`
until 28 Dec, which meant the verifier and the loader were checking and
using two different files.

What stays hand-derived, and why it has to be: the dose in mg/kg. Papers
give 75 mg, or 75 mg/m2, and converting needs the cohort's mean weight or
BSA from the methods text. That number is recorded in each row's `source`
string rather than parsed, because a regex over prose is exactly the kind of
silent-wrong this script exists to catch.
"""
from __future__ import annotations

import html
import importlib.util
import re
import sys
from pathlib import Path

import pandas as pd

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parents[0] / "src"))

CSV = Path("data/profiles/endpoints.csv")
TOLERANCE = 0.005          # 0.5%: rounding in how a paper prints a cell

# The table and column each committed row was read from. A row with no entry
# here is reported as unverifiable rather than silently passed.
SOURCES = {
    "DCOPUUMXTXDBNB-UHFFFAOYSA-N": {
        "pmcid": "PMC6746683",
        "table": "Table 2",
        "column": "5-s i.v. bolus",
        "auc_row": "AUC 0-\u221e",
        "cmax_row": "C max",
    },
    "AOJJSUZBOXZQNB-TZSSRYMLSA-N": {
        "pmcid": "PMC6997100",
        "table": "Table 3",
        "column": "Doxorubicin only (N = 23) (cycle 1, day 1)",
        "auc_row": "AUC(0\u2010\u221e)",
        "cmax_row": "C max",
    },
}


def load_harvester():
    spec = importlib.util.spec_from_file_location(
        "harvest", HERE / "23_harvest_endpoints.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def number(cell: str) -> float | None:
    """First number in a table cell, commas and footnote letters removed."""
    cleaned = cell.replace(",", "").replace("\u2212", "-")
    match = re.search(r"-?\d+(?:\.\d+)?", cleaned)
    return float(match.group()) if match else None


def cell(rows: list[dict], table: str, row_label: str, column: str):
    """The one cell at (table, row, column), or a reason it is not there."""
    for row in rows:
        if row["table"] != table:
            continue
        if not row["row_label"].startswith(row_label):
            continue
        for header, value in row["columns"]:
            if header == column:
                return number(value), None
        headers = [h for h, _ in row["columns"]]
        return None, f"column {column!r} not in {headers}"
    return None, f"no row {row_label!r} in {table}"


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    harvest = load_harvester()
    frame = pd.read_csv(CSV)
    failures, unverifiable = [], []

    for _, row in frame.iterrows():
        key, name = row["inchikey"], row["name"]
        source = SOURCES.get(key)
        if source is None:
            unverifiable.append(f"{name}: no table/column recorded in SOURCES")
            continue
        xml = harvest.fetch(source["pmcid"])
        parsed = harvest.harvest(xml)
        print(f"{name} <- {source['pmcid']} {source['table']} "
              f"[{source['column']}]")
        for label, committed in (("auc_row", row["auc_ng_h_ml"]),
                                 ("cmax_row", row["cmax_ng_ml"])):
            found, why = cell(parsed, source["table"], source[label],
                              source["column"])
            field = label.removesuffix("_row").upper()
            if found is None:
                unverifiable.append(f"{name} {field}: {why}")
                print(f"    {field:5} committed {committed:>10}  "
                      f"PAPER NOT READ: {why}")
                continue
            off = abs(found - float(committed)) / max(float(committed), 1e-9)
            verdict = "match" if off <= TOLERANCE else f"MISMATCH ({off:.2%})"
            print(f"    {field:5} committed {committed:>10}  "
                  f"paper {found:>10}  {verdict}")
            if off > TOLERANCE:
                failures.append(f"{name} {field}: committed {committed}, "
                                f"paper says {found}")

    print()
    for note in unverifiable:
        print(f"UNVERIFIABLE  {note}")
    for note in failures:
        print(f"MISMATCH      {note}")
    if failures:
        print(f"\n{len(failures)} committed number(s) disagree with the paper.")
        return 1
    print(f"\n{len(frame)} compound(s) verified against source tables"
          + (f", {len(unverifiable)} cell(s) unverifiable" if unverifiable else "")
          + ".")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

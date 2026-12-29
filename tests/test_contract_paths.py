"""Nothing may read the endpoints from anywhere but the contract path.

CLAUDE.md section 6 names `data/profiles/endpoints.csv` as authoritative and
`PILOT_endpoints.csv` as "a leftover copy of the same two rows". The copy is
not maintained in step with it: D-063 corrected doxorubicin's `dose_mg_kg`
from 1.796 to 1.746 in the contract file on 29 Dec and left the copy at
1.796.

The project has now been bitten twice by a reader pointing at a different
file from the one the loader uses - `27_verify_endpoints.py` was verifying
the copy until 28 Dec, and `25_build_frontend.py` was building the published
bundle from it until this test was written. Both times the numbers happened
to agree, so nothing failed and nothing was reported wrong. That is the
reason for a test rather than a correction: the failure mode is silence.

This checks the call, not the prose. A docstring may name the copy to explain
why it is not used.
"""
import ast
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
FORBIDDEN = "PILOT_endpoints.csv"
CONTRACT = "data/profiles/endpoints.csv"


def _python_files() -> "list[Path]":
    files = sorted(ROOT.joinpath("src").rglob("*.py"))
    files += sorted(ROOT.joinpath("scripts").glob("*.py"))
    return files


def _read_csv_arguments(tree: ast.AST) -> "list[tuple[int, str]]":
    """Every string handed to a `read_csv(...)` call, with its line."""
    found = []
    for node in ast.walk(tree):
        if not isinstance(node, ast.Call):
            continue
        func = node.func
        name = func.attr if isinstance(func, ast.Attribute) else getattr(
            func, "id", "")
        if name != "read_csv":
            continue
        for arg in list(node.args) + [kw.value for kw in node.keywords]:
            for inner in ast.walk(arg):
                if isinstance(inner, ast.Constant) and isinstance(
                        inner.value, str):
                    found.append((inner.lineno, inner.value))
    return found


def test_no_module_reads_the_pilot_endpoints_copy():
    offenders = []
    for path in _python_files():
        tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
        for line, value in _read_csv_arguments(tree):
            if FORBIDDEN in value:
                offenders.append(f"{path.relative_to(ROOT)}:{line}")
    assert not offenders, (
        f"{', '.join(offenders)} reads {FORBIDDEN}. Section 6 names "
        f"{CONTRACT} as the contract path; the copy is not kept in step "
        f"with it (D-063)."
    )


def test_the_frontend_builder_reads_the_contract_path():
    """The builder publishes AUC to the page, so its source is a result."""
    path = ROOT / "scripts" / "25_build_frontend.py"
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    values = [v for _, v in _read_csv_arguments(tree)]
    assert CONTRACT in values, (
        f"{path.name} no longer reads {CONTRACT}; it reads {values}"
    )


def test_the_two_files_have_in_fact_drifted():
    """The premise of this module, asserted rather than assumed.

    If someone brings the copy back into step, this test fails and says so -
    at which point the copy is still redundant and the guard above still
    holds, but this docstring's reasoning needs rewriting rather than
    repeating.
    """
    pd = pytest.importorskip("pandas")
    profiles = ROOT / "data" / "profiles"
    copy = profiles / FORBIDDEN
    if not copy.exists():
        pytest.skip(f"{FORBIDDEN} has been removed, which also settles it")
    contract = pd.read_csv(profiles / "endpoints.csv").set_index("inchikey")
    pilot = pd.read_csv(copy).set_index("inchikey")
    shared = contract.index.intersection(pilot.index)
    differing = {
        column
        for key in shared
        for column in contract.columns
        if column in pilot.columns
        and str(contract.loc[key, column]) != str(pilot.loc[key, column])
    }
    assert "dose_mg_kg" in differing, (
        "the copy was expected to still hold the pre-D-063 dose; differing "
        f"columns are {sorted(differing)}"
    )

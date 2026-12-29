"""The evaluation-data figure (script 12).

Following `test_results_figure.py`, the rendered image is checked by
looking at it, not by assertion. What is tested is the thing a future edit
could quietly break: **that each curve's stated limitation travels with
it.** A curve shown without its caveat invites a reader to assume it has
none, and diclofenac's AUC is 31% low (D-054).
"""
import importlib.util
from pathlib import Path

import pytest

pytest.importorskip("matplotlib")
pytest.importorskip("pandas")

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def figure_module():
    import sys
    sys.path.insert(0, str(ROOT / "scripts"))
    sys.path.insert(0, str(ROOT / "src"))
    try:
        spec = importlib.util.spec_from_file_location(
            "make_profiles_figure", ROOT / "scripts"
            / "12_make_profiles_figure.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module
    finally:
        sys.path.remove(str(ROOT / "scripts"))


def _curated() -> "set[str]":
    import pandas as pd
    frame = pd.read_csv(ROOT / "data" / "profiles" / "profiles.csv")
    return set(frame["inchikey"].unique())


def test_every_listed_curve_is_in_profiles_csv(figure_module):
    curated = _curated()
    for key, name, _, _ in figure_module.CURVES:
        assert key in curated, f"{name} ({key}) is not in profiles.csv"


def test_every_curve_carries_a_source_and_a_caveat(figure_module):
    for _key, name, source, caveat in figure_module.CURVES:
        assert "PMC" in source, f"{name} has no PMCID to check it against"
        assert caveat.strip(), f"{name} is shown without its limitation"


def test_the_linear_axis_caveat_is_on_diclofenac(figure_module):
    """D-054: its figure's linear axis gives Cmax and nothing else.

    If this drops off the plot, the curve starts looking as trustworthy as
    the two semi-log ones, which it is not.
    """
    caveats = {name: caveat
               for _, name, _, caveat in figure_module.CURVES}
    assert "Cmax only" in caveats["Diclofenac"]
    assert "D-054" in caveats["Diclofenac"]
    assert "semi-log" in caveats["Midazolam"]
    assert "semi-log" in caveats["Doxorubicin"]


def test_the_curves_listed_are_the_curves_curated(figure_module):
    """A curve added to profiles.csv but not here would be left out.

    This is the test that makes the figure track the contract path. It
    used to glob PILOT_*.csv, so a curve could enter profiles.csv and the
    figure would keep showing the old three without failing.
    """
    curated = _curated()
    listed = {key for key, _, _, _ in figure_module.CURVES}
    assert listed == curated, f"not plotted: {sorted(curated - listed)}"

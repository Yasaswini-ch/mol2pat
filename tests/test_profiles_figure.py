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


def test_every_listed_pilot_file_exists(figure_module):
    for filename, _, _, _ in figure_module.PILOTS:
        assert (ROOT / "data" / "profiles" / filename).exists(), filename


def test_every_pilot_carries_a_source_and_a_caveat(figure_module):
    for filename, name, source, caveat in figure_module.PILOTS:
        assert "PMC" in source, f"{name} has no PMCID to check it against"
        assert caveat.strip(), f"{name} is shown without its limitation"


def test_the_linear_axis_caveat_is_on_diclofenac(figure_module):
    """D-054: its figure's linear axis gives Cmax and nothing else.

    If this drops off the plot, the curve starts looking as trustworthy as
    the two semi-log ones, which it is not.
    """
    caveats = {name: caveat
               for _, name, _, caveat in figure_module.PILOTS}
    assert "Cmax only" in caveats["Diclofenac"]
    assert "D-054" in caveats["Diclofenac"]
    assert "semi-log" in caveats["Midazolam"]
    assert "semi-log" in caveats["Doxorubicin"]


def test_the_pilots_listed_are_the_pilots_curated(figure_module):
    """A pilot added to data/ but not here would be silently left out."""
    on_disk = {p.name for p in (ROOT / "data" / "profiles").glob("PILOT_*.csv")}
    on_disk -= {"PILOT_endpoints.csv"}          # endpoints are not a curve
    listed = {filename for filename, _, _, _ in figure_module.PILOTS}
    assert listed == on_disk, f"not plotted: {sorted(on_disk - listed)}"

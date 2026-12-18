"""The reporting helpers shared by `results/` and `studies/`.

The figures themselves are not tested - a rendered PNG is checked by
looking at it. The Wilson interval drawn on them is tested, because a wrong
error bar would quietly misstate how much the coverage numbers can be
trusted.
"""
import sys
from pathlib import Path

import pytest

pytest.importorskip("matplotlib")
pytest.importorskip("pandas")

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"


@pytest.fixture(scope="module")
def results_module():
    """`scripts/_report.py`, which is on sys.path only when a script runs."""
    sys.path.insert(0, str(SCRIPTS))
    try:
        import _report

        return _report
    finally:
        sys.path.remove(str(SCRIPTS))


def test_wilson_matches_the_published_value(results_module):
    """50 of 100 at 95% is 0.4038 to 0.5962 in every reference table."""
    lo, hi = results_module.wilson(50, 100)
    assert lo == pytest.approx(0.4038, abs=5e-4)
    assert hi == pytest.approx(0.5962, abs=5e-4)


def test_wilson_stays_inside_zero_and_one(results_module):
    """Where the normal approximation would run off the end."""
    for successes, n in ((0, 10), (10, 10), (1, 200), (199, 200)):
        lo, hi = results_module.wilson(successes, n)
        assert 0.0 <= lo <= hi <= 1.0


def test_wilson_narrows_as_n_grows(results_module):
    widths = [
        results_module.wilson(round(0.9 * n), n)[1]
        - results_module.wilson(round(0.9 * n), n)[0]
        for n in (50, 200, 1000)
    ]
    assert widths == sorted(widths, reverse=True)


def test_the_coverage_number_this_project_reports_is_resolvable(results_module):
    """Sizing note for D-017, asserted rather than assumed.

    At n = 183 the 90% coverage estimate carries about +/-4 points. A
    profile set of 40 curves would carry about +/-9, which is wider than
    the effect D-022 reports. Track B's target count is not cosmetic.
    """
    narrow = results_module.wilson(round(0.9 * 183), 183)
    wide = results_module.wilson(round(0.9 * 40), 40)
    assert (narrow[1] - narrow[0]) < 0.10
    assert (wide[1] - wide[0]) > 0.15

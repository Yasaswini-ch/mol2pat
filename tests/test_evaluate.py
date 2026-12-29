"""Track B's metrics, including the coverage the section 6 contract names.

This file did not exist until 29 December. `evaluate.py` is named in section
6 as Track B's contract and nothing in `tests/` touched it: not `gmfe`, not
`within_fold`, not `trapezoid_auc`. The board's metrics box was ticked
against four functions, one of which was missing and three of which were
unchecked. The missing one is `coverage` and it is tested hardest here,
because section 1 calls empirical coverage the thing that matters
"crucially".
"""
import numpy as np
import pytest

from mol2pat import conformal, evaluate


# --- coverage: the contract function -------------------------------------

def test_all_inside_is_total_coverage():
    assert evaluate.coverage([0.0, 0.0], [10.0, 10.0], [1.0, 9.0]) == 1.0


def test_all_outside_is_no_coverage():
    assert evaluate.coverage([0.0, 0.0], [1.0, 1.0], [5.0, -5.0]) == 0.0


def test_the_fraction_is_a_fraction_not_a_count():
    cov = evaluate.coverage([0.0] * 4, [1.0] * 4, [0.5, 0.5, 2.0, 2.0])
    assert cov == pytest.approx(0.5)


def test_the_bounds_themselves_count_as_covered():
    """A conformal interval is closed: the truth sitting on the quantile is
    inside it. An exclusive comparison would under-report coverage, and with
    log10 concentrations rounded to a handful of digits that is not a
    measure-zero worry."""
    assert evaluate.coverage(2.0, 4.0, [2.0, 4.0]) == 1.0


def test_a_scalar_bound_is_broadcast():
    """Constant-width conformal (trap T-6) is one half-width for every
    molecule, so a scalar must work and must mean the same thing."""
    obs = np.array([1.0, 2.0, 3.0, 9.0])
    assert evaluate.coverage(0.0, 5.0, obs) == pytest.approx(0.75)


def test_it_delegates_rather_than_reimplementing():
    """The docstring promises one implementation of the headline number.
    This is that promise, checked: same inputs, identical answer."""
    rng = np.random.default_rng(20261229)
    point = rng.normal(size=200)
    obs = point + rng.normal(scale=0.8, size=200)
    lo, hi = point - 1.0, point + 1.0
    assert evaluate.coverage(lo, hi, obs) == conformal.empirical_coverage(
        lo, hi, obs)


def test_a_missing_observation_raises_instead_of_counting_as_a_miss():
    with pytest.raises(ValueError, match="non-finite"):
        evaluate.coverage([0.0, 0.0], [1.0, 1.0], [0.5, np.nan])


def test_a_missing_bound_raises_too():
    with pytest.raises(ValueError, match="non-finite"):
        evaluate.coverage([0.0, np.nan], [1.0, 1.0], [0.5, 0.5])


def test_the_guard_is_not_theoretical():
    """Why the guard exists: the bare comparison does not raise, it quietly
    moves the headline number down. One NaN in four observations reads as
    75% coverage of data that is three-quarters present."""
    deflated = conformal.empirical_coverage(
        [0.0] * 4, [1.0] * 4, [0.5, 0.5, 0.5, np.nan])
    assert deflated == pytest.approx(0.75)


def test_no_observations_raises():
    with pytest.raises(ValueError, match="at least one"):
        evaluate.coverage([], [], [])


def test_an_inverted_interval_raises():
    with pytest.raises(ValueError, match="hi below lo"):
        evaluate.coverage([1.0], [0.0], [0.5])


def test_coverage_recovers_the_conformal_guarantee():
    """The metric and the calibration must agree: intervals built at 90%
    must measure near 90% through this function. This is the end-to-end
    check that the headline number means what section 1 says it means."""
    rng = np.random.default_rng(7)
    cal = np.abs(rng.standard_normal(2000))
    point = rng.standard_normal(4000)
    obs = point + rng.standard_normal(4000)
    q = conformal.conformal_quantile(cal, 0.10)
    cov = evaluate.coverage(point - q, point + q, obs)
    assert cov == pytest.approx(0.90, abs=0.03)


def test_the_section_6_track_b_names_all_exist():
    """The fault this file was written for: section 6 named four functions
    and `evaluate.py` defined three. Parsed from the handbook, so adding a
    name there without the code fails here."""
    text = open("CLAUDE.md", encoding="utf-8").read()
    marker = "# Track B (P4) provides"
    assert marker in text, "section 6 no longer names Track B's contract"
    line = text.split(marker, 1)[1].strip().splitlines()[0]
    names = [n.strip() for n in line.split("/") if n.strip()]
    assert len(names) >= 4, f"parsed too few names from {line!r}"
    missing = [n for n in names if not callable(getattr(evaluate, n, None))]
    assert not missing, (
        f"section 6 promises {missing} from evaluate.py and they are not "
        "there. Either implement them or get both leads to amend section 6.")


# --- the three metrics that were never tested ----------------------------

def test_fold_error_is_elementwise_predicted_over_observed():
    got = evaluate.fold_error([2.0, 5.0], [1.0, 10.0])
    assert np.allclose(got, [2.0, 0.5])


def test_gmfe_is_one_when_every_prediction_is_exact():
    assert evaluate.gmfe([1.0, 2.0, 3.0], [1.0, 2.0, 3.0]) == pytest.approx(1.0)


def test_gmfe_is_symmetric_in_direction():
    """Out by 2x and out by 0.5x are the same size of error. A GMFE that
    averaged the ratios instead of their logs would say 1.25 here."""
    assert evaluate.gmfe([2.0, 0.5], [1.0, 1.0]) == pytest.approx(2.0)


def test_afe_shows_the_direction_gmfe_hides():
    over = evaluate.afe([2.0, 2.0], [1.0, 1.0])
    balanced = evaluate.afe([2.0, 0.5], [1.0, 1.0])
    assert over == pytest.approx(2.0)
    assert balanced == pytest.approx(1.0)
    assert evaluate.gmfe([2.0, 0.5], [1.0, 1.0]) == pytest.approx(2.0)


def test_within_fold_counts_the_boundary_as_within():
    assert evaluate.within_fold([2.0, 0.5], [1.0, 1.0], k=2.0) == 1.0
    assert evaluate.within_fold([2.01], [1.0], k=2.0) == 0.0


def test_trapezoid_auc_matches_the_closed_form():
    """A straight line from 0 to 10 over 0 to 4 h has area 20 exactly."""
    t = np.linspace(0.0, 4.0, 9)
    assert evaluate.trapezoid_auc(t, 2.5 * t) == pytest.approx(20.0)


def test_trapezoid_auc_sorts_its_input():
    t = [0.0, 1.0, 2.0]
    c = [0.0, 1.0, 2.0]
    assert evaluate.trapezoid_auc(t, c) == pytest.approx(
        evaluate.trapezoid_auc(t[::-1], c[::-1]))


def test_summarise_reports_n_and_the_three_fold_bands():
    row = evaluate.summarise([1.0, 2.0, 100.0], [1.0, 1.0, 1.0], label="x")
    assert row["label"] == "x" and row["n"] == 3
    assert row["within_2fold"] == pytest.approx(2 / 3)
    assert row["within_5fold"] == pytest.approx(2 / 3)
    assert set(row) == {"label", "n", "gmfe", "afe", "within_2fold",
                        "within_3fold", "within_5fold"}


def test_summarise_still_has_no_coverage_key():
    """Deliberate. `summarise` compares a point prediction to an observation
    and has no interval to ask about; coverage takes bounds. Adding a
    coverage key here would have to invent one. Recorded as a test so the
    absence reads as a decision rather than an oversight."""
    assert "coverage" not in evaluate.summarise([1.0], [1.0])

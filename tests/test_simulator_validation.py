"""Guards for the NCA validation of the simulator.

The dangerous failure here is not a crash, it is a *flattering* number: run NCA
on our own simulated curve and it returns `Dose/CL` exactly, reporting perfect
agreement that tests nothing but the integrator. That is trap T-1, and the
first two tests below are the line between using a synthetic curve to check the
estimator (legitimate, and done here) and using one to validate the model
against itself (circular, and forbidden).

See documents/DECISIONS.md D-071.
"""

import numpy as np
import pytest

from mol2pat.profiles import auc_to_infinity

TRUE_CL = 0.45          # L/h/kg
TRUE_V = 1.30           # L/kg
DOSE = 1.0              # mg/kg
NG_PER_MG = 1000.0


def _monoexponential(times_h):
    """A one-compartment IV bolus curve with a known closed-form AUC."""
    c0 = DOSE / TRUE_V * NG_PER_MG
    k = TRUE_CL / TRUE_V
    return c0 * np.exp(-k * np.asarray(times_h, dtype=float))


def test_the_estimator_recovers_a_known_closed_form():
    """On a curve whose true AUC(0->inf) is Dose/CL, NCA must return it.

    This checks the ESTIMATOR against mathematics, which is not T-1. T-1 is
    using a simulated curve to make a claim about the MODEL; here the claim is
    about the integrator and tail fit, and a synthetic curve with a known answer
    is the only honest way to check those.
    """
    times = np.linspace(0.0, 12.0, 60)      # from t=0: nothing omitted
    nca = auc_to_infinity(times, _monoexponential(times))
    assert nca is not None
    expected = DOSE / TRUE_CL * NG_PER_MG
    assert nca["auc_inf"] == pytest.approx(expected, rel=0.01)
    assert nca["pct_omitted_at_least"] == 0.0


def test_the_estimator_recovers_the_known_half_life():
    expected = float(np.log(2.0) * TRUE_V / TRUE_CL)
    times = np.linspace(0.0, 12.0, 60)
    nca = auc_to_infinity(times, _monoexponential(times))
    assert nca["half_life_h"] == pytest.approx(expected, rel=0.02)


def test_truncation_alone_understates_auc_which_is_trap_t2():
    """AUC(0->t_last) must be strictly below AUC(0->inf), by the tail.

    This is the whole of T-2: comparing a truncated observation with an
    infinite prediction inflates the apparent error, and the inflation is
    exactly pct_extrapolated.
    """
    times = np.linspace(0.05, 4.0, 30)       # deliberately stops early
    nca = auc_to_infinity(times, _monoexponential(times))
    assert nca["auc_last"] < nca["auc_inf"]
    recovered = 100.0 * (nca["auc_inf"] - nca["auc_last"]) / nca["auc_inf"]
    assert nca["pct_extrapolated"] == pytest.approx(recovered, rel=1e-6)


def test_a_shorter_curve_extrapolates_more():
    """The quality flag must respond to how early sampling stopped."""
    # Both windows must clear the 2.0 h true half-life, or the window guard
    # refuses them and this tests nothing.
    short = np.linspace(0.05, 6.0, 20)
    long = np.linspace(0.05, 24.0, 60)
    a = auc_to_infinity(short, _monoexponential(short))
    b = auc_to_infinity(long, _monoexponential(long))
    assert a["pct_extrapolated"] > b["pct_extrapolated"]


def test_a_flat_tail_returns_none_rather_than_a_number():
    """An extrapolation off a non-declining tail is meaningless, not large.

    Values sitting at the limit of quantification look like a flat tail, and
    dividing by a near-zero lambda_z would otherwise produce an enormous AUC
    that looks like a measurement.

    A tail that drops and THEN plateaus is the dangerous one: polyfit returns a
    slope of about -1e-17 rather than exactly zero, which clears
    `terminal_half_life`'s `slope >= 0` guard and yielded a half-life near 1e16
    hours and an AUC of 1.1e18. A finite absurd number survives review in a way
    that a None does not, which is why `auc_to_infinity` rejects any half-life
    longer than the sampling window it was fitted in (D-071).
    """
    times = np.array([0.5, 1.0, 2.0, 4.0, 8.0, 12.0])
    assert auc_to_infinity(times, np.full(6, 42.0)) is None
    assert auc_to_infinity(times, np.array([99.0, 50.0, 50.0, 50.0, 50.0, 50.0])) is None


def test_the_omitted_head_is_a_lower_bound_and_grows_with_a_late_first_sample():
    """An IV bolus peaks before anyone draws blood; that area is simply absent.

    The field assumes concentration held flat at c_first back to zero, which a
    bolus curve cannot do, so the true omission is always larger than reported -
    it is a floor, not an estimate.
    """
    early = np.linspace(0.01, 12.0, 60)
    late = np.linspace(1.00, 12.0, 60)
    a = auc_to_infinity(early, _monoexponential(early))
    b = auc_to_infinity(late, _monoexponential(late))
    assert b["pct_omitted_at_least"] > a["pct_omitted_at_least"]

    # The floor really is below the truth: compare with the exact area.
    exact_head = (DOSE / TRUE_V * NG_PER_MG) * (
        1.0 - np.exp(-(TRUE_CL / TRUE_V) * 1.0)
    ) / (TRUE_CL / TRUE_V)
    floor = b["c_first"] * b["t_first"]
    assert floor < exact_head


def test_it_refuses_a_curve_with_no_tail_to_fit():
    assert auc_to_infinity([1.0], [10.0]) is None
    assert auc_to_infinity([], []) is None


def test_unsorted_input_gives_the_same_answer():
    times = np.linspace(0.05, 10.0, 40)
    conc = _monoexponential(times)
    order = np.argsort(-times)
    a = auc_to_infinity(times, conc)
    b = auc_to_infinity(times[order], conc[order])
    assert b["auc_inf"] == pytest.approx(a["auc_inf"], rel=1e-9)
    assert b["t_last"] == pytest.approx(a["t_last"])


def test_a_half_life_longer_than_the_sampling_window_is_refused():
    """You cannot measure a half-life you did not observe.

    This is the guard that turns the plateau pathology above into a None. The
    curve here declines genuinely but far too slowly to have been characterised
    inside its own window, so the tail area would be an extrapolation dressed
    as a measurement.
    """
    times = np.array([0.0, 0.5, 1.0, 1.5, 2.0])
    slow = 100.0 * np.exp(-np.log(2.0) / 500.0 * times)   # t-half 500 h, window 2 h
    assert auc_to_infinity(times, slow) is None


def test_the_real_curves_all_pass_the_window_guard():
    """The guard must not be so strict that it rejects our own curated data."""
    pd = pytest.importorskip("pandas")
    from pathlib import Path
    path = Path("data/profiles/profiles.csv")
    if not path.exists():
        pytest.skip("profiles.csv not present")
    frame = pd.read_csv(path)
    for name, group in frame.groupby("name"):
        group = group.sort_values("time_h")
        nca = auc_to_infinity(group["time_h"].values, group["conc_ng_ml"].values)
        assert nca is not None, f"{name} no longer yields an NCA result"
        window = float(group["time_h"].max() - group["time_h"].min())
        assert nca["half_life_h"] <= window

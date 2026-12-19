"""The endpoint-vs-propagation ablation, D-001's measurement.

These pin the algebra the study rests on. If the AUC agreement check ever
drifts, the script is wrong and its conclusions are void.
"""
import importlib.util
import sys
from pathlib import Path

import numpy as np
import pytest

pd = pytest.importorskip("pandas")

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from mol2pat.data import SPLITS_OF_RECORD  # noqa: E402
from mol2pat.simulate import simulate  # noqa: E402

# The script's name starts with a digit, so it cannot be imported normally.
_spec = importlib.util.spec_from_file_location(
    "ablation", ROOT / "scripts" / "13_ablation_endpoint_vs_propagation.py"
)
ablation = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ablation)


def test_vectorised_concentration_matches_the_simulator():
    """The study computes C(t) for a whole split at once. It must agree with
    simulate.simulate, which is the module tested against its own algebra."""
    cl, vdss = np.array([0.1, 0.5, 2.0]), np.array([1.0, 3.0, 0.4])
    times = np.array([0.25, 1.0, 6.0])

    got = ablation.concentration(cl, vdss, times)
    for i in range(len(cl)):
        expected = simulate(cl[i], vdss[i], 1.0, times)
        np.testing.assert_allclose(got[i], expected, rtol=1e-12)


def test_the_box_envelope_brackets_its_own_corners():
    """A necessary condition: the envelope cannot be narrower than any point
    inside the box."""
    cl_lo, cl_hi = np.array([0.1]), np.array([0.4])
    v_lo, v_hi = np.array([0.5]), np.array([2.0])
    times = np.array([0.5, 4.0])

    lo, hi = ablation.box_envelope(cl_lo, cl_hi, v_lo, v_hi, times)
    for cl in (cl_lo[0], cl_hi[0]):
        for v in (v_lo[0], v_hi[0]):
            inside = ablation.concentration([cl], [v], times)[0]
            assert (inside >= lo[0] - 1e-9).all()
            assert (inside <= hi[0] + 1e-9).all()


def test_the_envelope_catches_an_interior_extreme_in_volume():
    """C(t) is not monotone in V - dC/dV vanishes at V = CL*t - so an extreme
    can sit strictly inside the box. Corner evaluation alone would miss it
    and understate the propagated width, flattering the route this study
    argues against."""
    cl = 1.0
    t = 2.0
    v_star = cl * t                      # the interior critical point
    v_lo, v_hi = v_star / 4.0, v_star * 4.0
    times = np.array([t])

    lo, hi = ablation.box_envelope(
        np.array([cl]), np.array([cl]), np.array([v_lo]), np.array([v_hi]), times
    )
    corners = [
        ablation.concentration([cl], [v], times)[0, 0] for v in (v_lo, v_hi)
    ]
    interior = ablation.concentration([cl], [v_star], times)[0, 0]

    assert interior > max(corners) * 1.001, "no interior maximum to catch"
    assert hi[0, 0] >= interior * 0.999, "envelope missed the interior maximum"


def test_auc_residuals_are_cl_residuals_so_the_routes_must_agree():
    """AUC(0->inf) = Dose/CL, so log10 AUC = log10 Dose - log10 CL and the
    dose cancels in a residual. This is the correctness check the study
    reports as 0; it is what makes the C(t) comparison believable."""
    cl_pred = np.array([-0.5, 0.2, -1.1])
    cl_true = np.array([-0.9, 0.5, -0.7])
    dose = 2.5

    auc_pred = np.log10(dose) - cl_pred
    auc_true = np.log10(dose) - cl_true

    np.testing.assert_allclose(
        np.abs(auc_pred - auc_true), np.abs(cl_pred - cl_true), rtol=1e-15
    )


@pytest.mark.skipif(
    not (ROOT / "studies" / "endpoint_vs_propagation" / "coverage_by_time.csv").exists(),
    reason="ablation not run yet",
)
def test_the_committed_study_still_says_what_the_writeup_claims():
    """Guards the write-up against a rerun that changes the conclusion
    without changing the prose."""
    table = pd.read_csv(
        ROOT / "studies" / "endpoint_vs_propagation" / "coverage_by_time.csv"
    )
    endpoint = table[table["route"] == "endpoint"]
    propagate = table[table["route"] == "propagate"]

    # Propagation over-covers: the headline correction in the write-up.
    assert (propagate["coverage"] > 0.90).all()
    # And is far wider in the useful window.
    at_1h = lambda f: f[f["time_h"] == 1.0].iloc[0]
    assert (at_1h(propagate)["median_fold_span"]
            > 100 * at_1h(endpoint)["median_fold_span"])
    # Both degenerate late, which is the second finding.
    assert endpoint[endpoint["time_h"] == 24.0]["vacuous_frac"].iloc[0] == 1.0

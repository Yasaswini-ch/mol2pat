"""The simulator's correctness anchor: every claim has a closed form."""
import numpy as np
import pytest

from mol2pat import simulate
from mol2pat.types import NG_PER_ML_FROM_MG_PER_L

CL, VDSS, DOSE = 0.25, 1.4, 1.0


def test_bolus_c0_equals_dose_over_volume():
    c = simulate.simulate(CL, VDSS, DOSE, [0.0])
    assert c[0] == pytest.approx(DOSE / VDSS * NG_PER_ML_FROM_MG_PER_L)


def test_bolus_cmax_matches_closed_form():
    assert simulate.cmax_iv(VDSS, DOSE) == pytest.approx(
        simulate.simulate(CL, VDSS, DOSE, [0.0])[0]
    )


def test_bolus_auc_equals_dose_over_clearance():
    """Numerically integrating the curve must reproduce D / CL."""
    t = np.linspace(0, 400, 400_000)
    numeric = np.trapezoid(simulate.simulate(CL, VDSS, DOSE, t), t)
    assert numeric == pytest.approx(simulate.auc_iv(CL, DOSE), rel=1e-4)


def test_infusion_auc_also_equals_dose_over_clearance():
    """AUC is independent of infusion duration. A classic place to go wrong."""
    t = np.linspace(0, 400, 400_000)
    numeric = np.trapezoid(simulate.simulate(CL, VDSS, DOSE, t, infusion_min=60), t)
    assert numeric == pytest.approx(simulate.auc_iv(CL, DOSE), rel=1e-4)


def test_infusion_peaks_at_end_of_infusion():
    t = np.linspace(0, 6, 2001)
    c = simulate.simulate(CL, VDSS, DOSE, t, infusion_min=90)
    assert t[int(np.argmax(c))] == pytest.approx(1.5, abs=0.02)
    assert simulate.cmax_iv(VDSS, DOSE, cl=CL, infusion_min=90) == pytest.approx(
        c.max(), rel=1e-3
    )


def test_infusion_cmax_is_below_bolus_cmax():
    bolus = simulate.cmax_iv(VDSS, DOSE)
    infused = simulate.cmax_iv(VDSS, DOSE, cl=CL, infusion_min=60)
    assert infused < bolus


def test_half_life_is_consistent():
    k = simulate.elimination_rate(CL, VDSS)
    t_half = np.log(2) / k
    c = simulate.simulate(CL, VDSS, DOSE, [0.0, t_half])
    assert c[1] == pytest.approx(c[0] / 2)


def test_population_median_is_near_the_typical_curve():
    t = np.array([0.5, 2.0, 8.0])
    curves = simulate.simulate_population(CL, VDSS, DOSE, t, n=4000, seed=1)
    typical = simulate.simulate(CL, VDSS, DOSE, t)
    assert np.allclose(np.median(curves, axis=0), typical, rtol=0.12)


def test_rejects_bad_inputs():
    with pytest.raises(ValueError):
        simulate.simulate(CL, 0.0, DOSE, [1.0])
    with pytest.raises(ValueError):
        simulate.simulate(CL, VDSS, DOSE, [-1.0])
    with pytest.raises(ValueError):
        simulate.auc_iv(0.0, DOSE)

def test_population_band_widens_with_higher_cv():
    """Higher between-patient CV must produce a wider spread of curves."""
    t = np.array([0.5, 2.0, 8.0])
    narrow = simulate.simulate_population(
        CL, VDSS, DOSE, t, n=2000, cv_cl=0.10, cv_vdss=0.10, seed=42
    )
    wide = simulate.simulate_population(
        CL, VDSS, DOSE, t, n=2000, cv_cl=0.50, cv_vdss=0.50, seed=42
    )
    narrow_iqr = np.percentile(narrow, 90, axis=0) - np.percentile(narrow, 10, axis=0)
    wide_iqr = np.percentile(wide, 90, axis=0) - np.percentile(wide, 10, axis=0)
    assert np.all(wide_iqr > narrow_iqr)       

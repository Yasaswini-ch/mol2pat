"""One-compartment intravenous pharmacokinetic simulator.

OWNER: P4 (Track D).

Everything here has a closed form, which is what makes it testable without
any model. Keep it that way: this module is the correctness anchor for the
whole pipeline.

For a one-compartment IV bolus of dose D into volume V with clearance CL:

    k    = CL / V                      elimination rate constant, 1/h
    C(t) = (D / V) * exp(-k * t)       concentration
    AUC  = D / CL                      exactly, to infinity
    Cmax = D / V                       exactly, at t = 0

For a zero-order infusion of the same dose over T hours at rate R0 = D / T:

    C(t) = (R0 / CL) * (1 - exp(-k t))                 for t <= T
    C(t) = C(T) * exp(-k (t - T))                      for t >  T
    AUC  = D / CL                                      still exactly
    Cmax = C(T)                                        at end of infusion
"""
from __future__ import annotations

import numpy as np

from .types import NG_PER_ML_FROM_MG_PER_L


def elimination_rate(cl: float, vdss: float) -> float:
    """k = CL / V, in 1/h."""
    if vdss <= 0:
        raise ValueError("vdss must be positive")
    return cl / vdss


def simulate(
    cl: float,
    vdss: float,
    dose_mg_per_kg: float,
    times_h,
    infusion_min: float = 0.0,
):
    """Concentration-time profile in ng/mL.

    Args:
        cl: clearance, L/h/kg
        vdss: volume of distribution at steady state, L/kg
        dose_mg_per_kg: dose, mg/kg
        times_h: times at which to evaluate, hours
        infusion_min: infusion duration in minutes; 0 means a bolus

    Returns:
        np.ndarray of concentrations in ng/mL, same shape as times_h.
    """
    t = np.asarray(times_h, dtype=float)
    if np.any(t < 0):
        raise ValueError("times must be non-negative")
    k = elimination_rate(cl, vdss)

    if infusion_min <= 0:
        conc_mg_per_l = (dose_mg_per_kg / vdss) * np.exp(-k * t)
    else:
        t_inf = infusion_min / 60.0
        rate = dose_mg_per_kg / t_inf            # mg/kg/h
        plateau = rate / cl                      # mg/L
        during = plateau * (1.0 - np.exp(-k * np.minimum(t, t_inf)))
        c_end = plateau * (1.0 - np.exp(-k * t_inf))
        after = c_end * np.exp(-k * np.maximum(t - t_inf, 0.0))
        conc_mg_per_l = np.where(t <= t_inf, during, after)

    return conc_mg_per_l * NG_PER_ML_FROM_MG_PER_L


def auc_iv(cl: float, dose_mg_per_kg: float) -> float:
    """AUC from zero to infinity, ng*h/mL. Exact: D / CL.

    Independent of volume and of infusion duration.
    """
    if cl <= 0:
        raise ValueError("cl must be positive")
    return (dose_mg_per_kg / cl) * NG_PER_ML_FROM_MG_PER_L


def cmax_iv(
    vdss: float,
    dose_mg_per_kg: float,
    cl: float | None = None,
    infusion_min: float = 0.0,
) -> float:
    """Peak concentration, ng/mL.

    Bolus: exactly D / V, at t = 0.
    Infusion: the concentration at the end of infusion, which needs CL too.
    """
    if infusion_min <= 0:
        return (dose_mg_per_kg / vdss) * NG_PER_ML_FROM_MG_PER_L
    if cl is None:
        raise ValueError("cl is required for an infusion Cmax")
    return float(simulate(cl, vdss, dose_mg_per_kg, [infusion_min / 60.0], infusion_min)[0])


#: Between-subject CV, as printed in each compound's source paper and converted
#: where the paper gives an SD instead. Keys are the two rows of
#: data/profiles/endpoints.csv that report dispersion at all; "cl" comes from the
#: AUC dispersion and "vdss" from the Cmax dispersion, which the docstring of
#: sample_population shows are the parameter CVs exactly. Do not hand-edit:
#: tests/test_population_cv.py recomputes these from endpoints.csv and fails on
#: drift.
OBSERVED_CV = {
    "diclofenac": {"cl": 0.188, "vdss": 0.187, "n_subjects": 8},
    "doxorubicin": {"cl": 0.24, "vdss": 0.47, "n_subjects": 23},
}

#: The default used for the reported population band. Kept at 0.30 because it is
#: conservative against every CL observation above and mid-range on VDss; it is
#: an assumption bounded by OBSERVED_CV, not a measurement.
ASSUMED_CV = 0.30


def sample_population(
    cl: float,
    vdss: float,
    n: int,
    cv_cl: float = 0.30,
    cv_vdss: float = 0.30,
    seed: int | None = None,
):
    """Draw between-patient CL and VDss from lognormal distributions.

    cv_cl and cv_vdss are coefficients of variation.

    **The 30% default is an assumption, but it is no longer unbounded.** Our own
    curated endpoints carry the between-subject dispersion printed in their
    source papers, and under this function's lognormal model that dispersion is
    the parameter CV exactly, not approximately:

        AUC = Dose/CL and Cmax = Dose/VDss. If X is lognormal(mu, sigma) then
        1/X is lognormal(-mu, sigma), and CV = sqrt(exp(sigma**2) - 1) depends
        only on sigma. So CV(AUC) = CV(CL) and CV(Cmax) = CV(VDss).

    Measured on the two compounds whose papers print dispersion (OBSERVED_CV):
    CL 18.8-24%, VDss 18.7-47%. So 30% is **conservative on CL** - wider than
    either observation - and sits mid-range on VDss. Conservative is the safe
    direction for a variability band, and n = 2 is too thin to narrow on.
    See documents/DECISIONS.md D-070.

    This stays a population quantity and is never merged with the conformal
    interval (I-7, trap T-5).

    Returns:
        (cl_samples, vdss_samples), each of length n.
    """
    rng = np.random.default_rng(seed)
    sigma_cl = np.sqrt(np.log1p(cv_cl**2))
    sigma_v = np.sqrt(np.log1p(cv_vdss**2))
    return (
        cl * rng.lognormal(-0.5 * sigma_cl**2, sigma_cl, n),
        vdss * rng.lognormal(-0.5 * sigma_v**2, sigma_v, n),
    )


def simulate_population(
    cl: float,
    vdss: float,
    dose_mg_per_kg: float,
    times_h,
    n: int = 1000,
    infusion_min: float = 0.0,
    cv_cl: float = 0.30,
    cv_vdss: float = 0.30,
    seed: int | None = None,
):
    """Monte-Carlo curves across a virtual patient population.

    Returns an array of shape (n, len(times_h)) in ng/mL.

    NOTE: the spread of these curves is population variability, NOT a
    calibrated prediction interval. Do not label it as one. See conformal.py.
    """
    cls, vds = sample_population(cl, vdss, n, cv_cl, cv_vdss, seed)
    t = np.asarray(times_h, dtype=float)
    return np.vstack([simulate(c, v, dose_mg_per_kg, t, infusion_min) for c, v in zip(cls, vds)])

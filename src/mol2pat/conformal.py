"""Split conformal prediction, applied at the exposure endpoint.

OWNER: P4 (Track D).

THE CENTRAL DESIGN DECISION OF THIS PROJECT
-------------------------------------------
It is tempting to calibrate an interval on CL, another on V, sample inside
both, and call the resulting spread of curves a confidence band. For most of
what we report that gives no coverage guarantee - but state it precisely,
because the loose version is wrong and a reviewer will test it.

WHERE PARAMETER PROPAGATION IS VALID
    AUC(0 -> inf) = Dose / CL      depends on CL alone
    Cmax(bolus)   = Dose / V       depends on V alone
Each is a monotone map of one parameter, so a conformal interval on that
parameter transfers across EXACTLY. Both routes must agree here. test_simulate
and the one-compartment identities are what check that.

WHERE IT FAILS
    C(t) at any finite t           depends on CL and V
    AUC(0 -> t_last), i.e. what you actually observe from a real curve
    Cmax for an infusion
    anything two-compartment
Two marginally valid intervals do not compose into a valid interval for a
function of both: the errors are correlated and the transform is nonlinear.
These are the quantities the project is actually about.

SO: calibrate the quantity you report. Collect residuals of predicted versus
observed log10 AUC (or log10 Cmax, or log10 C(t)) on a calibration split the
model never saw, take the conformal quantile, and the interval is
distribution-free valid by construction.

TWO TIERS OF CALIBRATION DATA, NOT INTERCHANGEABLE
  Parameter residuals  ~1000 compounds from Lombardo/TDC. Plenty.
  Curve residuals      only the few dozen drugs with measured profiles.
The second is what limits the concentration band, which is why enlarging the
profile set is a project gate rather than a nicety.

POPULATION VARIABILITY IS NOT THE SAME THING
Lombardo reports population-MEAN parameters, so these residuals describe error
about the typical patient, not spread across patients. simulate_population
gives the second. Report them separately; merging them misstates what is
guaranteed.

ASSUMPTION: exchangeability between calibration and test. Scaffold splits
deliberately break it, which is why out-of-distribution coverage is worse.
That is a finding to report, not a bug to hide.

NOTE ON CHEMPROP: chemprop v2 ships RegressionConformalCalibrator
("conformal-regression"). Without a quantile model it returns the SAME
half-width for every molecule, so it cannot widen for unfamiliar chemistry.
normalised_conformal_quantile below is what fixes that, and the comparison
between the two is a result worth reporting.

The guarantee is MARGINAL, not conditional: 1 - alpha coverage across the
population, never for one named compound.
"""
from __future__ import annotations

import numpy as np

from .types import Interval


def conformal_quantile(cal_residuals, alpha: float) -> float:
    """The split-conformal quantile of absolute calibration residuals.

    Uses the finite-sample corrected level ceil((n + 1)(1 - alpha)) / n, which
    is what makes coverage at least 1 - alpha rather than approximately it.

    Args:
        cal_residuals: absolute residuals |predicted - observed| on the
            calibration split, on the scale you will report in (log10).
        alpha: target miscoverage, e.g. 0.1 for a 90% interval.

    Returns:
        The half-width q such that [pred - q, pred + q] covers with
        probability at least 1 - alpha.
    """
    r = np.abs(np.asarray(cal_residuals, dtype=float))
    r = r[np.isfinite(r)]
    n = r.size
    if n == 0:
        raise ValueError("no calibration residuals")
    if not 0 < alpha < 1:
        raise ValueError("alpha must be in (0, 1)")

    level = np.ceil((n + 1) * (1.0 - alpha)) / n
    if level > 1.0:
        # Too few calibration points to guarantee this alpha.
        return float(np.inf)
    return float(np.quantile(r, level, method="higher"))


def conformal_interval(point: float, q: float, alpha: float) -> Interval:
    """A symmetric interval of half-width q around a point prediction."""
    return Interval(lo=point - q, hi=point + q, alpha=alpha)


def normalised_conformal_quantile(cal_residuals, cal_sigma, alpha: float) -> float:
    """Conformal quantile of residuals scaled by a difficulty estimate.

    cal_sigma is usually the ensemble standard deviation. Scaling by it makes
    intervals widen for compounds the ensemble disagrees on, which improves
    CONDITIONAL coverage without touching the marginal guarantee.

    Multiply the returned value by a test compound's own sigma to get its
    half-width.
    """
    r = np.abs(np.asarray(cal_residuals, dtype=float))
    s = np.asarray(cal_sigma, dtype=float)
    if r.shape != s.shape:
        raise ValueError("residuals and sigma must have the same shape")
    floor = np.maximum(s, 1e-6)
    return conformal_quantile(r / floor, alpha)


def normalised_halfwidth(q: float, sigma, floor: float = 1e-6) -> np.ndarray:
    """Per-compound half-width from a normalised quantile (D-048).

    `q` is the value returned by `normalised_conformal_quantile`; `sigma` is
    each compound's own difficulty estimate, on the same scale as the
    `cal_sigma` used to get `q`. The floor MUST match the one inside
    `normalised_conformal_quantile`, or the marginal guarantee no longer
    transfers to the widths reported here.

    Unlike `conformal_quantile`, this returns one width PER COMPOUND, which is
    what lets a downstream threshold discriminate: with a single shared width
    any threshold accepts everything or declines everything.
    """
    return float(q) * np.maximum(np.asarray(sigma, dtype=float), floor)


def empirical_coverage(lo, hi, observed) -> float:
    """Fraction of observations falling inside their interval."""
    lo = np.asarray(lo, dtype=float)
    hi = np.asarray(hi, dtype=float)
    obs = np.asarray(observed, dtype=float)
    return float(np.mean((obs >= lo) & (obs <= hi)))


def coverage_curve(cal_residuals, test_residuals, alphas=(0.05, 0.1, 0.2, 0.3)):
    """Empirical coverage at several nominal levels.

    This is the headline evaluation of the whole project. Report it as a
    calibration plot of nominal against empirical coverage; a calibrated
    method sits on the diagonal.

    Returns:
        list of (alpha, nominal, empirical) tuples.
    """
    test_residuals = np.abs(np.asarray(test_residuals, dtype=float))
    out = []
    for a in alphas:
        q = conformal_quantile(cal_residuals, a)
        out.append((a, 1.0 - a, float(np.mean(test_residuals <= q))))
    return out

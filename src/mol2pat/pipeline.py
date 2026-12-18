"""End-to-end: SMILES to a calibrated concentration-time band.

OWNER: shared, assembled in week 4. This is the integration point and the
script the handover test runs.
"""
from __future__ import annotations

import numpy as np

from . import conformal, simulate
from .types import REFERENCE_DOSE_MG_PER_KG


def predict_curve_with_band(
    smiles: str,
    predict_fn,
    cal_residuals_auc,
    alpha: float = 0.1,
    times_h=None,
    dose_mg_per_kg: float = REFERENCE_DOSE_MG_PER_KG,
    infusion_min: float = 0.0,
    n_population: int = 1000,
    seed: int | None = 0,
):
    """Return the median curve, a population band, and a calibrated AUC interval.

    Two distinct kinds of uncertainty come out of this, and the report must
    never conflate them:

      band_lo / band_hi   population variability. The spread of curves across
                          virtual patients. NOT a calibrated interval.
      auc_interval        split-conformal on log10 AUC. This one carries a
                          distribution-free marginal coverage guarantee.
    """
    if times_h is None:
        times_h = np.logspace(-2, np.log10(24.0), 60)
    times_h = np.asarray(times_h, dtype=float)

    params = predict_fn([smiles])
    cl = 10.0 ** params["cl"].point
    vdss = 10.0 ** params["vdss"].point

    curves = simulate.simulate_population(
        cl, vdss, dose_mg_per_kg, times_h,
        n=n_population, infusion_min=infusion_min, seed=seed,
    )

    q = conformal.conformal_quantile(cal_residuals_auc, alpha)
    log_auc = np.log10(simulate.auc_iv(cl, dose_mg_per_kg))

    return {
        "times_h": times_h,
        "median": np.median(curves, axis=0),
        "band_lo": np.percentile(curves, 5, axis=0),
        "band_hi": np.percentile(curves, 95, axis=0),
        "auc_point": 10.0**log_auc,
        "auc_interval": conformal.conformal_interval(log_auc, q, alpha),
        "cl": cl,
        "vdss": vdss,
        "ensemble_spread_cl": params["cl"].spread,
    }

"""End-to-end: SMILES to a calibrated concentration-time band.

OWNER: shared, assembled in week 4. This is the integration point and the
script the handover test runs.
"""
from __future__ import annotations

import numpy as np

from . import conformal, simulate
from .data import SPLITS_OF_RECORD
from .types import REFERENCE_DOSE_MG_PER_KG


def auc_calibration_residuals(model_path=None, calib_csv=None):
    """Absolute residuals on log10 AUC, measured on the calibration split.

    WHY CL RESIDUALS ARE AUC RESIDUALS HERE. `AUC(0->inf) = Dose/CL`, so
    `log10 AUC = log10 Dose - log10 CL`. The dose is identical in prediction
    and observation, so it cancels in a residual and

        |log10 AUC_pred - log10 AUC_obs| == |log10 CL_pred - log10 CL_obs|

    exactly, not approximately. This is the case I-1 calls valid
    propagation: AUC is monotone in CL alone. So calibrating on these
    residuals IS calibrating on the reported endpoint, which is what I-1
    demands. It would NOT be for `C(t)` at finite t, for `AUC(0->t_last)`,
    or for an infusion Cmax - those depend on CL and V together, and for
    them the residual has to be computed on the endpoint itself.

    ON READING calib.csv. I-4 forbids FITTING on the calibration split.
    Measuring an already-fitted model's residuals on it is the split's
    entire purpose, and is what gives the interval its guarantee.
    """
    import pandas as pd

    from .predict import predict_batch

    path = calib_csv or (SPLITS_OF_RECORD / "calib.csv")
    frame = pd.read_csv(path)
    predicted = predict_batch(frame["smiles"], model_path)["cl"]["point"]
    observed = frame["cl_log10"].to_numpy(dtype=float)

    residuals = np.abs(predicted - observed)
    usable = np.isfinite(residuals)
    if not usable.any():
        raise ValueError(f"no usable calibration residuals from {path}")
    return residuals[usable]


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

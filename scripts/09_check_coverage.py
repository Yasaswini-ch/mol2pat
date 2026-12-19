"""Split-conformal coverage of the Stage 1 baseline. Track D's headline check.

    python scripts/09_check_coverage.py                          # frozen splits
    python scripts/09_check_coverage.py data/splits_scaffold_balanced

WHAT IS AND IS NOT MEASURED HERE
--------------------------------
Calibrated on log10 CL and log10 VDss, which under I-1 is one of the two
places parameter propagation is exactly valid:

    AUC(0 -> inf) = Dose / CL     monotone in CL alone
    Cmax(bolus)   = Dose / V      monotone in V alone

A conformal interval on log10 CL therefore transfers to log10 AUC exactly,
with the sign flipped. So the CL rows below ARE the AUC coverage.

This is NOT the project's final headline number. That one is coverage of
C(t) and AUC(0 -> t_last) against measured human curves, which depend on CL
AND V together and so have to be calibrated directly on curve residuals
(the "where it fails" list in conformal.py). Those need Track B's profiles,
which are not curated yet. Treat this as the parameter-tier check: it tells
you whether the calibration layer works at all, and what the split is
costing it.

Also: Lombardo reports population MEANS, so these residuals describe error
about the typical patient, not spread across patients (T-5). The intervals
here are not population bands and must never be labelled as such.

The model is fitted on train and the residuals come from calib, which the
model never saw (I-4). calib is read for OBSERVED VALUES only, never fitted.
"""
import sys
from pathlib import Path

import numpy as np
import pandas as pd

from mol2pat.conformal import (
    conformal_quantile,
    coverage_curve,
    empirical_coverage,
    normalised_conformal_quantile,
)
from mol2pat.data import SPLITS, SPLITS_OF_RECORD
from mol2pat.predict import TARGET_COLUMNS, TARGETS, predict_batch

ALPHAS = (0.05, 0.1, 0.2, 0.3)
ENDPOINT = {"cl": "AUC(0->inf)", "vdss": "Cmax(bolus)"}


def residuals(split_path: Path, model_path: Path):
    """Absolute log10 residuals and ensemble spread, per target."""
    frame = pd.read_csv(split_path)
    batch = predict_batch(frame["smiles"], str(model_path))
    out = {}
    for target in TARGETS:
        observed = frame[TARGET_COLUMNS[target]].to_numpy(float)
        point = batch[target]["point"]
        spread = batch[target]["spread"]
        ok = np.isfinite(point)
        out[target] = {
            "residual": np.abs(point[ok] - observed[ok]),
            "spread": spread[ok],
        }
    return out


def main() -> None:
    splits = Path(sys.argv[1]) if len(sys.argv) > 1 else SPLITS_OF_RECORD
    suffix = "" if splits == SPLITS else f"_{splits.name}"
    model = Path("models") / f"baseline_rf{suffix}.joblib"
    if not model.exists():
        raise SystemExit(
            f"{model} not found - fit it first:\n"
            f"  python scripts/07_fit_baseline.py {splits}"
        )

    print(f"splits: {splits}")
    print(f"model:  {model}   (fitted on train only)")
    print("calib is read for observed values, never fitted on (I-4)\n")

    cal = residuals(splits / "calib.csv", model)
    test = residuals(splits / "test.csv", model)

    for target in TARGETS:
        print(f"{target.upper()}  ->  {ENDPOINT[target]}   "
              f"(n_calib {cal[target]['residual'].size}, "
              f"n_test {test[target]['residual'].size})")
        header = (
            f"  {'nominal':>8s} {'empirical':>10s} {'gap':>7s} "
            f"{'half-width':>11s} {'fold +/-':>9s} {'span':>8s}"
        )
        print(header)
        print("  " + "-" * (len(header) - 2))

        curve = coverage_curve(
            cal[target]["residual"], test[target]["residual"], ALPHAS
        )
        for alpha, nominal, empirical in curve:
            q = conformal_quantile(cal[target]["residual"], alpha)
            # Symmetric in log10: the interval runs from point / 10**q to
            # point * 10**q, so it spans 10**(2q) end to end. Both are
            # quoted because "N-fold interval" is used for both in the
            # literature and the two differ by a square.
            print(
                f"  {nominal:8.0%} {empirical:10.1%} {empirical - nominal:+7.1%} "
                f"{q:11.3f} {10.0 ** q:8.1f}x {10.0 ** (2 * q):7.0f}x"
            )

        # T-6: the normalised variant, which can widen for unfamiliar
        # chemistry instead of using one half-width for every molecule.
        q_norm = normalised_conformal_quantile(
            cal[target]["residual"], cal[target]["spread"], 0.1
        )
        half_widths = q_norm * test[target]["spread"]
        # Residuals are already absolute, so the interval is [-hw, +hw].
        covered = empirical_coverage(
            -half_widths, half_widths, test[target]["residual"]
        )
        fixed_q = conformal_quantile(cal[target]["residual"], 0.1)
        print(
            f"  at 90%, normalised by ensemble spread: coverage {covered:.1%}, "
            f"mean half-width {half_widths.mean():.3f} "
            f"(range {half_widths.min():.3f}-{half_widths.max():.3f}) "
            f"against a fixed {fixed_q:.3f}"
        )
        print()

    print(
        "Coverage below nominal is the expected scaffold-split result (T-8), "
        "not a defect.\nThe guarantee is marginal across the population, "
        "never for one named compound (T-7)."
    )


if __name__ == "__main__":
    main()

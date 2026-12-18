"""Evaluation metrics, comparable with the published literature.

OWNER: P3 (Track B).

Every metric here is defined so that our numbers are directly comparable to
Jia 2025, Li 2024, Geci 2024 and Jost 2026. Do not redefine them.
"""
from __future__ import annotations

import numpy as np


def fold_error(predicted, observed):
    """Ratio predicted / observed, elementwise."""
    p = np.asarray(predicted, dtype=float)
    o = np.asarray(observed, dtype=float)
    return p / o


def gmfe(predicted, observed) -> float:
    """Geometric mean fold error: exp(mean(|ln(pred / obs)|)).

    A GMFE of 2.0 means the typical prediction is out by a factor of two.
    """
    ratio = fold_error(predicted, observed)
    ratio = ratio[np.isfinite(ratio) & (ratio > 0)]
    return float(np.exp(np.mean(np.abs(np.log(ratio)))))


def within_fold(predicted, observed, k: float = 2.0) -> float:
    """Fraction of predictions within a k-fold error of observation."""
    ratio = fold_error(predicted, observed)
    ratio = ratio[np.isfinite(ratio) & (ratio > 0)]
    return float(np.mean((ratio >= 1.0 / k) & (ratio <= k)))


def afe(predicted, observed) -> float:
    """Average fold error, a bias measure. Above 1 means over-prediction."""
    ratio = fold_error(predicted, observed)
    ratio = ratio[np.isfinite(ratio) & (ratio > 0)]
    return float(np.exp(np.mean(np.log(ratio))))


def trapezoid_auc(times_h, conc) -> float:
    """Observed AUC by the linear trapezoidal rule, over the sampled range.

    This is AUC(0 to t_last), not AUC to infinity. When comparing against a
    simulated AUC, truncate the simulation the same way or extrapolate the
    observation - never compare a truncated observation to an infinite
    prediction.
    """
    t = np.asarray(times_h, dtype=float)
    c = np.asarray(conc, dtype=float)
    order = np.argsort(t)
    return float(np.trapezoid(c[order], t[order]))


def summarise(predicted, observed, label: str = "") -> dict:
    """The standard results row for a results table."""
    return {
        "label": label,
        "n": int(np.size(observed)),
        "gmfe": gmfe(predicted, observed),
        "afe": afe(predicted, observed),
        "within_2fold": within_fold(predicted, observed, 2.0),
        "within_3fold": within_fold(predicted, observed, 3.0),
        "within_5fold": within_fold(predicted, observed, 5.0),
    }


# Published comparators, for the results table. Source: the project proposal.
LITERATURE = {
    "Jia 2025 hierarchical ML": {"auc_within_2fold": 0.60, "auc_within_5fold": 0.92},
    "Jia 2025 hybrid PBPK": {"auc_within_2fold": 0.43, "auc_within_5fold": 0.80},
    "Li 2024 ML-PBPK": {"auc_within_2fold": 0.65, "auc_within_3fold": 0.825},
    "Geci 2024 best free (PO)": {"auc_within_2fold": 0.39, "auc_within_5fold": 0.66},
    "Jost 2026 CMT-PINN (rat)": {"conc_within_2fold": 0.659, "conc_within_3fold": 0.835},
}

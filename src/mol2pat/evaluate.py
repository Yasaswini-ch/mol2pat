"""Evaluation metrics, comparable with the published literature.

OWNER: P4 (Track B). This line said P3 until 30 Dec; D-016 settled
evaluate.py as P4's and section 5 of CLAUDE.md says P4, but the header was
never updated. Corrected in D-065, which also records that simulate.py and
conformal.py still carry owners section 5 contradicts - not P4's modules,
and part of the open leads' item about section 6's track letters.

Every metric here is defined so that our numbers are directly comparable to
Jia 2025, Li 2024, Geci 2024 and Jost 2026. Do not redefine them.
"""
from __future__ import annotations

import numpy as np

# Track B's coverage metric delegates to Track E's implementation rather
# than restating it; see coverage(). conformal.py imports only types, so
# this direction cannot cycle.
from .conformal import empirical_coverage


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


def coverage(lo, hi, observed) -> float:
    """Fraction of observed values that fall inside their predicted interval.

    This is the metric section 6 names as Track B's and section 1 calls the
    thing that matters "crucially". It answers the one question a fold error
    cannot: an interval that does not contain the truth at its stated rate is
    not an interval, however narrow it looks.

    **The arithmetic is not reimplemented here.** It delegates to
    `conformal.empirical_coverage`, which `scripts/09_check_coverage.py`
    already reports from, so the project has one implementation of its
    headline number rather than two that can drift apart. What this adds is
    the contract name in the module section 6 says provides it, and one
    guard the bare comparison does not have: a non-finite observation is
    neither >= lo nor <= hi, so it counts as NOT covered and silently
    deflates the figure. A missing observation is missing data, not a miss.
    Here it raises instead.

    Per I-7, this is coverage of a CONFORMAL interval against a measured
    value. Do not hand it the percentiles of a virtual population and call
    the answer coverage: the two are reported separately and answer different
    questions (trap T-5). A scalar `lo`/`hi` is accepted, because a
    constant-width conformal interval is one number either side.

    Args:
        lo: lower bound per observation, or one scalar for all.
        hi: upper bound, same shape rule.
        observed: the measured values.

    Returns:
        The covered fraction, between 0.0 and 1.0.

    Raises:
        ValueError: if there are no observations, or any input is non-finite.
    """
    lo_a = np.asarray(lo, dtype=float)
    hi_a = np.asarray(hi, dtype=float)
    obs = np.asarray(observed, dtype=float)
    if obs.size == 0:
        raise ValueError("coverage() needs at least one observation")
    for name, arr in (("lo", lo_a), ("hi", hi_a), ("observed", obs)):
        if not np.all(np.isfinite(arr)):
            raise ValueError(
                f"coverage() got a non-finite value in {name}. Drop the "
                "missing rows deliberately and say how many you dropped; "
                "a NaN counts as uncovered and would understate coverage."
            )
    if np.any(hi_a < lo_a):
        raise ValueError("coverage() got an interval with hi below lo")
    return empirical_coverage(lo_a, hi_a, obs)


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

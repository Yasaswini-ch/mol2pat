"""Per-compound widths let the agent discriminate (D-048)."""
import numpy as np
import pytest

from mol2pat.agent import calibrate_max_width, selective_summary
from mol2pat.conformal import (
    normalised_conformal_quantile,
    normalised_halfwidth,
)


def test_normalised_halfwidth_matches_quantile_floor():
    # Zero sigma must not give a zero-width interval, and the floor has to be
    # the same one the quantile used or the guarantee does not transfer.
    sigma = np.array([0.0, 0.1, 0.4])
    hw = normalised_halfwidth(2.0, sigma)
    assert hw[0] == pytest.approx(2.0e-6)
    assert hw[2] == pytest.approx(0.8)


def test_normalised_widths_keep_marginal_coverage():
    rng = np.random.default_rng(0)
    sigma = rng.uniform(0.1, 0.6, 4000)
    err = np.abs(rng.normal(0, 1, 4000)) * sigma
    cal, test = slice(0, 2000), slice(2000, 4000)
    q = normalised_conformal_quantile(err[cal], sigma[cal], 0.1)
    hw = normalised_halfwidth(q, sigma[test])
    assert np.mean(err[test] <= hw) >= 0.88


def test_constant_widths_cannot_discriminate():
    # The D-048 failure: one shared width means any threshold accepts all or
    # none, so the accepted fraction is only ever 0 or 1.
    w = np.full(100, 1.88)
    err = np.linspace(0.1, 1.0, 100)
    for thr in (0.7, 1.88, 5.0):
        assert selective_summary(err, w, thr)["accept_fraction"] in (0.0, 1.0)


def test_varying_widths_split_the_set():
    w = np.linspace(0.5, 2.5, 100)
    thr = calibrate_max_width(w, 0.5)
    s = selective_summary(np.linspace(0.1, 1.0, 100), w, thr)
    assert 0.4 < s["accept_fraction"] < 0.6
    assert s["mean_error_accepted"] < s["mean_error_declined"]


def test_calibrate_max_width_uses_budget_and_validates():
    w = np.arange(1.0, 101.0)
    assert calibrate_max_width(w, 1.0) == 100.0
    assert calibrate_max_width(w, 0.25) == pytest.approx(26.0, abs=1.0)
    for bad in (0.0, -0.1, 1.5):
        with pytest.raises(ValueError):
            calibrate_max_width(w, bad)
    with pytest.raises(ValueError):
        calibrate_max_width([np.nan], 0.5)


def test_selective_summary_empty_group_is_nan_not_error():
    s = selective_summary(np.array([0.2, 0.3]), np.array([1.0, 1.0]), 5.0)
    assert s["n_accepted"] == 2
    assert np.isnan(s["mean_error_declined"])
    with pytest.raises(ValueError):
        selective_summary(np.array([0.2]), np.array([1.0, 1.0]), 1.0)

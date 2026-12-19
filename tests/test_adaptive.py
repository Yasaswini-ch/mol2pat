"""The adaptivity study behind trap T-6.

A normalised interval must keep the same marginal guarantee as a fixed one
while moving width onto the model's own difficulty estimate. These pin both
halves of that, since losing either would make the study's claim false.
"""
import numpy as np
import pytest

from mol2pat.conformal import conformal_quantile, normalised_conformal_quantile


def test_normalising_keeps_the_marginal_guarantee():
    """Both methods must cover at the nominal rate. If normalising bought
    its adaptivity by quietly dropping coverage, it would be worthless."""
    rng = np.random.default_rng(0)
    n = 4000
    sigma = rng.uniform(0.05, 1.0, n)
    residuals = np.abs(rng.standard_normal(n) * sigma)

    cal, test = slice(0, n // 2), slice(n // 2, None)
    q_fixed = conformal_quantile(residuals[cal], 0.1)
    q_norm = normalised_conformal_quantile(residuals[cal], sigma[cal], 0.1)

    fixed = (residuals[test] <= q_fixed).mean()
    normalised = (residuals[test] <= q_norm * sigma[test]).mean()

    assert 0.86 < fixed < 0.94
    assert 0.86 < normalised < 0.94


def test_normalising_moves_width_onto_the_difficulty_estimate():
    """The point of T-6: a fixed width cannot widen for hard compounds and a
    normalised one must."""
    rng = np.random.default_rng(1)
    n = 4000
    sigma = rng.uniform(0.05, 1.0, n)
    residuals = np.abs(rng.standard_normal(n) * sigma)

    q_norm = normalised_conformal_quantile(residuals, sigma, 0.1)
    widths = q_norm * sigma

    easy, hard = sigma < np.quantile(sigma, 0.25), sigma > np.quantile(sigma, 0.75)
    assert widths[hard].mean() > 3 * widths[easy].mean()
    # And the fixed width, by construction, does not move at all.
    assert np.ptp(np.full_like(widths, conformal_quantile(residuals, 0.1))) == 0


def test_an_uninformative_spread_cannot_help():
    """Guard against over-claiming. If the spread carries no information
    about the error, normalising must not separate easy from hard - any
    apparent gain would be an artefact."""
    rng = np.random.default_rng(2)
    n = 4000
    sigma = rng.uniform(0.05, 1.0, n)          # unrelated to the error
    residuals = np.abs(rng.standard_normal(n) * 0.3)

    q_norm = normalised_conformal_quantile(residuals, sigma, 0.1)
    covered = residuals <= q_norm * sigma

    easy, hard = sigma < np.quantile(sigma, 0.25), sigma > np.quantile(sigma, 0.75)
    # Coverage becomes badly UNEVEN when the estimate is noise: narrow
    # intervals on compounds that were never easier.
    assert covered[easy].mean() < covered[hard].mean() - 0.2

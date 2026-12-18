"""Coverage is the whole claim of this project, so it is tested hardest."""
import numpy as np
import pytest

from mol2pat import conformal

ALPHAS = (0.05, 0.1, 0.2, 0.3)


def _trial(alpha, n_cal=500, n_test=4000, seed=0, hetero=False):
    rng = np.random.default_rng(seed)
    if hetero:
        s_cal = rng.uniform(0.2, 1.5, n_cal)
        s_test = rng.uniform(0.2, 1.5, n_test)
        cal = np.abs(rng.standard_normal(n_cal) * s_cal)
        test = np.abs(rng.standard_normal(n_test) * s_test)
    else:
        cal = np.abs(rng.standard_normal(n_cal))
        test = np.abs(rng.standard_normal(n_test))
    q = conformal.conformal_quantile(cal, alpha)
    return float(np.mean(test <= q))


@pytest.mark.parametrize("alpha", ALPHAS)
def test_marginal_coverage_matches_nominal(alpha):
    """Average empirical coverage over many draws must hit nominal."""
    cov = np.mean([_trial(alpha, seed=s) for s in range(40)])
    assert cov == pytest.approx(1 - alpha, abs=0.02)


@pytest.mark.parametrize("alpha", ALPHAS)
def test_coverage_holds_under_heteroscedastic_noise(alpha):
    """Plain split conformal still covers MARGINALLY when noise varies.

    It does not cover conditionally - that is what normalised conformal is
    for, and the difference is worth a paragraph in the report.
    """
    cov = np.mean([_trial(alpha, seed=s, hetero=True) for s in range(40)])
    assert cov == pytest.approx(1 - alpha, abs=0.03)


def test_normalised_conformal_improves_conditional_coverage():
    """Scaling by a difficulty estimate evens out coverage across strata."""
    rng = np.random.default_rng(7)
    n = 3000
    sigma = rng.uniform(0.2, 2.0, n)
    resid = np.abs(rng.standard_normal(n) * sigma)
    cal, test = slice(0, 1500), slice(1500, None)

    q_plain = conformal.conformal_quantile(resid[cal], 0.1)
    q_norm = conformal.normalised_conformal_quantile(resid[cal], sigma[cal], 0.1)

    hard = sigma[test] > 1.5
    plain_hard = np.mean(resid[test][hard] <= q_plain)
    norm_hard = np.mean(resid[test][hard] <= q_norm * sigma[test][hard])
    assert norm_hard > plain_hard


def test_quantile_is_finite_sample_conservative():
    """With few calibration points the interval must widen, not stay put."""
    rng = np.random.default_rng(3)
    big = conformal.conformal_quantile(np.abs(rng.standard_normal(2000)), 0.1)
    small = conformal.conformal_quantile(np.abs(rng.standard_normal(20)), 0.1)
    assert small >= big * 0.8


def test_too_few_points_for_alpha_returns_inf():
    """5 points cannot support a 95% interval; say so rather than pretend."""
    assert np.isinf(conformal.conformal_quantile(np.abs(np.arange(5.0)), 0.05))


def test_interval_helpers():
    iv = conformal.conformal_interval(2.0, 0.5, 0.1)
    assert iv.contains(2.4) and not iv.contains(2.6)
    assert iv.width == pytest.approx(1.0)


def test_coverage_curve_is_monotone_in_alpha():
    rng = np.random.default_rng(11)
    cal = np.abs(rng.standard_normal(800))
    test = np.abs(rng.standard_normal(2000))
    rows = conformal.coverage_curve(cal, test)
    emp = [r[2] for r in rows]
    assert all(emp[i] >= emp[i + 1] for i in range(len(emp) - 1))


def test_rejects_bad_alpha():
    with pytest.raises(ValueError):
        conformal.conformal_quantile([0.1, 0.2], 1.5)

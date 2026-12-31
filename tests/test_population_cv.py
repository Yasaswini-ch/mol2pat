"""The 30% population CV is an assumption; these tests keep it an *honest* one.

The claim in `sample_population`'s docstring is that 30% is conservative on
clearance and mid-range on VDss, measured against the dispersion our own curated
papers print. A claim like that rots the moment someone edits a number in one
place and not the other, so it is pinned here rather than trusted.

See documents/DECISIONS.md D-070.
"""

import csv
import re
from inspect import signature
from pathlib import Path

import pytest

from mol2pat.simulate import ASSUMED_CV, OBSERVED_CV, sample_population

np = pytest.importorskip("numpy")

ENDPOINTS = Path("data/profiles/endpoints.csv")


def _rows():
    if not ENDPOINTS.exists():
        pytest.skip("endpoints.csv not present")
    with ENDPOINTS.open(encoding="utf-8") as fh:
        return {r["name"].strip().lower(): r for r in csv.DictReader(fh)}


def test_observed_cv_is_what_the_endpoints_file_actually_says():
    """Recompute every OBSERVED_CV entry from the file it was read off.

    This is the test that matters. The docstring's justification rests on these
    two compounds, and nothing else in the repository would notice if one of
    them were edited.
    """
    rows = _rows()
    for name, claimed in OBSERVED_CV.items():
        assert name in rows, f"OBSERVED_CV names {name}, endpoints.csv does not"
        row = rows[name]
        assert int(row["n_subjects"]) == claimed["n_subjects"], (
            f"{name}: n_subjects is {row['n_subjects']} in the file, "
            f"{claimed['n_subjects']} in OBSERVED_CV"
        )
        disp = row["dispersion"]
        nums = [float(x) for x in re.findall(r"\d+(?:\.\d+)?", disp)]
        assert len(nums) >= 2, f"{name}: cannot read two figures out of {disp!r}"

        if "%" in disp:
            # The paper prints CV directly, as percentages.
            got_cl, got_vdss = nums[0] / 100.0, nums[1] / 100.0
        else:
            # The paper prints SD; CV = SD / mean, and the means are in this row.
            got_cl = nums[0] / float(row["auc_ng_h_ml"])
            got_vdss = nums[1] / float(row["cmax_ng_ml"])

        assert got_cl == pytest.approx(claimed["cl"], abs=0.002), (
            f"{name}: AUC dispersion in the file gives CV(CL) {got_cl:.4f}, "
            f"OBSERVED_CV claims {claimed['cl']}"
        )
        assert got_vdss == pytest.approx(claimed["vdss"], abs=0.002), (
            f"{name}: Cmax dispersion gives CV(VDss) {got_vdss:.4f}, "
            f"OBSERVED_CV claims {claimed['vdss']}"
        )


def test_the_assumed_cv_is_conservative_on_clearance():
    """30% must stay at least as wide as every clearance CV we have observed.

    If a future observation exceeds it, the default is no longer conservative
    and the docstring's justification is false - this fails rather than letting
    that pass quietly.
    """
    worst = max(c["cl"] for c in OBSERVED_CV.values())
    assert ASSUMED_CV >= worst, (
        f"observed CV(CL) reaches {worst}, which the {ASSUMED_CV} default no "
        "longer covers; the band is narrower than the evidence"
    )


def test_the_function_defaults_match_the_documented_assumption():
    """The signature's literals and ASSUMED_CV must not drift apart."""
    params = signature(sample_population).parameters
    assert params["cv_cl"].default == ASSUMED_CV
    assert params["cv_vdss"].default == ASSUMED_CV


def test_the_requested_cv_is_the_cv_delivered():
    for cv in (0.19, 0.24, 0.30, 0.47):
        cls, vds = sample_population(1.0, 1.0, 200_000, cv, cv, seed=11)
        for got in (cls.std() / cls.mean(), vds.std() / vds.mean()):
            assert got == pytest.approx(cv, rel=0.02)


def test_cv_survives_the_reciprocal_which_is_why_auc_measures_clearance():
    """The identity the whole justification rests on.

    AUC = Dose/CL, so the paper's CV on AUC is the CV on CL - but only because
    a lognormal's CV depends on sigma alone and 1/X keeps that sigma. If this
    ever fails, reading OBSERVED_CV off AUC and Cmax is invalid.
    """
    for cv in (0.19, 0.30, 0.47):
        cls, _ = sample_population(1.0, 1.0, 200_000, cv, cv, seed=5)
        direct = cls.std() / cls.mean()
        reciprocal = (1.0 / cls).std() / (1.0 / cls).mean()
        assert reciprocal == pytest.approx(direct, rel=0.02)


def test_population_spread_is_not_a_conformal_interval():
    """I-7 and trap T-5: the two bands answer different questions.

    Guards the docstring's closing line. A zero-CV population collapses to one
    curve, which a calibrated interval never does - so the two cannot be the
    same object and must not be merged into one band.
    """
    cls, vds = sample_population(2.0, 5.0, 64, 0.0, 0.0, seed=3)
    assert cls.std() == pytest.approx(0.0, abs=1e-12)
    assert vds.std() == pytest.approx(0.0, abs=1e-12)

"""Tests for scripts/28_verify_curves.py - the pixel check on the curve points.

None of these touch the network. The script fetches figures on demand and
caches them; what is worth pinning is the coordinate arithmetic and the honesty
machinery around the verdicts, because that is what a wrong answer would come
from.
"""

import importlib.util
from pathlib import Path

import numpy as np
import pytest

SPEC = Path("scripts/28_verify_curves.py")


def _load():
    spec = importlib.util.spec_from_file_location("verify_curves", SPEC)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


m = _load()


def test_linear_axis_maps_zero_and_full_scale_to_its_measured_pixels():
    s = m.FIGURES["Diclofenac"]
    assert m.to_row(s, 0.0) == pytest.approx(s["y_at_zero"])
    assert m.to_row(s, s["top_value"]) == pytest.approx(s["y_at_top"])


def test_linear_axis_is_actually_linear_halfway():
    s = m.FIGURES["Diclofenac"]
    mid = m.to_row(s, s["top_value"] / 2.0)
    assert mid == pytest.approx((s["y_at_zero"] + s["y_at_top"]) / 2.0)


def test_log_axis_puts_each_decade_one_decade_apart():
    s = m.FIGURES["Midazolam"]
    one = m.to_row(s, 1.0)
    tenth = m.to_row(s, 0.1)
    hundredth = m.to_row(s, 0.01)
    assert one == pytest.approx(s["y_at_one"])
    assert tenth - one == pytest.approx(s["decade_px"])
    # the spacing must be CONSTANT - that is what makes it a log axis
    assert (hundredth - tenth) == pytest.approx(tenth - one)


def test_midazolam_time_origin_is_offset_from_the_frame_not_equal_to_it():
    """t=0 sits at x=186.5 while the frame is at x=156.5.

    Assuming the frame IS t=0 would shift every midazolam point half an hour
    earlier, so this offset is load-bearing and gets its own test.
    """
    s = m.FIGURES["Midazolam"]
    assert m.to_col(s, 0.0) == pytest.approx(186.5)
    assert s["plot_left"] < m.to_col(s, 0.0)
    assert m.to_col(s, 1.0) - m.to_col(s, 0.0) == pytest.approx(s["px_per_hour"])


def test_doxorubicin_time_axis_spans_seventy_two_hours():
    s = m.FIGURES["Doxorubicin"]
    assert m.to_col(s, 0.0) == pytest.approx(60.5)
    assert m.to_col(s, 72.0) == pytest.approx(340.5)


def test_midazolam_factor_is_the_repo_s_own_molecular_weight():
    """The figure is in umol/L, so the conversion is part of the measurement."""
    assert m.MW_MIDAZOLAM == pytest.approx(325.774, abs=1e-3)
    s = m.FIGURES["Midazolam"]
    # 325.774 ng/mL must be exactly 1 umol/L in the figure's units
    assert 325.774 * s["factor"] == pytest.approx(1.0)


def test_the_other_two_figures_need_no_unit_conversion():
    for n in ("Diclofenac", "Doxorubicin"):
        assert m.FIGURES[n]["factor"] == 1.0
        assert m.FIGURES[n]["unit"] == "ng/mL"


def test_one_pixel_is_worth_more_at_a_coarser_log_axis():
    """Doxorubicin's decades are 38 px; midazolam's are 167. A pixel of miss
    therefore means far more on the doxorubicin panel, and the report says so."""
    dox = m.pct_for_pixels(m.FIGURES["Doxorubicin"], 1.0)
    mdz = m.pct_for_pixels(m.FIGURES["Midazolam"], 1.0)
    assert dox > mdz
    assert dox == pytest.approx(6.2, abs=0.3)
    assert mdz == pytest.approx(1.4, abs=0.2)


def test_a_linear_axis_reports_no_percentage_because_it_has_none():
    """Percent-per-pixel is meaningless on a linear axis - near zero one pixel
    is an infinite percentage. The function returns NaN rather than a number
    that would read as precision."""
    v = m.pct_for_pixels(m.FIGURES["Diclofenac"], 1.0)
    assert v != v


def test_both_overlapping_series_figures_are_declared_ambiguous():
    """The whole point of AMBIGUOUS is that landing on ink cannot prove WHICH
    curve. If someone adds a figure with overlapping arms and forgets to
    declare it, the report would overstate what it checked."""
    assert set(m.AMBIGUOUS) == {"Diclofenac", "Doxorubicin"}
    for why in m.AMBIGUOUS.values():
        assert "overlap" in why.lower()


def test_midazolam_is_not_declared_ambiguous_because_it_has_one_series():
    assert "Midazolam" not in m.AMBIGUOUS


def test_every_profile_compound_has_a_figure_entry():
    import csv as _csv
    names = {r["name"] for r in _csv.DictReader(
        Path("data/profiles/profiles.csv").open(encoding="utf-8"))}
    assert names <= set(m.FIGURES), f"no source figure recorded for {names - set(m.FIGURES)}"


def test_figure_cache_is_not_committed():
    """The figures are copyrighted. They are fetched on demand, and the cache
    must stay out of git."""
    assert not any(Path(".").glob("data/profiles/.figure_cache/*.jpg")) or \
        ".figure_cache" in Path(".gitignore").read_text(encoding="utf-8") or \
        ".figure_cache" in Path("data/profiles/.gitignore").read_text(encoding="utf-8")


def test_docstring_says_the_human_reading_is_still_needed():
    """A green run of this script must never be quotable as 'the curves are
    verified'. The docstring carries that caveat; this test stops it being
    quietly deleted."""
    doc = SPEC.read_text(encoding="utf-8")
    assert "HUMAN READING IS NOT OPTIONAL" in doc
    low = doc.lower()
    assert "does not remove it" in low or "not optional" in low

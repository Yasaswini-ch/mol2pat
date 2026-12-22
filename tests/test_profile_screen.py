"""The pre-digitisation screen (script 21).

Exists because two compounds were digitised, or nearly digitised, before a
disqualifying property turned up in the full text: doxorubicin's liposomal
look-alikes (D-049) and methotrexate's high-dose paediatric protocols
(D-051).
"""
import importlib.util
from pathlib import Path

import pytest

spec = importlib.util.spec_from_file_location(
    "screen", Path(__file__).resolve().parents[1]
    / "scripts" / "21_screen_profile_paper.py")
screen_mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(screen_mod)


def test_concentration_is_not_a_rat():
    """The bug this script exists to prevent.

    A substring search for "rat" matched "concentration" 88 times in a human
    paper, which would have rejected a usable study.
    """
    flags, _ = screen_mod.screen("plasma concentration " * 40)
    assert "species" not in flags


def test_a_real_rat_is_caught():
    flags, _ = screen_mod.screen("profiles in rats after IV dosing")
    assert "species" in flags


def test_liposomal_and_high_dose_are_flagged_separately():
    flags, _ = screen_mod.screen(
        "pegylated liposomal doxorubicin given to patients")
    assert "formulation" in flags
    assert "dose_regime" not in flags

    flags, _ = screen_mod.screen(
        "high-dose methotrexate 10 g/m2 with leucovorin rescue")
    assert "dose_regime" in flags
    assert "formulation" not in flags


def test_children_are_flagged_as_a_special_population():
    flags, _ = screen_mod.screen("pharmacokinetics in children with cancer")
    assert "population" in flags


@pytest.mark.parametrize("n,expected", [(1, True), (2, True), (3, False)])
def test_the_incidental_threshold_separates_mention_from_subject(n, expected):
    """One "nanocarrier" in a discussion is not a liposomal study."""
    assert (n <= screen_mod.INCIDENTAL) is expected


def test_a_clean_human_iv_paper_raises_nothing():
    flags, good = screen_mod.screen(
        "Patients received an intravenous infusion. AUC and Cmax were "
        "measured. Plasma concentration fell over 72 hours.")
    assert flags == {}
    assert good["human"] and good["iv"] and good["reports_params"]

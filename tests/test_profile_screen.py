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


def test_a_continuous_infusion_is_flagged():
    """D-054: clonidine passed every other check and was still unusable.

    PMC7373711 gives 600-1800 ug/DAY by continuous infusion with loading
    doses over 192 h, in individual ICU patients. Our simulator is
    single-dose, so no single-dose curve can be taken from it.
    """
    flags, _ = screen_mod.screen(
        "patients received a continuous infusion of 600 ug/d with a "
        "300 ug loading dose, maintenance dose adjusted to steady-state")
    assert "dosing_schedule" in flags


def test_a_single_bolus_is_not_flagged_as_a_schedule():
    flags, _ = screen_mod.screen(
        "a single 75 mg intravenous bolus injection was given to healthy "
        "volunteers and plasma concentration followed for 2 hours")
    assert "dosing_schedule" not in flags

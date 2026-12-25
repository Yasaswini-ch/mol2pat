"""The route check: is the paper DOSING intravenously, or just saying so?

D-058. Nine papers the screen called CLEAN on 25 Dec all mentioned
"intravenous" and not one gave the drug that way. The screen rewarded the
word. These tests pin the rule that replaced it, and in particular the
false reject that nearly cost us a curve we already use.

Offline: the regexes are pure, so no fixture needs the network.
"""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def screen():
    spec = importlib.util.spec_from_file_location(
        "screen_paper", ROOT / "scripts" / "21_screen_profile_paper.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


IV_STUDY = """
    Each subject was administered intravenously a single 75 mg dose.
    The intravenous infusion was given over 5 seconds. Blood was drawn
    after the IV bolus. Drug was infused over two minutes.
"""
ORAL_STUDY = """
    Subjects were administered orally a single tablet. Oral administration
    followed a 10 hour fast. The oral dose was given with water. Tablets
    were taken on day 1. This bioequivalence study compared two capsules.
    Intravenous data from the literature were used for comparison.
"""


def test_an_iv_study_is_not_flagged(screen):
    assert screen.route_flag(IV_STUDY) is None


def test_an_oral_study_is_flagged(screen):
    flag = screen.route_flag(ORAL_STUDY)
    assert flag is not None
    n_iv, n_other, why = flag
    assert n_other > n_iv
    assert "IV" in why


def test_one_mention_of_intravenous_does_not_rescue_an_oral_study(screen):
    """The exact failure D-058 is about: the word is not the route."""
    assert screen.route_flag(ORAL_STUDY) is not None
    assert "Intravenous data from the literature" in ORAL_STUDY


def test_a_paper_covering_both_routes_is_kept(screen):
    """The midazolam false reject.

    Kuepfer 2007 models IV and oral side by side and mentions oral more
    often, 11 against 7. A bare majority threw it out - and we curated a
    usable curve from it. The margin exists for this case.
    """
    iv = ". ".join(f"Cohort {i} was administered intravenously" for i in range(7))
    oral = ". ".join(f"Group {i} was administered orally" for i in range(11))
    assert screen.route_flag(iv + ". " + oral) is None

    many = ". ".join(f"Group {i} was administered orally" for i in range(15))
    assert screen.route_flag(iv + ". " + many) is not None


def test_the_margin_is_stated_and_above_one(screen):
    """A margin of 1.0 is a bare majority, which is the rule that failed."""
    assert screen.ROUTE_MARGIN > 1.0


def test_subcutaneous_and_rectal_count_as_not_iv(screen):
    """Apomorphine dosed subcutaneously, diazepam rectally. Neither is IV,
    and both passed the old screen."""
    for route in ("subcutaneously", "rectally", "intranasally"):
        text = ". ".join(f"Group {i} was administered {route}" for i in range(5))
        text += ". One cohort was administered intravenously."
        assert screen.route_flag(text) is not None, route


def test_route_appears_in_the_screen_output(screen):
    flags, good = screen.screen(ORAL_STUDY)
    assert "route" in flags, "the screen must surface the route flag"


# --- drug-level route attribution (D-059) ---

SUMATRIPTAN = (
    "healthy adult subjects were randomized to receive either intravenous "
    "placebo and subcutaneous sumatriptan 12 mg or intravenous erenumab "
    "140 mg and subcutaneous sumatriptan 12 mg. Blood samples were taken."
)


def test_route_for_drug_sees_past_a_second_drugs_route(screen):
    """The sumatriptan near-miss.

    The paper is full of intravenous language and all of it belongs to
    erenumab and the placebo. route_flag() passes it; this must not.
    """
    n_iv, n_other = screen.route_for_drug(SUMATRIPTAN, "sumatriptan")
    assert n_other > n_iv, "the drug's own route is subcutaneous"


def test_the_paper_level_check_is_the_one_that_was_fooled(screen):
    """Pins WHY route_for_drug exists, so nobody deletes it as redundant."""
    assert screen.route_flag(SUMATRIPTAN) is None


def test_route_for_drug_is_none_when_the_drug_is_absent(screen):
    assert screen.route_for_drug("a paper about something else", "sumatriptan") is None


def test_an_iv_study_attributes_iv_to_its_own_drug(screen):
    text = "midazolam was given by intravenous infusion over 15 minutes"
    n_iv, n_other = screen.route_for_drug(text, "midazolam")
    assert n_iv > n_other


def test_the_window_is_tight_enough_to_separate_two_arms(screen):
    """40 characters was measured to fail; the constant must stay under it."""
    assert screen.DRUG_ROUTE_WINDOW < 40

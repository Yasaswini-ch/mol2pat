"""The figure finder (script 20).

Its one subtle rule is where the ROUTE is tested. An earlier version
required an intravenous term in the figure caption, which discarded most
real figures - phenytoin had four concentration-time figures and the finder
returned none of them (D-052). Captions leave the route to the methods, so
the route is now established by the paper-level search instead.
"""
import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    "find20", Path(__file__).resolve().parents[1]
    / "scripts" / "20_find_profile_figures.py")
find = importlib.util.module_from_spec(spec)
spec.loader.exec_module(find)


def _fig(caption: str) -> str:
    return (f'<fig id="f1"><caption><p>{caption}</p></caption>'
            f'<graphic xlink:href="img1.jpg"/></fig>')


def test_a_caption_without_the_route_is_still_returned():
    """The regression that cost us phenytoin."""
    xml = _fig("Figure 1 Mean plasma concentration-time profiles of phenytoin")
    found = find.figures_from_xml(xml, "1")
    assert len(found) == 1
    assert found[0]["caption_names_route"] is False


def test_a_caption_naming_the_route_is_marked():
    xml = _fig("Plasma concentration versus time after intravenous infusion")
    found = find.figures_from_xml(xml, "1")
    assert found[0]["caption_names_route"] is True


def test_a_figure_that_is_not_a_time_course_is_skipped():
    xml = _fig("Figure 2 Correlation between predicted and observed clearance")
    assert find.figures_from_xml(xml, "1") == []


def test_simulated_figures_are_marked_not_dropped():
    """The curator decides; D-047 wasted time on two of these."""
    xml = _fig("Simulated plasma concentration-time profiles from the model")
    found = find.figures_from_xml(xml, "1")
    assert len(found) == 1
    assert found[0]["looks_simulated"] is True


def test_the_image_href_is_carried_through():
    found = find.figures_from_xml(
        _fig("Plasma concentration-time profile"), "1")
    assert found[0]["image"] == "img1.jpg"


def test_the_search_stays_loose_and_precision_comes_from_the_subject_test():
    """D-052 reversed an earlier narrowing of this query.

    Scoping the search to [tiab] with humans[MeSH] looked more rigorous and
    cost two thirds of the queue, because older literature does not put
    "intravenous" in the abstract. Recall belongs in the search; precision
    belongs in is_subject() and in script 21's screen, which read full text.
    """
    term = find.search_term("midazolam")
    assert "humans[MeSH]" not in term
    assert "[tiab]" not in term
    assert "midazolam" in term and "intravenous" in term


# --- D-052: is this paper ABOUT the drug, or does it mention it? -------------

def _xml(title: str) -> str:
    return f"<article><article-title>{title}</article-title></article>"


def test_the_abatacept_impostor_is_rejected():
    """PMC5681604. Methotrexate is background therapy, named nine times."""
    xml = _xml("Body mass index and clinical response to intravenous or "
               "subcutaneous abatacept in patients with rheumatoid arthritis")
    assert find.is_subject(xml, "Methotrexate") is False


def test_the_edaravone_impostor_is_rejected():
    """PMC8518673. Sildenafil is an interaction probe, named 32 times."""
    xml = _xml("Evaluation of Pharmacokinetics, Safety, and Drug-Drug "
               "Interactions of an Oral Suspension of Edaravone in Healthy "
               "Adults")
    assert find.is_subject(xml, "Sildenafil") is False


def test_a_paper_actually_about_the_drug_is_kept():
    """PMC6997100, the doxorubicin curve we digitised."""
    xml = _xml("Pharmacokinetics of doxorubicin following concomitant "
               "intravenous administration of olaratumab")
    assert find.is_subject(xml, "Doxorubicin") is True


def test_the_drug_may_be_a_secondary_subject():
    """Tedizolid, PMC10092186: not first in the title, still the subject."""
    xml = _xml("Effect of the human endotoxin challenge on tedizolid "
               "tissue penetration")
    assert find.is_subject(xml, "Tedizolid") is True


def test_a_bare_title_works_as_well_as_full_xml():
    """Callers that kept only the title should not have to refetch."""
    assert find.is_subject("Pharmacokinetics of midazolam", "Midazolam")
    assert not find.is_subject("Pharmacokinetics of propofol", "Midazolam")


def test_matching_tolerates_a_trailing_inflection():
    """"Doxorubicin" should still match "doxorubicine" and similar."""
    assert find.is_subject(_xml("Study of doxorubicine in adults"),
                           "Doxorubicin")


# --- D-053: the figure must plot the drug, not just the paper be about it ---

def test_a_figure_of_the_other_drug_in_the_paper_is_rejected():
    """PMC9322346 is genuinely about phenytoin and this figure is warfarin."""
    xml = _fig("Figure 4 Plasma concentration of (R)-Warfarin and "
               "(S)-warfarin over time in carriers of CYP2C9*1/*1")
    assert find.figures_from_xml(xml, "1", "Phenytoin") == []


def test_the_figure_of_the_right_drug_is_kept():
    xml = _fig("Figure 3 Plasma concentration-time profile of phenytoin")
    assert len(find.figures_from_xml(xml, "1", "Phenytoin")) == 1


def test_no_drug_given_keeps_everything():
    """Back-compatible: the filter is opt-in."""
    xml = _fig("Plasma concentration-time profile of warfarin")
    assert len(find.figures_from_xml(xml, "1")) == 1

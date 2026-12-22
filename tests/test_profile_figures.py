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


def test_the_search_restricts_to_human_iv_studies():
    """Species and route belong at the paper level, not the caption."""
    import inspect
    source = inspect.getsource(find.search)
    assert "humans[MeSH]" in source
    assert "intravenous[tiab]" in source

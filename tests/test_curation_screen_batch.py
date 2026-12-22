"""The batch screen over the ranked queue (script 22).

Its judgement calls are what matter: which papers count as candidates, when
a compound is CLEAN, and which paper it recommends. All are exercised here
with the network stubbed out, so the test suite stays offline.
"""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


def _load():
    spec = importlib.util.spec_from_file_location(
        "batch22", ROOT / "scripts" / "22_screen_top_candidates.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture
def batch(monkeypatch):
    module = _load()
    monkeypatch.setattr(module, "PAUSE_S", 0)
    return module


def _wire(batch, monkeypatch, papers, subject="the compound"):
    """papers: {pmcid: (figures, flags, good)}

    `subject` becomes each stub paper's title, so the D-052 subject gate
    sees a paper that is about the drug under test. Tests that want an
    impostor pass a title that does not name it.
    """
    for figs, _, _ in papers.values():
        for fig in figs:
            fig.setdefault("xml_title", f"Pharmacokinetics of {subject}")
    monkeypatch.setattr(batch.find, "search", lambda n, retmax=14: list(papers))
    monkeypatch.setattr(batch.find, "figures", lambda p: papers[p][0])
    monkeypatch.setattr(batch.scr, "fetch", lambda p: p)
    monkeypatch.setattr(batch.scr, "screen", lambda p: (papers[p][1], papers[p][2]))


def OBS():
    return [{"looks_simulated": False}]


def SIM():
    return [{"looks_simulated": True}]


def test_a_paper_with_no_flags_makes_the_compound_clean(batch, monkeypatch):
    _wire(batch, monkeypatch, {"1": (OBS(), {}, {"reports_params": 9})},
          subject="midazolam")
    out = batch.screen_compound("midazolam")
    assert out["verdict"] == "CLEAN"
    assert out["best_pmcid"] == "PMC1"
    assert out["papers_clean"] == 1


def test_an_incidental_mention_does_not_flag_a_compound(batch, monkeypatch):
    """The doxorubicin case: "nanocarrier" once, in a discussion."""
    flags = {"formulation": (1, ["nanocarrier"], "why")}
    _wire(batch, monkeypatch, {"1": (OBS(), flags, {"reports_params": 9})},
          subject="doxorubicin")
    assert batch.screen_compound("doxorubicin")["verdict"] == "CLEAN"


def test_a_substantive_flag_disqualifies(batch, monkeypatch):
    """The methotrexate case: high-dose, paediatric, said throughout."""
    flags = {"dose_regime": (28, ["g/m 2"], "why"),
             "population": (4, ["children"], "why")}
    _wire(batch, monkeypatch, {"1": (OBS(), flags, {"reports_params": 9})},
          subject="methotrexate")
    out = batch.screen_compound("methotrexate")
    assert out["verdict"] == "ALL FLAGGED"
    assert out["papers_clean"] == 0
    assert "dose_regime" in out["why"] and "population" in out["why"]


def test_simulated_only_papers_are_not_candidates(batch, monkeypatch):
    _wire(batch, monkeypatch, {"1": (SIM(), {}, {"reports_params": 9})})
    assert batch.screen_compound("whatever")["verdict"] == "NO PAPER"


def test_it_recommends_the_cleanest_paper_then_the_one_with_parameters(
        batch, monkeypatch):
    """D-050 wants the paper whose own numbers can check the curve."""
    _wire(batch, monkeypatch, {
        "1": (OBS(), {"species": (9, ["rats"], "w")}, {"reports_params": 50}),
        "2": (OBS(), {}, {"reports_params": 3}),
        "3": (OBS(), {}, {"reports_params": 40}),
    }, subject="x")
    out = batch.screen_compound("x")
    assert out["best_pmcid"] == "PMC3"      # clean, and richest in parameters
    assert out["papers_clean"] == 2


def test_a_search_failure_is_reported_not_raised(batch, monkeypatch):
    def boom(name, retmax=14):
        raise RuntimeError("NCBI timed out")
    monkeypatch.setattr(batch.find, "search", boom)
    out = batch.screen_compound("x")
    assert out["verdict"] == "ERROR"
    assert "timed out" in out["why"]


def test_a_paper_that_only_mentions_the_compound_is_not_a_candidate(
        batch, monkeypatch):
    """D-052's abatacept case, at the batch level.

    The paper is clean on every other check - human, IV, reports
    parameters - and is still the wrong drug.
    """
    _wire(batch, monkeypatch, {"1": (OBS(), {}, {"reports_params": 40})},
          subject="abatacept in rheumatoid arthritis")
    out = batch.screen_compound("methotrexate")
    assert out["verdict"] == "NO PAPER"
    assert "only mentioned the compound" in out["why"]

"""The curation reachability ranking (scripts/19_rank_curation_targets.py).

Network is not exercised; the query construction and the score are. Both
have already been wrong once each, in ways that produced confident nonsense
rather than an error, so both are pinned here.
"""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "rank_curation_targets", ROOT / "scripts" / "19_rank_curation_targets.py"
)
mod = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(mod)


def test_parenthetical_synonyms_are_dropped():
    assert mod.search_name("Risedronic acid (Risedronate)") == "Risedronic acid"


def test_a_misspelling_we_know_about_is_corrected():
    """'Isoniazide' scored 0 IV papers; isoniazid has 16. See ALIASES."""
    assert mod.search_name("Isoniazide") == "isoniazid"


def test_the_query_is_title_abstract_scoped_and_requires_iv():
    """Unscoped terms matched reference lists: oral-only trametinib scored 1290."""
    q = mod.iv_pk_query("Midazolam")
    assert '"Midazolam"[tiab]' in q
    assert "humans[MeSH]" in q
    assert "intravenous[tiab]" in q and '"i.v."[tiab]' in q


def test_no_iv_paper_scores_zero_however_good_the_half_life():
    """Nothing to digitise means nothing to rank, whatever else is true."""
    assert mod.score(iv_papers=0, free_papers=0, half_life_h=4.0) == 0.0
    assert mod.score(iv_papers=0, free_papers=9, half_life_h=4.0) == 0.0


def test_free_full_text_outranks_raw_volume():
    """Two compounds, same half-life: the readable one must come first."""
    readable = mod.score(iv_papers=20, free_papers=10, half_life_h=4.0)
    paywalled = mod.score(iv_papers=60, free_papers=0, half_life_h=4.0)
    assert readable > paywalled


@pytest.mark.parametrize("half_life_h", [0.05, 0.2, 265.0])
def test_impractical_half_lives_are_penalised_not_excluded(half_life_h):
    easy = mod.score(iv_papers=20, free_papers=5, half_life_h=4.0)
    hard = mod.score(iv_papers=20, free_papers=5, half_life_h=half_life_h)
    assert 0 < hard < easy


def test_the_practical_band_is_flat():
    """Inside 0.5-100 h nothing is preferred on half-life alone."""
    assert mod.feasibility(0.5) == mod.feasibility(50.0) == mod.feasibility(100.0) == 1.0

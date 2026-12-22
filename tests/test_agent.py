"""Tests for the Track E LLM agent gating logic (src/mol2pat/agent.py)."""
from __future__ import annotations

import pytest

from mol2pat.agent import (
    MAX_USABLE_LOG10_WIDTH,
    false_accept_rate,
    rank_compounds,
    should_decline,
)


def _mock_pipeline(mapping: dict[str, dict]):
    def _fn(smiles: str) -> dict:
        return mapping[smiles]
    return _fn


def test_should_decline_threshold():
    assert should_decline(MAX_USABLE_LOG10_WIDTH) is False
    assert should_decline(MAX_USABLE_LOG10_WIDTH + 0.01) is True


def test_rank_compounds_orders_and_declines():
    data = {
        "CCO": {"auc_log10": 1.2, "auc_interval_width_log10": 0.4},
        "CCC": {"auc_log10": 2.5, "auc_interval_width_log10": 0.5},
        "OOD1": {"auc_log10": 3.0, "auc_interval_width_log10": 1.2},
    }
    ranked, declined = rank_compounds(["CCO", "CCC", "OOD1"], _mock_pipeline(data))

    assert [item["smiles"] for item in ranked] == ["CCC", "CCO"]
    assert [item["smiles"] for item in declined] == ["OOD1"]
    assert "reason" in declined[0]


def test_rank_compounds_accepts_low_high_bounds():
    data = {
        "A": {"auc_log10": 1.0, "auc_low_log10": 0.8, "auc_high_log10": 1.2},  # width 0.4
        "B": {"auc_log10": 2.0, "auc_low_log10": 1.0, "auc_high_log10": 2.0},  # width 1.0
    }
    ranked, declined = rank_compounds(["A", "B"], _mock_pipeline(data))

    assert [item["smiles"] for item in ranked] == ["A"]
    assert [item["smiles"] for item in declined] == ["B"]


def test_false_accept_rate():
    data = {
        "OOD1": {"auc_log10": 1.5, "auc_interval_width_log10": 1.1},  # declined
        "OOD2": {"auc_log10": 1.8, "auc_interval_width_log10": 0.5},  # falsely accepted
    }
    far = false_accept_rate(["OOD1", "OOD2"], _mock_pipeline(data))
    assert far == pytest.approx(0.5)
    assert false_accept_rate([], _mock_pipeline(data)) == 0.0

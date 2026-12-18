"""LLM agent over the pipeline.

OWNER: P4 (Track D), weeks 5 to 7. THIS IS A STUB.

Keep the scope narrow and evaluable. The headline capability is NOT that the
agent can call tools: it is that the agent DECLINES to rank compounds whose
calibrated interval is too wide to support a recommendation.

Why that is a real result: Jia 2025 tried similarity-based applicability
domains at Jaccard thresholds of 0.4 and 0.5 and found no improvement in
prediction performance. An agent that succeeds using calibrated interval
width, where their similarity measure failed, is a genuine contribution.

Evaluation: give it a list containing deliberate out-of-domain compounds and
measure the false-accept rate.
"""
from __future__ import annotations

# Above this interval width on log10 AUC, decline to rank. 0.7 log10 units is
# roughly a 5-fold interval. Tune on the calibration split, never on test.
MAX_USABLE_LOG10_WIDTH = 0.7


def should_decline(auc_interval_width_log10: float) -> bool:
    """Whether the interval is too wide to support a recommendation."""
    return auc_interval_width_log10 > MAX_USABLE_LOG10_WIDTH


def rank_compounds(smiles_list, pipeline_fn):
    """Rank in-domain compounds by predicted exposure; decline the rest.

    Returns (ranked, declined).
    """
    raise NotImplementedError("Track D: weeks 5 to 7")


TOOL_SPEC = [
    {"name": "predict_params", "desc": "SMILES -> log10 CL and VDss with ensemble spread"},
    {"name": "simulate", "desc": "CL, VDss, dose -> concentration-time curve"},
    {"name": "calibrated_auc", "desc": "SMILES -> AUC with a conformal interval"},
    {"name": "check_domain", "desc": "SMILES -> whether the interval is narrow enough to act on"},
]

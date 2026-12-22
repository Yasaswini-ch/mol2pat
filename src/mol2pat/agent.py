"""LLM agent over the pipeline.

OWNER: P2 (Track E), weeks 5 to 7.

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

from typing import Any, Callable

# Above this interval width on log10 AUC, decline to rank. 0.7 log10 units is
# roughly a 5-fold interval. Tune on the calibration split, never on test.
MAX_USABLE_LOG10_WIDTH = 0.7


def should_decline(
    auc_interval_width_log10: float,
    max_width: float = MAX_USABLE_LOG10_WIDTH,
) -> bool:
    """Whether the interval is too wide to support a recommendation."""
    return auc_interval_width_log10 > max_width


def _extract_auc_and_width(result: dict[str, Any]) -> tuple[float, float]:
    """Extract (auc_point_log10, interval_width_log10) from a pipeline result."""
    if "auc_interval_width_log10" in result:
        width = float(result["auc_interval_width_log10"])
    elif "auc_high_log10" in result and "auc_low_log10" in result:
        width = float(result["auc_high_log10"]) - float(result["auc_low_log10"])
    elif "auc_interval" in result and len(result["auc_interval"]) == 2:
        low, high = result["auc_interval"]
        width = float(high) - float(low)
    else:
        raise KeyError(
            "pipeline_fn result must include 'auc_interval_width_log10', "
            "'auc_low_log10'/'auc_high_log10', or 'auc_interval'."
        )

    if "auc_log10" in result:
        auc_point = float(result["auc_log10"])
    elif "auc_point" in result:
        auc_point = float(result["auc_point"])
    elif "auc" in result:
        auc_point = float(result["auc"])
    else:
        raise KeyError(
            "pipeline_fn result must include 'auc_log10', 'auc_point', or 'auc'."
        )

    return auc_point, width


def rank_compounds(
    smiles_list: list[str],
    pipeline_fn: Callable[[str], dict[str, Any]],
    max_width: float = MAX_USABLE_LOG10_WIDTH,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Rank in-domain compounds by predicted exposure; decline the rest.

    Args:
        smiles_list: List of SMILES strings to evaluate.
        pipeline_fn: Callable taking a single SMILES string and returning a dict
            with predicted AUC and its calibrated log10 interval width.
        max_width: Maximum acceptable log10 AUC interval width.

    Returns:
        (ranked, declined):
            - ranked: list of dicts sorted by predicted exposure (descending).
            - declined: list of dicts with reason explaining why they were declined.
    """
    ranked: list[dict[str, Any]] = []
    declined: list[dict[str, Any]] = []

    for smiles in smiles_list:
        result = pipeline_fn(smiles)
        auc_point, width = _extract_auc_and_width(result)

        entry = {
            "smiles": smiles,
            "auc_log10": auc_point,
            "auc_interval_width_log10": width,
            "raw": result,
        }

        if should_decline(width, max_width=max_width):
            entry["reason"] = (
                f"interval width {width:.3f} log10 units exceeds "
                f"max usable width {max_width:.3f}"
            )
            declined.append(entry)
        else:
            ranked.append(entry)

    # Higher predicted exposure (AUC) first.
    ranked.sort(key=lambda item: item["auc_log10"], reverse=True)
    return ranked, declined


def false_accept_rate(
    ood_smiles_list: list[str],
    pipeline_fn: Callable[[str], dict[str, Any]],
    max_width: float = MAX_USABLE_LOG10_WIDTH,
) -> float:
    """Measure the fraction of out-of-domain compounds wrongly accepted/ranked.

    Lower is better: 0.0 means every out-of-domain compound was declined.
    """
    if not ood_smiles_list:
        return 0.0
    ranked, _ = rank_compounds(ood_smiles_list, pipeline_fn, max_width=max_width)
    return len(ranked) / len(ood_smiles_list)


TOOL_SPEC = [
    {"name": "predict_params", "desc": "SMILES -> log10 CL and VDss with ensemble spread"},
    {"name": "simulate", "desc": "CL, VDss, dose -> concentration-time curve"},
    {"name": "calibrated_auc", "desc": "SMILES -> AUC with a conformal interval"},
    {"name": "check_domain", "desc": "SMILES -> whether the interval is narrow enough to act on"},
]

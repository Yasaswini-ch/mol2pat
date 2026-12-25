"""Shared types and frozen constants.

OWNER: P1 (Track A). FROZEN after week 1.
Any change needs both leads to agree and a line in documents/DECISIONS.md.
"""
from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

# --- Frozen units ------------------------------------------------------
# CL            L/h/kg
# VDss          L/kg
# dose          mg/kg, every profile normalised to 1.0
# time          hours
# infusion      minutes
# concentration ng/mL
#
# Internally CL and VDss are modelled in log10. Converting back to the
# linear scale happens only at reporting time.
#
# dose[mg/kg] / VDss[L/kg]  ->  mg/L  ==  ug/mL.  Multiply by 1000 for ng/mL.
NG_PER_ML_FROM_MG_PER_L = 1000.0

STANDARD_BODY_WEIGHT_KG = 70.0
STANDARD_BSA_M2 = 1.73
REFERENCE_DOSE_MG_PER_KG = 1.0


@dataclass(frozen=True)
class Compound:
    inchikey: str
    smiles: str


@dataclass(frozen=True)
class ParamPrediction:
    """A single parameter prediction, in log10 units.

    point     best estimate
    ensemble  one value per ensemble member, used as the raw uncertainty
              signal that Track D calibrates
    """

    point: float
    ensemble: np.ndarray = field(default_factory=lambda: np.empty(0))

    @property
    def spread(self) -> float:
        """Ensemble standard deviation; 0.0 when there is no ensemble."""
        return float(self.ensemble.std()) if self.ensemble.size > 1 else 0.0


@dataclass(frozen=True)
class Interval:
    """A prediction interval on whatever scale its producer documents."""

    lo: float
    hi: float
    alpha: float

    @property
    def width(self) -> float:
        return self.hi - self.lo

    def contains(self, value: float) -> bool:
        return self.lo <= value <= self.hi

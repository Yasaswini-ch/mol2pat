"""Dataset loading and the frozen splits.

OWNER: P1 (Track A). THIS IS A STUB - implement in weeks 1 to 3.

The splits are FROZEN in week 3 and committed to the repository. They are
never regenerated. If you believe they must change, that is a new experiment
with a new name, and every earlier result is reported against the old split.
"""
from __future__ import annotations

from pathlib import Path

DATA = Path(__file__).resolve().parents[2] / "data"
RAW = DATA / "raw"
SPLITS = DATA / "splits"
PROFILES = DATA / "profiles"

TDC_DATASETS = ("VDss_Lombardo", "Clearance_Hepatocyte_AZ", "Half_Life_Obach")

SPLIT_FRACTIONS = {"train": 0.70, "calib": 0.15, "test": 0.15}
SPLIT_SEED = 20261218  # record any change in DECISIONS.md


def pull_raw() -> None:
    """Download TDC datasets into data/raw/. Append-only; never edit in place."""
    raise NotImplementedError("Track A: week 1 deliverable")


def build_splits() -> None:
    """Standardise, deduplicate, scaffold-split, write to data/splits/."""
    raise NotImplementedError("Track A: week 3 deliverable")


def load_split(name: str):
    """Load one frozen split as a dataframe."""
    import pandas as pd

    path = SPLITS / f"{name}.csv"
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - run `make data` first")
    return pd.read_csv(path)


def load_profiles():
    """Load the curated concentration-time profiles (Track B's output)."""
    import pandas as pd

    path = PROFILES / "profiles.csv"
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - Track B deliverable")
    return pd.read_csv(path)

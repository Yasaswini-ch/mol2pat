"""Structure standardisation and the InChIKey leakage guard.

OWNER: P1 (Track A). THIS IS A STUB - implement it in week 2.

Why this module decides whether the project is valid: TDC's clearance and
VDss datasets derive from Lombardo 2018, which is also where our evaluation
drugs come from. Without deduplication by standardised InChIKey we would be
testing on training data and every reported number would be meaningless.
Jia 2025 and Li 2024 both guard against this; so do we.

Pipeline, in order:
  1. strip salts
  2. canonicalise through MolVS
  3. compute InChIKey
  4. drop molecular weight above 900 Da (Jia's small-molecule cutoff)
  5. reconcile duplicates, preferring Lombardo, logging every discard
"""
from __future__ import annotations

MW_CUTOFF_DA = 900.0

# Collapse stereoisomers by matching only the first block of the InChIKey.
# Decide this ONCE and record it in DECISIONS.md. Default: full key.
INCHIKEY_MATCH_CHARS = 27


def standardize_smiles(smiles: str) -> str | None:
    """Salt-stripped, MolVS-canonicalised SMILES, or None if unparseable."""
    raise NotImplementedError("Track A: week 2 deliverable")


def to_inchikey(smiles: str) -> str | None:
    """Standard InChIKey for a standardised SMILES string."""
    raise NotImplementedError("Track A: week 2 deliverable")


def match_key(inchikey: str) -> str:
    """The portion of an InChIKey used for duplicate matching."""
    return inchikey[:INCHIKEY_MATCH_CHARS]


def assert_no_leakage(train_keys, calib_keys, test_keys) -> None:
    """Raise if any InChIKey appears in more than one split.

    Called by tests/test_leakage.py. This assertion is the project's gate:
    nothing downstream is trustworthy without it.
    """
    train, calib, test = set(train_keys), set(calib_keys), set(test_keys)
    for a, b, na, nb in (
        (train, calib, "train", "calib"),
        (train, test, "train", "test"),
        (calib, test, "calib", "test"),
    ):
        overlap = a & b
        if overlap:
            raise AssertionError(
                f"{len(overlap)} compounds appear in both {na} and {nb}: "
                f"{sorted(overlap)[:5]}"
            )

"""Structure standardisation and the InChIKey leakage guard.

OWNER: P1 (Track A).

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

Every discard leaves a row in the returned discard frame, with its reason.
Nothing is dropped silently (working rule in CLAUDE.md section 8).
"""
from __future__ import annotations

MW_CUTOFF_DA = 900.0

# Where sources disagree about the same structure, keep the value from the
# source earliest in this list. Lombardo is the measured human in vivo set
# and the one our evaluation drugs come from.
SOURCE_PRIORITY = ("lombardo", "obach", "az")

# Duplicate matching uses the WHOLE InChIKey, so stereoisomers count as
# distinct compounds: their clearances genuinely differ, and the splits keep
# them together anyway because scaffolds ignore chirality. Settled in
# documents/DECISIONS.md D-015 - do not shorten this to 14 without reading it.
INCHIKEY_MATCH_CHARS = 27


def _mol_from_smiles(smiles: str):
    """Parse and standardise, returning an RDKit mol or None.

    Salt stripping and uncharging are one step in MolVS: charge_parent runs
    the standardiser, keeps the largest fragment, then neutralises it while
    leaving genuinely quaternary centres charged.
    """
    from molvs import Standardizer
    from rdkit import Chem, RDLogger

    RDLogger.DisableLog("rdApp.*")
    if not isinstance(smiles, str) or not smiles.strip():
        return None
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None
    try:
        return Standardizer().charge_parent(mol)
    except Exception:
        return None


def standardize_smiles(smiles: str) -> str | None:
    """Salt-stripped, MolVS-canonicalised SMILES, or None if unparseable."""
    from rdkit import Chem

    mol = _mol_from_smiles(smiles)
    if mol is None or mol.GetNumAtoms() == 0:
        return None
    return Chem.MolToSmiles(mol)


def to_inchikey(smiles: str) -> str | None:
    """Standard InChIKey for a standardised SMILES string."""
    from rdkit import Chem
    from rdkit.Chem.inchi import MolToInchiKey

    mol = Chem.MolFromSmiles(smiles) if isinstance(smiles, str) else None
    if mol is None:
        return None
    try:
        key = MolToInchiKey(mol)
    except Exception:
        return None
    return key or None


def molecular_weight(smiles: str) -> float | None:
    """Average molecular weight of a standardised SMILES string, in Da."""
    from rdkit import Chem
    from rdkit.Chem import Descriptors

    mol = Chem.MolFromSmiles(smiles) if isinstance(smiles, str) else None
    if mol is None:
        return None
    return float(Descriptors.MolWt(mol))


def match_key(inchikey: str) -> str:
    """The portion of an InChIKey used for duplicate matching."""
    return inchikey[:INCHIKEY_MATCH_CHARS]


def murcko_scaffold(smiles: str) -> str:
    """Bemis-Murcko scaffold SMILES; "" for a molecule with no ring system.

    Acyclic molecules all return "", so they form one group and stay
    together in a single split rather than leaking across.
    """
    from rdkit import Chem
    from rdkit.Chem.Scaffolds import MurckoScaffold

    mol = Chem.MolFromSmiles(smiles) if isinstance(smiles, str) else None
    if mol is None:
        return ""
    try:
        return MurckoScaffold.MurckoScaffoldSmiles(mol=mol, includeChirality=False)
    except Exception:
        return ""


def split_group_key(smiles: str, inchikey: str) -> str:
    """The unit a split assigns as a whole: scaffold, or acyclic identity.

    `murcko_scaffold` returns "" for every molecule with no ring system,
    which lumps unrelated acyclic structures into one enormous group. In
    the first split that put all 40 acyclic compounds in test and none in
    train (D-020). Here each acyclic molecule is keyed by its own
    connectivity block instead, so they distribute.

    Stereoisomers still group together either way: they share a scaffold
    when cyclic (Murcko ignores chirality), and share an InChIKey
    connectivity block when not. That matters — two enantiomers differ in a
    handful of fingerprint bits, so splitting them across train and test
    would be a near-duplicate leak. Note this is the FIRST BLOCK, not
    `match_key`, which is the full key and deliberately tells
    stereoisomers apart for identity and deduplication (D-015).
    """
    scaffold = murcko_scaffold(smiles)
    if scaffold:
        return scaffold
    return f"acyclic:{str(inchikey).split('-')[0]}"


def standardize_table(frame, smiles_col: str = "smiles"):
    """Standardise a table of structures.

    Returns (kept, discarded). `kept` gains the columns smiles_std, inchikey
    and mw; `discarded` carries the original row plus a `reason` column, one
    of: unparseable, inchikey_failed, mw_above_cutoff.
    """
    import pandas as pd

    kept_rows, discarded_rows = [], []
    for _, row in frame.iterrows():
        record = row.to_dict()
        std = standardize_smiles(record.get(smiles_col))
        if std is None:
            discarded_rows.append({**record, "reason": "unparseable"})
            continue
        key = to_inchikey(std)
        if key is None:
            discarded_rows.append({**record, "reason": "inchikey_failed"})
            continue
        mw = molecular_weight(std)
        if mw is None or mw > MW_CUTOFF_DA:
            discarded_rows.append({**record, "reason": "mw_above_cutoff", "mw": mw})
            continue
        kept_rows.append({**record, "smiles_std": std, "inchikey": key, "mw": mw})

    kept = pd.DataFrame(kept_rows)
    discarded = pd.DataFrame(discarded_rows)
    return kept, discarded


def reconcile_duplicates(
    frame,
    source_col: str = "source",
    source_priority: tuple[str, ...] = SOURCE_PRIORITY,
):
    """Keep one row per compound, preferring the highest-priority source.

    Duplicates are matched on `match_key` of the InChIKey, never averaged:
    averaging a human in vivo value with anything else invents a number that
    nobody measured. Returns (kept, discarded) with a `reason` column on the
    discards.
    """
    import pandas as pd

    if len(frame) == 0:
        return frame, frame.assign(reason=[])

    ranked = frame.copy()
    ranked["_match"] = ranked["inchikey"].map(match_key)
    order = {name: i for i, name in enumerate(source_priority)}
    ranked["_rank"] = ranked[source_col].map(lambda s: order.get(str(s).lower(), len(order)))
    ranked = ranked.sort_values(["_match", "_rank"], kind="stable")

    first = ~ranked.duplicated("_match", keep="first")
    kept = ranked[first].drop(columns=["_match", "_rank"])
    dropped = ranked[~first].drop(columns=["_rank"])
    if len(dropped):
        winner = kept.set_index(kept["inchikey"].map(match_key))[source_col]
        dropped = dropped.assign(
            reason="duplicate_structure, kept "
            + dropped["_match"].map(winner).astype(str)
        ).drop(columns=["_match"])
    else:
        dropped = dropped.drop(columns=["_match"]).assign(reason=pd.Series(dtype=str))
    return kept.reset_index(drop=True), dropped.reset_index(drop=True)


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

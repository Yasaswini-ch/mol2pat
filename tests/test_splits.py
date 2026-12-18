"""The frozen splits must satisfy their contract and stay disjoint.

These run for real once data/splits/ exists, and skip before that.
"""
import pytest

pd = pytest.importorskip("pandas")

from mol2pat.data import SPLIT_FRACTIONS, SPLITS  # noqa: E402

CONTRACT_COLUMNS = ["inchikey", "smiles", "cl_log10", "vdss_log10", "source"]


def _load():
    paths = {n: SPLITS / f"{n}.csv" for n in ("train", "calib", "test")}
    if not all(p.exists() for p in paths.values()):
        pytest.skip("splits not built yet")
    return {n: pd.read_csv(p) for n, p in paths.items()}


def test_columns_match_the_contract():
    for name, part in _load().items():
        assert list(part.columns) == CONTRACT_COLUMNS, name


def test_no_missing_values():
    for name, part in _load().items():
        assert not part.isna().any().any(), name


def test_fractions_are_close_to_target():
    parts = _load()
    total = sum(len(p) for p in parts.values())
    for name, part in parts.items():
        assert len(part) / total == pytest.approx(SPLIT_FRACTIONS[name], abs=0.03)


def test_scaffolds_do_not_cross_splits():
    """A test molecule must not share its core with a training one (T-8)."""
    pytest.importorskip("rdkit")
    from mol2pat.standardize import murcko_scaffold

    parts = _load()
    scaffolds = {
        name: {murcko_scaffold(s) for s in part["smiles"]}
        for name, part in parts.items()
    }
    assert not scaffolds["train"] & scaffolds["test"]
    assert not scaffolds["train"] & scaffolds["calib"]
    assert not scaffolds["calib"] & scaffolds["test"]


def test_stereoisomers_never_cross_splits():
    """Enantiomers must share a split, or an achiral model tests on training data.

    We keep stereoisomers as distinct compounds (D-015). That is only safe
    because the scaffold split ignores chirality, so a stereoisomer pair
    always lands together. This asserts it rather than assuming it.
    """
    parts = _load()
    split_of_block: dict[str, str] = {}
    offenders = []
    for name, part in parts.items():
        for key in part["inchikey"]:
            block = key[:14]
            seen = split_of_block.setdefault(block, name)
            if seen != name:
                offenders.append((block, seen, name))
    assert not offenders, f"stereoisomer groups split across sets: {offenders[:5]}"


def test_targets_are_log10_and_physiologically_sane():
    """CL in log10 L/h/kg and VDss in log10 L/kg, per invariant I-5.

    A whole-dataset unit slip - mL/min/kg left unconverted, say - moves the
    clearance median by log10(1/0.06) = 1.22, which this catches.
    """
    parts = _load()
    everything = pd.concat(parts.values())
    assert -1.2 < everything["cl_log10"].median() < 0.0
    assert -0.5 < everything["vdss_log10"].median() < 0.7
    assert everything["cl_log10"].between(-5, 3).all()
    assert everything["vdss_log10"].between(-3, 3).all()

"""Structure standardisation: the step the leakage guard depends on.

If salt forms do not collapse onto their parent InChIKey, deduplication
misses them and the same compound can land in both train and test.
"""
import pytest

pytest.importorskip("rdkit")
pytest.importorskip("molvs")
pd = pytest.importorskip("pandas")

from mol2pat.standardize import (  # noqa: E402
    MW_CUTOFF_DA,
    match_key,
    molecular_weight,
    reconcile_duplicates,
    standardize_smiles,
    standardize_table,
    to_inchikey,
)

ASPIRIN = "CC(=O)Oc1ccccc1C(=O)O"
ASPIRIN_SODIUM = "[Na+].CC(=O)Oc1ccccc1C(=O)[O-]"
NICOTINE = "CN1CCC[C@H]1c1cccnc1"


def test_salt_collapses_onto_its_parent():
    """The whole point: a salt and its parent must share one InChIKey."""
    assert to_inchikey(standardize_smiles(ASPIRIN_SODIUM)) == to_inchikey(
        standardize_smiles(ASPIRIN)
    )


def test_unparseable_smiles_returns_none_rather_than_raising():
    assert standardize_smiles("not_a_molecule") is None
    assert standardize_smiles("") is None
    assert standardize_smiles(None) is None


def test_stereochemistry_is_kept_by_default():
    """INCHIKEY_MATCH_CHARS is the full key, so enantiomers stay distinct."""
    s_form = to_inchikey(standardize_smiles(NICOTINE))
    r_form = to_inchikey(standardize_smiles(NICOTINE.replace("[C@H]", "[C@@H]")))
    assert s_form != r_form
    assert match_key(s_form) != match_key(r_form)


def test_molecular_weight_matches_known_value():
    assert molecular_weight(ASPIRIN) == pytest.approx(180.16, abs=0.01)


def test_table_discards_carry_a_reason():
    frame = pd.DataFrame(
        [
            {"smiles": ASPIRIN, "source": "lombardo"},
            {"smiles": "not_a_molecule", "source": "az"},
            {"smiles": "C" * 120, "source": "az"},
        ]
    )
    kept, discarded = standardize_table(frame)
    assert len(kept) == 1
    assert set(discarded["reason"]) == {"unparseable", "mw_above_cutoff"}
    assert kept["mw"].iloc[0] <= MW_CUTOFF_DA


def test_duplicates_prefer_lombardo_and_are_logged():
    frame = pd.DataFrame(
        [
            {"smiles": ASPIRIN_SODIUM, "source": "az", "value": 9.0},
            {"smiles": ASPIRIN, "source": "lombardo", "value": 1.0},
        ]
    )
    kept, _ = standardize_table(frame)
    kept, dropped = reconcile_duplicates(kept)
    assert len(kept) == 1
    assert kept["source"].iloc[0] == "lombardo"
    assert kept["value"].iloc[0] == 1.0
    assert len(dropped) == 1
    assert "duplicate_structure" in dropped["reason"].iloc[0]


def test_duplicates_are_never_averaged():
    """Averaging an in vivo value with an in vitro one invents a number."""
    frame = pd.DataFrame(
        [
            {"smiles": ASPIRIN, "source": "lombardo", "value": 1.0},
            {"smiles": ASPIRIN_SODIUM, "source": "az", "value": 9.0},
        ]
    )
    kept, _ = reconcile_duplicates(standardize_table(frame)[0])
    assert kept["value"].tolist() == [1.0]

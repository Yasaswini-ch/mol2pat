"""The v2 scaffold-balanced split experiment (D-021).

`data/splits/` is frozen and tested in `test_splits.py`. Nothing here
touches it. These tests cover the balanced assigner, which exists because
the v1 greedy one put 89 of 185 test compounds on one scaffold and every
acyclic compound in test with none in train (D-020).
"""
import numpy as np
import pytest

from mol2pat.data import (
    SPLIT_FRACTIONS,
    SPLIT_SEED,
    SPLITS_BALANCED,
    _assign_scaffold_groups_balanced,
)

pytest.importorskip("rdkit")
pd = pytest.importorskip("pandas")

from mol2pat.standardize import split_group_key  # noqa: E402


def _keys(group_sizes):
    """Expand {"a": 3} into ["a", "a", "a"]."""
    out = []
    for key, size in group_sizes.items():
        out.extend([key] * size)
    return out


def test_an_oversized_group_goes_to_train():
    """The v1 failure: one huge group swallowing a small split."""
    keys = _keys({"huge": 400, **{f"g{i}": 1 for i in range(600)}})
    assignment = _assign_scaffold_groups_balanced(keys, SPLIT_FRACTIONS, SPLIT_SEED)
    huge = {i for i, k in enumerate(keys) if k == "huge"}
    assert huge <= set(assignment["train"])
    for name in ("calib", "test"):
        assert not huge & set(assignment[name])


def test_no_group_is_ever_divided():
    keys = _keys({f"g{i}": (i % 7) + 1 for i in range(300)})
    assignment = _assign_scaffold_groups_balanced(keys, SPLIT_FRACTIONS, SPLIT_SEED)
    home = {}
    for name, rows in assignment.items():
        for row in rows:
            home[row] = name
    by_group = {}
    for i, key in enumerate(keys):
        by_group.setdefault(key, set()).add(home[i])
    assert all(len(splits) == 1 for splits in by_group.values())


def test_every_compound_is_placed_exactly_once():
    keys = _keys({f"g{i}": (i % 5) + 1 for i in range(200)})
    assignment = _assign_scaffold_groups_balanced(keys, SPLIT_FRACTIONS, SPLIT_SEED)
    placed = [row for rows in assignment.values() for row in rows]
    assert sorted(placed) == list(range(len(keys)))


def test_the_assignment_is_deterministic():
    keys = _keys({f"g{i}": (i % 4) + 1 for i in range(200)})
    first = _assign_scaffold_groups_balanced(keys, SPLIT_FRACTIONS, SPLIT_SEED)
    second = _assign_scaffold_groups_balanced(keys, SPLIT_FRACTIONS, SPLIT_SEED)
    assert first == second


def test_split_sizes_land_near_their_target_shares():
    keys = _keys({f"g{i}": (i % 3) + 1 for i in range(400)})
    assignment = _assign_scaffold_groups_balanced(keys, SPLIT_FRACTIONS, SPLIT_SEED)
    total = len(keys)
    for name, fraction in SPLIT_FRACTIONS.items():
        assert abs(len(assignment[name]) / total - fraction) < 0.03


def test_acyclic_molecules_get_individual_group_keys():
    """Why v1 failed: murcko_scaffold returns "" for all of these."""
    ethanol = split_group_key("CCO", "LFQSCWFLJHTTHZ-UHFFFAOYSA-N")
    glycine = split_group_key("NCC(=O)O", "DHMQDGOQFOQNFH-UHFFFAOYSA-N")
    assert ethanol != glycine
    assert ethanol.startswith("acyclic:") and glycine.startswith("acyclic:")


def test_cyclic_molecules_are_keyed_by_scaffold():
    key = split_group_key("CC(=O)Oc1ccccc1C(=O)O", "BSYNRYMUTXBXSQ-UHFFFAOYSA-N")
    assert key == "c1ccccc1"


def test_acyclic_stereoisomers_still_share_a_group():
    """D-015 keeps stereoisomers distinct as compounds but together in a
    split. Keying acyclic molecules individually must not break that."""
    left = split_group_key("C[C@H](N)C(=O)O", "QNAYBMKLOCPYGJ-REOHCLBHSA-N")
    right = split_group_key("C[C@@H](N)C(=O)O", "QNAYBMKLOCPYGJ-UWTATZPHSA-N")
    assert left == right


@pytest.mark.skipif(
    not (SPLITS_BALANCED / "train.csv").exists(),
    reason="v2 splits not built (python scripts/08_make_balanced_splits.py)",
)
class TestBuiltBalancedSplits:
    @staticmethod
    def _parts():
        return {
            name: pd.read_csv(SPLITS_BALANCED / f"{name}.csv")
            for name in ("train", "calib", "test")
        }

    def test_no_compound_appears_in_two_splits(self):
        parts = self._parts()
        for a, b in (("train", "calib"), ("train", "test"), ("calib", "test")):
            assert not set(parts[a]["inchikey"]) & set(parts[b]["inchikey"])

    def test_no_group_spans_two_splits(self):
        parts = self._parts()
        groups = {
            name: {
                split_group_key(s, k)
                for s, k in zip(part["smiles"], part["inchikey"])
            }
            for name, part in parts.items()
        }
        for a, b in (("train", "calib"), ("train", "test"), ("calib", "test")):
            assert not groups[a] & groups[b]

    def test_stereoisomers_never_cross_splits(self):
        parts = self._parts()
        blocks = {
            name: {str(k).split("-")[0] for k in part["inchikey"]}
            for name, part in parts.items()
        }
        for a, b in (("train", "calib"), ("train", "test"), ("calib", "test")):
            assert not blocks[a] & blocks[b]

    def test_no_split_is_dominated_by_one_scaffold(self):
        """The D-020 defect, asserted against directly."""
        from mol2pat.standardize import murcko_scaffold

        for name, part in self._parts().items():
            if name == "train":
                continue  # train is where oversized groups are sent on purpose
            scaffolds = pd.Series([murcko_scaffold(s) for s in part["smiles"]])
            assert scaffolds.value_counts().max() / len(part) < 0.20
            assert scaffolds.nunique() > 0.5 * len(part)

    def test_clearance_medians_are_in_l_h_kg(self):
        """I-5: the same 0.06 slip check test_splits.py makes on v1."""
        for part in self._parts().values():
            assert -1.2 < np.median(part["cl_log10"]) < 0.2

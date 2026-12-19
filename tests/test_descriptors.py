"""RDKit descriptors as an optional feature block.

The risk here is not that descriptors fail to help - it is that they are
computed differently at fit time and predict time, which would corrupt
predictions silently.
"""
import numpy as np
import pytest

pd = pytest.importorskip("pandas")

from mol2pat.predict import (  # noqa: E402
    FINGERPRINT_BITS,
    choose_descriptors,
    featurise,
    rdkit_descriptors,
)

SMILES = ["CCO", "c1ccccc1", "CC(=O)Nc1ccc(O)cc1", "CN1C(=O)CN=C(c2ccccc2)c2cc(Cl)ccc21"]


def test_descriptors_are_returned_in_the_order_asked_for():
    """The bundle stores names; the model stores column positions. If the
    order drifts between fitting and predicting, every prediction is wrong
    and nothing raises."""
    names = ["MolWt", "TPSA", "MolLogP"]
    values, used = rdkit_descriptors("CCO", names)
    assert used == names
    reversed_values, _ = rdkit_descriptors("CCO", names[::-1])
    np.testing.assert_allclose(values, reversed_values[::-1])


def test_unparseable_smiles_give_no_descriptors():
    values, _ = rdkit_descriptors("not a molecule")
    assert values is None


def test_chosen_columns_are_finite_and_varying():
    chosen = choose_descriptors(SMILES)
    assert chosen, "no descriptors survived selection"
    for name in chosen:
        column = np.array([rdkit_descriptors(s, [name])[0][0] for s in SMILES])
        assert np.isfinite(column).all()
        assert column.std() > 0


def test_featurise_appends_descriptors_after_the_fingerprint():
    chosen = choose_descriptors(SMILES)
    plain, _ = featurise(SMILES)
    with_desc, _ = featurise(SMILES, chosen)

    assert plain.shape[1] == FINGERPRINT_BITS
    assert with_desc.shape[1] == FINGERPRINT_BITS + len(chosen)
    # The fingerprint block must be untouched, so a model fitted without
    # descriptors keeps meaning the same thing.
    np.testing.assert_array_equal(with_desc[:, :FINGERPRINT_BITS], plain)


def test_featurise_without_names_is_the_old_behaviour():
    """Bundles fitted before descriptors existed pass an empty list."""
    a, _ = featurise(SMILES)
    b, _ = featurise(SMILES, [])
    np.testing.assert_array_equal(a, b)

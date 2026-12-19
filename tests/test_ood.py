"""The out-of-distribution study behind trap T-8.

The study's conclusion rests on a similarity measure, so that measure is
what needs pinning: a wrong Tanimoto would produce a confident null result
for the wrong reason.
"""
import importlib.util
import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

_spec = importlib.util.spec_from_file_location(
    "ood", ROOT / "scripts" / "15_ood_degradation.py"
)
ood = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ood)


def test_identical_fingerprints_are_similarity_one():
    bits = np.array([[1, 0, 1, 1], [0, 1, 1, 0]])
    np.testing.assert_allclose(ood.nearest_tanimoto(bits, bits), [1.0, 1.0])


def test_disjoint_fingerprints_are_similarity_zero():
    query = np.array([[1, 1, 0, 0]])
    reference = np.array([[0, 0, 1, 1]])
    np.testing.assert_allclose(ood.nearest_tanimoto(query, reference), [0.0])


def test_matches_the_textbook_tanimoto():
    """|A and B| / |A or B|, computed by hand."""
    query = np.array([[1, 1, 1, 0]])          # three bits
    reference = np.array([[1, 1, 0, 1]])      # three bits, two shared
    # intersection 2, union 3 + 3 - 2 = 4
    np.testing.assert_allclose(ood.nearest_tanimoto(query, reference), [0.5])


def test_it_takes_the_nearest_not_the_average():
    """Applicability domain is about the closest known compound. Averaging
    would make a compound next to one training example look unfamiliar
    because the rest of the set is far away."""
    query = np.array([[1, 1, 1, 0]])
    reference = np.array([
        [0, 0, 0, 1],      # nothing in common
        [1, 1, 1, 0],      # identical
    ])
    np.testing.assert_allclose(ood.nearest_tanimoto(query, reference), [1.0])


@pytest.mark.skipif(
    not (ROOT / "studies" / "ood_degradation" / "error_predictors.csv").exists(),
    reason="study not run yet",
)
def test_the_committed_null_result_still_holds():
    """Guards the write-up: it claims structural similarity carries no
    signal while the ensemble spread does. If a rerun changes that, the
    prose is wrong and this should fail rather than go unnoticed."""
    import pandas as pd

    row = pd.read_csv(
        ROOT / "studies" / "ood_degradation" / "error_predictors.csv"
    ).iloc[0]
    assert abs(row["tanimoto_to_train"]) < 0.15
    assert abs(row["tanimoto_to_calib"]) < 0.15
    assert row["ensemble_spread"] > 0.2

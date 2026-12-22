"""The cross-split note in scripts/06_check_profiles.py.

It used to ASSERT that compounds missing from the other split's test set
were "training or calibration compounds there", without looking. A compound
simply absent from the other split got the same sentence and it was false.
Found by running the checker on the first real profile (D-047).
"""
import importlib.util
import io
import contextlib
from pathlib import Path

import pandas as pd
import pytest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "check_profiles", ROOT / "scripts" / "06_check_profiles.py"
)
mod = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(mod)


def _splits(root: Path, train, calib, test) -> Path:
    root.mkdir(parents=True, exist_ok=True)
    for name, keys in (("train", train), ("calib", calib), ("test", test)):
        pd.DataFrame({"inchikey": keys, "smiles": ["C"] * len(keys),
                      "cl_log10": [0.0] * len(keys),
                      "vdss_log10": [0.0] * len(keys),
                      "source": ["x"] * len(keys)}).to_csv(root / f"{name}.csv", index=False)
    return root


def _note(tmp_path, profile_keys, other_train, other_calib, other_test, monkeypatch):
    here = _splits(tmp_path / "here", ["H1"], ["H2"], profile_keys)
    other = _splits(tmp_path / "other", other_train, other_calib, other_test)
    monkeypatch.setattr(mod, "SPLITS", other)
    monkeypatch.setattr(mod, "SPLITS_BALANCED", here)
    monkeypatch.setattr(mod, "SPLITS_OF_RECORD", here)
    profile = tmp_path / "p.csv"
    pd.DataFrame({"inchikey": profile_keys}).to_csv(profile, index=False)
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        mod.survival_note(profile, here)
    return buf.getvalue()


def test_a_training_compound_elsewhere_is_named_as_training(tmp_path, monkeypatch):
    """Midazolam's real case: v1 train, v2 test."""
    out = _note(tmp_path, ["M1"], ["M1"], [], [], monkeypatch)
    assert "1 train" in out
    assert "leaked" in out


def test_a_compound_absent_elsewhere_is_not_called_a_training_compound(tmp_path, monkeypatch):
    """The bug: absence was reported as training or calibration membership."""
    out = _note(tmp_path, ["M1"], ["OTHER"], ["OTHER2"], [], monkeypatch)
    assert "absent from it entirely" in out
    assert "1 train" not in out


def test_full_survival_says_nothing(tmp_path, monkeypatch):
    out = _note(tmp_path, ["M1"], [], [], ["M1"], monkeypatch)
    assert out.strip() == ""

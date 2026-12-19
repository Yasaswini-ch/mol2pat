"""The profile contract, and the checks that guard it.

The validator lives in scripts/06_check_profiles.py; these tests pin its
behaviour so a future edit cannot quietly stop catching a trap.
"""
import importlib.util
from pathlib import Path

import pytest

pd = pytest.importorskip("pandas")

from mol2pat.data import PROFILES, SPLITS, SPLITS_OF_RECORD  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
EXAMPLE = PROFILES / "example_phenacetin.csv"
COLUMNS = ["inchikey", "name", "time_h", "conc_ng_ml", "dose_mg_kg", "infusion_min", "source"]


def _checker():
    path = ROOT / "scripts" / "06_check_profiles.py"
    spec = importlib.util.spec_from_file_location("check_profiles", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.check


def _write(tmp_path, rows):
    path = tmp_path / "profiles.csv"
    pd.DataFrame(rows, columns=COLUMNS).to_csv(path, index=False)
    return path


def _row(**kw):
    base = dict(
        inchikey="CPJSUEIXXCENMM-UHFFFAOYSA-N",
        name="Phenacetin",
        time_h=0.0,
        conc_ng_ml=1000.0,
        dose_mg_kg=3.6,
        infusion_min=0.0,
        source="PMID 1233222",
    )
    base.update(kw)
    return base


def test_template_matches_the_contract():
    template = pd.read_csv(PROFILES / "TEMPLATE.csv")
    assert list(template.columns) == COLUMNS
    assert len(template) == 0


def test_worked_example_passes_cleanly():
    """Checked against v1, which is the split it was curated for.

    Phenacetin is in v1 test and in v2 TRAIN, so the example is a valid
    demonstration of the format and NOT a compound that may go into
    profiles.csv now that v2 is the split of record (D-026). The checker
    refuses it against v2, which is the behaviour we want.
    """
    errors, warnings = _checker()(EXAMPLE, SPLITS)
    assert errors == []
    assert warnings == []


def test_worked_example_only_uses_test_split_compounds():
    example = pd.read_csv(EXAMPLE)
    allowed = set(pd.read_csv(SPLITS / "test.csv")["inchikey"])
    assert set(example["inchikey"]) <= allowed


def test_a_rising_curve_is_flagged(tmp_path):
    """The metabolite trap: an IV curve falls from its first point."""
    rows = [
        _row(time_h=0.25, conc_ng_ml=1000.0),
        _row(time_h=1.0, conc_ng_ml=2000.0),
        _row(time_h=2.0, conc_ng_ml=1500.0),
        _row(time_h=4.0, conc_ng_ml=400.0),
    ]
    _, warnings = _checker()(_write(tmp_path, rows))
    assert any("peak is at" in w for w in warnings)


def test_an_infusion_may_peak_after_time_zero(tmp_path):
    """Same shape, but declared as an infusion, is legitimate."""
    rows = [
        _row(time_h=0.25, conc_ng_ml=1000.0, infusion_min=60),
        _row(time_h=1.0, conc_ng_ml=2000.0, infusion_min=60),
        _row(time_h=2.0, conc_ng_ml=1500.0, infusion_min=60),
        _row(time_h=4.0, conc_ng_ml=400.0, infusion_min=60),
    ]
    _, warnings = _checker()(_write(tmp_path, rows))
    assert not any("peak is at" in w for w in warnings)


def test_compounds_outside_the_test_split_are_an_error(tmp_path):
    train_key = pd.read_csv(SPLITS_OF_RECORD / "train.csv")["inchikey"].iloc[0]
    rows = [
        _row(inchikey=train_key, time_h=t, conc_ng_ml=c)
        for t, c in ((0.25, 2000.0), (1.0, 900.0), (2.0, 400.0), (4.0, 100.0))
    ]
    errors, _ = _checker()(_write(tmp_path, rows))
    assert any("not in test.csv" in e for e in errors)


def test_the_worked_example_is_refused_against_the_adopted_split():
    """The example's compound became a training compound when v2 was
    adopted. Anyone copying it into profiles.csv must be stopped."""
    errors, _ = _checker()(EXAMPLE, SPLITS_OF_RECORD)
    assert any("breaks I-3" in e for e in errors)


def test_too_few_points_is_an_error(tmp_path):
    rows = [_row(time_h=t, conc_ng_ml=c) for t, c in ((0.25, 2000.0), (1.0, 500.0))]
    errors, _ = _checker()(_write(tmp_path, rows))
    assert any("points" in e for e in errors)


def test_real_profiles_file_is_valid_when_it_exists():
    """Runs for real once Track B has curated profiles.csv."""
    path = PROFILES / "profiles.csv"
    if not path.exists():
        pytest.skip("profiles.csv not curated yet - Track B deliverable")
    errors, _ = _checker()(path)
    assert errors == []

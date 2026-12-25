"""What `provenance()` counts as dirty.

The flag decides whether a study's numbers are reportable at all, so the
exact git invocation matters. These tests capture the command rather than
building throwaway repositories: what can go wrong here is asking git the
wrong question, not git answering it wrongly.
"""
import importlib.util
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture(scope="module")
def report():
    sys.path.insert(0, str(ROOT / "scripts"))
    spec = importlib.util.spec_from_file_location("_report", ROOT / "scripts" / "_report.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture
def calls(report, monkeypatch):
    """Record the git commands and report a clean tree."""
    seen = []

    class Result:
        def __init__(self, out): self.stdout = out

    def fake_run(cmd, **kwargs):
        seen.append(cmd)
        return Result("abc1234\n" if "rev-parse" in cmd else "")

    monkeypatch.setattr(report.subprocess, "run", fake_run)
    return seen


def status_of(calls):
    return next(c for c in calls if "status" in c)


def test_the_default_checks_the_whole_tree(report, calls):
    """Not opting in must not loosen anything."""
    report.provenance()
    assert "." in status_of(calls)


def test_declared_inputs_replace_the_whole_tree(report, calls):
    report.provenance(depends_on=("src/mol2pat", "scripts/x.py"))
    cmd = status_of(calls)
    assert "src/mol2pat" in cmd and "scripts/x.py" in cmd
    assert "." not in cmd, "a declared set must not also sweep the tree"


def test_generated_output_is_excluded_either_way(report, calls):
    """A study writing its own output must not mark itself dirty."""
    report.provenance(depends_on=("src/mol2pat",))
    cmd = status_of(calls)
    for d in report.GENERATED:
        assert f":(exclude){d}" in cmd


def test_a_clean_input_set_reports_clean(report, calls):
    _, dirty = report.provenance(depends_on=("src/mol2pat",))
    assert dirty is False


def test_a_dirty_input_set_reports_dirty(report, monkeypatch):
    class Result:
        def __init__(self, out): self.stdout = out

    def fake_run(cmd, **kwargs):
        return Result("abc1234\n" if "rev-parse" in cmd else " M src/mol2pat/predict.py\n")

    monkeypatch.setattr(report.subprocess, "run", fake_run)
    _, dirty = report.provenance(depends_on=("src/mol2pat",))
    assert dirty is True


def test_the_commit_is_still_the_whole_snapshot(report, calls):
    """Narrowing the dirty check must not narrow the hash."""
    commit, _ = report.provenance(depends_on=("src/mol2pat",))
    assert commit == "abc1234"
    assert ["git", "rev-parse", "--short", "HEAD"] in calls


def test_the_three_curve_study_declares_its_own_script(report):
    """A study that leaves its own code out of its input set would report
    clean while being edited. That is the one omission guaranteed to lie."""
    spec = importlib.util.spec_from_file_location(
        "three_curves", ROOT / "scripts" / "26_three_curves.py")
    module = importlib.util.module_from_spec(spec)
    sys.path.insert(0, str(ROOT / "src"))
    spec.loader.exec_module(module)
    assert "scripts/26_three_curves.py" in module.DEPENDS_ON
    assert "src/mol2pat" in module.DEPENDS_ON
    assert module.MODEL in module.DEPENDS_ON

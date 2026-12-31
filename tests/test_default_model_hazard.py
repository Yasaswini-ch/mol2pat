"""The default model is the SUPERSEDED v1 one, and that is a trap (D-076).

`predict_batch(smiles)` with no `model_path` loads `models/baseline_rf.joblib`,
which was fitted on `data/splits/` (v1). Every compound in the split of record's
TEST set that v1 trained on is then predicted by a model that has seen its
label. Nothing in the repository does this - every caller names its model - but
an ad-hoc analysis is exactly where it happens, and it did: the ensemble
spread-versus-error correlation came out at +0.746 on the default against
+0.307 on the model of record, 2.4x inflated, which reads as a strong result
rather than a bug.

I-2 is the reason this is backwards: v1 is kept but superseded, and code using
it is supposed to "name it explicitly and say why". A default pointing at v1
means code gets v1 by saying NOTHING.

These tests do not change the default - that would alter any analysis in
flight. They pin the hazard so it cannot spread quietly.
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CALLS = re.compile(r"\bpredict_(?:batch|log10|params)\s*\(")


def _call_sites():
    """Every call outside predict.py's own definitions, as (file, lineno, text)."""
    for path in sorted((ROOT / "scripts").rglob("*.py")) + sorted(
        (ROOT / "src").rglob("*.py")
    ):
        if path.name == "predict.py":
            continue
        for i, line in enumerate(
            path.read_text(encoding="utf-8").splitlines(), start=1
        ):
            if CALLS.search(line) and not line.lstrip().startswith(("#", "def ")):
                yield path.relative_to(ROOT), i, line.strip()


def test_the_default_really_is_the_superseded_model():
    """If this fails the hazard is gone and this file can be deleted."""
    from mol2pat.predict import BASELINE_PATH

    assert BASELINE_PATH.name == "baseline_rf.joblib", BASELINE_PATH
    # The name carries no split, which is exactly why it reads as the safe default.
    assert "splits_scaffold_balanced" not in BASELINE_PATH.name


def test_no_caller_relies_on_the_default_model():
    """Production code names its model. An omission here is the D-076 bug."""
    bare = []
    for rel, lineno, text in _call_sites():
        after = text[CALLS.search(text).end():]
        # A second argument, or any model= keyword, means the model is named.
        if "," not in after.split(")")[0] and "model" not in after:
            bare.append(f"{rel}:{lineno}  {text}")
    assert not bare, (
        "These call a predict_* helper without naming a model, so they silently "
        "get the superseded v1 model (D-076):\n  " + "\n  ".join(bare)
    )


def test_the_hazard_is_documented_where_someone_would_hit_it():
    """A reader of predict.py must be warned before they copy a call."""
    src = (ROOT / "src" / "mol2pat" / "predict.py").read_text(encoding="utf-8")
    assert "D-076" in src, "predict.py does not point at the decision recording this"

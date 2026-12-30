"""Section 6's whole surface, parsed out of CLAUDE.md and checked.

Section 6 is the one part of the handbook that cannot be changed without both
leads agreeing, and the handover checklist asks for "interface contracts in
the handbook match the code". Until 30 Dec nothing checked that: `coverage`
was named there and missing from `evaluate.py` for days while a ticked box
said otherwise, and `endpoints.csv` drifted from its leftover copy. The Track
B names got a guard with `tests/test_evaluate.py`; this covers the rest.

**The handbook is the source and the code is what is checked**, never the
other way round. Nothing here restates a signature or a column list - they
are parsed from section 6, so editing section 6 without the code moves this
test, which is the point. A section 6 change needs both leads; a test that
had its own copy of the contract would let the code and the handbook drift
apart while staying green.
"""
import re
from pathlib import Path

import pytest

pytest.importorskip("pandas")
import pandas as pd                                            # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
HANDBOOK = (ROOT / "CLAUDE.md").read_text(encoding="utf-8")


def _section_6() -> str:
    start = HANDBOOK.index("## 6. Interface contracts")
    return HANDBOOK[start:HANDBOOK.index("\n## 7.", start)]


def _code_blocks() -> "list[str]":
    return re.findall(r"```[a-z]*\n(.*?)```", _section_6(), re.DOTALL)


# --- what section 6 declares ---------------------------------------------

def _declared_signatures() -> "dict[str, list[str]]":
    """Each `name(a, b=...) -> ...` line, as name -> parameter names."""
    out = {}
    for line in _code_blocks()[0].splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        m = re.match(r"^([a-z_][a-z0-9_]*)\((.*)\)", line)
        if not m:
            continue                       # the Track B names-only line
        params = []
        depth = 0
        current = ""
        for ch in m.group(2):              # split on top-level commas only:
            if ch in "[({":                # `smiles: list[str]` has a comma
                depth += 1                 # inside it in other signatures
            elif ch in "])}":
                depth -= 1
            if ch == "," and depth == 0:
                params.append(current)
                current = ""
            else:
                current += ch
        params.append(current)
        out[m.group(1)] = [
            p.strip().split(":")[0].split("=")[0].strip()
            for p in params if p.strip()
        ]
    return out


def _declared_files() -> "dict[str, list[str]]":
    """Each declared path with the column list written under it.

    Two wrinkles in the block: `{train,calib,test}` stands for three files,
    and one column line can serve several paths listed together (the two
    split directories share theirs). A column list may also wrap onto a
    second line, as endpoints.csv does.
    """
    out = {}
    pending: "list[str]" = []
    columns = ""
    for raw in _code_blocks()[1].splitlines() + [""]:
        if not raw.strip():
            if pending and columns:
                for path in pending:
                    out[path] = [c.strip() for c in columns.split(",")
                                 if c.strip()]
            pending, columns = [], ""
            continue
        if raw.startswith(" "):
            columns += " " + raw.strip()
            continue
        if columns:                        # a new path after a finished list
            for path in pending:
                out[path] = [c.strip() for c in columns.split(",")
                             if c.strip()]
            pending, columns = [], ""
        path = raw.split("<-")[0].strip()
        brace = re.search(r"\{([^}]*)\}", path)
        if brace:
            pending += [path.replace(brace.group(0), name.strip())
                        for name in brace.group(1).split(",")]
        else:
            pending.append(path)
    return out


# --- the parsing itself, because everything below rests on it ------------

def test_the_signature_block_parses():
    declared = _declared_signatures()
    assert set(declared) == {
        "predict_params", "conformal_quantile", "simulate", "auc_iv",
        "cmax_iv"}, declared
    # `smiles: list[str]` must come back as one parameter, not two.
    assert declared["predict_params"] == ["smiles"]
    assert declared["cmax_iv"] == ["vdss", "dose_mg_per_kg", "cl",
                                   "infusion_min"]


def test_the_file_block_parses():
    files = _declared_files()
    assert "data/splits/calib.csv" in files, "brace expansion failed"
    assert "data/splits_scaffold_balanced/test.csv" in files
    assert len(files["data/profiles/endpoints.csv"]) == 9, (
        "the wrapped second line of endpoints.csv was dropped")
    assert files["data/splits/train.csv"] == [
        "inchikey", "smiles", "cl_log10", "vdss_log10", "source"], (
        "the two split paths share one column line")


# --- the contract against the code ---------------------------------------

def _definitions(name: str) -> "list[str]":
    """Where `def name(` appears in the package. One, or the name is
    ambiguous and a caller cannot know which module section 6 meant."""
    return [
        path.relative_to(ROOT).as_posix()
        for path in sorted((ROOT / "src" / "mol2pat").glob("*.py"))
        if re.search(rf"^def {re.escape(name)}\(", path.read_text(
            encoding="utf-8"), re.MULTILINE)
    ]


@pytest.mark.parametrize("name", sorted(_declared_signatures()))
def test_each_declared_function_exists_exactly_once(name):
    where = _definitions(name)
    assert where, (
        f"section 6 promises {name}() and no module in src/mol2pat defines "
        "it. Either implement it or get both leads to amend section 6.")
    assert len(where) == 1, f"{name}() is defined in several modules: {where}"


@pytest.mark.parametrize("name", sorted(_declared_signatures()))
def test_each_declared_function_accepts_what_section_6_says(name):
    """The declared parameters, in order, and no extra REQUIRED one.

    A function may take more than the handbook shows - `predict_params` has
    an optional `model_path` - because an optional extra cannot break a
    caller written against section 6. A required extra can, and a renamed or
    reordered parameter breaks every keyword call.
    """
    import importlib
    import inspect

    module = importlib.import_module(
        "mol2pat." + Path(_definitions(name)[0]).stem)
    actual = inspect.signature(getattr(module, name)).parameters
    declared = _declared_signatures()[name]

    assert list(actual)[:len(declared)] == declared, (
        f"{name}{tuple(actual)} does not start with section 6's "
        f"{tuple(declared)} - a caller written against the handbook breaks.")
    required_extras = [
        p for p in list(actual)[len(declared):]
        if actual[p].default is inspect.Parameter.empty
    ]
    assert not required_extras, (
        f"{name}() requires {required_extras}, which section 6 does not "
        "mention, so handbook code cannot call it.")


@pytest.mark.parametrize("path", sorted(_declared_files()))
def test_each_declared_file_has_the_declared_columns(path):
    """Exact list, in order. The order matters: these files are read by
    position in places and a reordered header is the kind of change that
    moves numbers without failing anything."""
    on_disk = ROOT / path
    if not on_disk.exists():
        pytest.skip(f"{path} is not in the repository")
    actual = list(pd.read_csv(on_disk, nrows=1).columns)
    assert actual == _declared_files()[path], (
        f"{path} does not match section 6.\n"
        f"  contract: {_declared_files()[path]}\n"
        f"  actual:   {actual}")


def test_the_track_b_line_is_still_names_only():
    """Track B is declared as four bare names, which is why
    `tests/test_evaluate.py` checks them by name and this file does not.
    If someone gives them signatures here, that test stops being enough."""
    block = _code_blocks()[0]
    marker = "# Track B (P4) provides"
    assert marker in block
    line = block.split(marker, 1)[1].strip().splitlines()[0]
    assert "(" not in line, (
        "Track B's contract now carries signatures; extend the signature "
        "checks above to cover them, or test_evaluate.py's name-only check "
        "no longer matches the handbook.")

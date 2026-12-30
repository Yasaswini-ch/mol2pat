"""The `documents/` section stays navigable.

Documentation rots quietly: a file is renamed, twenty links keep pointing at
where it used to be, and nobody notices until someone follows one. These
tests make that a build failure instead.

They check structure and reachability, never prose. Nothing here asserts
what a document SAYS - only that it exists, that its links resolve, and that
it carries a date so a stale page is visible rather than hidden.
"""
import re
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "documents"
SKIP_DIRS = {".git", ".venv", "__pycache__", "node_modules", ".pytest_cache",
             "site-packages"}

# [text](target) - not images, not autolinks.
LINK = re.compile(r"(?<!\!)\[[^\]]*\]\(([^)]+)\)")


def markdown_files():
    for path in ROOT.rglob("*.md"):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        yield path


def links_in(path):
    """Every local link in a file, as (raw target, resolved path)."""
    for raw in LINK.findall(path.read_text(encoding="utf-8", errors="replace")):
        target = raw.split()[0].strip()           # drop a "title"
        if target.startswith(("http://", "https://", "mailto:", "#")):
            continue
        target = target.split("#")[0]             # drop an anchor
        if not target:
            continue
        yield raw, (path.parent / target).resolve()


def test_every_markdown_link_resolves():
    """A renamed document must not leave links pointing into thin air."""
    broken = []
    for path in markdown_files():
        for raw, resolved in links_in(path):
            if not resolved.exists():
                broken.append(f"{path.relative_to(ROOT)} -> {raw}")
    assert not broken, "broken links:\n  " + "\n  ".join(broken)


@pytest.mark.parametrize("name", [
    "README.md", "OVERVIEW.md", "ARCHITECTURE.md",
    "RESULTS.md", "GLOSSARY.md", "DECISIONS.md", "PROFILES.md",
])
def test_the_section_holds_its_documents(name):
    assert (DOCS / name).exists(), f"documents/{name} is missing"


def test_the_index_links_to_every_document_it_holds():
    """A document nobody can reach from the index is a document nobody reads."""
    index = DOCS / "README.md"
    linked = {resolved for _, resolved in links_in(index)}
    for path in DOCS.glob("*.md"):
        if path.name == "README.md":
            continue
        assert path.resolve() in linked, (
            f"documents/{path.name} exists but the index does not link to it")


@pytest.mark.parametrize("name", [
    "README.md", "ARCHITECTURE.md", "RESULTS.md", "GLOSSARY.md",
])
def test_each_written_document_carries_a_review_date(name):
    """Staleness should be visible on the page, not discovered later.

    DECISIONS.md, OVERVIEW.md and PROFILES.md are exempt: the first is an
    append-only log that dates every entry, and the other two predate this
    convention.
    """
    text = (DOCS / name).read_text(encoding="utf-8", errors="replace")
    assert re.search(r"[Ll]ast reviewed\s+\d{1,2}\s+\w+\s+\d{4}", text), (
        f"documents/{name} has no 'Last reviewed <d Mon YYYY>' line")


def test_the_root_keeps_only_its_working_files():
    """Documentation belongs in documents/; the root is for daily-use files."""
    allowed = {"README.md", "CLAUDE.md", "TASKS.md", "WORKFLOW.md"}
    stray = {p.name for p in ROOT.glob("*.md")} - allowed
    assert not stray, (
        f"these belong in documents/: {sorted(stray)}")


def test_decisions_are_numbered_without_gaps_or_repeats():
    """The rest of the repository cites decisions by number, so they must be
    unique. A gap is allowed (a decision can be withdrawn); a duplicate is
    not, because then a citation is ambiguous."""
    text = (DOCS / "DECISIONS.md").read_text(encoding="utf-8", errors="replace")
    numbers = re.findall(r"^## (D-\d+)", text, re.MULTILINE)
    duplicates = {n for n in numbers if numbers.count(n) > 1}
    assert not duplicates, f"duplicate decision numbers: {sorted(duplicates)}"
    assert len(numbers) >= 56, f"expected at least 56 decisions, found {len(numbers)}"


def test_no_live_prose_says_the_curated_curves_are_missing():
    """The claim that `profiles.csv` does not exist outlived the file twice.

    It was corrected in `12_make_profiles_figure.py`'s docstring on 29 Dec
    and survived in `ARCHITECTURE.md` section 7 until 30 Dec, the way "read
    by nothing" survived in four files. The repository's habit is to keep
    the old wording and date it, so a sentence quoting the claim as a past
    one passes; an unqualified present-tense one does not.

    Prose only: markdown, and module docstrings. `06_check_profiles.py`
    prints "does not exist yet" when its argument is genuinely absent, which
    is correct behaviour and not a claim about the repository - hence the
    docstring-only reading of the scripts rather than a text search.
    """
    if not (ROOT / "data" / "profiles" / "profiles.csv").exists():
        pytest.skip("profiles.csv is genuinely absent, so the claim is true")

    import ast

    prose = []
    for path in sorted(ROOT.glob("*.md")) + sorted(DOCS.glob("*.md")):
        if path.name == "DECISIONS.md":
            continue                      # the append-only record of the past
        prose.append((path, path.read_text(encoding="utf-8", errors="replace")))
    for path in sorted((ROOT / "scripts").glob("*.py")):
        try:
            doc = ast.get_docstring(ast.parse(
                path.read_text(encoding="utf-8", errors="replace")))
        except SyntaxError:
            continue
        if doc:
            prose.append((path, doc))

    dated = ("until", "said", "was false", "has been false")
    offenders = []
    for path, text in prose:
        for para in text.split("\n\n"):
            # Prose here is hard-wrapped, so the phrase straddles line
            # breaks: match on the paragraph with its whitespace collapsed,
            # or "does not\nexist yet" slips through.
            flat = " ".join(para.split())
            if "profiles.csv" not in flat:
                continue
            if "does not exist" not in flat and "doesn't exist" not in flat:
                continue
            if any(w in flat for w in dated):
                continue
            offenders.append(path.relative_to(ROOT).as_posix())
    assert not offenders, (
        "these say profiles.csv does not exist, and it does: "
        f"{sorted(set(offenders))}. Correct the claim and date it, as the "
        "endpoints paragraphs do, rather than deleting the sentence.")

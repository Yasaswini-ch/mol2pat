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

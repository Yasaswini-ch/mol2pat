"""Rank the curation candidates by how reachable their IV papers are.

Four automated routes are closed (D-017, D-042, D-044, D-045), so curation
means pulling PDFs and digitising figures by hand. That makes the order you
work in the only remaining lever: forty reachable compounds beat eighty-six
in an arbitrary order.

Three signals, each measured rather than guessed:

- **`iv_papers`** - PubMed records for the drug with intravenous
  pharmacokinetics in humans, matched in title/abstract. **Many of these 86
  are oral-only drugs whose IV data came from a one-off absolute-bioavailability
  study, or does not exist at all**; a count near zero says so, and that is the
  single most useful thing this script reports.
- **`free_papers`** - the subset of those with free full text. These can be
  read without institutional access, so they are where a curator starts.

The first draft of this script counted PMC's open-access subset with a loose
query and got 1290 for trametinib against 4 in PubMed - it was matching every
paper that *mentioned* the drug, including in citations, and trametinib is
oral-only. Both queries are now title/abstract-scoped and require an IV term.
- **`half_life_h`** - from the frozen split. This is a *feasibility* signal,
  not a popularity one, and it cuts both ways. Below ~0.5 h a usable curve
  needs minute-by-minute early sampling that older papers rarely report.
  Above ~100 h it needs a study running for weeks, which is rarer still and
  often truncated before the terminal phase - and a truncated tail is trap
  T-2, not a curve.

The score is deliberately crude. It orders the queue; it does not decide
anything. A compound scoring badly is not excluded - `documents/PROFILES.md` governs
what may be curated, and that is still membership of the test split.

Usage:
    python scripts/19_rank_curation_targets.py              # score and write
    python scripts/19_rank_curation_targets.py --limit 10   # try a few first
"""
from __future__ import annotations

import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
WORKSHEET = ROOT / "data" / "profiles" / "CURATION_WORKSHEET.csv"
EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
UA = {"User-Agent": "mol2pat-research/1.0"}

# NCBI asks for no more than three requests a second without an API key.
PAUSE_S = 0.4

EASY_HALF_LIFE_H = (0.5, 100.0)


def _count(db: str, term: str) -> int:
    url = (f"{EUTILS}/esearch.fcgi?db={db}&retmax=0&retmode=json"
           f"&term={urllib.parse.quote(term)}")
    request = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(request, timeout=90) as response:
        payload = json.loads(response.read().decode("utf-8", "replace"))
    return int(payload["esearchresult"]["count"])


# Names our interim file spells in a way PubMed does not index. A phrase
# search on a misspelling returns zero, which reads as "no IV study exists"
# and is wrong: "Isoniazide" scored 0, while isoniazid has 16 IV papers and
# 4 free. Any compound scoring zero is suspect until its name is checked.
ALIASES = {
    "isoniazide": "isoniazid",
}


def search_name(name: str) -> str:
    """The drug name as a query: drop our parenthetical synonyms."""
    bare = re.sub(r"\s*\(.*?\)", "", str(name)).strip()
    return ALIASES.get(bare.lower(), bare)


def iv_pk_query(name: str) -> str:
    """Title/abstract scoped, human, and explicitly intravenous.

    Unscoped terms match reference lists and drug-class reviews, which is how
    an oral-only drug scored 1290. "i.v." is included because older
    pharmacology papers rarely spell it out.
    """
    drug = search_name(name)
    return (f'"{drug}"[tiab] AND pharmacokinetic*[tiab] AND humans[MeSH] '
            f'AND (intravenous[tiab] OR "i.v."[tiab])')


def counts_for(name: str) -> tuple[int, int]:
    base = iv_pk_query(name)
    iv_papers = _count("pubmed", base)
    time.sleep(PAUSE_S)
    free_papers = _count("pubmed", f"{base} AND free full text[sb]")
    time.sleep(PAUSE_S)
    return iv_papers, free_papers


def feasibility(half_life_h: float) -> float:
    """1.0 inside the practical sampling band, tapering outside it."""
    low, high = EASY_HALF_LIFE_H
    if low <= half_life_h <= high:
        return 1.0
    if half_life_h < low:
        return max(0.2, half_life_h / low)
    return max(0.2, high / half_life_h)


def score(iv_papers: int, free_papers: int, half_life_h: float) -> float:
    """Free full text dominates; total IV literature breaks ties.

    A compound with no IV paper at all scores zero however convenient its
    half-life, because there is nothing to digitise.
    """
    import math
    if iv_papers <= 0:
        return 0.0
    reachable = 3.0 * math.log1p(free_papers) + 1.0 * math.log1p(iv_papers)
    return round(reachable * feasibility(half_life_h), 2)


def main() -> None:
    sheet = pd.read_csv(WORKSHEET)
    if "--limit" in sys.argv:
        sheet = sheet.head(int(sys.argv[sys.argv.index("--limit") + 1]))

    rows = []
    for i, record in enumerate(sheet.itertuples(), start=1):
        try:
            iv_papers, free_papers = counts_for(record.name)
        except Exception as exc:                      # network, not logic
            print(f"  ! {record.name}: {exc}", file=sys.stderr)
            iv_papers, free_papers = -1, -1
        rows.append({
            "name": record.name,
            "inchikey": record.inchikey,
            "iv_papers": iv_papers,
            "free_papers": free_papers,
            "half_life_h": record.expected_t_half_h,
            "expected_c0_ng_ml_at_1mgkg": record.expected_c0_ng_ml_at_1mgkg,
            "score": score(max(iv_papers, 0), max(free_papers, 0),
                           record.expected_t_half_h),
        })
        print(f"  [{i:>2}/{len(sheet)}] {record.name:34} "
              f"iv={iv_papers:<5} free={free_papers}")

    ranked = pd.DataFrame(rows).sort_values("score", ascending=False)
    ranked.insert(0, "rank", range(1, len(ranked) + 1))
    out = ROOT / "data" / "profiles" / "CURATION_RANKED.csv"
    ranked.to_csv(out, index=False)
    print(f"\nwrote {out.relative_to(ROOT)}  ({len(ranked)} compounds)")
    print(ranked.head(15).to_string(index=False))


if __name__ == "__main__":
    main()

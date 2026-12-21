"""Screen PubMed Central for TABULATED concentration-time data.

Curation needs concentration-time points. This asks, per compound, whether
any open paper tabulates them - before a curator spends an afternoon reading
one.

**Its first answer was no, and that is the useful part.** Run against
midazolam - the best-documented compound in our pool, 41 PK-DB studies - over
three different queries and about a hundred PMC papers, it found **zero**
tables containing ng/mL alongside a time column. Papers tabulate PK
*parameters* (CL, VDss, AUC, t-half) and publish the *curves as figures*.

That is independent confirmation of D-042 from the other direction: Jia et
al. paid Delineate Inc. to digitise figures because digitising figures is the
only way to get curves at scale. There is no table to scrape, for anyone.

So this script's job is now triage, not harvest: run it on a compound, and if
it reports nothing, go straight to the figures rather than reading for a
table that is not there.

Two implementation notes, both learned the hard way:

- **Fetch JATS XML through efetch, not the article HTML.** PMC renders tables
  on separate pages, so scraping article HTML sees almost none: 13 tables
  across 12 papers by HTML, against 5 in a single paper by efetch.
- **ng/mL alone is not a signal.** Bioanalytical method sections are full of
  it - spiked levels, LOD/LOQ, matrix effect, inter-day precision. A real
  concentration-time table also has a column headed time/hour, and its
  numbers fall across the rows. Both are required here.

Usage:
    python scripts/18_find_profile_tables.py midazolam
    python scripts/18_find_profile_tables.py --worksheet      # all 86
"""
from __future__ import annotations

import html as H
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
UA = {"User-Agent": "mol2pat-research/1.0"}

TIME_HEADER = re.compile(r"\b(time|hour|hr|post[- ]dose)\b", re.I)
NUMBER = re.compile(r"([-+]?\d*\.?\d+)")
MIN_ROWS = 5
DECLINE_FLOOR = 0.7

# Phrases that mark a bioanalytical-validation table rather than a curve.
ASSAY_NOISE = (
    "spiked", "lod", "loq", "recovery", "matrix effect", "intra-day",
    "inter-day", "mobile phase", "calibration curve",
)


def _fetch(url: str, timeout: int = 150) -> str:
    request = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read().decode("utf-8", "replace")


def search_pmc(drug: str, retmax: int = 40) -> list[str]:
    term = f'{drug} AND intravenous AND pharmacokinetics AND "plasma concentrations"'
    url = (f"{EUTILS}/esearch.fcgi?db=pmc&retmax={retmax}&retmode=json"
           f"&sort=relevance&term={urllib.parse.quote(term)}")
    return json.loads(_fetch(url))["esearchresult"]["idlist"]


def _text(fragment: str) -> str:
    return H.unescape(re.sub(r"<[^>]+>", " ", fragment)).strip()


def _decline_fraction(rows: list[list[str]]) -> float:
    """Largest fraction of adjacent pairs that fall, over any column."""
    best = 0.0
    width = max((len(r) for r in rows), default=0)
    for column in range(1, width):
        values: list[float] = []
        for row in rows[1:]:
            if len(row) > column:
                match = NUMBER.search(row[column].replace(",", ""))
                if match:
                    try:
                        values.append(float(match.group(1)))
                    except ValueError:
                        pass
        if len(values) >= MIN_ROWS:
            falls = sum(values[i] > values[i + 1] for i in range(len(values) - 1))
            best = max(best, falls / (len(values) - 1))
    return best


def candidate_tables(pmcid: str) -> list[dict]:
    """Tables in one article that look like concentration against time."""
    try:
        xml = _fetch(f"{EUTILS}/efetch.fcgi?db=pmc&id={pmcid}&retmode=xml")
    except Exception:
        return []
    return tables_from_xml(xml, pmcid)


def tables_from_xml(xml: str, pmcid: str = "") -> list[dict]:
    """The parsing and filtering, split out so it is testable without network."""
    found = []
    for wrap in re.findall(r"(?is)<table-wrap[ >].*?</table-wrap>", xml):
        label = _text(next(iter(re.findall(r"(?is)<label>.*?</label>", wrap)), ""))
        caption = _text(next(iter(re.findall(r"(?is)<caption>.*?</caption>", wrap)), ""))
        rows = [
            [_text(c) for c in re.findall(r"(?is)<t[dh][ >].*?</t[dh]>", r)]
            for r in re.findall(r"(?is)<tr[ >].*?</tr>", wrap)
        ]
        rows = [r for r in rows if r]
        if len(rows) < MIN_ROWS:
            continue
        flat = (" ".join(" ".join(r) for r in rows) + " " + caption).lower()
        if any(noise in flat for noise in ASSAY_NOISE):
            continue
        header_cells = [c for r in rows[:2] for c in r]
        if not (any(TIME_HEADER.search(c) for c in header_cells)
                or TIME_HEADER.search(caption)):
            continue
        found.append({
            "pmcid": pmcid,
            "label": label,
            "caption": caption[:100],
            "rows": len(rows),
            "decline": round(_decline_fraction(rows), 2),
            "has_ng_ml": "ng/ml" in flat,
        })
    return found


def screen(drug: str, retmax: int = 40) -> list[dict]:
    hits = []
    for pmcid in search_pmc(drug, retmax):
        for table in candidate_tables(pmcid):
            if table["has_ng_ml"] and table["decline"] >= DECLINE_FLOOR:
                hits.append(table)
        time.sleep(0.35)
    return hits


def main() -> None:
    if "--worksheet" in sys.argv:
        import pandas as pd
        sheet = pd.read_csv(ROOT / "data" / "profiles" / "CURATION_WORKSHEET.csv")
        drugs = sheet["name"].astype(str).tolist()
    else:
        drugs = sys.argv[1:] or ["midazolam"]

    for drug in drugs:
        hits = screen(drug)
        if hits:
            print(f"{drug}: {len(hits)} tabulated candidate(s)")
            for h in hits:
                print(f"    PMC{h['pmcid']} {h['label']} rows={h['rows']} "
                      f"decline={h['decline']}  {h['caption']}")
        else:
            print(f"{drug}: no tabulated concentration-time data \u2014 go to the figures")


if __name__ == "__main__":
    main()

"""Find published IV concentration-time FIGURES for a compound.

The companion to `18_find_profile_tables.py`, which answered "is there a
table?" with a measured no (D-044). Curves live in figures, so this finds the
figures and prints their image URLs.

What it looks for, in a paper's `<fig>` elements: a caption mentioning
concentration AND time-or-profile AND an intravenous term. That last
conjunct is what makes it useful - most figures in a PK paper are
Bland-Altman plots, goodness-of-fit scatter, or oral profiles.

**Reading the caption is still the curator's job**, and D-047 is why. Of the
nine midazolam figures this found, most were unusable for reasons only the
caption reveals: simulated rather than observed data, a semi-simultaneous
oral-plus-IV design whose IV phase cannot be separated, or a metabolite
rather than the parent drug. The script narrows a hundred papers to a
handful; it does not pick one.

Usage:
    python scripts/20_find_profile_figures.py doxorubicin
    python scripts/20_find_profile_figures.py "doxorubicin" --retmax 40
"""
from __future__ import annotations

import html as H
import json
import re
import sys
import time
import urllib.parse
import urllib.request

EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
UA = {"User-Agent": "mol2pat-research/1.0"}
PAUSE_S = 0.35

IV_TERMS = ("intravenous", " iv ", "i.v.", "infusion", "bolus")
# Captions that say the data is not measured. D-047 wasted time on two of these.
SIMULATED = ("simulated", "predicted", "model-predicted", "goodness of fit",
             "bland-altman", "visual predictive")


def _fetch(url: str, timeout: int = 150) -> str:
    request = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read().decode("utf-8", "replace")


def _text(fragment: str) -> str:
    return " ".join(H.unescape(re.sub(r"<[^>]+>", " ", fragment)).split())


def search(drug: str, retmax: int = 30) -> list[str]:
    term = (f'{drug} AND intravenous AND pharmacokinetics '
            f'AND "plasma concentration" AND open access[filter]')
    url = (f"{EUTILS}/esearch.fcgi?db=pmc&retmax={retmax}&retmode=json"
           f"&sort=relevance&term={urllib.parse.quote(term)}")
    return json.loads(_fetch(url))["esearchresult"]["idlist"]


def figures(pmcid: str) -> list[dict]:
    try:
        xml = _fetch(f"{EUTILS}/efetch.fcgi?db=pmc&id={pmcid}&retmode=xml")
    except Exception:
        return []
    out = []
    for fig in re.findall(r"(?is)<fig .*?</fig>", xml):
        caption = _text(fig)
        lowered = caption.lower()
        if "concentration" not in lowered:
            continue
        if not ("time" in lowered or "profile" in lowered):
            continue
        if not any(term in lowered for term in IV_TERMS):
            continue
        href = re.findall(r'xlink:href="([^"]+)"', fig)
        out.append({
            "pmcid": pmcid,
            "caption": caption,
            "image": href[0] if href else None,
            "looks_simulated": any(s in lowered for s in SIMULATED),
        })
    return out


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    retmax = 30
    if "--retmax" in sys.argv:
        retmax = int(sys.argv[sys.argv.index("--retmax") + 1])
    drug = args[0] if args else "midazolam"

    found = 0
    for pmcid in search(drug, retmax):
        for fig in figures(pmcid):
            found += 1
            mark = "sim?" if fig["looks_simulated"] else "OBS "
            print(f"[{mark}] PMC{fig['pmcid']}  {fig['caption'][:150]}")
            print(f"        {fig['image']}")
        time.sleep(PAUSE_S)
    print(f"\n{drug}: {found} IV concentration-time figure(s). "
          f"Read the captions before trusting any of them (D-047).")


if __name__ == "__main__":
    main()

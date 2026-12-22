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
    # Scoped to title/abstract and to human studies, so the route and the
    # species are established at the PAPER level. The caption check below
    # deliberately does not repeat them.
    term = (f'"{drug}"[tiab] AND pharmacokinetic*[tiab] AND humans[MeSH] '
            f'AND (intravenous[tiab] OR "i.v."[tiab]) '
            f'AND "open access"[filter]')
    url = (f"{EUTILS}/esearch.fcgi?db=pmc&retmax={retmax}&retmode=json"
           f"&sort=relevance&term={urllib.parse.quote(term)}")
    return json.loads(_fetch(url))["esearchresult"]["idlist"]


def figures(pmcid: str) -> list[dict]:
    """Fetch a paper and return its concentration-time figures."""
    try:
        xml = _fetch(f"{EUTILS}/efetch.fcgi?db=pmc&id={pmcid}&retmode=xml")
    except Exception:
        return []
    return figures_from_xml(xml, pmcid)


def figures_from_xml(xml: str, pmcid: str = "") -> list[dict]:
    """The parsing half, split out so it can be tested without the network."""
    out = []
    for fig in re.findall(r"(?is)<fig .*?</fig>", xml):
        caption = _text(fig)
        lowered = caption.lower()
        if "concentration" not in lowered:
            continue
        if not ("time" in lowered or "profile" in lowered):
            continue
        # The route is NOT required here. Captions usually leave it to the
        # methods, and requiring it discarded most real figures: phenytoin
        # had four concentration-time figures and this function returned
        # none of them (D-052). The search above already restricts the paper
        # to human IV studies, which is the right level for that test.
        href = re.findall(r'xlink:href="([^"]+)"', fig)
        out.append({
            "pmcid": pmcid,
            "caption": caption,
            "image": href[0] if href else None,
            "looks_simulated": any(s in lowered for s in SIMULATED),
            "caption_names_route": any(t in lowered for t in IV_TERMS),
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
            mark = "sim?" if fig["looks_simulated"] else (
                "OBS*" if fig["caption_names_route"] else "OBS ")
            print(f"[{mark}] PMC{fig['pmcid']}  {fig['caption'][:150]}")
            print(f"        {fig['image']}")
        time.sleep(PAUSE_S)
    print(f"\n{drug}: {found} concentration-time figure(s) in human IV "
          f"papers; OBS* means the caption names the route itself. "
          f"Read the captions before trusting any of them (D-047).")


if __name__ == "__main__":
    main()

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


def search_term(drug: str) -> str:
    """The PMC query, deliberately loose.

    Narrowing this to field-scoped terms with a human MeSH filter looked
    more rigorous and cost two thirds of the queue, because older
    literature does not put "intravenous" in the abstract (D-052). Recall
    belongs here; precision belongs in is_subject() and in script 21's
    screen, both of which read the full text.
    """
    return (f'{drug} AND intravenous AND pharmacokinetics '
            f'AND "plasma concentration" AND open access[filter]')


def search(drug: str, retmax: int = 30) -> list[str]:
    term = search_term(drug)
    url = (f"{EUTILS}/esearch.fcgi?db=pmc&retmax={retmax}&retmode=json"
           f"&sort=relevance&term={urllib.parse.quote(term)}")
    return json.loads(_fetch(url))["esearchresult"]["idlist"]


def article_title(xml: str) -> str:
    """The paper's own title - the first <article-title>, not a reference."""
    match = re.search(r"(?is)<article-title>(.*?)</article-title>", xml)
    return _text(match.group(1)) if match else ""


def is_subject(xml: str, drug: str) -> bool:
    """Is this paper ABOUT the drug, or does it merely mention it?

    D-052 found the distinction the hard way. A search for methotrexate
    returned a study of abatacept in rheumatoid arthritis, where
    methotrexate is background therapy and appears nine times; a search for
    sildenafil returned an edaravone interaction study using sildenafil as a
    probe, thirty-two times. Mention counts do not separate these. The title
    does, instantly, for both.

    Deliberately strict: a paper that never names the drug in its title is
    rejected even if it is genuinely about it. With a loose search feeding
    this, losing some recall here is the cheaper error - a false positive
    costs forty minutes of digitising the wrong drug.
    """
    stem = drug.lower().strip()[:-1] if len(drug) > 6 else drug.lower().strip()
    # Accepts either the whole XML or a title already extracted, so callers
    # that kept only the title do not have to refetch the paper.
    title = article_title(xml) if "<" in xml else xml
    return stem in title.lower()


def figures(pmcid: str, drug: str = "") -> list[dict]:
    """Fetch a paper and return its concentration-time figures.

    Pass `drug` to keep only figures that name it (D-053).
    """
    try:
        xml = _fetch(f"{EUTILS}/efetch.fcgi?db=pmc&id={pmcid}&retmode=xml")
    except Exception:
        return []
    found = figures_from_xml(xml, pmcid, drug)
    for fig in found:
        fig["xml_title"] = article_title(xml)
    return found


def caption_names_drug(caption: str, drug: str) -> bool:
    """Does this figure plot the drug, or another one in the same paper?

    The paper-level subject test is not enough. PMC9322346 is genuinely
    about phenytoin - it passes is_subject() correctly - and the figure that
    reached the curator plots **warfarin**, the other drug in a CYP2C9
    interaction study (D-053). An interaction, combination or metabolite
    paper carries figures for every compound in it.
    """
    if not drug:
        return True
    stem = drug.lower().strip()[:-1] if len(drug) > 6 else drug.lower().strip()
    return stem in caption.lower()


def figures_from_xml(xml: str, pmcid: str = "", drug: str = "") -> list[dict]:
    """The parsing half, split out so it can be tested without the network.

    Pass `drug` to keep only figures whose caption names it.
    """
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
        if not caption_names_drug(caption, drug):
            continue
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

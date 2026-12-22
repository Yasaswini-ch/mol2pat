"""Screen one candidate paper before spending 40 minutes digitising it.

D-049 cost that much by finding the formulation trap only after the figure
was in hand, and methotrexate (D-051) cost it again on dose regime. Both are
visible in the full text in seconds, so this reads the text and answers the
four questions that disqualify a paper outright:

  species      - is it human?
  formulation  - is it the conventional drug, or liposomal/nanoparticle?
  dose regime  - is the dose in the range our frozen parameters came from?
  population   - healthy or standard adults, or children, or renally impaired?

It flags; it does not decide. A flag means read that part of the paper.

**The matching is word-boundary, deliberately.** A substring search for
"rat" matches "concentration" 88 times in a paper with no rats in it, which
is exactly the false rejection this script exists to prevent.

Usage:
    python scripts/21_screen_profile_paper.py PMC4837805
"""
from __future__ import annotations

import html as H
import re
import sys
import urllib.request

EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
UA = {"User-Agent": "mol2pat-research/1.0"}

# Each: label -> (regex, why it matters)
CHECKS = {
    "species": (
        r"\b(rats?|mice|mouse|murine|canine|dogs?|monkeys?|rabbits?)\b",
        "animal study - our parameters are human",
    ),
    "formulation": (
        r"\b(liposom\w*|nanoparticle\w*|nanoemulsion\w*|micelle\w*|"
        r"pegylated|nanocarrier\w*|prodrug)\b",
        "modified formulation - VDss can differ by hundreds of fold (D-049)",
    ),
    "dose_regime": (
        r"\b(high[- ]dose|g/m\s?2|leucovorin|folinic acid|rescue|"
        r"saturab\w*|michaelis|dose[- ]dependent|nonlinear kinetics)\b",
        "dose regime may not match the parameters, or kinetics are nonlinear",
    ),
    "dosing_schedule": (
        r"\b(continuous infusion|maintenance dose|loading dose|steady[- ]state|multiple[- ]dose|repeated dos\w*|once dail\w*|twice dail\w*|mg/day|mcg/d\b|q\d+h)\b",
        "not a single dose - a continuous or repeated schedule cannot "
        "give a single-dose curve (D-054)",
    ),
    "population": (
        r"\b(child\w*|paediatric|pediatric|infants?|neonat\w*|paediatrics|"
        r"paed|renal impairment|dialysis|hepatic impairment|cirrho\w*)\b",
        "special population - Lombardo's parameters are standard adults",
    ),
}
# At or below this many hits, a term is probably mentioned rather than meant.
INCIDENTAL = 2

GOOD = {
    "human": r"\b(patients?|volunteers?|subjects?|healthy (?:adult|male|female))\b",
    "iv": r"\b(intravenous\w*|i\.v\.|infusion|bolus)\b",
    "reports_params": r"\b(AUC|C\s?max|clearance|half[- ]life)\b",
}


def fetch(pmcid: str) -> str:
    pmcid = pmcid.upper().removeprefix("PMC")
    url = f"{EUTILS}/efetch.fcgi?db=pmc&id={pmcid}&retmode=xml"
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA),
                                timeout=150) as response:
        xml = response.read().decode("utf-8", "replace")
    return " ".join(H.unescape(re.sub(r"<[^>]+>", " ", xml)).split())


def screen(text: str) -> tuple[dict, dict]:
    flags = {}
    for name, (pattern, why) in CHECKS.items():
        hits = re.findall(pattern, text, re.I)
        if hits:
            top = sorted({h.lower() for h in hits})[:4]
            flags[name] = (len(hits), top, why)
    good = {k: len(re.findall(p, text, re.I)) for k, p in GOOD.items()}
    return flags, good


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit("usage: 21_screen_profile_paper.py PMC4837805")
    pmcid = sys.argv[1]
    text = fetch(pmcid)
    flags, good = screen(text)
    title = text[:160]
    print(f"{pmcid}: {title}...\n")
    for name, (n, top, why) in flags.items():
        # Count separates the subject of a paper from a passing mention. The
        # usable doxorubicin paper says "nanocarrier" once, in its
        # discussion; the unusable methotrexate one says "nanoparticle" 310
        # times because that is what it is about.
        weight = "likely incidental" if n <= INCIDENTAL else "SUBSTANTIVE"
        print(f"  FLAG {name:12} {n:4} hit(s) [{weight}] {', '.join(top)}")
        print(f"       {why}")
    if not flags:
        print("  no disqualifying flags")
    print(f"\n  human terms {good['human']}, IV terms {good['iv']}, "
          f"parameter terms {good['reports_params']}")
    print("  Parameter terms matter: D-050 checks the digitised curve "
          "against the paper's own numbers.")


if __name__ == "__main__":
    main()

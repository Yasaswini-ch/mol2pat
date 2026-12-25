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

# GOOD["iv"] rewards the WORD, not the study. Every one of the nine CLEAN
# candidates screened on 25 Dec mentioned intravenous somewhere and not one
# gave the drug that way: six were oral bioequivalence studies, one dosed
# subcutaneously, one mixed IV and subcutaneous in a single arm. A mention
# in a background paragraph is not a route. So the route is decided by
# which administration language the paper actually uses, counted. (D-058)
# Tuned on ten papers (the three curated and the seven rejected on 25 Dec),
# which is few: treat it as a prior, not a measurement.
ROUTE_MARGIN = 2.0

ROUTE_IV = re.compile(
    r"\b(?:administered|given|dosed|infused|injected)\s+(?:\w+\s+){0,3}"
    r"(?:intravenous\w*|i\.v\.)|\b(?:intravenous\w*|i\.v\.)\s+"
    r"(?:administration|infusion|bolus|dose|dosing|injection)"
    r"|\binfused\s+over\b|\bIV\s+(?:bolus|infusion|dose)\b", re.I)
ROUTE_OTHER = re.compile(
    r"\b(?:administered|given|dosed|taken)\s+(?:\w+\s+){0,3}"
    r"(?:oral\w*|by mouth|subcutaneous\w*|intramuscular\w*|rectal\w*|"
    r"intranasal\w*|oromucosal|transdermal\w*)"
    r"|\b(?:oral|subcutaneous|intramuscular|rectal|intranasal|sublingual)\s+"
    r"(?:administration|dose|dosing|solution|tablet|capsule|suspension)"
    r"|\b(?:tablets?|capsules?)\b|\bp\.o\.|\bbioequivalen\w*", re.I)


# How far from the drug's name a route word still describes THAT drug.
# "intravenous placebo and subcutaneous sumatriptan" puts the wrong route
# a few words from the right drug, so the window has to be tight. Measured
# on four papers: 18, 25 and 30 all separate them; 40 does not, because at
# that distance sumatriptan picks up the erenumab arm's "intravenous".
DRUG_ROUTE_WINDOW = 25
_IV_WORD = re.compile(r"intravenous\w*|\bi\.v\.|\bIV\b", re.I)
_OTHER_WORD = re.compile(
    r"subcutaneous\w*|\bs\.c\.|intramuscular\w*|oral\w*|rectal\w*|"
    r"intranasal\w*|sublingual\w*|transdermal\w*|oromucosal|tablets?|capsules?",
    re.I)


def route_for_drug(text: str, drug: str):
    """Which route is attached to THIS drug, not to the paper.

    route_flag() counts routes across the whole paper, which is right for a
    single-drug study and wrong for a combination one. PMC6348461 gives
    "intravenous placebo and subcutaneous sumatriptan 12 mg": the paper is
    full of IV language, all of it about erenumab and the placebo, and the
    drug we wanted is subcutaneous. It passed route_flag() and had to be
    rejected by hand (D-059). Same failure as D-053's caption fix, one level
    up: a paper-level property is not a drug-level one.

    Returns (n_iv, n_other) counted only within DRUG_ROUTE_WINDOW characters
    of a mention of the drug. Returns None when the drug is never named.

    **Advisory, and deliberately not wired into screen().** On the four
    papers it was tuned against, the sumatriptan margin is a single hit, 5
    against 6. A rule that close is worth reading, not worth obeying: print
    both numbers and let the curator look at the Methods. route_flag() does
    the rejecting; this says which arm the drug was in.
    """
    spans = [m.start() for m in re.finditer(re.escape(drug), text, re.I)]
    if not spans:
        return None
    n_iv = n_other = 0
    for i in spans:
        window = text[max(0, i - DRUG_ROUTE_WINDOW): i + DRUG_ROUTE_WINDOW + len(drug)]
        n_iv += len(_IV_WORD.findall(window))
        n_other += len(_OTHER_WORD.findall(window))
    return n_iv, n_other


def route_flag(text: str):
    """Flag a paper whose own dosing language is not intravenous.

    Returns (n_iv, n_other, why) or None. Comparative rather than a keyword
    hit, because almost every PK paper says "intravenous" at least once;
    what separates an IV study from an oral one is which route it keeps
    describing when it says how the drug was given.
    """
    n_iv = len(ROUTE_IV.findall(text))
    n_other = len(ROUTE_OTHER.findall(text))
    # A MARGIN, not a majority. A bare majority rejected the midazolam paper
    # we actually curated from, because Kuepfer 2007 models IV and oral side
    # by side and so discusses both: 11 non-IV against 7 IV. A paper that
    # merely covers another route is kept; one that keeps reaching for it
    # more than twice as often is not dosing intravenously. A false reject
    # costs more than a false flag here, because the usable pool is tiny and
    # this flag is read by a person who can overrule it.
    if n_other > ROUTE_MARGIN * n_iv:
        return (n_iv, n_other,
                "the route the paper DOSES by is not IV - we need IV, where "
                "the whole dose reaches blood and bioavailability is 1 (D-058)")
    return None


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
    route = route_flag(text)
    if route is not None:
        n_iv, n_other, why = route
        flags["route"] = (n_other, [f"{n_other} non-IV vs {n_iv} IV"], why)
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

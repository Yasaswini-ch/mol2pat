"""Screen the ranked curation queue, compound by compound, before anyone
spends forty minutes on a figure.

D-051's finding: D-046 ranked compounds by how *reachable* their literature
is - IV papers that exist and are free - which is not the same as whether a
paper can be used. Methotrexate ranked 3rd and is not curatable at all. This
runs the two screens we now have over the whole queue, so the real yield is
measured once rather than discovered one compound at a time.

For each compound: find papers with an IV concentration-time figure
(script 20), then screen each paper's full text for the four disqualifiers
(script 21). A compound is CLEAN if at least one of its papers raises no
substantive flag.

Writes incrementally, so a run that is interrupted keeps what it found, and
skips compounds already in the output file when re-run.

Usage:
    python scripts/22_screen_top_candidates.py --top 40
"""
from __future__ import annotations

import csv
import importlib.util
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "interim" / "curation_screen.csv"
RANKED = ROOT / "data" / "profiles" / "CURATION_RANKED.csv"
PAPERS_PER_COMPOUND = 6
PAUSE_S = 0.4

FIELDS = ("rank", "name", "papers_found", "papers_clean", "best_pmcid",
          "best_flags", "verdict", "why")


def _load(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


find = _load("find20", ROOT / "scripts" / "20_find_profile_figures.py")
scr = _load("screen21", ROOT / "scripts" / "21_screen_profile_paper.py")


def screen_compound(name: str) -> dict:
    try:
        pmcids = find.search(name, retmax=14)
    except Exception as exc:
        return {"papers_found": 0, "papers_clean": 0, "best_pmcid": "",
                "best_flags": "", "verdict": "ERROR", "why": str(exc)[:60]}

    with_figures, checked, impostors = [], 0, 0
    for pmcid in pmcids:
        if checked >= PAPERS_PER_COMPOUND:
            break
        figs = find.figures(pmcid)
        time.sleep(PAUSE_S)
        if not figs:
            continue
        if all(f["looks_simulated"] for f in figs):
            continue
        # Is the paper ABOUT this drug? A loose search returns studies where
        # the compound is background therapy or an interaction probe, and
        # those read as clean on every other check (D-052).
        if not find.is_subject(figs[0].get("xml_title", ""), name):
            impostors += 1
            continue
        checked += 1
        try:
            flags, good = scr.screen(scr.fetch(pmcid))
        except Exception:
            continue
        time.sleep(PAUSE_S)
        # Substantive flags only: one passing mention is not the subject.
        bad = {k: v for k, v in flags.items() if v[0] > scr.INCIDENTAL}
        with_figures.append((pmcid, bad, good))

    if not with_figures:
        why = "no usable IV concentration-time figure found"
        if impostors:
            why += f"; {impostors} paper(s) only mentioned the compound"
        return {"papers_found": 0, "papers_clean": 0, "best_pmcid": "",
                "best_flags": "", "verdict": "NO PAPER", "why": why}

    clean = [p for p in with_figures if not p[1]]
    # Rank what is left by fewest flags, then by whether it reports params,
    # because D-050 checks the digitised curve against the paper's numbers.
    best = sorted(with_figures,
                  key=lambda p: (len(p[1]), -p[2].get("reports_params", 0)))[0]
    pmcid, bad, good = best
    return {
        "papers_found": len(with_figures),
        "papers_clean": len(clean),
        "best_pmcid": f"PMC{pmcid}",
        "best_flags": ";".join(sorted(bad)) or "-",
        "verdict": "CLEAN" if clean else "ALL FLAGGED",
        "why": ("" if clean else
                "every candidate flagged: " + ";".join(sorted(bad))),
    }


def main() -> None:
    top = 40
    if "--top" in sys.argv:
        top = int(sys.argv[sys.argv.index("--top") + 1])

    rows = list(csv.DictReader(RANKED.open(encoding="utf-8")))[:top]
    done = set()
    if OUT.exists():
        done = {r["name"] for r in csv.DictReader(OUT.open(encoding="utf-8"))}

    OUT.parent.mkdir(parents=True, exist_ok=True)
    new = not OUT.exists()
    with OUT.open("a", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=FIELDS)
        if new:
            writer.writeheader()
        for i, row in enumerate(rows, 1):
            name = row["name"]
            if name in done:
                continue
            result = screen_compound(name)
            result.update(rank=i, name=name)
            writer.writerow(result)
            handle.flush()
            print(f"{i:3}. {name:22} {result['verdict']:12} "
                  f"{result['papers_clean']}/{result['papers_found']} clean "
                  f"{result['best_pmcid']:12} {result['best_flags']}",
                  flush=True)
    print(f"\nwrote {OUT}")


if __name__ == "__main__":
    main()

"""How many test compounds can realistically get a measured human IV curve?

Re-answers D-017 against the ADOPTED split, and re-checks the two databases
that D-017 rejected. The board carried this as an open item.

Reads PK-DB study METADATA only - which substances appear, how many
timecourses a study holds, its licence and its PMID. It does not download or
reuse the curve data itself, which matters: PK-DB's terms treat reuse of
more than 10 studies as "substantial" and require its maintainer as a
coauthor. Using the index to find papers is not reuse of the data.

Run with the cached pages in a directory of JSON pages named pk_*.json:
    python scripts/17_profile_pool.py <cache-dir>
Fetch them first (the API truncates responses above ~32 kB, so 10 a page):
    for p in $(seq 1 81); do
      curl -sS --compressed \
        "https://pk-db.com/api/v1/studies/?format=json&page_size=10&page=$p" \
        -o <cache-dir>/pk_$p.json; sleep 0.3
    done
"""
import glob
import json
import sys
from pathlib import Path

import pandas as pd

from mol2pat.data import SPLITS_OF_RECORD

ROOT = Path(__file__).resolve().parents[1]
MINIMUM_USEFUL = 40  # D-017: below this, coverage on profiles says little.


def named_test_compounds() -> pd.DataFrame:
    test = pd.read_csv(SPLITS_OF_RECORD / "test.csv")
    names = pd.read_csv(ROOT / "data" / "interim" / "compound_names.csv")
    test = test.merge(names, on="inchikey", how="left")
    column = "name" if "name" in test.columns else test.columns[-1]
    test["key"] = test[column].astype(str).str.lower().str.strip()
    return test


def drugbank_approved(test: pd.DataFrame) -> int:
    """Matched on InChIKey, not on name.

    Name matching silently conflates salts, stereoisomers and trade names.
    The first 14 characters are the skeleton block, which ignores salt and
    protonation state but not stereochemistry - the right granularity for
    asking whether a marketed drug exists.
    """
    db = pd.read_csv(
        ROOT / "data" / "raw" / "drugbank_structure_links.csv",
        usecols=["Name", "Drug Groups", "InChIKey"],
        low_memory=False,
    ).dropna(subset=["InChIKey"])
    approved = db[db["Drug Groups"].fillna("").str.contains("approved", case=False)]
    skeletons = set(approved["InChIKey"].astype(str).str[:14])
    return int(test["inchikey"].astype(str).str[:14].isin(skeletons).sum())


def pkdb_substance_studies(cache_dir) -> pd.DataFrame:
    rows = []
    pages = sorted(glob.glob(str(Path(cache_dir) / "pk_*.json")))
    if not pages:
        raise SystemExit(
            f"No PK-DB pages in {cache_dir}. See this file's docstring for "
            f"the fetch loop."
        )
    for page in pages:
        for study in json.load(open(page, encoding="utf-8"))["data"]["data"]:
            for substance in study.get("substances") or []:
                rows.append({
                    "substance": (substance.get("name") or "").lower(),
                    "sid": study.get("sid"),
                    "licence": study.get("licence"),
                    "timecourses": study.get("timecourse_count") or 0,
                    "pmid": (study.get("reference") or {}).get("pmid"),
                    "study": study.get("name"),
                })
    return pd.DataFrame(rows)


def main() -> None:
    cache_dir = sys.argv[1] if len(sys.argv) > 1 else str(ROOT / ".pkdb_cache")
    test = named_test_compounds()
    named = test[~test["key"].isin(["nan", ""])]
    pk = pkdb_substance_studies(cache_dir)
    hits = named.merge(
        pk[pk.timecourses > 0], left_on="key", right_on="substance", how="inner"
    )
    approved = drugbank_approved(test)

    print(f"split of record: {SPLITS_OF_RECORD.name}\n")
    print(f"  test compounds                   {len(test)}")
    print(f"  with a searchable drug name      {len(named)}")
    print(f"  DrugBank-approved (by InChIKey)  {approved}")
    print(f"  with any PK-DB timecourse study  {hits['key'].nunique()}")
    print(f"  of those, openly licensed        "
          f"{hits[hits.licence == 'open']['key'].nunique()}")
    print(f"\n  the project needs at least       {MINIMUM_USEFUL}")
    verdict = "ENOUGH" if approved >= MINIMUM_USEFUL else "NOT ENOUGH"
    print(f"  working pool is {verdict}")

    shortlist = (
        hits.sort_values(["key", "timecourses"], ascending=[True, False])
        .groupby("key")
        .agg(
            pkdb_studies=("sid", "nunique"),
            timecourses=("timecourses", "sum"),
            open_licence=("licence", lambda c: bool((c == "open").any())),
            example_pmid=("pmid", "first"),
            example_study=("study", "first"),
        )
        .reset_index()
        .rename(columns={"key": "compound"})
        .sort_values("timecourses", ascending=False)
    )
    out = ROOT / "data" / "interim" / "pkdb_timecourse_shortlist.csv"
    shortlist.to_csv(out, index=False)
    print(f"\nwrote {out.relative_to(ROOT)}")
    print(shortlist.to_string(index=False))
    print(
        "\nROUTE IS NOT ESTABLISHED. PK-DB's interventions endpoint is still "
        "404, so\nthese counts cover timecourses by ANY route and most "
        "clinical PK is oral.\nAn IV curve falls from its first point "
        "(documents/PROFILES.md trap T-A) - check each\none before trusting it. Treat "
        "11 as an upper bound, not a count of IV curves."
    )


if __name__ == "__main__":
    main()

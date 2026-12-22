"""Read the PK parameters a paper REPORTS, instead of digitising its figure.

D-054's finding: diclofenac's own table gives AUC(0-inf) as 5409.80
ng*h/mL, while the best reading of its figure gives 3832.8, which is 29%
low - the figure has a linear y-axis and its tail is not in the image. The
reported number is not merely easier, it is **better**, and I-1 already says
we calibrate on the reported endpoint.

So this reads the parameter tables and shows every column, with its
heading, for the parameters we care about.

**It does not choose the column.** A PK table usually has several -
treatment arms, formulations, dose levels, with and without a co-drug - and
picking the wrong one is silent and wrong. Three screening runs (D-052,
D-053) taught that automation which decides produces confident errors,
while automation that presents does not. The curator picks; this makes
picking take a minute instead of twenty.

Usage:
    python scripts/23_harvest_endpoints.py PMC6746683
    python scripts/23_harvest_endpoints.py PMC6997100 --param AUC
"""
from __future__ import annotations

import html as H
import re
import sys
import urllib.request

EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
UA = {"User-Agent": "mol2pat-research/1.0"}

# What the first cell of a row must look like for us to care about it.
PARAMETERS = {
    "AUC": r"^\s*AUC",
    "Cmax": r"^\s*C\s*max\b|^\s*C\s*0\b",
    "t_half": r"^\s*t\s*(1/2|\u00bd)\b|^\s*half[- ]life",
    "CL": r"^\s*CL\b|^\s*clearance\b",
    "Vd": r"^\s*V\s*(ss|z|d)\b|^\s*volume of distribution",
    "weight": r"^\s*(body )?weight\b",
}
# A number, possibly with a thousands separator or a unicode minus.
NUMBER = re.compile(r"-?\d[\d,\u2009\u00a0]*\.?\d*")


def fetch(pmcid: str) -> str:
    pmcid = pmcid.upper().removeprefix("PMC")
    url = f"{EUTILS}/efetch.fcgi?db=pmc&id={pmcid}&retmode=xml"
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA),
                                timeout=150) as response:
        return response.read().decode("utf-8", "replace")


def _text(fragment: str) -> str:
    return " ".join(H.unescape(re.sub(r"<[^>]+>", " ", fragment)).split())


def rows_of(table_xml: str) -> list[list[str]]:
    out = []
    for row in re.findall(r"(?is)<tr\b.*?</tr>", table_xml):
        cells = [_text(c) for c in
                 re.findall(r"(?is)<t[dh]\b.*?</t[dh]>", row)]
        if cells:
            out.append(cells)
    return out


def align(header: list[str], values: list[str]) -> list[tuple[str, str]]:
    """Pair each value with the heading above it.

    A JATS header row may or may not carry a leading stub cell for the
    parameter-name column, so the two lists can differ in length by one.
    Blindly dropping the first heading shifted doxorubicin's columns by one
    and would have attributed the drug-alone arm's numbers to the
    combination arm (D-055) - a silent, confident error of exactly the kind
    this tool exists to avoid. Where the counts cannot be reconciled, the
    heading is reported as unknown rather than guessed.
    """
    if len(header) == len(values) + 1:
        header = header[1:]
    if len(header) != len(values):
        return [("?", v) for v in values]
    return list(zip(header, values))


def _header_of(table_xml: str, rows: list[list[str]]) -> list[str]:
    """The column headings.

    Taken from <thead> where the paper marks one up, because guessing by
    row width picks a data row: diclofenac's Table 2 would have reported
    its column names as "28,001.33 +/- 6857.41" (D-055). Where several
    header rows are stacked, the widest is the one naming the arms.
    """
    head = re.search(r"(?is)<thead\b.*?</thead>", table_xml)
    if head:
        head_rows = rows_of(head.group(0))
        if head_rows:
            return max(head_rows, key=len)
    return rows[0] if rows else []


def harvest(xml: str, wanted: str | None = None) -> list[dict]:
    """Every parameter row of every table, with its column headings."""
    found = []
    for table in re.findall(r"(?is)<table-wrap\b.*?</table-wrap>", xml):
        label = _text(re.findall(r"(?is)<label>.*?</label>", table)[0]) \
            if re.search(r"(?is)<label>", table) else ""
        caption = _text(re.findall(r"(?is)<caption>.*?</caption>", table)[0]) \
            if re.search(r"(?is)<caption>", table) else ""
        rows = rows_of(table)
        if not rows:
            continue
        header = _header_of(table, rows)
        for row in rows:
            if len(row) < 2:
                continue
            name = row[0]
            for param, pattern in PARAMETERS.items():
                if wanted and param.lower() != wanted.lower():
                    continue
                if re.search(pattern, name, re.I):
                    values = row[1:]
                    found.append({
                        "table": label or caption[:40],
                        "caption": caption,
                        "parameter": param,
                        "row_label": name,
                        "header": header,
                        "values": values,
                        "columns": align(header, values),
                    })
                    break
    return found


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    wanted = None
    if "--param" in sys.argv:
        wanted = sys.argv[sys.argv.index("--param") + 1]
    if not args:
        sys.exit("usage: 23_harvest_endpoints.py PMC6746683 [--param AUC]")

    rows = harvest(fetch(args[0]), wanted)
    if not rows:
        print("no parameter rows found - the paper may report them in prose")
        return

    seen = None
    for row in rows:
        if row["table"] != seen:
            seen = row["table"]
            print(f"\n=== {row['table']}: {row['caption'][:110]}")
        print(f"  {row['parameter']:8} {row['row_label'][:32]:32}")
        for heading, value in row["columns"][:6]:
            flag = "  <- heading unknown" if heading == "?" else ""
            print(f"      {heading[:54]:54} {value[:26]}{flag}")
    print("\nPick the column that matches the arm you are curating. "
          "This tool deliberately does not pick it for you (D-055).")


if __name__ == "__main__":
    main()

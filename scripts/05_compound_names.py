"""Map every split compound to a drug name. Track B support, week 4.

The frozen splits carry `inchikey` and `smiles` and nothing else, which is
correct — a name is not a model input and must never become one. But you
cannot search the literature for a concentration-time curve by InChIKey, so
Track B needs a lookup table. This builds it, beside the splits rather than
inside them.

Writes data/interim/compound_names.csv:
    inchikey, split, name, name_source, drug_groups

Names come from TDC's `VDss_Lombardo` (whose ID column is the drug name)
first, then DrugBank's structure links for whatever is left.
`drug_groups` is DrugBank's approval status, which is the best cheap signal
for whether a published human IV study is findable at all.

NEVER join this file into a training table. See documents/DECISIONS.md D-016.
"""
import pandas as pd

from mol2pat.data import (
    DATA,
    DRUGBANK_LINKS,
    SPLITS,
    load_raw,
    raw_path,
)
from mol2pat.standardize import standardize_smiles, standardize_table, to_inchikey

INTERIM = DATA / "interim"


def _lombardo_names() -> pd.DataFrame:
    raw = load_raw("VDss_Lombardo")
    kept, _ = standardize_table(raw)
    return (
        kept[["inchikey", "name"]]
        .drop_duplicates("inchikey")
        .assign(name_source="tdc_lombardo")
    )


def _drugbank() -> pd.DataFrame:
    path = raw_path(DRUGBANK_LINKS)
    if not path.exists():
        print(f"  {path.name} missing - run scripts/01_pull_data.py first")
        return pd.DataFrame(columns=["inchikey", "name", "drug_groups"])
    frame = pd.read_csv(path, low_memory=False).dropna(subset=["Name", "SMILES"])
    frame = frame.assign(smiles_std=[standardize_smiles(s) for s in frame["SMILES"]])
    frame = frame.dropna(subset=["smiles_std"])
    frame = frame.assign(inchikey=[to_inchikey(s) for s in frame["smiles_std"]])
    return (
        frame.dropna(subset=["inchikey"])[["inchikey", "Name", "Drug Groups"]]
        .rename(columns={"Name": "name", "Drug Groups": "drug_groups"})
        .drop_duplicates("inchikey")
    )


def main() -> None:
    INTERIM.mkdir(parents=True, exist_ok=True)

    splits = []
    for name in ("train", "calib", "test"):
        part = pd.read_csv(SPLITS / f"{name}.csv")[["inchikey"]]
        splits.append(part.assign(split=name))
    compounds = pd.concat(splits, ignore_index=True)

    drugbank = _drugbank()
    names = pd.concat(
        [_lombardo_names(), drugbank.assign(name_source="drugbank")]
    ).drop_duplicates("inchikey", keep="first")
    if "drug_groups" in names:
        names = names.drop(columns=["drug_groups"])
    names = names.merge(drugbank[["inchikey", "drug_groups"]], on="inchikey", how="left")

    out = compounds.merge(names, on="inchikey", how="left")
    out.to_csv(INTERIM / "compound_names.csv", index=False)

    named = out["name"].notna()
    approved = out["drug_groups"].str.contains("approved", case=False, na=False)
    print(f"Wrote {len(out)} rows to {INTERIM / 'compound_names.csv'}")
    for split in ("train", "calib", "test"):
        rows = out[out["split"] == split]
        print(
            f"  {split:6s} {len(rows):5d}  named {named[rows.index].sum():4d}  "
            f"approved {approved[rows.index].sum():4d}"
        )
    print(
        "\nThe `test` row is the one that matters: those are the only compounds "
        "Track B may curate profiles for (D-013)."
    )


if __name__ == "__main__":
    main()

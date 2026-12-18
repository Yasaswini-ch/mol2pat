"""Standardise structures and compute InChIKeys. Track A, week 2.

Salt strip -> MolVS canonicalise -> InChIKey -> MW filter -> dedupe.
Log every discard with a reason; never average duplicates silently.

Writes:
  data/interim/standardized.csv   one row per compound per dataset
  data/interim/discards.csv       every dropped row, with its reason
"""
import pandas as pd

from mol2pat.data import DATA, TDC_DATASETS, TDC_UNITS, load_raw, raw_path
from mol2pat.standardize import MW_CUTOFF_DA, reconcile_duplicates, standardize_table

INTERIM = DATA / "interim"

# Which source each dataset counts as when duplicates are reconciled.
DATASET_SOURCE = {
    "VDss_Lombardo": "lombardo",
    "Half_Life_Obach": "obach",
    "Clearance_Hepatocyte_AZ": "az",
    "Clearance_Microsome_AZ": "az",
}


def main() -> None:
    INTERIM.mkdir(parents=True, exist_ok=True)
    print(f"Track A week 2. MW cutoff {MW_CUTOFF_DA} Da (Jia 2025).")

    kept_frames, discard_frames = [], []
    for name in TDC_DATASETS:
        if not raw_path(name).exists():
            print(f"  {name:26s} MISSING - run scripts/01_pull_data.py first")
            continue
        raw = load_raw(name)
        raw["dataset"] = name
        raw["source"] = DATASET_SOURCE[name]
        raw["unit"] = TDC_UNITS[name]

        kept, discarded = standardize_table(raw)
        # Duplicates are reconciled within a dataset only. Merging across
        # datasets would mix an in vivo value with an in vitro one.
        kept, dropped = reconcile_duplicates(kept)
        discarded = pd.concat([discarded, dropped], ignore_index=True)

        print(
            f"  {name:26s} {len(raw):5d} in -> {len(kept):5d} kept, "
            f"{len(discarded):4d} discarded"
        )
        if len(discarded):
            counts = discarded["reason"].str.split(",").str[0].value_counts()
            for reason, n in counts.items():
                print(f"  {'':26s}   {n:4d}  {reason}")
        kept_frames.append(kept)
        discard_frames.append(discarded)

    if not kept_frames:
        print("\nNothing to standardise.")
        return

    standardized = pd.concat(kept_frames, ignore_index=True)
    discards = pd.concat(discard_frames, ignore_index=True)
    standardized.to_csv(INTERIM / "standardized.csv", index=False)
    discards.to_csv(INTERIM / "discards.csv", index=False)
    print(f"\nWrote {len(standardized)} rows to {INTERIM / 'standardized.csv'}")
    print(f"Wrote {len(discards)} discards to {INTERIM / 'discards.csv'}")

    overlap = standardized.groupby("inchikey")["dataset"].nunique()
    print(f"Compounds measured in more than one dataset: {(overlap > 1).sum()}")


if __name__ == "__main__":
    main()

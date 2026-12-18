"""Standardise structures and compute InChIKeys. Track A, week 2.

Salt strip -> MolVS canonicalise -> InChIKey -> MW filter -> dedupe.
Log every discard with a reason; never average duplicates silently.
"""
from mol2pat.standardize import MW_CUTOFF_DA


def main() -> None:
    print(f"Track A week 2. MW cutoff {MW_CUTOFF_DA} Da (Jia 2025).")
    print("Prefer Lombardo values where sources disagree; log each discard.")


if __name__ == "__main__":
    main()

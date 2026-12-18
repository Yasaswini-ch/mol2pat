"""Build the v2 scaffold-balanced splits. A NEW experiment (D-021).

    python scripts/08_make_balanced_splits.py

This does NOT touch `data/splits/`. Those stay frozen under I-2 and D-013,
and every number already reported against them stays reported against them.
This writes a separate, separately named experiment to
`data/splits_scaffold_balanced/`.

The difference from v1 is only in how whole groups are assigned:
  * a group too large for a small split goes to train before anything else
    is placed, instead of swallowing a whole split;
  * acyclic molecules are keyed individually rather than sharing one empty
    scaffold, so they distribute instead of landing together.

Same seed, same fractions, same data as v1, so any difference is the
algorithm and nothing else.
"""
import pandas as pd

from mol2pat.data import (
    SPLIT_FRACTIONS,
    SPLIT_SEED,
    SPLITS,
    SPLITS_BALANCED,
    build_splits,
)
from mol2pat.standardize import murcko_scaffold


def describe(directory, label: str) -> None:
    print(f"\n{label}  ({directory})")
    header = f"  {'':6s} {'n':>5s} {'scaffolds':>10s} {'largest':>8s} {'acyclic':>8s}"
    print(header)
    for name in ("train", "calib", "test"):
        path = directory / f"{name}.csv"
        if not path.exists():
            print(f"  {name:6s} missing")
            continue
        part = pd.read_csv(path)
        scaffolds = pd.Series([murcko_scaffold(s) for s in part["smiles"]])
        sizes = scaffolds.value_counts()
        print(
            f"  {name:6s} {len(part):5d} {scaffolds.nunique():10d} "
            f"{sizes.max():8d} {int((scaffolds == '').sum()):8d}"
        )


def main() -> None:
    print(f"Scaffold-BALANCED split {SPLIT_FRACTIONS}, seed {SPLIT_SEED}")
    build_splits(out_dir=SPLITS_BALANCED, strategy="balanced")

    describe(SPLITS, "v1, frozen (D-013)")
    describe(SPLITS_BALANCED, "v2, scaffold balanced (D-021)")
    print(
        "\nv1 is untouched. Nothing is switched over: the contract still points "
        "at data/splits/ until both leads decide (D-020)."
    )


if __name__ == "__main__":
    main()

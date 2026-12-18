"""Build and FREEZE the splits. Track A, week 3.

After this runs once and the output is committed, it is never run again.
See DECISIONS.md D-003.
"""
from mol2pat.data import SPLIT_FRACTIONS, SPLIT_SEED
from mol2pat.standardize import assert_no_leakage


def main() -> None:
    print(f"Scaffold split {SPLIT_FRACTIONS}, seed {SPLIT_SEED}")
    print("Steps:")
    print("  1. load standardised compounds")
    print("  2. remove every evaluation InChIKey from train and calib")
    print("  3. scaffold-split the remainder")
    print("  4. assert_no_leakage(...) before writing anything")
    print("  5. write data/splits/, commit, record the commit hash in DECISIONS.md")
    assert_no_leakage([], [], [])  # smoke check the guard is importable


if __name__ == "__main__":
    main()

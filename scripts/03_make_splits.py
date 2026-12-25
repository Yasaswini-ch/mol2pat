"""Build and FREEZE the splits. Track A, week 3.

After this runs once and the output is committed, it is never run again.
See documents/DECISIONS.md D-003.
"""
from mol2pat.data import SPLIT_FRACTIONS, SPLIT_SEED, build_splits


def main() -> None:
    print(f"Scaffold split {SPLIT_FRACTIONS}, seed {SPLIT_SEED}")
    build_splits()
    print(
        "\nThese splits are now FROZEN. Commit them and record the commit "
        "hash in documents/DECISIONS.md."
    )


if __name__ == "__main__":
    main()

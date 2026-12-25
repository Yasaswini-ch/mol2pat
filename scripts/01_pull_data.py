"""Pull raw datasets into data/raw/. Track A, week 1.

Append-only. Never edit a file in data/raw/ after it lands.

Downloads straight from TDC's Harvard Dataverse files; PyTDC is not needed
and is not installable alongside our pins (documents/DECISIONS.md D-011).
"""
from mol2pat.data import RAW, TDC_DATASETS, TDC_UNITS, pull_raw


def main() -> None:
    print(f"Target: {RAW}")
    pull_raw()
    print("\nWhat the Y column of each file actually holds:")
    for name in TDC_DATASETS:
        print(f"  {name:26s} {TDC_UNITS[name]}")
    print(
        "\nNote: Clearance_Hepatocyte_AZ is an IN VITRO measurement and is not\n"
        "the human in vivo clearance this project reports. See documents/DECISIONS.md D-012."
    )


if __name__ == "__main__":
    main()

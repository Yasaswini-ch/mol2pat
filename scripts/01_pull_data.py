"""Pull raw datasets into data/raw/. Track A, week 1.

Append-only. Never edit a file in data/raw/ after it lands.
"""
from mol2pat.data import RAW, TDC_DATASETS


def main() -> None:
    RAW.mkdir(parents=True, exist_ok=True)
    print(f"Target: {RAW}")
    for name in TDC_DATASETS:
        print(f"  TODO pull {name}")
    print("\nTrack A week 1: implement with PyTDC, e.g.")
    print("  from tdc.single_pred import ADME")
    print("  ADME(name='VDss_Lombardo').get_data().to_csv(RAW / 'vdss_lombardo.csv')")


if __name__ == "__main__":
    main()

"""Fit and score the Stage 1 baseline. Track C, week 1.

    python scripts/07_fit_baseline.py                          # frozen splits
    python scripts/07_fit_baseline.py data/splits_scaffold_balanced

Morgan fingerprints into a random forest, one forest per target, fitted on
`train.csv` and scored on `test.csv`. `calib.csv` is never opened: invariant
I-4, enforced in `predict._assert_not_calibration`.

R2 around 0.5 on clearance is the published ceiling and the target. Read
CLAUDE.md section 4 before trying to beat it.
"""
import sys
from pathlib import Path

from mol2pat.data import SPLITS, SPLITS_OF_RECORD
from mol2pat.evaluate import LITERATURE
from mol2pat.predict import (
    FINGERPRINT_BITS,
    FINGERPRINT_CHIRALITY,
    FINGERPRINT_RADIUS,
    HEPATIC_BLOOD_FLOW_L_H_KG,
    evaluate_baseline,
    fit_baseline,
)


def main() -> None:
    splits = Path(sys.argv[1]) if len(sys.argv) > 1 else SPLITS_OF_RECORD
    suffix = "" if splits == SPLITS else f"_{splits.name}"
    model = Path("models") / f"baseline_rf{suffix}.joblib"
    print(
        f"Morgan {FINGERPRINT_BITS} bits, radius {FINGERPRINT_RADIUS}, "
        f"chirality {FINGERPRINT_CHIRALITY} -> random forest"
    )
    print(f"train: {splits / 'train.csv'}   test: {splits / 'test.csv'}")
    print("calib.csv is not opened (I-4)\n")

    fitted = fit_baseline(train_csv=str(splits / "train.csv"), out_path=str(model))
    print(f"fitted on {fitted['n_train']} compounds -> {fitted['path']}")
    print(
        f"  out-of-bag R2   cl {fitted['oob_r2']['cl']:.3f}   "
        f"vdss {fitted['oob_r2']['vdss']:.3f}"
    )

    results = evaluate_baseline(
        test_csv=str(splits / "test.csv"), model_path=str(model)
    )
    print("\nTEST SPLIT")
    header = f"{'':6s} {'n':>4s} {'R2_log':>7s} {'RMSE_log':>9s} {'R2_lin':>8s} {'GMFE':>6s} {'AFE':>6s} {'<2fold':>7s} {'<3fold':>7s}"
    print(header)
    print("-" * len(header))
    for target in ("cl", "vdss"):
        r = results[target]
        print(
            f"{target:6s} {r['n']:4d} {r['r2_log10']:7.3f} {r['rmse_log10']:9.3f} "
            f"{r['r2_linear']:8.3f} {r['gmfe']:6.2f} {r['afe']:6.2f} "
            f"{r['within_2fold']:7.1%} {r['within_3fold']:7.1%}"
        )

    print("\nPublished comparators for clearance R2 (log10 space):")
    print("  Li 2024 D-MPNN 0.546 | Jia 2025 consensus 0.48 | VDss about 0.60")
    print(f"  (literature table for curve endpoints: {len(LITERATURE)} entries)")

    flagged = results["cl"].get("above_hepatic_flow", 0)
    if flagged:
        print(
            f"\nPK CHECK: {flagged} predicted clearances exceed liver blood flow "
            f"({HEPATIC_BLOOD_FLOW_L_H_KG} L/h/kg). Possible for drugs with renal or "
            f"other extrahepatic clearance, so this is a flag, not an error. "
            f"Nothing is clamped."
        )


if __name__ == "__main__":
    main()

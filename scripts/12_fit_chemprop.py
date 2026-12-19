"""Fit and score the Chemprop v2 D-MPNN ensemble. Track C.

    python scripts/12_fit_chemprop.py                          # frozen splits
    python scripts/12_fit_chemprop.py data/splits_scaffold_balanced

Five D-MPNNs, different seeds, each predicting log10 CL and log10 VDss
together. Fitted on train.csv alone; early stopping uses a scaffold-grouped
slice held out of TRAIN. calib.csv is never opened (I-4) - a model
early-stopped on it would have seen the split that certifies its intervals.

Read CLAUDE.md section 4 before reading the number. At this training size a
D-MPNN does not reliably beat a tuned fingerprint forest, and the published
0.546 on clearance comes from larger, mostly random-split setups. The
reason to build it here is the ensemble spread, which is the uncertainty
signal the conformal layer scales by (T-6).

About 3.3 minutes a member on CPU, so roughly 20 minutes for five with
early stopping.
"""
import sys
import time
from pathlib import Path

from mol2pat.data import SPLITS, SPLITS_OF_RECORD
from mol2pat.predict import (
    CHEMPROP_DIR,
    ENSEMBLE_SIZE,
    evaluate_baseline,
    fit_chemprop_ensemble,
)


def main() -> None:
    splits = Path(sys.argv[1]) if len(sys.argv) > 1 else SPLITS_OF_RECORD
    suffix = "" if splits == SPLITS else f"_{splits.name}"
    out = Path(str(CHEMPROP_DIR) + suffix)

    print(f"Chemprop v2 D-MPNN x{ENSEMBLE_SIZE}, multi-task (cl, vdss)")
    print(f"train: {splits / 'train.csv'}   test: {splits / 'test.csv'}")
    print("calib.csv is not opened (I-4)\n")

    started = time.perf_counter()
    fitted = fit_chemprop_ensemble(
        train_csv=str(splits / "train.csv"), out_dir=str(out)
    )
    print(f"\n{fitted['n_members']} members in {(time.perf_counter() - started)/60:.1f} min"
          f" -> {fitted['path']}")

    results = evaluate_baseline(test_csv=str(splits / "test.csv"), model_path=str(out))
    print("\nTEST SPLIT")
    header = (f"{'':6s} {'n':>4s} {'R2_log':>7s} {'RMSE_log':>9s} {'GMFE':>6s} "
              f"{'AFE':>6s} {'<2fold':>7s} {'<3fold':>7s}")
    print(header)
    print("-" * len(header))
    for target in ("cl", "vdss"):
        r = results[target]
        print(f"{target:6s} {r['n']:4d} {r['r2_log10']:7.3f} {r['rmse_log10']:9.3f} "
              f"{r['gmfe']:6.2f} {r['afe']:6.2f} "
              f"{r['within_2fold']:7.1%} {r['within_3fold']:7.1%}")

    print("\nBaseline on the same split, for comparison:")
    baseline = Path("models") / f"baseline_rf{suffix}.joblib"
    if baseline.exists():
        base = evaluate_baseline(
            test_csv=str(splits / "test.csv"), model_path=str(baseline)
        )
        for target in ("cl", "vdss"):
            print(f"  {target:6s} R2 {base[target]['r2_log10']:.3f} -> "
                  f"{results[target]['r2_log10']:.3f}   "
                  f"GMFE {base[target]['gmfe']:.2f} -> {results[target]['gmfe']:.2f}")
    else:
        print(f"  {baseline} not fitted; run scripts/07_fit_baseline.py")


if __name__ == "__main__":
    main()

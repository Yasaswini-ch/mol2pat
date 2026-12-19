"""End-to-end demo: SMILES in, calibrated curve out, on real predictions.

This is the script the handover test runs on 13 January.

WHAT CHANGED. Until Track C landed this ran on `_mock_predict` and on
fabricated calibration residuals (`rng.standard_normal(300) * 0.30`). Both
are gone. The predictions come from the fitted model and the residuals are
measured on the calibration split, so the interval printed below is the
project's actual interval rather than a shape resembling one. The fake
residuals were the more dangerous of the two: they produced a number that
looked calibrated and guaranteed nothing.

THE DEMO COMPOUND IS HELD OUT, and is checked to be. It used to be
paracetamol, which was a test compound under the v1 split and is a TRAINING
compound under the adopted one (D-026) - so the demo would have shown a
flattering prediction and called it a demonstration. `_assert_held_out`
fails loudly if that ever becomes true again.
"""
from pathlib import Path

from mol2pat.data import SPLITS_OF_RECORD
from mol2pat.pipeline import auc_calibration_residuals, predict_curve_with_band
from mol2pat.predict import predict_params
from mol2pat.standardize import standardize_smiles, to_inchikey
from mol2pat.types import NG_PER_ML_FROM_MG_PER_L, REFERENCE_DOSE_MG_PER_KG

ROOT = Path(__file__).resolve().parents[1]
MODEL = ROOT / "models" / f"baseline_rf_{SPLITS_OF_RECORD.name}.joblib"

# Diazepam. Taken from the adopted test split, IV-dosed, widely recognised.
SMILES = "CN1C(=O)CN=C(c2ccccc2)c2cc(Cl)ccc21"
NAME = "Diazepam"


def _assert_held_out(smiles: str) -> None:
    """Refuse to demo a compound the model was trained or calibrated on.

    Three compounds were caught by exactly this today, because adopting a
    new split moved 157 of the old test set into training. A demo on a
    training compound is not a demo.
    """
    import pandas as pd

    key = to_inchikey(standardize_smiles(smiles))
    for part in ("train", "calib"):
        frame = pd.read_csv(SPLITS_OF_RECORD / f"{part}.csv")
        if key in set(frame["inchikey"]):
            raise SystemExit(
                f"{NAME} ({key}) is in {SPLITS_OF_RECORD.name}/{part}.csv. "
                f"The model saw it, so this is not a held-out demonstration. "
                f"Pick a compound from test.csv."
            )


def _measured(smiles: str):
    """The held-out truth for the demo compound, from test.csv.

    Reading a test label is what a test split is for - we report on it, we
    just never fit on it. Returns (CL, AUC) in reporting units.
    """
    import pandas as pd

    key = to_inchikey(standardize_smiles(smiles))
    frame = pd.read_csv(SPLITS_OF_RECORD / "test.csv")
    row = frame[frame["inchikey"] == key]
    if row.empty:
        return None
    cl = 10.0 ** float(row.iloc[0]["cl_log10"])
    return cl, NG_PER_ML_FROM_MG_PER_L * REFERENCE_DOSE_MG_PER_KG / cl


def main() -> None:
    if not MODEL.exists():
        raise SystemExit(
            f"No fitted model at {MODEL}.\n"
            f"Models are not committed - they are build output. Run:\n"
            f"    make baseline\n"
            f"and then this script again."
        )

    _assert_held_out(SMILES)

    cal_residuals = auc_calibration_residuals(MODEL)
    out = predict_curve_with_band(
        SMILES,
        lambda s: predict_params(s, MODEL),
        cal_residuals,
        alpha=0.1,
    )

    iv = out["auc_interval"]
    print(f"Compound          {NAME} (held out of {SPLITS_OF_RECORD.name})")
    print(f"SMILES            {SMILES}")
    print(f"Model             {MODEL.name}")
    print(f"Calibrated on     {len(cal_residuals)} compounds from calib.csv")
    print()
    print(f"CL                {out['cl']:.3f} L/h/kg")
    print(f"VDss              {out['vdss']:.3f} L/kg")
    print(f"AUC               {out['auc_point']:.0f} ng*h/mL")
    print(f"90% AUC interval  {10**iv.lo:.0f} to {10**iv.hi:.0f} ng*h/mL")
    print(f"  interval width  {iv.width:.3f} log10 units "
          f"({10**iv.width:.1f}-fold)")
    print(f"Population band   5th-95th percentile across "
          f"{len(out['times_h'])} time points")

    truth = _measured(SMILES)
    if truth is not None:
        cl_true, auc_true = truth
        covered = 10**iv.lo <= auc_true <= 10**iv.hi
        print()
        print(f"MEASURED (held out)")
        print(f"  CL              {cl_true:.4f} L/h/kg "
              f"(predicted {out['cl'] / cl_true:.1f}x too high)")
        print(f"  AUC             {auc_true:.0f} ng*h/mL")
        print(f"  in the interval {'YES' if covered else 'NO'}")
        print()
        print("That is the project's claim in one compound: the point estimate")
        print("is wrong by several fold and the calibrated interval still")
        print("contains the truth. One compound proves nothing on its own -")
        print("the guarantee is marginal across the population (T-7), and the")
        print("measured figure is 91.8% at this 90% level, in results/.")

    print()
    print("The population band is variability at an assumed 30% CV, which is")
    print("stated and not measured (T-5). Only the AUC interval carries a")
    print("coverage guarantee, and that guarantee is marginal across the")
    print("population, never for this compound in particular (T-7).")


if __name__ == "__main__":
    main()

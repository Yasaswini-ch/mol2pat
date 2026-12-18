"""End-to-end demo: SMILES in, calibrated curve out.

Runs today against mock predictions so the integration path is exercised
from week 1. Swap _mock_predict for predict_params once Track C lands.

This is the script the handover test runs on 13 January.
"""
import numpy as np

from mol2pat.pipeline import predict_curve_with_band
from mol2pat.predict import _mock_predict

SMILES = "CC(=O)Nc1ccc(O)cc1"  # paracetamol


def main() -> None:
    # Stand-in calibration residuals on log10 AUC until Track C + A land.
    rng = np.random.default_rng(0)
    cal_residuals = np.abs(rng.standard_normal(300) * 0.30)

    out = predict_curve_with_band(
        SMILES, _mock_predict, cal_residuals, alpha=0.1
    )

    iv = out["auc_interval"]
    print(f"SMILES            {SMILES}")
    print(f"CL                {out['cl']:.3f} L/h/kg")
    print(f"VDss              {out['vdss']:.3f} L/kg")
    print(f"AUC               {out['auc_point']:.0f} ng*h/mL")
    print(f"90% AUC interval  {10**iv.lo:.0f} to {10**iv.hi:.0f} ng*h/mL")
    print(f"  interval width  {iv.width:.3f} log10 units "
          f"({10**iv.width:.1f}-fold)")
    print(f"Population band   5th-95th percentile across "
          f"{len(out['times_h'])} time points")
    print("\nNOTE: the population band is variability, NOT a calibrated")
    print("interval. Only the AUC interval carries a coverage guarantee.")


if __name__ == "__main__":
    main()

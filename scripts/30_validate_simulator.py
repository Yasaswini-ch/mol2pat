"""Validate the simulator against measured human curves, by NCA.

Writes `studies/simulator_validation/`: STUDY.md, comparison.csv.

WHAT THIS TESTS, AND WHAT IT DOES NOT. Non-compartmental analysis on the
OBSERVED curve, compared with the analytic `AUC = Dose/CL`, both evaluated
against the FROZEN Lombardo parameters rather than model predictions. Using the
measured CL is the point: it isolates the simulator and the one-compartment
assumption from the predictor's error. A run against predicted parameters would
confound the two, and `scripts/26_three_curves.py` already reports that.

TRAP T-1. NCA goes on the measured curve only. Run it on our own simulated
curve and `AUC(0->inf)` returns `Dose/CL` by construction - that tests the
integrator, not the model, and reports a perfect agreement that means nothing.

TRAP T-2, and the reason this script exists. A digitised curve gives
`AUC(0->t_last)`; the analytic prediction is `AUC(0->inf)`. There are two
legitimate fixes and the repository had only one. `26_three_curves.py`
TRUNCATES the prediction to `t_last` using the model's own `k = CL/VDss`. This
script EXTRAPOLATES the observation to infinity from lambda_z read off the
measured tail, which is independent of the model being tested. Both are
reported here, side by side, so the size of the T-2 correction is visible
rather than assumed.

The phenacetin worked example in documents/PROFILES.md section 5 does this by
hand on one drug; this is the coded form over every curated curve.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from _report import provenance  # noqa: E402

from mol2pat.profiles import auc_to_infinity, split_parameters  # noqa: E402
from mol2pat.types import NG_PER_ML_FROM_MG_PER_L as NG_PER_MG  # noqa: E402

OUT = Path("studies/simulator_validation")
CURVES = Path("data/profiles/profiles.csv")

#: What can change these numbers and nothing else (D-061). This study reads its
#: own code, the package, the split of record for the frozen parameters, and the
#: curated curves. It fits no model and loads none.
DEPENDS_ON = (
    "scripts/30_validate_simulator.py",
    "scripts/_report.py",
    "src/mol2pat",
    "data/splits_scaffold_balanced",
    "data/profiles",
)

#: Above this, the tail rather than the measurement carries AUC(0->inf), and NCA
#: practice treats the estimate as unreliable.
EXTRAP_LIMIT_PCT = 20.0


def rows() -> list[dict]:
    curves = pd.read_csv(CURVES)
    params = split_parameters()
    if params.index.name:
        params = params.reset_index()

    out: list[dict] = []
    for name, group in curves.groupby("name"):
        group = group.sort_values("time_h")
        key = group["inchikey"].iloc[0]
        dose = float(group["dose_mg_kg"].iloc[0])

        nca = auc_to_infinity(group["time_h"].values, group["conc_ng_ml"].values)
        if nca is None:
            out.append({"name": name, "note": "no declining tail - NCA not possible"})
            continue

        match = params[params["inchikey"] == key]
        if match.empty:
            out.append({"name": name, "note": "not in the split of record"})
            continue

        cl = 10.0 ** float(match["cl_log10"].iloc[0])
        vdss = 10.0 ** float(match["vdss_log10"].iloc[0])
        predicted = dose / cl * NG_PER_MG

        out.append({
            "name": name,
            "n_points": int(len(group)),
            "t_last_h": round(nca["t_last"], 2),
            "cl_l_h_kg": round(cl, 4),
            "vdss_l_kg": round(vdss, 3),
            "half_life_observed_h": round(nca["half_life_h"], 2),
            "half_life_parameters_h": round(float(np.log(2.0) * vdss / cl), 2),
            "auc_observed_last": round(nca["auc_last"], 1),
            "auc_observed_inf": round(nca["auc_inf"], 1),
            "pct_extrapolated": round(nca["pct_extrapolated"], 1),
            "t_first_h": round(nca["t_first"], 2),
            "pct_omitted_at_least": round(nca["pct_omitted_at_least"], 1),
            "auc_predicted_inf": round(predicted, 1),
            "fold_vs_truncated": round(predicted / nca["auc_last"], 2),
            "fold_vs_extrapolated": round(predicted / nca["auc_inf"], 2),
        })
    return out


def main() -> int:
    if not CURVES.exists():
        print(f"{CURVES} not present - nothing to validate")
        return 1

    data = rows()
    usable = [r for r in data if "fold_vs_extrapolated" in r]
    if not usable:
        print("no curve could be validated")
        return 1

    OUT.mkdir(parents=True, exist_ok=True)
    pd.DataFrame(data).to_csv(OUT / "comparison.csv", index=False)
    commit, dirty = provenance(OUT, depends_on=DEPENDS_ON)

    folds = [r["fold_vs_extrapolated"] for r in usable]
    worst = max(usable, key=lambda r: abs(np.log(r["fold_vs_extrapolated"])))
    shifts = [abs(r["fold_vs_truncated"] - r["fold_vs_extrapolated"]) for r in usable]
    over = [r for r in usable if r["pct_extrapolated"] > EXTRAP_LIMIT_PCT]

    L: list[str] = []
    L.append("# Does the simulator reproduce a measured human curve?")
    L.append("")
    L.append(f"Commit `{commit}`" + ("  **INPUTS DIRTY**" if dirty else ""))
    L.append("")
    L.append("Non-compartmental analysis on each measured curve, against the")
    L.append("analytic `AUC = Dose/CL`. Both sides use the **frozen Lombardo")
    L.append("parameters**, not model predictions, so what is tested here is the")
    L.append("simulator and the one-compartment assumption - not the predictor.")
    L.append("")
    L.append("| Compound | n | t_first | t_last | obs t½ | param t½ | AUC(0→t) | AUC(0→∞) | tail extrap | head omitted | Dose/CL | fold trunc | fold extrap |")
    L.append("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for r in usable:
        L.append(
            f"| {r['name']} | {r['n_points']} | {r['t_first_h']} h | {r['t_last_h']} h | "
            f"{r['half_life_observed_h']} h | {r['half_life_parameters_h']} h | "
            f"{r['auc_observed_last']:.0f} | {r['auc_observed_inf']:.0f} | "
            f"{r['pct_extrapolated']}% | ≥{r['pct_omitted_at_least']}% | "
            f"{r['auc_predicted_inf']:.0f} | "
            f"{r['fold_vs_truncated']} | **{r['fold_vs_extrapolated']}** |"
        )
    for r in data:
        if "note" in r:
            L.append(f"| {r['name']} | — | — | — | — | — | — | — | — | — | — | — | {r['note']} |")
    L.append("")
    L.append("## What it says")
    L.append("")
    L.append(
        f"Fold error against the extrapolated observation runs "
        f"**{min(folds)} to {max(folds)}** across {len(usable)} curves, worst on "
        f"**{worst['name']}** at {worst['fold_vs_extrapolated']}."
    )
    L.append("")
    L.append(
        f"**Fixing T-2 is not what closes the gap.** Extrapolating the tail moves "
        f"each fold error by at most {max(shifts):.2f}, while the errors themselves "
        f"sit {min(abs(f - 1) for f in folds):.2f} to {max(abs(f - 1) for f in folds):.2f} "
        f"away from unity. The integration range was never the dominant term here; "
        f"it is worth correcting because it is free and wrong otherwise, not because "
        f"it rescues the comparison."
    )
    L.append("")
    L.append(
        "**Where the gap does come from.** Two sources this design cannot "
        "separate, and both are real. The frozen parameters are population means "
        "from Lombardo's compilation, while each curve is one particular cohort - "
        "so part of the disagreement is simply two studies of the same drug. And a "
        "one-compartment model reading a multi-exponential curve will not match "
        "exactly (T-3): compare each row's observed half-life with the half-life "
        "its parameters imply."
    )
    L.append("")
    if over:
        L.append(
            f"**Unreliable extrapolation:** {', '.join(r['name'] for r in over)} "
            f"exceed {EXTRAP_LIMIT_PCT:.0f}% extrapolated, so their `AUC(0→∞)` is "
            "carried by the tail rather than the measurement."
        )
    else:
        L.append(
            f"Every curve extrapolates less than {EXTRAP_LIMIT_PCT:.0f}% of its "
            f"`AUC(0→∞)` (worst {max(r['pct_extrapolated'] for r in usable)}%), so "
            "each estimate rests on measurement rather than on the tail fit."
        )
    L.append("")
    worst_head = max(usable, key=lambda r: r["pct_omitted_at_least"])
    L.append(
        f"**The bigger hole is at the front, not the tail.** The trapezoid starts "
        f"at the first sample, and an IV bolus peaks before anyone draws blood. "
        f"At least {worst_head['pct_omitted_at_least']}% of "
        f"{worst_head['name']}'s `AUC(0→∞)` is simply missing, from the stretch "
        f"before {worst_head['t_first_h']} h - and that figure is a floor, since it "
        f"assumes the concentration held flat back to zero, which a falling curve "
        f"cannot do. **No C0 is fitted and D-071 records the measurement behind "
        f"that:** back-extrapolating doxorubicin's first two points gave a C0 of "
        f"11,269 ng/mL against a first observation of 2,700, which would have added "
        f"70% to its AUC, while `Dose/VDss` gave 79 ng/mL - *below* the first "
        f"observation, because VDss is the steady-state volume and C0 belongs to "
        f"the smaller central one (T-3). An omission you can bound beats a "
        f"correction you cannot trust."
    )
    L.append("")
    L.append(
        "**So prefer the authors' own AUC wherever a paper prints one.** "
        "`scripts/26_three_curves.py` already does, taking the reported value for "
        "diclofenac and doxorubicin and the trapezoid only for midazolam - whose "
        "head omission is the smallest of the three. That study is not affected by "
        "this limitation; a future one that integrates a digitised curve instead "
        "would be."
    )
    L.append("")
    L.append("## What this is not")
    L.append("")
    L.append(
        "This is not a coverage result and not a prediction-accuracy result. It "
        "does not run NCA on a simulated curve (T-1), which would return `Dose/CL` "
        "by construction. It says only that the closed form behind the simulator, "
        "given measured parameters, lands within the fold errors above of what the "
        "curve actually shows."
    )
    L.append("")
    (OUT / "STUDY.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    print(f"wrote {OUT/'STUDY.md'} and comparison.csv at commit {commit}")
    for r in usable:
        print(f"  {r['name']:<12} fold {r['fold_vs_extrapolated']:>5}  "
              f"({r['pct_extrapolated']}% extrapolated)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

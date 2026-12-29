"""What three curated human curves can and cannot support.

    python scripts/26_three_curves.py

Writes `studies/three_curves/`: STUDY.md, comparison.csv.

This is the project's first comparison against MEASURED human data rather
than against a database parameter. Every coverage number reported so far
takes its truth from Lombardo, the same source the model trains on -
different compounds, disjoint by InChIKey, so not leakage, but the same
measurement tradition. These three curves come from patients in published
trials, and are the only independent truth the project holds.

Three is not a coverage experiment and this script does not pretend
otherwise; see the sensitivity section it writes.

TWO TRAPS DECIDE THE NUMBERS HERE.

T-2, mismatched integration ranges. A digitised curve gives AUC(0->t_last);
the analytic prediction is AUC(0->inf). Comparing them directly overstates
error - for midazolam, by a factor of two. Where the paper reports
AUC(0->inf) we compare to that; where we only have the curve, we TRUNCATE
the prediction to the curve's own last time point, which for a
one-compartment model is Dose/CL * (1 - exp(-k t_last)).

T-3, one-compartment under-predicts Cmax, and an infusion has no bolus Cmax
at all. Cmax is compared only where the study gave a bolus.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from _report import provenance  # noqa: E402

from mol2pat import conformal  # noqa: E402
from mol2pat.data import SPLITS_OF_RECORD  # noqa: E402
from mol2pat.evaluate import coverage, trapezoid_auc  # noqa: E402
from mol2pat.pipeline import auc_calibration_residuals  # noqa: E402
from mol2pat.predict import predict_batch  # noqa: E402

OUT = Path("studies/three_curves")
MODEL = "models/baseline_rf_splits_scaffold_balanced.joblib"
# What can change these numbers, and nothing else (D-061). Everything this
# study reads is here: its own code, the package, the split of record, the
# curated curves and endpoints, and the forest it predicts with.
DEPENDS_ON = (
    "scripts/26_three_curves.py",
    "scripts/_report.py",
    "src/mol2pat",
    "data/splits_scaffold_balanced",
    "data/profiles",
    MODEL,
)
LEVELS = (0.05, 0.10, 0.20, 0.30)
NG_PER_MG = 1000.0
# Diclofenac's "infusion" is a 5-second push, 0.083 min. That is a bolus in
# every sense that matters to Cmax = Dose/V, and treating it as an infusion
# threw away the one Cmax comparison the three curves support.
BOLUS_MAX_MIN = 0.5

# Read from the contract path section 6 names, not the PILOT_*.csv copies.
# profiles.csv is an exact concatenation of the three - 35 rows, 15 + 9 + 11,
# concentrations identical - and this run was compared against the committed
# comparison.csv to confirm the swap moves no number.
CURVES_CSV = Path("data/profiles/profiles.csv")
CURVES = {
    "DDLIGBOFAVUZHB-UHFFFAOYSA-N": "Midazolam",
    "AOJJSUZBOXZQNB-TZSSRYMLSA-N": "Doxorubicin",
    "DCOPUUMXTXDBNB-UHFFFAOYSA-N": "Diclofenac",
}


def auc_to(cl_log10: float, vdss_log10: float, dose: float,
           t_last: float | None) -> float:
    """Analytic AUC, truncated to t_last when the observation is (T-2)."""
    cl = 10.0 ** cl_log10
    auc_inf = dose / cl * NG_PER_MG
    if t_last is None:
        return auc_inf
    k = cl / (10.0 ** vdss_log10)
    return auc_inf * (1.0 - np.exp(-k * t_last))


def compare() -> pd.DataFrame:
    test = pd.read_csv(SPLITS_OF_RECORD / "test.csv").set_index("inchikey")
    reported = pd.read_csv("data/profiles/endpoints.csv").set_index("inchikey")
    curves = pd.read_csv(CURVES_CSV)
    rows = []
    for key, name in CURVES.items():
        if key not in test.index:
            raise SystemExit(f"{name} is not in the test split - I-3 (D-034)")
        curve = curves[curves["inchikey"] == key].sort_values("time_h")
        if curve.empty:
            raise SystemExit(f"{name} ({key}) is not in {CURVES_CSV}")
        dose = float(curve["dose_mg_kg"].iloc[0])
        infusion = float(curve["infusion_min"].iloc[0])
        times = curve["time_h"].to_numpy(float)
        conc = curve["conc_ng_ml"].to_numpy(float)

        predicted = predict_batch([test.loc[key, "smiles"]], MODEL)
        cl_p = float(predicted["cl"]["point"][0])
        v_p = float(predicted["vdss"]["point"][0])
        cl_l = float(test.loc[key, "cl_log10"])
        v_l = float(test.loc[key, "vdss_log10"])

        if key in reported.index:
            auc_obs = float(reported.loc[key, "auc_ng_h_ml"])
            basis = str(reported.loc[key, "auc_basis"])
            t_last = None if basis == "0-inf" else float(times.max())
            source = "reported in the paper"
        else:
            auc_obs = float(trapezoid_auc(times, conc))
            basis = f"0-{times.max():g}h"
            t_last = float(times.max())
            source = "trapezoid on the digitised curve"

        rows.append({
            "name": name,
            "dose_mg_kg": dose,
            "infusion_min": infusion,
            "auc_basis": basis,
            "auc_truth_source": source,
            "cl_log10_pred": round(cl_p, 3),
            "cl_log10_lombardo": round(cl_l, 3),
            "auc_pred": round(auc_to(cl_p, v_p, dose, t_last), 1),
            "auc_lombardo": round(auc_to(cl_l, v_l, dose, t_last), 1),
            "auc_observed": round(auc_obs, 1),
            "cmax_pred": (round(dose / (10.0 ** v_p) * NG_PER_MG, 1)
                          if infusion <= BOLUS_MAX_MIN else np.nan),
            "cmax_observed": (round(float(conc.max()), 1)
                              if infusion <= BOLUS_MAX_MIN else np.nan),
        })
    frame = pd.DataFrame(rows)
    frame["fold_model"] = (frame["auc_pred"] / frame["auc_observed"]).round(2)
    frame["fold_lombardo"] = (frame["auc_lombardo"] / frame["auc_observed"]).round(2)
    frame["fold_cmax"] = (frame["cmax_pred"] / frame["cmax_observed"]).round(2)
    return frame


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    OUT.mkdir(parents=True, exist_ok=True)
    frame = compare()
    residuals = auc_calibration_residuals(MODEL)
    quantiles = {a: conformal.conformal_quantile(residuals, a) for a in LEVELS}

    # The membership count goes through the section 6 contract function
    # rather than a third inline comparison (D-065): conformal.py holds the
    # arithmetic, `evaluate.coverage` is the name Track B promises, and this
    # study is Track B's. Testing in log10 is the same test as comparing the
    # observation to 10**(log10(pred) +/- q), without the round trip.
    log_pred = np.log10(frame["auc_pred"].to_numpy(float))
    log_obs = np.log10(frame["auc_observed"].to_numpy(float))
    inside = {}
    for a, q in quantiles.items():
        fraction = coverage(log_pred - q, log_pred + q, log_obs)
        inside[a] = int(round(fraction * len(frame)))

    frame.to_csv(OUT / "comparison.csv", index=False)
    commit, dirty = provenance(OUT, depends_on=DEPENDS_ON)
    flag = " **(dirty tree: not a reportable result)**" if dirty else ""

    lines = [
        "# Three curated curves against the model (n = 3)",
        "",
        f"Generated by `scripts/26_three_curves.py` at commit `{commit}`{flag}, "
        f"split of record, forest model, {len(residuals)} calibration residuals.",
        "",
        "## What makes these three different from every other number we report",
        "",
        "Every coverage figure in `results/` takes its truth from Lombardo, the",
        "same database the model trains on. Different compounds, disjoint by",
        "InChIKey, so it is not leakage - but it is the same measurement",
        "tradition, and a model can agree with a database for reasons that have",
        "nothing to do with patients. **These three are measured in people, in",
        "published trials, and are the only independent truth the project holds.**",
        "",
        "All three sit in the test split, so none was trained or calibrated on.",
        "",
        "## The comparison",
        "",
        frame.to_markdown(index=False),
        "",
        "`fold_model` and `fold_lombardo` are predicted / observed: 1.00 is exact,",
        "2.00 is double.",
        "",
        "## What it shows",
        "",
        "**Where the basis matches, the model is close.** Doxorubicin and",
        "diclofenac both report AUC(0->inf) in their own tables, so no",
        "digitisation and no truncation enters the comparison. The model lands",
        f"at {frame.loc[frame.name == 'Doxorubicin', 'fold_model'].iloc[0]:.2f}x and "
        f"{frame.loc[frame.name == 'Diclofenac', 'fold_model'].iloc[0]:.2f}x.",
        "For a property whose published ceiling is a GMFE near 2, two compounds",
        "inside 10% is a good sign and nothing more: n = 2.",
        "",
        "**Do not quote the second decimal.** Doxorubicin's dose is derived from",
        "a body surface area the paper prints to two significant figures, so the",
        "dose itself carries about \u00b12.6% (D-063). Dose enters AUC = Dose/CL",
        "linearly, so that is \u00b12.6% on this fold too. Against the 90% half-width",
        "it is nothing and no coverage number moves - but it means these agree",
        "\"to within a few percent\", not to two decimal places.",
        "",
        "**Midazolam is the honest hard case.** Its truth is a trapezoid over the",
        "digitised curve, so T-2 applies and the prediction is truncated to the",
        "same window. That alone takes the error from 3.23x to",
        f"{frame.loc[frame.name == 'Midazolam', 'fold_model'].iloc[0]:.2f}x.",
        "The remaining gap is not model error against Lombardo: Lombardo's own",
        f"parameters give {frame.loc[frame.name == 'Midazolam', 'fold_lombardo'].iloc[0]:.2f}x",
        "on the same basis. Model and database agree with each other and both",
        "overshoot these particular subjects. **Only a real curve can show that**,",
        "and it is the single clearest argument for curating more of them.",
        "",
        "**The database truth holds up where we can check it.** On the two",
        "compounds with reported endpoints, Lombardo's parameters reproduce the",
        f"trial's own AUC to {frame.loc[frame.name == 'Doxorubicin', 'fold_lombardo'].iloc[0]:.2f}x and "
        f"{frame.loc[frame.name == 'Diclofenac', 'fold_lombardo'].iloc[0]:.2f}x.",
        "That is weak evidence, at n = 2, that the 183-compound coverage result",
        "is not an artefact of scoring a database against itself.",
        "",
        "## Cmax, where a bolus allows it",
        "",
        "Cmax = Dose/V holds for a bolus only. Midazolam and doxorubicin were",
        "15-minute infusions, so they have no bolus Cmax to compare and are left",
        "out rather than fudged. Diclofenac was a 5-second push, which is a bolus.",
        "",
        f"Diclofenac: predicted {frame.loc[frame.name == 'Diclofenac', 'cmax_pred'].iloc[0]:.0f} ng/mL "
        f"against {frame.loc[frame.name == 'Diclofenac', 'cmax_observed'].iloc[0]:.0f} observed, "
        f"a fold of {frame.loc[frame.name == 'Diclofenac', 'fold_cmax'].iloc[0]:.2f}.",
        "",
        "Expect this to read low, and it does: trap T-3. A bi-exponential drug's",
        "true initial concentration uses the central volume, which is smaller",
        "than VDss, so a one-compartment model systematically under-predicts the",
        "peak. One compound cannot size that bias; it can only confirm its",
        "direction, which it does.",
        "",
        "## Interval membership, and why it is not a coverage result",
        "",
        "| Nominal | Half-width (log10) | Inside | |",
        "|---|---:|---:|---|",
    ]
    for a, q in quantiles.items():
        lines.append(f"| {int((1 - a) * 100)}% | {q:.3f} | {inside[a]}/3 | "
                     f"{'all three' if inside[a] == 3 else 'see above'} |")
    lines += [
        "",
        "**These are conformal intervals, not population bands (I-7).** The",
        "band here answers \"where is the typical patient's exposure, given what",
        "the model knows\"; a population band answers \"how much do patients",
        "differ from each other\", and is a separate assumed quantity (30% CV,",
        "stated not measured - T-5). Nothing on this page is that band, no",
        "number here mixes the two, and the counts below must never be",
        "described as population coverage.",
        "",
        "**Three compounds cannot measure coverage.** A 90% interval over n = 3",
        "has an exact binomial 95% confidence interval of roughly 29% to 100%",
        "when all three land inside: consistent with a well-calibrated band and",
        "equally consistent with a badly broken one. Nothing here confirms or",
        "challenges the 91.8% measured on 183 compounds, and this table must",
        "never be quoted as if it did.",
        "",
        "What three curves CAN do is catch a gross failure - a unit slip, a",
        "systematic 10x, a curve shape the simulator cannot produce. They found",
        "no such failure. That is their value today.",
        "",
        "## What would change the picture",
        "",
        "Roughly twenty curves would make a coverage estimate worth reporting.",
        "D-058 and D-059 measured the open-access pool and found 0 usable curves",
        "in 21 compounds and 81 papers, so twenty is not reachable by digitising",
        "figures. The endpoint route (D-056) reaches papers whose figures are",
        "unusable, and on this evidence it is the way through: the two compounds",
        "here with reported endpoints are also the two cleanest comparisons,",
        "because no digitisation error enters them at all.",
    ]
    (OUT / "STUDY.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(frame.to_string(index=False))
    print(f"\ninside: {inside}")
    print(f"wrote {OUT/'STUDY.md'} and comparison.csv at commit {commit}"
          f"{' DIRTY' if dirty else ''}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

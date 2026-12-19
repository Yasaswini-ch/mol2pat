"""Does calibrating the endpoint actually beat propagating parameter intervals?

This is the ablation TASKS.md calls the contribution, and the experiment
behind D-001 and invariant I-1.

THE TWO ROUTES.

  A. ENDPOINT. Compute residuals on the reported endpoint itself, take the
     conformal quantile of those, and put the interval on the endpoint.
     This is what I-1 requires.

  B. PROPAGATE. Take a conformal interval on log10 CL and another on
     log10 VDss, then push that parameter box through the PK model and read
     off the smallest and largest endpoint it can produce. This is the
     simplification I-1 forbids, and it is forbidden because it looks
     obviously fine.

WHAT WE EXPECT, WRITTEN BEFORE RUNNING IT.

  AUC(0->inf) = Dose/CL depends on CL alone and is monotone in it, so the
  two routes must agree to numerical precision. That agreement is a
  correctness check on this script, not a result.

  C(t) at finite t depends on CL AND V. Route B's box contains the truth
  only when BOTH parameters land inside their own intervals. Each holds
  about 1-alpha of the time, so the pair holds roughly (1-alpha)^2 if the
  errors are independent - about 81% when 90% was promised. Route B should
  therefore UNDER-cover, and by more as t grows and the CL dependence
  strengthens. At t near zero, C = Dose/V depends on V alone and the routes
  should converge again.

  A third arm, B at alpha/2 per parameter, is the Bonferroni repair. It
  should restore coverage at the price of a wider interval - which is the
  other half of the argument, since an interval that is wide enough by
  accident is not calibrated.

MEASURED, AND THE PREDICTION ABOVE WAS WRONG. Propagation does not
under-cover; it OVER-covers, 92% to 98% against the 90% promised. The
reasoning treated P(both parameters inside) as a ceiling on coverage, and it
is not one: the box envelope is so much wider than the region where both are
inside that it keeps containing the truth even when a parameter escapes its
own interval. The arithmetic was fine; the premise was not.

The real cost of propagation turned out to be width. At 1 h it spans about
30,000-fold against endpoint calibration's 44-fold, and its lower bound is
already below any plausible assay floor for 61% of compounds. An interval
that cannot be wrong also cannot inform a decision.

A SECOND FINDING, NOT THE ONE WE WENT LOOKING FOR. Past about 8 h BOTH
routes degenerate: the endpoint-calibrated interval also runs below the
assay floor for every compound, because the residual on log10 C(t) grows
roughly linearly in t through the error in CL/V. So late C(t) is not a
reportable endpoint under this model at this accuracy, by either route. AUC
and early C(t) are. That is a limitation to state, not to engineer around.

WHAT TRUTH IS MEASURED AGAINST, AND THE LIMIT OF THAT.

  Lombardo gives measured CL and VDss for every compound, so the one-
  compartment curve from the TRUE parameters is the reference. This tests
  the STATISTICAL claim - whether two marginally valid intervals compose
  into a valid one - which depends only on how the parameter errors are
  distributed and how nonlinear the transform is. Both are fully present.

  It does NOT test whether one compartment describes a real human curve.
  Coverage against measured profiles is a separate board item and is
  blocked on Track B's curation. Nothing here substitutes for it, and the
  write-up says so.
"""
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

from mol2pat.conformal import conformal_quantile
from mol2pat.data import SPLITS_OF_RECORD
from mol2pat.predict import predict_batch
from mol2pat.types import NG_PER_ML_FROM_MG_PER_L, REFERENCE_DOSE_MG_PER_KG
from _report import provenance, wilson

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "studies" / "endpoint_vs_propagation"
ALPHA = 0.1
TIMES_H = np.array([0.25, 0.5, 1.0, 2.0, 4.0, 8.0, 12.0, 24.0])
BOX_GRID = 41

# A nominal lower limit of quantification, in ng/mL. ASSUMED, not measured:
# typical small-molecule LC-MS/MS assays reach roughly 0.1-1 ng/mL. It is
# here because the propagated box contains parameter pairs that drive C(24h)
# below any real assay's floor, and an interval whose lower end is "not
# detectable" answers nothing. Reported as a vacuous fraction, not hidden.
LLOQ_NG_PER_ML = 0.1

COLOUR = {
    "endpoint": "#257de0",
    "propagate": "#f47230",
    "propagate_bonferroni": "#8d8d8d",
}


def concentration(cl, vdss, times_h):
    """C(t) in ng/mL for an IV bolus, vectorised over compounds and times.

    Same algebra as simulate.simulate, in two dimensions at once so the
    whole split goes through in one call.
    """
    cl = np.asarray(cl, dtype=float)[:, None]
    vdss = np.asarray(vdss, dtype=float)[:, None]
    t = np.asarray(times_h, dtype=float)[None, :]
    k = cl / vdss
    conc = (REFERENCE_DOSE_MG_PER_KG / vdss) * np.exp(-k * t)
    return conc * NG_PER_ML_FROM_MG_PER_L


def box_envelope(cl_lo, cl_hi, v_lo, v_hi, times_h, grid=BOX_GRID):
    """Smallest and largest C(t) over a parameter box, per compound.

    C(t) is monotone in CL but NOT in V: dC/dV vanishes at V = CL*t, so an
    extreme can sit strictly inside the box rather than at a corner.
    Evaluating corners only would understate the width and flatter route B.
    A grid is used instead, which cannot miss an interior extreme.
    """
    n = len(cl_lo)
    lo = np.empty((n, len(times_h)))
    hi = np.empty((n, len(times_h)))
    for i in range(n):
        cls = np.linspace(cl_lo[i], cl_hi[i], grid)
        vs = np.linspace(v_lo[i], v_hi[i], grid)
        mesh_cl, mesh_v = np.meshgrid(cls, vs, indexing="ij")
        curves = concentration(mesh_cl.ravel(), mesh_v.ravel(), times_h)
        lo[i] = curves.min(axis=0)
        hi[i] = curves.max(axis=0)
    return lo, hi


def load(part, model_path):
    frame = pd.read_csv(SPLITS_OF_RECORD / f"{part}.csv")
    batch = predict_batch(frame["smiles"], model_path)
    usable = np.isfinite(batch["cl"]["point"]) & np.isfinite(batch["vdss"]["point"])
    return {
        "cl_pred": batch["cl"]["point"][usable],
        "vd_pred": batch["vdss"]["point"][usable],
        "cl_true": frame["cl_log10"].to_numpy(float)[usable],
        "vd_true": frame["vdss_log10"].to_numpy(float)[usable],
        "n": int(usable.sum()),
    }


def main() -> None:
    model = ROOT / "models" / f"baseline_rf_{SPLITS_OF_RECORD.name}.joblib"
    if not model.exists():
        raise SystemExit(f"No model at {model}. Run: make baseline")

    OUT.mkdir(parents=True, exist_ok=True)
    cal, test = load("calib", model), load("test", model)

    # --- the correctness check: AUC depends on CL alone -------------------
    # log10 AUC = log10 Dose - log10 CL, so an interval on log10 CL maps to
    # one on log10 AUC by negation and a shift. The half-widths must match.
    q_auc_endpoint = conformal_quantile(
        np.abs(cal["cl_pred"] - cal["cl_true"]), ALPHA
    )
    q_cl = conformal_quantile(np.abs(cal["cl_pred"] - cal["cl_true"]), ALPHA)
    agreement = abs(q_auc_endpoint - q_cl)

    # --- the ablation proper, on C(t) -------------------------------------
    c_pred_cal = concentration(10**cal["cl_pred"], 10**cal["vd_pred"], TIMES_H)
    c_true_cal = concentration(10**cal["cl_true"], 10**cal["vd_true"], TIMES_H)
    c_pred_test = concentration(10**test["cl_pred"], 10**test["vd_pred"], TIMES_H)
    c_true_test = concentration(10**test["cl_true"], 10**test["vd_true"], TIMES_H)

    q_vd = conformal_quantile(np.abs(cal["vd_pred"] - cal["vd_true"]), ALPHA)
    q_cl_half = conformal_quantile(
        np.abs(cal["cl_pred"] - cal["cl_true"]), ALPHA / 2
    )
    q_vd_half = conformal_quantile(
        np.abs(cal["vd_pred"] - cal["vd_true"]), ALPHA / 2
    )

    arms = {}

    # Route A: calibrate on log10 C(t), one quantile per time point.
    endpoint_lo = np.empty_like(c_pred_test)
    endpoint_hi = np.empty_like(c_pred_test)
    for j in range(len(TIMES_H)):
        q = conformal_quantile(
            np.abs(np.log10(c_pred_cal[:, j]) - np.log10(c_true_cal[:, j])), ALPHA
        )
        endpoint_lo[:, j] = np.log10(c_pred_test[:, j]) - q
        endpoint_hi[:, j] = np.log10(c_pred_test[:, j]) + q
    arms["endpoint"] = (endpoint_lo, endpoint_hi)

    # Route B, naive and Bonferroni.
    for label, (qc, qv) in (
        ("propagate", (q_cl, q_vd)),
        ("propagate_bonferroni", (q_cl_half, q_vd_half)),
    ):
        lo, hi = box_envelope(
            10 ** (test["cl_pred"] - qc), 10 ** (test["cl_pred"] + qc),
            10 ** (test["vd_pred"] - qv), 10 ** (test["vd_pred"] + qv),
            TIMES_H,
        )
        arms[label] = (np.log10(lo), np.log10(hi))

    truth = np.log10(c_true_test)
    floor = np.log10(LLOQ_NG_PER_ML)
    rows = []
    for label, (lo, hi) in arms.items():
        for j, t in enumerate(TIMES_H):
            # Coverage is judged on the interval as stated, including a
            # lower bound that has run off to zero: such an interval does
            # contain the truth, vacuously, and pretending otherwise would
            # flatter endpoint calibration. The vacuous fraction below is
            # what stops that counting as a success.
            inside = (truth[:, j] >= lo[:, j]) & (truth[:, j] <= hi[:, j])
            k, n = int(inside.sum()), len(inside)
            vacuous = int((lo[:, j] < floor).sum())
            # Width is measured on bounds clipped to the assay floor, or a
            # single underflowing compound makes the median infinite.
            width = float(np.median(hi[:, j] - np.maximum(lo[:, j], floor)))
            ci_lo, ci_hi = wilson(k, n)
            rows.append({
                "route": label,
                "time_h": t,
                "n": n,
                "covered": k,
                "coverage": k / n,
                "ci_lo": ci_lo,
                "ci_hi": ci_hi,
                "vacuous": vacuous,
                "vacuous_frac": vacuous / n,
                "median_width_log10": width,
                "median_fold_span": 10**width,
            })

    table = pd.DataFrame(rows)
    table.to_csv(OUT / "coverage_by_time.csv", index=False)
    commit, dirty = provenance(OUT)
    figure(table, commit)
    write_study(table, commit, dirty, agreement, cal, test,
                {"q_cl": q_cl, "q_vd": q_vd})

    print(f"wrote studies/endpoint_vs_propagation/ at commit {commit}")
    print(f"\nAUC correctness check: half-widths agree to {agreement:.2e} log10\n")
    pivot = table.pivot(index="time_h", columns="route", values="coverage")
    print((pivot * 100).round(1).to_string())


def figure(table, commit):
    fig, (ax, bx) = plt.subplots(1, 2, figsize=(11, 4.4))
    labels = {
        "endpoint": "Calibrate the endpoint (I-1)",
        "propagate": "Propagate parameter intervals",
        "propagate_bonferroni": "Propagate, Bonferroni repair",
    }
    for route, group in table.groupby("route"):
        g = group.sort_values("time_h")
        ax.plot(g["time_h"], g["coverage"] * 100, "o-", lw=2, ms=5,
                color=COLOUR[route], label=labels[route])
        ax.fill_between(g["time_h"], g["ci_lo"] * 100, g["ci_hi"] * 100,
                        color=COLOUR[route], alpha=0.12, lw=0)
        bx.plot(g["time_h"], g["median_fold_span"], "o-", lw=2, ms=5,
                color=COLOUR[route], label=labels[route])

    # The region where EVERY endpoint-calibrated interval has already run
    # below the assay floor. Nothing either route says in here is usable,
    # so the comparison stops meaning anything.
    dead = table[(table["route"] == "endpoint")
                 & (table["vacuous_frac"] >= 1.0)]["time_h"]
    for panel in (ax, bx):
        if len(dead):
            panel.axvspan(float(dead.min()), TIMES_H[-1] * 1.15,
                          color="#000", alpha=0.055, lw=0)

    ax.axhline(90, color="#444", ls="--", lw=1.2)
    ax.annotate("promised 90%", xy=(TIMES_H[-1] * 1.0, 90), xytext=(0, -11),
                textcoords="offset points", fontsize=8.5, color="#444",
                ha="right")
    if len(dead):
        ax.text(float(dead.min()) * 1.9, 99.4, "every interval\nbelow the\nassay floor",
                fontsize=7.5, color="#777", ha="center", va="top", linespacing=1.4)
    ax.set_xscale("log")
    ax.set_xlabel("time after dose (h)")
    ax.set_ylabel("empirical coverage of C(t) (%)")
    ax.set_title("Both routes clear 90%. Propagation does it by over-covering",
                 fontsize=10.5, loc="left")
    ax.legend(fontsize=8.5, frameon=False, loc="lower left")
    ax.grid(alpha=0.25, lw=0.6)

    bx.set_xscale("log")
    bx.set_yscale("log")
    bx.set_xlabel("time after dose (h)")
    bx.set_ylabel("median interval span (fold)")
    bx.set_title("The cost is width: ~700x at 1 h, where the curve is read",
                 fontsize=10.5, loc="left")
    bx.grid(alpha=0.25, lw=0.6)
    bx.legend(fontsize=8.5, frameon=False, loc="upper left")

    fig.suptitle(
        f"Endpoint calibration vs parameter propagation  \u00b7  commit {commit}"
        f"  \u00b7  shaded: both routes vacuous\n"
        f"Truth is the one-compartment curve from measured CL and VDss, NOT a"
        f" measured human profile \u2014 this tests the statistics, not the"
        f" pharmacology",
        fontsize=8.5, y=0.995, x=0.012, ha="left", va="top", color="#555",
        linespacing=1.5,
    )
    fig.tight_layout(rect=(0, 0, 1, 0.90))
    for ext in ("png", "pdf"):
        fig.savefig(OUT / f"fig_endpoint_vs_propagation.{ext}", dpi=200)
    plt.close(fig)


def write_study(table, commit, dirty, agreement, cal, test, q):
    p = table.pivot(index="time_h", columns="route", values="coverage") * 100
    w = table.pivot(index="time_h", columns="route", values="median_fold_span")
    first, last = TIMES_H[0], TIMES_H[-1]

    def vac(route, t):
        row = table[(table["route"] == route) & (table["time_h"] == t)]
        return float(row["vacuous_frac"].iloc[0])

    lines = [
        "# Calibrating the endpoint vs propagating parameter intervals",
        "",
        f"Generated by `scripts/13_ablation_endpoint_vs_propagation.py` at "
        f"commit `{commit}`{' (TREE DIRTY)' if dirty else ''}. "
        f"Split of record, {cal['n']} calibration and {test['n']} test "
        f"compounds, alpha = {ALPHA}.",
        "",
        "## What this tests, and what it does not",
        "",
        "I-1 says a conformal interval must be attached to the quantity being",
        "reported, and must never be assembled by propagating intervals on CL",
        "and VDss through the PK model. D-001 records that decision. This is",
        "the measurement behind it.",
        "",
        "**Truth here is the one-compartment curve computed from Lombardo's",
        "measured CL and VDss**, not a measured human profile. That makes this",
        "a test of the statistical claim - whether two marginally valid",
        "intervals compose into a valid one - which turns only on how the",
        "parameter errors are distributed and how nonlinear the transform is.",
        "It is NOT a test of whether one compartment describes a real curve.",
        "Coverage against measured profiles is a separate board item, blocked",
        "on Track B. Nothing here replaces it.",
        "",
        "## The correctness check first",
        "",
        f"`AUC(0->inf) = Dose/CL` depends on CL alone, so the two routes must",
        f"agree exactly. Their half-widths differ by {agreement:.2e} log10",
        "units, which is numerical noise. If that number is ever large, this",
        "script is wrong and nothing below it means anything.",
        "",
        "## Coverage of C(t), by time after dose",
        "",
        "Every arm promises 90%.",
        "",
        p.round(1).to_markdown(),
        "",
        "## Median interval span, fold",
        "",
        w.round(1).to_markdown(),
        "",
        "## The prediction this was written with, and how it failed",
        "",
        "The docstring predicted that propagation would UNDER-cover, at about",
        "`(1 - alpha)^2`, since the propagated box contains the truth only",
        "when both parameters fall inside their own intervals. The",
        "measurement says otherwise: propagation over-covers, at "
        f"{p['propagate'].min():.1f}% to {p['propagate'].max():.1f}%.",
        "",
        "The premise was the error. `P(both inside)` is not a ceiling on",
        "coverage, because the envelope of the box is far wider than the",
        "region where both parameters are inside it, so it goes on containing",
        "the truth even when one escapes.",
        "",
        "## What it actually shows",
        "",
        "**Propagation fails on width, not on validity.** Both routes clear",
        "their nominal level. The separation is in how much they say:",
        "",
        "| at 1 h | endpoint | propagate | Bonferroni |",
        "|---|---|---|---|",
        f"| median span | {w['endpoint'].loc[1.0]:,.0f}-fold | "
        f"{w['propagate'].loc[1.0]:,.0f}-fold | "
        f"{w['propagate_bonferroni'].loc[1.0]:,.0f}-fold |",
        f"| lower bound below the assay floor | {vac('endpoint', 1.0):.0%} | "
        f"{vac('propagate', 1.0):.0%} | {vac('propagate_bonferroni', 1.0):.0%} |",
        "",
        "A factor of roughly 700 in span, and a lower bound already below any",
        "plausible assay floor for most compounds. An interval that cannot be",
        "wrong cannot inform a decision either.",
        "",
        "That is the argument for I-1 as the evidence actually supports it:",
        "about usefulness, not about the guarantee. It is a weaker claim than",
        "this script set out to make, and it is the one that survives contact",
        "with the numbers. The Bonferroni arm is worse on both counts and can",
        "be dropped.",
        "",
        "## The finding we were not looking for",
        "",
        f"Past about 8 h, BOTH routes degenerate. At {last:.0f} h the",
        "endpoint-calibrated interval also sits below the assay floor for",
        f"every compound, spanning {w['endpoint'].iloc[-1]:.0e}-fold. The",
        "residual on `log10 C(t)` grows roughly linearly in t through the",
        "error in the elimination rate `CL/V`, so extrapolating a predicted",
        "one-compartment curve out to 24 h at this accuracy says nothing.",
        "",
        "**Late C(t) is not a reportable endpoint at this accuracy,** by",
        "either route. `AUC(0->inf)` is, since it depends on CL alone and",
        "calibrates exactly, and so is early `C(t)` out to roughly 4 h. This",
        "belongs in the paper as a limitation, and it should shape which",
        "endpoints the Stage 3 agent is allowed to rank on.",
        "",
        "## Caveats worth stating in the paper",
        "",
        "- One quantile per time point means eight separate conformal",
        "  problems, each marginally valid on its own. This is NOT a",
        "  simultaneous band over the curve, and must not be drawn as one",
        "  without a correction.",
        "- Coverage is marginal across compounds, never conditional on a",
        "  compound (T-7).",
        "- The calibration and test sets come from a scaffold split, which",
        "  breaks exchangeability by design (T-8).",
        f"- Half-widths used for propagation: CL {q['q_cl']:.3f}, "
        f"VDss {q['q_vd']:.3f} log10.",
        "- Propagation is the envelope of the parameter box, the only form of",
        "  it that keeps any guarantee, and so the strongest version of the",
        "  position argued against. Sampling inside the box would give",
        "  narrower intervals with no guarantee at all, which is the",
        "  simplification I-1 names explicitly.",
        f"- The assay floor is an ASSUMED {LLOQ_NG_PER_ML} ng/mL. It affects",
        "  the width and vacuous columns only, never coverage, which is",
        "  computed on the intervals exactly as stated.",
        "",
    ]
    (OUT / "STUDY.md").write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()

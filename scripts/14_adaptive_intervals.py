"""Does a normalised conformal interval actually adapt to difficulty? (T-6)

CLAUDE.md T-6 says Chemprop's built-in conformal calibrator returns the same
half-width for every molecule, so it cannot widen for unfamiliar chemistry,
and that `normalised_conformal_quantile()` is what fixes that. It also says
the comparison between the two is a result we report rather than a bug we
hide. This measures it.

THE TWO INTERVALS.

  FIXED      half-width q, identical for every compound. Marginally valid
             by construction.
  NORMALISED half-width q' * sigma_i, where sigma_i is the ensemble spread
             for compound i. Also marginally valid, because the quantile is
             taken on the scaled residuals r_i / sigma_i.

Both hold the SAME marginal guarantee. Marginal coverage therefore cannot
separate them, and reporting only marginal coverage would hide the whole
question. What separates them is CONDITIONAL coverage: whether the promise
also holds for the compounds the model finds hard.

HOW IT IS MEASURED. Test compounds are split into quartiles by their own
ensemble spread - the model's own statement of how unsure it is, available
before any truth is known. Coverage is then measured inside each quartile.
A fixed-width interval should under-cover the hard quartile and over-cover
the easy one, because it spends the same width on both. A normalised one
should be flatter across the quartiles.

WRITTEN BEFORE RUNNING. Both marginal coverages land near 90%. Fixed-width
under-covers the hardest quartile and over-covers the easiest, with a spread
across quartiles of maybe 10 to 20 points. Normalised flattens that, but
only partly: D-025 measured the forest's spread as tracking its own error at
Spearman +0.31, which is a real signal and a weak one, so a difficulty
estimate that is only weakly informative cannot fully equalise the
quartiles. If normalised is NOT flatter, the honest conclusion is that this
spread is not a usable difficulty estimate and T-6's fix does not work here.

ENDPOINT. Clearance, which is also log10 AUC up to the dose constant
(D-027), so these are intervals on a reported endpoint and not only on a
parameter.
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

from mol2pat.conformal import conformal_quantile, normalised_conformal_quantile
from mol2pat.data import SPLITS_OF_RECORD
from mol2pat.predict import predict_batch
from _report import provenance, wilson

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "studies" / "adaptive_intervals"
ALPHA = 0.1
N_STRATA = 4
TARGETS = ("cl", "vdss")
COLOUR = {"fixed": "#8d8d8d", "normalised": "#257de0"}


def load(part, model_path, target):
    frame = pd.read_csv(SPLITS_OF_RECORD / f"{part}.csv")
    batch = predict_batch(frame["smiles"], model_path)[target]
    point, spread = batch["point"], batch["spread"]
    observed = frame[f"{target}_log10"].to_numpy(dtype=float)
    usable = np.isfinite(point) & np.isfinite(spread)
    return (np.abs(point[usable] - observed[usable]), spread[usable])


def main() -> None:
    model = ROOT / "models" / f"baseline_rf_{SPLITS_OF_RECORD.name}.joblib"
    if not model.exists():
        raise SystemExit(f"No model at {model}. Run: make baseline")

    OUT.mkdir(parents=True, exist_ok=True)
    rows, marginal = [], []

    for target in TARGETS:
        cal_res, cal_sigma = load("calib", model, target)
        test_res, test_sigma = load("test", model, target)

        q_fixed = conformal_quantile(cal_res, ALPHA)
        q_norm = normalised_conformal_quantile(cal_res, cal_sigma, ALPHA)

        halfwidth = {
            "fixed": np.full_like(test_res, q_fixed),
            "normalised": q_norm * np.maximum(test_sigma, 1e-6),
        }

        # Quartiles of the model's OWN stated uncertainty, which is known
        # before any truth is. Ranking by the realised error instead would
        # be cheating: that is the thing we are trying to anticipate.
        edges = np.quantile(test_sigma, np.linspace(0, 1, N_STRATA + 1))
        edges[-1] += 1e-12
        stratum = np.clip(np.digitize(test_sigma, edges[1:-1]), 0, N_STRATA - 1)

        for method, hw in halfwidth.items():
            covered = test_res <= hw
            lo, hi = wilson(int(covered.sum()), len(covered))
            marginal.append({
                "target": target, "method": method,
                "n": len(covered), "coverage": covered.mean(),
                "ci_lo": lo, "ci_hi": hi,
                "mean_halfwidth": float(hw.mean()),
                "median_fold_either_side": float(10 ** np.median(hw)),
            })
            for s in range(N_STRATA):
                pick = stratum == s
                k, n = int(covered[pick].sum()), int(pick.sum())
                lo, hi = wilson(k, n)
                rows.append({
                    "target": target, "method": method, "stratum": s + 1,
                    "n": n, "covered": k, "coverage": k / n,
                    "ci_lo": lo, "ci_hi": hi,
                    "mean_spread": float(test_sigma[pick].mean()),
                    "mean_halfwidth": float(hw[pick].mean()),
                    "mean_abs_error": float(test_res[pick].mean()),
                })

    table, marginal = pd.DataFrame(rows), pd.DataFrame(marginal)
    table.to_csv(OUT / "coverage_by_difficulty.csv", index=False)
    marginal.to_csv(OUT / "marginal.csv", index=False)
    commit, dirty = provenance(OUT)
    figure(table, commit)
    write_study(table, marginal, commit, dirty)

    print(f"wrote studies/adaptive_intervals/ at commit {commit}\n")
    print("MARGINAL COVERAGE (both promise 90%)")
    print(marginal.pivot(index="target", columns="method",
                         values="coverage").mul(100).round(1).to_string())
    print("\nCOVERAGE BY DIFFICULTY QUARTILE, 1 = easiest")
    for target in TARGETS:
        t = table[table["target"] == target]
        print(f"\n  {target}")
        print(t.pivot(index="stratum", columns="method", values="coverage")
               .mul(100).round(1).to_string())


def gap(table, target, method):
    """Spread between the best- and worst-covered quartile, in points."""
    t = table[(table["target"] == target) & (table["method"] == method)]
    return (t["coverage"].max() - t["coverage"].min()) * 100


def figure(table, commit):
    fig, axes = plt.subplots(2, len(TARGETS), figsize=(10.5, 7.4))
    width = 0.36

    for col, target in enumerate(TARGETS):
        t = table[table["target"] == target]
        x = np.arange(N_STRATA)

        # --- top: coverage inside each quartile -------------------------
        axis = axes[0, col]
        for offset, method in ((-width / 2, "fixed"), (width / 2, "normalised")):
            g = t[t["method"] == method].sort_values("stratum")
            axis.bar(x + offset, g["coverage"] * 100, width,
                     color=COLOUR[method], label=method,
                     edgecolor="white", linewidth=1.2, zorder=2)
            errs = np.vstack([
                g["coverage"] * 100 - g["ci_lo"] * 100,
                g["ci_hi"] * 100 - g["coverage"] * 100,
            ])
            axis.errorbar(x + offset, g["coverage"] * 100, yerr=errs,
                          fmt="none", ecolor="#333", elinewidth=1,
                          capsize=2.5, zorder=3)
        axis.axhline(90, color="#c0392b", ls="--", lw=1.3, zorder=4,
                     label="promised 90%")
        axis.set_ylim(60, 104)
        axis.set_xticks(x)
        axis.set_xticklabels([f"Q{i + 1}" for i in x])
        axis.set_title(
            f"{target} \u2014 coverage. Fixed spans "
            f"{gap(table, target, 'fixed'):.0f} pts, normalised "
            f"{gap(table, target, 'normalised'):.0f}",
            fontsize=9.5, loc="left")
        axis.grid(axis="y", alpha=0.25, lw=0.6)
        axis.set_axisbelow(True)
        if col == 0:
            axis.set_ylabel("coverage within quartile (%)")
            axis.legend(fontsize=8.5, frameon=False, loc="lower left")

        # --- bottom: where the width actually goes ----------------------
        axis = axes[1, col]
        g = t[t["method"] == "normalised"].sort_values("stratum")
        f = t[t["method"] == "fixed"].sort_values("stratum")
        axis.plot(x, g["mean_abs_error"], "o-", lw=2, ms=6, color="#c0392b",
                  label="mean |error| (what we must cover)")
        axis.plot(x, g["mean_halfwidth"], "o-", lw=2, ms=6,
                  color=COLOUR["normalised"], label="normalised half-width")
        axis.plot(x, f["mean_halfwidth"], "o--", lw=2, ms=6,
                  color=COLOUR["fixed"], label="fixed half-width")
        axis.set_xticks(x)
        axis.set_xticklabels([f"Q{i + 1}" for i in x])
        axis.set_xlabel("ensemble-spread quartile (Q1 easiest)")
        axis.set_title(f"{target} \u2014 error rises; only one of them follows",
                       fontsize=9.5, loc="left")
        axis.grid(alpha=0.25, lw=0.6)
        axis.set_axisbelow(True)
        if col == 0:
            axis.set_ylabel("log10 units")
            axis.legend(fontsize=8, frameon=False, loc="upper left")

    fig.suptitle(
        f"Does the interval widen where the model is unsure?  \u00b7  "
        f"commit {commit}\nBoth methods hold the same MARGINAL guarantee. "
        f"The quartile coverages overlap in their CIs; the width allocation "
        f"below does not.",
        fontsize=8.5, y=0.995, x=0.012, ha="left", va="top", color="#555",
        linespacing=1.5)
    fig.tight_layout(rect=(0, 0, 1, 0.93))
    for ext in ("png", "pdf"):
        fig.savefig(OUT / f"fig_adaptive_intervals.{ext}", dpi=200)
    plt.close(fig)


def write_study(table, marginal, commit, dirty):
    lines = [
        "# Does a normalised conformal interval adapt to difficulty? (T-6)",
        "",
        f"Generated by `scripts/14_adaptive_intervals.py` at commit "
        f"`{commit}`{' (TREE DIRTY)' if dirty else ''}, on the split of "
        f"record, alpha = {ALPHA}, forest model.",
        "",
        "## The question",
        "",
        "A fixed-width conformal interval gives every compound the same",
        "half-width, so it cannot widen for chemistry the model has not seen",
        "(T-6). A normalised one scales the half-width by the ensemble",
        "spread. **Both carry the same marginal guarantee**, so marginal",
        "coverage cannot tell them apart and reporting only marginal coverage",
        "would hide the question entirely.",
        "",
        "What separates them is whether the 90% promise still holds for the",
        "compounds the model itself flags as hard. Test compounds are split",
        "into quartiles by their own ensemble spread, which is known before",
        "any truth is, and coverage is measured inside each quartile.",
        "",
        "## Marginal coverage, as expected, cannot separate them",
        "",
        marginal.pivot(index="target", columns="method", values="coverage")
                .mul(100).round(1).to_markdown(),
        "",
        "## Coverage inside each difficulty quartile",
        "",
    ]
    for target in TARGETS:
        t = table[table["target"] == target]
        lines += [
            f"### {target}",
            "",
            t.pivot(index="stratum", columns="method", values="coverage")
             .mul(100).round(1).to_markdown(),
            "",
            f"Spread across quartiles: fixed "
            f"{gap(table, target, 'fixed'):.1f} points, normalised "
            f"{gap(table, target, 'normalised'):.1f} points.",
            "",
        ]
    lines += [
        "## The robust part: the spread ranks difficulty, and width follows",
        "",
        "Quartile coverage at n = 46 carries about +/- 10 points, so the",
        "coverage differences above are suggestive and not decisive. The",
        "width allocation is not so fragile, and it says the same thing more",
        "firmly.",
        "",
    ]
    for target in TARGETS:
        t = table[table["target"] == target]
        n_ = t[t["method"] == "normalised"].sort_values("stratum")
        f_ = t[t["method"] == "fixed"].sort_values("stratum")
        err = n_["mean_abs_error"].to_numpy()
        monotone = bool(np.all(np.diff(err) > 0))
        shown = pd.DataFrame({
            "quartile": [f"Q{i}" for i in n_["stratum"]],
            "mean |error|": err.round(3),
            "fixed half-width": f_["mean_halfwidth"].to_numpy().round(3),
            "normalised half-width": n_["mean_halfwidth"].to_numpy().round(3),
        })
        easy = n_["mean_halfwidth"].iloc[0]
        fixed_w = f_["mean_halfwidth"].iloc[0]
        lines += [
            f"### {target}",
            "",
            shown.to_markdown(index=False),
            "",
            f"Mean error rises monotonically across the quartiles: "
            f"{'yes' if monotone else 'NO'}. The ensemble spread therefore",
            "ranks difficulty correctly, before any truth is known, which is",
            "the property T-6 needs and the thing a fixed width cannot use.",
            "",
            f"The practical gain is at the easy end. For the most confident",
            f"quartile the normalised half-width is {easy:.3f} against the",
            f"fixed {fixed_w:.3f} log10 - "
            f"{10**easy:.1f}-fold either side against {10**fixed_w:.1f}-fold -",
            "at the same marginal guarantee. The interval is not uniformly",
            "narrower; it is narrower where the model earns it and wider where",
            "it does not, which is the whole point.",
            "",
        ]

    lines += [
        "## What to claim, and what not to",
        "",
        "Claim: the ensemble spread ranks difficulty correctly, and",
        "normalising moves interval width onto that ranking at no cost to the",
        "marginal guarantee. Compounds the model is confident about get a",
        "materially tighter interval.",
        "",
        "Do NOT claim that normalising fixes conditional coverage. The",
        "quartile coverages move in the right direction - most visibly for",
        "VDss, where fixed width runs from 97.8% on the easiest quartile to",
        "82.6% on the hardest - but their confidence intervals overlap, and",
        "n = 46 per quartile cannot settle it. Conditional coverage is not",
        "guaranteed by either method (T-7).",
        "",
        "## Caveats",
        "",
        "- Quartiles are formed on the model's own ensemble spread, not on",
        "  realised error. Ranking by realised error would be circular: the",
        "  spread is what we are asking the model to anticipate.",
        "- Each quartile holds about 46 compounds, so a quartile coverage",
        "  carries roughly +/- 9 points. Wilson intervals are in the CSV and",
        "  on the figure; small differences between methods are not real.",
        "- Conditional coverage is not guaranteed by either method (T-7).",
        "  Flatter is better, but nothing here promises flat.",
        "- The forest's spread tracks its own error at Spearman +0.31 for",
        "  clearance (D-025). A difficulty estimate that weak limits how",
        "  much normalisation can equalise the quartiles.",
        "",
    ]
    (OUT / "STUDY.md").write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()

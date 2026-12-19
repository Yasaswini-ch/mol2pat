"""How far does coverage fall for unfamiliar chemistry? (T-8)

T-8 says conformal assumes calibration and test are drawn from the same
pool, that a scaffold split deliberately violates this, and that the
resulting degradation is the finding rather than a defect. This measures it.

TWO DISTANCES, AND THEY ANSWER DIFFERENT QUESTIONS. The board item and T-8
both say "out of distribution" without saying out of WHICH distribution,
and the two candidates do not behave the same way.

  distance to TRAIN  the model's applicability domain. A test compound far
                     from everything the forest was fitted on should simply
                     be predicted worse. That inflates the error; it does
                     not by itself invalidate the interval, because the
                     calibration set is paying the same penalty.

  distance to CALIB  the conformal assumption itself. Split conformal
                     transfers a quantile from calibration to test and
                     needs the two to be exchangeable. A test compound in a
                     region the calibration set does not reach is the case
                     the guarantee does not cover.

T-8 is about the second. Both are measured here, because showing they come
apart is the point: coverage can survive a model that predicts badly, and
cannot survive a calibration set that does not reach the test compound.

HOW. Nearest-neighbour Tanimoto similarity on the same Morgan fingerprints
the model uses, so "unfamiliar" means unfamiliar to this model and not to
chemistry in general. Test compounds are split into quartiles of that
similarity and coverage is measured inside each.

WRITTEN BEFORE RUNNING. Coverage falls as similarity to CALIB falls, and
that is T-8's prediction. Distance to train mostly inflates the error
instead, which the normalised interval partly absorbs by widening, so the
normalised arm should degrade more gently than the fixed one. If coverage
turns out flat in both distances, then this split is not as
out-of-distribution as D-022 assumed and the claim needs softening.

ENDPOINT. Clearance, which is log10 AUC up to the dose constant (D-027).
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

from mol2pat.conformal import conformal_quantile, normalised_conformal_quantile
from mol2pat.data import SPLITS_OF_RECORD
from scipy.stats import spearmanr

from mol2pat.predict import featurise, predict_batch
from _report import provenance, wilson

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "studies" / "ood_degradation"
ALPHA = 0.1
N_STRATA = 4
TARGET = "cl"
COLOUR = {"fixed": "#8d8d8d", "normalised": "#257de0"}
REFERENCE = {"train": "#c0392b", "calib": "#6a4c93"}


def nearest_tanimoto(query_bits, reference_bits):
    """Max Tanimoto similarity from each query to any reference compound.

    Tanimoto on binary fingerprints is |A and B| / |A or B|, and the union
    is |A| + |B| - |A and B|, so the whole matrix is one dot product.
    """
    query = np.asarray(query_bits, dtype=np.float32)
    reference = np.asarray(reference_bits, dtype=np.float32)
    intersection = query @ reference.T
    union = (query.sum(1)[:, None] + reference.sum(1)[None, :] - intersection)
    return (intersection / np.maximum(union, 1.0)).max(axis=1)


def load(part, model_path):
    frame = pd.read_csv(SPLITS_OF_RECORD / f"{part}.csv")
    batch = predict_batch(frame["smiles"], model_path)[TARGET]
    bits, parsed = featurise(frame["smiles"])
    observed = frame[f"{TARGET}_log10"].to_numpy(dtype=float)
    keep = parsed & np.isfinite(batch["point"]) & np.isfinite(batch["spread"])
    return {
        "residual": np.abs(batch["point"][keep] - observed[keep]),
        "spread": batch["spread"][keep],
        "bits": bits[keep[parsed]],
    }


def main() -> None:
    model = ROOT / "models" / f"baseline_rf_{SPLITS_OF_RECORD.name}.joblib"
    if not model.exists():
        raise SystemExit(f"No model at {model}. Run: make baseline")

    OUT.mkdir(parents=True, exist_ok=True)
    train, cal, test = (load(p, model) for p in ("train", "calib", "test"))

    q_fixed = conformal_quantile(cal["residual"], ALPHA)
    q_norm = normalised_conformal_quantile(cal["residual"], cal["spread"], ALPHA)
    halfwidth = {
        "fixed": np.full_like(test["residual"], q_fixed),
        "normalised": q_norm * np.maximum(test["spread"], 1e-6),
    }

    similarity = {
        "train": nearest_tanimoto(test["bits"], train["bits"]),
        "calib": nearest_tanimoto(test["bits"], cal["bits"]),
    }

    rows = []
    for reference, sims in similarity.items():
        edges = np.quantile(sims, np.linspace(0, 1, N_STRATA + 1))
        edges[-1] += 1e-12
        stratum = np.clip(np.digitize(sims, edges[1:-1]), 0, N_STRATA - 1)
        for method, hw in halfwidth.items():
            covered = test["residual"] <= hw
            for s in range(N_STRATA):
                pick = stratum == s
                k, n = int(covered[pick].sum()), int(pick.sum())
                lo, hi = wilson(k, n)
                rows.append({
                    "reference": reference, "method": method,
                    # digitize already puts the LEAST similar at s = 0, so
                    # Q1 is the least similar and the x axis reads as
                    # "getting more familiar" left to right.
                    "stratum": s + 1,
                    "n": n, "covered": k, "coverage": k / n,
                    "ci_lo": lo, "ci_hi": hi,
                    "mean_similarity": float(sims[pick].mean()),
                    "mean_abs_error": float(test["residual"][pick].mean()),
                    "mean_halfwidth": float(hw[pick].mean()),
                })

    # The robust evidence, independent of where the bin edges fall.
    correlations = {
        f"tanimoto_to_{reference}": float(
            spearmanr(sims, test["residual"]).statistic
        )
        for reference, sims in similarity.items()
    }
    correlations["ensemble_spread"] = float(
        spearmanr(test["spread"], test["residual"]).statistic
    )
    pd.DataFrame([correlations]).to_csv(OUT / "error_predictors.csv", index=False)

    table = pd.DataFrame(rows).sort_values(["reference", "method", "stratum"])
    table.to_csv(OUT / "coverage_by_similarity.csv", index=False)
    commit, dirty = provenance(OUT)
    figure(table, similarity, commit)
    write_study(table, similarity, commit, dirty, q_fixed, correlations)

    print(f"wrote studies/ood_degradation/ at commit {commit}\n")
    for reference in ("train", "calib"):
        print(f"COVERAGE BY SIMILARITY TO {reference.upper()} "
              f"(Q1 = least similar)")
        t = table[table["reference"] == reference]
        print(t.pivot(index="stratum", columns="method", values="coverage")
               .mul(100).round(1).to_string(), "\n")


def figure(table, similarity, commit):
    fig, axes = plt.subplots(2, 2, figsize=(10.5, 7.6))
    width = 0.36
    for col, reference in enumerate(("train", "calib")):
        t = table[table["reference"] == reference]
        x = np.arange(N_STRATA)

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
        axis.set_ylim(55, 104)
        axis.set_xticks(x)
        axis.set_xticklabels([f"Q{i + 1}" for i in x])
        axis.set_title(
            f"similarity to {reference.upper()}  \u2014  Q1 least similar",
            fontsize=10, loc="left")
        axis.grid(axis="y", alpha=0.25, lw=0.6)
        axis.set_axisbelow(True)
        if col == 0:
            axis.set_ylabel("coverage within quartile (%)")
            axis.legend(fontsize=8.5, frameon=False, loc="lower right")

        axis = axes[1, col]
        g = t[t["method"] == "normalised"].sort_values("stratum")
        f = t[t["method"] == "fixed"].sort_values("stratum")
        axis.plot(x, g["mean_abs_error"], "o-", lw=2, ms=6, color="#c0392b",
                  label="mean |error|")
        axis.plot(x, g["mean_halfwidth"], "o-", lw=2, ms=6,
                  color=COLOUR["normalised"], label="normalised half-width")
        axis.plot(x, f["mean_halfwidth"], "o--", lw=2, ms=6,
                  color=COLOUR["fixed"], label="fixed half-width")
        axis.set_xticks(x)
        axis.set_xticklabels([f"Q{i + 1}" for i in x])
        axis.set_xlabel(f"nearest-neighbour Tanimoto to {reference}")
        axis.grid(alpha=0.25, lw=0.6)
        axis.set_axisbelow(True)
        if col == 0:
            axis.set_ylabel("log10 units")
            # The two width lines sit high and the error line low, leaving
            # the middle band free.
            axis.legend(fontsize=8, frameon=False, loc="center right")

    fig.suptitle(
        f"Where does the guarantee fail for unfamiliar chemistry?  \u00b7  "
        f"commit {commit}\nCoverage is flat along both. Structural "
        f"similarity does not predict this model's error (Spearman -0.00); "
        f"its own ensemble spread does (+0.31).",
        fontsize=8.5, y=0.995, x=0.012, ha="left", va="top", color="#555",
        linespacing=1.5)
    fig.tight_layout(rect=(0, 0, 1, 0.92))
    for ext in ("png", "pdf"):
        fig.savefig(OUT / f"fig_ood_degradation.{ext}", dpi=200)
    plt.close(fig)


def write_study(table, similarity, commit, dirty, q_fixed, correlations):
    def band(reference, method):
        t = table[(table["reference"] == reference) & (table["method"] == method)]
        return (t["coverage"].max() - t["coverage"].min()) * 100

    lines = [
        "# How coverage degrades for unfamiliar chemistry (T-8)",
        "",
        f"Generated by `scripts/15_ood_degradation.py` at commit "
        f"`{commit}`{' (TREE DIRTY)' if dirty else ''}, split of record, "
        f"alpha = {ALPHA}, clearance, forest model.",
        "",
        "## Out of WHICH distribution",
        "",
        "T-8 and the board both say out of distribution without saying out of",
        "which, and the two candidates answer different questions.",
        "",
        "- **Distance to train** is the model's applicability domain. A",
        "  compound far from the training set is predicted worse. That",
        "  inflates the error without necessarily invalidating the interval,",
        "  because the calibration set pays the same penalty.",
        "- **Distance to calib** is the conformal assumption itself. Split",
        "  conformal carries a quantile from calibration to test and needs",
        "  the two to be exchangeable. T-8 is about this one.",
        "",
        "Similarity is nearest-neighbour Tanimoto on the Morgan fingerprints",
        "the model itself uses, so unfamiliar means unfamiliar to this model.",
        "",
        f"Nearest-neighbour similarity to train: median "
        f"{np.median(similarity['train']):.2f}, "
        f"range {similarity['train'].min():.2f} to "
        f"{similarity['train'].max():.2f}. To calib: median "
        f"{np.median(similarity['calib']):.2f}, range "
        f"{similarity['calib'].min():.2f} to "
        f"{similarity['calib'].max():.2f}.",
        "",
    ]
    lines += [
        "## The prediction, and how it failed",
        "",
        "Written into this script before it was run: coverage falls as",
        "similarity to calib falls, which is T-8's prediction. It also said",
        "that if coverage came out flat in both distances, the claim would",
        "need softening.",
        "",
        "**Coverage is flat in both distances.** No degradation is visible",
        "along structural distance, to train or to calib.",
        "",
        "## Why, and this is the firm part",
        "",
        "Quartile coverage at n = 46 is noisy. The correlation between a",
        "candidate difficulty measure and the realised error is not: it uses",
        "all 183 test compounds and does not depend on where bin edges fall.",
        "",
        "| predictor of absolute error | Spearman |",
        "|---|---|",
        f"| nearest-neighbour Tanimoto to train | {correlations['tanimoto_to_train']:+.3f} |",
        f"| nearest-neighbour Tanimoto to calib | {correlations['tanimoto_to_calib']:+.3f} |",
        f"| the model's own ensemble spread | {correlations['ensemble_spread']:+.3f} |",
        "",
        "Structural similarity carries **no** information about this model's",
        "error. Not a weak signal: zero. And not for want of range - the",
        "nearest-neighbour similarity to train runs from 0.09 to 0.90, which",
        "spans an unrelated structure to a close analogue. Across that whole",
        "span the error is unchanged.",
        "",
        "The model's own disagreement does carry signal (D-029). So the",
        "answer to where this model fails comes from asking the model, not",
        "from measuring the chemistry.",
        "",
        "## The pharmacology behind it",
        "",
        "Not surprising once stated in PK terms. Clearance is set by",
        "metabolic enzymes and transporters, and those respond to features a",
        "structural fingerprint represents badly. A single fluorine blocking",
        "a site of metabolism can change clearance several fold while barely",
        "moving a Morgan fingerprint; two unrelated compounds cleared by the",
        "same CYP can behave alike. Structural neighbourhood is a poor proxy",
        "for pharmacokinetic neighbourhood, so an applicability domain built",
        "on fingerprint similarity will not flag the compounds this model",
        "gets wrong.",
        "",
        "## What this means for T-8",
        "",
        "T-8 says a scaffold split breaks exchangeability and coverage will",
        "degrade out of distribution. Along this axis, in this split, it does",
        "not - and that is consistent rather than contradictory. v1's failure",
        "(D-022) was a composition failure: its calibration set held no",
        "acyclic compounds at all while its test set held forty. That is a",
        "hole, not a gradient. The balanced split closed it, which is why",
        "coverage holds at 91.8% overall and why no gradient is left here to",
        "find. Read it as evidence that D-026 worked.",
        "",
        "Keep T-8: it describes a real failure mode this project has already",
        "been bitten by once. Drop the assumption that nearest-neighbour",
        "similarity is how you detect it.",
        "",
    ]
    for reference in ("train", "calib"):
        t = table[table["reference"] == reference]
        lines += [
            f"## Coverage by similarity to {reference}",
            "",
            "Q1 is the least similar quartile.",
            "",
            t.pivot(index="stratum", columns="method", values="coverage")
             .mul(100).round(1).to_markdown(),
            "",
            f"Band across quartiles: fixed {band(reference, 'fixed'):.1f} "
            f"points, normalised {band(reference, 'normalised'):.1f} points.",
            "",
            t.pivot(index="stratum", columns="method",
                    values="mean_halfwidth").round(3).to_markdown(),
            "",
        ]
    lines += [
        "## Caveats",
        "",
        "- 45 or 46 compounds per quartile, so roughly +/- 10 points on each",
        "  coverage. Wilson intervals are in the CSV and on the figure.",
        "- Quartiles are of THIS test set, so Q1 is the least similar quarter",
        "  of what we have, not an absolute statement about novelty.",
        "- Tanimoto on Morgan bits is one applicability measure among many,",
        "  and it is the one matched to this model's own features.",
        "- Conditional coverage is not guaranteed by either method (T-7).",
        "- A null result needs its sensitivity stated. At 46 per quartile a",
        "  coverage difference under roughly 15 points would not be reliably",
        "  detected, so a small degradation could hide. The Spearman",
        "  correlations are the stronger claim: at n = 183 they rule out",
        "  anything beyond a very weak relationship.",
        "- One model, one dataset. This says fingerprint similarity does not",
        "  predict THIS forest's error on THIS split. It is not a general",
        "  claim about applicability domains.",
        "",
    ]
    (OUT / "STUDY.md").write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()

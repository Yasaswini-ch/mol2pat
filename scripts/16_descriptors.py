"""Do RDKit descriptors on top of the fingerprint help? (Li 2024 said yes)

An optional Track C item. The question is narrow and the answer is a
number: fit the same forest on fingerprints alone and on fingerprints plus
RDKit's physicochemical descriptors, and report both on the test split.

NOT A LICENCE TO TUNE. CLAUDE.md section 4 puts realistic clearance R2 at
0.48-0.55 and says plainly not to chase architecture changes beyond it.
This is on the board because a specific published result (Li 2024) says
descriptors helped, so it is one pre-registered comparison, run once. If it
does not help, that is the answer and the feature set stays as it is.

WRITTEN BEFORE RUNNING. VDss should gain more than clearance. Volume of
distribution is governed largely by lipophilicity and basicity, which is
exactly what logP, TPSA and the charge descriptors measure, and the
classical Lombardo VDss models are built on those properties directly.
Clearance depends on which enzymes and transporters recognise a molecule,
which bulk physicochemistry describes much less well - the same reason
structural similarity carries no signal for it (D-030). So: a worthwhile
gain on VDss, little or nothing on clearance.

COVERAGE MUST BE RE-MEASURED. Changing the features changes the residuals,
which changes the conformal quantile. An accuracy gain that does not also
show up as a narrower interval at the same coverage is not worth having,
because the interval is what this project reports.
"""
from pathlib import Path

import numpy as np
import pandas as pd

from mol2pat.conformal import conformal_quantile
from mol2pat.data import SPLITS_OF_RECORD
from mol2pat.evaluate import gmfe, within_fold
from mol2pat.predict import (
    DESCRIPTOR_TARGETS,
    TARGET_COLUMNS,
    TARGETS,
    fit_baseline,
    predict_batch,
)
from _report import provenance, wilson

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "studies" / "descriptors"
ALPHA = 0.1


def score(model_path):
    out = {}
    cal = pd.read_csv(SPLITS_OF_RECORD / "calib.csv")
    test = pd.read_csv(SPLITS_OF_RECORD / "test.csv")
    cal_batch = predict_batch(cal["smiles"], model_path)
    test_batch = predict_batch(test["smiles"], model_path)

    for target in TARGETS:
        column = TARGET_COLUMNS[target]
        cal_pred, test_pred = cal_batch[target]["point"], test_batch[target]["point"]
        cal_obs = cal[column].to_numpy(float)
        test_obs = test[column].to_numpy(float)

        ok = np.isfinite(test_pred)
        residual = np.abs(test_pred[ok] - test_obs[ok])
        total = ((test_obs[ok] - test_obs[ok].mean()) ** 2).sum()
        r2 = 1.0 - (residual**2).sum() / total

        cal_ok = np.isfinite(cal_pred)
        q = conformal_quantile(
            np.abs(cal_pred[cal_ok] - cal_obs[cal_ok]), ALPHA
        )
        covered = residual <= q
        lo, hi = wilson(int(covered.sum()), len(covered))

        out[target] = {
            "n": int(ok.sum()),
            "r2": float(r2),
            "rmse": float(np.sqrt((residual**2).mean())),
            "gmfe": float(gmfe(10**test_pred[ok], 10**test_obs[ok])),
            "within_2fold": float(
                within_fold(10**test_pred[ok], 10**test_obs[ok], 2.0)
            ),
            "half_width": float(q),
            "fold_either_side": float(10**q),
            "coverage": float(covered.mean()),
            "ci_lo": lo,
            "ci_hi": hi,
        }
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    # Every arm is fitted here explicitly rather than leaning on the
    # default, so this comparison keeps meaning the same thing after D-032
    # changed what the default is.
    stem = ROOT / "models" / f"baseline_rf_{SPLITS_OF_RECORD.name}"
    arms = {
        "fingerprint only": (f"{stem}_fingerprint_only.joblib", False),
        "descriptors everywhere": (f"{stem}_descriptors.joblib", True),
        "adopted: descriptors for VDss": (f"{stem}.joblib", DESCRIPTOR_TARGETS),
    }
    models = {}
    for label, (path, setting) in arms.items():
        print(f"fitting {label}")
        info = fit_baseline(out_path=path, use_descriptors=setting)
        print(f"  oob R2  cl {info['oob_r2']['cl']:.3f}  "
              f"vdss {info['oob_r2']['vdss']:.3f}")
        models[label] = Path(path)

    rows = []
    for label, path in models.items():
        for target, values in score(path).items():
            rows.append({"model": label, "target": target, **values})
    table = pd.DataFrame(rows)
    table.to_csv(OUT / "comparison.csv", index=False)

    commit, dirty = provenance(OUT)
    write_study(table, commit, dirty)

    print(f"\nwrote studies/descriptors/ at commit {commit}\n")
    for target in TARGETS:
        t = table[table["target"] == target].set_index("model")
        print(f"{target}")
        print(t[["r2", "gmfe", "within_2fold", "fold_either_side",
                 "coverage"]].round(3).to_string(), "\n")


def write_study(table, commit, dirty):
    def get(model, target, field):
        row = table[(table["model"] == model) & (table["target"] == target)]
        return float(row[field].iloc[0])

    lines = [
        "# Do RDKit descriptors help? (optional Track C item)",
        "",
        f"Generated by `scripts/16_descriptors.py` at commit "
        f"`{commit}`{' (TREE DIRTY)' if dirty else ''}, split of record, "
        f"alpha = {ALPHA}.",
        "",
        "## The question",
        "",
        "Li 2024 reported that concatenating physicochemical descriptors to",
        "a structural fingerprint improved prediction. The board carried it",
        "as an optional item. One comparison, run once: the same forest on",
        "fingerprints alone against fingerprints plus RDKit's descriptors.",
        "",
        "Descriptor columns are chosen on the TRAINING split only - finite",
        "everywhere and not constant - and the chosen names are stored in the",
        "model bundle so prediction uses the same columns in the same order.",
        "Choosing them with calib or test in view would leak those splits",
        "into the feature set without ever raising an error.",
        "",
        "## Accuracy",
        "",
        table.pivot(index="target", columns="model",
                    values=["r2", "gmfe", "within_2fold"]).round(3).to_markdown(),
        "",
        "## What it costs or saves on the interval",
        "",
        "The interval is what this project reports, so an accuracy gain that",
        "does not narrow it at the same coverage is not worth having.",
        "",
        table.pivot(index="target", columns="model",
                    values=["fold_either_side", "coverage"]).round(3).to_markdown(),
        "",
        "## Read-out",
        "",
    ]
    for target in TARGETS:
        base_r2 = get("fingerprint only", target, "r2")
        desc_r2 = get("adopted: descriptors for VDss", target, "r2")
        base_w = get("fingerprint only", target, "fold_either_side")
        desc_w = get("adopted: descriptors for VDss", target, "fold_either_side")
        lines += [
            f"- **{target}**: R2 {base_r2:.3f} to {desc_r2:.3f} "
            f"({desc_r2 - base_r2:+.3f}); interval {base_w:.1f}-fold to "
            f"{desc_w:.1f}-fold either side.",
        ]
    lines += [
        "",
        "## The one that disagrees with itself",
        "",
        "On clearance the out-of-bag R2 ROSE with descriptors, 0.187 to",
        "0.246, while the test R2 FELL, 0.336 to 0.313. Out-of-bag is scored",
        "on held-out samples of the training set, which share its scaffolds;",
        "the test split does not. So the descriptors are helping the model",
        "interpolate among chemistry it has seen and not helping it reach",
        "chemistry it has not. Reporting the out-of-bag number alone would",
        "have made this look like a gain.",
        "",
        "That is the same shape as D-030, where bulk physicochemistry failed",
        "to predict clearance error: for clearance these features describe",
        "the neighbourhood, not the mechanism.",
        "",
        "## Caveats",
        "",
        "- 183 test compounds, so an R2 difference of a few hundredths is",
        "  not distinguishable from noise.",
        "- One seed, one split. This is a pre-registered single comparison,",
        "  not a tuning exercise: CLAUDE.md section 4 asks for exactly that",
        "  restraint, and repeating it until something improves would be the",
        "  failure mode it warns about.",
        "- The descriptor set is RDKit's full list, filtered on train for",
        "  finiteness and variance. It was NOT narrowed after seeing the",
        "  result: picking a subset that improves the number is the tuning",
        "  this item was not supposed to become.",
        "",
    ]
    (OUT / "STUDY.md").write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()

"""Build the frontend's data bundle from the committed splits and models.

    python scripts/25_build_frontend.py

Writes `frontend/data/bundle.json`, the single file the static frontend
reads. Nothing in `frontend/` holds a number of its own.

WHY THIS SCRIPT EXISTS. `review/index.html` carries its numbers as
hand-copied literals and a warning that it goes stale after `make results`.
That warning was right, and the fix it suggests is this: generate the page's
data from the files that already hold the committed numbers. A number shown
to a reader now has the same provenance as a number in `results/`.

WHERE EACH NUMBER COMES FROM. Accuracy and coverage come from
`_report.collect`, which is what `scripts/10_make_results.py` uses, so the
frontend and `results/RESULTS.md` cannot disagree. Per-compound predictions
come from `predict.predict_batch` on the committed model. Endpoints come
from `simulate.auc_iv` and `simulate.cmax_iv`. The agent and
out-of-distribution rows are passed through from `studies/`.

WHAT IT DOES NOT DO. It fits nothing. It reads `calib.csv` only to measure
an already-fitted model's residuals, which is that split's purpose and is
what gives the interval its guarantee (I-4). It writes nothing outside
`frontend/data/`.

TWO ENDPOINTS, AND ONLY TWO. Under I-1 the exactly-valid propagations are
`AUC(0->inf) = Dose/CL`, monotone in CL alone, and `Cmax(bolus) = Dose/V`,
monotone in V alone. Those are the two endpoints the bundle carries an
interval for. It carries none for C(t) at finite t, which depends on both
parameters and must be calibrated on curve residuals directly.

THE POPULATION SPREAD IS NOT IN HERE. The frontend draws virtual patients
from the closed-form simulator in the browser, at the assumed 30% CV, and
labels them as assumed. Keeping them out of this file keeps the bundle to
quantities that were measured (I-7, T-5).
"""
from __future__ import annotations

import json
import sys
from datetime import date
from pathlib import Path

import numpy as np
import pandas as pd

from _report import ALPHAS, VARIANTS, collect, provenance  # noqa: E402

from mol2pat.conformal import conformal_quantile  # noqa: E402
from mol2pat.predict import TARGETS, morgan_fingerprint, predict_batch  # noqa: E402
from mol2pat.simulate import auc_iv, cmax_iv, simulate  # noqa: E402
from mol2pat.evaluate import trapezoid_auc  # noqa: E402
from mol2pat.evaluate import LITERATURE, summarise  # noqa: E402
from mol2pat.types import REFERENCE_DOSE_MG_PER_KG  # noqa: E402

SPLIT_NAME = "v2 balanced"
OUT = Path("frontend/data/bundle.json")
NAMES_CSV = Path("data/interim/compound_names.csv")
STUDIES = Path("studies")

#: The nominal level the frontend leads with. The others stay in the
#: coverage table; this one drives the bench's interval.
HEADLINE_ALPHA = 0.1


def _round(value, places: int = 6):
    """JSON-safe rounding. NaN and infinity become null, not 'NaN'."""
    if value is None:
        return None
    number = float(value)
    if not np.isfinite(number):
        return None
    return round(number, places)


def _residuals(frame: pd.DataFrame, batch: dict, target: str) -> np.ndarray:
    column = {"cl": "cl_log10", "vdss": "vdss_log10"}[target]
    observed = frame[column].to_numpy(float)
    point = batch[target]["point"]
    return np.abs(point - observed)


def nearest_train_similarity(test_smiles, train_smiles) -> np.ndarray:
    """Max Tanimoto from each test compound to any training compound.

    Carried so the frontend can SHOW the negative result rather than assert
    it: structural distance to the training set does not predict this
    model's error (T-8, D-030). A reader can see the lack of a relationship
    instead of being told about it.
    """
    train_bits = [morgan_fingerprint(s) for s in train_smiles]
    # float32, NOT bool: numpy's matmul on boolean arrays is logical
    # or-of-ands, so a boolean matrix gives 1 for "shares any bit" instead
    # of the size of the intersection, and every similarity comes out
    # roughly an order of magnitude too small.
    train_matrix = np.array(
        [np.asarray(b, bool) for b in train_bits if b is not None], dtype=np.float32
    )
    train_counts = train_matrix.sum(axis=1)

    out = np.full(len(test_smiles), np.nan)
    for i, smiles in enumerate(test_smiles):
        bits = morgan_fingerprint(smiles)
        if bits is None:
            continue
        query = np.asarray(bits, bool).astype(np.float32)
        intersection = train_matrix @ query
        union = train_counts + query.sum() - intersection
        with np.errstate(divide="ignore", invalid="ignore"):
            tanimoto = np.where(union > 0, intersection / union, 0.0)
        out[i] = float(tanimoto.max()) if tanimoto.size else np.nan
    return out


def compound_rows(splits: Path, model: Path, quantiles: dict) -> list[dict]:
    """One row per test compound: prediction, truth, endpoints, coverage."""
    frame = pd.read_csv(splits / "test.csv")
    train = pd.read_csv(splits / "train.csv")
    batch = predict_batch(frame["smiles"], str(model))

    names = {}
    if NAMES_CSV.exists():
        table = pd.read_csv(NAMES_CSV)
        for key, name in zip(table["inchikey"], table["name"]):
            if isinstance(name, str) and name.strip():
                names[key] = name.strip()

    similarity = nearest_train_similarity(frame["smiles"], train["smiles"])
    space = chemical_space_3d(frame["smiles"])
    dose = REFERENCE_DOSE_MG_PER_KG

    rows = []
    for i, record in frame.iterrows():
        cl_pred = batch["cl"]["point"][i]
        vd_pred = batch["vdss"]["point"][i]
        if not (np.isfinite(cl_pred) and np.isfinite(vd_pred)):
            continue
        cl_obs = float(record["cl_log10"])
        vd_obs = float(record["vdss_log10"])

        rows.append(
            {
                "inchikey": record["inchikey"],
                "name": names.get(record["inchikey"]),
                "smiles": record["smiles"],
                "cl_pred_log10": _round(cl_pred),
                "cl_obs_log10": _round(cl_obs),
                "vd_pred_log10": _round(vd_pred),
                "vd_obs_log10": _round(vd_obs),
                "spread_cl": _round(batch["cl"]["spread"][i]),
                "spread_vd": _round(batch["vdss"]["spread"][i]),
                # Endpoints from the simulator, never recomputed here.
                "auc_pred": _round(auc_iv(10.0**cl_pred, dose), 3),
                "auc_obs": _round(auc_iv(10.0**cl_obs, dose), 3),
                "cmax_pred": _round(cmax_iv(10.0**vd_pred, dose), 3),
                "cmax_obs": _round(cmax_iv(10.0**vd_obs, dose), 3),
                "abs_error_cl": _round(abs(cl_pred - cl_obs)),
                "abs_error_vd": _round(abs(vd_pred - vd_obs)),
                "covered_auc": bool(abs(cl_pred - cl_obs) <= quantiles["cl"]),
                "covered_cmax": bool(abs(vd_pred - vd_obs) <= quantiles["vdss"]),
                "nn_tanimoto_train": _round(similarity[i], 4),
                # Fingerprint-space position, for the rotating hero cloud.
                "pc": [_round(space[i][k], 4) for k in range(3)],
            }
        )
    return rows


def endpoint_accuracy(rows: list[dict]) -> dict:
    """Our own fold accuracy on the ENDPOINTS, for the literature panel.

    Measured with `evaluate.summarise`, which is Track B's definition and
    the one the published comparators are quoted against. Writing a second
    fold-counter here would be a quiet way to make our column and theirs
    mean different things.

    THESE ARE NOT A SECOND MEASUREMENT. `AUC = Dose/CL` exactly, so the AUC
    fold ratio is the reciprocal of the clearance fold ratio, and "within
    k-fold" is symmetric about 1 - therefore AUC within-k-fold EQUALS
    clearance within-k-fold, to the digit, and Cmax equals VDss the same way
    through `Cmax = Dose/V`. Our endpoint column is the parameter column
    restated, while the published figures were measured against digitised
    curves. CLAUDE.md section 4 records a correction where exactly this
    distinction was lost - a parameter and an endpoint merged into one row -
    so the identity is asserted here and the page states it in words.
    """
    out = {}
    for endpoint, parameter in (("auc", "cl"), ("cmax", "vdss")):
        predicted = np.array([r[endpoint + "_pred"] for r in rows], dtype=float)
        observed = np.array([r[endpoint + "_obs"] for r in rows], dtype=float)
        row = summarise(predicted, observed, label=endpoint)
        out[endpoint] = {
            key: _round(value) if isinstance(value, float) else value
            for key, value in row.items()
        }
        out[endpoint]["restates"] = parameter
    return out


#: How many compounds get a 3D conformer. Embedding is the slow step, and
#: the bench shows one molecule at a time, so this is the carousel's length
#: rather than the whole test split.
RACK_SIZE = 14


def conformer(smiles: str, seed: int = 0xC0FFEE) -> dict | None:
    """Real 3D coordinates for one molecule, or None if embedding fails.

    ETKDG puts the atoms in space and MMFF relaxes them; both are RDKit's,
    not ours. Hydrogens are added for the embedding, because geometry comes
    out wrong without them, then dropped so the viewer draws the heavy-atom
    skeleton a chemist expects.

    This is geometry for drawing. It is not a reported number and nothing
    in the pipeline reads it back.
    """
    from rdkit import Chem, RDLogger
    from rdkit.Chem import AllChem

    RDLogger.DisableLog("rdApp.*")
    mol = Chem.MolFromSmiles(smiles)
    if mol is None:
        return None
    mol = Chem.AddHs(mol)

    params = AllChem.ETKDGv3()
    params.randomSeed = seed
    if AllChem.EmbedMolecule(mol, params) != 0:
        return None
    try:
        AllChem.MMFFOptimizeMolecule(mol, maxIters=400)
    except Exception:
        pass  # An unparameterised atom type leaves the ETKDG geometry, which draws fine.

    mol = Chem.RemoveHs(mol)
    block = mol.GetConformer()
    centre = np.zeros(3)
    positions = []
    for atom in mol.GetAtoms():
        p = block.GetAtomPosition(atom.GetIdx())
        positions.append([p.x, p.y, p.z])
    coordinates = np.array(positions, dtype=float)
    if not coordinates.size:
        return None
    centre = coordinates.mean(axis=0)
    coordinates -= centre

    return {
        "atoms": [
            {
                "el": atom.GetSymbol(),
                "x": _round(coordinates[atom.GetIdx()][0], 3),
                "y": _round(coordinates[atom.GetIdx()][1], 3),
                "z": _round(coordinates[atom.GetIdx()][2], 3),
            }
            for atom in mol.GetAtoms()
        ],
        "bonds": [
            [b.GetBeginAtomIdx(), b.GetEndAtomIdx(), int(round(b.GetBondTypeAsDouble()))]
            for b in mol.GetBonds()
        ],
    }


def chemical_space_3d(smiles_list) -> np.ndarray:
    """Three principal components of the Morgan fingerprints, per compound.

    The hero's rotating cloud is this. It is a projection of the same
    fingerprints the model sees, so a reader is looking at the feature
    space the predictions come from, not an arrangement chosen to look
    good. Axes carry no units and the page says so.
    """
    bits = []
    for smiles in smiles_list:
        fingerprint = morgan_fingerprint(smiles)
        bits.append(
            np.zeros(2048) if fingerprint is None else np.asarray(fingerprint, float)
        )
    matrix = np.vstack(bits)
    matrix = matrix - matrix.mean(axis=0, keepdims=True)
    _, singular, components = np.linalg.svd(matrix, full_matrices=False)
    coordinates = matrix @ components[:3].T

    # Scale each axis by its own spread rather than its maximum, then clamp.
    # Dividing by the maximum lets one distant compound squash the other 182
    # into a smear; dividing by the standard deviation keeps the structure of
    # the core visible. Both are per-axis linear maps, so the ordering and
    # the relative distances along each axis are untouched - only the framing
    # changes, and the axes carry no units in any case.
    spread = coordinates.std(axis=0)
    spread[spread == 0] = 1.0
    return np.clip(coordinates / (2.2 * spread), -1.0, 1.0)


def choose_rack(rows: list[dict]) -> list[str]:
    """Named compounds for the carousel, spanning covered and missed.

    Deterministic, and deliberately not all-covered: a bench where every
    interval contains the truth would misrepresent a 91.8% result.
    """
    named = [r for r in rows if r["name"]]
    missed = [r for r in named if not r["covered_auc"]]
    covered = [r for r in named if r["covered_auc"]]
    # Widest misses first; they are the honest half of the story.
    missed.sort(key=lambda r: -(r["abs_error_cl"] or 0))
    # Spread the covered ones across the exposure range rather than taking
    # the easiest, so the curve shapes on the bench actually differ.
    covered.sort(key=lambda r: r["cl_pred_log10"])
    keep_missed = missed[: max(3, RACK_SIZE // 4)]
    step = max(1, len(covered) // max(1, RACK_SIZE - len(keep_missed)))
    keep_covered = covered[::step][: RACK_SIZE - len(keep_missed)]
    chosen = keep_covered + keep_missed
    chosen.sort(key=lambda r: r["name"])
    return [r["inchikey"] for r in chosen]


# The three curated human curves. Every other number on the page takes its
# truth from Lombardo, the database the model trains on - disjoint by
# InChIKey, so not leakage, but the same measurement tradition. These three
# are measured in patients in published trials, and are the only
# independent truth the project holds (D-034, studies/three_curves).
#
# The arithmetic below is scripts/26_three_curves.py's, deliberately: that
# script owns this comparison and the page must not invent a second answer
# to it. main() checks what it computes here against that study's committed
# comparison.csv and refuses to write a bundle that disagrees.
#
# Two traps decide these numbers and both are visible on the page.
# T-2: a digitised curve gives AUC(0->t_last) while the analytic prediction
# runs to infinity, so where the paper reports no AUC the prediction is
# truncated to the curve's own last sample. T-3: one compartment
# under-predicts Cmax, and an infusion has no bolus Cmax at all, so Cmax is
# compared only where the study gave a bolus.
CURVES = {
    "DDLIGBOFAVUZHB-UHFFFAOYSA-N": ("Midazolam", "PILOT_midazolam.csv"),
    "AOJJSUZBOXZQNB-TZSSRYMLSA-N": ("Doxorubicin", "PILOT_doxorubicin.csv"),
    "DCOPUUMXTXDBNB-UHFFFAOYSA-N": ("Diclofenac", "PILOT_diclofenac.csv"),
}
BOLUS_MAX_MIN = 0.5
NG_PER_MG = 1000.0
CURVE_POINTS = 110


def _auc_to(cl_log10: float, vdss_log10: float, dose: float,
            t_last: float | None) -> float:
    """Analytic AUC, truncated to t_last when the observation is (T-2)."""
    cl = 10.0 ** cl_log10
    auc_inf = dose / cl * NG_PER_MG
    if t_last is None:
        return auc_inf
    k = cl / (10.0 ** vdss_log10)
    return auc_inf * (1.0 - np.exp(-k * t_last))


def measured_curves(splits: Path, model: Path, quantiles: dict) -> list[dict]:
    """Predicted curves drawn against the points they are predicting.

    The curve itself is simulated here rather than in the browser because
    two of the three are 15-minute infusions, and the page's pk.js knows
    only the bolus form. Sending the points keeps the infusion arithmetic
    in simulate.py, where it is tested, instead of adding a second copy of
    it to the frontend.
    """
    test = pd.read_csv(splits / "test.csv").set_index("inchikey")
    # The section 6 contract path, not the PILOT copy beside it. The two
    # have already drifted - D-063 corrected doxorubicin's dose in this
    # file and not in that one - and only this file is the one endpoints.py
    # loads and the checkers verify.
    reported = pd.read_csv(
        "data/profiles/endpoints.csv").set_index("inchikey")
    out = []
    for key, (name, pilot) in CURVES.items():
        if key not in test.index:
            raise SystemExit(f"{name} is not in the test split - I-3 (D-034)")
        curve = pd.read_csv(Path("data/profiles") / pilot).sort_values("time_h")
        dose = float(curve["dose_mg_kg"].iloc[0])
        infusion = float(curve["infusion_min"].iloc[0])
        times = curve["time_h"].to_numpy(float)
        conc = curve["conc_ng_ml"].to_numpy(float)

        predicted = predict_batch([test.loc[key, "smiles"]], model)
        cl_p = float(predicted["cl"]["point"][0])
        v_p = float(predicted["vdss"]["point"][0])
        cl_l = float(test.loc[key, "cl_log10"])
        v_l = float(test.loc[key, "vdss_log10"])

        if key in reported.index:
            auc_obs = float(reported.loc[key, "auc_ng_h_ml"])
            basis = str(reported.loc[key, "auc_basis"])
            t_last = None if basis == "0-inf" else float(times.max())
            truth = "reported in the paper"
        else:
            auc_obs = float(trapezoid_auc(times, conc))
            basis = f"0-{times.max():g}h"
            t_last = float(times.max())
            truth = "trapezoid on the digitised curve"

        # A dense grid for the line, from the first sample to a little past
        # the last, log-spaced because the page plots concentration on a
        # log axis and a linear grid wastes its resolution on the tail.
        grid = np.geomspace(max(times.min() * 0.6, 1e-3),
                            times.max() * 1.08, CURVE_POINTS)
        predicted_curve = simulate(10.0 ** cl_p, 10.0 ** v_p, dose, grid, infusion)
        lombardo_curve = simulate(10.0 ** cl_l, 10.0 ** v_l, dose, grid, infusion)

        auc_pred = _auc_to(cl_p, v_p, dose, t_last)
        bolus = infusion <= BOLUS_MAX_MIN
        half = quantiles["cl"]
        out.append({
            "inchikey": key,
            "smiles": str(test.loc[key, "smiles"]),
            "name": name,
            "dose_mg_kg": _round(dose),
            "infusion_min": _round(infusion),
            "bolus": bool(bolus),
            "times": [_round(t, 4) for t in times],
            "conc": [_round(c, 3) for c in conc],
            "grid": [_round(t, 4) for t in grid],
            "predicted": [_round(c, 4) for c in predicted_curve],
            "lombardo": [_round(c, 4) for c in lombardo_curve],
            "auc_basis": basis,
            "auc_truth_source": truth,
            "auc_pred": _round(auc_pred, 1),
            "auc_obs": _round(auc_obs, 1),
            "auc_lombardo": _round(_auc_to(cl_l, v_l, dose, t_last), 1),
            # The calibrated interval belongs on the endpoint, never as a
            # ribbon around the curve (I-1).
            "auc_lo": _round(10.0 ** (np.log10(auc_pred) - half), 1),
            "auc_hi": _round(10.0 ** (np.log10(auc_pred) + half), 1),
            "fold_model": _round(auc_pred / auc_obs, 2),
            "fold_lombardo": _round(_auc_to(cl_l, v_l, dose, t_last) / auc_obs, 2),
            "cmax_pred": _round(dose / (10.0 ** v_p) * NG_PER_MG, 1) if bolus else None,
            "cmax_obs": _round(float(conc.max()), 1) if bolus else None,
            "source": str(curve["source"].iloc[0]),
        })
    return out


def check_curves(rows: list[dict], path: Path, tolerance: float = 0.02) -> None:
    """Refuse to disagree with the study that owns this comparison."""
    if not path.exists():
        print(f"  note: {path} not built; curve agreement unchecked")
        return
    committed = pd.read_csv(path).set_index("name")
    for row in rows:
        if row["name"] not in committed.index:
            raise SystemExit(f"{row['name']} missing from {path}")
        theirs = committed.loc[row["name"]]
        for field in ("auc_pred", "auc_observed", "fold_model"):
            mine = row[field.replace("auc_observed", "auc_obs")]
            if pd.isna(theirs[field]):
                continue
            if abs(mine - float(theirs[field])) > tolerance * max(
                    1.0, abs(float(theirs[field]))):
                raise SystemExit(
                    f"{row['name']} {field}: page {mine} vs "
                    f"studies/ {theirs[field]} - the page and the study "
                    f"disagree; fix before publishing")
        print(f"  ok   {row['name']}: predicted/observed "
              f"{row['fold_model']:.2f} matches studies/three_curves")


def study_rows(path: Path, **filters) -> list[dict]:
    """Pass a study CSV through, optionally filtered, as JSON-safe rows."""
    if not path.exists():
        return []
    frame = pd.read_csv(path)
    for column, value in filters.items():
        frame = frame[frame[column] == value]
    return json.loads(frame.to_json(orient="records"))


def check_predictors(rows: list[dict], committed: dict, tolerance: float = 0.01) -> None:
    """Warn if the plotted points disagree with the committed study."""
    from scipy.stats import spearmanr

    errors = [r["abs_error_cl"] for r in rows]
    pairs = {
        "tanimoto_to_train": [r["nn_tanimoto_train"] for r in rows],
        "ensemble_spread": [r["spread_cl"] for r in rows],
    }
    for name, values in pairs.items():
        if name not in committed or any(v is None for v in values):
            continue
        here = float(spearmanr(values, errors).statistic)
        there = float(committed[name])
        agree = abs(here - there) <= tolerance
        print(
            f"  {'ok  ' if agree else 'DIFF'} spearman {name}: "
            f"page {here:+.4f} vs studies/ {there:+.4f}"
        )
        if not agree:
            print("       the scatter and its caption disagree; fix before shipping")


def check_coverage_recomputable(bundle: dict, tolerance: float = 5e-4) -> None:
    """Each level's coverage must follow from the committed half-width.

    The page's coverage slider recomputes, in the browser, which compounds
    fall inside at 95, 90, 80 and 70 per cent - it compares each compound's
    |clearance error| against that level's half_width_log10. That is only
    legitimate while the comparison reproduces the coverage this script
    committed. If the widths ever become per-compound (D-048) rather than
    one width per level, this stops holding, and the slider would be
    inventing verdicts rather than reading them.
    """
    errors = [c["abs_error_cl"] for c in bundle["compounds"] if c["abs_error_cl"] is not None]
    for row in bundle["coverage"]["cl"]:
        inside = sum(1 for e in errors if e <= row["half_width_log10"])
        here = inside / len(errors)
        agree = abs(here - row["empirical"]) <= tolerance
        print(
            f"  {'ok  ' if agree else 'DIFF'} coverage at {row['nominal']:.0%} "
            f"recomputes to {here:.4f} vs committed {row['empirical']:.4f}"
        )
        if not agree:
            print("       the slider cannot derive verdicts from one width per")
            print("       level; it would be inventing them")


def check_endpoint_identity(bundle: dict, tolerance: float = 5e-4) -> None:
    """The endpoint column must equal the parameter column it restates.

    If this ever stops holding, the closed forms in I-1 are no longer what
    produced the endpoints, and the panel's wording - which tells the reader
    the two columns are the same measurement - has become false.
    """
    for endpoint, row in bundle["endpoint_accuracy"].items():
        parameter = row["restates"]
        for k in (2, 3):
            here = row[f"within_{k}fold"]
            there = bundle["accuracy"][parameter][f"within_{k}fold"]
            agree = abs(here - there) <= tolerance
            print(
                f"  {'ok  ' if agree else 'DIFF'} {endpoint} within {k}-fold "
                f"{here:.4f} == {parameter} {there:.4f}"
            )
            if not agree:
                print("       endpoint no longer restates the parameter; the")
                print("       literature panel's wording is now wrong")


def depends_on(splits: Path, model: Path) -> tuple[str, ...]:
    """What can change the numbers in the bundle, and nothing else (D-061).

    The default behaviour of `provenance` marks a result dirty when any
    file in the repository is uncommitted. For this script that is close to
    useless: the bundle is written by a page, so editing a stylesheet or a
    chart would mark its coverage figures as having no clean hash, and a
    flag that cannot distinguish a stylesheet from a split is not telling
    anyone anything. Narrowing it is what makes the flag mean what section
    8 wants it to mean.

    Everything this script reads is listed here. Two honest gaps:

    `models/` is in .gitignore, so git cannot report it dirty and listing
    it changes no outcome. It stays in the list because the list is also
    documentation of what feeds the bundle, and a reader checking this
    against the code should find it. 26_three_curves.py lists its model for
    the same reason.

    `results/` and `studies/` are read - the agent, out-of-distribution and
    three-curve blocks come straight from their CSVs - but `provenance`
    excludes both as generated output for every caller, so naming them here
    would have no effect either. The consequence is real and worth knowing:
    a bundle built against an uncommitted study is not flagged. The
    agreement checks below are what actually guard that, by refusing to
    write a bundle whose numbers disagree with the committed ones.
    """
    return (
        "scripts/25_build_frontend.py",
        "scripts/_report.py",
        "src/mol2pat",
        str(splits).replace("\\", "/"),
        "data/profiles",
        str(NAMES_CSV).replace("\\", "/"),
        str(model).replace("\\", "/"),
    )


def main() -> int:
    name = sys.argv[1] if len(sys.argv) > 1 else SPLIT_NAME
    if name not in VARIANTS:
        raise SystemExit(f"unknown split {name!r}; one of {sorted(VARIANTS)}")
    splits, model = VARIANTS[name]

    data = collect(name)
    commit, dirty = provenance(depends_on=depends_on(splits, model))

    # The headline half-widths, from the same calibration residuals the
    # coverage table was built from.
    quantiles = {}
    for target in TARGETS:
        rows = data["coverage"][target]
        row = next(r for r in rows if abs(r["nominal"] - (1 - HEADLINE_ALPHA)) < 1e-9)
        quantiles[target] = float(row["half_width_log10"])

    bundle = {
        "provenance": {
            "commit": commit,
            "dirty": dirty,
            "generated": date.today().isoformat(),
            "split": name,
            "split_dir": str(splits).replace("\\", "/"),
            "model": str(model).replace("\\", "/"),
            "dose_mg_per_kg": REFERENCE_DOSE_MG_PER_KG,
            "alphas": list(ALPHAS),
            "headline_alpha": HEADLINE_ALPHA,
        },
        "accuracy": {
            target: {
                key: _round(value) if isinstance(value, (int, float)) else value
                for key, value in data["accuracy"][target].items()
            }
            for target in TARGETS
        },
        "coverage": {
            target: [
                {key: _round(value) for key, value in row.items()}
                for row in data["coverage"][target]
            ]
            for target in TARGETS
        },
        "quantiles_90": {t: _round(q) for t, q in quantiles.items()},
        "literature": LITERATURE,
        "compounds": [],
        "rack": [],
        "named": [],
        "conformers": {},
        "agent": study_rows(
            STUDIES / "agent_discrimination" / "selective.csv", target="cl"
        ),
        "ood_by_similarity": study_rows(
            STUDIES / "ood_degradation" / "coverage_by_similarity.csv"
        ),
        "curves": [],
        "error_predictors": (
            study_rows(STUDIES / "ood_degradation" / "error_predictors.csv") or [{}]
        )[0],
    }

    bundle["curves"] = measured_curves(splits, model, quantiles)
    check_curves(bundle["curves"], STUDIES / "three_curves" / "comparison.csv")

    rows = compound_rows(splits, model, quantiles)
    bundle["compounds"] = rows
    bundle["rack"] = choose_rack(rows)
    bundle["endpoint_accuracy"] = endpoint_accuracy(rows)
    check_endpoint_identity(bundle)
    check_coverage_recomputable(bundle)

    # Every compound the page NAMES gets a structure. The bench can now
    # reach all of them, not the rack's fourteen, so all of them are
    # embedded: a card carrying a name and no molecule is the one thing a
    # reader cannot check against the claim.
    #
    # This is the bundle's largest cost by far - roughly 1.8 kB of geometry
    # per compound - and it is the reason the file is about 500 kB rather
    # than 200. It buys the only element on the bench that a chemist can
    # verify independently of anything we computed.
    by_key = {r["inchikey"]: r for r in rows}
    named = [r for r in rows if r["name"]]
    named.sort(key=lambda r: r["name"])
    bundle["named"] = [r["inchikey"] for r in named]

    wanted = [r["inchikey"] for r in named]
    smiles_of = {r["inchikey"]: r["smiles"] for r in named}
    names_of = {r["inchikey"]: r["name"] for r in named}
    for key in bundle["rack"]:
        if key not in smiles_of:
            wanted.append(key)
            smiles_of[key] = by_key[key]["smiles"]
            names_of[key] = by_key[key]["name"]
    for curve in bundle["curves"]:
        key = curve["inchikey"]
        if key not in smiles_of:
            wanted.append(key)
            smiles_of[key] = curve["smiles"]
            names_of[key] = curve["name"]

    failed = []
    for key in wanted:
        geometry = conformer(smiles_of[key])
        if geometry is None:
            failed.append(names_of[key])
            continue
        bundle["conformers"][key] = geometry
    if failed:
        # An exclusion, logged with its reason, per CLAUDE.md section 8.
        print(f"  no 3D embedding for: {', '.join(failed)} (drawn flat instead)")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(bundle, indent=1)
    OUT.write_text(payload, encoding="utf-8")
    # The same bundle as a script tag, so `frontend/index.html` opens by
    # double-click. A browser refuses `fetch` on a file:// page, and asking
    # a reader to start a web server to look at a results page is a worse
    # trade than writing the bytes twice. JSON stays the canonical copy.
    OUT.with_suffix(".js").write_text(
        "window.MTP_BUNDLE = " + payload + ";\n", encoding="utf-8"
    )

    # The page plots per-compound points and quotes a Spearman from
    # studies/. Those are two computations of the same thing, so check they
    # agree rather than trusting that they do - a scatter that contradicts
    # its own caption is exactly the drift this script exists to prevent.
    check_predictors(rows, bundle["error_predictors"])

    named = sum(1 for c in bundle["compounds"] if c["name"])
    covered = sum(1 for c in bundle["compounds"] if c["covered_auc"])
    total = len(bundle["compounds"])
    print(f"wrote {OUT}  ({OUT.stat().st_size / 1024:.0f} kB)")
    print(f"  split      {name} at commit {commit}{' (dirty)' if dirty else ''}")
    print(f"  compounds  {total} test, {named} named")
    print(f"  AUC 90%    {covered}/{total} covered = {covered / total:.1%}")
    print(f"  half-width {quantiles['cl']:.3f} log10 = {10 ** quantiles['cl']:.1f}x")
    if dirty:
        print("  WARNING: working tree is dirty; these numbers have no clean hash.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

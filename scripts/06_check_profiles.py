"""Check a curated profile file before it is committed. Track B, week 4+.

    python scripts/06_check_profiles.py data/profiles/profiles.csv

Errors must be fixed. Warnings need a human look: each one is a real trap
that produces a plausible-looking wrong answer rather than an exception.

Nothing here checks whether the numbers are *right* - only that they are
the shape, units and provenance the contract asks for, and that the curve
behaves like the dosing route says it should.
"""
import sys
from pathlib import Path

import numpy as np
import pandas as pd

from mol2pat.data import PROFILES, SPLITS

COLUMNS = [
    "inchikey",
    "name",
    "time_h",
    "conc_ng_ml",
    "dose_mg_kg",
    "infusion_min",
    "source",
]
MIN_POINTS = 4


def check(path: Path) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    frame = pd.read_csv(path)

    if list(frame.columns) != COLUMNS:
        errors.append(f"columns are {list(frame.columns)}, contract says {COLUMNS}")
        return errors, warnings
    if frame.isna().any().any():
        bad = frame.columns[frame.isna().any()].tolist()
        errors.append(f"missing values in {bad}")

    test_path = SPLITS / "test.csv"
    if test_path.exists():
        allowed = set(pd.read_csv(test_path)["inchikey"])
        stray = sorted(set(frame["inchikey"]) - allowed)
        if stray:
            errors.append(
                f"{len(stray)} compounds are not in test.csv, which breaks I-3: "
                f"{stray[:3]}"
            )

    for key, curve in frame.groupby("inchikey"):
        label = f"{curve['name'].iloc[0]} ({key[:14]})"
        curve = curve.sort_values("time_h")
        t = curve["time_h"].to_numpy(float)
        c = curve["conc_ng_ml"].to_numpy(float)

        if len(curve) < MIN_POINTS:
            errors.append(f"{label}: only {len(curve)} points, need {MIN_POINTS}")
        if len(set(t)) != len(t):
            errors.append(f"{label}: duplicate time points")
        if (t < 0).any():
            errors.append(f"{label}: negative time")
        if (c <= 0).any():
            errors.append(f"{label}: non-positive concentration")
        if curve["dose_mg_kg"].nunique() > 1 or curve["infusion_min"].nunique() > 1:
            errors.append(f"{label}: dose or infusion varies within one curve")
        if (curve["dose_mg_kg"] <= 0).any():
            errors.append(f"{label}: dose must be positive")
        if curve["source"].nunique() > 1:
            warnings.append(f"{label}: more than one source for one curve")

        infusion_h = float(curve["infusion_min"].iloc[0]) / 60.0
        peak_at = t[int(np.argmax(c))]
        if peak_at > max(infusion_h, t.min()):
            warnings.append(
                f"{label}: peak is at {peak_at:g} h, after dosing ends "
                f"({infusion_h:g} h). An IV curve falls from its first point - "
                f"is this a metabolite, or an oral study?"
            )
        if len(t) >= 3 and (t.max() - t.min()) < 1.0:
            warnings.append(f"{label}: spans under 1 h, too short for a terminal slope")
        if c.max() / c.min() < 2:
            warnings.append(
                f"{label}: concentration falls less than 2-fold across the curve"
            )
        src = str(curve["source"].iloc[0]).lower()
        if not any(tag in src for tag in ("pmid", "doi", "http")):
            warnings.append(f"{label}: source has no PMID, DOI or URL")

    return errors, warnings


def main() -> None:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else PROFILES / "profiles.csv"
    if not target.exists():
        print(f"{target} does not exist yet.")
        print("Start from data/profiles/TEMPLATE.csv; see PROFILES.md.")
        raise SystemExit(1)

    errors, warnings = check(target)
    frame = pd.read_csv(target)
    print(f"{target}: {len(frame)} rows, {frame['inchikey'].nunique()} compounds")
    for w in warnings:
        print(f"  WARN  {w}")
    for e in errors:
        print(f"  ERROR {e}")
    if errors:
        raise SystemExit(f"\n{len(errors)} error(s). Not ready to commit.")
    print(f"\nOK{' with ' + str(len(warnings)) + ' warning(s) to look at' if warnings else ''}.")


if __name__ == "__main__":
    main()

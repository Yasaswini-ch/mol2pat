"""Check a curated profile file before it is committed. Track B, week 4+.

    python scripts/06_check_profiles.py data/profiles/profiles.csv
    python scripts/06_check_profiles.py data/profiles/profiles.csv data/splits_scaffold_balanced

The second argument is the split the profiles must sit inside. It matters:
the two splits share only 13 of their test compounds, so a profile set
curated against one is almost entirely invalid against the other (D-024).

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

from mol2pat.data import PROFILES, SPLITS, SPLITS_BALANCED, SPLITS_OF_RECORD
from mol2pat.profiles import (
    COLUMNS,
    MIN_POINTS,
    disjointness_errors,
    physical_warnings,
)


def check(path: Path, splits: Path = SPLITS_OF_RECORD) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    frame = pd.read_csv(path)

    if list(frame.columns) != COLUMNS:
        errors.append(f"columns are {list(frame.columns)}, contract says {COLUMNS}")
        return errors, warnings
    if frame.isna().any().any():
        bad = frame.columns[frame.isna().any()].tolist()
        errors.append(f"missing values in {bad}")

    # I-3 and I-4: an evaluation compound must never have been trained or
    # calibrated on. The splits are frozen, so the profile set has to fit
    # them, not the other way round.
    errors.extend(disjointness_errors(frame, splits))

    # T-B, T-C, T-E and T-D, checked against the frozen CL and VDss for
    # these same compounds. See mol2pat/profiles.py for why a factor of a
    # thousand is a unit and a factor of two is pharmacology.
    warnings.extend(physical_warnings(frame, splits))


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


def survival_note(path: Path, splits: Path) -> None:
    """Say how much of this curation survives the other split (D-024).

    Not a validity warning - the file can be perfectly valid against the
    split it was curated for. It is a risk the curator has to see, because
    the two test sets share only 13 compounds and D-020 is still open.
    """
    other = SPLITS if splits == SPLITS_BALANCED else SPLITS_BALANCED
    other_test = other / "test.csv"
    if not other_test.exists():
        return
    keys = set(pd.read_csv(path)["inchikey"])
    survives = keys & set(pd.read_csv(other_test)["inchikey"])
    if len(survives) == len(keys):
        return

    # Where do the rest actually sit over there? This used to be ASSERTED -
    # "they are training or calibration compounds there" - without looking.
    # A compound simply absent from the other split got the same sentence,
    # which was then false. Found by running the checker on a real profile.
    elsewhere = {name: set(pd.read_csv(other / f"{name}.csv")["inchikey"])
                 for name in ("train", "calib")
                 if (other / f"{name}.csv").exists()}
    missing = keys - survives
    parts = []
    for name, members in elsewhere.items():
        count = len(missing & members)
        if count:
            parts.append(f"{count} {name}")
    absent = len(missing - set().union(*elsewhere.values())) if elsewhere else len(missing)
    if absent:
        parts.append(f"{absent} absent from it entirely")

    where = ", ".join(parts) if parts else "unclassified"
    adopted = splits == SPLITS_OF_RECORD
    print(
        f"  NOTE  {len(survives)} of {len(keys)} compounds are also in "
        f"{other.name}'s test set."
        + (
            f" Of the other {len(missing)}: {where}. Curating them against "
            f"{other.name} would have leaked (I-3)."
            if adopted
            else f" You are checking against {splits.name}, which is NOT the "
            f"split of record. Of the other {len(missing)}: {where} in "
            f"{SPLITS_OF_RECORD.name} (D-026)."
        )
    )


def main() -> None:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else PROFILES / "profiles.csv"
    if not target.exists():
        print(f"{target} does not exist yet.")
        print("Start from data/profiles/TEMPLATE.csv; see documents/PROFILES.md.")
        raise SystemExit(1)

    splits = Path(sys.argv[2]) if len(sys.argv) > 2 else SPLITS_OF_RECORD
    print(f"checking against {splits}")
    errors, warnings = check(target, splits)
    survival_note(target, splits)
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

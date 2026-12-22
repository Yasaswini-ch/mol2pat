"""Observed PK endpoints as a paper REPORTS them.

Proposed in D-054, prototyped in D-055, drafted here as D-056. **Awaiting
P2 sign-off**: nothing in the project reads this module yet, and
`evaluate.py` is unchanged.

Why it exists. `profiles.csv` holds a digitised curve, and an endpoint
derived from one inherits the figure's limits. Measured on diclofenac
(D-054): Cmax read to +0.5%, but AUC 31% low and half-life 64% low, because
the figure's linear y-axis does not contain the terminal phase. The same
paper's table gives both exactly. The reported value is not merely cheaper
to obtain, it is **more accurate**, it carries its own dispersion, and I-1
already says the conformal interval is calibrated on the reported endpoint.

This module is additive on purpose. A curve and an endpoint are different
measurements of the same study, so they live in different files and neither
validator touches the other.
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
import pandas as pd

from .data import PROFILES, SPLITS_OF_RECORD
from .profiles import split_parameters

ENDPOINT_COLUMNS = [
    "inchikey",      # must sit in the test split, as for profiles (I-3)
    "name",
    "auc_ng_h_ml",   # AUC(0-inf) where reported, else AUC(0-tlast)
    "auc_basis",     # "0-inf" or "0-tlast" - never compare across these
    "cmax_ng_ml",
    "dose_mg_kg",    # the ACTUAL dose, as in profiles.csv
    "n_subjects",
    "dispersion",    # free text, as printed: "SD 1017.54", "CV 24%"
    "source",
]

# AUC = Dose/CL holds for any linear model whatever its compartment count,
# which is what makes this check sharp: unlike Cmax, a multi-compartment
# drug gives nothing away here. So the band is tighter than UNIT_FACTOR.
AUC_FACTOR = 10.0

NG_H_PER_ML_FROM_MG_H_PER_L = 1000.0


def expected_auc_ng_h_ml(dose_mg_per_kg: float, cl_log10: float) -> float:
    """Dose/CL, in ng*h/mL, from the frozen split's clearance."""
    cl = 10.0 ** cl_log10                       # L/h/kg
    return dose_mg_per_kg / cl * NG_H_PER_ML_FROM_MG_H_PER_L


def load_endpoints(path: str | Path | None = None) -> pd.DataFrame:
    """Load the reported-endpoint table."""
    path = Path(path) if path else PROFILES / "endpoints.csv"
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - Track B deliverable")
    frame = pd.read_csv(path)
    missing = [c for c in ENDPOINT_COLUMNS if c not in frame.columns]
    if missing:
        raise ValueError(f"{path} is missing columns: {', '.join(missing)}")
    return frame


def endpoint_errors(frame: pd.DataFrame,
                    splits: Path = SPLITS_OF_RECORD) -> list[str]:
    """Hard errors. Anything here means the file must not be used."""
    errors: list[str] = []
    for column in ("inchikey", "auc_basis", "source"):
        blank = frame[column].isna() | (frame[column].astype(str).str.strip() == "")
        if blank.any():
            errors.append(f"{int(blank.sum())} row(s) have an empty {column}")

    bad_basis = ~frame["auc_basis"].astype(str).isin(["0-inf", "0-tlast"])
    if bad_basis.any():
        errors.append(
            f"{int(bad_basis.sum())} row(s) have an auc_basis that is neither "
            "'0-inf' nor '0-tlast'. The two are not comparable and a column "
            "that mixes them silently is worse than one that is empty")

    for column in ("auc_ng_h_ml", "cmax_ng_ml", "dose_mg_kg"):
        values = pd.to_numeric(frame[column], errors="coerce")
        if (values <= 0).any():
            errors.append(f"{column} has a value at or below zero")

    duplicated = frame["inchikey"].duplicated()
    if duplicated.any():
        errors.append(
            f"{int(duplicated.sum())} duplicate inchikey(s): one reported "
            "endpoint per compound, or the evaluation silently averages arms")

    # I-3, exactly as for profiles: an evaluation compound in train or calib
    # voids the comparison.
    for name in ("train", "calib"):
        path = Path(splits) / f"{name}.csv"
        if not path.exists():
            continue
        overlap = set(frame["inchikey"]) & set(pd.read_csv(path)["inchikey"])
        if overlap:
            errors.append(
                f"{len(overlap)} compound(s) also in {name}: "
                f"{', '.join(sorted(overlap)[:3])} (I-3)")
    return errors


def endpoint_warnings(frame: pd.DataFrame,
                      splits: Path = SPLITS_OF_RECORD) -> list[str]:
    """Soft checks, in the spirit of the curve harness."""
    warnings: list[str] = []
    params = split_parameters(splits)
    for _, row in frame.iterrows():
        label = f"{row['name']} ({str(row['inchikey'])[:14]})"
        if row["inchikey"] not in params.index:
            continue
        p = params.loc[row["inchikey"]]
        if isinstance(p, pd.DataFrame):
            p = p.iloc[0]

        expected = expected_auc_ng_h_ml(float(row["dose_mg_kg"]),
                                        p["cl_log10"])
        observed = float(row["auc_ng_h_ml"])
        ratio = observed / expected
        if ratio > AUC_FACTOR or ratio < 1 / AUC_FACTOR:
            warnings.append(
                f"{label}: reported AUC {observed:.0f} is "
                f"{max(ratio, 1/ratio):.0f}x "
                f"{'above' if ratio > 1 else 'below'} Dose/CL "
                f"({expected:.0f} ng*h/mL) from the frozen split. Dose/CL "
                f"holds for any linear model regardless of compartments, so "
                f"unlike Cmax this gap is not explained by distribution - "
                f"check the dose, the unit and the AUC basis")

        if str(row["auc_basis"]) == "0-tlast":
            warnings.append(
                f"{label}: AUC is 0-tlast. Truncate the simulation the same "
                f"way before comparing, or the prediction is of a larger "
                f"quantity than the observation")

        n = pd.to_numeric(pd.Series([row["n_subjects"]]),
                          errors="coerce").iloc[0]
        if pd.isna(n) or n < 1:
            warnings.append(
                f"{label}: subject count missing. Lombardo's parameters are "
                f"population means, so the endpoint must be one too (T-D)")
    return warnings


def observed_auc(inchikey: str,
                 endpoints: pd.DataFrame | None = None,
                 profile: pd.DataFrame | None = None) -> tuple[float, str]:
    """The observed AUC to evaluate against, and where it came from.

    **Prefers the reported value.** Falls back to the trapezoid over a
    digitised curve only when no endpoint is recorded, because that is
    the lossy path: 31% low on the one compound where both were available
    (D-054).

    Returns (value, provenance) so a results table can say which was used.
    A number whose origin is not recorded is not a measurement.
    """
    if endpoints is not None and len(endpoints):
        hit = endpoints[endpoints["inchikey"] == inchikey]
        if len(hit):
            row = hit.iloc[0]
            return float(row["auc_ng_h_ml"]), f"reported ({row['auc_basis']})"
    if profile is not None and len(profile):
        from .evaluate import trapezoid_auc
        curve = profile[profile["inchikey"] == inchikey].sort_values("time_h")
        if len(curve):
            return (trapezoid_auc(curve["time_h"], curve["conc_ng_ml"]),
                    "digitised (0-tlast)")
    raise KeyError(f"no observed AUC for {inchikey}")

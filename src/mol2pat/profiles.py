"""Curated human concentration-time profiles: loading and sanity checks.

Profiles are the only measured curves in the project, so they are what the
coverage claim is finally tested against. They are also hand-curated from
primary literature, which makes them the one input where a careful person
can produce a plausible, wrong file without any code raising an exception.
documents/PROFILES.md lists five traps; this module is the subset a machine can catch.

THE IDEA THAT MAKES THIS WORK. Every profile compound is in the test split,
and the split carries that compound's frozen CL and VDss. So a curve can be
checked against parameters that were measured independently, by other people,
from other studies. A curated curve and a frozen parameter disagreeing by a
factor of two means little - one-compartment models are approximations. A
disagreement by a factor of a THOUSAND is a unit, and that is the gap this
module exploits:

    ug/mL recorded as ng/mL        1000x
    mg/L recorded as ng/mL         1000x
    minutes recorded as hours        60x
    real one- vs multi-compartment   2-10x

Those do not overlap. A check with its threshold in the gap catches the unit
slip and stays silent on honest pharmacology, which is why these can be
warnings a curator is expected to act on rather than noise they learn to
ignore.

WHICH DIRECTION TO EXPECT. Trap T-3 in CLAUDE.md: an IV curve's true initial
concentration is set by the CENTRAL volume, which is smaller than VDss, so
observed C(0) runs systematically ABOVE Dose/VDss for any drug that
distributes. The band here is therefore deliberately asymmetric - generous
upward, where real pharmacology lives, and tight downward, where it does not.
"""
from __future__ import annotations

import re
from pathlib import Path

import numpy as np
import pandas as pd

from .data import SPLITS_OF_RECORD
from .types import NG_PER_ML_FROM_MG_PER_L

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

# Width of the "this is a unit, not pharmacology" band. 30 sits between the
# largest honest disagreement (about 10x, a drug whose central volume is far
# below VDss) and the smallest unit slip (60x, minutes read as hours).
UNIT_FACTOR = 30.0

# Downward, there is no T-3 effect to allow for: observed C(0) below
# Dose/VDss means the curve starts lower than a single well-mixed volume
# can explain, which a bolus cannot do. Tighter on that side.
LOW_FACTOR = 5.0

TAIL_POINTS = 4


def load_profiles(path: str | Path = None) -> pd.DataFrame:
    """Read a profile file and fail loudly if its shape is wrong.

    Shape only. Whether the numbers are RIGHT is what the rest of this
    module is for, and most of that cannot be settled without the paper.
    """
    path = Path(path) if path is not None else SPLITS_OF_RECORD
    frame = pd.read_csv(path)
    if list(frame.columns) != COLUMNS:
        raise ValueError(
            f"{path} columns are {list(frame.columns)}; the contract in "
            f"CLAUDE.md section 6 says {COLUMNS}"
        )
    if frame.isna().any().any():
        bad = frame.columns[frame.isna().any()].tolist()
        raise ValueError(f"{path} has missing values in {bad}")
    return frame.sort_values(["inchikey", "time_h"]).reset_index(drop=True)


def split_parameters(splits: Path = SPLITS_OF_RECORD) -> pd.DataFrame:
    """The frozen CL and VDss for the test compounds, indexed by InChIKey.

    Reads test.csv only. The profile checks never need train or calib
    values, and not reading them is the simplest way to keep I-4 true.
    """
    test = pd.read_csv(splits / "test.csv")
    return test.set_index("inchikey")[["cl_log10", "vdss_log10"]]


def disjointness_errors(frame: pd.DataFrame, splits: Path = SPLITS_OF_RECORD) -> list[str]:
    """I-3 and I-4, asserted against each split file by name.

    The three splits are disjoint, so "every profile compound is in
    test.csv" already implies the rest. It is still checked against
    train.csv and calib.csv explicitly, because that is the claim the
    project actually makes and an implied check is not one a reader can
    verify. Reading calib's identifiers is not fitting on calib: I-4
    forbids training on it, and measuring disjointness is what it is for.
    """
    errors = []
    keys = set(frame["inchikey"])

    test_path = splits / "test.csv"
    if test_path.exists():
        allowed = set(pd.read_csv(test_path)["inchikey"])
        stray = sorted(keys - allowed)
        if stray:
            errors.append(
                f"{len(stray)} compounds are not in test.csv of "
                f"{splits.name}, which breaks I-3: {stray[:3]}"
            )

    for name, invariant in (("train", "I-3"), ("calib", "I-4")):
        path = splits / f"{name}.csv"
        if not path.exists():
            continue
        overlap = sorted(keys & set(pd.read_csv(path)["inchikey"]))
        if overlap:
            errors.append(
                f"{len(overlap)} profile compounds are in {name}.csv, which "
                f"breaks {invariant} and voids every coverage number "
                f"measured on them: {overlap[:3]}"
            )
    return errors


def terminal_half_life(time_h, conc_ng_ml, n_points: int = TAIL_POINTS) -> float | None:
    """Half-life from the last few points, by log-linear regression.

    Returns None when the tail does not decline, which is itself a finding -
    a flat tail is usually values at the limit of quantification recorded as
    if they were measurements (trap T-E).
    """
    t = np.asarray(time_h, dtype=float)
    c = np.asarray(conc_ng_ml, dtype=float)
    order = np.argsort(t)
    t, c = t[order][-n_points:], c[order][-n_points:]
    if len(t) < 2 or (c <= 0).any() or t.max() == t.min():
        return None
    slope = np.polyfit(t, np.log(c), 1)[0]
    if slope >= 0:
        return None
    return float(np.log(2.0) / -slope)


def auc_to_infinity(time_h, conc_ng_ml, n_points: int = TAIL_POINTS) -> dict | None:
    """NCA on an OBSERVED curve, extrapolated to infinity from its own tail.

    This is the coded form of the phenacetin worked example in
    documents/PROFILES.md section 5, and the second of the two legitimate
    answers to trap T-2. `scripts/26_three_curves.py` takes the first: it
    TRUNCATES the analytic prediction to t_last using the model's own
    `k = CL/VDss`. This takes the other: it extrapolates the OBSERVATION to
    infinity using lambda_z read off the measured tail.

    The difference matters. Truncating uses the model's elimination rate to
    decide how much area to discard, so the comparison partly depends on the
    thing being tested. The tail here comes from the data alone, so the
    observation stands on its own and the fold error against `Dose/CL` is a
    cleaner test of the prediction.

    **T-1: this belongs on measured curves only.** Run it on our own simulated
    curve and it returns `Dose/CL` by construction, which proves nothing about
    the model - it only confirms the integrator.

    Returns None when the tail does not decline (see `terminal_half_life`),
    because an extrapolation off a flat tail is meaningless. Otherwise:

        auc_last        AUC(0 -> t_last), linear trapezoid
        auc_inf         AUC(0 -> infinity) = auc_last + C_last / lambda_z
        pct_extrapolated  how much of auc_inf came from the tail, as a percent
        half_life_h     the terminal half-life used
        t_last, c_last  the last sampled point
        t_first, c_first  the first sampled point
        pct_omitted_at_least  a LOWER bound on the area before t_first, as a
                        percent of auc_inf

    **Read `pct_extrapolated` before using `auc_inf`.** Above about 20% the
    extrapolation, not the measurement, is carrying the answer; NCA practice
    treats that as unreliable and so should any number quoted from it.

    **Read `pct_omitted_at_least` too, and it is the sharper warning.** The
    trapezoid begins at the first SAMPLE, not at t = 0, and for an IV bolus the
    concentration is highest in exactly the stretch no one sampled. The field
    assumes concentration stayed flat at `c_first` back to t = 0, which it
    cannot have - a bolus curve only falls - so the true omission is larger.

    **This function deliberately does not back-extrapolate to C0, and the
    measured reason is in D-071.** Both available estimates are bad on real
    curves. Fitting the first two points and extending to t = 0 gave
    doxorubicin a C0 of 11,269 ng/mL against a first observation of 2,700,
    because an early steep distribution phase extrapolates explosively; it
    would have added 70% to its AUC. Taking `C0 = Dose/VDss` gave the same drug
    79 ng/mL, *below* its first observation, which is trap T-3 exactly - VDss is
    the steady-state volume and the initial concentration belongs to the
    smaller central one. An omission you can bound is worth more than a
    correction you cannot trust, so the area is left out and reported.

    Where the source paper prints an AUC, prefer it over this. The trapezoid on
    a digitised curve that starts late is not a better number than the authors'
    own; `scripts/26_three_curves.py` already takes the reported value wherever
    there is one, which is why this limitation does not touch it.
    """
    t = np.asarray(time_h, dtype=float)
    c = np.asarray(conc_ng_ml, dtype=float)
    order = np.argsort(t)
    t, c = t[order], c[order]
    if len(t) < 2:
        return None
    half_life = terminal_half_life(t, c, n_points=n_points)
    if half_life is None or half_life <= 0:
        return None
    # A half-life longer than the whole sampling window was not observed, it was
    # invented by the fit. This is the limit-of-quantification plateau (trap
    # T-E) arriving as a *number* rather than as a None: a tail that drops and
    # then sits flat gives polyfit a slope of around -1e-17 instead of exactly
    # zero, which clears terminal_half_life's `slope >= 0` guard and returns a
    # half-life of ~1e16 h. Dividing c_last by that lambda_z produced an AUC of
    # 1.1e18 - the shape of answer that passes review because it is finite.
    window = float(t[-1] - t[0])
    if window <= 0 or half_life > window:
        return None
    lambda_z = np.log(2.0) / half_life
    auc_last = float(np.trapezoid(c, t))
    tail = float(c[-1]) / lambda_z
    auc_inf = auc_last + tail
    if auc_inf <= 0:
        return None
    # A lower bound only: flat at c_first back to zero. A bolus curve falls, so
    # the real omission is bigger. See the docstring on why no C0 is fitted.
    omitted_min = float(c[0]) * float(t[0])
    return {
        "auc_last": auc_last,
        "auc_inf": auc_inf,
        "pct_extrapolated": 100.0 * tail / auc_inf,
        "half_life_h": float(half_life),
        "t_last": float(t[-1]),
        "c_last": float(c[-1]),
        "t_first": float(t[0]),
        "c_first": float(c[0]),
        "pct_omitted_at_least": 100.0 * omitted_min / auc_inf,
    }


def expected_c0_ng_per_ml(dose_mg_per_kg: float, vdss_log10: float) -> float:
    """Dose/VDss, in the project's reporting unit.

    This is Cmax for an IV bolus under I-1, so it is the one concentration
    the frozen parameters predict exactly, and the natural reference for
    asking whether a curated curve is in the right unit at all.
    """
    vdss = 10.0 ** float(vdss_log10)
    return (float(dose_mg_per_kg) / vdss) * NG_PER_ML_FROM_MG_PER_L


def expected_half_life_h(cl_log10: float, vdss_log10: float) -> float:
    """t-half = ln2 * VDss / CL, both from the frozen split."""
    return float(np.log(2.0) * (10.0 ** float(vdss_log10)) / (10.0 ** float(cl_log10)))


# A slip is only nameable on the axis it can happen on. These were one
# shared table until D-049, so a CONCENTRATION ratio of 33 matched the 60x
# band and was reported as "minutes recorded as hours" - a time explanation
# for a concentration discrepancy. Found while curating doxorubicin.
_SLIP_CAUSES = {
    "concentration": ((1000.0, "ug/mL or mg/L recorded as ng/mL"),),
    "time": ((60.0, "minutes recorded as hours"),),
}


def _named_factor(ratio: float, axis: str = "concentration") -> str:
    """Name the unit slip a ratio looks like, when it looks like one.

    `axis` picks which slips are even possible: minutes-as-hours cannot
    explain a concentration, and micrograms-as-nanograms cannot explain a
    half-life.
    """
    for factor, cause in _SLIP_CAUSES[axis]:
        if factor / 3 <= ratio <= factor * 3:
            return f" - about {factor:g}x, which is {cause}"
        if factor / 3 <= 1 / ratio <= factor * 3:
            return f" - about 1/{factor:g}, the inverse of {cause}"
    return ""


def physical_warnings(
    frame: pd.DataFrame, splits: Path = SPLITS_OF_RECORD
) -> list[str]:
    """Traps T-B, T-C and T-E, checked against the frozen parameters.

    Warnings, never errors. Each one can have an innocent explanation that
    only the paper settles, and a validator that blocks a commit on a
    judgement call teaches people to bypass the validator.
    """
    warnings: list[str] = []
    try:
        params = split_parameters(splits)
    except FileNotFoundError:
        return warnings

    for key, curve in frame.groupby("inchikey"):
        if key not in params.index:
            continue
        row = params.loc[key]
        if isinstance(row, pd.DataFrame):
            row = row.iloc[0]
        label = f"{curve['name'].iloc[0]} ({str(key)[:14]})"
        curve = curve.sort_values("time_h")
        t = curve["time_h"].to_numpy(float)
        c = curve["conc_ng_ml"].to_numpy(float)
        dose = float(curve["dose_mg_kg"].iloc[0])

        # T-B, on concentration. Compared against the first measured point
        # rather than a back-extrapolation, so the check does not depend on
        # a model fit of its own.
        expected = expected_c0_ng_per_ml(dose, row["vdss_log10"])
        observed = float(c[0])
        ratio = observed / expected
        if ratio > UNIT_FACTOR or ratio < 1.0 / LOW_FACTOR:
            direction = "above" if ratio > 1 else "below"
            named = _named_factor(ratio, "concentration")
            # A first point far ABOVE Dose/VDss, with no unit slip that fits,
            # is usually trap T-3 rather than an error: the central volume is
            # smaller than VDss, so a strongly multi-compartment drug starts
            # far higher than a one-compartment model says. Doxorubicin does
            # this at 33x on real data (D-049). Say so, instead of sending a
            # curator to re-check a unit that is correct.
            advice = "Check the concentration unit"
            if not named and ratio > 1:
                named = (" - no unit slip fits this, so it is most likely "
                         "trap T-3: the central volume is much smaller than "
                         "VDss in a multi-compartment drug")
                advice = ("Confirm the unit is ng/mL, then keep the curve: "
                          "Cmax is expected to run high here, while AUC is "
                          "unaffected because Dose/CL holds for any linear "
                          "model")
            warnings.append(
                f"{label}: first point {observed:.0f} ng/mL is "
                f"{max(ratio, 1 / ratio):.0f}x {direction} Dose/VDss "
                f"({expected:.0f} ng/mL) from the frozen split"
                f"{named}. {advice}"
            )

        # T-B, on time. A half-life out by about 60x is the clearest
        # possible signature of minutes recorded as hours.
        observed_half = terminal_half_life(t, c)
        expected_half = expected_half_life_h(row["cl_log10"], row["vdss_log10"])
        if observed_half is not None and expected_half > 0:
            ratio = observed_half / expected_half
            if ratio > UNIT_FACTOR or ratio < 1.0 / UNIT_FACTOR:
                warnings.append(
                    f"{label}: terminal half-life {observed_half:.2g} h is "
                    f"{max(ratio, 1 / ratio):.0f}x "
                    f"{'above' if ratio > 1 else 'below'} "
                    f"ln2*VDss/CL ({expected_half:.2g} h)"
                    f"{_named_factor(ratio, 'time')}. Check the time unit, and "
                    f"whether this cohort is healthy adults (trap T-C)"
                )

        # T-E. A tail that stops falling is usually non-detects written in
        # as if they were measurements.
        if len(c) >= TAIL_POINTS:
            tail = c[-TAIL_POINTS:]
            if len(set(np.round(tail, 6))) == 1:
                warnings.append(
                    f"{label}: the last {TAIL_POINTS} points are identical "
                    f"({tail[0]:g} ng/mL). Values at the limit of "
                    f"quantification are dropped, not recorded (trap T-E)"
                )

        # T-D. Lombardo's parameters are population means, so a curve has
        # to be one too, and the reader needs to know how many subjects.
        source = str(curve["source"].iloc[0])
        if not re.search(r"\b(n\s*=\s*\d+|\d+\s+subjects?|mean of \d+)", source,
                         re.IGNORECASE):
            warnings.append(
                f"{label}: source does not say how many subjects. Lombardo's "
                f"parameters are population means, so the curve must be one "
                f"too (trap T-D)"
            )
    return warnings

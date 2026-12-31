"""Dataset loading and the frozen splits.

OWNER: P1 (Track A).

The splits are FROZEN in week 3 and committed to the repository. They are
never regenerated. If you believe they must change, that is a new experiment
with a new name, and every earlier result is reported against the old split.

Raw data comes straight from TDC's Harvard Dataverse files rather than
through PyTDC: PyTDC pins numpy<2, rdkit<2024.3.1 and scikit-learn==1.2.2,
and importing it drags in biopython, mygene and transformers. All it does for
us is download three tab-separated files. See documents/DECISIONS.md D-011.
"""
from __future__ import annotations

import csv
import hashlib
import urllib.request
from datetime import date
from pathlib import Path

DATA = Path(__file__).resolve().parents[2] / "data"
RAW = DATA / "raw"
SPLITS = DATA / "splits"
PROFILES = DATA / "profiles"

TDC_DATASETS = ("VDss_Lombardo", "Clearance_Hepatocyte_AZ", "Half_Life_Obach")

# Harvard Dataverse datafile ids, taken from tdc.metadata.name2id (PyTDC
# 1.1.1). Each file is tab separated with columns ID, X (SMILES), Y.
DATAVERSE_URL = "https://dataverse.harvard.edu/api/access/datafile/"
USER_AGENT = "mol2pat/0.1 (academic research; dataset download)"
TDC_FILE_IDS = {
    "VDss_Lombardo": 4267387,
    "Clearance_Hepatocyte_AZ": 4266187,
    "Clearance_Microsome_AZ": 4266186,
    "Half_Life_Obach": 4266799,
    # Week 6 fallback's auxiliary tasks (CLAUDE.md section 4, D-072). Ids taken
    # from TDC's own name2id map, verified by the four above appearing in the
    # same dict with the ids already recorded here.
    "PPBR_AZ": 6413140,
    "Caco2_Wang": 4259569,
}

# What each Y column actually is. Checked against the downloaded files, not
# assumed from the dataset name - see documents/DECISIONS.md D-012.
TDC_UNITS = {
    "VDss_Lombardo": "L/kg, human in vivo VDss (Lombardo 2018)",
    "Clearance_Hepatocyte_AZ": "uL/min/1e6 cells, IN VITRO hepatocyte CLint (AstraZeneca)",
    "Clearance_Microsome_AZ": "uL/min/mg, IN VITRO microsomal CLint (AstraZeneca)",
    "Half_Life_Obach": "hours, human in vivo terminal half-life (Obach 2008)",
    # NOT fraction unbound. The paper's fallback names fu; TDC ships plasma
    # protein BINDING rate, and fu = 1 - PPBR/100. The conversion happens where
    # the auxiliary table is built, not here, and the raw file stays as
    # downloaded (I-6).
    "PPBR_AZ": "percent, human plasma protein binding rate (AstraZeneca)",
    "Caco2_Wang": "log10(cm/s), Caco-2 apparent permeability (Wang 2016)",
}

# The CL and VDss training table: Lombardo, Berellini & Obach 2018, human
# intravenous PK for 1352 drugs. The paper's own supplement is paywalled;
# this is the curated copy redistributed by PKSmart (Seal et al.), Apache-2.0.
# Columns used: smiles_r, human_CL_mL_min_kg, human_VDss_L_kg.
LOMBARDO = "Lombardo2018_Human_PK"
LOMBARDO_URL = (
    "https://raw.githubusercontent.com/srijitseal/PKSmart/main/data/Human_PK_data.csv"
)

# Drug names and approval status, for Track B's literature search only. Never
# a model input. DrugBank open data, CC BY-NC 4.0, as redistributed by
# PKSmart; see documents/DECISIONS.md D-016.
DRUGBANK_LINKS = "DrugBank_Structure_Links"
DRUGBANK_LINKS_URL = (
    "https://raw.githubusercontent.com/srijitseal/PKSmart/main/data/"
    "structure_links5_1_9.csv"
)

# Lombardo reports CL in mL/min/kg; invariant I-5 fixes our CL at L/h/kg.
# 1 mL/min/kg = 60/1000 L/h/kg. Applied once, here at the ingestion
# boundary, and nowhere else. See documents/DECISIONS.md D-012.
CL_ML_MIN_KG_TO_L_H_KG = 0.06

MANIFEST = RAW / "MANIFEST.csv"

# The v2 experiment of D-021. data/splits/ stays frozen and untouched.
SPLITS_BALANCED = DATA / "splits_scaffold_balanced"

# The split the project reports on, adopted 2026-12-19 (D-026, documents/notes/D-020-NOTE.md).
# SPLITS remains in the repository, frozen, and every number reported against
# it stays reported against it - adopting a different split is not permission
# to rewrite history. Code that must name one split explicitly should say
# which and why; defaults point here.
SPLITS_OF_RECORD = SPLITS_BALANCED

SPLIT_FRACTIONS = {"train": 0.70, "calib": 0.15, "test": 0.15}
SPLIT_SEED = 20261218  # record any change in documents/DECISIONS.md


def raw_path(dataset: str) -> Path:
    """Where a raw download lands."""
    if dataset == LOMBARDO:
        return RAW / "lombardo2018_human_pk.csv"
    if dataset == DRUGBANK_LINKS:
        return RAW / "drugbank_structure_links.csv"
    return RAW / f"{dataset.lower()}.tab"


def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def _read_manifest() -> dict[str, dict[str, str]]:
    if not MANIFEST.exists():
        return {}
    with open(MANIFEST, newline="", encoding="utf-8") as fh:
        return {row["file"]: row for row in csv.DictReader(fh)}


def _append_manifest(row: dict[str, str]) -> None:
    exists = MANIFEST.exists()
    fields = ["file", "dataset", "url", "sha256", "bytes", "downloaded"]
    with open(MANIFEST, "a", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=fields)
        if not exists:
            writer.writeheader()
        writer.writerow(row)


def pull_raw(
    datasets: tuple[str, ...] = (LOMBARDO, DRUGBANK_LINKS) + TDC_DATASETS,
) -> None:
    """Download the raw datasets into data/raw/. Append-only; never edit in place.

    A file that is already present is never re-downloaded or overwritten
    (invariant I-6). Its checksum is verified against data/raw/MANIFEST.csv
    so a silently changed download cannot go unnoticed.
    """
    RAW.mkdir(parents=True, exist_ok=True)
    manifest = _read_manifest()

    for name in datasets:
        if name not in (LOMBARDO, DRUGBANK_LINKS) and name not in TDC_FILE_IDS:
            raise KeyError(f"no download recorded for {name!r}")
        path = raw_path(name)

        if path.exists():
            digest = _sha256(path)
            recorded = manifest.get(path.name, {}).get("sha256")
            if recorded and recorded != digest:
                raise RuntimeError(
                    f"{path} does not match MANIFEST.csv ({digest[:12]} != "
                    f"{recorded[:12]}). data/raw/ is append-only; investigate "
                    f"rather than overwriting."
                )
            print(f"  have {path.name}  sha256={digest[:12]}")
            continue

        url = {
            LOMBARDO: LOMBARDO_URL,
            DRUGBANK_LINKS: DRUGBANK_LINKS_URL,
        }.get(name, f"{DATAVERSE_URL}{TDC_FILE_IDS.get(name)}")
        print(f"  pull {name} -> {path.name}")
        # Dataverse answers 403 to the default urllib user agent.
        request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(request, timeout=120) as response:
            payload = response.read()
        path.write_bytes(payload)
        digest = _sha256(path)
        _append_manifest(
            {
                "file": path.name,
                "dataset": name,
                "url": url,
                "sha256": digest,
                "bytes": str(len(payload)),
                "downloaded": date.today().isoformat(),
            }
        )
        print(f"       {len(payload)} bytes  sha256={digest[:12]}")


def load_raw(dataset: str):
    """One raw TDC file as a dataframe with columns name, smiles, value.

    The Y column is left exactly as downloaded. Its unit is whatever
    TDC_UNITS says it is; converting is the caller's job, done once, at the
    boundary (invariant I-5).
    """
    import pandas as pd

    path = raw_path(dataset)
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - run `make data` first")
    frame = pd.read_csv(path, sep="\t")
    expected = {"ID", "X", "Y"}
    if not expected.issubset(frame.columns):
        raise ValueError(f"{path} has columns {list(frame.columns)}, expected {expected}")
    return frame.rename(columns={"ID": "name", "X": "smiles", "Y": "value"})


def load_lombardo():
    """Lombardo 2018 as (smiles, cl_l_h_kg, vdss_l_kg), both targets present.

    This is the one place CL changes units: the source reports mL/min/kg and
    invariant I-5 fixes ours at L/h/kg.
    """
    import pandas as pd

    path = raw_path(LOMBARDO)
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - run `make data` first")
    frame = pd.read_csv(path)
    needed = {"smiles_r", "human_CL_mL_min_kg", "human_VDss_L_kg"}
    missing = needed - set(frame.columns)
    if missing:
        raise ValueError(f"{path} is missing columns {sorted(missing)}")

    frame = frame.dropna(subset=["smiles_r", "human_CL_mL_min_kg", "human_VDss_L_kg"])
    frame = frame[(frame["human_CL_mL_min_kg"] > 0) & (frame["human_VDss_L_kg"] > 0)]
    return pd.DataFrame(
        {
            "smiles": frame["smiles_r"],
            "cl_l_h_kg": frame["human_CL_mL_min_kg"] * CL_ML_MIN_KG_TO_L_H_KG,
            "vdss_l_kg": frame["human_VDss_L_kg"],
            "source": "lombardo",
        }
    ).reset_index(drop=True)


# A group larger than this share of the smallest split would dominate it, so
# it goes to train first. Anything from 0.10 to 0.35 gives the identical
# split on this dataset, so the value is not knife-edge; 0.25 is the middle
# of that plateau. See documents/DECISIONS.md D-021.
MAX_GROUP_SHARE_OF_SPLIT = 0.25


def _assign_scaffold_groups_balanced(group_keys, fractions, seed):
    """Size-aware assignment. The v2 experiment; see documents/DECISIONS.md D-021.

    Same guarantee as the greedy version — a group is never divided, so a
    test molecule never shares a core with a training one — but a group too
    big to fit in a small split goes to train before anything is placed,
    instead of swallowing a whole split.

    Without that, the two largest groups filled the 15% test share by
    themselves and left it with 45 scaffolds against train's 641 (D-020).
    This is the standard "scaffold balanced" approach.
    """
    import numpy as np

    groups: dict[str, list[int]] = {}
    for i, key in enumerate(group_keys):
        groups.setdefault(key, []).append(i)

    total = len(group_keys)
    smallest_share = min(f for name, f in fractions.items() if name != "train")
    cutoff = max(1, int(smallest_share * total * MAX_GROUP_SHARE_OF_SPLIT))

    oversized, rest = [], []
    for key, members in sorted(groups.items(), key=lambda kv: (-len(kv[1]), kv[0])):
        (oversized if len(members) > cutoff else rest).append((key, members))

    rng = np.random.default_rng(seed)
    rng.shuffle(rest)

    assignment: dict[str, list[int]] = {name: [] for name in fractions}
    for _, members in oversized:
        assignment["train"].extend(members)
    for _, members in rest:
        deficit = {
            name: fractions[name] * total - len(assignment[name]) for name in fractions
        }
        target = max(sorted(deficit), key=lambda name: deficit[name])
        assignment[target].extend(members)
    return assignment


def _assign_scaffold_groups(scaffolds, fractions, seed):
    """Deterministically assign whole scaffold groups to splits.

    Every molecule sharing a Murcko scaffold lands in the same split, so a
    test molecule never shares its core with a training one (trap T-8: this
    deliberately breaks exchangeability, and the coverage loss is the
    finding). Groups are shuffled with the frozen seed, then each goes to
    whichever split is furthest below its target share.
    """
    import numpy as np

    groups: dict[str, list[int]] = {}
    for i, scaffold in enumerate(scaffolds):
        groups.setdefault(scaffold, []).append(i)

    ordered = sorted(groups.items(), key=lambda kv: (-len(kv[1]), kv[0]))
    rng = np.random.default_rng(seed)
    rng.shuffle(ordered)

    total = len(scaffolds)
    assignment: dict[str, list[int]] = {name: [] for name in fractions}
    for _, members in ordered:
        deficit = {
            name: fractions[name] * total - len(assignment[name]) for name in fractions
        }
        target = max(sorted(deficit), key=lambda name: deficit[name])
        assignment[target].extend(members)
    return assignment


def build_splits(
    force: bool = False,
    out_dir=None,
    strategy: str = "greedy",
) -> None:
    """Standardise, deduplicate, scaffold-split, write the splits out.

    Refuses to run if the target splits already exist. They are frozen
    (I-2, D-003); regenerating them invalidates every result reported
    against them. `force` exists only so a half-written run can be cleaned
    up before anything has been reported.

    `strategy` picks how whole groups are assigned:
      "greedy"   the original, which produced data/splits/ (D-013)
      "balanced" size-aware, the v2 experiment (D-021)

    A different `strategy` or `out_dir` is a NEW experiment under a new
    name, never a regeneration of an existing one.
    """
    import numpy as np

    from .standardize import (
        assert_no_leakage,
        murcko_scaffold,
        reconcile_duplicates,
        split_group_key,
        standardize_table,
    )

    destination = Path(out_dir) if out_dir else SPLITS
    existing = [
        name for name in SPLIT_FRACTIONS if (destination / f"{name}.csv").exists()
    ]
    if existing and not force:
        raise RuntimeError(
            f"{existing} already exist in {destination}. Splits are FROZEN "
            f"(documents/DECISIONS.md D-003) and are never regenerated."
        )

    frame = load_lombardo()
    kept, discarded = standardize_table(frame)
    kept, dropped = reconcile_duplicates(kept)
    print(
        f"  {len(frame)} compounds -> {len(kept)} standardised, "
        f"{len(discarded) + len(dropped)} discarded"
    )

    if strategy == "balanced":
        group = [
            split_group_key(s, k)
            for s, k in zip(kept["smiles_std"], kept["inchikey"])
        ]
    else:
        group = [murcko_scaffold(s) for s in kept["smiles_std"]]
    kept = kept.assign(
        cl_log10=np.log10(kept["cl_l_h_kg"]),
        vdss_log10=np.log10(kept["vdss_l_kg"]),
        scaffold=group,
    )

    # I-3 and D-004: evaluation compounds never appear in train or calib.
    # Until Track B curates data/profiles/profiles.csv, Track B must draw
    # its evaluation drugs from the test split; see documents/DECISIONS.md D-013.
    evaluation_keys: set[str] = set()
    profiles_path = PROFILES / "profiles.csv"
    if profiles_path.exists():
        import pandas as pd

        evaluation_keys = set(pd.read_csv(profiles_path)["inchikey"])
        print(f"  holding out {len(evaluation_keys)} evaluation compounds")

    assigner = {
        "greedy": _assign_scaffold_groups,
        "balanced": _assign_scaffold_groups_balanced,
    }[strategy]
    assignment = assigner(kept["scaffold"].tolist(), SPLIT_FRACTIONS, SPLIT_SEED)

    columns = ["inchikey", "smiles", "cl_log10", "vdss_log10", "source"]
    frames = {}
    for name, rows in assignment.items():
        part = kept.iloc[sorted(rows)].copy()
        part["smiles"] = part["smiles_std"]
        if name != "test" and evaluation_keys:
            part = part[~part["inchikey"].isin(evaluation_keys)]
        frames[name] = part[columns].reset_index(drop=True)

    assert_no_leakage(*(frames[n]["inchikey"] for n in ("train", "calib", "test")))

    destination.mkdir(parents=True, exist_ok=True)
    for name, part in frames.items():
        part.to_csv(destination / f"{name}.csv", index=False)
        print(f"  {name:6s} {len(part):5d} compounds -> {destination / f'{name}.csv'}")


def load_split(name: str):
    """Load one frozen split as a dataframe."""
    import pandas as pd

    path = SPLITS / f"{name}.csv"
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - run `make data` first")
    return pd.read_csv(path)


def load_profiles():
    """Load the curated concentration-time profiles (Track B's output)."""
    import pandas as pd

    path = PROFILES / "profiles.csv"
    if not path.exists():
        raise FileNotFoundError(f"{path} not found - Track B deliverable")
    return pd.read_csv(path)

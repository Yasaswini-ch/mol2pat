"""Dataset loading and the frozen splits.

OWNER: P1 (Track A).

The splits are FROZEN in week 3 and committed to the repository. They are
never regenerated. If you believe they must change, that is a new experiment
with a new name, and every earlier result is reported against the old split.

Raw data comes straight from TDC's Harvard Dataverse files rather than
through PyTDC: PyTDC pins numpy<2, rdkit<2024.3.1 and scikit-learn==1.2.2,
and importing it drags in biopython, mygene and transformers. All it does for
us is download three tab-separated files. See DECISIONS.md D-011.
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
}

# What each Y column actually is. Checked against the downloaded files, not
# assumed from the dataset name - see DECISIONS.md D-012.
TDC_UNITS = {
    "VDss_Lombardo": "L/kg, human in vivo VDss (Lombardo 2018)",
    "Clearance_Hepatocyte_AZ": "uL/min/1e6 cells, IN VITRO hepatocyte CLint (AstraZeneca)",
    "Clearance_Microsome_AZ": "uL/min/mg, IN VITRO microsomal CLint (AstraZeneca)",
    "Half_Life_Obach": "hours, human in vivo terminal half-life (Obach 2008)",
}

MANIFEST = RAW / "MANIFEST.csv"

SPLIT_FRACTIONS = {"train": 0.70, "calib": 0.15, "test": 0.15}
SPLIT_SEED = 20261218  # record any change in DECISIONS.md


def raw_path(dataset: str) -> Path:
    """Where a raw TDC download lands."""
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


def pull_raw(datasets: tuple[str, ...] = TDC_DATASETS) -> None:
    """Download TDC datasets into data/raw/. Append-only; never edit in place.

    A file that is already present is never re-downloaded or overwritten
    (invariant I-6). Its checksum is verified against data/raw/MANIFEST.csv
    so a silently changed download cannot go unnoticed.
    """
    RAW.mkdir(parents=True, exist_ok=True)
    manifest = _read_manifest()

    for name in datasets:
        if name not in TDC_FILE_IDS:
            raise KeyError(f"no Dataverse id recorded for {name!r}")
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

        url = f"{DATAVERSE_URL}{TDC_FILE_IDS[name]}"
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


def build_splits() -> None:
    """Standardise, deduplicate, scaffold-split, write to data/splits/."""
    raise NotImplementedError(
        "Track A: week 3 deliverable. Blocked on the clearance source - "
        "see DECISIONS.md D-012."
    )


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

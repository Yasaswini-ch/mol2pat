# Decisions

Every choice that would be expensive to reverse, why it was made, and what
was rejected. **A decision without its reasoning gets reversed by the next
person who finds it inconvenient.**

Owner: P1 until 15 January 2027, then P2.
Format: append only. Never delete an entry; supersede it with a new one.

---

## D-001 · Conformal calibration attaches to the exposure endpoint
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

Split conformal is applied to log10 AUC, log10 Cmax or log10 C(t) — the
quantity we report — not to CL and VDss separately.

**Why.** Two marginally valid parameter intervals do not compose into a valid
interval for a nonlinear function of both. Sampling inside a CL interval and a
V interval and calling the resulting spread of curves a confidence band gives
no coverage guarantee at all. Calibrating the reported endpoint directly is
distribution-free valid by construction.

**Rejected.** Propagating parameter intervals through the simulator. It is
simpler to explain and it is wrong. We keep it as the comparison arm of the
week-7 ablation, which is the figure that demonstrates our contribution.

**Consequence.** `conformal.py` never takes CL or V as input. If you find
yourself wanting it to, re-read this entry.

---

## D-002 · One compartment first, PBPK not at all
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

The simulator is one-compartment IV, extended to two compartments if time
allows. No physiologically based model.

**Why.** Three independent studies show mechanistic depth does not reliably
help. Jia 2025's PBPK hybrid reached 43% of AUC within 2-fold against 60% for
their own pure ML. Jost 2026's PBPK-ML was the weakest non-trivial approach at
18.6–27.8%. Geci 2024 needed over 15 million simulations to reach 39% on AUC.
Meanwhile one-compartment IV has closed forms (AUC = D/CL, Cmax = D/V) that
make every result checkable.

**Rejected.** PK-Sim. Free and open-source, but a Windows-centric GUI with an
R interface, and the evidence says it would not improve accuracy.

---

## D-003 · Splits are frozen and committed
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

Scaffold splits at 70 / 15 / 15 train / calibration / test, seed 20261218,
written to `data/splits/` and committed to the repository.

**Why.** Results are only comparable across weeks if the split never moves.

**Consequence.** Splits are never regenerated. If more data arrives, that is a
new experiment under a new name, and every earlier result stays reported
against the old split.

---

## D-004 · Deduplication by standardised InChIKey
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

Every evaluation compound is removed from every training and calibration set,
matched on standardised InChIKey. Asserted in `tests/test_leakage.py`, not
checked in a notebook.

**Why.** TDC's clearance and VDss sets derive from Lombardo 2018, which is
also the source of our evaluation drugs. Without this, we would be testing on
training data. Jia 2025 and Li 2024 both apply the same precaution.

**Open.** Whether to collapse stereoisomers by matching only the first 14
characters of the InChIKey. Default is the full key. Decide once, record here,
set `INCHIKEY_MATCH_CHARS` accordingly.

---

## D-005 · A separate calibration split is mandatory
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

Calibration is disjoint from both training and test.

**Why.** Split conformal has no guarantee if calibration residuals come from
data the model saw, and reporting on the calibration set would be circular. If
Track C ever trains on the calibration split, every coverage claim is void.

---

## D-006 · Units
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

CL in L/h/kg. VDss in L/kg. Concentration in ng/mL. Time in hours. Infusion in
minutes. All doses normalised to 1 mg/kg. Standard body weight 70 kg, BSA
1.73 m², following Jia 2025. Models work in log10; conversion to linear
happens only at reporting.

**Why.** Sources disagree: Lombardo uses L/h/kg, some tools use mL/min/kg. A
factor of 0.06 error is invisible and fatal. One declared convention, one
conversion constant (`NG_PER_ML_FROM_MG_PER_L`), enforced at the boundary.

---

## D-007 · Peripheral rather than venous concentrations for Cmax
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1

**Why.** Venous Cmax is systematically over-predicted. Li 2024 makes this
correction explicitly and we follow it, otherwise our Cmax numbers are not
comparable to theirs.

---

## D-008 · Dose linearity is assumed
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1

All profiles are normalised to 1 mg/kg on the assumption of dose linearity,
following Jia 2025.

**Why.** It is what makes profiles from different studies comparable.

**Limitation to state in the report.** It is false for drugs with saturable
clearance. Jia acknowledge the same limitation. Do not quietly drop it.

---

## D-009 · Between-patient variability is an assumption, not a measurement
**Date** 2026-12-18 · **Status** ASSUMPTION · **Decided by** P4

Lognormal variability on CL and VDss, coefficient of variation 30%.

**Why.** A plausible starting value for population PK. It is not fitted to
anything.

**Consequence.** The population band is labelled as variability, never as a
calibrated interval. The report must keep these two separate: only the
conformal interval carries a guarantee.

---

## D-010 · Target accuracy is the published ceiling, not better
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1, P2

Clearance R² around 0.5, VDss around 0.6, AUC roughly 60% within 2-fold.

**Why.** Li 2024 reached 0.546 for clearance with a D-MPNN, Jia 2025 reached
0.48 with a consensus model. The limit is physical — transporters, enzymes,
between-person variability — not algorithmic. A team that chases 0.8 loses the
project.

---

## D-011 · chemprop 2.2.0; PyTDC dropped entirely
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1

`requirements.txt` keeps `numpy==2.1.3` and pins `chemprop==2.2.0` (was
2.1.0). PyTDC is not a dependency at all: `data.pull_raw()` downloads TDC's
files straight from Harvard Dataverse, by the datafile ids recorded in
`data.TDC_FILE_IDS`.

**Why.** The original pins could not be installed: `chemprop==2.1.0` and
`PyTDC==1.1.1` both require `numpy<2.0`. chemprop 2.2.0 drops that cap.
PyTDC cannot be fixed by a version bump - every release up to 1.1.15 caps
`numpy<2.0` and `rdkit<2024.3.1`, and 1.1.1 also pins `scikit-learn==1.2.2`,
which has no Python 3.12 build. Importing `tdc` also pulls in biopython,
mygene and transformers. All we needed from it was three tab-separated
files, each a single HTTP GET. Keeping numpy 2 matters because `evaluate.py`
and the `simulate.py` anchor tests use `np.trapezoid`, which is numpy 2.0+.

**Rejected.** Pinning `numpy==1.26.4`: fails two simulator tests and still
leaves PyTDC's scikit-learn and rdkit conflicts. A separate PyTDC
environment: does not install on Windows under either Python 3.11 or 3.12.

**Consequence.** Never add PyTDC to `requirements.txt`. If TDC moves its
files, update `TDC_FILE_IDS`; every download is checksummed into
`data/raw/MANIFEST.csv`, which is committed, so a changed file is caught.

---

## D-012 · The CL target is Lombardo 2018, via the PKSmart copy
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

CL and VDss both come from Lombardo, Berellini & Obach 2018 (human
intravenous PK, 1352 drugs). `Clearance_Hepatocyte_AZ` is NOT the CL target
and is not used for training.

**Why.** Checked against the downloaded file rather than assumed from the
dataset name: `Clearance_Hepatocyte_AZ` carries CHEMBL ids, not drug names,
and values of 3 to 150 with median 19 - in vitro hepatocyte intrinsic
clearance in uL/min/1e6 cells, an AstraZeneca assay. Invariant I-5 requires
human **in vivo** plasma clearance in L/h/kg. Training on it would have
broken I-5 silently and made the leakage argument in I-3 and D-004 false,
since that set does not share Lombardo's lineage.

**Where the data comes from.** The DMD supplement is paywalled. We use the
curated copy redistributed in the PKSmart repository (Seal et al.,
Apache-2.0): `data/Human_PK_data.csv`, 1283 compounds with
`human_CL_mL_min_kg`, `human_VDss_L_kg`, fu, MRT and half-life. Its VDss
agrees with TDC's `VDss_Lombardo` (median 1.00 against 0.95 L/kg), which is
the same underlying dataset. The URL and sha256 are in
`data/raw/MANIFEST.csv`.

**Units - the one conversion.** Lombardo reports CL in **mL/min/kg**, not
L/h/kg. `CL_ML_MIN_KG_TO_L_H_KG = 0.06` in `data.py` is applied once, in
`load_lombardo()`, at the ingestion boundary. Median CL becomes 0.288
L/h/kg, which is physiologically sensible.
`tests/test_splits.py::test_targets_are_log10_and_physiologically_sane`
catches a whole-dataset unit slip, which would move the median by 1.22 log
units.

**Rejected.** Deriving CL as `ln2 * VDss / t_half` from the TDC files: only
331 compounds, and terminal half-life pairs with Vz rather than VDss, so it
is biased for multi-compartment drugs. Keeping the AZ in vitro set as the
target: wrong quantity, wrong units.

**Two corrections the leads should make to CLAUDE.md.** Neither was changed
here, because both are invariant text.

1. I-3 says TDC's clearance set derives from Lombardo 2018. True of
   `VDss_Lombardo`, false of `Clearance_Hepatocyte_AZ`.
2. I-5 says "Lombardo uses L/h/kg". Lombardo reports mL/min/kg. The 0.06
   factor the same paragraph warns about is exactly the one we now apply.
   I-5 also says `NG_PER_ML_FROM_MG_PER_L` is the only conversion constant;
   ingesting this source needs a second one. It lives in `data.py`, not
   `types.py`, and is used in exactly one function.

---

## D-013 · Splits frozen, and what Track B must do about evaluation drugs
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

Bemis-Murcko scaffold split, 70 / 15 / 15, seed 20261218, built by
`data.build_splits()` and committed: train 852, calib 181, test 185, from
1247 Lombardo compounds with both targets, of which 29 were discarded
(unparseable, above 900 Da, or duplicate structures). No scaffold is shared
between any two splits, and `assert_no_leakage` runs before anything is
written. `build_splits()` refuses to run again while the files exist.

Built and committed by `bcd5839d96b8cfdc6cd4c67c9b7f34209c101455`, seed 20261218 (CLAUDE.md section 8: a
number without a hash is not a result).

**Consequence for Track B.** `data/profiles/profiles.csv` does not exist
yet, so no evaluation compound could be held out at freeze time. Track B
must therefore curate its concentration-time profiles **only for compounds
in `test.csv`**. That satisfies I-3 and D-004 by construction. If a profile
is ever needed for a compound in train or calib, that is a new experiment
under a new name (I-2), not a regenerated split. `build_splits()` already
drops profile compounds from train and calib when the file exists, for that
future run.

---

## D-014 · CLAUDE.md I-3 and I-5 corrected
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1

The two factual errors that D-012 asked the leads to fix are now fixed in
`CLAUDE.md`. This entry records what changed; D-012 stands as written.

**I-3.** Was: "TDC's clearance and VDss sets derive from Lombardo 2018."
Now: our CL and VDss both come from Lombardo 2018, `VDss_Lombardo` shares
that lineage, and TDC's clearance sets do not - they are AstraZeneca in
vitro assays and are never a source for either target.

**I-5.** Was: "Lombardo uses L/h/kg" and "NG_PER_ML_FROM_MG_PER_L is the
only conversion constant". Lombardo reports mL/min/kg. There are now
exactly two conversion constants, tabulated in I-5 with where each is
applied: `NG_PER_ML_FROM_MG_PER_L` in `types.py` at reporting, and
`CL_ML_MIN_KG_TO_L_H_KG` in `data.py` at ingestion.

**Why it matters.** I-5's own warning - the 0.06 factor is invisible and
fatal - was being made harder to follow by a parenthetical that named the
wrong unit for our own primary source.

**Consequence.** A third conversion constant still needs both leads. The
rule did not loosen; it now matches the code.

---

## D-015 · Stereoisomers stay distinct; the full InChIKey is the match key
**Date** 2026-12-18 · **Status** FROZEN · **Decided by** P1

`INCHIKEY_MATCH_CHARS = 27` — the whole key. Stereoisomers are separate
compounds for deduplication, and both are kept. This settles the question
left open in D-004.

**Why.** Two reasons, both measured on the frozen splits.

1. *They are not the same compound.* Of 1218 compounds, 24 share a
   first-block (connectivity) InChIKey with another, in 12 groups. Their
   clearances differ by a median of 0.14 log10 units, and in 4 of the 12
   groups by more than 2-fold, up to 3.1-fold. Collapsing them would mean
   either discarding a real human measurement or averaging two — and
   averaging duplicates is exactly what `reconcile_duplicates` refuses to
   do. Enantiomers genuinely differ in clearance; that is pharmacology, not
   noise.
2. *The leakage risk that motivated the 14-character option is already
   handled, structurally.* The worry was a model trained on one enantiomer
   and tested on the other, which for any achiral featurisation — a Morgan
   fingerprint with `useChirality=False`, say — is testing on training data.
   It cannot happen here: the split groups by Bemis-Murcko scaffold computed
   with `includeChirality=False`, so stereoisomers always share a scaffold
   and always land in the same split. Measured: 0 of the 12 groups span more
   than one split.

**Rejected.** Matching on the first 14 characters. It buys protection we
already have by construction, and pays for it by throwing away 12 pairs of
genuinely distinct measurements.

**Consequence.** `tests/test_splits.py::test_stereoisomers_never_cross_splits`
asserts point 2, so the guarantee is checked rather than assumed. If anyone
ever builds splits by a method that does not group on an achiral scaffold —
a random split, for instance — that test fails, and this decision has to be
revisited before it does.

---

## Template for new entries

```
## D-0NN · <one-line decision>
**Date** YYYY-MM-DD · **Status** FROZEN | ACCEPTED | ASSUMPTION | SUPERSEDED
**Decided by** <who>

<what was decided, in one or two sentences>

**Why.** <the reasoning, including any numbers that drove it>

**Rejected.** <the alternative and why not>

**Consequence.** <what this forbids or forces later>
```

---

## Handover checklist · must all be true by 14 January 2027

- [ ] Splits frozen, committed, seed and commit hash recorded here
- [ ] Leakage protocol implemented and `tests/test_leakage.py` passing on real data
- [ ] D-001 understood by every team member, not just P4
- [ ] Target metrics agreed and written down
- [ ] Environment pinned and verified on a second machine
- [ ] Interface contracts in the handbook match the code
- [ ] P2 has run the full pipeline alone, twice, from a clean clone

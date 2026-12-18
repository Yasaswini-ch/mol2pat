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

## D-012 · OPEN - the clearance target has no source yet
**Date** 2026-12-18 · **Status** OPEN · **Decided by** unresolved, needs both leads

`Clearance_Hepatocyte_AZ`, named in `data.TDC_DATASETS`, cannot be the CL
target. Verified against the downloaded file, not assumed:

- its IDs are CHEMBL ids, not drug names, so it is **not** Lombardo 2018;
- its values run 3 to 150 with median 19 - in vitro hepatocyte intrinsic
  clearance in uL/min/1e6 cells, an AstraZeneca assay;
- invariant I-5 requires CL as human **in vivo** plasma clearance in L/h/kg.

Using it as CL would silently break I-5 and would also make the leakage
argument in I-3 and D-004 false, since that set does not share Lombardo's
lineage. It only overlaps 79 compounds with `VDss_Lombardo`.

**Consequence until resolved.** `data.build_splits()` raises. No split is
frozen, because freezing the wrong target would poison every later result.

**Options, with the numbers measured on the standardised data.**

1. Derive CL from VDss and half-life, `CL = ln2 * VDss / t_half`, on the
   331 compounds present in both `VDss_Lombardo` and `Half_Life_Obach`.
   All human in vivo; derived CL has median 0.24 L/h/kg and 98% of values
   fall in 0.001 to 2 L/h/kg, which is physiologically sensible. The
   approximation is that terminal half-life pairs with Vz rather than VDss,
   so CL is biased for strongly multi-compartment drugs. 331 compounds is
   thin for the R2 ~ 0.5 that section 4 expects.
2. Use the measured human CL in Lombardo 2018 itself, which TDC does not
   expose. The right source, around 1350 compounds; somebody has to obtain
   the supplementary table.
3. Keep `Clearance_Hepatocyte_AZ` as an auxiliary multi-task label only,
   never as the reported CL - the fallback already sketched in section 4.

**Note for the leads.** CLAUDE.md I-3 states that TDC's clearance set
derives from Lombardo 2018. That is true of `VDss_Lombardo` and false of
`Clearance_Hepatocyte_AZ`. The sentence should be corrected once this is
decided.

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

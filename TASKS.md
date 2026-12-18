# Tasks

The single place that says what is done and what is next. Keep it honest —
a ticked box means the code is on `main` and `make test` is green with it.

**How to use it.** Before you start, read [WORKFLOW.md](WORKFLOW.md). Then:
pull, tick the box you are starting with `[~]`, do the work, tick it `[x]`
in the **same commit** as the code. One person per task.

```
[ ]  not started        [~]  in progress, with your initials: [~ P2]
[x]  done and on main   [!]  blocked - say what on the line below
```

Owners come from CLAUDE.md section 5. **Do not start a task owned by
somebody else** — ask them. Fixing a one-line bug in their file is fine;
rewriting it is not.

---

## Milestones

- [ ] **15 Jan 2027** — integration passes from P1 to P2 (CLAUDE.md section 5)
- [ ] **14 Jan 2027** — every box in the handover checklist at the end of
      `DECISIONS.md` is true
- [ ] **1 Mar 2027** — submission

---

## Track A · data, leakage, frozen splits — P1

- [x] Pull the raw datasets — `scripts/01_pull_data.py`
- [x] Standardise: salt strip, MolVS, InChIKey, 900 Da cutoff, dedupe —
      `scripts/02_standardize.py`
- [x] Freeze the splits, 70/15/15, seed 20261218 — `scripts/03_make_splits.py`,
      recorded in `DECISIONS.md` D-013
- [x] Settle the clearance source — `DECISIONS.md` D-012
- [x] Decide the stereoisomer question: full InChIKey kept, stereoisomers
      stay distinct — `DECISIONS.md` D-015
- [ ] Once `data/profiles/profiles.csv` exists, confirm no profile compound
      sits in `train.csv` or `calib.csv` (the splits already allow for this)

## Track C · structure to CL and VDss — P2

Spec and build order are in the docstring of `src/mol2pat/predict.py`.
Read the expectation setting there before you start: **R² ≈ 0.5 on
clearance is success.**

- [x] Morgan fingerprint + random forest baseline — `fit_baseline()`,
      `scripts/07_fit_baseline.py`. Test R2: clearance 0.073, VDss 0.422 —
      but see D-020 before reading anything into those numbers
- [x] Report results drafted — `scripts/10_make_results.py` writes
      `results/`: Table 1 accuracy, Table 2 calibration and width, Figure 1
      the calibration plot. Regenerate after any model change; it refuses to
      claim a hash on a dirty tree
- [x] Coverage measured on both splits — `scripts/09_check_coverage.py`.
      Clearance at 90%: v1 84.9% (under nominal, the claim failing), v2
      91.8%. Intervals are 8.7-fold either side, wider than CLAUDE.md §4's
      3-5 fold. See D-022
- [~ P2] **D-021: v2 scaffold-balanced split built** in
      `data/splits_scaffold_balanced/`, frozen splits untouched. Same
      baseline scores clearance R2 0.336 on it against 0.073 on v1.
      Waiting on P1 to review and on the D-020 decision
- [!] **BLOCKED on D-020: the frozen test split is chemically degenerate**
      (45 scaffolds, 89 of 185 on one scaffold, all 40 acyclic compounds in
      test and none in train). Needs both leads before any further Track C
      work is worth doing
- [ ] Chemprop v2 D-MPNN on the frozen splits — `fit_chemprop_ensemble()`
- [ ] Ensemble of 5–10 seeds; the spread is what the calibration consumes
- [ ] Wire up `predict_params()` and delete `_mock_predict`
- [ ] Optional: concatenate RDKit descriptors (Li 2024 found it helped)
- [ ] Report test R² for `cl` and `vdss`, with the commit hash
- [ ] **Week 6 checkpoint:** if clearance R² is still below 0.4, switch to
      multi-task with fraction-unbound and Caco-2 rather than tuning further

## Track D · simulator and calibration — P3

- [x] One-compartment IV simulator — `simulate()`, `auc_iv()`, `cmax_iv()`
- [x] Virtual patient population — `sample_population()`,
      `simulate_population()`
- [x] Split conformal at the endpoint — `conformal_quantile()`,
      `conformal_interval()`
- [x] Normalised (molecule-varying) conformal — `normalised_conformal_quantile()`
- [ ] Two-compartment extension, **only if time allows** (D-002)

## Track B · profiles, metrics, agent — P4

- [ ] **Agree the profile target count — December, not February** (D-017).
      Of the 185 test compounds, 145 have a searchable name and **98 are
      approved drugs**. That is the realistic pool. At n=40 the confidence
      interval on a measured 90% coverage is roughly 77–97%, which is weak
      evidence; n=100 gives about 82–95%
- [ ] Curate `data/profiles/profiles.csv` — **read `PROFILES.md` first**.
      Only compounds in `data/splits/test.csv`; anything else breaks I-3.
      Work from `data/interim/compound_names.csv`, approved drugs first.
      Columns: `inchikey, name, time_h, conc_ng_ml, dose_mg_kg,
      infusion_min, source`
- [x] Format, worked example and validator — `PROFILES.md`,
      `data/profiles/TEMPLATE.csv`, `scripts/06_check_profiles.py` (D-018)
- [ ] Sign off the phenacetin pilot curve in
      `data/profiles/example_phenacetin.csv`, then start curating. It is the
      only test compound with a ready-made digitised human IV curve —
      CvTdb's acetaminophen one is a metabolite curve, not usable (D-018)
- [x] Metrics — `fold_error`, `gmfe`, `within_fold`, `coverage`
- [ ] Agent that declines to rank wide-interval compounds —
      `rank_compounds()`, weeks 5–7
- [ ] Measure the agent's false-accept rate on deliberately out-of-domain
      compounds
- [ ] Pin the `anthropic` version in `requirements.txt` when the agent starts

## Integration · everyone, driven by the integration owner

- [x] `make pipeline` runs end to end on mock predictions
- [ ] Same, on real predictions from Track C
- [ ] **The headline result:** empirical coverage against the measured
      profiles, reported separately from the population band (I-7)
- [ ] Week-7 ablation: calibrating the endpoint vs propagating parameter
      intervals (D-001). This figure is the contribution
- [ ] Report constant-width vs normalised conformal side by side (trap T-6)
- [ ] Report how coverage degrades out-of-distribution (trap T-8). This is
      a finding, not a defect

---

## Needs a decision from both leads

- [x] Who owns `conformal.py`, `simulate.py` and `evaluate.py` — settled as
      P2, P3, P4; README corrected (D-016)
- [ ] Section 6 of CLAUDE.md still labels contracts with track letters that
      do not match the owner table. Cosmetic, but confusing (D-016)
- [ ] **D-020: rebuild the splits, or keep and document?** Decide before
      any result is reported against them. Still cheap today

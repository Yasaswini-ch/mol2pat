# Tasks

The single place that says what is done and what is next. Keep it honest —
a ticked box means the code is on `main` and `make test` is green with it.

**How to use it.** If you are not sure what the project actually is, read
[documents/OVERVIEW.md](documents/OVERVIEW.md) first — it is the plain-language explanation and
assumes no pharmacology. Then read [WORKFLOW.md](WORKFLOW.md). Then:
pull, tick the box you are starting with `[~]`, do the work, tick it `[x]`
in the **same commit** as the code. One person per task.

```
[ ]  not started        [~]  in progress, with your initials: [~ P2]
[x]  done and on main   [!]  blocked - say what on the line below
```

> **Divya (P2), read this first (19 Dec 2026).** *Answered: you signed both
> on 22 Dec (`aa234c2`), and D-048 and D-056 on 26 Dec (`60cd63a`). Kept
> here as the record of what was asked.* Two §6 contract changes were made
> while you were away, both by P1 alone, both with your sign-off recorded
> as outstanding at the time. The split of record changed —
> `data/splits_scaffold_balanced/` replaces `data/splits/` (D-026) — and
> the feature set is now per target, with VDss taking RDKit descriptors
> (D-032). No code in `conformal.py` changes, but its reported Cmax
> interval narrows from 6.8-fold to 5.9-fold either side at unchanged
> coverage. The case, the argument against, and two boxes for you are at
> the end of [documents/notes/D-020-NOTE.md](documents/notes/D-020-NOTE.md).

**Who is who.**

| | Name | Role | Track |
|---|---|---|---|
| P1 | **Yasaswini** | project lead | A (data, splits, leakage) and C (predictor) |
| P2 | **Divya** | second lead | uncertainty and metrics, `conformal.py` |
| P3 | **Sravani** | member | D, simulator and virtual patients |
| P4 | **Siri** | member | B, profiles, evaluation harness (the agent moved to P2, D-037) |

The P-numbers are kept because `CLAUDE.md`, `documents/DECISIONS.md` and every commit
message so far uses them; the names are what you call each other.

**The sections below are in that order — Yasaswini, Divya, Sravani, Siri —
so find your name and start there.** Shared work (integration, milestones,
decisions needing both leads) comes after.

Owners come from CLAUDE.md section 5. **Do not start a task owned by
somebody else** — ask them. Fixing a one-line bug in their file is fine;
rewriting it is not.

**That rule exists to stop two people colliding in one file, and as of
19 Dec 2026 there is one active contributor** (CLAUDE.md §5). So it does not
mean a track sits idle waiting for its owner: if a task is blocking the
project and its owner has not started, take it, put your initials on the
line, and say in the commit that you took someone else's task and why. The
owner keeps the track — taking one task is not taking the module. What is
not acceptable is a blocked project with an unticked box nobody is allowed
to touch.

---

## Milestones

- [ ] **15 Jan 2027** — integration passes from P1 to P2 (CLAUDE.md section 5)
- [ ] **14 Jan 2027** — every box in the handover checklist at the end of
      `documents/DECISIONS.md` is true
- [ ] **1 Mar 2027** — submission

---

## Yasaswini (P1) · Track A · data, leakage, frozen splits

- [x] Pull the raw datasets — `scripts/01_pull_data.py`
- [x] Standardise: salt strip, MolVS, InChIKey, 900 Da cutoff, dedupe —
      `scripts/02_standardize.py`
- [x] Freeze the splits, 70/15/15, seed 20261218 — `scripts/03_make_splits.py`,
      recorded in `documents/DECISIONS.md` D-013
- [x] Settle the clearance source — `documents/DECISIONS.md` D-012
- [x] Decide the stereoisomer question: full InChIKey kept, stereoisomers
      stay distinct — `documents/DECISIONS.md` D-015
- [x] **UNBLOCKED.** D-020 is closed: the balanced scaffold split is the
      split of record (D-026). **Curate only from
      `data/splits_scaffold_balanced/test.csv`** - 183 compounds, all named.
      Check with `python scripts/06_check_profiles.py <file>`, which now
      defaults to that split. **Do not curate phenacetin**: the worked
      example was built against v1, where it was a test compound, and it is
      a TRAINING compound in the adopted split
- [x] Re-check the D-017 profile count against the adopted split — done,
      D-033, `scripts/17_profile_pool.py`. The working pool GREW: 106
      DrugBank-approved test compounds against v1's 98, versus the 40 the
      project needs. Both databases re-checked and both still fail; CvTdb
      is a 327 MB toxicology set, do not download it again
- [x] Confirm no profile compound sits in `train.csv` or `calib.csv` —
      implemented and tested (D-034). `disjointness_errors` checks both by
      name, not by implication, and two tests pin it. It runs automatically
      on any file given to `06_check_profiles.py`; there is nothing left to
      do here once `profiles.csv` exists

## Yasaswini (P1) · Track C · structure to CL and VDss

Spec and build order are in the docstring of `src/mol2pat/predict.py`.
Read the expectation setting there before you start: **R² ≈ 0.5 on
clearance is success.**

- [x] Morgan fingerprint + random forest baseline — `fit_baseline()`,
      `scripts/07_fit_baseline.py`. Test R2: clearance 0.073, VDss 0.422 —
      but see D-020 before reading anything into those numbers
- [x] Paper material split in two, both regenerated by script, never by
      hand (`make results`, `make study`):
      `results/` — the headline, reported on ONE split (v2 by default):
      Table 1 accuracy, Table 2 calibration and width, Figure 1.
      `studies/split_degeneracy/` — the v1-vs-v2 methods finding, for a
      methods section or supplement. See `studies/README.md`.
      Both refuse to claim a hash on a dirty tree
- [x] Coverage measured on both splits — `scripts/09_check_coverage.py`.
      Clearance at 90%: v1 84.9% (under nominal, the claim failing), v2
      91.8%. Intervals are 8.7-fold either side, wider than CLAUDE.md §4's
      3-5 fold. See D-022
- [x] **D-021: v2 scaffold-balanced split built and ADOPTED** as the split
      of record, 19 Dec (D-026). v1 stays frozen in the repository and its
      numbers stay attached to it. The degeneracy that forced this: v1 test
      had 45 scaffolds, 89 of 185 on one, and all 40 acyclic compounds with
      none in train, so calib and test were not exchangeable and a 90%
      interval delivered 84.9%. Argued in `documents/notes/D-020-NOTE.md`
- [x] Chemprop v2 D-MPNN — `fit_chemprop_ensemble()`,
      `scripts/12_fit_chemprop.py`. Five members, 13.9 min on CPU. Clearance
      R2 0.301 against the forest's 0.336; VDss 0.517 against 0.460. Its
      ensemble spread tracks error WORSE than the forest's tree variance
      (Spearman +0.15 / −0.06 against +0.31 / +0.29), which was the reason
      to build it. Kept, not adopted. See D-025
- [x] **The I-4 guard does not fire on the chemprop path when chemprop is
      missing.** FIXED 29 Dec: the guard now runs above the imports, and the
      board's own reproduction (chemprop, lightning, torch blocked) raises
      the I-4 error instead of `ModuleNotFoundError`. Original report: `fit_chemprop_ensemble()` imports lightning, torch and
      chemprop at `predict.py:580-585` and only then calls
      `_assert_not_calibration()` at 588. In an environment without those
      installed, `fit_chemprop_ensemble(train_csv=".../calib.csv")` raises
      `ModuleNotFoundError: No module named 'lightning'` before the guard
      runs, so `tests/test_chemprop.py::test_fitting_on_the_calibration_split_is_refused`
      ERRORS rather than passes and **I-4 is never exercised on that path**.
      Nothing passes silently, so this is not a live wrong number — it is a
      hole in the check that would matter on a machine where the heavy
      install failed, which is exactly the second-machine case
      `requirements.txt` warns about.

      The forest path is already correct: `fit_baseline()` validates before
      it does anything heavy and refuses `calib.csv` with the I-4
      ValueError under the same conditions. **The fix is to move
      `_assert_not_calibration(train_path)` above the import block**, two
      lines, matching what `fit_baseline` does. An `importorskip` in the
      test was the other suggestion and is weaker: it makes the skip honest
      but still never exercises the invariant without chemprop.

      Found and reproduced by P4 on 28 Dec; **left for P1 because
      `predict.py` is Track C** and CLAUDE.md §5 says stay inside your own
      track. Reproduction: block `chemprop`, `lightning` and `torch` on
      `sys.meta_path`, import `mol2pat.predict` (which succeeds — the heavy
      imports are function-local), then call the function on `calib.csv`
- [x] Ensemble of five members, the spread feeding the calibration. **P1**.
      The expectation written here beforehand was a modest accuracy gain at
      n=852 and a better-grounded uncertainty signal for the normalised
      conformal variant (T-6). The accuracy call was right. The uncertainty
      one was WRONG, and that was the reason to build it: the ensemble
      spread tracks error worse than the forest's tree variance. D-025
- [x] Wire up `predict_params()` and delete `_mock_predict`.
      `scripts/04_run_pipeline.py` now runs on the fitted model and on
      residuals measured from `calib.csv`, via
      `pipeline.auc_calibration_residuals()`. It previously used fabricated
      residuals (`standard_normal(300) * 0.30`), which printed an interval
      that looked calibrated and guaranteed nothing - the more dangerous of
      the two stand-ins. The demo compound moved from paracetamol, now a
      training compound under the adopted split, to diazepam, which is held
      out, and a guard fails the script if that ever stops being true
- [x] Optional: concatenate RDKit descriptors (Li 2024 found it helped) —
      `studies/descriptors/`. They help VDss and not clearance: VDss R2
      0.460 to 0.503 with the interval narrowing 6.8-fold to 5.9-fold at
      unchanged coverage; clearance 0.336 to 0.313. D-031
- [x] **Descriptors adopted for VDss only** (D-032). Per-target feature
      set; VDss R2 0.503 and its Cmax interval 5.9-fold either side against
      6.8 before, at unchanged coverage. Clearance untouched. Decided by P1;
      **P2 signed off on this and on D-026 on 22 Dec** (`aa234c2`)
- [x] Report test R² for `cl` and `vdss`, with the commit hash — clearance
      0.336, VDss 0.460, at `553c98b`, in `results/RESULTS.md`
- [x] **Verification pass over the curated data (P1, 29 Dec).** Three
      different strengths of check, and they must not be quoted as one. This
      box said "AI-assisted" when first written, which was wrong in both
      directions - it undersold the first row and overstated the third.

      | what | how it was actually checked | anyone can re-run it |
      |---|---|---|
      | the 4 endpoint numbers | `scripts/27_verify_endpoints.py`, a **deterministic parser** - `html`, `re`, `pandas` and nothing else, no model involved, 10 tests | **yes** |
      | doxorubicin's dose basis | **read off Table 1 of PMC6997100 by Claude** and the arithmetic done by hand: Part A 81.6 kg and BSA 1.9 m2, giving 1.746 (D-063) | only by re-reading the table |
      | the 35 curve points | `scripts/28_verify_curves.py`, a **deterministic pixel check** against the published figures - every axis calibrated from its own tick marks | **yes** |

      **Row 1 is the strong one and it is not AI verification** - it is a
      committed, tested script that re-reads each named cell from the named
      table and compares. Diclofenac 5409.8 and 17712.5, doxorubicin 2580
      and 2570, all matching. Re-run it and you get the same answer.

      **Row 2 is genuinely a model reading a table, and wants a human
      confirm.** The risk is column alignment: the value was taken as Part A
      because the header row read Part A / Part B / Overall in that order.
      That looked right and the arithmetic checks, but one person should
      glance at Table 1 and agree 81.6 kg and 1.9 m2 are Part A's.

      **Row 3 changed on 29 Dec and is no longer nothing.** All 35 points
      land on ink in their own source figure, worst miss 1.3 pixels. For
      midazolam the markers were also re-read independently - the data are
      solid discs and the simulation is a 2 px line, so one erosion deletes
      the line and leaves the discs - and 14 of 15 came back at 0.88-1.06x
      of the committed values, inside the stated 10-15%. That run also
      settled two things by itself: the umol/L to ng/mL conversion uses the
      repo's own molecular weight, and midazolam's first point really does
      sit below its second (it is a lone low point in the figure, not a
      mis-click).

      **But landing on ink is not the same as being right, and the script
      says so itself.** It prints the WIDTH of the ink each point landed in,
      because where a band is 45 px wide almost any value lands on ink. And
      it cannot say WHICH curve: diclofenac's figure draws three bolus arms
      and doxorubicin's draws two, overlapping within a pixel in both cases.
      Trying to split doxorubicin's by colour produced a false "off by
      4354%", which is itself the proof they cannot be separated.

      **So: still do not read this ticked box as "the curves are
      verified."** The numbers are now consistent with the figures, which is
      a real result and was not true before. What no machine settled is
      which series each curve came from - and that is a judgement about
      reading a caption, which is exactly what P2's reading below is for.
      The reading is narrower than it was. It is not optional.

- [x] **The week 6 trigger is LIVE.** Clearance is 0.336 (forest) and 0.301
      (ensemble), both below 0.4. The fallback below is the prepared plan;
      starting it is a decision for the leads (D-025)
      **Decided 31 Dec by P1 (D-073): not adopted.** Report 0.336 with the
      split argument. The calibration layer is the contribution, not the
      predictor; swapping it invalidates 24 files across 8 studies,
      `results/` and the published bundle; and with P1 away from 3 Feb and
      submission on 1 Mar the migration risk is not worth a few points of
      R² that bear on nothing we claim. The trigger was also unsound
      (D-072). Fallback stays prepared behind a no-training go/no-go.
      **§4's trigger was rewritten 31 Dec by P1 (D-074), also not sent to
      P2** - no rule reserved it. It now reads on **coverage, not R²**: start
      the fallback if coverage falls short of nominal or the width needed to
      reach it stops being decision-useful. Coverage is 91.8% against 90%, so
      the condition is not met.
- [x] **Week 6 checkpoint:** if clearance R² is still below 0.4, switch to
      multi-task with fraction-unbound and Caco-2 rather than tuning further
      **Closed 31 Dec by P1.** Prepared (D-072), decided not adopted
      (D-073), and the trigger rewritten to read on coverage rather than R²
      (D-074) — no rule reserved that to the leads. Nothing here is
      outstanding; the paragraph below is the record of what was prepared. Reachable and cheap: both auxiliary sets
      have Dataverse ids (`ppbr_az` 6413140, 1,797 rows; `caco2_wang`
      4259569, 906 rows), registered in `data.py`; D-MPNN runs 3.97 s an
      epoch and a 5-member ensemble took 13.9 min, so this is tens of
      minutes. `fu` is derived, `1 - PPBR/100` — TDC ships binding, not
      unbound. Files not yet downloaded: Dataverse returned 429 through
      four minutes of backoff; retry later, nothing depends on it.
      **Two findings before anyone trains anything.** (a) `git log -S` puts
      the 0.4 line in `72e48e6`, the scaffold commit, written before any
      number was measured; it reads as 'just under Jia's 0.48', and D-042
      verified Jia used NO scaffold split. So the trigger compares our
      scaffold-split R² with a threshold from a non-scaffold one — the
      D-069 error again, two differently-measured numbers compared as one.
      0.336 under 0.4 may mean only that a scaffold split is harder, which
      §4 itself argues. (b) Auxiliary tasks share one encoder, so training
      on a calib or test compound's `fu` fits the representation to a
      compound we then evaluate — I-3 one level below where it looks, and
      `tests/test_leakage.py` would pass while a whole test set leaked.
      Calib and test must be treated IDENTICALLY or exchangeability goes
      and every coverage number with it.

## Divya (P2) · Track E · uncertainty and the agent

Moved here on 21 Dec (D-037). The agent's whole job is to read the conformal
intervals and decline to rank what it cannot be confident about, so it is
downstream of `conformal.py` and belongs with the person who owns the
interval layer — not bolted onto profile curation, which is a different
stage and a different skill. This also gives the second lead a track: the
board had none, which is part of why there was nothing to start.

- [x] Split conformal at the endpoint — `conformal_quantile()`,
      `conformal_interval()`. **Scaffold, not written by P2** (CLAUDE.md §5)
- [x] Normalised (molecule-varying) conformal —
      `normalised_conformal_quantile()`. **Scaffold**
- [x] Agent that declines to rank wide-interval compounds —
      `rank_compounds()`, weeks 5–7
- [x] Measure the agent's false-accept rate on deliberately out-of-domain
      compounds. Written and tested. **The number it returns is 0.00, and
      that is vacuous** — an agent that declines everything can never
      falsely accept, so this has to be measured again once the item below
      is fixed. (This line's original instruction — key off ensemble spread
      rather than Tanimoto distance — was **right**, and a correction here
      on 24 Dec wrongly called it a dead end by reading D-030 as ruling out
      both. D-030 ruled out Tanimoto at −0.002 and measured the spread at
      **+0.307**, naming it the candidate with signal. Restored, and acted
      on in D-057.)
- [x] Pin the `anthropic` version in `requirements.txt` when the agent starts
- [x] Sign off D-026 and D-032, or object — see [documents/notes/D-020-NOTE.md](documents/notes/D-020-NOTE.md).
      **Only a second lead can do this; P1 cannot ratify its own contract
      change** — done 22 Dec, both ratified

### Found after this board was cleared (22 Dec)

Divya finished every item above on 22 Dec and the board had nothing left on
it. These four came out of running her code against our real intervals
rather than synthetic ones, so there was no way for her to have seen them.
The message is [documents/notes/D-048-D-056-NOTE.md](documents/notes/D-048-D-056-NOTE.md).

- [~ P1] **Make the agent able to discriminate at all — D-048.** Taken by
      P1 under the takeover rule (blocking, P2 had not started). Implemented
      and measured, code on `main` at `01ca532`: `normalised_halfwidth()`,
      `calibrate_max_width()`, `selective_summary()`, `scripts/24`; with
      widths scaled by the forest's spread and the threshold set on calib,
      the agent keeps lower-error compounds (clearance 0.35 vs 0.47 mean
      log10 error at a 50% budget). **P2 signed off on the §6 change on
      26 Dec** (D-048, `60cd63a`). Against our
      measured AUC intervals `rank_compounds()` declines **183 of 183**
      compounds at 95, 90, 80 and 70%. Not a threshold to tune: `_report.py`
      applies **one scalar quantile to every compound**, so any threshold
      accepts the whole set or declines the whole set. The fix is
      per-compound widths — `normalised_conformal_quantile()`, trap T-6 —
      which is already in `conformal.py` and unused. **This changes what
      Track C hands Track E, so it is a §6 call and it is P2's**
- [~ P1] **Re-measure the false-accept rate** once widths vary. Widths now
      vary and `selective_summary()` reports accepted fraction and error
      beside it. Still open: the rate itself needs an operational
      definition of out-of-domain, and D-030 found structural distance
      carries none. Do not quote the old 0.00
- [x] **Settle which curve each series came from. HUMAN VERIFICATION IS
      STILL MANDATORY, and this is now a SHORT job.** It was "re-read 35
      numbers by eye". On 29 Dec `scripts/28_verify_curves.py` did the
      numeric half by machine: all 35 points land on ink in their own source
      figure (worst miss 1.3 px), and 14 of midazolam's 15 markers were
      re-read independently at 0.88-1.06x. **Do not spend your time
      re-reading numbers that check out** - run that script and read its
      output first.

      **What it could not do is tell WHICH curve, and that is your job,
      because it is a reading task, not a measuring one.** Four items:

      **DONE 29 Dec: P2 read all three figures and filed
      `documents/notes/P2-PROFILES-VERIFICATION-NOTE.md`.** Items 1 and 2
      below are CLOSED - she confirmed the 5-second bolus arm and Part A
      doxorubicin-only. She also caught what no script could: **two of the
      three citations named the wrong first author** (Kuepfer for Vossen,
      Chiorean for Villalobos), which had reached the caption of
      `results/fig2_profiles`. Corrected in D-064. Items 1-3 are closed. Item 4: her note read
      midazolam's 15 dots against the CSV and found them consistent within
      ~10-15% (D-047), but did not single out the one unreadable point, so
      the 10-15% stays a stated tolerance, not a measured one.

      ~~**1. Diclofenac - which bolus arm?**~~ **CONFIRMED: 5-second arm.** PMC6746683 Fig 1 draws THREE
      arms (5-, 15- and 30-second i.v. bolus) and they overlap within a
      pixel on a linear axis. We claim the 5-second arm. Read the caption
      and the methods and confirm that is what we took, because the figure
      cannot.

      ~~**2. Doxorubicin - which treatment arm?**~~ **CONFIRMED: Part A,
      75 mg/m2, doxorubicin-only.** PMC6997100 Fig 1A draws
      doxorubicin alone AND doxorubicin with olaratumab. We claim alone.
      They are within a pixel of each other; splitting them by colour gave a
      false "off by 4354%" because antialiasing blends them. Confirm from
      the legend. (The paper's own finding is that olaratumab barely changes
      doxorubicin PK, so the overlap is expected - say so if you agree.)

      ~~**3. Doxorubicin's Table 1 column.**~~ **CONFIRMED 29 Dec by P2:
      81.6 kg (SD 17.3) and BSA 1.9 m2 (SD 0.2) are Part A's (n = 25);
      Overall (n = 49) is 83.5 kg and 2.0 m2. Dose arithmetic confirmed at
      1.746 mg/kg.** This is an INDEPENDENT second read agreeing with the
      one in D-063, which matters because D-063's was the only number in the
      curated set that a model read rather than a script. Two readings, same
      answer. Original item below: Confirm 81.6 kg and BSA 1.9 m2
      are Part A's, not Overall's. This is the one number a model read
      rather than a script, and it sets the dose.

      **4. The one midazolam point that could not be read back** (its marker
      merges with its neighbour), plus whether the stated 10-15% is honest
      now that 14 of 15 came back inside it.

      **Why P2 and not P4:** this is independent verification, so the person
      who did the digitising must not be the person who checks it. It is not
      a curation task and it is not being moved off P4's track - it is the
      second reading that makes the first one a measurement rather than one
      person's judgement. Every curve number in the project, the n=3 study
      included, rests on it.

      **Already settled, so skip:** midazolam's first point (0.08 h, 22.2
      ng/mL) sitting BELOW its second is REAL - the figure shows a lone low
      point there, it is not a mis-click. The umol/L to ng/mL conversion
      uses the right molecular weight. And D-054's warning holds: diclofenac
      is on a LINEAR axis, so its AUC off a trapezoid runs 31% low; take AUC
      and Cmax for it from `endpoints.csv`, never from the curve.

      **Report what you find, do not silently fix it** - a second reader's
      number replacing the first without a record destroys the information
      this task exists to produce.

      Then say what you conclude, in a DECISIONS.md entry: whether the
      series choices are right, and whether the stated errors are honest.
      The n=3 study and every curve figure depend on that answer.

- [x] **Find a BETTER difficulty estimate.** Tested `tree_iqr`, `tree_mad`, `tan_dist`, and `pred_ext` against `tree_sd` on clearance (`documents/notes/P2-DIFFICULTY-ESTIMATE-NOTE.md`). None clearly dominates across both splits (`tree_iqr`: calib +0.215 / test +0.250 vs `tree_sd`: +0.122 / +0.307; `tan_dist` test +0.002). Keeping `tree_sd` unchanged. This line used to say D-030
      ruled out ensemble spread. It did not: D-030 ruled out
      nearest-neighbour Tanimoto (Spearman -0.00) and measured the spread
      at **+0.31** on clearance (+0.43 VDss), which D-029 already used.
      The spread is a usable but weak estimate (calib clearance only
      +0.12); a stronger one is open research. A negative result here is still a result, and the
      constant-versus-normalised comparison is already a planned finding
- [x] **Sign off D-056, or object** — may `data/profiles/endpoints.csv`
      join §6, and should the evaluation prefer an endpoint a paper reports
      over one derived from a figure? Implemented, tested and wired into
      nothing pending this. Measured stake: deriving AUC from diclofenac's
      figure came out **31% low** (D-054). **Second lead only**

**If this track has not started by 15 Jan**, the takeover rule above
applies and P1 takes the blocking items, as already happened with the
predictor and with `conformal.py`'s second-lead work. The ownership stays
with P2 either way.

## Sravani (P3) · Track D · simulator and calibration

- [x] One-compartment IV simulator — `simulate()`, `auc_iv()`, `cmax_iv()`
- [x] Virtual patient population — `sample_population()`,
      `simulate_population()`
- [x] **Justify or measure the 30% CV population assumption.** The virtual
      patient band uses 30% CV, which CLAUDE.md T-5 and I-7 both flag as
      *stated, not measured*. It is currently the only unjustified number in
      a reported figure. Either source it from the literature per
      drug class, or say in one line why a single assumed value is
      defensible — and keep it reported separately from the conformal band
      **Done 31 Dec by P1 (D-070), taken under the unstarted-owner rule;
      Track D stays P3's.** Bounded against our own curated endpoints:
      CV(AUC) = CV(CL) and CV(Cmax) = CV(VDss) exactly under the lognormal
      model, so the dispersion the papers print IS the parameter CV.
      Diclofenac (n=8) 18.8% / 18.7%, doxorubicin (n=23) 24% / 47%. So 30%
      is conservative on CL and mid-range on VDss, and **stays 30%** - too
      narrow a band understates how much patients differ, which is the
      unsafe direction, and n=2 is no basis for narrowing. The per-class
      figure the item offers as an option is NOT established and stays a
      stated limitation. `tests/test_population_cv.py`, 6 tests,
      recomputes it from endpoints.csv so it cannot drift
- [x] **Validate the simulator against a real curve**, once the first
      profile exists: non-compartmental analysis on the OBSERVED curve
      against the analytic prediction. Traps T-1 and T-2 — never run NCA on
      our own simulated curve, and say whether you truncated the prediction
      or extrapolated the observation. The phenacetin worked example in
      documents/PROFILES.md does this by hand; this is the coded version
      **Done 31 Dec by P1 (D-071), taken under the unstarted-owner rule;
      Track D stays P3's.** `scripts/30_validate_simulator.py` →
      `studies/simulator_validation/`. `Dose/CL` lands 0.78–1.90 fold of
      the curves, against frozen Lombardo parameters so the predictor is
      not in the way. **T-2 was not the dominant term**: extrapolating the
      tail moves each fold by ≤0.14 while the errors sit 0.22–0.90 from
      unity. **The real hole is the head** — ≥23% of diclofenac's and ≥27%
      of doxorubicin's AUC is missing before the first sample, and both
      ways of filling it are worse than leaving it out (back-extrapolation
      gave doxorubicin C0 = 11,269 vs 2,700 observed; Dose/VDss gave 79,
      *below* observed, which is T-3). Prefer a paper's own AUC;
      26_three_curves.py already does. Also fixed a real bug: a tail that
      plateaus at LOQ gave polyfit slope ≈ -1e-17, clearing the
      `slope >= 0` guard and returning AUC = 1.1e18. 8 tests.
- [ ] **Left for P3 from D-071:** `terminal_half_life` still accepts that
      noise slope; only `auc_to_infinity` guards the consequence. Fixing
      the root needs a lambda_z regression-quality floor, which is a Track D
      design call — deliberately not decided for you, and deliberately not
      pinned by a test, since a test of the current behaviour would
      enshrine it

      **The precondition is met as of 30 Dec - the profiles exist** (P4,
      D-066, n = 3 agreed and curated). `data/profiles/profiles.csv` holds
      35 rows on the section 6 contract path: midazolam 15 points to 5 h,
      diclofenac 11 to 2 h, doxorubicin 9 to 72 h, all three in the test
      split of record, so none of them is in training (I-3). Three things
      about them that decide how this item is done:

      - **Two of the three need no truncation.** `endpoints.csv` carries
        diclofenac and doxorubicin with `auc_basis` **0-inf**, so comparing
        those to a predicted AUC(0->inf) is already basis-matched and T-2
        does not bite. Midazolam has a curve and NO endpoints row, so NCA
        on it gives AUC(0->5 h) and the prediction has to be truncated to
        match - that is the one T-2 case here, and the only one.
      - **Diclofenac's curve stops at 2 h** while its reported AUC is to
        infinity, from the paper rather than from those 11 points. Do not
        integrate the curve and call it the reported number.
      - **Doxorubicin and midazolam are 15-minute infusions**, not boluses,
        so `cmax_iv` needs `infusion_min` passing - and T-3 still applies on
        top of that, since one compartment under-predicts Cmax anyway.

      `evaluate.trapezoid_auc` is there for the NCA side, and
      `scripts/26_three_curves.py` is the worked pattern (it goes through
      `evaluate.coverage` for membership, D-067). **What that script does
      NOT do is this item**: it compares predicted AUC to observed, it does
      not run NCA on the observed curve and check the simulator against it.
      Three curves also cannot measure a coverage rate - 3/3 inside is a
      29-100% binomial interval, which catches gross failure and nothing
      finer (I-7, T-7).
- [ ] **Track `check_one_compartment.py` (D-077).** PR #22's diagnostic is
      the first measured evidence bearing on D-002, and the direction holds:
      `k_all > k_terminal` on all five curves. But the script is untracked,
      so the **5/5** headline cannot be re-derived. P1's independent refit
      gets **4/5** at the same 1.5x threshold — Sildenafil lands at 1.39x,
      under it, and that is the drug the headline turns on. Commit the
      script and the gap can be settled; until then D-077's 4/5 stands as
      the figure of record
- [ ] Two-compartment extension, **only if time allows** (D-002). **D-077
      gives this a test case**: Amlodipine, 14 points over 144 h, failing a
      one-compartment fit by 9.9-fold — the one curve in PR #22 whose
      sampling window is long enough at both ends to carry the verdict

Split conformal and normalised conformal moved to Track E on 21 Dec
(D-037). They are `conformal.py`, which CLAUDE.md §5 has always owned by P2
— having them filed here is why the second lead's board section did not
exist.

## Siri (P4) · Track B · profiles and evaluation

The agent moved to Track E on 21 Dec (D-037). What is left here is Stage 4,
the evaluation harness and the curated curves — which is the headline result
and plenty for one person.

- [x] **`coverage()` exists as of 30 Dec.** It did not, and a ticked box
      said it did.
      CLAUDE.md section 6 names Track B's contract as `fold_error / gmfe /
      within_fold / coverage`, the module table describes `evaluate.py` as
      "fold error, GMFE, coverage", and the metrics box below is ticked
      naming all four. There is no `def coverage` anywhere in `src/`.
      `evaluate.py` has `fold_error`, `gmfe`, `within_fold`, `afe`,
      `trapezoid_auc` and `summarise`, and `summarise()` returns gmfe, afe
      and three within-fold figures — no coverage. The near-misses belong
      to other tracks: `coverage_curve` in `conformal.py` (Track C/E,
      different signature) and inline `coverage_accepted` /
      `coverage_declined` in `agent.py`.

      This is not a small gap. Section 1 calls empirical interval coverage
      the thing that matters "crucially", the glossary calls it "the thing
      we measure", and section 4 says an interval that cannot be wrong
      cannot inform a decision — coverage is how we tell those apart. The
      headline Integration item below ("empirical coverage against the
      measured curves") has no function to call.

      **Two ways out, and the choice is the leads'.** Either implement
      `coverage()` in `evaluate.py` against the section 6 signature, or
      amend section 6 to point at `conformal.py`'s `coverage_curve` and say
      Track B never owned it. P4 cannot do the second: section 6 is "do not
      change without both leads agreeing". Found 28 Dec by P4 while
      checking whether the metrics tick was honest; the tick is left as it
      is rather than quietly flipped, because it is the leads' call which
      of the two statements was wrong

      **Done 30 Dec by P4, by the first route, which needed no lead.**
      `coverage(lo, hi, observed)` is in `evaluate.py` and
      `tests/test_evaluate.py` tests it. Implementing the name section 6
      already promises is not a contract change - the path, the columns and
      the four names are untouched - so only the SECOND route ever needed
      both leads, and this item was wrong to present the pair as equally
      blocked. It said "the choice is the leads'"; the choice between
      implementing and amending is, but the implementing half was always
      P4's to do inside P4's own module.

      **One correction to the paragraph above: the near-miss list was
      incomplete.** `conformal.py` also has
      `empirical_coverage(lo, hi, observed)`, which is not a near-miss at
      all - it is exactly the arithmetic, under another name, in another
      track's module, and `scripts/09_check_coverage.py` has been reporting
      from it all along. So the gap was never missing maths. It was a
      missing name in the module section 6 points at, which is why
      `coverage()` **delegates** to it rather than restating it: one
      implementation of the headline number, not two that drift.

      **What this does not close.** The handover-checklist box "interface
      contracts in the handbook match the code" stays unticked: this
      settles Track B's four names and nobody has checked the rest of
      section 6 against the code. The headline Integration item below is
      now unblocked but not done - it needs the measurement reported, not
      just a function to call.

      **Both of those closed later the same day.** The headline item is
      ticked below (D-067: the measurement already existed and now runs
      through `evaluate.coverage`). The handover box is ticked too:
      `tests/test_contract_surface.py` parses section 6 out of CLAUDE.md
      and checks every declared signature and every declared column list
      against the code, so the box rests on a test rather than on a reading.
      The audit found section 6 accurate - all five signatures, all four
      column lists - with one gap it tolerates deliberately:
      `predict_params` takes an optional `model_path` the handbook does not
      mention, which cannot break a caller written against section 6, while
      a REQUIRED extra would and fails the test. D-065 above still says
      this box stays unticked; that entry is left as written, since
      DECISIONS.md is append-only.

- [x] **Agree the profile target count — December, not February** (D-017).
      Recounted on the adopted split (D-033): of the **183** test compounds,
      116 have a searchable name and **106 are approved drugs** — the pool
      GREW from v1's 98. At n=40 the confidence interval on a measured 90%
      coverage is roughly 77–97%, which is weak evidence; n=100 gives about
      82–95%.
      **The pool has since been MEASURED and neither number is reachable by
      digitising figures** (D-058, D-059, D-060): 0 usable curves out of 21
      compounds and 81 papers, and the endpoint route adds none. So this is
      no longer a choice between 40 and 100 - it is a choice about what the
      paper claims with **n = 3**, and the honest options are to report the
      183-compound coverage against Lombardo as the headline with the three
      curves as a sanity check (what `studies/three_curves/STUDY.md` already
      does), or to find curves outside open-access PMC, which is a different
      and larger piece of work. Decide which, and say so in the paper.
      **Both leads** — [the note](documents/notes/D-057-D-017-D-028-D-030-NOTE.md) item 2, and
      [D-017-NOTE.md](documents/notes/D-017-NOTE.md) for the arithmetic

      **Prepared for you, 28 Dec — [documents/notes/D-017-NOTE.md](documents/notes/D-017-NOTE.md).**
      P4 cannot settle this one, so the note does the arithmetic instead and
      leaves two boxes. Three things in it change the shape of the decision:

      1. **"A precision decision, not a feasibility one" no longer holds.**
         That was true when the pool was the constraint; the queue is now.
         `CURATION_RANKED_IV.csv` leaves 3 curated + **15** untried with
         an IV paper, so the **ceiling from the ranked queue is 18**, below
         40 before any retrieval is attempted — and measured yield is **0
         usable curves from 21 compounds and 81 papers** (D-058, D-059,
         D-060). Reaching 40 means working outside the queue, where the
         ranking already put the harder compounds.

         *This read 27 untried and a ceiling of 30 until 29 Dec, the
         pre-sweep figures. The 12 highest were worked between 25 and 29
         Dec for nothing, which is what the ranked file now records and
         what the note's addendum uses. The ceiling fell from 30 to 18
         while this item was open, so the number this box is agreeing to
         should be read against 18, not 30.*
      2. **Interval width was the wrong statistic.** Power is the right one.
         At n=40, a guarantee truly delivering 85% is missed 3 times in 4;
         even n=100 misses it more often than not. A profile set this size
         can show the guarantee has COLLAPSED but cannot show it is
         CALIBRATED — only the first claim is available at any reachable n.
      3. **85% coverage needs n=193** and should stop being an aspiration;
         80% needs 55, 75% needs 33, 70% needs 22.

      The board's own figures were checked and all hold — 183, 116, 76.3–97.2%
      at n=40, 82.4–95.1% at n=100. The 106 could not be reproduced on a clean
      clone (it needs `data/raw/drugbank_structure_links.csv`, which `make
      data` fetches); the weaker name-derived column gives 83. Nothing turns
      on which, since the pool is not the constraint.

      P4 recommends **20–25**, with the write-up claiming collapse-detection
      rather than calibration. The leads decide.
- [x] Curate `data/profiles/profiles.csv` — **read `documents/PROFILES.md` first**.
      **The file now exists at the contract path with the three curated
      curves, and `endpoints.csv` beside it with two reported endpoint rows
      (D-062, P4).** What was left open was not the file but how many
      curves go in it, and that is now answered: **D-017 is agreed at
      n = 3.** P2 ticked it in `83232d6` and the entry records the
      agreement as of 29 Dec, so the three curated curves are the
      evaluation set. Re-run 29 Dec on what is committed:
      `06_check_profiles.py` is OK with its two standing warnings
      (doxorubicin's Cmax against trap T-3, and midazolam's missing
      subject count) and `07_check_endpoints.py` is clean on both rows.
      `27_verify_endpoints.py` needs PMC, so what runs offline is its
      cell-finding in `tests/test_verify_endpoints.py` (D-062).

      **Ticked 29 Dec by P4 as done at n = 3, not as exhausted.** The 15
      untried compounds are still listed below and the ranked queue still
      carries them. What this box no longer claims is that anything in
      the project is waiting on them. Re-open it if the paper's claim
      changes or a source outside open-access PMC opens up — the measured
      yield is 0 usable curves from 21 compounds and 81 papers, so either
      of those would be new information rather than more of the same
      search.

      **Before hunting more compounds, read this: the open-access pool is
      measured, not guessed, and it is close to empty.** Across D-058,
      D-059 and D-060, **0 usable curves came out of 21 compounds and 81
      papers.** The three we hold were all found before either screen
      existed, which is evidence the pool was thin from the start rather
      than badly searched. 15 compounds remain untried with at least one IV
      paper and nothing measured suggests they are richer than the 12
      already worked.
      **The endpoint route does not rescue this.** Its whole argument was
      that a paper can report AUC in a table when its figure is unusable;
      measured on the same compounds, **not one paper that survived the
      screens lacked an AUC table** (D-060). The figure requirement was
      never the constraint. What blocks curation is upstream — wrong
      compound, wrong route, preclinical, liposomal, paediatric or
      multi-dose.
      So: **do not spend days here expecting n to grow.** If you work the
      remaining 15, time-box it and record the rejections; the realistic
      outcome is that n stays 3 and the paper says so.

      Only compounds in **`data/splits_scaffold_balanced/test.csv`**, the
      split of record (D-026); anything else breaks I-3. This line said
      `data/splits/` until 21 Dec, which is the SUPERSEDED split — 157 of
      its test compounds are training compounds now, so curating against it
      would have wasted the work and broken I-3 on almost all of it.
      Work from `data/interim/compound_names.csv`, approved drugs first —
      106 of the 183 qualify (D-033). Run `scripts/06_check_profiles.py`
      as you go: it checks I-3 and I-4 by name and catches unit slips
      against the frozen parameters (D-034). Columns: `inchikey, name,
      time_h, conc_ng_ml, dose_mg_kg, infusion_min, source`

      **Work the queue in `data/profiles/CURATION_RANKED_IV.csv`, not the
      old ranking** (D-058). It carries an IV paper count and a status per
      compound. A zero means the drug is never given intravenously and no
      search will help - 42 of 86 candidates are in that state, including
      amlodipine, carvedilol, estradiol, lamivudine and isoniazide. It said
      27 untried until 25 Dec; the 12 highest have since been swept for
      nothing, so **15 remain untried with at least one IV paper.**
      Standing at 29 Dec:
      **3 curated, 21 compounds and 81 papers rejected with reasons
      recorded** (D-058, D-059, D-060). Both files are at the contract path
      and `06_check_profiles.py`, `07_check_endpoints.py` and
      `27_verify_endpoints.py` all pass on them (D-062).

      **A paper's route is not the drug's route** (D-059). `route_flag()`
      counts IV language across a whole paper, which is right for a
      single-drug study and wrong for a combination one. PMC6348461 passed
      every automated check and reads "intravenous placebo and subcutaneous
      sumatriptan ... intravenous erenumab 140 mg and subcutaneous
      sumatriptan": the paper is saturated with IV language, all of it
      belonging to erenumab and the placebo, and the drug we wanted went in
      subcutaneously. Use `route_for_drug(text, drug)`, which counts route
      words only within 25 characters of the drug's own name. **It is
      advisory and not wired into `screen()`** — the margin on the paper it
      was tuned against is one hit, 5 against 6, so read the Methods rather
      than obeying it. This is D-053's bug one level up, and the project has
      now been bitten by paper-level-is-not-item-level twice.

      **Check the route first; it is the cheapest rejection.** Nine
      papers the screen called CLEAN were rejected on route alone and
      every one of them contained the word "intravenous". The screen now
      has a sixth disqualifier for it, deliberately reluctant - it is
      advisory and you can overrule it.

      **Do not plan on twenty curves from figures.** The yield from a
      CLEAN verdict measured 0 of 9. If this stays thin, the endpoint
      route (D-056) is the way through: a paper that reports AUC and Cmax
      in its own table needs no readable figure at all. **That route is
      open** - D-056 carries Divya's sign-off as of 26 Dec (`60cd63a`), so
      what it needs now is the work, not a decision. `endpoints.csv` holds
      two rows, and it is **read**: `26_three_curves.py` takes the AUC of
      doxorubicin and diclofenac from it, so two of the three fold errors
      in `studies/three_curves/STUDY.md` already rest on stated endpoints
      rather than digitised ones. This line said "nothing reads it yet"
      until 29 Dec. What no evaluation does is *import* `endpoints.py` -
      the study reads the CSV directly - so the module's validators and
      its dispersion column are the part still unused.
- [x] Format, worked example and validator — `documents/PROFILES.md`,
      `data/profiles/TEMPLATE.csv`, `scripts/06_check_profiles.py` (D-018)
- [x] Curate and sign off ONE pilot curve before doing the rest, to shake
      out the format and the traps on a single compound. **Done — three
      stand**, and they are now at the contract paths rather than in
      `PILOT_*.csv`: `data/profiles/profiles.csv` (midazolam, doxorubicin,
      diclofenac, 35 points) and `data/profiles/endpoints.csv` (diclofenac
      and doxorubicin, re-read from their source tables by
      `scripts/27_verify_endpoints.py`). Checkers 06 and 07 pass with no
      errors; the two warnings that remain are doxorubicin's T-3 first
      point, which the checker says to keep, and midazolam's missing
      subject count, which is real. Doxorubicin's 15-minute infusion turned
      out to be STATED in the paper, not assumed — D-049's note on that is
      wrong and D-062 corrects it. D-062's one open item, the doxorubicin
      dose basis, is **closed** by D-063: it now uses Part A's own Table 1
      means, 1.746 mg/kg, and every file says to read that as 1.75 because
      the paper's BSA rounding alone puts ±2.6% on it — as large as the
      correction. The study is regenerated and doxorubicin's `fold_model`
      moved from 1.01 to 0.98.
      **Not phenacetin.** `example_phenacetin.csv` is a FORMAT example only:
      it was curated against v1, where phenacetin is a test compound, and
      under the adopted split it is a TRAINING compound, so putting it in
      `profiles.csv` is leakage. The checker refuses it and a test pins
      that refusal (D-026, D-034). This line said to start from it until
      21 Dec.
      Pick the pilot from `data/interim/pkdb_timecourse_shortlist.csv` —
      all 11 are in the adopted test split and carry a PMID. Midazolam has
      the only openly-licensed study. Check the route first: those counts
      cover any route and most clinical PK is oral (D-033, trap T-A)
- [x] Point the endpoint checkers at the contract path — merged in #1 and
      #2 (`cea5dff`, `bcd9da0`). `07_check_endpoints.py`,
      `26_three_curves.py`, `27_verify_endpoints.py` and
      `test_verify_endpoints.py` all read `PILOT_endpoints.csv` while
      `endpoints.py` loads `data/profiles/endpoints.csv`, so the provenance
      check and the loader were using different files — an error typed into
      the contract path would have passed every check we have. Both files
      hold the same two rows and differ only in float formatting, so no
      reported number moves; 27 re-reads all four endpoints from their
      source tables and matches. Same branch records D-056's and D-048's
      sign-offs in CLAUDE.md §6, ARCHITECTURE.md and RESULTS.md, which all
      still called `endpoints.csv` proposed.

- [x] Point the three-curve study and the profiles figure at the contract
      path, and retire the PILOT copies. Both halves are done and each was
      verified by showing the output did not move, rather than by assuming
      it could not.

      **The study** — merged in #7. `26_three_curves.py` read its curves
      from `PILOT_midazolam/doxorubicin/diclofenac.csv` rather than
      `profiles.csv`, leaving open for curves the same split the item above
      closed for endpoints. The earlier *blocked* note was wrong about the
      cause: the baseline fits from the committed splits alone (852 rows
      carrying `smiles` and both targets), so no raw download was needed.
      `make baseline` reproduced the documented accuracy exactly — cl R²
      0.336, VDss 0.503 (D-032) — and `comparison.csv` came out
      byte-identical before and after the swap.

      **The figure** — `12_make_profiles_figure.py` was the last reader of
      the PILOT curve files, and its docstring still said *"`profiles.csv`
      does not exist yet"*, which has been false since `8f09c3c`.
      **A second copy of that claim survived in `ARCHITECTURE.md` section 7
      until 30 Dec**, where it also said "we want roughly twenty" - found by
      the bot review on PR #16, not by this item, which corrected the
      docstring and did not look for other copies.
      `tests/test_documents.py` now fails on an undated present-tense
      version of the claim in any markdown document or module docstring, so
      there is no third copy. It reads paragraphs with their whitespace
      collapsed, because the sentence is hard-wrapped and "does not\nexist
      yet" slipped straight through the first version of that guard. It now
      reads `profiles.csv`, keyed by InChIKey. Migrated in two steps so the
      claim is checkable: the data swap alone left `fig2_profiles.png`
      **byte-identical** to the committed one, and only the second step,
      correcting the caption that called these PILOT files not yet in
      `profiles.csv`, changed any pixel.

      `tests/test_profiles_figure.py` globbed `PILOT_*.csv` to catch a
      curve added to `data/` but not plotted. That guard pointed at the
      wrong files: a curve could enter `profiles.csv` and the figure would
      keep showing the old three without failing. It now compares the
      plotted InChIKeys against `profiles.csv`, and was confirmed to fail
      when a fourth curve is added there — checked, then reverted.

      Still on disk. **"Read by nothing" was true of the figure and the
      study and wrong about the repository**, corrected 29 Dec:
      `25_build_frontend.py` reads all three curve copies for the page's
      measured curves, and read `PILOT_endpoints.csv` too until the
      builder was moved to the contract path. Deleting them is a separate
      call, since the three curve files are the digitisation of record
      behind D-047, D-049 and D-054 — left for whoever owns that
      decision, and the frontend would have to move to `profiles.csv`
      first
- [x] Correct the stale test counts in README, WORKFLOW, CLAUDE and
      ARCHITECTURE — merged in #3 (`cd5704c`). The
      suite is 275 tests across 33 files, 265 passing and 10 skipping on a
      clean clone; the docs claimed 129, 217 and 274, and WORKFLOW told a
      new member to expect "129 passed", so a correct fresh clone looked
      broken. Historical counts in DECISIONS.md and the dated notes left
      untouched
- [x] Metrics — `fold_error`, `gmfe`, `within_fold`, `coverage`. **All four
      exist as of 30 Dec, and all four are tested as of 30 Dec.** This box
      was ticked while `coverage` was missing and while the other three had
      no test anywhere in `tests/` - `tests/test_evaluate.py` did not exist,
      so the contract module for Track B was the one module with no tests of
      its own. 22 tests now

## Integration · everyone, driven by the integration owner

- [x] **Every `make` target except `make test` fails on a clean clone.**
      FIXED 29 Dec with `export PYTHONPATH := src` in the Makefile, and
      `make baseline` now fits v1 (`data/splits`) then v2 instead of v2
      twice. **Not run through `make`**: it is not installed on the machine
      this was fixed on, so the recipes are checked by reading, and the
      scripts were confirmed to run with `PYTHONPATH=src`. Whoever has
      `make` should run `make baseline` once. Original report: The
      Makefile runs the scripts as `python scripts/NN_x.py` with no
      `PYTHONPATH`, and the package is never installed - there is no
      `pip install -e .` and no `pyproject.toml`. So `make data`,
      `make baseline`, `make results`, `make study`, `make frontend` and
      `make pipeline` all stop at
      `ModuleNotFoundError: No module named 'mol2pat'`. Only `make test`
      works, and only because `pytest.ini` sets `pythonpath = src`.

      This is the documented workflow not working as written: README's quick
      start says `make data`, and the handover checklist's "P2 has run the
      full pipeline alone, twice, from a clean clone" cannot be ticked while
      it stands. The fix is one line - `PYTHONPATH=src` on the recipes, or a
      `pyproject.toml` and an editable install, which would also fix running
      a script by hand. Found 28 Dec by P4, who worked around it with
      `PYTHONPATH=src` on every invocation.

      **Also: `make baseline` fits the same model twice.** Both of its lines
      resolve to `data/splits_scaffold_balanced` - the bare call defaults to
      `SPLITS_OF_RECORD`, which IS that directory - so it writes
      `baseline_rf_splits_scaffold_balanced.joblib`, then writes it again.
      Harmless, and it doubles the runtime for nothing. If the intent was to
      fit v1 and v2 side by side, the first line needs `data/splits`
      spelled out
- [x] `make pipeline` runs end to end on mock predictions
- [x] Same, on real predictions from Track C, with residuals measured on
      `calib.csv` rather than fabricated (D-027)
- [x] **The headline result:** empirical coverage against the measured
      profiles, reported separately from the population band (I-7).
      **Measured, and it was measured before this box was looked at** -
      `studies/three_curves/STUDY.md`, by `scripts/26_three_curves.py`,
      which has been reporting interval membership for the three curves at
      four nominal levels since 28 Dec: **3/3 inside at 95, 90, 80 and
      70%**, against 183 calibration residuals, all three compounds in the
      test split. The box stayed open while the number existed, which is
      the same fault as `coverage()` in reverse.

      **What changed on 30 Dec, and it is small.** The study counted
      membership with its own inline comparison - a third copy of the
      arithmetic after `conformal.empirical_coverage` and `coverage()`. It
      now goes through `evaluate.coverage`, the section 6 name (D-065,
      D-067). `comparison.csv` came back byte-identical, so no number
      moved. And the I-7 half of this box was being met by omission: the
      page carried no population band but never said so, so a reader could
      not tell these intervals were not one. It says so now, naming the
      30% CV assumption and T-5.

      **This is NOT a coverage rate and the study refuses to call it one.**
      Three compounds inside a 90% interval have an exact binomial 95%
      interval of about 29-100%: consistent with a calibrated band and with
      a broken one. It confirms nothing about the 91.8% measured on 183
      compounds and must never be quoted as if it did. What n = 3 catches
      is a gross failure - a unit slip, a systematic 10x, a curve the
      simulator cannot produce. It found none. Ticked for that, not for a
      rate
- [x] Week-7 ablation: calibrating the endpoint vs propagating parameter
      intervals (D-001) — `studies/endpoint_vs_propagation/`. Both routes
      clear 90%, so the argument for I-1 is about WIDTH, not validity: at
      1 h, 44-fold against 30,122-fold. The prediction written beforehand
      (propagation under-covers) was wrong and the study says so. D-028
- [x] **Decide which endpoints we report at all.** Past ~8 h both routes go
      vacuous, so late `C(t)` is not reportable at this accuracy (D-028).
      AUC and early `C(t)` are. Affects the paper and what the Stage 3 agent
      may rank on. **Both leads** — [the note](documents/notes/D-057-D-017-D-028-D-030-NOTE.md) item 3. Left
      unanswered this defaults to reporting late `C(t)` at an accuracy D-028
      already measured as vacuous, which is the one default here that could
      cost a reviewer's confidence
- [x] Report constant-width vs normalised conformal side by side (trap T-6)
      — `studies/adaptive_intervals/`. Same marginal guarantee, so the
      result is about WIDTH: the ensemble spread ranks difficulty correctly
      in advance, and the confident quartile gets 4.3-fold either side
      against the fixed 8.7-fold. Conditional coverage moves the right way
      but n=46 per quartile cannot settle it. D-029
- [x] Report how coverage degrades out-of-distribution (trap T-8) —
      `studies/ood_degradation/`. It does NOT degrade: nearest-neighbour
      Tanimoto to train or calib carries no information about this model's
      error (Spearman -0.00 and -0.08) while its own ensemble spread does
      (+0.31). A fingerprint applicability domain would flag the wrong
      compounds. Read as evidence D-026 worked. D-030
- [x] Consider an applicability domain built on ensemble spread rather than
      structural similarity, now that only the first has signal (D-030).
      **Both leads** — it changes what the Stage 3 agent declines on.
      [The note](documents/notes/D-057-D-017-D-028-D-030-NOTE.md) item 4. Unanswered this defaults to no domain at
      all, which beats a Tanimoto one — D-030 measured that flagging the
      wrong compounds — so the only cost is leaving the spread's +0.31 unused

---

## Reviews and write-ups

- [x] **Review one explainer** — `review/index.html`, an interactive page:
      live PK simulator over six real test drugs, the calibration plot with
      a first-split/balanced-split toggle, and the split-degeneracy bars.
      Published as a Claude artifact, private to P1 until shared.
      Its numbers are COPIED from `results/` and `studies/`, so re-check it
      after `make results` — the file header lists exactly which values

- [~] **The standalone frontend** — `frontend/`, built by
      `scripts/25_build_frontend.py` into `frontend/data/bundle.{json,js}`.
      In progress by P1: `index.html`, `js/app.js`, `js/charts.js`,
      `js/mol3d.js`, `js/body3d.js`, `js/sim.js`, `css/app.css`, `vendor/`.
      Unlike `review/index.html` its numbers are **generated, not copied** —
      the bundle carries the split, the commit and the coverage table, and
      the build re-checks each against `results/` and `studies/` before
      writing. Rebuild it after any change to `data/profiles/` or a study:
      it embeds `dose_mg_kg` and the simulated curves, which is how it came
      to serve the old doxorubicin dose until D-063.
      **`bundle.js` is not a duplicate.** It wraps the same JSON so the page
      works from `file://`, where `fetch()` is blocked. Both are committed
      and a rebuild writes both.

- [~] **`Dockerfile` and `.dockerignore`** — a pinned Linux dev environment
      for machines where the native install is the problem, macOS in
      particular. Holds the DEPENDENCIES only and mounts the repository at
      run time, so edits stay on the contributor's own disk. In progress by
      P1, uncommitted. **This is the answer to the second-machine case**
      `requirements.txt` warns about and the one P3 and P4 are most likely
      to hit; it is worth finishing and committing before asking either of
      them to run anything heavier than `make test`.

---

- [x] **Abstract review deck** — `reports/Abstract_Review_Mol2Pat.pptx`,
      **15 slides**, rebuilt 2 Jan by P1. Follows the department’s Sample
      Abstract Review Format exactly: no section is in it that the format
      does not list. An earlier 22-slide version added key terms, modules and
      four results slides; those are gone.
      **Existing system is the base paper’s own Figure 1**, reproduced whole
      and unaltered — see `assets/jia2025_fig1_workflow.LICENSE.txt`. It is
      CC-BY-NC-ND, so it must never be redrawn, recoloured, cropped inside, or
      annotated on top of; our commentary sits in a column beside it.
      **System overview is ours**, `assets/arch_proposed.png`, drawn by
      `scripts/32_make_architecture.py`.
      Rebuild: `node scripts/31_build_review_deck.js` (needs `npm i pptxgenjs`);
      check with `python scripts/_deck_qa.py <file>.pptx`, which tests slide
      bounds, text fit and image aspect ratio.
      **Two blanks to fill before presenting:** every member’s roll number and
      the college name. Neither is recorded anywhere in this repository, so
      slide 1 carries `________` and `[ COLLEGE NAME TO BE FILLED ]` rather
      than guesses. Slide 15 shows the Li 2024 reference as incomplete.

- [~] **The paper** — now LaTeX: `paper/main.tex` + `paper/refs.bib`,
      compiling clean to a 15-page `paper/main.pdf` (committed, because only
      P1 has TeX installed). No TeX? Upload the two files to Overleaf; the
      preamble uses nothing unusual. `paper/README.md` has the build steps.
      Figures are pulled from `results/` by `\graphicspath`, so the paper
      always shows the committed figures.
      Editorial `[TODO]` and `[Li-ref]` markers print in red on purpose;
      `\showtodosfalse` hides them all for a clean read.
      Markdown source kept at `reports/PAPER_DRAFT.md`:
      **one document, 7 sections, ~7,800 words, every section written.** The
      five sections needing P1 are drafted prose (§§1-2, 3.4, 4.4, 5, 6); the
      rest were assembled from the committed artefacts and are descriptive.
      Every one of its 31 percentage figures was traced to `results/` or to a
      named study before commit.
      **What is left is editing, not writing** — plus the abstract, which was
      written last and should be rewritten first, and the 16 D-number
      parentheticals, which must become ordinary citations.
      **Blocked on one thing:** `Li 2024` has no reference (below).
      Section drafts are kept as the record of how it was written:
      `reports/sections_1_2_draft.md`, `section_3_4_draft.md`,
      `section_5_draft.md`, `section_6_draft.md`, and the outline in
      `PAPER_SKELETON.md`.
      Sections, which result and figure goes in each, and the claim each one
      supports, every number cited to the decision or study that produced
      it. **No new experiments are needed for a first full draft and no new
      figure either** — `table1_accuracy.csv`, `fig1_calibration` and
      `fig2_profiles` already cover it.
      **This was the largest missing deliverable**: `reports/` held nothing
      but `.gitkeep` and the board had no item for it at all, with
      submission on 1 Mar.
      Sections marked **[P1]** need someone who knows why the numbers are
      what they are — the novelty claim in its defensible form, the
      three-way propagation distinction, why 0.336 is context rather than
      apology, and the limitations. Those are drafted before 3 Feb; the rest
      is assembly and can follow.

- [ ] **`Li 2024` has no reference, and it carries a number we publish.**
      Found 31 Dec drafting §2. Cited ten times - CLAUDE.md §4's target table
      and the glossary included - with a clearance R² of **0.546** and no DOI,
      journal, volume or author list anywhere in the repository. Jia is fully
      referenced and verified at source (D-075); this is not, and a paper
      cannot cite it as it stands. **Either supply the reference and check
      0.546 at source, or drop the citation and the figure with it** - the
      0.48-0.55 range in §4 depends on it. Marked [Li-ref] throughout
      `reports/sections_1_2_draft.md`.

## Needs a decision from both leads — Yasaswini and Divya

- [x] Who owns `conformal.py`, `simulate.py` and `evaluate.py` — settled as
      P2, P3, P4; README corrected (D-016)
- [x] `predict.py` had two owners: §5's person table gave the Stage 1
      predictor to P1 while its file table gave `predict.py` to P2. Settled
      as P1, which is also where the Chemprop work now sits (D-023)
- [x] **Doxorubicin's dose is derived from the wrong cohort's means**
      (D-062, found by P4 and deliberately left for the leads, because it
      moves a reported number). The curve and the endpoint row are both
      Part A, N = 23, but `dose_mg_kg = 1.796` comes from Table 1's
      **Overall** column, which pools Parts A and B. Part A's own means give
      **1.746 mg/kg, 2.9% lower**. `AUC = Dose/CL`, so this biases the
      comparison by 2.9% in one direction, and the consistent choice is the
      cohort the data came from. It moves doxorubicin's `fold_model` in
      `studies/three_curves/` off its current 1.01, which is why P4 did not
      change it. **Small, one-directional, and cheap to fix now** - decide
      before the study is quoted anywhere.
      **Closed 29 Dec by P1 (D-063).** Verified against Table 1 directly
      rather than from the note: Part A 81.6 kg and 1.9 m2, Overall 83.5 kg
      and 2.0 m2. Changed in all three data files; study regenerated and
      `fold_model` moved 1.01 → 0.98. **The correction is real but the
      precision is not** — BSA is printed to two significant figures, so the
      dose admits 1.700–1.792, ±2.6%, the same size as the fix. Quote it as
      1.75 mg/kg and the agreement as "a few percent", never two decimals.

- [x] **D-069 — adopted 31 Dec by P1 (D-074), not sent to P2.** The hold was
      self-imposed: §6's both-leads rule covers interface contracts only, and
      D-042 - `By P1` alone - already put 43% into the handbook on 21 Dec.
      D-010 was the last place reading 60%, and it corrects a *figure*, not
      the decision. D-010 now carries the pointer D-042 omitted.
- [x] Section 6 of CLAUDE.md still labels contracts with track letters that
      do not match the owner table. Cosmetic, but confusing (D-016) — fixed
      to match owner table (Track C=P1, Track E=P2, Track D=P3, Track B=P4).
- [x] **D-020: rebuild the splits, or keep and document?** Closed 19 Dec:
      the balanced split is adopted, v1 kept frozen (D-026). Decided by P1;
      P2 signed off on 22 Dec (`aa234c2`)
- [x] ~~D-020~~ **duplicate of the line above, closed 29 Dec.** It was a
      leftover stub of the same question and carried no work of its own, so
      it sat open against nothing. Kept rather than deleted so the board's
      history still shows it was asked twice
- [x] **D-048 — must `conformal.py` expose per-compound interval widths?**
      Today it exposes one scalar for all compounds, and the agent
      consequently declines 183 of 183. Changes the Track C to Track E
      interface, so both leads
- [x] **D-057 — sign off the §6 surface the selective agent needs.**
      **Additive only, no existing signature changed**:
      `conformal.normalised_halfwidth()`, `agent.calibrate_max_width()`,
      `agent.selective_summary()`, `scripts/24_agent_discrimination.py`.
      The follow-on to the D-048 P2 already signed, and what stops the agent
      declining 183 of 183. Measured: a 50% accept budget set on calib gives
      117 of 183 accepted on clearance, mean log10 error **0.350 against
      0.473 for the declined**. Caveats on the record — the realised test
      fraction differs from the budget (25% budget accepts 34%), and the
      accepted group's coverage is measured, not promised, because the
      guarantee is marginal (T-7) and subgroup selection is what it does not
      cover. The code is already on main and already used by
      `studies/agent_discrimination/`, so nothing broke while this was open.
      **SIGNED 29 Dec by P2 (`83232d6`).** **P2's signature — [the note](documents/notes/D-057-D-017-D-028-D-030-NOTE.md) item 1**

- [x] **D-056 — may `endpoints.csv` join §6, and should the evaluation
      prefer a reported endpoint over a digitised one?** Drafted as working
      code with 19 tests and read by nothing. Both leads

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

**Why.** ~~Two marginally valid parameter intervals do not compose into a
valid interval for a nonlinear function of both.~~ **That sentence was too
strong - see the correction below.** Sampling inside a CL interval and a
V interval and calling the resulting spread of curves a confidence band gives
no coverage guarantee at all. Calibrating the reported endpoint directly is
distribution-free valid by construction.

**Rejected.** Propagating parameter intervals through the simulator. It is
simpler to explain and it is ~~wrong~~ **unusable - again, see below**. We
keep it as the comparison arm of the week-7 ablation, which is the figure
that demonstrates our contribution.

**Consequence.** `conformal.py` never takes CL or V as input. If you find
yourself wanting it to, re-read this entry.

---

### Correction, 21 Dec 2026 (D-028, D-039)

This entry is FROZEN, so the original text stays above with the two
overstated phrases struck rather than edited away. What the ablation
actually measured:

**The envelope of the parameter box is valid.** It over-covers - 92.9% to
98.4% against a 90% promise (`studies/endpoint_vs_propagation/`). It is not
invalid and this entry should not have said it was wrong.

**It is unusable**, which is the claim that survives: 25,619-fold wide at
1 h against the endpoint's 37-fold, with the lower bound below a plausible
assay floor for 55% of compounds. An interval that cannot be wrong cannot
inform a decision either.

**What this entry got right, and what matters most:** sampling *inside* the
box has no guarantee at all. That is the tempting shortcut and the real
target of I-1 - a cloud of sampled curves looks like a confidence band and
is not one. The envelope and the sampling are different things and only the
second is unsound.

The decision itself is unchanged: calibrate on the reported endpoint.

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

**(Corrected 31 Dec 2026, D-069, adopted by P1 under D-074: the AUC figure
is wrong. Jia's endpoint accuracy is 43% of AUC and 39% of Cmax within
2-fold, verified against the publisher PDF in D-042; 64% and 62% are the CL
and VDss parameter accuracies and had been merged into this row. The
clearance and VDss targets stand. The decision - target the published
ceiling, not better - is unchanged; only its figure for that ceiling was
wrong.)**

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

## D-016 · Module ownership follows CLAUDE.md section 5
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1

`conformal.py` is P2, `simulate.py` is P3, `evaluate.py` is P4, and
`data/profiles/` is P4. `README.md` said P4, P4, P3 and P3; it has been
corrected to match.

**Why CLAUDE.md wins.** Its section 5 table gives each person a role, and
the module assignments follow from them: P2 is "uncertainty and metrics", so
the conformal machinery; P3 is "Stage 2 simulator and virtual patients"; P4
is "Stage 3 agent, Stage 4 harness, profile curation, docs", and the
evaluation harness is Stage 4. README's version matched none of those roles.

**Still loose.** CLAUDE.md section 6 groups `conformal_quantile` and
`simulate` together as "Track D (P3/P4)", which does not line up with
conformal being P2. Track letters in section 6 label *contracts between
tracks*, not people, and should probably be dropped in favour of names.
Left alone here: it changes no code and the owner table is now unambiguous.

---

## D-017 · Evaluation profiles: the risk, sized
**Date** 2026-12-18 · **Status** accepted (both leads), 29 Dec 2026
· **Decided by** both leads · **Recorded** 29 Dec 2026 by P4

How many of the 185 test compounds can realistically get a measured human
IV concentration-time curve? Measured, not guessed:

| | compounds |
|---|---|
| in `test.csv` | 185 |
| with a drug name we can search on | 145 |
| DrugBank-approved drugs | **98** |
| with a ready-made digitised human IV curve in EPA CvTdb | 2 |

**98 is the working pool**, comfortably above the 40 the project needs. The
40 unnamed ones are effectively unsearchable without more work, and the 47
named-but-not-in-DrugBank are mostly old or never-marketed compounds whose
literature is hard to reach.

**An existence argument that lowers the risk.** Lombardo 2018 built its
database "exclusively from studies utilizing intravenous administration".
Every compound in our splits therefore has at least one human IV study
behind it by construction. The question is never "does a study exist" but
"does its paper publish a digitisable curve, and can we get the paper".
That makes this a retrieval and digitisation cost, not a dead end.

**No database solves this for us.** Both candidates were checked:
- EPA CvTdb v2.0.0 (public domain) holds 1259 chemicals, but it is a
  toxicology set: 230 human subject records against 17,800 rodent. Exactly
  11 rows have human IV concentration-time data, 9 distinct compounds, and
  only 2 of those (phenacetin, acetaminophen) are in our test split. The
  other 7 are in train or calib, where I-3 forbids using them.
- PK-DB is human clinical PK, but its v1 API returns zero rows mid-migration
  and the v2 host was unreachable. Its terms are also a problem: reuse of
  more than 10 studies counts as "substantial" and requires the maintainer
  as a coauthor, arranged in advance, with human data possibly subject to a
  data access committee.

So profiles get digitised from primary literature, one drug at a time, as
Jia 2025 and Li 2024 did.

**Decide now, in December, not February.**
1. Target count and the per-drug time budget. At 30 minutes a drug, 40
   drugs is about 20 hours of P4's time.
2. Whether 40 is the right target at all. Coverage is a proportion: at
   n = 40 the 95% confidence interval on a measured 90% coverage is roughly
   77% to 97%. That is wide enough to make "our interval is calibrated"
   hard to defend. n = 100 narrows it to about 82% to 95%.
3. Whether to accept CvTdb's 2 free curves as a format pilot before the
   manual work starts.

**Support built.** `scripts/05_compound_names.py` writes
`data/interim/compound_names.csv` (inchikey, split, name, name_source,
drug_groups), so Track B can search by name. Names come from TDC's
`VDss_Lombardo` where possible, otherwise DrugBank structure links
(CC BY-NC 4.0, academic use only, redistributed via PKSmart).

**Consequence.** Names stay out of `data/splits/`, which are frozen and
contain no name column. The lookup lives beside them. Never join it into a
training table: a drug name leaks identity to a model that is supposed to
see structure only.

**Agreed 29 Dec 2026 — recorded 29 Dec by P4.** Until this paragraph, the
header above read `Status OPEN · Decided by needs P1 and P4` while the board
box it belongs to had already been ticked. P2 ticked it in `83232d6`, "P2
sign-off on D-057 and agree D-017, D-028, D-030"; P1's position is written
out in [the note](notes/D-057-D-017-D-028-D-030-NOTE.md) item 2. The option
agreed there, in P1's words, is that "the 183-compound coverage against
Lombardo is the headline, with the three curves as a sanity check" — which
is what `studies/three_curves/STUDY.md` already does. The alternative,
curves from outside open-access PMC, are a larger piece of work the note
declines to promise before March.

**What this settles is the count, and the measurement had already settled
it:** **n = 3**, after 0 usable curves from 21 compounds and 81 papers
(D-058, D-059, D-060). **What it does not settle is the wording**, and the
note says so itself — a reader given "coverage validated against human
profiles" would reasonably expect the three curves rather than the 183
compounds. That sentence is still the leads' to write; recording the
decision here does not write it.

**One discrepancy left standing rather than resolved.** This entry said
"needs P1 and P4"; the board item says "**Both leads**", which is P1 and
P2. The agreement recorded here is the leads', and P4 was not a party to it
— so the header now says both leads, and this sentence says that the entry
originally said otherwise. Which of the two was right is the leads' call,
not a thing to settle by editing one of them to match the other.

---

## D-018 · Profile format, and a correction to D-017
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1, for P4 to apply

The curation format is specified in `PROFILES.md`, with
`data/profiles/TEMPLATE.csv`, a worked example in
`data/profiles/example_phenacetin.csv`, and a validator at
`scripts/06_check_profiles.py`.

**Correction to D-017.** That entry said 2 test compounds have a ready-made
digitised human IV curve in CvTdb. The real number is **1**. CvTdb's
acetaminophen series is acetaminophen measured as a *metabolite* after IV
phenacetin, from the same 1975 study - it is not an IV acetaminophen curve.
Its concentration rises to a peak at 1 hour, which an IV curve never does.
The first count matched on CvTdb's *analysed* chemical and ignored the
*dosed* one. Of the 9 compounds with human IV series, 6 are the parent drug
by strict name matching and 3 more differ only by salt form; acetaminophen
is the only true metabolite case, and it was one of our two.

**Conventions decided.**

1. `dose_mg_kg` holds the **actual** administered dose. Profiles are not
   pre-normalised to 1 mg/kg. D-008 normalises for comparison, which the
   evaluation does by dividing; raw measurements stay raw, so a later change
   to how normalisation works cannot corrupt the file.
2. Individual subjects are averaged per nominal time, because Lombardo
   reports population means (trap T-5). The subject count goes in `source`.
3. Points below the limit of quantification are dropped, never recorded as
   zero, and the drop is noted.
4. `source` must carry a PMID, DOI or URL. The validator warns otherwise.

**Why a validator rather than a checklist.** The metabolite trap above was
caught by a shape check - an IV curve falls from its first point - after it
had already fooled a careful reading. The check is now in code and in
`tests/test_profiles.py`, so it runs on every profile anybody adds.

**Open, for P4 and P1.** The target compound count (D-017), and whether to
accept the phenacetin curve as the format pilot before manual curation
starts.

---

## D-019 · rdkit bumped to 2024.9.6 for Python 3.13
**Date** 2026-12-18 · **Status** ACCEPTED · **Decided by** P1

`requirements.txt` pins `rdkit==2024.9.6`, was `2024.3.5`.

**Why, precisely.** Not because 2024.3.5 was missing from PyPI - it is
there, 25 files. It ships wheels for cp38 to cp312 only. 2024.9.6 ships
cp39 to cp313. Anyone installing under **Python 3.13** gets "no matching
distribution found", which reads like the version does not exist. The pin
was fine; the Python version was the problem.

**Checked before bumping, because this pin decides the splits.** rdkit does
the standardisation, the InChIKeys and the Murcko scaffolds the frozen
splits were built from (I-2, D-013). A version that standardised even
slightly differently would mean the splits could no longer be reproduced,
and that new compounds would key differently from the frozen ones. Re-ran
the whole pipeline under 2024.9.6 against the committed splits:

| check | result |
|---|---|
| stored SMILES giving a different InChIKey | 0 of 1218 |
| stored SMILES not stable under re-standardisation | 0 |
| scaffold groups spanning more than one split | 0 |
| compounds kept by a full rebuild | 1218, identical set |

Nothing moved, so the splits stay valid and stay frozen.

**Consequence.** Anyone already working can keep Python 3.12; 3.13 now works
too. If rdkit is ever bumped again, repeat that four-row check before
committing. A bump that changes one InChIKey silently decouples new data
from the frozen splits.

---

## D-020 · URGENT, OPEN · the frozen splits are chemically degenerate
**Date** 2026-12-18 · **Status** OPEN · **Decided by** needs P1 and P2 together

Fitting the Stage 1 baseline exposed a flaw in the split built under D-013.
It is in the split construction, not the model.

| | train | calib | test |
|---|---|---|---|
| compounds | 852 | 181 | 185 |
| distinct Murcko scaffolds | 641 | — | **45** |
| largest single scaffold group | 9 | — | **89** (benzene, `c1ccccc1`) |
| acyclic compounds (empty scaffold) | **0** | **0** | **40** |

Half the test set is one scaffold, and every acyclic compound in the whole
dataset is in test, with none in train or calib.

**Why it happened.** `_assign_scaffold_groups` shuffles whole scaffold
groups and gives each to whichever split is furthest below its target
share. Groups are atomic, so the two largest — benzene with 89 members and
the acyclic group with 40 — were enough to fill the 15% test share almost
by themselves. The 70% train share absorbed the long tail of small groups.
Nothing in the code noticed, and the existing tests cannot: they check that
scaffolds never *cross* splits, which is exactly what went right.

**What it costs.**
1. Train contains no acyclic molecule at all, so 40 test compounds (22%)
   are pure extrapolation. Baseline clearance R2 on that subset is -0.118 —
   worse than predicting the training mean.
2. The test set measures performance on benzene-like and acyclic chemistry,
   not on the dataset's chemistry. Clearance R2 is 0.073 overall (bootstrap
   95% CI -0.035 to 0.183) against 0.224 under a scaffold-grouped 5-fold
   CV *within* train. The split, not the model, accounts for most of that.
3. The worst consequence is for the project's actual claim. Conformal
   needs calibration and test drawn from the same pool (trap T-7, T-8).
   Calib has 0 acyclic compounds and test has 40, so exchangeability is
   broken by construction. Coverage measured against this test set would
   be an artefact of how the split was built, not the honest
   out-of-distribution finding T-8 describes.

**Why this is not a request to regenerate splits on a whim.** I-2 and D-003
forbid regenerating, and rightly. But D-013 recorded that nothing had yet
been reported against these splits, and that is still true: the only number
produced from them is the baseline in this entry, which this entry
invalidates. The cost of changing now is one afternoon. The cost of
changing in February is every result in the report.

**Options, for the two leads. Not actioned.**
1. Rebuild with a size-aware scaffold split: assign any group larger than
   half a split's capacity to train first, then distribute the rest — the
   standard "scaffold balanced" approach. Keeps T-8's honest difficulty
   without the degeneracy.
2. Keep the split and report its composition openly as a limitation.
   Honest, but it weakens the headline coverage result, which is the
   contribution.
3. Treat acyclic compounds as their own stratum rather than one scaffold
   group, so they divide across splits.

If a rebuild is agreed it is a NEW split under a new name and seed, with
this entry and D-013 both left standing, per I-2.

**Also worth fixing whatever is decided.** `murcko_scaffold` returns `""`
for every acyclic molecule, which silently merges unrelated structures into
one group. That is documented in the function, but documenting it did not
stop it causing this.

---

## D-021 · the v2 scaffold-balanced split, built as a separate experiment
**Date** 2026-12-19 · **Status** built, NOT adopted · **Decided by** P2, needs P1

Built in response to D-020. `data/splits/` is untouched and still frozen:
this is a new experiment under a new name, as I-2 requires, in
`data/splits_scaffold_balanced/`. Same data, same seed (20261218), same
70/15/15 fractions as v1, so every difference is the assignment algorithm
and nothing else.

**Two changes.**
1. A group larger than `MAX_GROUP_SHARE_OF_SPLIT` (0.25) of the smallest
   split goes to train before anything else is placed, so it cannot swallow
   a split. On this dataset any threshold from 0.10 to 0.35 gives the
   identical split, so the value is not knife-edge; 0.25 is the middle of
   that plateau.
2. Acyclic molecules are keyed by their InChIKey connectivity block rather
   than all sharing the empty Murcko scaffold, so they distribute instead
   of travelling as one 40-compound lump.

**Composition.**

| | v1 train | v1 calib | v1 test | v2 train | v2 calib | v2 test |
|---|---|---|---|---|---|---|
| compounds | 852 | 181 | **185** | 852 | 183 | **183** |
| scaffolds | 641 | 150 | **45** | 571 | 145 | **122** |
| largest group | 9 | 6 | **89** | 89 | 9 | **9** |
| acyclic | 0 | 0 | **40** | 34 | 3 | **3** |

The 89-compound benzene group now sits in train, which is where an
oversized group belongs: it makes train more heterogeneous rather than
making a small split meaningless.

**Effect on the baseline** (same model, same code, commit of this entry):

| | v1 test | v2 test |
|---|---|---|
| clearance R2 (log10) | 0.073 | **0.336** |
| clearance GMFE | 2.93 | **2.48** |
| clearance within 2-fold | 41.1% | **50.3%** |
| VDss R2 (log10) | 0.422 | **0.460** |

Most of the deficit was the split, not the model. 0.336 is still below the
0.48-0.55 of CLAUDE.md section 4, and expected to be: those are mostly
random-split numbers from a D-MPNN, and this is a fingerprint random forest
on a scaffold split. Track C's Chemprop ensemble is the next step and is
not mine to build. No architecture change is proposed here.

**Integrity, asserted in `tests/test_splits_balanced.py`.** No compound, no
group and no InChIKey connectivity block appears in two splits. No split
other than train is more than 20% one scaffold. Clearance medians are
checked for the 0.06 slip exactly as `test_splits.py` checks v1 (I-5).

**A bug this found in my own code.** The first version keyed acyclic
molecules with `match_key`, which under D-015 is the FULL InChIKey and so
deliberately tells stereoisomers apart. That gave two acyclic enantiomers
different group keys, letting them fall in different splits - a
near-duplicate leak, since enantiomers differ in a handful of fingerprint
bits. Now keyed by the connectivity block. The test that caught it is
`test_acyclic_stereoisomers_still_share_a_group`. No acyclic enantiomer
pair exists in this dataset, so the composition above is unchanged either
way, but the guard was wrong and is now right.

**Not adopted.** The contract in CLAUDE.md section 6 still points at
`data/splits/`, nothing is switched over, and no result has been moved onto
v2. Adoption is D-020's open question and needs P1. If v2 is adopted, v1
stays in the repository and D-013, D-020 and this entry all stand.

**This touches P1's module.** `data.py` and `standardize.py` are P1's under
section 5, and the split is P1's work. The additions are strictly
additive - `build_splits()` defaults to the old behaviour and still refuses
to overwrite `data/splits/` - but P1 should review before anything is
adopted.

---

## D-022 · the v1 split was costing the guarantee, not just the accuracy
**Date** 2026-12-19 · **Status** measured · **Decided by** P2, for P1 and the D-020 decision

Split-conformal coverage of the Stage 1 baseline, calibrated on calib,
scored on test, model fitted on train only. Under I-1 this is one of the
two places parameter propagation is exactly valid, so the CL rows ARE the
AUC(0->inf) coverage and the VDss rows ARE the Cmax(bolus) coverage.

**Clearance, i.e. AUC. Empirical coverage against nominal.**

| nominal | v1 frozen | v2 balanced |
|---|---|---|
| 95% | 94.6% | 96.7% |
| 90% | **84.9%** | **91.8%** |
| 80% | 73.5% | 82.0% |
| 70% | 67.6% | 67.8% |
| worst gap | **-6.5 pts** | **-2.2 pts** |

**VDss, i.e. Cmax.**

| nominal | v1 frozen | v2 balanced |
|---|---|---|
| 95% | 99.5% | 96.7% |
| 90% | 92.4% | 90.7% |
| 80% | 83.2% | 83.6% |
| 70% | 78.9% | 71.6% |
| worst gap | **+8.9 pts** | **+3.6 pts** |

**This is the finding.** On v1, clearance coverage at 90% is 84.9% - the
interval claims 90% and delivers 85%. That is the project's central claim
failing, not a weak accuracy number. On v2 it is 91.8%, valid with a little
to spare, and every level is within about 2 points. VDss on v1 was
over-covering by up to 9 points, which is not invalid but is badly
calibrated; v2 brings it inside 4.

T-8 says a scaffold split breaks exchangeability and coverage degrades, and
that this is a finding rather than a defect. That remains true. But v1's
shortfall was not T-8: calib held 0 acyclic compounds and test held 40
(D-020), so calibration and test were not even drawn from the same pool.
The honest out-of-distribution result is what v2 shows.

**Interval width, and it is wider than CLAUDE.md section 4 anticipates.**
At 90% on v2, clearance half-width is 0.941 in log10, so the interval runs
from point/8.7 to point*8.7 - an 8.7-fold factor either side, 76-fold end
to end. Section 4 anticipates "possibly 3-5 fold at 90%". We are at roughly
double that, because the point predictor is a fingerprint random forest and
the residuals it leaves are large. Narrowing it by weakening the guarantee
is explicitly forbidden there and is not proposed. The width should fall
when Track C's Chemprop ensemble replaces the baseline, since width is set
by residual size. Until then, 8.7-fold is the honest number and section 4's
3-5 fold should be read as an aspiration, not a current result.

**T-6, the normalised variant.** Scaling residuals by the forest's
ensemble spread holds marginal coverage (91.8% on v2 clearance, identical
to fixed-width) while the half-width varies from 0.376 to 1.778 instead of
sitting at 0.941 for every molecule. So it buys adaptivity at no cost to
the guarantee, which is the comparison conformal.py says to report.

**What this is NOT.** Not the project's headline number. That is coverage
of C(t) and AUC(0->t_last) against measured human curves, which depend on
CL AND V together and must be calibrated on curve residuals directly - the
"where it fails" list in conformal.py. Those need Track B's profiles, still
uncurated (D-017, D-018). This is the parameter tier: it shows the
calibration layer works, and what the split costs it.

Also T-5: Lombardo reports population means, so these residuals are error
about the typical patient, not spread across patients. These intervals are
not population bands.

**Bearing on D-020.** D-020 asked whether to rebuild. This answers the part
that matters: on v1 the headline mechanism does not hold at 90% on
clearance. Still P1's call.

---

## D-023 · Track C and `predict.py` are P1's, Chemprop included
**Date** 2026-12-19 · **Status** settled · **Decided by** P1

The Chemprop ensemble moves from P2 to P1, and with it the rest of Track C
and the `predict.py` file.

**This resolves a contradiction rather than creating one.** CLAUDE.md
section 5 has two tables. Its person table already gave P1 the "Stage 1
predictor", and section 1 defines Stage 1 as predicting log10 CL and VDss
"with a Chemprop ensemble". Its file table gave `predict.py` to P2. Both
could not be right, and nobody had noticed because no Chemprop work had
started. The baseline in that file was in fact built at P1's direction,
which is the person table's reading.

Settled the same way D-016 settled the others: one file, one owner, and the
owner table in section 5 is the source of truth.

| | before | after |
|---|---|---|
| `predict.py` | P2 (file table) / P1 (person table) | **P1** |
| Track C in TASKS.md | P2 | **P1** |
| `conformal.py` | P2 | P2, unchanged |

P2 keeps uncertainty and metrics, which is `conformal.py`, and still takes
integration and becomes driver from 15 Jan. Nothing about that date moves.

**Practical note for whoever picks up the ensemble.** One Chemprop v2
D-MPNN was timed on the real 852-compound training split: 3.97 s an epoch,
3.3 minutes for 50 epochs on CPU, so five models is about 17 minutes. That
run had no validation loader and no early stopping, so it is a floor;
budget 1.5 to 2 times it for a real run. Any validation split must come out
of train, never calib (I-4). Compute is not the constraint on this task.

---

## D-024 · URGENT · profile curation cannot start until D-020 is decided
**Date** 2026-12-19 · **Status** OPEN, blocking Track B · **Raised by** P1

D-013 told Track B to curate evaluation profiles only from `test.csv`,
because the splits are frozen and an evaluation compound must never have
been trained on (I-3). That instruction was written when there was one
split. There are now two, and they barely overlap.

| | compounds |
|---|---|
| v1 test | 185 |
| v2 test | 183 |
| in **both** test sets | **13** |
| v1 test that are v2 **train** | **157** |
| v1 test that are v2 **calib** | 15 |

So a profile set curated against v1 test is 93% invalid if D-020 adopts v2:
157 of those compounds become training data, and their curves become
leakage rather than evaluation. The 13-compound intersection is far below
the 40-curve floor established in D-017, so "curate only the safe ones" is
not an option either.

**Consequence.** Curating profiles before D-020 is decided risks throwing
away the most expensive manual work in the project. Each curve is read out
of a published figure by hand. D-020 was previously framed as "which
numbers do we report"; it is now also "can Track B start at all", which
moves it onto the critical path.

**Not actioned, because it is not mine to action.** D-020 is still P1's and
P2's together. This entry only records that the cost of leaving it open has
changed.

**Done meanwhile.** `scripts/06_check_profiles.py` took the split as given
and hardcoded `data/splits/`. It now takes the split as an argument and
prints, for any curated file, how many of its compounds survive the other
split. The check the board asks for — that no profile compound sits in
train or calib — was already implemented there; it has never run because
`data/profiles/profiles.csv` does not exist yet.

---

## D-025 · the Chemprop ensemble does not earn its place yet
**Date** 2026-12-19 · **Status** measured · **Decided by** P1

Five Chemprop v2 D-MPNNs, multi-task on log10 CL and log10 VDss, fitted on
the v2 training split with scaffold-grouped early stopping held out of
TRAIN (never calib, I-4). 13.9 minutes for five members on CPU; members
stopped between 16 and 40 epochs.

**Accuracy: it splits.**

| | forest | ensemble |
|---|---|---|
| clearance R2 | **0.336** | 0.301 |
| clearance GMFE | **2.48** | 2.55 |
| clearance within 2-fold | **50.3%** | 45.9% |
| VDss R2 | 0.460 | **0.517** |
| VDss GMFE | 2.29 | **2.17** |
| VDss within 2-fold | 51.9% | **56.8%** |

This is the expected shape at n = 852: a D-MPNN does not reliably beat a
tuned fingerprint forest at this training size, and CLAUDE.md section 4
says so in advance. Neither model is near the published 0.48-0.55, which
comes from larger, mostly random-split work.

**Uncertainty: the ensemble is WORSE, which was its whole justification.**

The stated reason to build it was a better-grounded spread for the
conformal layer to scale by (T-6). Measured on the test split:

| | spread vs error (Spearman) | normalised coverage at 90% |
|---|---|---|
| forest, CL | **+0.307** | **91.8%** |
| forest, VDss | **+0.291** | **92.3%** |
| ensemble, CL | +0.151 | 87.4% |
| ensemble, VDss | **−0.061** | 84.2% |

The forest's tree variance tracks its own error about twice as well, and on
VDss the ensemble spread tracks error not at all. Intervals normalised by
the ensemble spread under-cover. At n = 183 each coverage figure carries
about ±5 points, so the correlations are the firmer evidence of the two,
and they point the same way.

**A likely cause, stated as a hypothesis and not acted on.** Members early-
stopped between 16 and 40 epochs, so they differ in how converged they are,
not only in initialisation. Spread then partly measures training accident
rather than chemical difficulty. Fixing the epoch count across members, or
using more members, would test it. Neither is done here: tuning towards a
better-looking spread is the kind of change section 4 warns against making
without a reason agreed in advance.

**A silent-data-loss trap found while wiring it.** chemprop's
`build_dataloader` sets `drop_last=True` whenever
`len(dataset) % batch_size == 1`. That guard exists so batch norm never
sees a batch of one while TRAINING. At inference it discards the final
batch instead: one molecule in, nothing out, and for 51 molecules at batch
size 50 it would return 50 predictions for 51 inputs. Shrinking the batch
size until the condition fails is the fix, and
`test_every_molecule_comes_back` pins sizes 1, 51 and 101 against it.
Anyone else calling chemprop for inference should check for this.

**Status.** Kept in the repository, not adopted. `predict_params` dispatches
on the path it is given, so either model is available and neither is the
silent default. `results/` still reports the forest.

**The section 4 trigger is now live.** Clearance is below 0.4 on both
models. The prepared fallback recorded there is multi-task learning with
fraction-unbound and Caco-2 permeability as auxiliary tasks, where far more
data exists. That is the project's own plan, written before any of this was
measured, and it is a decision for the leads rather than something to start
unasked.

---

## D-026 · the balanced scaffold split is adopted as the split of record
**Date** 2026-12-19 · **Status** frozen · **Decided by** P1
· **P2 sign-off: Approved by Divya (P2), 22 Dec 2026**

Closes D-020. The reasoning, the options and the argument against are in
`notes/D-020-NOTE.md`, written for both leads.

`data/splits_scaffold_balanced/` becomes the split the project reports on.
Built at seed 20261218 and frozen in commit `3bd6aaa`, "Build the v2
scaffold-balanced split as a separate experiment". (Hash added 31 Dec 2026:
the entry recorded the seed but not the commit, which the handover checklist
asks for by name, and section 8's own rule is that a number without a hash is
not a result. The split is unchanged - this records where it came from.)
`data/splits/` stays in the repository, frozen and unmodified, and the
numbers reported against it stay reported against it — adopting a different
split is not permission to rewrite history. Both are listed in I-2; neither
may be regenerated.

**On the decision rights.** Section 6 says the file contract does not change
without both leads agreeing, and the note was addressed to P1 and P2
together. P1 decided on 2026-12-19. P2 (Divya) reviewed and approved on
2026-12-22. Recording whose call it was is the point of this file.

**The ground for it, narrowly.** On v1 a 90% interval delivered 84.9%
(95% CI 79.0-89.3). A calibrated interval that delivers what it promises is
the entire contribution, so that is disqualifying on its own. The accuracy
gain (clearance R2 0.073 to 0.336) is real but secondary, and leading with
it would be the goalpost-moving that I-2 exists to prevent. v1's calib held
no acyclic compounds while its test held 40, so the two were not
exchangeable by construction rather than by bad luck.

**What changed in the code.** `SPLITS_OF_RECORD` in `data.py` names the
adopted split and every default follows it: `fit_baseline`,
`fit_chemprop_ensemble`, `evaluate_baseline`, and scripts 06, 07, 09 and 12.
`SPLITS` and `SPLITS_BALANCED` stay as the two named experiments, so code
that needs a specific one still says which.

**A consequence worth stating, because it was not in the note.** The Track B
worked example, `data/profiles/example_phenacetin.csv`, is real curated data
from Raaflaub 1975. Phenacetin is in v1 test and in v2 **train**. So the
example P4 was told to copy now demonstrates leakage. The file is kept —
the curve and its provenance are genuine and the format lesson still holds —
but PROFILES.md now warns against curating that compound, and
`test_the_worked_example_is_refused_against_the_adopted_split` pins the
checker's refusal of it. This is the general shape of the switch's cost: 157
of v1's test compounds are v2 training compounds, so anything curated or
chosen against v1 test needs rechecking, not assuming.

**Unblocks** Track B (D-024). P4 curates from
`data/splits_scaffold_balanced/test.csv`, 183 compounds, all named.

**Does not touch** D-025 — the Chemprop ensemble is still measured and still
not adopted, and `results/` reports the forest.

---

## D-027 · the integration demo runs on real predictions and real residuals
**Date** 2026-12-19 · **Status** done · **By** P1

`scripts/04_run_pipeline.py` is the script the 13 January handover test
runs. Until now it had two stand-ins, and only one of them was on the board.

**The one on the board.** `_mock_predict` returned deterministic fake
parameters so Tracks B and D could build before C landed. Deleted;
`predict_params` is wired in with the fitted model.

**The one that was not, and mattered more.** The demo built its calibration
residuals as `rng.standard_normal(300) * 0.30`. A fabricated calibration set
produces an interval that *looks* calibrated and carries no guarantee at
all - a mock predictor is obviously a mock, while a mock calibration set is
invisible in the output. Replaced by
`pipeline.auc_calibration_residuals()`, measured on `calib.csv`.

**Why CL residuals are AUC residuals, which is what let this be exact.**
`AUC(0->inf) = Dose/CL`, so `log10 AUC = log10 Dose - log10 CL` and the dose
cancels in a residual:

    |log10 AUC_pred - log10 AUC_obs| == |log10 CL_pred - log10 CL_obs|

exactly. This is the case I-1 calls valid propagation, since AUC is monotone
in CL alone, so calibrating on these residuals IS calibrating on the
reported endpoint. It would NOT hold for `C(t)` at finite t, for
`AUC(0->t_last)`, or for an infusion Cmax - each depends on CL and V
together, and for those the residual must be computed on the endpoint
itself. The derivation is in the function's docstring so nobody
"simplifies" it later.

Reading `calib.csv` here is not an I-4 breach. I-4 forbids *fitting* on the
calibration split; measuring an already-fitted model's residuals on it is
the split's whole purpose.

**The demo compound changed, and the reason generalises.** It was
paracetamol, a test compound under v1 and a TRAINING compound under the
adopted split - so the handover demo would have shown a flattering
prediction and called it held out. It is now diazepam, which is in the
adopted test split, and `_assert_held_out` fails the script loudly if the
compound ever lands in train or calib again. Three compounds were caught by
this check today (phenacetin, the six review drugs, paracetamol), all from
the same cause: adopting v2 moved 157 of v1's test compounds into training.
Anything chosen against the old test split needs rechecking, not assuming.

**What the demo now prints, and why it is worth keeping.** On diazepam the
point estimate is 5.6-fold too high on clearance and the 90% interval, 893
to 68172 ng*h/mL, still contains the measured 43860. That is the project's
claim in a single compound: the predictor is mediocre and the interval is
honest about it. The output says in the same breath that one compound
proves nothing - the guarantee is marginal, not conditional (T-7) - and
points at the measured 91.8%.

**On a clean clone** `models/` is build output and is not committed, so the
script now exits with the command to run (`make baseline`) instead of
failing on a missing file.

---

## D-028 · the endpoint-vs-propagation ablation, and a weaker claim than expected
**Date** 2026-12-19 · **Status** measured · **By** P1
· **Reporting scope agreed (both leads) 29 Dec 2026**, recorded 29 Dec by P4

The experiment behind D-001 and I-1, which TASKS.md calls the contribution.
`scripts/13_ablation_endpoint_vs_propagation.py`, written up in
`studies/endpoint_vs_propagation/`.

**Three arms**, all promising 90% on `C(t)`: calibrate on the endpoint
(I-1's rule); propagate conformal intervals on CL and VDss through the PK
model and take the envelope of the box; the same with alpha split between
the two parameters.

**The correctness check passes exactly.** `AUC(0->inf) = Dose/CL` depends on
CL alone, so both routes must agree. Their half-widths differ by 0.00e+00
log10. If that ever moves, the script is wrong and nothing else in it counts.

**The prediction written into the script beforehand was wrong.** It said
propagation would UNDER-cover at about `(1-alpha)^2`, since the box contains
the truth only when both parameters land inside their intervals. Measured,
propagation OVER-covers, 92.3% to 98.4%. `P(both inside)` is not a ceiling
on coverage: the envelope is so much wider than the both-inside region that
it keeps containing the truth when one parameter escapes. The arithmetic was
right and the premise was not.

**So the argument for I-1 is about usefulness, not validity.** Both routes
clear their nominal level; they differ in how much they say. At 1 h:

| | endpoint | propagate | Bonferroni |
|---|---|---|---|
| median span | 44-fold | 30,122-fold | 77,328-fold |
| lower bound below the assay floor | 0% | 61% | 99% |

Roughly 700-fold more span, with a lower bound already under any plausible
assay floor for most compounds. An interval that cannot be wrong cannot
inform a decision either. That is a weaker claim than the one the experiment
set out to make, and it is the one the numbers support. The Bonferroni arm
is worse on both counts and can be dropped from the paper.

**A finding nobody was looking for, and it changes what we report.** Past
about 8 h BOTH routes go vacuous: at 24 h the endpoint-calibrated interval
also sits below the assay floor for every compound, spanning 1e10-fold. The
residual on `log10 C(t)` grows roughly linearly in t through the error in
`CL/V`, so extrapolating a predicted one-compartment curve a day out at this
accuracy says nothing at all.

**Late `C(t)` is therefore not a reportable endpoint at this accuracy**, by
either route. `AUC(0->inf)` is, and early `C(t)` out to about 4 h is. This
belongs in the paper as a limitation, and it should constrain which
endpoints the Stage 3 agent is allowed to rank on - an agent that declines
when it cannot be confident should decline on 24 h concentrations as a
matter of course.

**What this is not.** Truth here is the one-compartment curve from
Lombardo's measured CL and VDss, so this tests the statistical claim -
whether two marginally valid intervals compose into a valid one - and not
whether one compartment describes a real human curve. Coverage against
measured profiles is a separate board item, blocked on Track B. This does
not substitute for it and the write-up says so in its own words.

**Fairness to the position argued against.** Propagation is done as the
envelope of the box, the only version that retains any guarantee, so the
comparison is against the strongest form of it. Sampling inside the box
would be narrower and guarantee nothing, which is the simplification I-1
names explicitly.

**What we report, agreed 29 Dec 2026 — recorded 29 Dec by P4.** The board
item this entry backs, "Decide which endpoints we report at all", was ticked
by P2 in `83232d6`; P1's position is
[the note](notes/D-057-D-017-D-028-D-030-NOTE.md) item 3 — report
AUC(0→∞) and Cmax, plus early `C(t)` with the cut-off
stated, and say plainly that late `C(t)` is out of reach. Past roughly 8 h
both routes go vacuous, so it is the measurement above that fixes the scope
rather than a preference, and the note's reason for saying it outright is
that it makes a better paper than omitting it.

**The cut-off hour is not fixed by this entry.** The note says "past roughly
8 hours"; the figure actually printed belongs with the write-up, against the
width table in this entry. This also bounds what the Stage 3 agent may rank
on — it may not rank on an endpoint this entry puts out of reach.

---

## D-029 · normalised conformal earns its place, on width rather than coverage
**Date** 2026-12-19 · **Status** measured · **By** P1

Trap T-6 says a fixed-width conformal interval gives every compound the same
half-width and so cannot widen for unfamiliar chemistry, that
`normalised_conformal_quantile()` is the fix, and that the comparison is a
result we report. `scripts/14_adaptive_intervals.py`, written up in
`studies/adaptive_intervals/`.

**Both methods hold the same marginal guarantee**, so marginal coverage
cannot separate them and reporting only marginal coverage would hide the
question. Measured: clearance 91.8% either way, VDss 90.7% fixed against
92.3% normalised. As expected, and uninformative on its own.

**The test is conditional coverage**, measured in quartiles of the model's
own ensemble spread - known before any truth is, so ranking by it is not
circular. Ranking by realised error would be.

| quartile | mean \|error\| | fixed half-width | normalised |
|---|---|---|---|
| Q1 easiest | 0.284 | 0.941 | 0.630 |
| Q2 | 0.342 | 0.941 | 0.801 |
| Q3 | 0.446 | 0.941 | 0.918 |
| Q4 hardest | 0.503 | 0.941 | 1.144 |

(clearance; VDss is the same shape)

**What is solid.** Mean error rises monotonically across the quartiles in
both targets, so the ensemble spread ranks difficulty correctly in advance.
The normalised half-width follows it and the fixed one cannot. For the most
confident quartile of clearance the interval is 4.3-fold either side against
the fixed 8.7-fold, at the same marginal guarantee - materially tighter
exactly where the model has earned it, and wider where it has not.

**What is NOT solid, and must not be claimed.** Quartile coverage moves the
right way - most visibly VDss, where fixed width runs 97.8% on the easiest
quartile down to 82.6% on the hardest while normalised stays near 90% - but
n = 46 per quartile gives roughly +/- 10 points and the confidence intervals
overlap. This is suggestive of better conditional coverage and does not
establish it. Neither method guarantees conditional coverage anyway (T-7).

So the reportable claim is about **width allocation**, which the data
supports firmly, rather than about conditional coverage, which it only
hints at. The same distinction as D-028: state the claim the evidence
carries, not the one the experiment was designed to find.

**The prediction written beforehand held this time**: both marginal
coverages near 90%, fixed under-covering the hard quartile and over-covering
the easy one, and normalisation flattening it only partly because a spread
correlating with error at Spearman +0.31 (D-025) is a weak difficulty
estimate. Recorded because the two previous predictions (D-025, D-028) did
not hold, and a method that only ever reports its hits is not evidence.

**Consequence for the Stage 3 agent.** An agent that declines to rank
compounds it cannot be confident about needs a per-compound width, which
fixed-width conformal cannot give it - every compound would look equally
uncertain. The normalised interval is what makes declining possible at all.

---

## D-030 · structural similarity does not predict this model's error (T-8)
**Date** 2026-12-19 · **Status** measured, NULL result · **By** P1
· **Domain choice agreed (both leads) 29 Dec 2026**, recorded 29 Dec by P4

`scripts/15_ood_degradation.py`, written up in `studies/ood_degradation/`.

T-8 says a scaffold split breaks exchangeability and coverage will degrade
out of distribution. The board asked for that degradation to be reported.
It is not there.

**Out of WHICH distribution.** T-8 and the board both say "out of
distribution" without saying out of which, and the two candidates answer
different questions. Distance to TRAIN is the model's applicability domain:
a far compound is predicted worse, which inflates error without necessarily
invalidating the interval, since calibration pays the same penalty. Distance
to CALIB is the conformal assumption itself, and T-8 is about that one. Both
were measured, by nearest-neighbour Tanimoto on the model's own Morgan
fingerprints.

**Coverage is flat along both**, in quartiles, for fixed and normalised
intervals alike.

**The firm evidence is the correlation, not the quartiles**, since it uses
all 183 test compounds and does not depend on bin edges:

| predictor of absolute error | Spearman |
|---|---|
| nearest-neighbour Tanimoto to train | **-0.002** |
| nearest-neighbour Tanimoto to calib | -0.076 |
| the model's own ensemble spread | **+0.307** |

Zero, not weak. And not for want of range: similarity to train runs 0.09 to
0.90, from an unrelated structure to a close analogue, and the error does
not move across it.

**The pharmacology, which makes it unsurprising.** Clearance is set by
metabolic enzymes and transporters, and those respond to features a
structural fingerprint represents badly. One fluorine blocking a site of
metabolism can shift clearance several fold while barely moving a Morgan
fingerprint; two unrelated compounds cleared by the same CYP behave alike.
Structural neighbourhood is a poor proxy for pharmacokinetic neighbourhood.

**Consequences.**

1. **An applicability domain built on fingerprint similarity would not work
   here.** It would flag the wrong compounds. If the project wants one, the
   ensemble spread is the candidate that has signal (D-029).
2. **T-8 stays in CLAUDE.md.** It describes a real failure mode that this
   project was bitten by once already. What should go is the assumption
   that nearest-neighbour similarity is how you detect it.
3. **This is evidence that D-026 worked.** v1's failure was a composition
   hole - no acyclic compounds in calibration, forty in test - not a smooth
   similarity gradient. The balanced split closed the hole, coverage holds
   at 91.8%, and there is no gradient left for this study to find.

**The prediction written beforehand failed**, and the script had already
said what to do if it did. Three of the four predictions recorded today
(D-025, D-028, D-030) were wrong and one (D-029) held. They are all on the
record, because a project that only reports its correct predictions is not
reporting evidence.

**Sensitivity, since this is a null.** At 46 compounds per quartile a
coverage difference under roughly 15 points would not be reliably detected,
so a small degradation could hide. The Spearman correlations are the
stronger claim and at n = 183 they exclude anything beyond a very weak
relationship. One model, one split: this is not a general claim about
applicability domains.

**The applicability domain, agreed 29 Dec 2026 — recorded 29 Dec by P4.**
"Consider an applicability domain built on ensemble spread rather than
structural similarity" was ticked by P2 in `83232d6`;
[the note](notes/D-057-D-017-D-028-D-030-NOTE.md) item 4 is P1's position
— spread-based yes,
with the limit stated rather than smoothed over: **+0.31 is a weak estimate
and there is still no operational definition of out-of-domain**, so nothing
agreed here says the domain is solved.

The null above is the reason for the choice, not a side note: a fingerprint
domain would flag the wrong compounds (Spearman −0.00 to train, −0.08 to
calib) while the ensemble spread carries +0.31. T-8 and this entry's warning
against a similarity-based domain stand unchanged — agreeing the spread
route does not soften either.

---

## D-031 · RDKit descriptors help VDss and not clearance
**Date** 2026-12-19 · **Status** measured, NOT adopted · **By** P1

The optional Track C item, from Li 2024's report that concatenating
physicochemical descriptors to a fingerprint improved prediction. One
pre-registered comparison, run once. `scripts/16_descriptors.py`, written up
in `studies/descriptors/`.

| | clearance | | VDss | |
|---|---|---|---|---|
| | fingerprint | + descriptors | fingerprint | + descriptors |
| R2 | **0.336** | 0.313 | 0.460 | **0.503** |
| GMFE | **2.48** | 2.52 | 2.29 | **2.22** |
| within 2-fold | 50.3% | 50.3% | 51.9% | **56.8%** |
| interval, fold either side | 8.7 | 8.0 | 6.8 | **5.9** |
| coverage | 91.8% | 89.6% | 90.7% | 90.7% |

**VDss gains, on every metric at once.** The one that matters is the last
pair: the interval narrows from 6.8-fold to 5.9-fold either side at
unchanged coverage. A tighter interval for the same guarantee is exactly
what this project is for. Any single metric here is within noise at n = 183;
four moving together in the same direction is not.

**Clearance does not.** Its interval looks narrower, 8.7 to 8.0, but
coverage falls from 91.8% to 89.6% at the same time, so the width was bought
rather than earned.

**The prediction written beforehand held**, and for the stated reason. VDss
is governed largely by lipophilicity and basicity, which is what logP, TPSA
and the charge descriptors measure directly, and the classical Lombardo VDss
models are built on those properties. Clearance depends on which enzymes and
transporters recognise a molecule, which bulk physicochemistry describes
poorly. Two of today's five pre-registered predictions held (D-029, D-031)
and three did not (D-025, D-028, D-030).

**A trap worth recording.** On clearance the out-of-bag R2 ROSE with
descriptors, 0.187 to 0.246, while the test R2 FELL. Out-of-bag is scored
on held-out samples of the training set and shares its scaffolds; the test
split does not. The descriptors help the model interpolate within chemistry
it has seen and not reach chemistry it has not. Reporting the out-of-bag
number alone would have shown a gain that is not there - and out-of-bag is
the number printed by default when fitting.

**Leakage control in the feature set.** Descriptor columns are chosen on the
training split only, kept when finite everywhere and non-constant, and the
chosen names are stored in the model bundle so prediction uses the same
columns in the same order. Choosing them with calib or test in view would
put information about those splits into the feature set without raising any
error. Bundles fitted before this change carry no descriptor key and still
load, so nothing already reported moves.

**NOT adopted, and why that is a decision rather than inertia.** Taking the
gain means a per-target feature set - descriptors for VDss, fingerprint
alone for clearance - which is a real modelling choice and touches the
section 6 contract. The split adoption earlier today was made by P1 alone
and D-026 still records P2's sign-off as outstanding; doing the same again
in one day would make a habit of something that should be an exception. The
measurement is here, the recommendation is to adopt for VDss, and the
decision is on the board for both leads.

---

## D-032 · descriptors adopted for VDss; the feature set is now per target
**Date** 2026-12-19 · **Status** adopted · **Decided by** P1
· **P2 sign-off: Approved by Divya (P2), 22 Dec 2026**

Acts on D-031. VDss takes RDKit descriptors alongside the fingerprint;
clearance keeps the fingerprint alone.

**On the decision rights, again.** Section 6 says the contract does not
change without both leads. This is the second such change today and P2's
sign-off on D-026 is still outstanding. Both entries say so. Two unilateral
contract changes in one day is the thing to notice here, not the result.

**What changed in the reported numbers.**

| | before | after |
|---|---|---|
| VDss R2 | 0.460 | **0.503** |
| VDss GMFE | 2.29 | **2.22** |
| VDss within 2-fold | 51.9% | **56.8%** |
| Cmax interval at 90% | 6.8-fold | **5.9-fold** either side |
| Cmax coverage at 90% | 90.7% | 90.7% |
| clearance, everything | 0.336 etc | unchanged |

The pair that matters is the last three rows: a 13% narrower interval on a
reported endpoint at identical coverage, and clearance untouched. Results,
all five studies and `review/index.html` are regenerated at `348b7fc`.

**How it works, and the trap it avoids.** `DESCRIPTOR_TARGETS` names the
targets that take descriptors and `fit_baseline` defaults to it. The bundle
stores the chosen column names PER TARGET, and `descriptor_names_for`
resolves three bundle shapes now in circulation: missing (fitted before
descriptors existed), a flat list (D-031's variant), and the per-target
dict written now. A bundle that featurises differently from how it was
fitted produces confident nonsense rather than an error, so this is the
one place that must not be got wrong.

Both prediction paths featurise once per distinct feature set and keep each
target's own `usable` mask. A molecule whose descriptors will not compute is
scoreable for clearance and not for VDss, and treating those as one mask
would misalign the outputs silently.

**A cost worth recording.** Descriptors made the test suite three and a half
times slower, 73s to 265s, and WORKFLOW.md tells the team to run it before
every push - a suite people start skipping is worse than a slower one. The
full descriptor set is now computed once per molecule and cached, bringing
it to 100s. No number changed; only how often they are recomputed.

**What was deliberately not done.** The descriptor set is RDKit's full list,
filtered on train for finiteness and variance, and it was NOT narrowed after
seeing the result. Picking the subset that maximises R2 is exactly the
tuning section 4 warns against, and it would turn a pre-registered
comparison into a search.

---

## D-033 · D-017 recounted on the adopted split; the pool grew
**Date** 2026-12-19 · **Status** closes the D-017 re-check · **By** P1

The board asked for D-017's count to be redone against the adopted split,
and for the two rejected databases to be re-checked. `scripts/17_profile_pool.py`.

| | v1 (D-017) | adopted split |
|---|---|---|
| test compounds | 185 | 183 |
| with a searchable drug name | 145 | 116 |
| DrugBank-approved | 98 | **106** |
| with a ready-made human IV curve in CvTdb | 2 | 2 |

**The working pool went up, 98 to 106**, against the 40 the project needs.
The named count fell, 145 to 116, but that number was never the pool - the
approved-drug count is, and matching it on InChIKey skeleton rather than on
name is both stricter and more reliable, since name matching conflates
salts, stereoisomers and trade names. So the thing D-026 could have broken,
it did not break. Profiles remain feasible on the adopted split.

**CvTdb is the wrong database, and this is now stated rather than implied.**
It holds 144 environmentally-relevant chemicals and their metabolites, 187
analytes over 567 studies, across humans AND test animals, by every route,
in blood, tissue and excreta. Phenacetin is in it as a probe compound, which
is the only reason our worked example could use it. It was never going to
carry marketed drugs, and the v2.0.0 release is a 327 MB download to learn
that. D-017's count of 2 stands.

**PK-DB's API is partly back, which D-017 recorded as unreachable.** The
`studies` endpoint answers - 803 studies, 448 substances, 2571
substance-study pairs - while `substances`, `timecourses`, `outputs` and
`interventions` are all still 404. So the migration has moved but is not
finished. Responses are also truncated above about 32 kB, which is silent:
pages come back byte-identical in length and fail to parse. Ten studies a
page is under the cap.

**11 test compounds have a PK-DB timecourse study. Exactly 1 is openly
licensed** (midazolam). The other ten are marked `licence: closed`, and
PK-DB's terms already made more than ten studies "substantial reuse"
requiring its maintainer as a coauthor. Across the whole database only 344
of 2571 substance-study pairs are open. So PK-DB does not solve curation
either, and D-017's conclusion holds: profiles come from primary literature,
one drug at a time.

**THE 11 IS AN UPPER BOUND, NOT A COUNT OF IV CURVES.** The interventions
endpoint is the one that carries route, and it is 404, so these are
timecourses by ANY route - and most clinical PK is oral. Trap T-A in
PROFILES.md is exactly this mistake, and it has caught this project once
already with CvTdb's acetaminophen series. Each one needs its route checked
before it is believed.

**What is actually worth having here.** PK-DB is useful as an INDEX, not as
a source: `data/interim/pkdb_timecourse_shortlist.csv` carries a PMID per
compound, which is a starting point for retrieval. Reading the index to find
papers is not reuse of the curve data, so the licence does not bite. The
digitisation still has to happen from the papers.

---

## D-034 · Profile curation harness: the traps are checked against the frozen parameters
**Date** 2026-12-19 · **Status** implemented · **By** P1

`src/mol2pat/profiles.py`, wired into `scripts/06_check_profiles.py`.
Profiles are the only measured curves in the project, so they are what the
coverage claim is finally tested against - and they are hand-curated, which
makes them the one input where a careful person produces a plausible wrong
file and nothing raises.

**The idea the harness rests on.** Every profile compound is in the test
split, and the split carries that compound's frozen CL and VDss, measured by
other people from other studies. So a curated curve can be checked against
an independent number. What makes it a usable check rather than a vague one
is the SIZE of the disagreement:

| | factor |
|---|---|
| ug/mL or mg/L recorded as ng/mL | 1000x |
| minutes recorded as hours | 60x |
| a real one- versus multi-compartment drug | 2-10x |

Those ranges do not overlap. A threshold set between them catches the unit
slip and stays silent on honest pharmacology - which is the whole
requirement, since a validator that cries wolf is one people route around.
The thresholds are 30x on concentration and time, and 5x downward.

**The band is asymmetric, and that is pharmacology not fudging.** Trap T-3:
an IV curve's true initial concentration is set by the CENTRAL volume, which
is smaller than VDss, so observed C(0) runs systematically ABOVE Dose/VDss
for any drug that distributes. Generous upward, where real drugs live;
tight downward, where a bolus cannot go.

**Coverage of the five traps.** T-A was already checked (peak after dosing
ends). Added: T-B on both axes, T-C partly (a half-life far from the adult
value is flagged and names T-C), T-D partly (`source` must state a subject
count), T-E partly (an identical tail). The partial ones cannot be settled
without the paper - a neonatal cohort with an ordinary half-life passes.
PROFILES.md now says that outright, because a harness that is trusted
further than it goes is worse than none.

**I-3 and I-4 are now checked by name.** `disjointness_errors` tests the
profile keys against `train.csv` and `calib.csv` explicitly rather than
relying on "is in test.csv" to imply it. The splits are disjoint so the
implication holds, but an implied check is not one a reader can verify, and
this is the check that protects every coverage number in the project.
Reading calib's identifiers is not fitting on calib: I-4 forbids training on
it, and measuring disjointness is the split's purpose. This closes the board
item P1 asked about earlier today - the check existed for test membership
only, and the file it guards still does not exist.

**Every test curve is generated, not written.** The eleven tests in
`tests/test_profile_harness.py` build a correct curve from a real test
compound's frozen parameters with `simulate()`, then break it in exactly one
way. A hand-written curve would only have tested the numbers in the test;
a generated one tests the claim. `test_a_correct_curve_raises_nothing`
guards the thresholds from drifting tight enough to become noise, and
`test_half_life_matches_the_frozen_parameters` pins the identity the unit
checks depend on.

**One test of mine was wrong before the code was.** The minutes-as-hours
test first simulated at 15-480 h, which is a correct long curve rather than
a mislabelled short one - the trap is hour-spaced CONCENTRATIONS against
minute numbers in `time_h`. The check was right; the test was not. Worth
recording because it is the same confusion the trap itself exploits.

---

## D-035 · The docs now separate who owns a track from who has written it
**Date** 2026-12-19 · **Status** done · **By** P1

CLAUDE.md §5 and README.md listed DONE against P2, P3 and P4 for
`conformal.py`, `simulate.py` and `evaluate.py`. All three arrived in the
initial scaffold commit `72e48e6` and are byte-identical to it, with no
commits since. README also had `predict.py` as "P2 stub" when it is P1's and
finished. Measured, not asserted:

| Module | Owner | Written by | State |
|---|---|---|---|
| conformal.py, simulate.py, evaluate.py, types.py | P2/P3/P4/P1 | scaffold | unchanged since 18 Dec |
| data.py | P1 | P1 | 51 → 412 |
| standardize.py | P1 | P1 | 59 → 226 |
| predict.py | P1 | P1 | 66 → 732 |
| profiles.py | P4 | P1 | new, 262 |

Every commit in the repository is P1's.

**Why this was worth a commit.** Four names against DONE reads as four
people's work. It would not survive the first question at a review, and the
person it would fail is the one who did the work. The tables now carry an
owner column and a written-by column, which is the honest shape: ownership
is the plan and still stands, authorship is the record to date. The moment
someone commits to a track, the table changes.

It is dated and factual, with no claim about why. That is deliberate - this
repository is not where that belongs.

**Two consequences that were not just wording.**

The 15 Jan handover moves integration to P2, who has not committed here.
§5 now marks it a plan rather than a fact, and names what depends on it: in
particular §6's "no contract change without both leads", which is exactly
why D-026 and D-032 sat unratified ON 21 DEC, when this entry was written; **P2 signed both on 22 Dec**. The interface discipline itself is kept
unchanged - frozen interfaces are what makes parallel work possible later,
and loosening them because one person is here now would throw away the
option for no gain today.

TASKS.md said "do not start a task owned by somebody else". With one active
contributor that rule stops the project rather than protecting it. It now
says what it is for - stopping two people colliding in one file - and that a
blocking task whose owner has not started may be taken, with initials on the
line and the commit saying so. The owner keeps the track; taking one task is
not taking the module.

---

## D-036 · The curation docs pointed at the superseded split
**Date** 2026-12-21 · **Status** fixed · **By** P1

`PROFILES.md` told curators to use only compounds in `data/splits/test.csv`,
in both the column table and section 2 - and `TASKS.md` tells them to read
PROFILES.md first. That is v1. Under the adopted split 157 of v1's test
compounds are TRAINING compounds, so curating against it would have broken
I-3 on almost everything and the work would have been discarded.

Nothing was wrong with the code. `scripts/06_check_profiles.py` defaults to
`SPLITS_OF_RECORD` and `disjointness_errors` would have refused the file
(D-034). The docs would have sent someone down weeks of work that the
checker then rejected, which is the expensive order to find out in.

**Three stale items on the board, same cause.** Adopting v2 on 19 Dec
without sweeping Track B, which is not P1's track:

| Item | Was | Now |
|---|---|---|
| curate `profiles.csv` | `data/splits/test.csv` | the split of record, with 106 approved drugs named |
| pilot curve | "sign off the phenacetin curve, then start curating" | pick from the shortlist; phenacetin is a TRAINING compound |
| target count | 185 / 145 / 98 | 183 / 116 / 106 (D-033) |

The phenacetin one was a contradiction inside the repository: `PROFILES.md`
carries a warning block saying do not curate it and a test pins the
checker's refusal, while the board said to start from it.

**And the generator would have put it back.** `11_make_split_study.py` still
wrote "The project has not adopted v2 ... the decision is open (D-020)" into
its Status section, so regenerating that study would have reintroduced a
statement contradicting I-2 and D-026. This is the second time this exact
bug has appeared - `10_make_results.py` had it at `18f2a0e`. **A generated
document's prose is code.** Changing a conclusion means grepping the
generators, not only the generated files, and a study is not corrected until
it has been regenerated on a clean tree.

`README.md` and `WORKFLOW.md` also listed only v1 as frozen. Both are
frozen; only one is reported against.

**What this says about the project.** Three of the four stale items sat in
Track B and Track D. Decision records and invariants held up well under a
contract change; the per-track task text and the generator prose did not,
because nothing checks them. Worth a thought before the next adoption: the
numbers are tested, the instructions are not.

---

## D-037 · Names on the board, and the work rebalanced
**Date** 2026-12-21 · **Status** done · **By** P1 (Yasaswini)

P1 is **Yasaswini**, P2 **Divya**, P3 **Sravani**, P4 **Siri**. The
P-numbers stay because every decision entry and commit message uses them;
both tables and every track heading now carry the names too.

**The division was not equal, and the measurement said where.** Open items
before: P1 two tracks, P3 one item, P4 six, **P2 none at all**.

| Track | Owner | Open before | Open after |
|---|---|---|---|
| C · predictor | P1 Yasaswini | 2 | 2 |
| D · simulator | P3 Sravani | 1 | 3 |
| B · profiles and evaluation | P4 Siri | 6 | 3 |
| E · uncertainty and the agent | P2 Divya | — | 4 |

**P2 had no board section, and that was a filing error with consequences.**
`conformal.py` is P2's in CLAUDE.md §5 and has always been, but its tasks sat
in P3's Track D. So the second lead had nothing to start, which is a poor
way to find out whether someone will start. Track E now exists and holds
both the conformal items and the agent.

**The agent moved from P4 to P2, on an argument rather than to even the
numbers.** The agent's whole job is to read the conformal intervals and
decline to rank what it cannot be confident about, so it is downstream of
`conformal.py` and belongs with whoever owns the interval layer. Bolting it
onto profile curation put two of the project's four stages on one person and
split the uncertainty chain across two. Its false-accept item now also
records that D-030 killed the similarity route, so the agent must key off
ensemble spread.

**Two real Track D items were missing, not invented to pad.** The 30% CV
population band is the only unjustified number in a reported figure - T-5
and I-7 both call it stated, not measured - and nothing on the board asked
anyone to justify it. Nor did anything ask for non-compartmental analysis of
an observed curve against the analytic prediction, which is traps T-1 and
T-2 and the simulator-side counterpart of curation. Track D looked finished
because the simulator was scaffolded; the validation was never listed.

**P1 is completing Track C's uncertainty work.** The predictor moved from P2
to P1 earlier, and the second-lead responsibilities around `conformal.py`
have not been taken up. This is the TASKS.md takeover rule from D-035 used
as intended, and the rule is now cited on Track E with a date: if it has not
started by 15 Jan, P1 takes the blocking items. **P2 keeps the track and the
role in every case** - taking work is not taking ownership, and if P2 starts,
the items go back.

**What P1 still cannot do.** Ratify a §6 contract change. That needs a second
lead by definition, so D-026 and D-032 stayed recorded as unratified rather
than quietly resolved, and signing them off is now an item on Track E.
**P2 signed both on 22 Dec, the day after this entry**; the sentence above
describes 21 Dec and is kept as written rather than rewritten.

---

## D-039 · I-1 overstated its own case; corrected against our ablation
**Date** 2026-12-21 · **Status** corrected · **By** P1
· Raised by an external audit of the repository

**The project's central invariant asserted something the project's own data
disproves.** I-1 said parameter propagation "FAILS" and that two intervals
"do not compose into a valid interval". D-001 called it "wrong". The
`endpoint_vs_propagation` ablation measured propagation at **92.9-98.4%
coverage against a 90% promise** - it over-covers. It is valid.

The study said so itself, and said it well: the weaker claim "survives
contact with the numbers" (`studies/endpoint_vs_propagation/STUDY.md:84`).
**D-028 recorded that the pre-registered prediction failed, and the
correction stopped there.** It never reached the invariant or the decision
that assert the strong version. A reviewer reading the study and then I-1
sees the contradiction immediately.

**The distinction is three-way, and only two parts were written down.**

| Route | Guarantee | Usable |
|---|---|---|
| Envelope of the CL×V box | **valid**, over-covers 92.9-98.4% | **no** - 25,619x wide at 1 h against 37x; lower bound under the assay floor for 55% of compounds |
| **Sampling inside the box** | **none at all** | — |
| Calibrating the endpoint | valid | yes |

The middle row is the one I-1 exists to forbid and the one that is genuinely
unsound - a cloud of sampled curves looks like a confidence band and is not
one. D-001 *did* state it correctly; I-1 did not state it at all, having
collapsed both into "FAILS". Both now carry the table.

**The honest version is the stronger argument.** "It is wrong" invites a
reviewer to check and find it is not. *An interval that cannot be wrong
cannot inform a decision either* cannot be refuted, because we measured it.

D-001 is FROZEN, so its two overstated phrases are struck in place and a
dated correction appended rather than edited away. The decision itself does
not change: calibrate on the reported endpoint.

**Also fixed: `results/RESULTS.md` carried an absolute Windows path**
(`C:\Opensource\Moltopa\...`) in a file whose first claim is
reproducibility. It came from the generator, like D-036's stale prose, so
`10_make_results.py` now emits `data/<split name>`. Third time a generated
document has carried something the generator had to fix - the rule from
D-036 holds and is worth repeating: **a generated document's prose is code.**

**A finding the audit itself missed.** It corrected propranolol's CL and
VDss in an explainer from memory to Lombardo's values, being 26-33% out. But
**propranolol is a TRAINING compound in the adopted split** - checked, it is
in `splits_scaffold_balanced/train.csv`. Using it as a showcase prediction
displays a number the model was fitted on, as if held out. Correcting the
value leaves the real problem in place. Demo compounds must come from
`test.csv`: `scripts/04_run_pipeline.py` uses diazepam and asserts
membership with `_assert_held_out()` for exactly this reason.

**One audit claim that is wrong, recorded so it is not "fixed" again.**
"Diazepam isn't in your dataset" - it is, in the adopted TEST split, which is
why it is the pipeline demo. Midazolam is also in test, so swapping them
changes nothing, but the stated reason was false.

**Credit where due.** The audit's 55% figure for the vacuous lower bound was
right and my own recollection of it, given to P1 in conversation, was wrong.
Checking the repo beats remembering it - which is the same lesson as the two
bad numbers caught while writing `OVERVIEW.md`.

---

## D-040 · Where the work goes beyond the approved abstract, and why
**Date** 2026-12-21 · **Status** recorded · **By** P1

The approved project abstract (*From Molecule to Patient: Uncertainty-Aware
Machine Learning for Predicting Human Pharmacokinetics*, batch A5, guide
Ms. D. B. Santoshi; base reference Jia et al. 2025, *J. Med. Chem.* 68(7)
7737-7750) says:

> "conformal prediction attaches calibrated confidence intervals, and these
> are propagated through a compartmental simulator across a virtual patient
> population to produce concentration-time curves with trustworthy
> confidence bands"

**The implemented system does not propagate parameter intervals. It
calibrates the reported endpoint directly** (D-001, I-1). This entry exists
so the difference is explained in writing before anyone notices it, rather
than improvised afterwards.

**THE ABSTRACT IS NOT TO BE CHANGED.** It is an approved document describing
the plan the project was approved to carry out. Editing it after approval is
an administrative problem and buys nothing. It stands; this records where the
work went further.

**What happened, in order.**

1. The abstract commits to propagation. **This entry first said "following
   the base paper". That was wrong and is corrected below (D-041): the base
   paper does no interval work at all, so the interval-propagation framing
   was never Jia's.**
2. We implemented propagation and **measured** it
   (`scripts/13_ablation_endpoint_vs_propagation.py`, D-028).
3. It over-covers: **92.9-98.4% against a 90% promise**. It is valid.
4. It is also **unusable**: 25,619-fold wide at 1 h against the endpoint
   route's 37-fold, with the lower bound below a plausible assay floor for
   55% of compounds. An interval that cannot be wrong cannot inform a dosing
   decision either.
5. So the reported endpoint is calibrated directly, and propagation is kept
   as the comparison arm.

**This is a result, not a departure from the plan.** D-001, written on day
one, already said propagation would be kept "as the comparison arm of the
week-7 ablation, which is the figure that demonstrates our contribution".
Propagation was always going to appear in this project. What changed is that
we can now say what it costs, with numbers, instead of asserting it is wrong.

A project that implements a published approach, measures it, finds the
intervals too wide to act on, and improves on it has done more than one that
reproduces the approach. **The deviation is the contribution.**

**The sentence to use when asked.**

> The abstract describes propagating parameter intervals through the
> simulator, following the base paper. We implemented that and measured it:
> it over-covers, so it is valid, but at 25,619-fold width at one hour the
> interval cannot inform a dosing decision. We therefore calibrate on the
> reported endpoint instead, and keep propagation as the comparison arm -
> which is the figure that demonstrates the contribution.

**One thing to get right in the final report, separate from the above.** The
abstract's phrasing - intervals propagated "across a virtual patient
population to produce ... confidence bands" - merges the conformal interval
with the population spread into a single band. **I-7 forbids that**: they
answer different questions, the conformal interval is measured and the
population band is an assumed 30% CV (trap T-5). In the report, name and
plot them separately. This is a presentation requirement, not an abstract
correction.

---

## D-041 · What the base paper actually does, read rather than assumed
**Date** 2026-12-21 · **Status** verified · **By** P1

Jia et al. 2025, *J. Med. Chem.* 68(7) 7737-7750, DOI
10.1021/acs.jmedchem.5c00340, read in full via PubMed Central PMC11998014.
D-040 asserted that our abstract's interval-propagation framing followed the
base paper. **It does not, and that assertion was wrong.**

**Jia et al. publish no calibrated interval and validate no coverage.**
*This first read "do no uncertainty quantification whatsoever", which is too
blunt - they do plot a band. Refined in D-042; the precise claim is below.*
Occurrences across the full text:

| term | count |
|---|---|
| conformal | **0** |
| confidence interval | **0** |
| prediction interval | **0** |
| uncertain* | **0** |
| propagat* | **0** |

**What they do instead.** Two frameworks, both two-step:

- **Hybrid** - ML predicts physicochemical and PK parameters from structure;
  those parameters are inputs to **PBPK simulations** that produce the
  profile.
- **Hierarchical ML** - ML predicts PK parameters from structure; those
  predicted parameters become features in a **second ML model** that predicts
  the profile directly.

Evaluated by fold error on a 106-compound test set.

**Three consequences for us.**

**1. Our abstract's novelty claim is TRUE against the base paper.** "Every
existing system gives only single-point predictions with no measure of
reliability" was flagged in review as an overclaim, on the grounds that
PKSmart reports parameter uncertainty. Against Jia it is exactly right, and
Jia is the base reference. The claim stands as written.

**2. The interval-propagation framing was ours, not Jia's.** Jia's hybrid arm
pushes POINT parameters into PBPK. There are no intervals to propagate. So
the abstract did not inherit that design - it was our own extension, and our
ablation then showed endpoint calibration beats it (D-028). This makes D-040's
"deviation" smaller than it looked: we did not depart from the base paper's
method, we added uncertainty to a paper that had none and then chose the
better of two ways to do it.

**3. A scope difference to state rather than hide.** Jia uses PBPK -
physiological, many-compartment. We use one compartment. I-1's algebra
(`AUC = Dose/CL`, `Cmax = Dose/V`) holds for a linear model and is exact for
ours; it is not a claim about PBPK. Say so in the report before someone asks.

**And the thing worth chasing.** Jia digitised human IV PK curves for about
**800 drugs** and call it "the largest known curated database of human IV PK
profiles for modeling purposes to date". That is exactly what Track B is
blocked on. The Supporting Information is free
(`jm5c00340_si_001.xlsx`, 5.7 MB), but its description -
"curated modeling datasets for PC/PK properties ... unprocessed source PC/PK
properties datasets" - suggests PARAMETERS, and the curves appear as figures
(S2-S3). **Whether the concentration-time points are tabulated anywhere is
unresolved.** It could not be fetched automatically: ACS returns 403 and PMC
gates the file behind a proof-of-work bot challenge, so it needs a human to
download it from
https://pubs.acs.org/doi/10.1021/acs.jmedchem.5c00340 . If the curve data is
in there, profile curation shortens by weeks; if it is parameters only,
nothing changes and D-033 stands.

**Method note.** Every count above is from a term search over the extracted
full text, not from memory. Three of the five corrections made today began as
confident statements from memory that turned out wrong, which is the reason
this entry says where it looked.

---

## D-042 · The base paper, verified against the published PDF
**Date** 2026-12-21 · **Status** verified · **By** P1

D-041 was written from a PMC HTML extraction. P1 supplied the publisher PDF
(14 pages, 88k chars, `pdftotext -layout`). Every D-041 count **holds**:
conformal 0, confidence interval 0, prediction interval 0, uncertain* 0,
propagat* 0, bootstrap 0, error bar 0. One claim needed refining and several
new facts came out of the methods.

### 1. They do plot a band - and it is not a confidence interval

D-041 said "no uncertainty quantification whatsoever". Too blunt. The
caption **(corrected 31 Dec 2026, D-075: this is FIGURE 9's caption, not
Figure 7's. Figure 7 shows hybrid_s and CtrlPBPK_s profiles with no shaded
area; Figure 8 is the fold-error plots. Re-verified at PMC11998014. The
substance below is unchanged - say Figure 9 wherever this band is cited)**:

> "the blue line represents the mean simulation from hybrid approach, and
> **shaded area represents the span of simulations from five distribution
> models**"

That band is a **structural sensitivity envelope** across five tissue
distribution models (PK-Sim standard, Berezhkovskiy, Poulin & Theil, Rodgers
et al., Schmidt). It has no probabilistic reading and no coverage claim.

**So the sharp version of our novelty claim is not "nobody shows a band" -
somebody does.** It is: **nobody states a coverage level and then measures
whether the band achieves it.** Use that form. The blunt version is refutable
by one glance at their Figure 7, and a reviewer who knows the paper will make
exactly that objection.

### 2. CLAUDE.md §4's attributed figures are CORRECT - Table 2, verbatim

| Parameter | Algorithm | R² | MAE | RMSE | GMFE | <2-fold |
|---|---|---|---|---|---|---|
| Fu | SVM | 0.69 | 0.30 | 0.41 | 2.01 | 60% |
| **CL** | Consensus | **0.48** | 0.31 | 0.42 | **2.00** | **64%** |
| **VDss** | Consensus | **0.60** | 0.28 | 0.35 | **1.88** | **62%** |
| pKa acidic | XGBoost | 0.94 | 0.61 | 1.05 | 1.10 | 98% |
| Concentration | RF | 0.59 | 0.37 | 0.49 | 2.33 | 55% |

CL 0.48 and VDss 0.60 are exactly what §4 cites. The repo was right.

### 3. **They used no scaffold split** - so the comparison is not like-for-like

`scaffold` appears **0 times**. The split is "approximately 88% of the data
and a test set with the remaining 12%", with leakage controlled by removing
training compounds that "share identical descriptors" with the test set.

Two things follow, and the first is our defence of a lower number:

- **Their test set shares scaffolds with their training set.** §4 already
  said "on easier splits"; that is now **verified from the paper**, not
  assumed. Our clearance 0.336 and their 0.48 are not measured on comparable
  tasks, and a scaffold split is the harder one by construction (T-8).
- **Identical-descriptor removal is weaker than ours.** Two distinct
  molecules can differ in descriptors and still be close analogues. I-3
  removes by **InChIKey** on a shared Lombardo lineage, and
  `tests/test_leakage.py` asserts it. Our leakage control is strictly
  stronger, and that is worth one sentence in the report.

### 4. A correction to §4: our AUC-within-2-fold target is too high

§4 lists "AUC within 2-fold | 60-65% | Jia 2025, Li 2024". **Jia's AUC
within-2-fold is 43%**, not 60-65%:

> "mean simulations predicted 43% of the AUC and 39% of the Cmax within a
> 2-fold error, and 80% of the AUC and 82% of the Cmax within a 5-fold error"

with the abstract giving 40-60% across both frameworks. **The 64% and 62% in
§4's range are the CL and VDss PARAMETER accuracies from Table 2, not AUC.**
A parameter and an endpoint got merged into one row. §4 is corrected to carry
both, separately, with the 5-fold figures that the paper actually leads on.

### 5. Where their curves came from, and why the data probably is not free

The profiles were digitised **from the Lombardo-curated literature by a
commercial LLM digitizer, Delineate Inc.** (https://delineate.pro/), which
the acknowledgements credit with "enabling clinical PK data retrieval from
the respective publications". Two consequences:

- **The SI almost certainly holds parameters, not curves.** Its own
  description is "curated modeling datasets for PC/PK properties ...
  unprocessed source PC/PK properties datasets", the curves appear only as
  figures, and the digitisation was a vendor's. **D-033 stands and Track B is
  still blocked.**
- **If those curves were ever obtained, most would be unusable to us
  anyway.** They are Lombardo-derived - the same lineage as our splits (I-3)
  - so they would collide with `train.csv` and `calib.csv` wholesale. Usable
  yield would be capped at our 183 test compounds, and
  `profiles.disjointness_errors()` already rejects the rest by name. The
  harness built under D-034 handles this correctly without changes.

### 6. Their scale, for the report's comparison table

CL and VDss: 1287 training / 177 test. Profiles: **8715 concentration points
across 667 training compounds, 1351 points across 106 test compounds.** Ours
is 852 / 183 / 183 on parameters and zero curated curves.

**Method note.** Points 1 and 4 are both corrections to claims that were
already written down - one of mine from an hour earlier, one in §4 from
earlier in the project. Both were found by reading the source rather than
re-reading our own notes.

---

## D-043 · Curation started: the pool is 86, and no database will fill it
**Date** 2026-12-21 · **Status** in progress · **By** P1

P1 started profile curation, Track B's work, because it is the critical path
and `data/profiles/profiles.csv` still does not exist. Two of D-033's numbers
turned out to be optimistic and both are corrected here.

### 1. The curatable pool is **86**, not 106

D-033's 106 is right for what it measures - test compounds whose InChIKey
skeleton matches a DrugBank-approved drug - but **20 of them have no name in
`compound_names.csv`**, and you cannot search the literature for a compound
you cannot name.

| | count |
|---|---|
| adopted test split | 183 |
| DrugBank-approved by skeleton (D-033's figure) | 106 |
| carrying a searchable name | 116 |
| **both - the pool you can actually work** | **86** |

Still comfortably above the 40 needed, so the conclusion of D-033 stands. But
the working figure is 86, and `PROFILES.md` was still quoting v1's "98 of
185".

### 2. PK-DB gives **2** IV compounds, not 11 - measured, not inferred

D-033 recorded 11 timecourse compounds as "an upper bound, not IV curves",
because the route endpoint 404'd. **The route filter does work**, on
`/api/v1/interventions/?route=iv`, which D-017's probing missed. Running it
against the shortlist:

| compound | IV interventions | open licence |
|---|---|---|
| midazolam | **10** | **yes** |
| ethinylestradiol | 4 | no |
| diazepam, melatonin, nifedipine, amlodipine, diclofenac, lamivudine, zidovudine, zolpidem, venlafaxine | **0** | no |

**Nine of the eleven have no IV intervention at all** - their timecourses are
oral, and oral curves cannot test a model whose endpoints are `Dose/CL` and
`Dose/V` for an IV bolus. So PK-DB's real yield is **one** usable compound,
midazolam, not eleven.

*Method limit: the exact-substance filter ran over the first 100 IV
interventions matching each name, so a compound with very many could in
principle have been truncated. Nine independent zeroes is strong, not
certain.*

### 3. And the API carries no concentrations anyway

`/subsets/` and `/outputs/` both return `count: 0`; `/timecourses/` is 404.
The intervention and study metadata is there, the measurements are not. So
**even midazolam cannot be pulled automatically.**

**The conclusion is that no database shortcut exists.** EPA CvTdb was the
wrong database (D-017), the base paper's curves came from a commercial
digitizer and are almost certainly not in its SI (D-042), and PK-DB yields
one compound whose numbers are not downloadable. Curation means reading
papers and transcribing tables, 40 times. That is now established rather than
suspected, and it is worth the three dead ends to know it.

### 4. What was built: `data/profiles/CURATION_WORKSHEET.csv`

The 86 compounds, sorted by expected half-life, each with
`expected_c0_ng_ml_at_1mgkg` and `expected_t_half_h` from the frozen split.
These are the QC targets a curator checks a fresh transcription against -
`Dose/VDss` is exact under I-1, so a first point ~1000x off is a unit slip
and a tail ~60x off is minutes read as hours. Sorted by half-life because
that sets the sampling window a usable paper must cover: clevidipine 0.05 h,
vismodegib 266 h.

Spot-checked against known pharmacology: diazepam 30.4 h, amlodipine 28.1 h,
clevidipine 0.05 h - all right, and clevidipine being 3 minutes is why it is
given as an infusion.

**A unit trap caught in the act.** The first worksheet came out with
Decitabine's C0 at 0.0 ng/mL and Clevidipine's half-life at 0.00 h, because
`expected_c0_ng_per_ml` and `expected_half_life_h` take **log10** arguments
and were handed already-delinearised ones - `10 ** (10 ** x)`. The frozen
units of I-5 are what made it obvious: a drug cannot have a zero starting
concentration. Noted because it is exactly the class of error the curation
checks are *for*, and it happened while building them.

### Next

Transcribing real curves from primary literature, starting with the
long-half-life end where published sampling windows are long enough to
contain the terminal phase. No concentration value enters `profiles.csv`
without a PMID or DOI in its `source` column.

---

## D-044 · There is no table to scrape — the curves are only in figures
**Date** 2026-12-21 · **Status** measured · **By** P1

Curation started with midazolam (D-043), the best-documented compound in the
pool: 41 PK-DB studies, 707 timecourses, an open licence, and a half-life of
2.4 h from the frozen split that matches its known 1.5-3 h.

**Across three queries and roughly a hundred PMC papers, not one table
contained ng/mL alongside a time column.** Papers tabulate PK *parameters* -
CL, VDss, AUC, t-half - and publish the *curves as figures*.

This is the answer to a question the project had not asked explicitly, and it
is worth more than the one compound would have been.

### Why this is believable and not just a bad search

A zero from an unvalidated filter is not evidence, so the screen was
instrumented before being trusted. Two faults were found and fixed, and the
zero survived both:

- **Scraping article HTML sees almost no tables.** PMC renders them on
  separate pages. The HTML pass found 13 tables across 12 papers; `efetch`
  JATS XML found 5 in a single paper. The first zero was an extraction
  artefact and was discarded.
- **ng/mL on its own is not a signal.** It matches bioanalytical validation -
  spiked levels, LOD/LOQ, matrix effect, intra- and inter-day precision. The
  first screen returned exactly those. A real curve also needs a time column
  and numbers that fall across the rows.

After both fixes the parser demonstrably works - it finds and reads tables,
they are simply clinical sedation tables with no concentrations in them.
`tests/test_profile_tables.py` pins the behaviour, including the
assay-validation table the broken version accepted.

### This confirms D-042 from the other direction

Jia et al. paid Delineate Inc. to digitise figures. **They did that because
digitising figures is the only way to get curves at scale - there is no table
to scrape, for anyone.** Two independent findings now agree, reached from
opposite ends: reading their methods, and failing to find the data ourselves.

### What it means for Track B

Curation is **figure digitisation**, not transcription. A curator needs the
paper's PDF and a plot digitiser, and the work is per-figure and manual. The
screen stays as triage - run it on a compound, and when it reports nothing,
go straight to the figures instead of reading for a table that is not there.

The dose is also usually a figure caption rather than a table cell, which is
why `PROFILES.md` insists on the real administered dose rather than a
normalised one: it has to be read off the same figure as the points.

### Still unresolved

No profile has been curated. `data/profiles/profiles.csv` does not exist, and
nothing in this entry changes the estimate that 40 compounds is weeks of
manual work. What has changed is that the three automated routes are now
closed by measurement rather than assumption - CvTdb (D-017), the base
paper's SI (D-042) and PK-DB plus the open literature (D-043, here) - so no
one else needs to spend a day finding out.

---

## D-045 · PK-DB is closed for our purposes — the yield is zero, not one
**Date** 2026-12-21 · **Status** measured · **By** P1

D-043 concluded that PK-DB's real yield was **one** compound, midazolam,
because our shortlist marked it `open_licence=True`. **That was wrong, and
the true yield is zero.** Checked properly, through the site and the API.

### The timecourse endpoint exists - it is just empty to us

D-017 probed `/api/v1/timecourses/` and got 404, and concluded the data was
not exposed. The API root lists the real path: **`/api/v1/pkdata/timecourses/`**.
D-017's conclusion was right by accident and its reason was wrong.

Knowing the right path changes nothing, because **every measurement endpoint
returns `count: 0` to an anonymous caller** - `outputs`, `subsets`,
`pkdata/data` and `pkdata/timecourses` alike, with and without filters, while
`studies` and `interventions` return data normally. The public API serves
metadata, not measurements.

### The midazolam studies are all closed

PK-DB has **88** studies with `licence=open`. The three carrying IV
midazolam are not among them:

| study | licence | access |
|---|---|---|
| PKDB00137 Kakuda2014 | **closed** | public |
| PKDB00471 Lammers2018 | **closed** | public |
| PVLDrugs | **closed** | public |

`access: public` means you may read that the study exists. `licence: closed`
governs the data. **Our shortlist's `open_licence` column was computed per
compound across all its studies, so an open ORAL midazolam study marked the
whole compound open.** The IV studies, the only ones that can test an IV
model, are closed. The column is misleading and D-043 trusted it.

### And across the whole open subset, nothing we can use

The decisive query: all 88 open-licence studies, against all 86 names in
`CURATION_WORKSHEET.csv`, restricted to `route=iv`.

**Zero.** Not one of our curatable compounds has IV data in an open-licence
PK-DB study. **PK-DB is closed as a source for this project**, not partially
open.

### The website is no route either

`pk-db.com` will not render in the browser - its JS bundles fail with
`ERR_HTTP2_PROTOCOL_ERROR`, a blank page across two loads. The API answers
fine from `curl`, so the site is up and the frontend is what is broken. Even
had it rendered, the licence findings above decide the question.

Zenodo record 25085598 "PK-DB: the pharmacokinetics database" is the
**software** - a 20 MB MIT-licensed GitHub release - not the curated data.

### Where this leaves Track B

Four automated routes are now closed **by measurement**: CvTdb was the wrong
database (D-017), the base paper's curves came from a commercial vendor
(D-042), the open literature tabulates parameters and not curves (D-044), and
PK-DB serves no measurements to the public and licenses none of our
compounds' IV data (here).

Curation is figure digitisation from papers, by hand. There is no shortcut
and we have now looked everywhere that could plausibly have had one. The
estimate stands: 40 compounds is weeks of manual work, and it is the critical
path.

**On the correction.** D-043 is an hour old and already needed fixing,
because it reported a derived column instead of checking what the column
meant. The shortlist said `open_licence=True`; the studies that matter say
`closed`.

---

## D-046 · The curation queue, ranked by what can actually be read
**Date** 2026-12-21 · **Status** done · **By** P1

With all four automated routes closed (D-017, D-042, D-044, D-045), the only
remaining lever is the ORDER the 86 are worked in. Forty reachable compounds
beat eighty-six in an arbitrary order.
`scripts/19_rank_curation_targets.py` scores each on three measured signals
and writes `data/profiles/CURATION_RANKED.csv`.

| signal | what it answers |
|---|---|
| `iv_papers` | PubMed records, title/abstract scoped, human, explicitly intravenous |
| `free_papers` | how many of those have free full text - where a curator starts |
| `half_life_h` | whether a publishable sampling window can hold the curve |

Free full text dominates the score, total IV literature breaks ties, and
**a compound with no IV paper scores zero however convenient its half-life**,
because there is nothing to digitise.

### The answer

| rank | compound | IV papers | free | t-half (h) |
|---|---|---|---|---|
| 1 | **Midazolam** | 347 | **102** | 2.4 |
| 2 | Doxorubicin | 242 | 64 | 16.9 |
| 3 | Methotrexate | 175 | 42 | 2.4 |
| 4 | Phenytoin | 122 | 21 | 13.4 |
| 5 | Diazepam | 104 | 22 | 30.4 |
| 6 | Epirubicin | 51 | 13 | 26.0 |
| 7 | Nifedipine | 54 | 12 | 1.3 |
| 8 | Zidovudine | 43 | 12 | 0.8 |
| 9 | Clonidine | 41 | 9 | 9.5 |
| 10 | Sildenafil | 23 | 10 | 1.8 |

**Every one of the top 40 has at least one free full-text IV paper, and 37 of
the 40 sit in the practical half-life band.** The 40 compounds the project
needs are reachable. That is the first good news Track B has had.

**Six of the 86 have no IV paper at all** and cannot be curated whatever
effort goes in: crizotinib, vardenafil, zolmitriptan, risedronate,
licarbazepine, metadoxine - oral drugs for which no human IV study was
published. They are not a loss; 86 minus 6 still leaves twice what we need.

### Midazolam is rank 1, which sharpens D-045 rather than contradicting it

347 IV papers and **102 free to read**. Access was never the obstacle -
D-045 found PK-DB's licence closed, and D-044 found no tables in the open
literature, but the *papers* are freely readable. **The data is in their
figures.** So the bottleneck is digitisation effort, not permission, and that
is a bottleneck a person can simply work through.

### Two wrong versions of this script, both caught by sanity-checking output

- **Unscoped queries counted citations.** The first version gave trametinib -
  an oral-only drug - 1290 PMC hits against 4 in PubMed, because it matched
  every paper *mentioning* it, reference lists included. Both queries are now
  `[tiab]`-scoped and require an intravenous term.
- **A misspelling read as absence.** `Isoniazide` scored 0 IV papers, which
  the score reports as "no IV study exists". Isoniazid has **16, four of them
  free**. A phrase search on a name that PubMed does not index returns zero
  and looks exactly like a real finding. `ALIASES` fixes this one; **any
  remaining zero is suspect until its spelling is checked**, which is why the
  six above are named individually rather than left as a count.

Both failures produced confident nonsense rather than an error, so both are
pinned in `tests/test_curation_ranking.py`.

### What a curator does now

Work down `CURATION_RANKED.csv`. For each compound, pull a free full-text IV
paper, digitise the concentration-time figure, and check the result against
`expected_c0_ng_ml_at_1mgkg` and `expected_t_half_h` from the same row before
moving on. Nothing enters `profiles.csv` without a PMID or DOI.

---

## D-047 · One compound digitised end to end: what it actually costs
**Date** 2026-12-21 · **Status** pilot · **By** P1

Midazolam, rank 1 of D-046, taken from search to validated points to find out
what a compound costs before committing to forty.

### It works, and the harness caught the right things

`data/profiles/PILOT_midazolam.csv`, 15 points over 5 h, 0.1 mg/kg as a
15-minute IV infusion, from Vossen 2007 Fig 2a
(doi:10.1186/1742-4682-4-13, PMC1853074), whose plotted experimental data is
from Mandema et al.

| check | result |
|---|---|
| disjointness (I-3/I-4) | **clean** - midazolam is a v2 test compound |
| peak vs `Dose/VDss` | 136.8 against 90.9 ng/mL, **1.50x above** |
| terminal t-half vs `ln2*VDss/CL` | 1.67 h against 2.40 h |
| `physical_warnings` | no unit slip, no time slip |

**Both numbers are off in the direction the pharmacology predicts.** The peak
sits *above* `Dose/VDss` because one compartment under-predicts Cmax (trap
T-3), which is exactly why `profiles.py` made that threshold asymmetric. The
observed half-life is *shorter* than the frozen parameters imply because a
5-hour window truncates the terminal phase (trap T-2). The traps the harness
was written for are the ones that showed up.

The one warning raised is legitimate: **the source does not state the number
of subjects** (trap T-D), and Lombardo's parameters are population means, so
the curve must be one too.

### Cost, measured rather than estimated

Roughly **40 minutes** for this compound, and most of it was not digitising:

- Most "IV midazolam PK" papers are unusable. Kvitne 2023 reports parameters
  only, and its design is semi-simultaneous - 1.5 mg oral then 1.0 mg IV two
  hours later, sampled against the oral dose - so its IV phase sits on top of
  oral absorption and cannot be separated. **Screening for a clean IV design
  is the real work.** Of 30 open papers scanned, 9 had an IV
  concentration-time figure at all.
- The figure itself read cleanly in about five minutes.

So forty compounds is of the order of **25-30 hours** of focused work. That
is a fortnight of evenings, not a weekend, and it is the critical path.

### Two findings that change how curation must be done

**1. The axis was micromol/L, not ng/mL.** A 325.77-fold conversion at
midazolam's molecular weight. This is a *third* unit trap, alongside the
1000x (ug/mL) and 60x (minutes) ones `profiles.py` already names, and it is
the most dangerous of the three because **the factor differs per compound**,
so no fixed ratio catches it. `PROFILES.md` now warns about molar axes.

**2. This data is a digitisation of a digitisation.** Vossen's authors
digitised Mandema's figure; reading theirs adds a second layer. Combined with
reading a semi-log axis by eye, accuracy is about **+/-10-15%**.

### Why it is a PILOT and not in `profiles.csv`

Against a model whose own fold error is ~2x, 15% is tolerable. But this file
would feed the project's headline coverage number, and three things are not
good enough for that: the primary source (Mandema) has not been read, the
subject count is unknown, and the points were read by eye rather than with a
plot digitiser. **It demonstrates the pipeline; it is not evidence.** Whether
eye-digitisation is acceptable for the real set is a call for the leads, and
it is now a concrete call with a worked example attached rather than an
abstract one.

### And a defect in our own checker, found by using it

`scripts/06_check_profiles.py` printed:

> `0 of 1 compounds are also in splits. 1 of them are training or
> calibration compounds there`

Self-contradictory, and the second clause was **asserted without being
checked** - any compound missing from the other split's test set got that
sentence, including one simply absent from that split altogether, where it is
false. It now looks, and reports what it finds:

> `0 of 1 compounds are also in splits's test set. Of the other 1: 1 train.
> Curating them against splits would have leaked (I-3).`

Which is true here and worth seeing: **midazolam is a v1 TRAINING compound
and a v2 test compound.** Curating it against the superseded split would have
been leakage - the concrete instance of the risk D-036 fixed in the prose.
Three tests pin it, including the absent-compound case that was wrong.

---

## D-048 · The agent declines everything, and the reason is structural
**Date** 2026-12-22 · **Status** accepted (both leads) · **By** P1
· Raised against P2's Track E work (`c61603a`), which is sound . **P2 sign-off: Approved by Divya (P2), 26 Dec 2026**

**P2 has started.** `agent.py` now has `should_decline`, `rank_compounds` and
`false_accept_rate` with four tests, `anthropic==0.40.0` is pinned, and D-026
and D-032 carry a second lead's sign-off at last. The code is correct, the
tests pass, and the merge is clean at 151 green.

Run against our **measured** intervals rather than synthetic ones, it
declines every compound.

### The numbers

`MAX_USABLE_LOG10_WIDTH = 0.7` is compared against the **full** interval
width (`high - low`). Our conformal quantiles from `table2_coverage.md`:

| nominal | half-width | full width | declined? |
|---|---|---|---|
| 95% | 1.344 | 2.688 | yes |
| 90% | 0.941 | **1.882** | yes |
| 80% | 0.634 | 1.268 | yes |
| 70% | 0.479 | 0.958 | yes |

**At no confidence level we report does an AUC interval fit under 0.7.** Fed
the whole test set at 90%: **ranked 0, declined 183 of 183.**

### Why this is not a threshold to nudge

`_report.py` applies **one scalar `q` to every compound** - the calibrator is
constant-width, which is trap **T-6**. So every compound in the project has
the *identical* interval width.

That makes `rank_compounds` **structurally all-or-nothing**: with one width
shared by all, any threshold either accepts the whole set or declines the
whole set. It can never do the thing it exists to do, which is decline *the
compounds we cannot be confident about* while ranking the rest. Lowering 0.7
to 1.9 would not fix this - it would flip the agent from declining all 183 to
accepting all 183.

**`false_accept_rate` returns 0.00, which looks perfect and means nothing.**
An agent that declines everything can never falsely accept. This is the same
shape as the lesson in I-1: *an interval that cannot be wrong cannot inform a
decision either.* The metric needs a floor on how much is accepted, or it
rewards silence.

### What would actually fix it

T-6 names the mechanism: `normalised_conformal_quantile()` scales the
interval per compound by a difficulty estimate, so widths vary and a
threshold can discriminate. The project already planned to report the
comparison between constant and normalised intervals as a result. **Track E
turns out to depend on that comparison rather than merely illustrating it**,
which neither track's plan said.

D-030 is the complication: ensemble spread carries no usable signal here -
nearest-neighbour Tanimoto against this model's error was Spearman **-0.00** -
so the obvious difficulty estimate is already measured as useless. Whatever
normalises the interval has to be something else, and nobody has proposed
what.

### Open, and genuinely for both leads

The message putting this to P2 is in `notes/D-048-D-056-NOTE.md`.


This is a **§6 interface question**, not a constant to edit: it decides
whether `conformal.py` must expose per-compound widths, which changes what
Track C hands Track E. P2 owns `conformal.py` and the agent; P1 owns the
predictor. It needs both, and now there are two.

Nothing in P2's code is wrong. The constant's own comment says *"Tune on the
calibration split, never on test"* - correct discipline, and untuned is the
honest state for a placeholder. What the measurement adds is that **no value
of that constant can work while the widths are all equal.**

---

## D-049 · Doxorubicin: two real traps, and a harness bug they exposed
**Date** 2026-12-22 · **Status** pilot · **By** P1

Rank 2 of D-046, curated the same way as midazolam.
`data/profiles/PILOT_doxorubicin.csv`, 9 points over 72 h from Villalobos 2020,
*Cancer Med* 9:882, doi:10.1002/cam4.2728, PMC6997100, Fig 1A Part A, the
**doxorubicin-alone** arm of a drug-interaction study.

### Two new curation traps, neither of which midazolam showed

**1. Formulation.** Doxorubicin's open literature is dominated by
**liposomal** forms - Doxil, Caelyx, and a long tail of nanocarrier papers.
Of 14 IV concentration-time figures the finder returned, most were liposomal,
rodent, or both. Liposomal doxorubicin has a VDss near 0.05 L/kg against
conventional doxorubicin's ~22; a liposomal curve scored against our
parameters would be wrong by a factor of several hundred and would look like
a bad model rather than the wrong drug. **Check the formulation before the
dose.**

**2. Dosing per square metre.** Oncology drugs are dosed on body surface
area. 75 mg/m² is not convertible to mg/kg without the cohort's BSA and
weight, and the paper's own Table 1 gives them: BSA **2.0 m²**, weight
**83.5 kg**, so 150 mg / 83.5 kg = **1.796 mg/kg**. Taking the textbook
1.73 m² / 70 kg instead would have given 1.85 - only 3% out here, but that is
luck, and the paper's numbers are free. A quarter of the ranked queue is
oncology.

### The curve is physically right, in a way that broke our own checker

| check | observed | expected | |
|---|---|---|---|
| first point | **2700 ng/mL** | 82 ng/mL (`Dose/VDss`) | **33x above** |
| terminal t-half | **32.9 h** | 16.9 h (`ln2*VDss/CL`) | 1.9x above |

Both are correct pharmacology. Doxorubicin is strongly triphasic: its central
volume is a tiny fraction of a 22 L/kg VDss, so it starts far above what one
compartment predicts - **trap T-3, at 33x rather than midazolam's 1.5x** -
and its true terminal half-life is 20-48 h, so the observed 32.9 h is right
and the one-compartment 16.9 h is the approximation.

**This is worth stating plainly for the write-up: the evaluation set will
contain drugs our model cannot represent, and they will fail on Cmax while
remaining exact on AUC**, because `AUC = Dose/CL` holds for any linear model
regardless of compartment count. That asymmetry is a result, not a defect.

### The harness bug

The warning it produced was:

> first point 2700 ng/mL is 33x above Dose/VDss (82 ng/mL) - **about 60x,
> which is minutes recorded as hours. Check the concentration unit**

Incoherent, and wrong twice. `_named_factor` held **one shared cause table**
for both axes, so a *concentration* ratio of 33 fell in the 60x band and
borrowed the *time* explanation. And the fallback advice sent a curator to
re-check a unit that was correct.

Fixed: the causes are now split per axis - micrograms-as-nanograms can only
explain a concentration, minutes-as-hours only a time - and a first point far
above `Dose/VDss` with no unit slip fitting is named as **trap T-3**, with
advice to confirm the unit and then *keep* the curve. Three tests pin it.

**Only real data found this.** The harness's own tests used synthetic curves
built to trip each trap cleanly, and every one passed. It took a drug whose
genuine pharmacology sits in the gap between two unit factors.

### Also noted

Doxorubicin, like midazolam, is a **v1 training compound and a v2 test
compound** - the second instance in two pilots. Whatever else the v1 to v2
change did, it moved the well-documented drugs into test, which is lucky and
worth knowing: the compounds easiest to curate are the ones that count.

Still a PILOT, for the reasons in D-047, plus one more: the paper does not
state the **infusion duration**, so `infusion_min` is an assumption.

> **This last sentence is wrong - corrected 28 Dec, see D-062.** The paper
> states the 15-minute infusion twice, once specifically of Figure 1A
> (section 3.2) and once in Table 3's footnote d. `infusion_min = 15.0` is
> read from the source, not assumed.

---

## D-050 · Eye-digitisation is accurate enough, and here is the measurement
**Date** 2026-12-22 · **Status** accepted · **By** P1
· Settles the question D-047 left open

D-047 flagged eye-digitisation at an *assumed* ±10-15% and asked whether that
was good enough to back a coverage number. It is answerable rather than
arguable, because the doxorubicin paper reports its PK parameters in Table 3
while the curve lives in Figure 1A. **Those numbers were never read off the
figure**, so digitising the figure and computing them back is a direct test
against ground truth.

### The measurement

Villalobos 2020, Table 3, doxorubicin alone, N=23, against the 9 points of
`PILOT_doxorubicin.csv`:

| parameter | paper | from my digitised curve | error |
|---|---|---|---|
| **Cmax** | 2570 | 2700 | **+5.1%** |
| AUC(0-tlast), log-trapezoid | 2240 | 1806 | -19.4% |
| AUC(0-tlast), **linear** trapezoid | 2240 | **2099** | **-6.3%** |
| AUC(0-inf) | 2580 | 2209 | -14.4% |
| terminal t-half | 36.4 h | 32.9 h | -9.7% |

One confound, checked rather than waved away: the **figure plots arithmetic
means while the table reports geometric means**, and at CV 47% those are not
the same number. Correcting (`arith = geo * exp(sigma^2/2)`) puts the expected
arithmetic Cmax at 2840, against which my 2700 is **-4.9%**. The agreement is
about 5% whichever reference is used, so it is not an artefact of the
comparison.

### What the error actually is

**Reading a point off a semi-log axis is good to about 5%.** That is the Cmax
row, which is a value read directly.

**Derived integrals are worse, and the integration rule dominates.** Switching
AUC from log-trapezoid to linear trapezoid moved it from -19.4% to -6.3% -
a bigger effect than any plausible improvement in reading accuracy. The loss
sits in the 0.25 h to 0.75 h segment, where the curve falls 17-fold with no
plotted point between: log-linear interpolation cuts the corner of a convex
multi-exponential decline. **The error is plot sparsity, not eyesight**, and
a plot digitiser would not fix it because the points genuinely are not there.

### Why this is good enough - the number that decides it

The quantity that matters is not the percentage, it is how much of the
**conformal interval** the error consumes. At 90% the AUC half-width is 0.941
log10:

| digitisation error | in log10 | share of the 90% half-width |
|---|---|---|
| 5% | 0.021 | **2.3%** |
| 10% | 0.041 | 4.4% |
| 20% | 0.079 | **8.4%** |
| 50% | 0.176 | 18.7% |

Even a 20% error moves an observation by **under a tenth of the interval
half-width**, so it essentially cannot flip a point from inside the band to
outside it. Coverage is robust to this.

And the comparison that ends the argument: **the source data is noisier than
my reading of it.** The paper's own between-patient CV is **47% on Cmax and
24-25% on AUC** - 17.8% of the half-width for Cmax alone. We are digitising a
population mean whose own uncertainty exceeds our error in reading it.
Sharpening digitisation below the biological variability of the cohort buys
nothing.

### The standard, adopted

1. **Read Cmax directly off the figure; never derive it** from a fitted
   curve. Direct reads are the accurate ones.
2. **Use the linear trapezoid for AUC**, not log-linear, and say so in the
   write-up. On sparse steeply-falling curves log-linear is biased low by
   triple.
3. **Prefer figures with points in the steep phase.** Sampling density
   between t=0 and the first elbow drives AUC error more than anything else.
4. **Where the paper reports parameters, record them** in `source` and check
   the digitised curve against them. This is free ground truth and it caught
   the integration-rule issue in one compound.
5. **Quote ±5% on read points and ±10% on derived AUC** in the report, as
   measured here, replacing D-047's assumed ±10-15%.

### Honest limits

One compound, nine points, one reader. The 5% is a point estimate from a
single well-drawn semi-log figure, not a distribution. Figures with log axes
spanning more decades, or printed at lower resolution, will be worse. The
check in standard 4 is what keeps this honest per compound, and it costs
nothing because the parameters are already in the paper.

What this does **not** license: digitising a curve whose formulation, species
or cohort is wrong. D-049's traps are unaffected - those are errors of
hundreds of percent, and no reading accuracy saves you from the wrong drug.

---

## D-051 · Methotrexate deferred: reachable is not the same as usable
**Date** 2026-12-22 · **Status** accepted · **By** P1

Rank 3 of D-046 - 175 IV papers, 42 free full text - and **not curatable**.
This is the first compound the ranking got wrong, and the reason generalises.

### Why it fails

The best human IV candidate is Zhang 2015, *Chin Med J* 128:111, PMC4837805:
148 osteosarcoma patients, 274 infusions. Four disqualifiers, all in the
methods:

- **Dose 10 g/m²** (protocol range 8-12), infused over 4-6 h. That is high-dose
  methotrexate with folinic acid rescue - roughly a thousand times the weekly
  rheumatology dose. Methotrexate's renal tubular secretion is **saturable**,
  so clearance at 10 g/m² is not the clearance our frozen parameter describes.
- **Mean age 17.0 ± 7.1 years** - a largely paediatric cohort, where
  Lombardo's parameters are standard adults.
- **Samples at 0, 6, 12, 24, 48, 72 h only.** Nothing before 6 h, so the
  distribution phase and Cmax are simply absent. D-050's first standard -
  read Cmax directly - cannot be met at all.
- It is a **NONMEM population scatter** of 274 profiles, not a mean curve.

The remaining candidates were rodent, nanoparticle, or both. Low-dose
methotrexate, the regime our parameters plausibly match, is given orally or
subcutaneously in rheumatology, so there is little conventional-dose human IV
data to find.

### What this says about the ranking

**D-046 scored reachability - IV papers that exist and are free - and that is
not usability.** Four properties disqualify a paper regardless of how many
exist, and none of them were in the score:

| property | why it disqualifies |
|---|---|
| species | parameters are human |
| formulation | liposomal VDss differs hundredsfold (D-049) |
| **dose regime** | saturable or nonlinear kinetics break a linear model |
| **population** | children, renal or hepatic impairment |

So **the top-40 claim in D-046 should be read as 40 compounds worth
screening, not 40 curatable compounds.** The yield is lower and nobody yet
knows by how much. That is a schedule risk and it should be sized by
screening the top 40 before more curation, not discovered one compound at a
time.

Worth flagging to whoever drafts the methods: **phenytoin is rank 4**, and
its elimination is Michaelis-Menten - the textbook nonlinear drug. I have
not screened it yet, but it is the same failure class and should be expected
to fail.

### The screen, now a script

`scripts/21_screen_profile_paper.py` asks those four questions of a paper's
full text in one call, before any digitising. It flags rather than decides,
and it weights by count, because the count separates subject from mention:
the **usable** doxorubicin paper says "nanocarrier" **once**, in discussion;
the unusable methotrexate one says "nanoparticle" **310** times.

It would have rejected PMC4837805 in seconds - the run flags dose regime
(28 hits: `g/m 2`, `high-dose`, `folinic acid`) and population (4 hits:
`children`, `pediatric`).

### One bug it was built around

My first hand screen counted the substring `rat`, which matched
**`concentration` 88 times** in a paper containing no animals, and would have
rejected a human study. The script matches on word boundaries and a test
pins exactly this case. It is the same class as D-049's crossed axes: a
cheap string check that looks right until real text meets it.

Eight tests. Methotrexate goes to the back of the queue, not the bin - if
conventional-dose adult IV data turns up, nothing here says the compound is
bad, only that this literature is.

---

## D-052 · The yield of the top 40 is still unmeasured, and here is why
**Date** 2026-12-22 · **Status** open · **By** P1
· Answers D-051's question with "not yet", on evidence

D-051 asked how many of the ranked 40 are actually curatable. I screened
them twice. **The two runs agree on 12 of 40 compounds - 30%.** A
measurement that moves that much under a reasonable change of query is not a
measurement, so **no yield number from this work should be quoted**, in the
report or anywhere else.

| | v1, route required in caption | v2, route required of the paper |
|---|---|---|
| CLEAN | 10 | 8 |
| ALL FLAGGED | 25 | 7 |
| NO PAPER | 5 | 25 |

### Both runs have demonstrated defects

**v1 under-selected figures.** It required an intravenous term in the figure
caption, and captions leave the route to the methods. Counted directly:
diazepam had 5 concentration-time captions and 2 naming a route, phenytoin
**4 and 0**, haloperidol 1 and 1. Phenytoin's four candidate figures were all
invisible to it.

**v2 under-selected papers, and admitted impostors.** Scoping the search to
`[tiab]` with `humans[MeSH]` pushed NO PAPER from 5 to 25 - older and smaller
literature does not put "intravenous" in the abstract. Worse, it cannot tell
a paper *about* a drug from one that merely *mentions* it:

- **Methotrexate → PMC5681604**, which is *"Body mass index and clinical
  response to intravenous or subcutaneous **abatacept**"* - methotrexate is
  background therapy, 9 mentions.
- **Sildenafil → PMC8518673**, which is an **edaravone** drug-interaction
  study where sildenafil is a probe, 32 mentions.

Tedizolid's hit was checked and is genuine, so the failure is selective,
which is the dangerous kind.

### What is actually solid

Five compounds came back CLEAN in **both** runs, which is the only signal
robust to the query change:

**Midazolam, Doxorubicin, Epirubicin, Clonidine, Diclofenac.**

Two of those five are confirmed by curation rather than by screening -
midazolam (D-047) and doxorubicin (D-049) both produced usable curves. A
third, **epirubicin**, is an anthracycline with the same literature shape as
doxorubicin, so it is the strongest untried candidate.

### The fix, not yet applied

The precision failure has an obvious remedy: **require the compound to be the
paper's subject**, by matching its name in the title, or by requiring its
mention count to dominate other drug names in the text. Both impostors above
fail a title test instantly. The recall failure needs the looser query of v1
with the caption rule of v2 - the two fixes are independent and neither run
had both.

That is a third run. **I have not done it**, because two 30-minute runs have
already produced a number I would not defend, and the next one should be
judged worth it rather than assumed so.

### The honest alternative

Screening by literature search is a proxy for the question. The direct answer
is to attempt curation on a sample - say the five above plus five at random
from the queue - and report the fraction that yields a usable curve, with the
40 minutes each that D-047 measured. **Ten compounds is about seven hours and
gives a yield estimate with a real denominator**, against a screen that has
so far disagreed with itself twice.

### For the report

Nothing here weakens the project; it bounds a claim. The evaluation set's
size is **not yet known**, and the write-up should say how many curves it
actually contains rather than how many compounds were "available". D-046's
top-40 table should carry a line saying its score measures reachable
literature, not usable literature, with this entry as the reference.

---

## D-053 · Three screens, three answers: stop screening and curate a sample
**Date** 2026-12-22 · **Status** accepted · **By** P1
· Closes the question opened in D-051 and left open in D-052

I screened the ranked 40 a third time, with the fix D-052 named. It worked
where it was aimed, agreement improved, and **it still does not converge.**
That is now enough evidence to stop.

| | CLEAN | ALL FLAGGED | NO PAPER |
|---|---|---|---|
| v1, route required in caption | 10 | 25 | 5 |
| v2, route required of the paper | 8 | 7 | 25 |
| **v3, loose search + subject test** | **14** | 17 | 9 |

| pair | agreement |
|---|---|
| v1 vs v2 | 30% |
| v2 vs v3 | 42% |
| **v1 vs v3** | **50%** |

**Four compounds are CLEAN in all three runs: midazolam, doxorubicin,
clonidine, diclofenac.** Everything else depends on which screen you ran.

### The fix did work

The subject test - does the paper's *title* name the compound - killed both
impostors D-052 found. Methotrexate went CLEAN → ALL FLAGGED as the abatacept
study was rejected; sildenafil likewise, losing the edaravone interaction
paper. Epirubicin flipped the other way, CLEAN → ALL FLAGGED, and **v3 is
right**: PMC3907813 is a rectal suppository study in rats, so v1 and v2 were
both wrong to pass it.

So each run's fix is a genuine improvement, and the answer still moves.

### And it exposed the next failure mode

Phenytoin went NO PAPER → CLEAN on PMC9322346, *"The Impact of CYP2C9*11
Allelic Variant on the Pharmacokinetics of Phenytoin and (S)-Warfarin"*. The
paper really is about phenytoin, so the subject test passed **correctly**.
The figure that reached the curator plots **warfarin**.

**A paper-level subject test cannot police figure-level subject.** Any
interaction, combination or metabolite study carries figures for every
compound in it. Fixed in `figures_from_xml(..., drug=...)`, with three tests
including this exact case - but that fix is **unvalidated at scale**, and a
fourth run would only tell us whether a fifth is needed.

### The decision

**Stop screening. Measure the yield by curating.** Each round of this has
cost thirty minutes and produced a different number plus one new failure
mode; there is no reason to think the fourth breaks the pattern. The direct
measurement was always available:

- Curate the **four robust compounds** first. Two are done (D-047, D-049),
  so that is about 80 minutes for clonidine and diclofenac.
- Then **six drawn at random** from the remaining queue, which is the part
  that gives the estimate a denominator that is not self-selected.
- At D-047's measured 40 minutes each, the whole sample is **about six
  hours** and yields a fraction with a real confidence interval.

Ten attempts is a small sample and will not distinguish 50% yield from 70%.
It will distinguish 30% from 80%, which is the decision actually facing the
project: whether the evaluation set can reach a usable size at all.

### What to keep

The tooling is better for this even though the number is not: the subject
test, the figure-level drug test, and the four-question screen each catch a
class of error that cost real time when it was found by hand. **Use them per
compound as you curate**, which is what they are reliable at. What they
cannot do is produce a trustworthy population estimate, and nothing in the
report should quote one.

### For the report

Unchanged from D-052 and worth repeating: state how many curves the
evaluation set **contains**. D-046's table measures reachable literature,
which three runs have now shown is a poor proxy for usable literature.

---

## D-054 · Diclofenac and clonidine: the axis decides what you can measure
**Date** 2026-12-22 · **Status** accepted · **By** P1

The two compounds that were CLEAN in all three screens of D-053. One is
half-usable, one is not usable at all, and the reasons are both new.

### Clonidine: rejected, and the screen missed it

PMC7373711 passed every check I had. It is human, conventional, adult, and
its figure is real observed data. It is also **600-1800 µg per DAY by
continuous infusion with loading doses, followed for 192 hours, plotted per
patient.** Our simulator is single-dose; no single-dose curve exists in
there to take.

**Dosing schedule was the fifth disqualifier and it was not in the screen.**
Now it is: a rule for continuous infusion, loading and maintenance doses,
steady state and repeated dosing. It fires on clonidine with **42
substantive hits** and would have rejected it before the figure was ever
fetched. Diclofenac raises 1 hit and doxorubicin 2, both incidental, so the
count-weighting separates them cleanly. Two tests.

### Diclofenac: the first quantified limit on digitising

`data/profiles/PILOT_diclofenac.csv`, 11 points, from Leuratti 2019
*Eur J Drug Metab Pharmacokinet* 44:681, PMC6746683 - **75 mg as a 5-second
IV bolus in healthy volunteers**, the cleanest design curated so far, and
the paper reports every parameter. Weight 67.52 kg from its own Table 1, so
1.111 mg/kg.

| parameter | paper | digitised | error |
|---|---|---|---|
| **Cmax** | 17 712.5 | 17 800 | **+0.5%** |
| AUC(0-t) | 5383.8 | 3730.8 | **-30.7%** |
| AUC(0-inf) | 5409.8 | 3832.8 | -29.2% |
| **t-half** | **1.30 h** | **0.47 h** | **-63.7%** |

Cmax is near-perfect. Everything derived from the tail is badly wrong, and
the cause is the **y-axis**:

| | doxorubicin (D-049) | diclofenac |
|---|---|---|
| axis | **semi-log** | **linear** |
| Cmax | +5.1% | +0.5% |
| AUC | -6.3% | **-30.7%** |
| t-half | -9.7% | **-63.7%** |

On a linear axis scaled to a 17 712 peak, every concentration below about
500 ng/mL sits within a few pixels of zero. The terminal phase is not hard
to read, it is **not present in the image**. The paper has no semi-log
version - its Figure 2 is linear too - so this cannot be recovered by
re-reading.

**New rule, added to D-050's standard: a linear-axis figure yields Cmax and
nothing else.** Check the axis before digitising. Semi-log is not a
preference, it is a requirement for AUC and half-life.

The file is kept as a PILOT with that limit recorded, because the Cmax is
genuinely good and the early curve is accurate.

### What this does to the evaluation

`evaluate.py:44` derives observed AUC from the digitised curve by
trapezoid. A **-31% systematic** bias is worse for coverage than random
error of the same size, because it moves every affected compound the same
way. In D-050's units it is 0.117 log10, about 12% of the 90% half-width -
survivable, but it is a bias we would be choosing.

**Proposal, for both leads.** Where a paper reports AUC and Cmax - and most
PK papers do, diclofenac to four significant figures - **record the reported
values and use those as the observed endpoints** rather than deriving them
from a picture of the data. It is more accurate, it is far faster, and I-1
already says we calibrate on the reported endpoint. The curve would still be
curated where available, for showing shape.

This is a **§6 schema question** - `profiles.csv` has no column for a
reported endpoint, and `evaluate.py` would need to prefer it - so it is not
mine to change alone. It is the single highest-value open decision in Track
B.

### Yield, as actually observed

Five compounds attempted: **midazolam and doxorubicin usable, diclofenac
Cmax-only, methotrexate and clonidine rejected.** That is the small-sample
evidence D-053 asked for, and it is consistent with a usable fraction near
half - but five is five, and the sample is top-of-queue rather than random.

---

## D-055 · Harvesting reported endpoints beats digitising, where it applies
**Date** 2026-12-22 · **Status** prototype, decision open · **By** P1
· Prototype of the proposal in D-054

`scripts/23_harvest_endpoints.py` reads the PK parameters a paper
**reports**, instead of recovering them from a picture of its data. Tested
against the three compounds curated so far.

### The comparison

| compound | parameter | digitised | **reported** | digitising error |
|---|---|---|---|---|
| Doxorubicin | Cmax | 2700 | **2570** | +5.1% |
| Doxorubicin | AUC(0-t) | 2099 | **2240** | -6.3% |
| Diclofenac | Cmax | 17 800 | **17 712.5** | +0.5% |
| Diclofenac | AUC(0-t) | 3730.8 | **5383.8** | **-30.7%** |
| Diclofenac | t-half | 0.47 h | **1.30 h** | **-63.7%** |

The reported values carry **no digitisation error at all**, and they arrive
with the dispersion attached - diclofenac as mean ± SD, doxorubicin as a
geometric mean with CV% - which the figure does not give and which D-050
had to reconstruct by hand.

**Diclofenac is rescued by this.** Its figure has a linear axis, so its AUC
and half-life were unusable (D-054); its table has both, exactly.

### Coverage: two of three

- **Doxorubicin**, PMC6997100 - full table, four treatment arms.
- **Diclofenac**, PMC6746683 - full table, to four significant figures.
- **Midazolam**, PMC1853074 - **nothing usable**. Vossen 2007 is a PBPK
  modelling paper; its tables hold fitted model parameters, not observed
  endpoints. Its semi-log figure remains the only source, and digitising it
  was sound.

So harvesting supplements digitising rather than replacing it. The figure
is still needed for curve shape, and for papers that report no table.

### What it does NOT rescue

Methotrexate and clonidine stay rejected. Their papers' numbers are real;
the problem is that **high-dose paediatric protocols and multi-day
continuous infusions are the wrong experiment**, not that we read them
badly. No amount of extraction accuracy fixes a design mismatch, and it
would be a mistake to let a tidy table make an unusable study look usable.

### It presents; it does not choose

A PK table has several columns - arms, formulations, dose levels, with and
without a co-drug - and choosing silently is how the screening runs
produced confident errors (D-052, D-053). So the tool prints every column
with its heading and stops.

One bug found while building it, of exactly that class: JATS header rows
may or may not carry a leading stub cell, and dropping the first heading
unconditionally **shifted doxorubicin's columns by one**, attributing the
drug-alone numbers to the combination arm. `align()` now reconciles the
counts and reports `?` rather than guessing when it cannot - which is what
it does on the midazolam paper, correctly. Eight tests, three of them on
alignment alone.

### Open, and it belongs to both leads

Using this needs a **§6 schema change**: `profiles.csv` has no column for a
reported endpoint, and `evaluate.py:44` currently derives observed AUC from
the curve by trapezoid with no way to prefer a reported value. Sketch:

```
data/profiles/endpoints.csv
    inchikey, name, auc_ng_h_ml, cmax_ng_ml, dose_mg_kg,
    n_subjects, dispersion, source
```

kept beside `profiles.csv` rather than inside it, so a curve and an
endpoint stay separable and the harness's existing checks are untouched.

**Recommendation:** harvest the endpoint wherever the paper reports one,
digitise the curve only for shape or when there is no table, and record
both. It is faster, it is more accurate, and I-1 already calibrates on the
reported endpoint, so it is the closer match to what we actually claim.

---

## D-056 · PROPOSED: record reported endpoints beside the curves
**Date** 2026-12-22 · **Status** accepted (both leads) · **By** P1
· **P2 sign-off: Approved by Divya (P2), 26 Dec 2026**

A §6 change, so it is not mine to make alone. Drafted as working code so it
can be reviewed rather than imagined. **Nothing in the project reads it**:
`evaluate.py` is untouched and no existing behaviour changes.

### Why

D-054 measured the cost of deriving an endpoint from a digitised figure. On
diclofenac, where the paper reports everything and the figure has a linear
y-axis:

| | digitised | reported | |
|---|---|---|---|
| Cmax | 17 800 | 17 712.5 | +0.5% |
| **AUC(0-inf)** | **3730.8** | **5409.8** | **-31%** |
| t-half | 0.47 h | 1.30 h | -64% |

The reported value has no digitisation error, carries its own dispersion,
and **I-1 already calibrates on the reported endpoint** - so it is the
closer match to what the project claims, not merely the cheaper one.

### The addition to §6

```
data/profiles/endpoints.csv
    inchikey, name, auc_ng_h_ml, auc_basis, cmax_ng_ml,
    dose_mg_kg, n_subjects, dispersion, source
```

Beside `profiles.csv`, not inside it. A curve and an endpoint are different
measurements of one study; keeping them separate leaves the existing harness
and its 186 tests untouched, and lets a compound have either, both or
neither.

`auc_basis` is the column that earns its place: **`0-inf` and `0-tlast` are
different quantities**, and a file that mixes them silently is worse than one
that is empty. The validator rejects any other value, and warns on `0-tlast`
that the simulation must be truncated the same way.

### The change to evaluate.py - NOT applied

`trapezoid_auc` currently has **no callers**; the evaluation that would
consume profiles.csv is unwritten. So this costs nothing now and is awkward
later, which is the argument for deciding it today. The proposal is not to
modify `trapezoid_auc` at all, but for the evaluation to call:

```python
observed_auc(inchikey, endpoints, profile) -> (value, provenance)
    # prefers the reported endpoint; falls back to the trapezoid
    # returns provenance so the results table can say which was used
```

**Provenance is returned, not optional.** A number whose origin is not
recorded is not a measurement, and a results table mixing reported and
digitised AUCs without saying which is which would be indefensible under
review.

### What is implemented and tested

`src/mol2pat/endpoints.py`, `scripts/07_check_endpoints.py`, 19 tests.

Hard errors: missing inchikey, basis or source; an `auc_basis` that is
neither kind; a non-positive measurement; a duplicate compound; **and I-3,
a compound that also sits in train or calib**, exactly as for curves.

Soft warnings: a reported AUC far from `Dose/CL`; a truncated basis; a
missing subject count.

**The `Dose/CL` check has real teeth, and it is sharper than the Cmax
check.** `AUC = Dose/CL` is exact for any linear model whatever its
compartment count, so unlike Cmax a gap here cannot be shrugged off as
distribution - which is why its band is 10x rather than T-B's 30x. Run on
the two compounds curated:

| compound | reported AUC | Dose/CL from the frozen split | ratio |
|---|---|---|---|
| **Diclofenac** | 5410 | 5290 | **1.02** |
| Doxorubicin | 2580 | 1996 | 1.29 |

Diclofenac agrees with our frozen clearance **to 2%**. That is a real
cross-validation: an independently reported endpoint and a Lombardo
parameter, arrived at separately, landing on the same number. Doxorubicin's
29% is ordinary between-study variation and is well inside the band.

`data/profiles/PILOT_endpoints.csv` holds both rows and passes clean.

### What it does not do

It does not rescue a badly designed study. Methotrexate and clonidine stay
rejected on dose regime and schedule; a tidy table must not make an
unusable experiment look usable. It also does not replace curation -
midazolam's paper reports no observed endpoints at all, so its curve
remains the only source.

### For P2

The message is in `notes/D-048-D-056-NOTE.md`. The question is narrow: **may `endpoints.csv` join §6, and should the
evaluation prefer a reported endpoint over one derived from a figure?**
Everything needed to judge it is in the repository and green.

## D-057 · The agent discriminates once widths vary, and the spread was never ruled out
**Date** 2026-12-25 · **Status** accepted (both leads) · **By** P1 · code at `01ca532`
· Takes D-048 under the TASKS.md takeover rule. **P2 sign-off: Approved by Divya (P2), 29 Dec 2026**

D-048 said `rank_compounds` declines 183 of 183 because one shared width
makes every threshold all-or-none, and listed "no usable difficulty
estimate" as open. The first half stands. The second does not: D-030
measured nearest-neighbour Tanimoto at -0.00 and the ensemble spread at
**+0.31**, and D-029 already normalises by it. Re-measured today on the split
of record: Spearman of spread against error is +0.31 (clearance) and +0.43
(VDss) on test, but only +0.12 and +0.34 on calib, so it is a weak estimate.

**Added (additive, no existing signature changed):**
`conformal.normalised_halfwidth()`, `agent.calibrate_max_width()`,
`agent.selective_summary()`, `scripts/24_agent_discrimination.py`.

**Measured** (threshold set on calib as an accept budget, applied to test):

| target | budget | accepted | error kept | error declined |
|---|---|---|---|---|
| clearance | 50% | 117/183 | 0.350 | 0.473 |
| VDss | 50% | 86/183 | 0.236 | 0.443 |

The budget is set on calib and the realised test fraction differs (34% for a
25% budget on clearance), which is stated, not corrected.

**Not claimed.** Coverage inside the accepted group (0.91 clearance) is
measured, not promised (T-7). The false-accept rate on out-of-domain
compounds is still unmeasured: D-030 leaves "out of domain" with no
operational definition. `MAX_USABLE_LOG10_WIDTH = 0.7` is left in place but
nothing fits under it; the budget threshold replaces it for this analysis.

**Consequence.** Rerun on a clean tree at `48dac6c`, and the table above is
what it produced, so these numbers are reportable. The agent is no longer
all-or-nothing: at a 50% accept budget it keeps 117 of 183 clearance
compounds at mean error 0.350 and declines the rest at 0.473, so the ranking
is doing real work.

**What this does NOT settle.** The spread is a weak estimate (+0.307 on
test, +0.12 on calib for clearance), the accepted group's coverage is
measured and not promised (T-7), and the false-accept rate still has no
operational definition of out-of-domain. The §6 change was ratified when
P2 signed it on 29 Dec.

---

## D-058 · The screen rewarded the word "intravenous", not the route, and the candidate list was never route-aware
**Date** 2026-12-25 · **Status** measured · **By** P1 · code at HEAD of this commit

Curation resumed against the nine compounds the v3 screen called CLEAN and
had not yet been tried. **None of the nine is usable. The yield from a CLEAN
verdict is 0 of 9.**

| Drug | Paper | Why it fails |
|---|---|---|
| Diazepam | PMC7154760 | intranasal / oral / rectal; no IV arm at all |
| Tedizolid | PMC6025247 | figure is PK parameter ratios, not a curve |
| Delafloxacin | PMC7511281 | a review of pneumonia epidemiology |
| Estradiol | PMC13281669 | oral fixed-dose combination, bioequivalence |
| Isoniazide | PMC7719366 | the paper is about doravirine and rifapentine |
| Lamivudine | PMC7028125 | oral bioequivalence |
| Amlodipine | PMC5857156 | oral bioequivalence |
| Apomorphine | PMC11075157 | subcutaneous |
| Carvedilol | PMC4468955 | oral sustained-release |

**Two independent causes, and neither is the screen being careless.**

**1. The screen checked for the WORD.** `GOOD["iv"]` counts
`intravenous|i.v.|infusion|bolus` anywhere in the text. Every one of the
nine says it somewhere - in a background paragraph, in a reference, as a
comparator from the literature - and not one gives the drug that way. Five
disqualifiers existed (species, formulation, dose regime, dosing schedule,
population) and route was not among them, because route was supposed to be
handled by the PubMed query. It is not: the query is deliberately loose
(D-052 measured that narrowing it cost two thirds of the queue), so route
has to be decided from the full text, which is where the other five live.

**2. The ranked list scored reachability, not the drug.** D-046 ranked by
paper counts. Amlodipine, carvedilol, estradiol, lamivudine and isoniazide
are **oral drugs**; they will never have an IV study, and no amount of
screening will find one. Measured across all 86 candidates with an
IV-requiring query: **42 have zero IV pharmacokinetic papers in PMC.** Half
the queue was never reachable.

**Added.** `route_flag()` in `scripts/21_screen_profile_paper.py`, a sixth
disqualifier. It is comparative, not a keyword hit: it counts the paper's own
administration language - "administered intravenously", "infused over",
against "administered orally", "tablets", "subcutaneously" - and flags a
paper when the non-IV count exceeds **twice** the IV count.

**Why a margin and not a majority.** A bare majority rejected the midazolam
paper we actually curated from: Vossen 2007 models IV and oral side by
side, 11 non-IV against 7 IV. A false reject costs more than a false flag
here, because the usable pool is tiny and a person reads the flag and can
overrule it. On the ten papers of record - the three curated and seven
rejected above - the margin rule is **10 of 10**. Ten papers is a prior, not
a measurement.

**Measured and NOT adopted.** An IV-requiring PubMed query cuts diazepam from
5645 hits to 7 and does surface genuine IV studies. It is not adopted
because those studies are overwhelmingly pre-2000, and old PMC records are
abstract-only: PMC245484, "Intravenous and oral zidovudine pharmacokinetics",
is 7.6 KB with no body. This reproduces D-052 from the other direction -
precision in the query buys papers we cannot read.

**Consequence.**

1. `data/profiles/CURATION_RANKED_IV.csv` replaces the old ranking as the
   queue. It carries the IV paper count and a status per compound. **27
   compounds remain untried with at least one IV paper**, the best having 7.
2. **A CLEAN verdict is a shortlist, not a result.** It means no
   disqualifier fired on the text, never that a usable curve exists.
3. **Twenty curves from this source is no longer a safe plan.** Three are
   curated, 42 of 86 candidates are unreachable, and the untried remainder
   is thin. D-056's endpoint route matters more than it did this morning: a
   paper that *reports* AUC and Cmax in its own table needs no readable
   figure, and reaches studies whose figures we cannot use.

---

## D-059 · Twelve more compounds, 72 papers, no curve; and a route belongs to a drug, not to a paper
**Date** 2026-12-25 · **Status** measured · **By** P1 · code at HEAD of this commit

Curation continued against the twelve highest compounds in
`CURATION_RANKED_IV.csv` that had at least one IV paper and had not been
tried. **72 papers screened, 0 usable curves.**

The twelve, by IV-paper count: Zidovudine 7, Nifedipine 5, Daunorubicin 3,
Nicardipine 3, Cannabidiol 3, Nitrendipine 3, Fosphenytoin 3, Felodipine 2,
Tegafur 2, Nimodipine 2, Idarubicin 2, Sumatriptan 2. Clevidipine was not
among them. (Names added 29 Dec; the original entry gave only the count,
which left the twelfth ambiguous for anyone reconciling the worklist.)

| Where a paper died | n |
|---|---:|
| title is not about this drug | 36 |
| route is not IV | 17 |
| species, schedule, population or formulation | 18 |
| survived the screen, rejected by hand | 1 |
| **usable** | **0** |

**The first run of this sweep was wrong and is not the result above.** It
cached `scripts/21_screen_profile_paper.py`'s `fetch()`, which strips every
tag, and then passed that text to `is_subject()` and to a `<caption>` regex,
both of which need the XML. Every title came back empty, so all 72 papers
were rejected as "not the subject" and the run reported 0 survivors for a
reason that was an artefact. Re-run against raw XML, 1 paper survives the
automated screen. The funnel above is the corrected one. `is_subject()` was
then checked for over-rejection and has none: no paper whose title names the
drug is rejected by it.

**The one survivor exposed the real defect.** PMC6348461 passed every check
and is unusable: *"intravenous placebo and subcutaneous sumatriptan 12 mg …
intravenous erenumab 140 mg and subcutaneous sumatriptan"*. The paper is
full of IV language, all of it belonging to erenumab and the placebo, and
the drug we wanted went in subcutaneously.

`route_flag()` counts routes across a whole paper, which is right for a
single-drug study and wrong for a combination one. **This is D-053's bug one
level up** — there, a paper genuinely about phenytoin carried a figure
plotting warfarin, and the fix was `caption_names_drug()`. A paper-level
property is not a drug-level one, and this project has now been bitten by
that twice.

**Added.** `route_for_drug(text, drug)`, which counts route words only
within 25 characters of a mention of the drug. Measured on four papers: 18,
25 and 30 separate them, 40 does not, because at 40 sumatriptan reaches the
erenumab arm's "intravenous".

**It is advisory and deliberately not wired into `screen()`.** On those four
papers the sumatriptan margin is one hit, 5 against 6. A rule that close is
worth reading, not worth obeying: it prints both counts and the curator
reads the Methods. `route_flag()` keeps the rejecting.

**Consequence.** Three curated curves stand. Fifteen compounds remain untried
with at least one IV paper, and nothing in this sweep suggests they are
richer than the twelve just worked. **Across D-058 and D-059 the measured
yield is 0 usable curves from 21 compounds and 81 papers.** The three we hold
were found before either screen existed, which is itself evidence that the
open-access pool was thin from the start rather than badly searched.

---

## D-060 · The endpoint route does not widen the pool, and the figure was never the constraint
**Date** 2026-12-25 · **Status** measured · **By** P1 · code at HEAD of this commit

The argument for endpoints (D-056) was that a paper can report AUC in a table
even when its figure is unusable, so dropping the figure requirement should
reach papers curation cannot. **Measured on the same 14 compounds: it reaches
none.**

An endpoint-oriented query was used in place of the figure-oriented one -
`"pharmacokinetic parameters" AND (AUC OR "area under the")` instead of
`"plasma concentration"` - and every surviving paper was passed to the
harvester.

| Where papers died | n |
|---|---:|
| title is not about this drug | 79 |
| route is not IV (paper level) | 17 |
| species, population, formulation, schedule | 15 |
| the drug's own route is not IV (D-059) | 1 |
| **survived but had no AUC table** | **0** |
| **usable** | **0** |

**The fifth row is the finding.** Not one paper that passed the screens
lacked an AUC table. The figure requirement was never what was blocking
curation, so removing it changes nothing. What blocks it is upstream: the
paper is about a different compound, or dosed by another route, or
preclinical, liposomal, paediatric, or multi-dose.

The 79 were checked rather than assumed, after the first version of D-059's
sweep reported a zero that was my own harness bug. No title parsed empty and
no rejected paper's title names its drug: the rejections are real, and they
are what D-052's deliberately loose query costs.

**What was built anyway, because it is worth having.** Every committed
endpoint had been read off a table by hand, and a transcription slip there is
invisible - the number is plausible, `07_check_endpoints.py` only tests it
against Dose/CL to a tolerance, and nothing else would ever disagree.
`scripts/27_verify_endpoints.py` goes back to the paper and pulls the named
cell from the named table. **All four committed numbers match exactly**:
diclofenac 5409.8 and 17712.5, doxorubicin 2580 and 2570.

Dose in mg/kg stays hand-derived and is deliberately not parsed. Papers give
75 mg or 75 mg/m2 and the conversion needs cohort weight or BSA from the
methods prose; a regex over prose is the exact failure this script exists to
catch, so the derivation stays in each row's `source` string.

**Midazolam cannot be upgraded.** Its paper (PMC1853074) reports no AUC - the
only clearances in it are PBPK model-fitted metabolic terms, CL(1OH) and
CL(Glu), not observed exposure. So midazolam stays a digitised curve, T-2
genuinely applies to it, and the n = 3 study's 1.59x is the right number
rather than a gap waiting to be closed.

**Consequence.** `endpoints.csv` stays PROPOSED at its contract path and
nothing reads it into an evaluation; D-056 still needs P2. This entry does
not change that, and nothing here is a reason to. What it removes is the hope
that the endpoint route was a way past D-058 and D-059 - it is not. The
curation bottleneck is the open-access IV single-dose adult pool itself.

---

## D-061 · A result is dirty when ITS OWN inputs are uncommitted, not when anything in the repo is
**Date** 2026-12-25 · **Status** adopted · **By** P1

`provenance()` ran `git status --porcelain -- .`, so a study was stamped
dirty when **any** file in the repository was uncommitted. The three-curve
study (D-?, `studies/three_curves/`) could not be stamped at all: the tree
held a frontend bundle and `scripts/25_build_frontend.py` mid-change, none of
which can reach a number in that study.

That is not a conservative rule, it is a broken one. On a four-person
repository someone is mid-change almost always, so the rule meant to make a
hash mean something would instead stop results existing - and the way out
would be to commit other people's unfinished work into a results commit,
which is exactly the mistake made in `a7eae98`.

**Changed.** `provenance(output_dir, depends_on=...)` takes the paths whose
state can change this result: its own script, `_report.py`, the package, the
split of record, the curated data, the model. The default is unchanged and
still checks the whole tree, so no existing caller is loosened by this.

**This is more precise, not weaker.** The hash still names the whole
snapshot. The flag now answers the question it was always meant to: is
anything that FEEDS this number uncommitted. A study that leaves a real input
out of its list makes the flag lie, so the list belongs in the script, in the
open, reviewed as carefully as the numbers. A test asserts that the
three-curve study at least names its own script, the package and the model,
since a study omitting its own code would report clean while being edited.

**Consequence.** `studies/three_curves/` is now stamped at a real commit.
Anyone adding a study either names its inputs or gets the whole-tree default;
both are honest, and the narrow one has to be argued for in the script.

---

## D-062 · The curves move to the contract path, and doxorubicin's infusion was never an assumption
**Date** 2026-12-28 · **Status** accepted · **By** P4

`data/profiles/profiles.csv` and `data/profiles/endpoints.csv` now exist at
the paths §6 names, holding the three curated curves and the two reported
endpoint rows that were living in `PILOT_*.csv`. `scripts/06_check_profiles.py`
and `scripts/07_check_endpoints.py` both pass on them with no errors, and
`scripts/27_verify_endpoints.py` re-reads all four endpoint numbers from their
source tables and matches.

### Doxorubicin's infusion duration is stated in the paper

**D-049's "Also noted" is wrong and this entry corrects it.** It records that
PMC6997100 "does not state the infusion duration, so `infusion_min` is an
assumption". The paper states it twice, and once specifically of the figure
we digitised:

> *"Mean doxorubicin concentration-time profiles following a **15-minute
> infusion** of 75 mg/m2 doxorubicin alone ... are presented in Figure 1A."*
> — section 3.2

> *"Times are relative to start of **15-minute IV infusion** of doxorubicin."*
> — Table 3, footnote d

So `infusion_min = 15.0` is read from the source, not guessed. Nothing
numerical changes - the committed value was already 15 - but one of the two
reasons doxorubicin was held back as a PILOT disappears, and a curve carrying
a stated dosing duration is a different kind of evidence from one carrying a
curator's guess. The claim had propagated into the data file's own `source`
column on all nine rows; both are fixed.

**Why it was worth re-reading rather than trusting the note.** An assumption
recorded in a `source` string is invisible afterwards: it reads exactly like a
fact, and nothing downstream can disagree with it. `infusion_min` feeds
`simulate()` and decides whether a compound has a bolus Cmax at all - it is
why midazolam and doxorubicin are left out of the Cmax column in
`studies/three_curves/`. A wrong duration there would have been wrong quietly.
This is D-060's argument for `27_verify_endpoints.py` applied to a field that
script does not cover.

### Two things found while checking, one of them open

**Open, for P4 and the leads: the dose is derived from the wrong cohort's
means.** The curve is Figure 1A's **Part A** doxorubicin-alone series, N = 23,
and the endpoint row is Part A's own Table 3 column. But `dose_mg_kg = 1.796`
comes from Table 1's **Overall** column, BSA 2.0 m2 and weight 83.5 kg, which
pools Parts A and B. Part A's own means are BSA 1.9 m2 and weight 81.6 kg,
giving **1.746 mg/kg, 2.9% lower**.

2.9% is small against a ~5% read accuracy and tiny against the conformal
half-width, but `AUC = Dose/CL`, so it biases the comparison by that much in
one direction, and the consistent choice is the cohort the data came from.
**Not changed here**, because it moves a number in `studies/three_curves/`
(doxorubicin's `fold_model` of 1.01) and a reported number is not P4's to
move alone. Recorded in the row's `source` so it cannot be lost.

**The figure and the table are different averages.** Figure 1A plots
*arithmetic* means; Table 3 reports *geometric* means with CV 24% and 47%. So
`profiles.csv` and `endpoints.csv` hold two different averages over the same
23 patients - which is exactly `PROFILES.md` §3c.5, met in practice rather
than in the abstract. Both are now labelled as what they are.

### What is recorded about each curve, and what is still wrong with it

Each row's `source` now carries its own limit, because the limit travels with
the data or it does not travel at all:

| compound | the limit that stands |
|---|---|
| Midazolam | subject count not stated and the primary source (Mandema) unread, so **trap T-D is unresolved**; a digitisation of a digitisation; the paper reports no AUC, so its observed endpoint is a trapezoid over 0-5 h and T-2 applies |
| Doxorubicin | sarcoma patients, not healthy adults (**trap T-C**); first point sits 33x above `Dose/VDss`, which is trap T-3 and expected; dose basis open, above |
| Diclofenac | **linear y-axis (D-054)**: Cmax and shape only. AUC off a trapezoid runs 31% low and the half-life 64% low, so AUC and Cmax must be taken from `endpoints.csv` |

`06_check_profiles.py` raises exactly two warnings, both of which are these:
doxorubicin's T-3 first point, which the checker itself says to keep, and
midazolam's missing subject count, which is real and unfixed.

**Consequence.** The headline coverage result can now be computed from the
contract paths rather than from three hard-coded `PILOT_*` filenames. It is
still **n = 3**, which measures nothing - `studies/three_curves/STUDY.md`
already says so and that does not change. `scripts/26_three_curves.py` and
`scripts/12_make_profiles_figure.py` still read the `PILOT_*` files, so the
pilots are kept rather than deleted; pointing them at `profiles.csv` would
regenerate a committed study and is a separate change.

---

## D-063 · Doxorubicin's dose comes from Part A, and its third digit is noise
**Date** 2026-12-29 · **Status** adopted · **By** P1, on P4's finding in D-062

**Changed.** `dose_mg_kg` for doxorubicin moves from **1.796 to 1.746** in
`profiles.csv`, `endpoints.csv` and `PILOT_doxorubicin.csv`.

D-062 found it and deliberately did not move it, because it moves a reported
number. That was the right call. Verified against the paper before changing,
rather than taken from the note - Table 1 of PMC6997100, read directly:

| | Part A (n = 25) | Overall (n = 49) |
|---|---:|---:|
| Weight, mean | **81.6 kg** | 83.5 kg |
| Body surface area, mean | **1.9 m2** | 2.0 m2 |

75 mg/m2 × 1.9 = 142.5 mg ÷ 81.6 kg = **1.746**; the committed value was
75 × 2.0 ÷ 83.5 = 1.796. The curve is Figure 1A's Part A doxorubicin-alone
series and the endpoint row is Part A's own Table 3 column, so Part A is the
cohort the data came from. `AUC = Dose/CL`, so the dose basis biases the
comparison in one direction; the consistent choice is this one.

### The correction is real but the precision is not, and that is the finding

**The paper prints BSA to two significant figures.** "1.9 m2" admits
1.85-1.95, which gives:

| BSA | dose |
|---|---:|
| 1.85 | 1.700 mg/kg |
| 1.90 | **1.746 mg/kg** |
| 1.95 | 1.792 mg/kg |

So the dose carries **±2.6% of irreducible uncertainty from rounding alone -
the same size as the 2.9% correction just made.** 1.796 falls just outside
that band, by 0.004, so the two bases are distinguishable, but only just.

**The honest number is 1.75 mg/kg.** Every data file now says so in its
`source`, in those words, because a dose recorded as 1.746 reads as though
the paper supplied three digits and it did not.

**PK consequence, stated for a team without pharmacology training.** Dose
enters `AUC = Dose/CL` linearly, so a ±2.6% dose uncertainty is a ±2.6% AUC
uncertainty, straight through. Against the 90% conformal half-width of 0.941
log10 - a factor of 8.7 - that is nothing, and **no coverage number moves.**
What it does limit is how precisely doxorubicin's agreement can be quoted:
`fold_model` is good to roughly ±3%, so it is "within a few percent", never
"1.01" as if the second decimal meant something.

**Also recorded:** Table 1's Part A demographics are **n = 25** while the PK
series is **N = 23**, so even these means are over a slightly different set of
patients than the curve. Nothing fixes that; it is written into the `source`.

**Consequence.** `studies/three_curves/` is regenerated, and doxorubicin's
`fold_model` moves with the dose. `06_check_profiles.py`,
`07_check_endpoints.py` and `27_verify_endpoints.py` all pass after the
change, with the same two pre-existing warnings D-062 lists. The frontend
bundle embeds the dose and needs `scripts/25_build_frontend.py` re-run; that
is P1's frontend work, flagged rather than rebuilt here.

---

## D-064 · Two of the three curve citations named the wrong first author
**Date** 2026-12-29 · **Status** adopted · **By** P1, on P2's finding

**Changed.** Across 60 places in 9 files, `Kuepfer 2007` becomes
**`Vossen 2007`** and `Chiorean 2020` becomes **`Villalobos 2020`**. The DOIs,
PMC IDs, journals, volumes and page numbers were all correct and are
unchanged; only the author names were wrong.

P2 found this while reading the three source figures (29 Dec,
`documents/notes/P2-PROFILES-VERIFICATION-NOTE.md`). Verified against the
papers' own `<contrib>` metadata before changing anything, not taken from
the note:

| cited | actual first author | co-authors |
|---|---|---|
| Kuepfer 2007 | **Vossen** | Sevestre, Niederalt, Jang, Willmann, Edginton |
| Chiorean 2020 | **Villalobos** | Mo, Agulnik, Pollack, Rushing, Singh, Van Tine, ... |
| Leuratti 2019 | **Leuratti** | correct already |

Neither "Kuepfer" nor "Chiorean" appears anywhere in its paper - not as a
co-author and not in the reference list. So these were not misattributed
later authors, which would be a venial slip in a reference list; they were
names belonging to neither paper. The PMC IDs are right, and they are the
papers whose figures were verified pixel by pixel in `28_verify_curves.py`,
so the identifiers were never in doubt. Only the names.

### Where it had already reached

`scripts/12_make_profiles_figure.py` prints the citation as a caption, so
`results/fig2_profiles.pdf` and `.png` carried a wrong attribution on their
face. That figure is built for the paper. It is regenerated here.

### Why no machine was ever going to catch this

`scripts/27_verify_endpoints.py` re-reads the endpoint numbers from the
papers' tables and `scripts/28_verify_curves.py` checks every curve point
against the ink in its figure. Both passed, and both would have passed just
as happily with any author name at all, because neither reads the front page.
A citation is not a measurement, and the checks that guard measurements do
not guard it.

This is the clearest argument yet for the human reading being mandatory
rather than a formality (the P2 task in `TASKS.md`). The pixel check narrowed
that reading from 35 numbers to a handful of judgements - and the single
largest error in the curated data was sitting in the part only a person was
ever going to look at.

### What P2 also settled, and what is still open

The same reading closed the two series choices `28_verify_curves.py` had
flagged as undecidable: diclofenac is the **5-second bolus arm** and
doxorubicin is **Part A, 75 mg/m2, doxorubicin-only**. P2 also observed that
at 4-5 h midazolam's experimental dots sit below the simulation line, which
independently explains why the marker re-read came back at 0.92-0.93x of the
committed values there: those two points were read toward the line.

Still open: confirming that 81.6 kg and BSA 1.9 m2 are Part A's column in
doxorubicin's Table 1 (the one number a model read rather than a script).

---

## D-065 · `coverage()` is implemented, and it delegates rather than restating
**Date** 2026-12-30 · **Status** adopted · **By** P4, inside P4's own module

**Decided.** `evaluate.coverage(lo, hi, observed)` exists. It calls
`conformal.empirical_coverage` instead of computing the fraction again.

**Why this needed no lead sign-off.** CLAUDE.md section 6 promises
`fold_error / gmfe / within_fold / coverage` from Track B and `evaluate.py`
defined the first three. Writing the fourth makes the code match the
handbook; it does not change the contract, and the four names, the file
paths and the columns above are untouched. The TASKS.md item presented two
ways out as equally the leads' call - implement, or amend section 6 to hand
coverage to `conformal.py` - but only the amendment is a section 6 change.
That one still needs both leads and is now moot unless they prefer it.

**Why delegate.** `conformal.py` already had
`empirical_coverage(lo, hi, observed)`, the exact arithmetic under another
name, and `scripts/09_check_coverage.py` has been reporting from it since
Track C's coverage work. A second implementation of the project's headline
number is the kind of thing that agrees for a month and then does not.
TASKS.md listed `coverage_curve` and the agent's inline counters as the
near-misses and missed this one; so did the first reading on 30 Dec. The
gap was never missing maths - it was a missing name in the module section 6
points at.

**Rejected.** (1) Reimplementing the fraction in `evaluate.py`: two sources
of truth. (2) Re-exporting the name with `coverage = empirical_coverage`:
hides where the function lives from anyone reading `evaluate.py`, and gives
nowhere to put the guard below. (3) Leaving it for the leads: the
implementing half was never theirs to unblock.

**The one behaviour that is not a pass-through.** A non-finite observation
is neither `>= lo` nor `<= hi`, so under the bare comparison it counts as
NOT covered and quietly lowers coverage. A missing observation is missing
data, not a miss. `coverage()` raises on it, and on an empty input or an
inverted interval. `test_the_guard_is_not_theoretical` pins the underlying
behaviour so the reason for the guard is checked, not just asserted.

**Consequence.** The headline Integration item - empirical coverage against
the measured profiles, reported separately from the population band (I-7) -
has a function to call. It is not done: the measurement still has to be run
and reported with its commit hash (section 8). The handover-checklist box
"interface contracts in the handbook match the code" stays unticked, since
this settles Track B's four names and nothing else in section 6 was checked.

**Also in the same commit.** `tests/test_evaluate.py` did not exist: the
Track B contract module had no tests at all, so `gmfe`, `within_fold`,
`fold_error`, `afe`, `trapezoid_auc` and `summarise` were unchecked while
the board's metrics box was ticked for them. 22 tests now, including one
that parses section 6's Track B line out of CLAUDE.md and fails if a name
there has no callable behind it - which is the fault this entry is about,
turned into a test. And `evaluate.py`'s header said `OWNER: P3`; D-016 and
section 5 both say P4. Corrected here. `simulate.py` says `OWNER: P4
(Track D)` and `conformal.py` says `OWNER: P4 (Track D)` where section 5
says P3 and P2 - left alone, not P4's modules, and part of the open leads'
item about section 6's track letters.

---

## D-066 · The profile count is n = 3, and D-017's open status is closed here
**Date** 2026-12-30 · **Status** the COUNT is agreed, the WORDING is not
· **Agreed by** both leads, 29 Dec 2026 · **Recorded** 30 Dec 2026 by P4

**n = 3.** Diclofenac, doxorubicin and midazolam, the three curves in
`data/profiles/profiles.csv`. No further curve is promised before March.

**Why this entry exists instead of another edit to D-017.**
[The note](notes/D-017-NOTE.md) section 5 says it in terms: "Whichever number
is chosen, it belongs in a new DECISIONS.md entry superseding D-017's open
status, with the reasoning - that file is append-only and D-017 stays as it
is." On 29 Dec P4 did the opposite and edited D-017's header in place, from
`Status OPEN · Decided by needs P1 and P4` to `accepted (both leads)`. The
content appended there is accurate and says n = 3; the shape was wrong, and
section 8's "append an entry" says the same thing the note does. **D-017's
header is left as it now stands rather than reverted**, because undoing an
in-place edit with a second in-place edit is the same fault twice. Its
remaining discrepancy - the entry said "needs P1 and P4", the board item says
"Both leads" - stays the leads' call, as that paragraph already records.

**What the measurement settled, before anyone voted.** The count was not
chosen from the options the note modelled; it was left as the only one
standing:

| | compounds | papers | usable curves |
|---|---:|---:|---:|
| D-058 | 9 | 9 | **0** |
| D-059 | 12 | 72 | **0** |
| D-060 (endpoint route, same 12) | 12 | — | **0** |
| **total** | **21** | **81** | **0** |

**What P1's addendum changed** (`cb2c5da`, 29 Dec). Section 3 of the note
modelled a 30-70% yield on 27 untried candidates and section 4 recommended
20-25 on that basis. **15 untried candidates remain, not 27**, and the
measured yield on the easiest twelve is zero, so the honest ceiling is
`3 + (yield × 15)` and 20-25 is unreachable for exactly the reason the note
gave for rejecting 40: adopting it schedules a miss. `CURATION_RANKED_IV.csv`
agrees independently - 3 curated plus 15 untried with an IV paper, a ceiling
of 18. What survives is section 4's framing, state the claim as
collapse-detection rather than calibration, which is where
`studies/three_curves/STUDY.md` landed on its own. Section 2's power
arithmetic is arithmetic and is unaffected. Section 4's point 4, which
recommends the endpoint route as a better use of P4's time, is the one line
to read differently: D-060 measured that route as spent.

**The chronology, because the scope of the agreement depends on it.** The
addendum was committed at 16:00 on 29 Dec and P2's `83232d6`, "P2 sign-off on
D-057 and agree D-017, D-028, D-030", at 18:48 the same day. The tick came
after the addendum existed, not before it, so the agreement is not one made
against a recommendation the measurements had already overtaken. P1's own
position is in [the other note](notes/D-057-D-017-D-028-D-030-NOTE.md)
item 2, and is labelled there as a recommendation rather than a ruling: "My
recommendation: the 183-compound coverage against Lombardo is the headline,
with the three curves as a sanity check". Which is a further reason the
wording below is not settled by this entry.

**What this does NOT settle, and nobody should read it as settling.**

1. **The wording of the paper's claim.** "Coverage validated against human
   profiles" would lead a reader to the three curves rather than the 183
   compounds. That sentence is the leads' to write.
2. **The note's own two sign-off boxes are still blank** - P1's target count
   line and P2's wording line, `documents/notes/D-017-NOTE.md` section 5. The
   board item above them was ticked by P2 in `83232d6`. P4 has not ticked
   either box and is not a party to them; this entry records the decision, it
   does not sign it.

**Rejected.** (1) 20-25 curves (D-017-NOTE section 4): unreachable on the
measured yield. (2) 40 (the original board floor): same, worse. (3) Curves
from outside open-access PMC: honest and still open, but a larger piece of
work than March allows - it is the live alternative, not a closed one.
(4) Leaving D-017 OPEN with the decision recorded only on the board: that is
the state this entry exists to end.

**Consequence.** The 15 untried compounds stay in the ranked queue and
TASKS.md keeps listing them; the curation box was ticked on 29 Dec as **done
at n = 3, not exhausted**. Re-open the count if the paper's claim changes or a
source outside open-access PMC opens up - with a measured yield of 0 from 21
compounds and 81 papers, either would be new information rather than more of
the same search. Coverage against three curves cannot estimate a 90% rate
(T-7 as well: the guarantee is marginal), so whatever the leads write must
not present n = 3 as validation of the interval's rate.
---

## D-067 · The headline measurement already existed; it now runs through the contract function
**Date** 2026-12-30 · **Status** adopted · **By** P4, in Track B's own study

**Found.** The Integration board's headline item - empirical coverage
against the measured profiles, reported separately from the population band
(I-7) - was not waiting on a measurement.
`scripts/26_three_curves.py` has reported interval membership for the three
curves at four nominal levels since 28 Dec: **3/3 inside at 95, 90, 80 and
70%**, 183 calibration residuals, all three compounds in the test split.
`studies/three_curves/STUDY.md` carries it under the heading "Interval
membership, and why it is not a coverage result". The box stayed unticked
while the number existed - the mirror image of `coverage()`, where the box
was ticked while the function did not.

**This corrects D-065.** That entry's consequence paragraph said the
headline item "is not done: the measurement still has to be run and reported
with its commit hash". The first half was wrong: it had been run and
stamped. D-065 is left as it stands, per the rule argued in D-066 - this
entry is the correction, not an edit to that one.

**Changed, and it is small.** (1) The study counted membership with its own
inline `lo <= obs <= hi` loop, a third copy of the arithmetic after
`conformal.empirical_coverage` and `evaluate.coverage`. It now calls
`evaluate.coverage`, the name section 6 promises, in log10 space - the same
test as comparing the observation to `10**(log10(pred) +/- q)` without the
round trip. **`comparison.csv` came back byte-identical**, so no number
moved; the only change to `STUDY.md` is the new paragraph and the
provenance stamp. (2) The I-7 half of the board item was being met by
omission: the page carried no population band and said nothing to that
effect, so a reader had no way to tell these intervals were not one. It now
says so, naming the 30% CV assumption and T-5.

**What is NOT claimed.** n = 3 is not a coverage rate, and the study has
always refused to call it one: three inside a 90% interval have an exact
binomial 95% interval of roughly 29-100%, consistent with a calibrated band
and with a broken one. It neither confirms nor challenges the 91.8% on 183
compounds. The box is ticked for the measurement existing and being
correctly framed, not for a rate.

**One number to read with care.** Midazolam's AUC truth is a trapezoid over
the digitised curve, not a figure from the paper, so its membership rests on
the digitisation and on the T-2 truncation that the study applies to the
prediction to match it. Only doxorubicin and diclofenac have paper-reported
AUC(0->inf). An earlier reading of this work, on 30 Dec, said the
measurement was therefore limited to n = 2; that was wrong about the study,
which includes midazolam on a truncated basis and says so.

**Consequence.** Three tests in `tests/test_three_curves.py` hold it: the
study must import `evaluate.coverage` rather than reimplement the count, the
log-space test must agree with the round trip, and `STUDY.md` must carry the
I-7 sentence. Suite 310 passed, 7 skipped.
---

## D-068 · D-060's "14 compounds" is a slip; the set was the same twelve
**Date** 2026-12-31 · **Status** measured · **By** P1 · code at HEAD of this commit

D-060 reads *"Measured on the same 14 compounds: it reaches none."* The count
is wrong and the word "same" is right: the endpoint-oriented sweep covered
**the same twelve compounds as D-059**, not fourteen. Raised by P4 on PR #16
and confirmed here against the data rather than by re-reading the prose.

**What settles it is the worklist, not the wording.**
`data/profiles/CURATION_RANKED_IV.csv` holds exactly twelve rows with status
`worked`, and every one of them reads `worked: no usable curve (D-059 and
D-060)`. Both sweeps are recorded against one set of twelve, in the file that
tracks what was tried:

Zidovudine, Nifedipine, Daunorubicin, Nicardipine, Cannabidiol, Nitrendipine,
Fosphenytoin, Felodipine, Tegafur, Nimodipine, Idarubicin, Sumatriptan.

That is identical to the twelve D-059 names - nothing in either list is absent
from the other - and no thirteenth or fourteenth compound anywhere in the
repository carries a D-060 verdict.

**Why this was worth settling rather than leaving.** The two readings are not
equally harmless. If 14 were the real count, then "the same" would be the
error instead, and two compounds would hold an endpoint-route result that no
entry, no worklist row and no table records - a measurement with no
provenance. The headline it feeds, **0 usable curves from 21 compounds and 81
papers** (9 from D-058 plus 12 from D-059), is quoted in 14 places across 7
files, D-066 and the published page among them. Those stay correct either
way: 21 and 81 never depended on D-060's count, because D-060 re-screened an
existing set and added no compounds. Its own funnel is unaffected - 79 + 17 +
15 + 1 = 112 papers, 0 usable.

**The original sentence stays as written.** DECISIONS.md is append-only, so
the entry is not edited in place. This entry is the correction, and D-060 is
read together with it.

**Consequence.** An entry reporting a sweep names its compounds, as D-059 does
and D-060 does not. A bare count cannot be reconciled against anything later,
which is exactly how this one went unnoticed for six days.

---

## D-069 · D-010's AUC target is the superseded figure; the endpoint target is 43%, not 60%
**Date** 2026-12-31 · **Status** adopted 31 Dec by P1 (D-074) · **By** P1 · **By** P1 · **awaiting P2 sign-off**

D-010 sets the project's target accuracy and reads:

> Clearance R² around 0.5, VDss around 0.6, **AUC roughly 60% within 2-fold.**

**The clearance and VDss targets are right and stay.** Jia's Table 2, quoted
verbatim in D-042, gives CL 0.48 and VDss 0.60, which is what D-010 rounds to.

**The AUC target is wrong.** D-042 verified against the publisher PDF that
Jia's endpoint accuracy is:

> "mean simulations predicted 43% of the AUC and 39% of the Cmax within a
> 2-fold error, and 80% of the AUC and 82% of the Cmax within a 5-fold error"

So the target should read **AUC 43% within 2-fold and 80% within 5-fold, Cmax
39% and 82%**. The 60-65% that D-010 rounds to 60% came from merging a
parameter with an endpoint: 64% and 62% are the CL and VDss *parameter*
within-2-fold accuracies from Table 2, not AUC's.

**D-042 fixed the handbook and left the decision.** Its section 4 is titled "A
correction to §4", and CLAUDE.md section 4 has carried the right figures since
21 Dec, with the parameter-versus-endpoint trap spelled out. Nobody went back
to D-010, which states the target the project is held to. For ten days the
handbook and the decision that set the target have disagreed, and the decision
is the one a reader treats as binding.

**Why this one is worse than a stale number.** A 60% AUC target sounds
reachable, and 43% is the published ceiling. Anyone planning against D-010 -
or reporting against it at a review - would conclude the project is
underperforming on its headline endpoint when it is in fact at the ceiling the
literature reports, and would go looking for an architecture fix that section 4
exists to forbid. The wrong number here does not just misinform; it points at
the wrong work.

Found while ticking the handover checklist's "target metrics agreed and written
down" box, which is what sent a reader to D-010 in the first place. It is the
same shape as the D-060 slip in D-068: an entry holding a figure corrected
elsewhere, with nothing in it pointing at the correction.

**D-010's text stays as written**, under the append-only rule. This entry is the
correction and the two are read together.

**This needs P2.** D-010 is minuted as *Decided by P1, P2* - the only target
entry agreed by both leads. Restating one of its numbers is a change to a joint
decision, so it is proposed here rather than applied, and the status line stays
`awaiting P2 sign-off` until Divya has agreed it. The figures above are not in
question; what needs agreeing is that the target of record moves to them.

**Consequence.** When a verification entry corrects a document, it names every
entry carrying the old figure, not only the handbook. D-042 corrected §4 and
stopped, which is how this survived ten days and two reviews of the board.

---

## D-070 · The 30% population CV is bounded by our own data, and stays 30%
**Date** 2026-12-31 · **Status** measured · **By** P1 (Track D work, owner P3)

T-5 and I-7 both flagged the virtual-patient band's 30% CV as *stated, not
measured* — the last unjustified number in a figure we report. It is now
bounded by measurement, and it does not move.

**The band's CV is on CL and VDss; the papers print dispersion on AUC and Cmax.
Those are the same quantity, exactly.** Not approximately:

> `AUC = Dose/CL` and `Cmax = Dose/VDss`. If `X ~ lognormal(mu, sigma)` then
> `1/X ~ lognormal(-mu, sigma)`, and `CV = sqrt(exp(sigma**2) - 1)` depends on
> `sigma` alone. So **CV(AUC) = CV(CL)** and **CV(Cmax) = CV(VDss)**.

This is what makes the dispersion column usable at all, so it is tested rather
than asserted — `test_cv_survives_the_reciprocal_which_is_why_auc_measures_clearance`
fails if it ever stops holding.

**Measured, from the two curated endpoints whose papers print dispersion:**

| Compound | n | CV(CL) | CV(VDss) | as printed |
|---|---:|---:|---:|---|
| Diclofenac | 8 | **18.8%** | **18.7%** | SD 1017.54 (AUC), 3315.95 (Cmax), over means 5409.8 and 17712.5 |
| Doxorubicin | 23 | **24%** | **47%** | geometric mean with CV 24% (AUC) and 47% (Cmax) |

**So 30% is conservative on clearance** — wider than either observation — **and
mid-range on VDss**, which spans 18.7 to 47.

**It is not narrowed, and the reason is the direction of the error.** A
population band that is too wide overstates how much patients differ; one that
is too narrow understates it, and understating between-patient spread is how a
dose looks safer than it is. With n = 2 compounds, conservative is the only
defensible choice. Narrowing to the observed 19-24% on CL would be fitting an
assumption to two drugs.

**What this does not establish.** The board item asked for a value *per drug
class* as one option. Two compounds cannot give that: both are ones we happened
to curate curves for, which is not a random sample of drugs, and real CV does
vary by class (renally cleared versus hepatically metabolised, transporter
substrates especially). This entry bounds the single assumed value; it does not
replace a per-class survey, and that stays open as a limitation to state in the
report rather than a number to invent.

**I-7 is untouched.** The population band and the conformal interval stay
reported separately. `test_population_spread_is_not_a_conformal_interval` pins
it from the simulator's side: at CV 0 the population collapses to a single
curve, which a calibrated interval never does, so the two cannot be the same
object.

**Recorded in code, not only here.** `OBSERVED_CV` and `ASSUMED_CV` live in
`simulate.py` with the derivation in `sample_population`'s docstring, and
`tests/test_population_cv.py` recomputes both from `endpoints.csv` — including
parsing the SD form and the CV form — so the justification cannot drift from
the file it was read off. Six tests.

**On ownership.** Track D is P3's and stays P3's. This is the board's rule for a
blocking task whose owner has not started: taking the work is not taking the
track. The simulator validation against a real curve, the other open Track D
item, is deliberately left for P3 — it is the one that teaches the pipeline.

---

## D-071 · The simulator checks out against measured curves, and the integration range was never the problem
**Date** 2026-12-31 · **Status** measured · **By** P1 (Track D work, owner P3)

The coded form of the phenacetin worked example, over every curated curve.
`scripts/30_validate_simulator.py` writes `studies/simulator_validation/`.
Both sides use the **frozen Lombardo parameters**, not predictions, so this
tests the simulator and the one-compartment assumption, not the predictor.

| Compound | t_first | t_last | obs t½ | param t½ | AUC(0→∞) | tail | head | fold |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Diclofenac | 0.05 h | 2.0 h | 0.47 h | 0.73 h | 3,833 | 2.7% | ≥23.2% | **1.38** |
| Doxorubicin | 0.25 h | 72 h | 32.9 h | 16.9 h | 2,502 | 16.1% | ≥27.0% | **0.78** |
| Midazolam | 0.08 h | 5.0 h | 1.67 h | 2.40 h | 165 | 9.5% | ≥1.1% | **1.90** |

**`AUC = Dose/CL` lands within 0.78 to 1.90 fold of what the curves show.** For a
one-compartment closed form against real multi-exponential human data, that is
the expected order and nothing here is broken.

**Trap T-2 was not the dominant term, which is worth saying because we assumed
it was.** Extrapolating the observed tail to infinity moves each fold error by
at most 0.14, while the errors sit 0.22 to 0.90 from unity. The integration
range is worth correcting because it is free and wrong otherwise, not because
it rescues the comparison. `26_three_curves.py` already handled T-2 the other
legitimate way - truncating the prediction with the model's own `k = CL/VDss` -
and this entry adds the route that does not depend on the model being tested.

**The bigger hole is at the front of the curve, and nobody had measured it.**
The trapezoid begins at the first sample; an IV bolus peaks before anyone draws
blood. **At least 23% of diclofenac's and 27% of doxorubicin's `AUC(0→∞)` is
simply absent**, and those are floors - they assume concentration held flat back
to t = 0, which a falling curve cannot do.

**Both ways of filling it in are worse than leaving it out, measured:**

- Back-extrapolating doxorubicin's first two points gives **C0 = 11,269 ng/mL**
  against a first observation of 2,700. An early steep distribution phase
  extrapolates explosively; it would add **70%** to that AUC.
- `C0 = Dose/VDss` gives the same drug **79 ng/mL**, *below* its first
  observation. That is **T-3 exactly**: VDss is the steady-state volume and the
  initial concentration belongs to the smaller central one.

So `auc_to_infinity` fits no C0 and reports `pct_omitted_at_least` instead. An
omission you can bound is worth more than a correction you cannot trust.
**Where a paper prints an AUC, prefer it** - `26_three_curves.py` already takes
the reported value for diclofenac and doxorubicin and the trapezoid only for
midazolam, whose omission is 1.1%, so that study is untouched by this.

**A real bug, found by a test rather than by reading.** A tail that declines and
then plateaus at the limit of quantification gives `polyfit` a slope of about
`-1e-17` instead of exactly zero. That clears `terminal_half_life`'s
`slope >= 0` guard, and the resulting half-life of ~1e16 h produced
**`AUC(0→∞)` = 1.1e18** - finite, plausible-shaped, and the kind of number that
survives review. `auc_to_infinity` now refuses any half-life longer than the
window it was fitted in: you cannot measure a half-life you did not observe. All
three real curves clear it comfortably (0.47 h in 1.95 h, 32.9 h in 71.75 h,
1.67 h in 4.92 h).

**A limitation left standing, deliberately.** `terminal_half_life` itself still
accepts that noise slope; only `auc_to_infinity` guards against the
consequence. Fixing the root needs a judgement about what counts as a usable
lambda_z fit - a regression quality floor - which is a Track D design call and
is left for P3 rather than decided here. It is not pinned by a test, because a
test asserting the current behaviour would enshrine it.

**On T-1.** NCA runs on measured curves only. `tests/test_simulator_validation.py`
uses a synthetic monoexponential to check the *estimator* against its closed
form, which is a different thing and is said so in the test: a synthetic curve
testing the integrator is legitimate, a synthetic curve validating the model
against itself is circular.

**On ownership.** Track D is P3's and stays P3's, per the board's unstarted-owner
rule. Both of its open items are now closed (this and D-070); the
two-compartment extension stays open and is still "only if time allows" (D-002).

---

## D-072 · The week 6 fallback is reachable, but its trigger compares two differently-measured numbers
**Date** 2026-12-31 · **Status** prepared, not run · **By** P1 · **awaiting P2 sign-off (D-025)**

Taking the week 6 checkpoint. Clearance is 0.336 (forest) and 0.301 (ensemble),
both under the 0.4 line, so §4's prepared fallback — multi-task with
fraction-unbound and Caco-2 — is live. Three things came out of preparing it,
and the second is a reason for the leads to look again before anyone trains
anything.

### 1. It is reachable, and it is cheap

The blocker was thought to be PyTDC, dropped entirely in D-011. It is not:
`pull_raw()` takes Dataverse datafile ids, and the two auxiliary sets have them.
Both ids are taken from TDC's own `name2id` map and verified by our four
existing ids appearing in that same dict with the values already in `data.py`:

| Task | TDC name | datafile | compounds |
|---|---|---:|---:|
| Plasma protein binding | `ppbr_az` | 6413140 | 1,797 |
| Caco-2 permeability | `caco2_wang` | 4259569 | 906 |

Registered in `TDC_FILE_IDS` and `TDC_UNITS`. **Compute is not the constraint
either** — D-MPNN trains at 3.97 s an epoch on this split and a five-member
ensemble took 13.9 minutes on CPU, so a multi-task variant is tens of minutes,
not days.

**`fu` is not shipped and must be derived.** §4's fallback names
fraction-unbound; TDC ships protein *binding* rate, so `fu = 1 - PPBR/100`. The
conversion belongs where the auxiliary table is built; the raw file stays as
downloaded (I-6).

**The files are not yet downloaded.** Harvard Dataverse returned HTTP 429 to
every attempt across four minutes of backoff — an IP-level throttle, not a bad
id. Retrying later is all that is needed; nothing here depends on it.

### 2. The 0.4 trigger was written before the comparison was checked

`git log -S` puts the "stalls below 0.4" line in **`72e48e6`, the initial
scaffold commit** — before a single number was measured. It reads as "a little
under the published 0.48", which is an implicit claim that our R² and Jia's are
the same measurement.

**D-042 established that they are not.** Verified against the publisher PDF:
`scaffold` appears zero times in Jia; their split is 88/12 with leakage
controlled only by removing training compounds sharing identical descriptors,
so **their test set shares scaffolds with their training set**. §4 already draws
the conclusion in the opposite direction — *"this is why a lower R² here is not
a worse model"* — and I-3's InChIKey removal is the stronger control.

So the trigger measures our scaffold-split R² against a threshold derived from
a non-scaffold-split number. **That is the same class of error as D-069**: two
quantities measured differently, compared as if they were one. 0.336 being
below 0.4 may say nothing except that a scaffold split is harder, which the
project already knows and D-042 already proved.

This does not say the fallback is wrong. It says the *reason* to start it cannot
be "the trigger fired", because the trigger as written cannot distinguish a
model that is underperforming from a split that is harder. A defensible trigger
compares like with like — our scaffold-split R² against a scaffold-split
baseline, or Jia's protocol reproduced on our data.

### 3. Auxiliary tasks must be split-aware, or they quietly void I-3

This is not written down anywhere and it would not announce itself.

A multi-task model shares one encoder. Training on compound X's `fu` optimises
that encoder on X's structure, and `fu` correlates with CL and VDss through
protein binding. X's CL label is never seen, so this is not label leakage — but
the representation has been fitted to a compound we then evaluate on, which is
exactly what I-3 exists to prevent, one level down from where it currently
looks.

**The precise requirement, which is sharper than "deduplicate":**

- Whatever is done, **calib and test must be treated identically**. Conformal
  needs them exchangeable (I-4, T-7). Auxiliary rows covering calib but not
  test, or the reverse, breaks that and **voids every coverage number** — the
  one thing the project cannot ship.
- Including both equally probably preserves exchangeability, so coverage could
  survive — but R² becomes optimistic and stops being comparable to Jia, which
  is the comparison the trigger in (2) rests on.
- So for an honest headline: **remove every calib and test InChIKey from both
  auxiliary tables**, and report how many rows that costs. On 1,797 and 906 rows
  against 368 evaluation compounds drawn from overlapping ADME sources, the cost
  could be large, and if it is, that is itself the answer about whether this
  fallback can help.

`tests/test_leakage.py` asserts I-3 on the three splits only. It would pass
unchanged while an auxiliary table leaked the entire test set, so it needs
extending in the same commit as any multi-task table.

### What is being asked

D-025 recorded that starting this fallback "is a decision for the leads rather
than something to start unasked", and that stands. Preparation is done and
costs nothing further. **What needs deciding, by both leads:** whether to fix
the trigger before acting on it. The figures in (1) are not in question.

---

## D-073 · The week 6 fallback is not adopted. 0.336 is the headline, and the reason is the split
**Date** 2026-12-31 · **Status** decided · **By** P1 · supersedes §4's trigger, see "what needs P2" below

D-072 prepared the multi-task fallback and found its trigger unsound. The
decision on it is: **do not run it against the reported pipeline.** Report
clearance at **0.336** with the split argument attached, and keep the fallback
as a supplementary experiment behind a cheap gate.

### Why, strongest reason first

**1. The predictor is not the contribution, and this project says so.** §1:
*"The contribution is the calibration layer, not the predictor. Point
predictions at our accuracy already exist in the literature."* D-042 sharpened
the claim to its defensible form — **nobody states a coverage level and then
measures whether the band achieves it.** Moving clearance from 0.336 to 0.37 or
0.40 does not touch that sentence. It would make the intervals slightly
narrower; it would not make the result novel, and the novelty is the paper.

**2. Swapping the predictor invalidates every calibrated number we have, and
the scale is measured, not guessed.** 24 files carry figures tied to the
current forest, across **8 studies**, `results/` (both figures and
`table1_accuracy.csv`), `documents/RESULTS.md`, `OVERVIEW.md`, `GLOSSARY.md`,
the D-020 note, and the published bundle at `39099dc`. The conformal quantiles,
the four-level coverage table (96.7 / 91.8 / 82.0 / 67.8%), D-048's
per-compound widths, the three-curve study and the 183-compound case study are
all measured against that model. Training the multi-task variant is tens of
minutes; **re-deriving and re-verifying everything downstream of it is not.**

**3. The timing makes that risk unacceptable.** P1 is unavailable from **3 Feb**
and submission is **1 Mar**. Beginning a predictor migration now risks February
ending with a half-migrated project and nobody free to finish it. The downside
is no coherent submission; the upside is a few points of R² that bear on
nothing we claim. That is not a trade worth making four weeks out.

**4. The trigger that fired is not sound (D-072).** The 0.4 line was written in
`72e48e6` before any number was measured, and reads as "just under Jia's 0.48" —
a figure D-042 verified was obtained with **no scaffold split**. Acting on a
threshold we have since shown compares two different measurements would be
doing the D-069 mistake deliberately.

**5. "Far more data exists" turns out to be optimistic.** PPBR 1,797 and Caco-2
906 against a training split of 852 is 2.1x and 1.1x, not an order of
magnitude — and D-072's leakage requirement will cut both by an unknown amount
before training.

### What we report instead

Clearance **R² 0.336**, with the sentence §4 already supplies: Jia's 0.48 is
measured on a test set that shares scaffolds with its training set, while ours
does not and removes by InChIKey besides. **That is a strength stated plainly,
not a shortfall apologised for** — a lower number on a strictly harder and more
honestly controlled task. The report says that once, with D-042 as the
citation, and does not hedge it.

### The fallback stays prepared, behind a gate that costs nothing

Both Dataverse ids are registered and the derivation of `fu` is recorded
(D-072). Whoever picks this up runs the **go/no-go first, before any training**:

1. Download both files (Dataverse was returning 429 on 31 Dec; this is the only
   blocked step and it is transient).
2. Standardise to InChIKey and **remove every calib and test compound from both
   auxiliary tables**.
3. Report how many rows survive.

If little survives, the fallback cannot help and that is the answer, reached
without fitting anything. If most survives, it is worth running **as a
supplementary result against its own frozen copy of the pipeline** — never by
replacing the reported predictor, which is what makes this safe to hand over.

### What would change this decision

Not a better R². Only one of these: the calibration claim fails review and the
project needs a different contribution; or coverage itself degrades and a
better predictor is the route to fixing it. Neither is true today — coverage is
91.8% against a 90% promise.

### What needs P2

Not this decision: declining to start is the status quo, which D-025 left in
P1's hands. What needs both leads is **rewriting §4's trigger**, since that is
the project's stated plan. The replacement should compare like with like — our
scaffold-split R² against a scaffold-split baseline, or Jia's protocol
reproduced on our data — rather than against a number measured another way. §4
is annotated to point here in the meantime.

---

## D-074 · Three of the four items waiting on P2 were not hers to sign; adopted by P1
**Date** 2026-12-31 · **Status** decided · **By** P1 · resolves the P2 queue on D-069 and §4

P1 asked why these were waiting for the second lead. The answer, checked
rather than assumed, is that **three of the four were not waiting on anything
real** — P1 had applied the joint-decision rule more widely than the project
actually states it.

### What the rule actually covers

`CLAUDE.md` §6 is titled *"Interface contracts — do not change without both
leads agreeing"*, and `grep -nE "both leads|second lead" CLAUDE.md` returns
nothing extending it past §6 except **one line P1 wrote on 31 Dec in the D-073
annotation itself.** The gate on §4 was self-imposed hours earlier, not a
project rule. §5 says the same thing from the other side: what P1 cannot do
alone is *"ratify a §6 contract change, because that needs a second lead by
definition."* §4 is expectations, not a contract.

### D-069 is adopted, because the project adopted it ten days ago

D-069 was held as "awaiting P2" on the grounds that D-010 is minuted
*Decided by P1, P2*. That reasoning does not survive two checks:

1. **It corrects a fact, not a decision.** D-010 decides *"target accuracy is
   the published ceiling, not better."* The figure "AUC roughly 60% within
   2-fold" is its claim about **what that ceiling is**, and D-042 verified
   against the publisher PDF that the ceiling is 43% (with 64% and 62% being
   the CL and VDss *parameter* accuracies that had been merged into the
   endpoint row). Correcting it applies D-010's rule rather than overriding
   it. The decision is untouched: still the published ceiling, still not
   better.
2. **D-042 is `By P1` alone and already put 43% into the handbook on 21 Dec**,
   where §4's table and its prose have carried it ever since. So the corrected
   figure has been the project's operating number for ten days, adopted
   unilaterally, and **D-010 was the only place left reading 60%.** Requiring
   a co-signature to finish that correction, having not required one to make
   it, is a standard applied in one direction only.

D-010 keeps its text and gains a dated pointer to D-069 — which is precisely
what D-042 omitted and what let the handbook and the decision disagree for ten
days. D-069's status moves to **adopted**.

### §4's trigger is rewritten, and the rewrite follows from D-073

No rule reserved this, and leaving a rule known to be unsound in the handbook
over a handover is worse than replacing it. The old trigger fired on
clearance R² < 0.4 against a threshold meaning "just under Jia's 0.48", which
D-042 verified was measured without a scaffold split (D-072).

The replacement is not a better-calibrated R² threshold, because **R² is the
wrong quantity to trigger on at all.** §1 holds that the calibration layer is
the contribution and the predictor is instrumental, and D-073 named what would
actually change the decision: the calibration claim failing, or coverage
degrading. So the trigger now reads on **coverage**, which is the thing the
project promises and the thing a reader checks. A predictor good enough to
deliver the promised coverage at a usable width is a predictor good enough,
whatever its R².

### What genuinely needs P2, and why it cannot be delegated

**The two clean-clone runs**, and they are not a formality. The handover
checklist asks that *P2 has run the full pipeline alone, twice*. The claim
being tested is that **a second person can run this project without P1**, so
P1 running it a third time is not weaker evidence, it is no evidence. This is
the one item where the second lead is the point rather than the procedure, and
it stays open.

D-072's trigger question is answered by the rewrite above and needs no
separate sign-off. P2 may of course revisit any of this; nothing here is
frozen.

---

## D-075 · Every base-paper figure re-verified at the open-access source; Figure 7 was Figure 9
**Date** 2026-12-31 · **Status** verified · **By** P1 · corrects D-042 §1

The fact check (`documents/FACTCHECK.md`) recorded that every Jia figure rested
on D-042's reading of a publisher PDF no reader of this repository can open.
**That gap was overstated, and the fix was simple: the article is open
access.** PMC11998014 carries the full text, and every figure was re-checked
against it line by line.

**Cite the PMC copy, not the PDF.** D-042 cites "the publisher PDF (14 pages,
88k chars)", which is correct but unhelpful — the paper is paywalled at ACS and
free at PMC. Every citation below now names a **section number**, so a reader
can go to it directly.

### Confirmed verbatim, with where to look

| Claim | Where, in the article | Status |
|---|---|---|
| CL: R² **0.48**, MAE 0.31, RMSE 0.42, GMFE **2.00**, **64%** <2-fold, Consensus | **Table 2, §2.3** ("Performance of the Best Models for PC/PK Parameters and Concentrations in PK Profiles") | confirmed, full row |
| VDss: R² **0.60**, MAE 0.28, RMSE 0.35, GMFE **1.88**, **62%** <2-fold, Consensus | **Table 2, §2.3** | confirmed, full row |
| **43%** of AUC and **39%** of Cmax within 2-fold; **80%** and **82%** within 5-fold | **§2.4**, the paragraph after Figure 7 | confirmed verbatim |
| Split is **88% / 12%**, leakage controlled by removing training compounds that **"share identical descriptors"** | **Methods §4.3** | confirmed **verbatim, exact phrase** |
| The word **"scaffold" appears nowhere**, nor Murcko, nor Bemis, nor "cluster split" | whole text read, **including all of §4** | confirmed |
| The five distribution models (PK-Sim standard, Berezhkovskiy, Poulin & Theil, Rodgers et al., Schmidt) | **§2.4** | confirmed verbatim |
| conformal, confidence interval, prediction interval, coverage, bootstrap: **all absent** | whole text read | confirmed |
| The curated database starts at **1352 drug compounds** | **Methods §4.1** | confirmed — this is the source of the 1,352 our §3.1 must not attribute to the PKSmart redistribution, which holds 1,283 |

Only the tail of the reference list (roughly refs 20–77) was not read; those are
titles, so nothing above turns on them.

### The error: the band is Figure 9, not Figure 7

D-042 §1 quotes a caption — *"the blue line represents the mean simulation from
hybrid approach, and shaded area represents the span of simulations from five
distribution models"* — and attributes it to **Figure 7**. It is **Figure 9's**
caption. Figure 7's caption is about hybrid_s and CtrlPBPK_s profiles and
contains no shaded area at all; Figure 8's is the fold-error box and bar plots.

**The substance of D-042 §1 is untouched**: they do plot a band, it is a
structural sensitivity envelope across five distribution models, and it carries
no probabilistic reading and no coverage claim. The sharpened novelty claim —
*nobody states a coverage level and then measures whether the band achieves
it* — stands exactly as written, and is now verified rather than recalled.

But the figure number is the kind of error that costs a reader's trust at
precisely the wrong moment. D-042 tells anyone checking our novelty claim to go
and look at Figure 7; they would find no band there and conclude we had
invented it. **Anywhere this project points at the band, it must say Figure
9.** D-042 is corrected in place with a dated note rather than rewritten.

### A finding worth the paper: their applicability domain is the thing we measured and rejected

New from §2.5, and not previously recorded here. Jia define an applicability
domain by **nearest-neighbour similarity to the training set** — verbatim, *"A
common method to define a QSAR model's AD involves predicting only compounds
that meet a certain similarity threshold to their nearest neighbor (NN) in the
training set"* — using Jaccard and Euclidean distances with **Jaccard
thresholds of 0.4 and 0.5 on FCFP6 descriptors**.

**D-030 measured exactly that construction on our data and found it carries no
information**: nearest-neighbour Tanimoto against our model's error has
Spearman **−0.00**, which is why CLAUDE.md T-8 says not to build an
applicability domain on it, and why the normalised interval uses ensemble
spread (+0.31 CL, +0.43 VDss) instead.

So our measurement is evidence against the base paper's own AD method, on a
harder split. That belongs in the paper — it is a second, independent
contribution of the calibration work and costs nothing to state, because the
study is already run and committed (`studies/adaptive_intervals/`). It should
be stated as what it is — a measurement on our data and our model, not a
refutation of their result — and it is a reason a reader should care about
ensemble spread rather than similarity.

---

## D-076 · `predict_batch`'s default is the superseded v1 model, and that inverts I-2
**Date** 2026-12-31 · **Status** hazard pinned, default unchanged · **By** P1
· Found while verifying D-030's correlations for the paper

**`BASELINE_PATH = models/baseline_rf.joblib` is the default for every
`predict_*` helper, and it was fitted on `data/splits/` — v1, superseded.** A
caller that omits `model_path` therefore gets a model that trained on some of
the split of record's **test** compounds.

**How it was found, which is the argument for pinning it.** Verifying D-030's
ensemble-spread correlations for §4.4 of the paper, P1 wrote one ad-hoc line
without naming a model:

| Spearman(spread, abs error) | model of record | **the default (v1)** |
|---|---:|---:|
| clearance | +0.307 | **+0.746** |
| VDss | +0.434 | **+0.768** |

2.4× and 1.8× inflated. **The failure mode is the dangerous one: it does not
error, it produces a strong result.** +0.75 would have been written up as "the
model's uncertainty strongly predicts its error" — a better story than the true
one, unfalsifiable by inspection, and wrong. D-030's own figures were right all
along, because `scripts/15_ood_degradation.py` names
`baseline_rf_{SPLITS_OF_RECORD.name}.joblib` explicitly.

**It inverts I-2.** I-2 keeps v1 and says code using it "names it explicitly and
says why". A default pointing at v1 means code gets v1 **by saying nothing** —
the exact opposite of the rule. That is the defect, more than the file path.

**Checked: nothing in the repository relies on it.** All 13 call sites across
`scripts/` and `src/` pass a model. The exposure is ad-hoc analysis, which is
where the project's numbers get checked and where a wrong one is least likely
to be caught — a script at least gets read in review.

**The default is NOT changed**, deliberately. Repointing it would silently alter
any analysis someone has in flight and any notebook not in the repository, and
the quiet change of a result is the thing this project most guards against.
Instead:

- `tests/test_default_model_hazard.py` asserts the default still is v1 (so the
  test deletes itself if that is ever fixed properly), that **no caller omits
  the model**, and that `predict.py` documents the trap.
- `predict.py` carries the warning with both numbers above, where someone about
  to copy a call will read it.

**For whoever does fix it**, the clean version is a default that refuses:
`model_path=None` raising rather than resolving, so the model of record is
named at every call. That is a §6-adjacent change to a shared helper's
behaviour, so it wants both leads and a sweep of the 13 call sites — worth
doing, not worth doing quietly on 31 December.

**Also fixed here, in the paper skeleton.** §4.5 as drafted on 31 Dec read
*"Coverage degrades for unfamiliar chemistry. That is the finding, not a
defect."* D-030 measured coverage **flat** along both distances. The skeleton
asserted the opposite of the study it cited, in a section telling the writer
what the finding was. Folded into §4.4 and corrected to what was measured: we
looked for degradation at n = 183 and did not find it, which bounds the T-8
claim rather than establishing it.

## D-077 · One compartment fails four of five curated IV curves — and P3's 5/5 does not reproduce
**Date** 2027-01-02 · **Status** ACCEPTED, diagnostic only · **Decided by** P1
· First measured evidence bearing on D-002, from P3's PR #22

P3 curated 58 visual-read IV points for five test-split drugs
(`data/profiles/sravani_check_5drugs.csv`, merged in `c00a079`) and reported
**5/5 multi-exponential, worst-point fold error 1.65x-9.85x**, concluding that
a one-compartment model is not sufficient. **The direction reproduces. The
count does not: an independent recheck gets 4/5.**

**Why.** P1 refitted all five curves without reading P3's script. Method, so
it can be re-derived: ordinary least squares of log10 C on t over **all**
points (that is the one-compartment IV bolus model C(t) = C0·exp(-k·t));
worst-point fold error = max over points of max(pred/obs, obs/pred); k_terminal
from OLS on the **last three** points only. A true one-compartment curve has
k_all = k_terminal.

| drug | n | k_all | k_term | k_all/k_term | worst fold | < 1.5x? |
|---|---:|---:|---:|---:|---:|:--|
| Amlodipine | 14 | 0.029 | 0.017 | 1.71 | **9.88x** | NO |
| Diazepam | 9 | 1.841 | 1.577 | 1.17 | 1.77x | NO |
| Diclofenac | 11 | 2.228 | 1.207 | 1.85 | 1.92x | NO |
| Midazolam | 11 | 0.507 | 0.136 | **3.72** | 2.04x | NO |
| Sildenafil | 13 | 0.397 | 0.297 | 1.34 | **1.39x** | **yes** |

**What reproduces.** `k_all > k_terminal` on **all five** — the early decline is
steeper than the terminal decline in every curve, which is a distribution phase
and is the substantive claim. The top of the range matches closely: 9.88x here
against P3's 9.85x, both Amlodipine.

**What does not.** P3 reports a floor of 1.65x and therefore 5/5; this fit puts
Sildenafil at **1.39x**, under the 1.5x threshold, giving 4/5. The gap is at the
one drug that decides the headline. It is almost certainly method, not data —
fitting untransformed concentrations, a different terminal-point count or a
different fold definition would all move it — but **it cannot be checked**:
`check_one_compartment.py` is untracked, by P3's note "per team workflow".

**A diagnostic whose script is not in the repository cannot be audited.** That is
the D-076 failure in a different costume: a number that nobody can re-derive
gets written up, and the one that is easiest to state is the one that travels.
**Action: P3 tracks `check_one_compartment.py`.** Until then this entry's 4/5,
not PR #22's 5/5, is the figure of record.

**Read the per-drug verdicts with care — the observation window confounds them.**
Three of the five windows cannot support the verdict they produce:

- **Sildenafil** starts at **0.833 h**. Its distribution phase is not sampled at
  all, so reading it as one-compartment is an artifact of when sampling began,
  **not** evidence that sildenafil is one-compartment.
- **Diazepam** spans **0.05-1.0 h** against a drug whose half-life is tens of
  hours. k_all = 1.84/h implies t1/2 = 0.38 h, so that window sees the
  distribution phase and nothing else; it almost cannot fail to look
  multi-exponential, and says nothing about the terminal phase.
- **Diclofenac** spans **0-2 h**, the same problem in milder form.

The one curve that carries real weight is **Amlodipine**: 14 points over
**144 hours**, a well-sampled window at both ends, failing by nearly **10-fold**.

**Consequence.** This does **not** change the simulator. `simulate.py` stays
one-compartment IV bolus, and every coverage number in the project stands
untouched — conformal calibrates the reported endpoint (D-001), so simulator
misspecification is absorbed into the residuals it calibrates on rather than
invalidating them. What this entry establishes is narrower and worth having:
**the one-compartment assumption is now measured rather than assumed**, and
T-9's early-peak concern is confirmed on real human curves. D-002's
two-compartment extension keeps its "only if time allows" status; if it is ever
taken up, Amlodipine is the test case.

**Rejected.** Writing up "5/5 multi-exponential" as the finding. It is the
better headline and it did not reproduce.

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

- [x] Splits frozen, committed, seed and commit hash recorded here — ticked
      31 Dec 2026 by P1. Both splits are frozen under I-2; the split of
      record is seed 20261218, commit `3bd6aaa`, now recorded in D-026
      above, and its three files are committed (852 / 183 / 183 rows,
        1,218 in all; corrected 31 Dec by the fact check - the earlier
        853/184/184 counted each header)
- [x] Leakage protocol implemented and `tests/test_leakage.py` passing on real
      data — ticked 31 Dec 2026 by P1. Four tests: three on synthetic keys
      covering the disjointness contract and both overlap cases, and
      `test_real_splits_are_disjoint`, which reads the committed splits and
      asserts I-3 over all 1,218 InChIKeys. That fourth test SKIPS if the
      split files are absent, so this box is only true while they stay
      committed; `pytest -rs` reporting no skip is the check, not a pass
- [ ] D-001 understood by every team member, not just P4
- [x] Target metrics agreed and written down — ticked 31 Dec 2026 by P1.
      Agreed in D-010, which is minuted as decided by P1 and P2 together, and
      written down in CLAUDE.md section 4 with a source against each figure.
      **Section 4 is the authoritative table, not D-010's prose**: D-010 says
      "AUC roughly 60% within 2-fold", which D-042 corrected to 43% after
      verifying Jia against the publisher PDF - 64% and 62% are the CL and
      VDss *parameter* accuracies, not the endpoint's. D-010 still carries
      the superseded figure; **D-069 is the correction**, and it awaits P2
      sign-off because D-010 is minuted as a joint P1/P2 decision
- [ ] Environment pinned and verified on a second machine
- [x] Interface contracts in the handbook match the code — ticked 30 Dec
      2026 by P4 on `tests/test_contract_surface.py`, which parses section 6
      out of CLAUDE.md and checks all five declared signatures and all four
      file column lists against the code. The test is the evidence; this box
      goes back to unticked if it is deleted rather than satisfied
- [ ] P2 has run the full pipeline alone, twice, from a clean clone

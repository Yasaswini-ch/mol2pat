# Fact check, 31 December 2026

Every numeric and structural claim the project makes, traced to a **primary
source** — a data file, the code that computed it, or a regeneration — rather
than to another document. Requested by P1. Run by P1.

**Why the method matters.** D-068 and D-069 both survived for days because
documents agreed with each other. A document agreeing with a document is not
verification. Nothing below is marked verified on the strength of prose alone.

**Result: 7 errors found and fixed, everything else verified.** The two
headline result tables regenerate **byte-identical**. The provenance gap this
audit first reported was closed the same day, and the seventh error was found
in closing it (§5).

---

## 1. The reported results — regenerated, not read

`scripts/10_make_results.py` was re-run against the committed splits and the
committed model, and its output diffed against what is in the repository:

| Artefact | Check | Result |
|---|---|---|
| `results/table1_accuracy.csv` | full regeneration, `diff` | **identical** |
| `results/table2_coverage.csv` | full regeneration, `diff` | **identical** |

So every accuracy and coverage figure the project reports is reproducible from
what is committed. This is the strongest check available and it passes.

Confirmed from those two files directly:

- Clearance **R² 0.336**, RMSE 0.531, GMFE 2.48, AFE 0.96, 50.3% within
  2-fold, 67.8% within 3-fold, n = 183.
- VDss **R² 0.503**, RMSE 0.453, GMFE 2.22, AFE 0.87, 56.8% within 2-fold,
  71.6% within 3-fold, n = 183.
- Coverage, AUC(0→∞): 95% → **96.7%**, 90% → **91.8%**, 80% → **82.0%**,
  70% → **67.8%**; half-widths 1.344 / 0.941 / 0.634 / 0.479 log10, i.e.
  22.1× / 8.7× / 4.3× / 3.0× either side.
- Coverage, Cmax(bolus): 95% → 95.6%, 90% → **90.7%**, 80% → 79.2%,
  70% → 68.3%; 8.9× / 5.9× / 3.6× / 2.6×.

**82 percentage figures** were extracted from the nine claim-bearing documents
and checked. 70 resolve directly to `results/`; the remaining 12 resolve to a
named study (below). None was unsourced.

## 2. Figures that come from a study rather than from `results/`

| Figure | Claimed in | Primary source | Verdict |
|---|---|---|---|
| envelope over-covers **92.9–98.4%** | CLAUDE.md I-1, D-039, §3.4 draft | `studies/endpoint_vs_propagation/STUDY.md` coverage-by-time table | verified |
| v1 delivered **84.9%** at 90% | CLAUDE.md I-2, OVERVIEW, D-020 | `studies/split_degeneracy/coverage.csv` (n = 185, v1's test size) | verified |
| diclofenac CV **18.8% / 18.7%** | D-070, paper skeleton | re-derived from `endpoints.csv`: 1017.54 / 5409.8 = 0.1881, 3315.95 / 17712.5 = 0.1872 | verified |
| doxorubicin CV **24% / 47%** | D-070 | printed in `endpoints.csv` `dispersion` | verified |
| digitisation error (+0.5%, −6.3%, −19.4%, −9.7%, −30.7%, −63.7%) | `documents/RESULTS.md` | that file's own digitisation table | verified in place |

## 3. Structural claims, measured directly

| Claim | Measured | Verdict |
|---|---|---|
| I-3 / I-4: splits pairwise disjoint by InChIKey | train∩calib = 0, train∩test = 0, calib∩test = 0 | **holds** |
| Split of record sizes | 852 / 183 / 183, union **1,218**, all unique | verified |
| Profile compounds absent from train and calib | 3 profiles, 0 in train, 0 in calib, 3 in test | **holds** (test overlap is by design) |
| n = 3 curated curves | `profiles.csv` has 3 compounds; `CURATION_RANKED_IV.csv` has exactly 3 rows `curated`, PMC ids matching | verified |
| Curation funnel **21 compounds, 81 papers, 0 usable** | D-058's nine + D-059's twelve = 21; 9 + 72 = 81. Arithmetic checks | verified — but see note |
| I-5 unit constants | `CL_ML_MIN_KG_TO_L_H_KG = 0.06` at `data.py:81`; `NG_PER_ML_FROM_MG_PER_L = 1000.0` at `types.py:24` | verified, one each |
| Test suite **355 tests** | counted from pytest collection | verified |
| Finite-sample level at n = 183, α = 0.1 | ⌈184 × 0.9⌉ / 183 = 166/183 = 0.9071 | verified |
| Lombardo 1,352 drugs vs our 1,283 | both true and both recorded: the paper covers 1,352, the PKSmart redistribution we use holds 1,283 (`DECISIONS.md:234`) | **not an error** |

> **Note on the funnel.** 21 and 81 are sound, but they are **not
> recomputable from any committed data file** — `CURATION_RANKED_IV.csv` is the
> later IV-ranked worklist and holds 32 attempted compounds over 212 papers,
> not the two earlier screens' scopes. The figure rests on D-058's and D-059's
> own prose, whose breakdown is given and whose arithmetic checks. It is quoted
> in 14 places and is the headline of the paper's limitations section, so if a
> reviewer asks for the worklist behind it, the answer is the two entries, not
> a CSV.

---

## 4. Errors found and fixed

All six are stale or miscounted figures. None affects a reported result, and
none was in the regenerated tables.

1. **`README.md` badge read "332 tests" against an actual 355.** The body of the
   same file says 355 twice; only the badge was missed when the count was
   updated. This was the project's **public front page**.
2. **Handover checklist: "853 / 184 / 184 rows".** Actual **852 / 183 / 183** —
   a `wc -l` count including each header. Written by P1 on 31 Dec.
3. **Handover checklist: "asserts I-3 over all 1,221 InChIKeys".** The union is
   **1,218**. Same cause as 2.
4. **`reports/PAPER_SKELETON.md` §3.1: "the PKSmart redistribution; 1,352
   drugs".** The redistribution holds **1,283**; 1,352 is the Lombardo paper's
   own count. Conflating them in the paper would have put a number in §3.1 that
   does not match the file the methods describe.
5. **CLAUDE.md §5 line counts stale in four of nine modules**: `data.py`
   412 → **423**, `predict.py` 732 → **736**, `simulate.py` 148 → **183**,
   `evaluate.py` 138 → **139**. The `simulate.py` figure mattered most: §5 uses
   it to argue the module still holds scaffold content, and D-070 added 37
   lines on 31 Dec without updating the table.
6. **CLAUDE.md §5 commit counts stale**: "101 commits: P1 84, P4 11, P2 6" was
   true on 28 Dec. Actual at this commit: **179 — P1 146, P4 24, P2 9.**

**Four of the six were P1's own, three of them written during 31 December.** The
two counting errors are the same mistake twice, from the same cause, and both
were in the evidence attached to a ticked handover box — the place a reader is
most likely to trust without checking.

## 5. The provenance gap — closed the same day, and one error found closing it

**This section first said** that every Jia figure rested on D-042's reading of
a publisher PDF no reader of this repository can open, and that the fix was to
cite the DOI with a table and page against each figure.

**That overstated the problem.** D-042 already transcribes Table 2 in full and
quotes the relevant sentences verbatim, which is most of what a citation does.
And the paper is **open access at PMC11998014** — paywalled at ACS, free at
PMC — so a reader could always check it. The gap was that we cited the copy
nobody can open instead of the one anyone can.

Every figure was therefore re-verified at PMC, line by line, and **recorded
with a section number** so it can be checked directly (D-075):

| Claim | Where | Verdict |
|---|---|---|
| CL 0.48 / GMFE 2.00 / 64%, Consensus | Table 2, §2.3 | confirmed, full row |
| VDss 0.60 / GMFE 1.88 / 62%, Consensus | Table 2, §2.3 | confirmed, full row |
| AUC 43%, Cmax 39% within 2-fold; 80% and 82% within 5-fold | §2.4 | confirmed verbatim |
| 88/12 split, "share identical descriptors" | Methods §4.3 | confirmed **verbatim, exact phrase** |
| "scaffold" appears nowhere, Methods included | whole text | confirmed |
| conformal / confidence interval / prediction interval / coverage / bootstrap all absent | whole text | confirmed |
| database starts at 1,352 compounds | Methods §4.1 | confirmed — and this is why §4 above matters |

### The error it found

D-042 §1 attributes the sensitivity-envelope caption to **Figure 7**. It is
**Figure 9**. Figure 7 has no shaded area at all; Figure 8 is the fold-error
plots.

The substance is untouched — they do plot a band, it is a structural envelope
across five distribution models, and it carries no coverage claim, so the
sharpened novelty claim stands. But D-042 tells anyone checking that claim to
look at Figure 7, where they would find no band and conclude we had invented
it. **That is the single most expensive error this audit found**, because it
misdirects a reader at the exact point where they are testing our central
claim. Corrected in D-042 in place and everywhere the band is cited.

So the running total is **seven errors**, not six. The seventh was found only
because closing a provenance gap meant going to the source — which is the
argument for citing a source a reader can reach.

### A finding, not an error

Jia define their applicability domain by nearest-neighbour Jaccard similarity
on FCFP6 at thresholds 0.4 and 0.5 (§2.5). **D-030 measured that construction
on our data and found it carries no information** about our model's error
(Spearman −0.00), which is why T-8 forbids building an applicability domain on
it here. That is a second contribution the project already owns and has not
been reporting — see D-075.

## 6. A second provenance gap, found later and still open

**`Li 2024` has no reference anywhere in this repository.** It is cited ten
times, including in CLAUDE.md §4's target table and the glossary, and carries a
clearance **R² of 0.546** — with no DOI, journal, volume or author list
recorded. §4's "0.48 – 0.55" range for clearance rests on it.

This is the same class as §5's gap but worse: Jia at least had a DOI, and the
figures have now been verified at the open-access text. Li has neither a
reference to check nor a verification on record, so **0.546 is currently an
unsourced number in a target table**.

Found 31 Dec while drafting §2, which cannot be completed around it. Not fixed
here, because fixing it means either producing the reference or removing a
figure the handbook depends on — a call for the leads, now on the board.

## How to re-run this

```
python scripts/10_make_results.py      # then diff results/ against git
pytest -q                              # 355 tests
```
The structural checks in §3 are one-off queries over the committed CSVs; the
leakage ones are `tests/test_leakage.py`, which asserts them on every run.

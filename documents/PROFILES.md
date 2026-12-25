# Curating concentration-time profiles

Owner: P4. This is the evaluation set — the measured human curves our
predictions are scored against. **It is the only thing that turns the
project's claim into a number**, so it is worth getting slowly right rather
than quickly finished.

Read this once before curating your first drug.

---

## 1. What you are collecting

For each drug: a published human **intravenous** concentration-time curve,
with its dose. One row per time point.

```
data/profiles/profiles.csv
    inchikey, name, time_h, conc_ng_ml, dose_mg_kg, infusion_min, source
```

Start from `data/profiles/TEMPLATE.csv`. There is a complete worked example
in `data/profiles/example_phenacetin.csv`, explained in section 5.

| column | unit | notes |
|---|---|---|
| `inchikey` | — | must appear in `data/splits_scaffold_balanced/test.csv`, the split of record. See section 2 |
| `name` | — | the drug name, for humans reading the file |
| `time_h` | hours | since the start of dosing. Increasing, no duplicates |
| `conc_ng_ml` | ng/mL | see section 4 for converting |
| `dose_mg_kg` | mg/kg | the **actual** dose given, not normalised |
| `infusion_min` | minutes | `0` for a bolus |
| `source` | — | citation with a PMID, DOI or URL. Be specific |

**Record the real dose, not a normalised one.** The comparison divides by
it later. A file of measurements stays a file of measurements; if we ever
change how normalisation works, raw numbers survive it and pre-divided ones
do not.

---

## 2. Which drugs you may use

**Only compounds in `data/splits_scaffold_balanced/test.csv`**, the split
of record (D-026). Not train, not calib. This said `data/splits/` until
21 Dec, which is the SUPERSEDED split: 157 of its test compounds are
training compounds under the adopted split, so curating against it would
break I-3 on almost everything. `scripts/06_check_profiles.py` checks this
by name and refuses the file (D-034).

This is invariant I-3 and decision D-013. The model trains on train and is
calibrated on calib; scoring it against a compound it was fitted on makes
every coverage number in the project meaningless. The splits are frozen, so
the test list cannot move to accommodate a drug you like.

**Start from `data/profiles/CURATION_WORKSHEET.csv`** (D-043). It is the 86
compounds of the adopted test split that are both DrugBank-approved and
carry a searchable name, each with the two numbers you need to check your own
transcription the moment you finish it:

**Check the y-axis units before anything else.** The first pilot curve
(D-047) was plotted in **micromol/L**, needing a 325.77-fold conversion at
midazolam's molecular weight. Molar axes are common in older pharmacology and
in modelling papers. This trap is worse than the 1000x and 60x ones because
**the factor is different for every compound**, so no fixed ratio catches it
and the harness cannot warn you - a molar curve read as ng/mL simply looks
like a drug with an odd volume of distribution. Convert with the compound's
molecular weight, and write the original unit into the `source` column.

| column | what it is for |
|---|---|
| `expected_c0_ng_ml_at_1mgkg` | `Dose/VDss` from the frozen split. Scale it by the paper's real dose and compare with the first observed point. Off by ~1000x means a unit slip; a little **above** this is normal and expected (trap T-3, one compartment under-predicts Cmax) |
| `expected_t_half_h` | `ln2 * VDss/CL`. Compare with how fast the tail falls. Off by ~60x means minutes were read as hours |

Sorted by half-life, because that sets how long a curve must run: 0.05 h for
clevidipine, 266 h for vismodegib. A 24-hour sampling window is useless for
one and far too short for the other.

The earlier version of this section said "98 of the 185" and pointed at
`compound_names.csv` directly. Both were v1-split figures — the adopted split
has 183 test compounds, of which 106 are approved but only **86** also have a
name. The other 20 cannot be searched for at all. See D-043.

**How many.** Agree the target before starting (TASKS.md, D-017). Coverage
is a proportion, so the count sets how precise the headline result is: at
n = 40 a measured 90% coverage carries a 95% confidence interval of roughly
77–97%, which is weak evidence for "calibrated". At n = 100 it is about
82–95%.

---

## 3. Where to look

There is no database to download. Both candidates were checked and both
fail (D-017), and both were re-checked on the adopted split (D-033):

- **EPA CvTdb** holds 9 compounds with human IV curves, only 2 of them in
  our test split. It is a toxicology set - 144 environmentally-relevant
  chemicals across humans and test animals - so marketed drugs were never
  its remit. Phenacetin is in it as a probe compound, which is the only
  reason the worked example below exists. Do not download it again: the
  v2.0.0 release is 327 MB and the answer is 2.
- **PK-DB** is human clinical PK and its `studies` endpoint is live again,
  but 11 of our test compounds have a timecourse study and exactly **1** is
  openly licensed. Its terms make more than 10 studies "substantial reuse"
  requiring the maintainer as a coauthor. Useful as an INDEX to papers -
  `data/interim/pkdb_timecourse_shortlist.csv` has a PMID per compound - and
  not as a source of curves. Those 11 are timecourses by ANY route; PK-DB's
  route field sits behind an endpoint that is still 404, so check each
  against trap T-A below before believing it.

So: primary literature, one drug at a time, as Jia 2025 and Li 2024 did.

A useful starting point is that **every compound in the splits already has
a human IV study behind it** — Lombardo 2018 built its database exclusively
from IV studies. The paper exists. Search PubMed for the drug name with
`pharmacokinetics intravenous`, and prefer the original PK paper over a
review.

Digitise the figure with WebPlotDigitizer or similar. Read the axis labels
every time; do not assume the units from the last paper you did.

---

## 3b-0. Screen the paper BEFORE you digitise it

One call, every time, before you spend forty minutes on a figure:

```
python scripts/21_screen_profile_paper.py PMC4837805
```

It reads the full text and flags four things that disqualify a paper no
matter how good the figure looks: **species**, **formulation**, **dose
regime** and **population**. Two compounds were part-curated before one of
these turned up (D-049, D-051), which is where the forty minutes went.

It flags; you decide. Weigh the count - the usable doxorubicin paper mentions
"nanocarrier" once in its discussion, while an unusable one says
"nanoparticle" 310 times because that is its subject.

## 3b. The harness checks four of the five traps for you

`src/mol2pat/profiles.py`, run through
`python scripts/06_check_profiles.py <file>`. Errors block a commit;
warnings need a human look.

**What makes it possible.** Every profile compound is in the test split, and
the split carries that compound's frozen CL and VDss - measured by other
people, from other studies. So a curated curve can be checked against an
independent number. The useful part is the SIZE of a disagreement:

| | factor |
|---|---|
| ug/mL or mg/L recorded as ng/mL | 1000x |
| minutes recorded as hours | 60x |
| a real one- versus multi-compartment drug | 2-10x |

Those ranges do not overlap, so a threshold between them catches the unit
slip and stays quiet on honest pharmacology. The band is deliberately
asymmetric: trap T-3 in CLAUDE.md means observed C(0) sits systematically
ABOVE Dose/VDss, so the check is generous upward and tight downward.

What it catches, and what it cannot:

| Trap | Checked | How |
|---|---|---|
| T-A analyte is not the drug | yes | peak after dosing ends |
| T-B units | yes | first point against Dose/VDss; half-life against ln2*VDss/CL |
| T-C wrong population | partly | a half-life far from the adult value is flagged with T-C named |
| T-D individual vs mean | partly | `source` must state a subject count |
| T-E below the limit | partly | an identical tail is flagged |
| I-3 / I-4 leakage | yes | checked against train.csv and calib.csv by name |

The partial ones cannot be settled without the paper. A neonatal cohort with
an ordinary half-life passes; a prodrug measured as its metabolite passes if
it still falls from the first point. **The harness narrows what you have to
remember. It does not replace reading the paper.**

---


## 3b-1. Check the route before anything else (D-058)

**The single cheapest rejection, and the one we missed for a week.** We need
intravenous dosing, because only then does the whole dose reach the blood
and `AUC = Dose/CL` hold with bioavailability of 1. An oral study cannot be
used at all, however good its figure.

Nine papers the screen called CLEAN were all rejected on this, and every one
of them contained the word "intravenous". A mention is not a route.

**Two things to check, in this order.**

1. **Is the drug ever given IV?** Amlodipine, carvedilol, estradiol,
   lamivudine and isoniazide are oral drugs. No search will find an IV study
   of them, and 42 of our 86 candidates are in this category. Check
   `data/profiles/CURATION_RANKED_IV.csv` first: a zero in `iv_pmc_papers`
   means stop.
2. **Does THIS paper dose intravenously?** `scripts/21_screen_profile_paper.py`
   now flags `route` when the paper's own administration language is more
   than twice as often non-IV as IV. Read the Methods and confirm; the flag
   is advisory, and it is deliberately reluctant to reject.

**Shapes that look promising and are not.**

| Shape | Why it fails |
|---|---|
| "Bioequivalence of ..." | comparing two oral formulations; that is the point of the study |
| "Fixed-dose combination" | oral, nearly always |
| A subcutaneous or intranasal arm | not IV, and absorption is not complete |
| "IV or subcutaneously" in one arm | the routes are not separable, so neither is usable |
| A review | no primary data, whatever its figures show |


## 3c. How to read a figure, and how accurate that is

Measured, not assumed. The doxorubicin paper reports its PK parameters in a
table while the curve sits in a figure, so digitising the figure and
computing the parameters back tests the reading against ground truth. Full
numbers in **D-050**; the result is **about 5% on a point read directly**,
and about 10% on an AUC derived from one.

That is good enough, for a reason worth understanding: a 20% error moves a
point by **8% of the conformal interval's half-width**, so it cannot
realistically push an observation out of the band. And the paper's own
**between-patient CV is 47% on Cmax** - the cohort mean we are digitising is
itself noisier than our reading of it.

So follow these five, which is where the accuracy actually comes from:

1. **Read Cmax straight off the plot.** Never derive it. Direct reads are the
   accurate ones.
2. **Use the linear trapezoid for AUC, not log-linear.** On a sparse steeply
   falling curve, log-linear cuts the corner of the decline and came out
   **19% low** where linear came out 6% low.
3. **Prefer figures with points in the steep early phase.** The gap between
   t=0 and the first elbow drives AUC error more than anything else does.
4. **If the paper reports parameters, put them in `source` and check your
   curve against them.** It is free ground truth and it costs one minute.
5. **Watch for arithmetic vs geometric means.** Figures usually plot
   arithmetic means and tables usually report geometric ones; at CV 47% they
   differ by 10%, which is bigger than your reading error.

6. **Check the y-axis before you digitise.** A **linear** axis gives you
   Cmax and nothing else: on diclofenac's figure, scaled to a 17 712 ng/mL
   peak, Cmax read to **+0.5%** while AUC came out **31% low** and the
   half-life **64% low**, because every value under ~500 ng/mL sits a few
   pixels above the axis. The same reading on doxorubicin's **semi-log**
   figure gave -6% and -10%. Semi-log is a requirement for AUC and
   half-life, not a preference (D-054).
7. **A continuous or repeated schedule is not a single dose.** Clonidine's
   paper looked perfect and gives 600-1800 ug per *day* by infusion over
   192 h; no single-dose curve can be taken from it. The screen in 3b-0
   now catches this.

None of this helps if the curve is the wrong drug. Accuracy in reading is
worth nothing against the formulation and species traps in §4.

## 4. The five traps

Each produces a plausible wrong answer rather than an error.

**T-A. The analyte is not the drug.** The commonest trap, and it already
caught us. CvTdb lists an acetaminophen "IV" curve that is really
acetaminophen measured as a *metabolite* after IV phenacetin. Its shape
gives it away: it rises to a peak at 1 h. **An IV curve falls from its first
point.** If the peak is later than the end of dosing, the study is oral, or
the analyte is a metabolite, or the dosed form is a prodrug. Check what was
*dosed* against what was *measured*.

A salt is fine: morphine hydrochloride dosed and morphine measured is still
morphine. A prodrug is not: propacetamol dosed and acetaminophen measured is
a different kinetic question.

**T-B. Units.** `µg/mL`, `mg/L` and `ng/mL` all appear. `µg/mL = mg/L =
1000 ng/mL`. Molar units (`µM`, `nM`) need the molecular weight:
`ng/mL = µM × MW`. Time is often minutes.

**T-C. Wrong population.** CvTdb's other acetaminophen series has subjects
weighing 2.5 kg — neonates. Lombardo's parameters are adult population
values, so neonatal, paediatric, renally impaired or cirrhotic cohorts are
not comparable. Use healthy adults, and say so in `source` if the cohort is
unusual.

**T-D. Individual versus mean.** Lombardo reports population means (trap
T-5 in CLAUDE.md). If a paper gives individual subjects, average them at
each nominal time, and say how many subjects in `source`. If a point rests
on fewer subjects than the others because the rest were below the limit of
quantification, note it — the example file's last point is the mean of 2
subjects where the others are means of 6.

**T-E. Below the limit of quantification.** Drop those points; never record
them as zero or as half the limit without saying so.

---

## 5. The worked example

> **The worked example shows the format only — do not curate phenacetin.**
> It was curated against the v1 split, where phenacetin is a test compound.
> v2 is now the split of record (D-026) and phenacetin is a *training*
> compound there, so putting it in `profiles.csv` would be leakage. The
> checker refuses it, and a test pins that refusal. Curate only compounds
> in `data/splits_scaffold_balanced/test.csv`.

`data/profiles/example_phenacetin.csv`, from Raaflaub 1975 (PMID 1233222),
via EPA CvTdb series 90–95: six healthy adults, 3.56 mg/kg IV bolus,
concentrations in µg/mL converted to ng/mL, individuals averaged per time
point, four non-detects at 4 h dropped.

It checks out against the frozen parameters, which is the kind of sanity
check worth doing on your first few:

- Terminal half-life from the curve: **1.16 h**.
  From the split's own parameters, `t½ = ln2 · VDss / CL`
  = 0.693 × 1.40 / 1.26 = **0.77 h**. Same ballpark — a one-compartment
  model reading a multi-exponential curve will not match exactly, and does
  not need to.
- Observed `AUC(0→4 h)` = 2293 ng·h/mL. Predicted `AUC(0→∞)` = Dose/CL =
  **2822** ng·h/mL. Comparing those directly gives a 1.23-fold error, and
  **most of that is not prediction error** — it is comparing an area up to
  4 h against an area to infinity (trap T-2). Extrapolating the observed
  tail gives `AUC(0→∞)` = 2527, and the fold error drops to **1.12**.

That is the whole of trap T-2 in one drug: truncate the prediction or
extrapolate the observation, and say which you did.

---

## 6. Before you commit

```powershell
python scripts/06_check_profiles.py data/profiles/profiles.csv
```

Errors must be fixed. Warnings are the traps above — look at each one and
decide, rather than ignoring it. Run it on the example file first to see
what passing looks like.

Then commit the profile and your note about the cohort in the same commit,
as the working rules require, and tick the drug off in `TASKS.md`.

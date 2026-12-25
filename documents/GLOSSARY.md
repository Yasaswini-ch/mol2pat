# Glossary

Every term in the project, in plain English, with why it matters here.
Grouped by where you meet it. The team has a machine-learning background and
no pharmacology training, so the drug terms are explained from scratch and
the ML terms assume you know the basics.

---

## 1. Drug and body (pharmacokinetics)

**Pharmacokinetics (PK)** — what the body does to the drug: absorbs it,
spreads it, breaks it down, excretes it. The opposite direction from
pharmacodynamics, which is what the drug does to the body. PK is the whole
subject this project predicts.

**Clearance (CL)** — how fast the body removes a drug, expressed as a volume
of blood cleaned per hour. Mostly the liver and kidneys. *Here:* it sets how
steeply the curve falls. One of the two numbers we predict. Stored as
log10 L/h/kg.

**Volume of distribution (VDss)** — not a real volume. It is the volume the
drug *would* occupy if it were spread evenly throughout the body at the
concentration seen in blood. A drug that hides in fat gets a huge number.
*Here:* it sets how high the curve starts. The other number we predict.
Stored as log10 L/kg.

**AUC** — area under the concentration-time curve. Total exposure: how much
drug the body saw overall. *Here:* `AUC(0→∞) = Dose/CL` exactly, for any
linear model regardless of compartment count. That exactness is what lets us
calibrate on it.

**Cmax** — the peak concentration reached. Usually where side effects come
from. *Here:* `= Dose/V` for an instant IV injection.

**Half-life (t½)** — time for the concentration to halve. Sets dosing
frequency. *Here:* a sanity check — a predicted half-life wildly off the
paper's means something is wrong.

**IV, bolus, infusion** — intravenous, straight into a vein. A *bolus* is
injected all at once; an *infusion* is dripped in over minutes or hours.
*Here:* we use IV data only, because then we know 100% of the dose reached
the blood. A tablet is partly lost in the gut and liver first.

**One-compartment model** — treating the whole body as a single well-stirred
tank draining at a steady proportional rate. *Here:* our simulator. Simple
and usually adequate, but it misses the fast early drop in real drugs.

**NCA (non-compartmental analysis)** — reading AUC and Cmax straight off a
curve without assuming a model. *Here:* run it on the *observed* curve only.
Running it on our own simulated curve would just recover `Dose/CL` and prove
nothing (trap T-1).

**Saturable kinetics** — when the clearing machinery maxes out, so doubling
the dose more than doubles the exposure. *Here:* breaks our dose-linearity
assumption. It is why methotrexate and phenytoin were rejected as evaluation
drugs.

**ng/mL** — nanograms per millilitre, the concentration unit. A billionth of
a gram in about a fifth of a teaspoon. *Here:* fixed as the only internal
concentration unit, because converting wrongly is invisible and fatal.

**mg/kg** — dose scaled to body weight. A 70 kg adult given 70 mg received
1 mg/kg. *Here:* lets us compare doses across people of different sizes.

**mg/m²** — dose scaled to body *surface area*, common in cancer drugs.
*Here:* converting it to mg/kg needs the study cohort's own surface area and
weight. Doxorubicin needed this (D-049).

---

## 2. Chemistry

**SMILES** — a molecule written as a line of text. Aspirin is
`CC(=O)OC1=CC=CC=C1C(=O)O`. *Here:* the input to the entire project.

**InChIKey** — a fixed-length code identifying a molecule uniquely, whatever
way it was drawn or written. *Here:* the only safe way to check whether a
test drug secretly appears in training data. Invariant I-3 depends on it.

**Morgan fingerprint** — look at every atom, note its neighbourhood out to a
given radius, hash each pattern into one of N slots. You get N yes/no values.
*Here:* 2048 bits, radius 2. How a molecule becomes model input.

**Descriptor** — a single calculated property: molecular weight, greasiness,
ring count. *Here:* used alongside the fingerprint for VDss, where it
measurably helps, and not for clearance, where it does not (D-032).

**Scaffold (Bemis-Murcko)** — the molecule's skeleton once the dangling
side-groups are stripped off. Many different drugs share one skeleton.

---

## 3. Machine learning

**Train / calibration / test** — three separate piles. Learn from the first,
measure your error on the second, report on the third. *Here:* 852 / 183 /
183. The middle pile is what makes the confidence band possible and **must
never be trained on** (invariant I-4).

**Leakage** — test information sneaking into training, making results look
better than they are. *Here:* our parameters and evaluation drugs come from
the same source, so the same drug can appear twice. Removed by InChIKey, and
`tests/test_leakage.py` asserts it.

**Scaffold split** — splitting so that test molecules have skeletons never
seen in training. Harder and more honest than a random split, which lets
near-copies of a test drug sit in training.

**Conformal prediction** — build a confidence band by sorting your past
errors and reading off a percentile. No assumption about the shape of the
error distribution. *Here:* the core method. It works with any model
underneath, which is what makes it interesting.

**Split conformal** — the variant we use: fit on one split, calibrate on a
second, disjoint one.

**Coverage** — of all your predictions, what fraction had the truth land
inside the stated band. *Here:* the number the project exists to measure.
Promise 90%, measure 91.8%, and the band is honest.

**Marginal vs conditional** — *marginal* means right 90% of the time across
the whole population. *Conditional* would mean right 90% of the time for
*this particular* compound. *Here:* we can only guarantee the first. Writing
that a specific compound has 90% coverage is wrong, and it is an easy mistake
to make in prose (trap T-7).

**Exchangeability** — the assumption that calibration and test sets are drawn
from the same pool. *Here:* conformal needs it, and a scaffold split
deliberately breaks it, so coverage degrades out of distribution. That
degradation is a finding, not a defect (trap T-8).

**Constant-width interval** — the band is the same width for every molecule,
familiar or bizarre. *Here:* exactly our current limitation. It is why the
agent can only accept everything or refuse everything (trap T-6, D-048).

**Normalised conformal** — the fix: scale each compound's width by an
estimate of how hard it is. *Here:* written, tested, unused — because nothing
we have measured predicts difficulty (D-030).

**R²** — how much of the variation the model explains. 1.0 perfect, 0 no
better than always guessing the mean. *Here:* 0.336 on clearance. Low for
machine learning, normal for this problem.

**RMSE** — typical size of the error, in the same units as the target.

**Fold error** — predicted ÷ observed. "Within 2-fold" means between half and
double the truth. *Here:* matters more than R² in pharmacology, because
within 2× is often good enough to make a decision on.

**GMFE** — geometric mean fold error. 2.0 means the typical prediction is out
by 2×.

**AFE** — average fold error. Detects systematic bias: below 1.0 means we
under-predict on average.

**Random Forest** — many decision trees, each on a different slice, averaged.
*Here:* the baseline model, and hard to beat on small chemistry datasets.

**Chemprop / GNN** — a neural network that reads the molecule as a graph of
atoms and bonds instead of a pre-made fingerprint, learning its own features.

**Ensemble** — training the same model several times and comparing answers.
Disagreement is meant to flag unusual input. *Here:* it is the one
difficulty signal we have — Spearman +0.307 against error on clearance,
against −0.002 for structural similarity (D-030). Weak but usable: D-057
scales each compound's interval width by it.

**Applicability domain** — the region of chemical space where predictions can
be trusted. *Here:* we tried to build one on structural similarity and
could not (D-030).

---

## 4. How we work

**Digitisation** — reading data points off a printed graph by eye, because
the authors published a picture and not a table. *Here:* how we get real human
curves. Our own accuracy is about ±5% on read points, measured against a
paper's own table (D-050).

**Log scale** — plotting so each step up is a multiplication. *Here:* drug
curves decay exponentially, so on a log axis they become straight lines and
the tail is readable. A paper with a *linear* axis gives Cmax and nothing
else (D-054).

**Frozen split** — once cut, the piles never change. A better idea is a new
experiment under a new name, and the old split stays with its numbers
attached. *Here:* invariant I-2. Regenerating would invalidate every reported
number.

**Invariant** — a rule that must never be broken quietly. *Here:* seven of
them, in CLAUDE.md §2. Most guard against mistakes that produce plausible
wrong answers rather than errors.

**Trap** — a known way to get a confident wrong answer. *Here:* nine, in
CLAUDE.md §3.

**Decision record** — a numbered note giving the choice, the alternatives,
the evidence and the cost of reversing it. *Here:* 56 of them, in
[DECISIONS.md](DECISIONS.md). It is how four people avoid re-arguing the same
question, and how we answer "why did you do it that way?" in a review.

**Split of record** — the one split every reported number is measured on,
named in `data.py` as `SPLITS_OF_RECORD`.

---

## 5. Names you will see cited

**Lombardo 2018** — the source dataset for both clearance and VDss. Reports
clearance in mL/min/kg; we store L/h/kg, factor 0.06.

**Jia 2025** — the base paper. *J. Med. Chem.* 68(7) 7737–7750,
DOI 10.1021/acs.jmedchem.5c00340.

**Li 2024** — reports clearance R² of 0.546 and the descriptor result we
reproduced for VDss.

**PKSmart / CvT-DB / PK-DB** — public sources of human PK data and compound
names.

**PMC / PMCID** — PubMed Central and its article IDs, e.g. `PMC6746683`.
*Here:* every curated curve records the PMCID it was read from.

---

Last reviewed 25 Dec 2026.

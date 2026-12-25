# What this project is, in plain language

For the four of us, and for anyone who asks what we are doing.

`CLAUDE.md` is the handbook: rules, invariants, traps. This file is the
explanation. If the two ever disagree, `CLAUDE.md` wins — but tell someone,
because that means this file has gone stale.

Nobody on this team has a pharmacology background. Nothing here assumes one.

---

## The twenty-second answer

> We predict what a drug's concentration in the blood will look like over
> time, directly from its molecular structure — and unlike existing work, we
> attach a confidence band that carries a mathematical guarantee, and we
> measure whether that guarantee actually holds.

If you only remember two words: **honest uncertainty.**

---

## 1. The problem

Give someone a drug. Its concentration in the blood rises, then falls.
**That curve is what decides whether a dose works and whether it poisons
them.** Normally the only way to learn it is to run a clinical trial.

Two numbers mostly determine the shape of that curve:

| | | |
|---|---|---|
| **CL** | clearance | how fast the body removes the drug. Sets how steeply the curve falls. |
| **VDss** | volume of distribution | how widely the drug spreads into tissue rather than staying in blood. Sets how high the curve starts. |

Predict those two from the molecule alone and you can screen drug candidates
*before* anyone is dosed.

---

## 2. What already exists, and what is missing

People already predict CL and VDss from structure with machine learning, and
they do it moderately well. Published R² is around 0.5. That is a known
ceiling and the limit is **biological, not algorithmic** — see section 6.

**The gap is that these predictions come with no honest error bar.** A number
with no uncertainty cannot support a go/no-go decision. If a model says
"clearance is 5" and is silently wrong by tenfold, somebody makes a bad call
and nothing in the output warned them.

---

## 3. What we add

**One: a calibrated interval.** Not a guess at the error — a guarantee.

**Two: carried through to the curve, and then actually tested.** Not an
interval on a parameter, but on the quantity a clinician would read off the
curve. And measured: when we promise 90%, we check what fraction of the time
the truth really lands inside.

Say it this way, and not any other way:

> **The contribution is not a better predictor. It is that the uncertainty is
> honest and verified.**

Plenty of people predict clearance badly. Almost nobody states how badly with
a guarantee attached and then checks whether the guarantee held.

---

## 4. How the guarantee works (split conformal, in one paragraph)

Split the drugs three ways: **train**, **calibration**, **test**.

1. Fit the model on train only.
2. Run it on the calibration drugs, which it has never seen, and record how
   wrong it was on each one.
3. Take the 90th percentile of those errors. That is your interval width.
4. For a new drug, predict, then put that width either side.

The promise: the truth lands inside about 90% of the time. It needs no
assumption about the shape of the error distribution, which is why it is
called *distribution-free*. It needs **one** thing instead — see section 7,
because that one thing is where we found something.

---

## 5. THE MISTAKE TO NEVER MAKE WHEN DESCRIBING THIS

It is tempting to say "we put a band on clearance and volume, then combine
them to get a band on the curve."

**That is the opposite of what we do, and it would be wrong.** This is
invariant I-1.

- **AUC = Dose ÷ CL.** Depends on clearance *only*. An interval on clearance
  transfers to AUC exactly.
- **Cmax = Dose ÷ V** (for an IV bolus). Depends on volume *only*. Same.
- **But the concentration at, say, 4 hours depends on both.** And two 90%
  intervals **do not combine into a 90% interval** — the errors are
  correlated and the transformation is nonlinear. You would get something
  that looks like a guarantee and is not one.

So we calibrate on **the quantity being reported**, directly. The correct
sentence is:

> "We put the confidence band on the quantity we actually report, rather than
> on the parameters and hoping it carries over."

That distinction *is* the project, and we measured what the wrong version
costs. At one hour the honest interval is **37-fold** either side; the
propagated one is **25,619-fold**, and with a Bonferroni correction
65,642-fold. All three technically "cover", but only the first is a number
anyone could use (D-028, `studies/endpoint_vs_propagation/`).

The same study found a second thing worth knowing: past about 8 hours
*both* routes go vacuous — the honest interval reaches 1e9-fold at 24 h — so
a late concentration is not a reportable endpoint at this accuracy, however
you calibrate it.

---

## 6. Why the biology puts a ceiling on R²

Two kinds of protein decide a drug's fate:

- **Enzymes** — mostly CYP450, in the liver. They chemically chop the drug
  up. This is how most drugs are destroyed.
- **Transporters** — proteins in cell membranes that actively *pump* drugs
  into or out of cells, in the liver, kidney and gut. They decide how much
  drug ever reaches the enzymes.

Here is why that wrecks structure-based prediction: **a transporter
recognises a specific molecular shape, like a lock accepting one key.** Two
molecules that look nearly identical can be handled completely differently —
one gets pumped into the liver and destroyed, the other does not. A
fingerprint cannot see that.

That is why clearance is hard and will stay hard. It is not a modelling
failure.

### Two ways to turn a molecule into numbers

| | Answers | Example |
|---|---|---|
| **Fingerprint** | *What parts does this molecule contain?* | 2048 on/off bits for substructures |
| **Descriptors** | *What is this molecule like physically?* | molecular weight, logP (greasiness), polar surface area, hydrogen-bond counts |

This explains one of our results exactly. Adding descriptors **helped VDss**
(0.460 → 0.503) because spreading into tissue is driven by greasiness, and
logP measures greasiness directly. It **did not help clearance**, because
being recognised by an enzyme is about specific shape, not bulk physics. We
wrote that prediction down before running it, for that reason, and it held
(D-031, D-032).

### What R² is, and what it is not

R² is **how much of the variation between drugs the model explains.** 1.0 is
perfect; 0 means you would do as well always guessing the average. Our 0.336
means we capture about a third of the spread in clearance.

It matters because it is the yardstick everyone publishes, so it is how we
get compared.

**But R² says nothing about whether a model's confidence is honest.** A model
can have a brilliant R² and still claim certainty it has not earned. A model
can have a mediocre R² and be completely honest about it. Those are two
different questions, and nearly everyone measures only the first. The second
one is ours.

---

## 7. What we found

Split conformal's guarantee has exactly **one** requirement: the calibration
drugs and the test drugs must be the same kind of thing. You measure how
wrong the model is on calibration drugs and assume new drugs behave
similarly. The technical word is *exchangeability*.

**Our first split broke that by accident.** Molecules were grouped by their
core structure, and that grouping put all the chain-like molecules (no ring
at all) on one side: the calibration set had **zero** of them, the test set
had **40**.

So the calibration set had never seen how badly the model handles chain-like
molecules. The interval it produced was too narrow. **We promised 90% and
delivered 84.9%.**

We found it by *measuring* coverage, not by theory. We diagnosed the cause,
built a split that balances molecule types across all three sets, and
coverage went to **91.8%**.

**Why this is a real finding:** scaffold splitting is standard practice in
cheminformatics — everybody uses it to make tests harder and more honest. We
showed it can *silently break* conformal prediction's guarantee, and measured
the cost. See D-020, D-022, D-026, `studies/split_degeneracy/`, and
`notes/D-020-NOTE.md`.

---

## 8. Where we are

1,218 drugs from Lombardo 2018: 852 train, 183 calibration, 183 test.

| | |
|---|---|
| Clearance R² | 0.336 |
| VDss R² | 0.503 |
| **Coverage at a 90% promise** | **91.8%** (AUC), 90.7% (Cmax) |
| Interval width | 8.7-fold either side (AUC), 5.9-fold (Cmax) |
| Tests | 129 |
| Recorded decisions | 38 |

**The guarantee holds. That is the headline.**

The intervals are wide, and that is the honest answer rather than a
disappointing one — a narrow interval that fails its promise is worthless,
and `CLAUDE.md` §4 says to expect 3–5 fold.

### The four stages

| Stage | | State |
|---|---|---|
| 1 | Predict CL and VDss from structure | **done**, measured |
| 2 | Calibrate and simulate the curve | **done**, one gap: the 30% CV population band is assumed, not measured |
| 3 | Agent that declines to rank what it cannot be confident about | not started |
| 4 | Evaluate against real measured human curves | metrics done, **the headline validation is not** |

Stage 4 is the critical path. It needs `data/profiles/profiles.csv`:
concentration-time curves digitised from published papers. Everything else is
built and waiting on it. Read `PROFILES.md` before touching it — the traps
there produce plausible wrong answers rather than errors.

---

## 9. Questions you will be asked

**"Why is your R² only 0.33?"**

> Because that is roughly the published ceiling — Li 2024 got 0.546, Jia 2025
> got 0.48, on easier splits. The limit is biological: clearance depends on
> which enzymes and transporters recognise a molecule, which structure alone
> describes poorly. Our contribution is not the point prediction, it is that
> the interval around it is honest. We deliberately did not chase a better
> R², because tuning against the test set is how you get a number you cannot
> trust.

**"Why are your intervals so wide?"**

> Because that is what honesty costs at this accuracy. We can make them
> narrower at any time by weakening the guarantee, and then the number would
> mean nothing. We report the width and the coverage together.

**"Isn't conformal prediction standard?"**

> The method is. Applying it to the reported endpoint rather than to the
> parameters, carrying it through a PK model, and measuring coverage against
> real human curves is not — and we found that the standard splitting
> practice in this field silently breaks it.

**"This doesn't match your abstract. Why?"**

> The abstract describes propagating parameter intervals through the
> simulator, following the base paper. We implemented that and measured it:
> it over-covers, so it is valid, but at 25,619-fold width at one hour the
> interval cannot inform a dosing decision. We therefore calibrate on the
> reported endpoint instead, and keep propagation as the comparison arm —
> which is the figure that demonstrates the contribution.

The full record is D-040 and D-041. The abstract stands as approved.

And the gap is smaller than it looks: the base paper (Jia et al. 2025) does
**no** uncertainty work at all — zero mentions of conformal, confidence
interval, prediction interval, uncertainty or propagation in the full text
(D-041). Its hybrid framework pushes *point* parameters into a PBPK
simulation. So we did not depart from its method; we added uncertainty to a
paper that had none, and then measured which of the two ways to do that is
usable.

**"What's your evidence you didn't just tune until it looked good?"**

> Every number is committed with the hash of the code that produced it, every
> decision is in `DECISIONS.md` with a date, and for five experiments we
> wrote down what we expected *before* running them. Three of the five were
> wrong and they are all still recorded.

---

## 10. Where things are

| | |
|---|---|
| `CLAUDE.md` | the handbook — invariants, traps, contracts. Read before editing |
| `TASKS.md` | the board, ordered by person. Find your name |
| `DECISIONS.md` | every decision, dated, with its reasoning |
| `PROFILES.md` | how to curate a profile without falling into the five traps |
| `WORKFLOW.md` | pull, branch, test, push |
| `studies/` | the six measurement studies behind the claims |
| `results/` | the reported numbers, with commit hashes |

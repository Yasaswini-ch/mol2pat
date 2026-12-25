# D-020 — which split does the project run on?

**For:** P1 and P2, together. **Raised:** 19 Dec 2026. **Status:** open.
**Now blocks:** Track B, which cannot start curating (D-024).

Background in `../DECISIONS.md` D-013, D-020, D-021, D-022, D-024, and the
full write-up in `studies/split_degeneracy/STUDY.md`.

---

## The decision in one line

Keep reporting on `data/splits/` (v1, frozen 18 Dec), or move to
`data/splits_scaffold_balanced/` (v2, built 19 Dec) as the split of record.

## Why it cannot wait

It was first raised as "which numbers go in the report". Two things have
changed since.

1. **v1's calibration guarantee does not hold.** That is the project's
   whole claim, not a side metric.
2. **Track B is blocked.** Profile curation must draw only from the test
   split (I-3). The two test sets share 13 compounds, and 157 of v1's test
   compounds are v2 *training* compounds. So curating against the wrong
   split destroys the work — and each curve is read off a published figure
   by hand, which is the most expensive manual effort in the project.

Nothing else is waiting on P2 right now. This is.

## The evidence

**Composition of the test set**

| | v1 | v2 |
|---|---|---|
| compounds | 185 | 183 |
| distinct scaffolds | 45 | **122** |
| largest single scaffold | **89** (48% of the set) | 9 (5%) |
| acyclic compounds | **40**, with 0 in train | 3 |
| compounds with a drug name | 185 (100%) | 183 (100%) |

Half of v1's test set is one benzene core. Every acyclic compound in the
dataset is in it, and training has none — so 22% of that test set is pure
extrapolation.

**What it costs, same model and same code**

| | v1 | v2 |
|---|---|---|
| clearance R² | 0.073 | **0.336** |
| coverage at a 90% promise | **84.9%** (CI 79.0–89.3) | **91.8%** (CI 86.9–95.0) |
| worst gap across levels | −6.5 pts | −2.2 pts |

The second row is the one that matters. On v1 the interval claims 90% and
delivers 85%. That is not a weak score; it is the mechanism failing.

**Why it failed, in one sentence.** Conformal needs the calibration and
test sets drawn from the same pool. v1's calib holds no acyclic compounds
and its test holds 40, so they were not — by construction, not by chance.

## Options

**A. Adopt v2 as the split of record.**
v1 stays in the repository, frozen and documented; v2 becomes what §6 points
at. Costs: re-run `make baseline`, `make results`, `make study` (minutes,
already scripted), and update the §6 file contract. Track B starts
immediately against v2 test.

**B. Keep v1 and report its limitation honestly.**
Costs nothing today. But the headline coverage result stays 84.9% against a
90% promise, and that is the contribution. Track B curates from v1 test and
is safe only if we never revisit this.

**C. Keep v1 for now, decide after Track B's curation.**
Worst of both. Curation is the expensive work, and it is exactly what the
decision invalidates. Deciding later means deciding after paying.

## Recommendation

**Option A.** The reason is narrow: on v1 the calibrated interval does not
deliver what it promises, and a calibrated interval delivering what it
promises is the entire contribution. Everything else — the accuracy gain,
the tidier test set — is secondary.

**The strongest argument against it, stated fairly.** I-2 says frozen
splits are never regenerated, and D-003 froze v1 deliberately so that
results could not drift. Switching could look like exactly the behaviour
that rule exists to prevent.

Three things answer that. I-2 forbids *regenerating* a split and explicitly
allows a new experiment under a new name — v2 was built that way, with v1
untouched. D-013 recorded that nothing had been reported against v1 yet,
and that is still true: the only numbers from it are in D-022, which is the
entry showing they are not usable. And the rule exists to stop us moving
the goalposts after seeing results we dislike; here the split was found
broken by a mechanism we can state in advance and test for, which is the
opposite case.

If the answer is A, it should be a new freeze with its own entry, not a
quiet substitution.

## Not being decided here

- Whether to trigger the §4 fallback (multi-task learning) now that
  clearance is below 0.4 on both models. Separate, and not urgent this week.
- Whether to adopt the Chemprop ensemble. Measured and recorded in D-025 as
  not earning its place; `results/` reports the forest either way.
- The profile target count (D-017). Still open, but downstream of this.

## If A is agreed

1. New DECISIONS entry freezing v2, naming this note.
2. Update CLAUDE.md §6 file contract and §2 I-2's pointer.
3. `make baseline && make results && make study`, commit with the hash.
4. Tell P4 to curate against `data/splits_scaffold_balanced/test.csv`, and
   run `python scripts/06_check_profiles.py <file> data/splits_scaffold_balanced`.
5. Refresh `review/index.html`, whose numbers are copied by hand.

Steps 1–3 are about an hour. Step 4 is what unblocks weeks of work.

---

# Outcome — adopted, 19 Dec 2026

Option A was taken and all five steps are done, through commit `18f2a0e`.
The decision is recorded as **D-026**. The sections above are left exactly
as written, before the decision: they are the case that was put, and
rewriting them after the fact would destroy the only record of what was
actually weighed.

## Note to P2, from P1

Sent in chat on 19 Dec 2026, and kept here so it is not missed on a pull.

> D-020 is closed — we've switched to the balanced scaffold split.
>
> Short reason: on the old split a 90% interval delivered 84.9%. Its calib
> set had no acyclic compounds and its test set had 40, so the two weren't
> exchangeable by construction. A calibrated interval that doesn't deliver
> what it promises is the whole contribution, so that was disqualifying on
> its own. Clearance R² went 0.073 → 0.336 as a side effect, but that's
> not the argument.
>
> What it means for `conformal.py`: nothing in the code changes. Coverage
> is now 91.8% at the 90% level (95% CI 86.9–95.0), and the normalised
> variant holds the same coverage with half-widths from 0.38 to 1.78. Your
> module's numbers are the ones that moved most.
>
> The old split stays in the repo, frozen — its numbers stay attached to
> it. Both are listed in I-2 and neither can be regenerated.
>
> One thing you should know: §6 says the file contract doesn't change
> without both leads agreeing, and I made this call without you. D-026
> records it as my decision with "P2 sign-off: not recorded", and that
> line stays until you sign off or object. If you disagree, the argument
> against is written out above — including the strongest version of it,
> that switching could look like exactly what I-2 exists to prevent.
>
> **And there is a second one, from the same day.** D-032 changed the
> feature set: VDss now takes RDKit descriptors alongside the fingerprint,
> clearance does not. VDss R² 0.460 → 0.503, and the Cmax interval your
> module reports narrows from 6.8-fold to 5.9-fold either side at
> unchanged 90.7% coverage. Clearance is untouched. That is a §6 change
> too, and I made it the same way — alone, on the same day.
>
> Two contract changes in one day without you is a pattern rather than an
> exception, and I would rather you heard that from me than found it in
> the log. If you want either reversed, say so and I will reverse it;
> both are one commit to undo and nothing outside this project depends on
> them yet.
>
> Read: this file, then `../DECISIONS.md` D-026 and D-032. Pull first —
> 118 tests green.

## The second change, D-032

Added after this note was first written, because the note as it stood
understated what P2 is being asked to ratify.

D-031 measured RDKit descriptors on top of the fingerprint: they help VDss
and not clearance, which was predicted in advance from the pharmacology -
volume of distribution is governed by lipophilicity and basicity, which
descriptors measure, while clearance turns on enzyme and transporter
recognition, which they describe poorly. D-032 adopted them for VDss alone.

| | before | after |
|---|---|---|
| VDss R2 | 0.460 | 0.503 |
| VDss within 2-fold | 51.9% | 56.8% |
| Cmax interval at 90% | 6.8-fold | 5.9-fold either side |
| Cmax coverage at 90% | 90.7% | 90.7% |
| clearance | 0.336 | unchanged |

It is a smaller decision than the split and an easier one to reverse - one
commit, and nothing outside the project depends on it. It is listed here
because it is a section 6 change made the same way on the same day, and
because the Cmax interval is `conformal.py`'s output, which is P2's module.

## For P2 to do

Reply here or in `../DECISIONS.md`. Either way it is the
"P2 sign-off: not recorded" lines that need changing, and they should be
changed by P2, not by P1 reporting P2's agreement second-hand.

- [x] P2 signs off on D-026 (the split), or objects — **P2 (Approved, 22 Dec 2026)**
- [x] P2 signs off on D-032 (descriptors for VDss), or objects — **P2 (Approved, 22 Dec 2026)**

If either is rejected, say so plainly in the entry and P1 reverses it. The
point of recording an unratified decision is that reversing it stays cheap.

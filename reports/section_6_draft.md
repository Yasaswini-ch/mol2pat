# §6 Why we did not pursue a better predictor — draft prose

Draft 31 Dec 2026 by P1, for `reports/PAPER_SKELETON.md` §6. Prose to be
edited, not notes. Short by design: a page.

> **One thing to get right, and it is the reason this section needs care.**
> D-073 gives six reasons for this decision and **only three of them belong in
> a paper.** The other three are real and were decisive for the project — that
> swapping the predictor would invalidate 24 files across 8 studies, that P1 is
> unavailable from 3 February, and that submission is 1 March. Those are
> project-management reasons. They justified the decision; they do not justify
> it *to a reader*, and putting them in the paper would invite the reviewer to
> conclude we ran out of time. **Keep them in the decision record where they
> belong.** What follows is the subset that stands on its own.

---

## 6 Why we did not pursue a better predictor

Our clearance R² of 0.336 is below the published 0.48, and a reader is entitled
to ask why we did not close that gap before reporting a calibration layer built
on top of it. Three reasons, in order of weight.

### 6.1 The predictor is instrumental to the claim, not part of it

The object of this work is a confidence band with a stated coverage level and a
measurement of whether it is achieved. That object is unchanged by the accuracy
of the predictions underneath it: conformal calibration is **distribution-free**
and makes no assumption about the quality of the underlying model. A better
predictor produces smaller residuals and therefore narrower intervals at the
same nominal coverage — a quantitative improvement in usefulness — but it does
not alter what is being promised, nor whether the promise is kept.

Put concretely: the 90% AUC interval is currently ±8.7-fold. A predictor
reaching the published ceiling would narrow that, and the narrowing would be
worth having. It would not change the fact that the interval covers 91.8% of
held-out compounds against a 90% claim, which is the result.

This is also why the trigger governing this decision was rewritten to read on
**coverage rather than on R²** (D-074). The question a calibration paper must
ask of its predictor is not "is it accurate enough" but *"does the band still
deliver what it promises, at a width someone can act on?"* Today it does.

### 6.2 The comparison is not like-for-like, so the gap is smaller than it looks

§2.3 sets this out and it is not repeated here beyond the essential: 0.48 was
obtained on an approximately 88%/12% split with leakage controlled only by
removing training compounds sharing identical descriptors, and the words
*scaffold*, *Murcko* and *Bemis* appear nowhere in that paper. Their test
compounds share core structures with their training set; ours do not, and we
deduplicate by InChIKey besides.

The two numbers therefore measure different tasks, and the lower one measures
the harder. **How much of the 0.14 gap is attributable to split difficulty we
did not determine**, and we do not claim it accounts for all of it. Determining
it would require reproducing their protocol on our data, which is a worthwhile
experiment and one we did not run.

### 6.3 The remaining headroom is likely physical rather than algorithmic

Clearance is set by metabolic enzyme and transporter activity and by
between-person variability. Reported accuracy in this area has been roughly
stable across model classes — random forests, consensus models and
message-passing networks alike — which is the pattern expected when the
limiting factor is the information available in a structure rather than the
capacity of the model reading it.

Our own §4.4 result is consistent with that reading, and is the nearest thing
we have to direct evidence for it: structural similarity to the training set
carries **no** information about this model's error (Spearman −0.002 over 183
compounds). A representation whose neighbourhood structure does not predict
where the model fails is unlikely to be the thing holding the model back; one
fluorine blocking a site of metabolism can move clearance several-fold while
barely moving a fingerprint.

This is an inference, not a proof, and we mark it as such.

### 6.4 What we did not do, and what would settle it

We prepared but did not run a multi-task extension with fraction-unbound and
Caco-2 permeability as auxiliary tasks — the two endpoints for which
substantially more public data exists. We report this rather than omitting it,
and note two things learned in preparing it that bear on anyone attempting it:

- The auxiliary data is less plentiful than "far more data exists" suggests:
  1,797 and 906 compounds against our training split of 852, before any
  deduplication.
- **A multi-task model shares one encoder, so auxiliary labels for a
  calibration or test compound fit the representation to a compound we then
  evaluate on.** This is not label leakage and it is invisible to a leakage test
  that checks only the three splits of the primary target, but it is what such
  tests exist to prevent. Calibration and test compounds must be treated
  **identically**, because conformal coverage requires them to be exchangeable;
  an auxiliary table covering one and not the other voids every coverage figure
  reported here.

**What would change the decision** is not a better R². It is either the
calibration claim failing — coverage falling short of its nominal level, or the
width needed to reach it ceasing to be decision-useful — or evidence that the
representation, rather than the biology, is the binding constraint. §4.2 and
§4.4 respectively are where those would show up, and neither does at present.

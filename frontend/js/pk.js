/* One-compartment IV kinetics, for drawing only.
 *
 * This is the ONE formula that exists in both Python and JavaScript, and it
 * is here deliberately rather than by accident. `src/mol2pat/simulate.py` is
 * the authority; this file redraws the same closed form so the page can
 * animate a curve without a server round trip.
 *
 * Everything that gets REPORTED - AUC, Cmax, the interval, coverage - is
 * computed in Python and arrives in the bundle already. Nothing in this file
 * produces a number the page states as a result. If that ever stops being
 * true, the number belongs in the generator instead.
 *
 *   k    = CL / V
 *   C(t) = (D / V) * exp(-k t)        bolus, mg/L, then x1000 for ng/mL
 *
 * and for a zero-order infusion of the same dose over T hours at rate
 * R0 = D / T, which is what the run panel draws:
 *
 *   C(t) = (R0 / CL) * (1 - exp(-k t))        for t <= T
 *   C(t) = C(T) * exp(-k (t - T))             for t >  T
 *   AUC  = D / CL                             still exactly, either way
 *   Cmax = C(T)                               at the end of infusion
 *
 * Copied from simulate.py's docstring rather than re-derived, because the
 * two must agree to the digit. AUC is unchanged by the infusion, so
 * nothing the page REPORTS moves; only the shape of the drawn curve does.
 */
(function (global) {
  'use strict';

  var NG_PER_ML_FROM_MG_PER_L = 1000.0;

  function eliminationRate(cl, vdss) {
    return cl / vdss;
  }

  /* `infusionMin` is optional and defaults to a bolus, so every existing
   * caller keeps the behaviour it had. */
  function concentration(cl, vdss, dose, t, infusionMin) {
    var k = eliminationRate(cl, vdss);
    if (!(infusionMin > 0)) {
      return (dose / vdss) * Math.exp(-k * t) * NG_PER_ML_FROM_MG_PER_L;
    }
    var tInf = infusionMin / 60.0;
    var plateau = (dose / tInf) / cl;
    var value;
    if (t <= tInf) {
      value = plateau * (1 - Math.exp(-k * t));
    } else {
      value = plateau * (1 - Math.exp(-k * tInf)) * Math.exp(-k * (t - tInf));
    }
    return value * NG_PER_ML_FROM_MG_PER_L;
  }

  /* The steady-state ceiling an infusion approaches but never reaches,
   * R0 / CL. Only useful for working out when a rising curve crosses a
   * threshold. */
  function plateauOf(cl, dose, infusionMin) {
    return (dose / (infusionMin / 60.0)) / cl * NG_PER_ML_FROM_MG_PER_L;
  }

  /* Peak concentration: at t=0 for a bolus, at end of infusion otherwise. */
  function peakOf(cl, vdss, dose, infusionMin) {
    if (!(infusionMin > 0)) return dose / vdss * NG_PER_ML_FROM_MG_PER_L;
    return concentration(cl, vdss, dose, infusionMin / 60.0, infusionMin);
  }

  /* Fraction of the dose the body has finished with, by mass balance:
   * dose = eliminated + still in the body + not yet infused. Reading it
   * off the balance rather than integrating keeps it exact for both
   * shapes and needs no separate formula per phase. */
  function clearedBy(cl, vdss, dose, t, infusionMin) {
    var inBody = concentration(cl, vdss, dose, t, infusionMin) /
      NG_PER_ML_FROM_MG_PER_L * vdss;
    var pending = 0;
    if (infusionMin > 0) {
      var tInf = infusionMin / 60.0;
      pending = t < tInf ? dose * (1 - t / tInf) : 0;
    }
    return Math.min(1, Math.max(0, 1 - (inBody + pending) / dose));
  }

  /* Sample the curve at `steps` points from 0 to tMax hours. */
  function curve(cl, vdss, dose, tMax, steps, infusionMin) {
    var points = [];
    for (var i = 0; i <= steps; i++) {
      var t = (i / steps) * tMax;
      points.push([t, concentration(cl, vdss, dose, t, infusionMin)]);
    }
    return points;
  }

  function halfLife(cl, vdss) {
    return Math.LN2 / eliminationRate(cl, vdss);
  }

  /* Virtual patients: lognormal CL and V at a coefficient of variation we
   * ASSUME rather than measured. The caller must label these as assumed and
   * must never draw them as a calibrated interval (I-7, T-5). Seeded, so the
   * same compound always shows the same patients. */
  function population(cl, vdss, dose, tMax, n, cv, seed) {
    var state = seed >>> 0 || 1;
    function rand() {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    }
    function gauss() {
      var s = 0;
      for (var i = 0; i < 6; i++) s += rand();
      return s - 3;
    }
    var sigma = Math.sqrt(Math.log(1 + cv * cv));
    var out = [];
    for (var p = 0; p < n; p++) {
      var c = cl * Math.exp(sigma * gauss() - 0.5 * sigma * sigma);
      var v = vdss * Math.exp(sigma * gauss() - 0.5 * sigma * sigma);
      out.push(curve(c, v, dose, tMax, 24));
    }
    return out;
  }

  global.PK = {
    concentration: concentration,
    curve: curve,
    halfLife: halfLife,
    population: population,
    plateauOf: plateauOf,
    peakOf: peakOf,
    clearedBy: clearedBy,
    CV_ASSUMED: 0.30
  };
})(window);

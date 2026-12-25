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
 */
(function (global) {
  'use strict';

  var NG_PER_ML_FROM_MG_PER_L = 1000.0;

  function eliminationRate(cl, vdss) {
    return cl / vdss;
  }

  function concentration(cl, vdss, dose, t) {
    return (dose / vdss) * Math.exp(-eliminationRate(cl, vdss) * t) * NG_PER_ML_FROM_MG_PER_L;
  }

  /* Sample the curve at `steps` points from 0 to tMax hours. */
  function curve(cl, vdss, dose, tMax, steps) {
    var points = [];
    for (var i = 0; i <= steps; i++) {
      var t = (i / steps) * tMax;
      points.push([t, concentration(cl, vdss, dose, t)]);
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
    CV_ASSUMED: 0.30
  };
})(window);

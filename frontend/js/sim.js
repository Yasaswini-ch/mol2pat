/* sim.js - the run, played rather than plotted.
 *
 * A curve on a page is a finished object: you read it, you do not watch it
 * happen. This plays the same arithmetic forward in time, so the thing a
 * reader takes away is that a dose enters a body, spreads, and is cleared -
 * and that the model is a claim about how fast.
 *
 * WHAT IT MAY AND MAY NOT SHOW
 *
 * The model predicts two whole-body numbers, CL and VDss. It makes no
 * tissue-level prediction whatever, so nothing here animates a drug
 * arriving at the liver, filling the kidneys, or reaching the brain. That
 * would be a picture of a computation this project never performed, and it
 * is the exact failure the rest of the page exists to avoid.
 *
 * What one compartment DOES say is that the drug mixes instantly and
 * evenly. So the whole shell shades together, as one quantity. The
 * uniformity is not a shortcut in the drawing - it IS the model, drawn
 * honestly, and it is the assumption a reader most needs to see.
 *
 * The concentration shown is C(t) = (D/V) * e^(-kt), the same closed form
 * as pk.js and simulate.py. No interval is drawn around the body: the
 * calibrated interval attaches to AUC (I-1) and is reported as a figure.
 */
(function (global) {
  'use strict';

  /* One hue, light to dark: a magnitude, so a sequential ramp and never a
   * rainbow. These are multiply factors over the artwork, not final
   * colours over the artwork, so the low end is pure white - a no-op that
   * leaves the illustration exactly as drawn.
   *
   * The high end is deliberately gentle. A saturated top turned the figure
   * into a flat blue cut-out and threw away the anatomy the illustration
   * is there to show; the drawing has to stay legible at every point in
   * the run. The colour is a supporting cue and the number beside it
   * carries the quantity. */
  var RAMP = [
    [0.00, [255, 255, 255]],
    [0.25, [240, 246, 252]],
    [0.50, [224, 236, 248]],
    [0.75, [206, 226, 243]],
    [1.00, [184, 213, 238]]
  ];

  function shade(fraction) {
    var f = Math.max(0, Math.min(1, fraction));
    for (var i = 1; i < RAMP.length; i++) {
      if (f <= RAMP[i][0]) {
        var lo = RAMP[i - 1], hi = RAMP[i];
        var t = (f - lo[0]) / (hi[0] - lo[0]);
        return 'rgb(' + [0, 1, 2].map(function (c) {
          return Math.round(lo[1][c] + t * (hi[1][c] - lo[1][c]));
        }).join(',') + ')';
      }
    }
    return 'rgb(184,213,238)';
  }

  /* Concentration spans decades, so the shade follows log10 and not the
   * raw value: on a linear ramp everything past the first half-life would
   * be the same near-white and the drug would look gone while it is not.
   *
   * The ramp spans THIS run's own range - peak down to whatever is left at
   * the end - rather than a fixed window. Against a fixed three decades,
   * three half-lives moved the colour through barely a third of the ramp
   * and the body looked almost unchanged while seven eighths of the dose
   * was cleared. The colour is a relative reading; the number beside it is
   * the absolute one. */
  function fractionOf(conc, peak, floor) {
    if (!(conc > 0) || !(peak > 0)) return 0;
    var bottom = floor > 0 && floor < peak ? floor : peak / 1000;
    if (conc <= bottom) return 0;
    return Math.log10(conc / bottom) / Math.log10(peak / bottom);
  }

  function run(options) {
    var state = {
      t: 0,
      playing: false,
      speed: options.speed || 1,
      tMax: options.tMax,
      raf: null,
      wall: null
    };

    function clamp() {
      if (state.t > state.tMax) state.t = state.tMax;
      if (state.t < 0) state.t = 0;
    }

    function frame(now) {
      if (!state.playing) return;
      if (state.wall === null) state.wall = now;
      var elapsed = (now - state.wall) / 1000;
      state.wall = now;
      state.t += elapsed * state.speed;
      if (state.t >= state.tMax) {
        state.t = state.tMax;
        state.playing = false;
        options.onEnd && options.onEnd();
      }
      options.onTick(state.t);
      if (state.playing) state.raf = global.requestAnimationFrame(frame);
    }

    return {
      state: state,
      play: function () {
        if (state.playing) return;
        if (state.t >= state.tMax) state.t = 0;
        state.playing = true;
        state.wall = null;
        state.raf = global.requestAnimationFrame(frame);
        options.onPlay && options.onPlay();
      },
      pause: function () {
        state.playing = false;
        if (state.raf) global.cancelAnimationFrame(state.raf);
        options.onPause && options.onPause();
      },
      seek: function (t) {
        state.t = t;
        clamp();
        options.onTick(state.t);
      },
      reset: function () {
        state.t = 0;
        options.onTick(0);
      },
      setSpeed: function (s) { state.speed = s; }
    };
  }

  global.Sim = { shade: shade, fractionOf: fractionOf, run: run };
})(window);

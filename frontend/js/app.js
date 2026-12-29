/* Wiring. Reads window.MTP_BUNDLE and fills the page.
 *
 * No number is written in this file. Where you see a figure in the copy it
 * is interpolated from the bundle, so `make frontend` after `make results`
 * updates the prose as well as the charts. That is the whole reason the
 * generator exists - see the header of scripts/25_build_frontend.py.
 */
(function () {
  'use strict';

  var B = window.MTP_BUNDLE;
  var NS = 'http://www.w3.org/2000/svg';

  function $(id) { return document.getElementById(id); }

  function svgEl(name, attrs, text) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) {
        node.setAttribute(key, attrs[key]);
      }
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function pct(value, places) {
    return (value * 100).toFixed(places === undefined ? 1 : places) + '%';
  }

  function fold(halfWidthLog10) {
    return Math.pow(10, halfWidthLog10);
  }

  function sig(value, digits) {
    if (value === null || value === undefined || !isFinite(value)) return '—';
    return Number(value).toPrecision(digits || 3);
  }

  if (!B) {
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="wrap"><p class="note">The data bundle did not load. ' +
      'Run <code>make frontend</code> to generate <code>frontend/data/bundle.js</code>.</p></div>');
    return;
  }

  var P = B.provenance;
  var COV = {
    cl: B.coverage.cl.filter(function (r) {
      return Math.abs(r.nominal - (1 - P.headline_alpha)) < 1e-9;
    })[0],
    vdss: B.coverage.vdss.filter(function (r) {
      return Math.abs(r.nominal - (1 - P.headline_alpha)) < 1e-9;
    })[0]
  };
  var Q = B.quantiles_90;
  var byKey = {};
  B.compounds.forEach(function (c) { byKey[c.inchikey] = c; });

  /* ---- glossary ----------------------------------------------------
   *
   * The audience for this page is machine-learning people with no
   * pharmacology, so every domain word is a small wall. The Rosetta
   * section translates each one once; this repeats the translation
   * wherever the word is actually used, on hover, so nobody has to scroll
   * back. Mark a term in the HTML with
   *   <b class="gl" data-gl="coverage">coverage</b>
   */
  var GLOSSARY = {
    clearance: ['Clearance (CL)',
      'The decay rate of the exponential — how fast the drug leaves. Bigger CL, faster fall.'],
    volume: ['Volume of distribution (VDss)',
      'The amplitude — where the curve starts. Bigger V spreads the same dose thinner, so the peak is lower.'],
    auc: ['AUC(0→∞)',
      'The integral of the concentration curve: total exposure. For an IV dose it is exactly Dose / CL.'],
    cmax: ['Cmax',
      'The peak concentration. For an instant dose it is exactly Dose / V.'],
    halflife: ['Half-life',
      'ln 2 divided by the decay rate. The time for the concentration to halve.'],
    conformal: ['Split conformal prediction',
      'A distribution-free prediction interval: take absolute residuals on a held-out split, read off the quantile you need, use it as the half-width. Assumes no noise model.'],
    coverage: ['Coverage',
      'Empirical calibration. Of the intervals we claim are 90%, what fraction actually contain the truth.'],
    marginal: ['Marginal, not conditional',
      'The guarantee holds averaged over the test distribution. It says nothing about any one compound.'],
    scaffold: ['Scaffold split',
      'An out-of-distribution split: test molecules have cores never seen in training. Like splitting by author instead of i.i.d.'],
    spread: ['Ensemble spread',
      'How much the ensemble members disagree — the standard epistemic-uncertainty proxy.'],
    calibset: ['Calibration split',
      'A third split, disjoint from train and test. The model never fits on it; its residuals set the interval width.'],
    wilson: ['Wilson interval',
      'A confidence interval for a proportion that behaves near 0 and 1. Here: how precisely we know the coverage from 183 samples.'],
    tanimoto: ['Tanimoto similarity',
      'Jaccard overlap between two fingerprint bit-sets. 1 is identical, 0 shares nothing.'],
    cv: ['Coefficient of variation',
      'Standard deviation over the mean. The 30% here is assumed from the literature, not measured by us.']
  };

  (function glossary() {
    var tip = document.createElement('div');
    tip.className = 'tip is-fixed';
    tip.setAttribute('role', 'status');
    document.body.appendChild(tip);

    function wire(node) {
      var entry = GLOSSARY[node.dataset.gl];
      if (!entry) return;
      node.setAttribute('tabindex', '0');
      node.setAttribute('aria-label', entry[0] + ': ' + entry[1]);
      function show() {
        tip.innerHTML = '';
        var strong = document.createElement('strong');
        strong.textContent = entry[0];
        var span = document.createElement('span');
        span.textContent = entry[1];
        tip.appendChild(strong);
        tip.appendChild(span);
        var box = node.getBoundingClientRect();
        tip.style.left = Math.min(window.innerWidth - 150,
          Math.max(150, box.left + box.width / 2)) + 'px';
        tip.style.top = box.top + 'px';
        tip.classList.add('is-on');
      }
      function hide() { tip.classList.remove('is-on'); }
      node.addEventListener('mouseenter', show);
      node.addEventListener('focus', show);
      node.addEventListener('mouseleave', hide);
      node.addEventListener('blur', hide);
    }

    /* Terms also appear in copy this file writes later, so expose the
     * wiring and run it again after each render. */
    window.__wireGlossary = function (root) {
      Array.prototype.forEach.call(
        (root || document).querySelectorAll('.gl'), wire);
    };
    window.__wireGlossary();
  })();

  /* ---- header and footer ------------------------------------------ */

  $('stamp').textContent = P.commit + (P.dirty ? ' · dirty' : '') + ' · ' + P.generated;
  $('provenance').textContent =
    'split ' + P.split + ' · ' + P.split_dir + ' · model ' + P.model +
    ' · commit ' + P.commit + (P.dirty ? ' (working tree dirty — not a committed result)' : '') +
    ' · generated ' + P.generated;

  /* ---- motion helpers ------------------------------------------------ */

  var STILL = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Run something the first time an element is seen, and never again.
   *
   * "Never again" is the whole point. The bench curve and the dial redraw
   * on every interaction, and an entrance animation that replayed on each
   * redraw would be noise attached to the reader's own clicks rather than
   * to their arrival. */
  function onFirstView(element, run) {
    if (!element) return;
    if (STILL || !window.IntersectionObserver) { run(); return; }
    if (element.dataset.seen) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || element.dataset.seen) return;
        element.dataset.seen = '1';
        observer.disconnect();
        run();
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    observer.observe(element);
  }

  /* Ease out, so the number decelerates onto its value instead of stopping
   * dead on it. */
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function countUp(nodes, duration) {
    Array.prototype.forEach.call(nodes, function (node) {
      var to = parseFloat(node.dataset.to);
      var dp = parseInt(node.dataset.dp, 10) || 0;
      var pre = node.dataset.pre || '';
      var post = node.dataset.post || '';
      var settled = pre + to.toFixed(dp) + post;
      if (STILL || !isFinite(to)) { node.textContent = settled; return; }
      onFirstView(node, function () {
        if (document.hidden) { node.textContent = settled; return; }
        var span = duration || 900;
        var started = null;
        function frame(now) {
          if (started === null) started = now;
          var t = Math.min(1, (now - started) / span);
          node.textContent = pre + (to * easeOut(t)).toFixed(dp) + post;
          if (t < 1) { window.requestAnimationFrame(frame); return; }
          /* Land on the string the page would have rendered anyway, not on
           * whatever the last frame's arithmetic produced. */
          node.textContent = settled;
        }
        window.requestAnimationFrame(frame);
      });
    });
  }

  /* Stroke a path on as if it were being drawn. Returns quietly for a node
   * with no geometry, so a caller never has to check. */
  function drawPath(path, duration) {
    if (!path || STILL || !path.getTotalLength || document.hidden) return;
    var length = path.getTotalLength();
    if (!(length > 0)) return;
    /* Frame loop rather than a transition, for the same reason as
     * growBars - and here the stakes are higher. If a declared transition
     * never fires, the path is left fully dashed off, which is an INVISIBLE
     * curve rather than merely an unanimated one. The loop always ends by
     * clearing the dash properties outright, so the final state is the
     * plain stroke the chart would have drawn with no motion code at all. */
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    tween(duration || 900, function (eased, t) {
      if (t < 1) {
        path.style.strokeDashoffset = length * (1 - eased);
        return;
      }
      path.style.strokeDasharray = '';
      path.style.strokeDashoffset = '';
    });
  }

  /* Drive a value from 0 to 1 over a duration, calling back each frame.
   *
   * Used instead of a CSS transition wherever the thing being animated is
   * SVG geometry. Setting style.width on a rect DOES resize it here, but a
   * transition declared on that property never fires, so a transition-based
   * grow leaves the bars either frozen at zero or already full - both of
   * which were seen while building this. A frame loop behaves the same way
   * in every engine, and the arithmetic is the same arithmetic the counter
   * already uses. */
  function tween(duration, step) {
    var started = null;
    function frame(now) {
      if (started === null) started = now;
      var t = Math.min(1, (now - started) / duration);
      step(easeOut(t), t);
      if (t < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  /* Grow horizontal bars from their baseline on first view.
   *
   * Width is written through style in SVG user units - the same units the
   * attribute uses, so the viewBox scales both identically - and the
   * attribute is left alone as the value any browser that ignores the CSS
   * property still renders. */
  function growBars(svg, stagger) {
    if (!svg || STILL) return;
    onFirstView(svg, function () {
      /* A hidden tab does not run animation frames, so starting here would
       * set every bar to zero width and leave it there until the reader
       * came back to find an empty chart. The drawn chart is already
       * correct; skipping the entrance is the safe direction. */
      if (document.hidden) return;
      Array.prototype.forEach.call(svg.querySelectorAll('rect.bar-grow'),
        function (rect, i) {
          var target = parseFloat(rect.getAttribute('width'));
          if (!isFinite(target)) return;
          var wait = i * (stagger === undefined ? 55 : stagger);
          rect.style.width = '0px';
          window.setTimeout(function () {
            tween(620, function (eased, t) {
              /* Hand the exact target back at the end rather than the last
               * frame's product, so the bar matches its attribute. */
              rect.style.width = (t < 1 ? target * eased : target) + 'px';
            });
          }, wait);
        });
    });
  }

  /* ---- hero -------------------------------------------------------- */

  (function hero() {
    var tiles = [
      {
        value: pct(COV.cl.empirical),
        number: (COV.cl.empirical * 100).toFixed(1), decimals: 1, suffix: '%',
        label: 'of held-out truths fell inside their AUC interval',
        note: 'against a ' + pct(COV.cl.nominal, 0) + ' promise · Wilson 95% ' +
              pct(COV.cl.ci_lo) + '–' + pct(COV.cl.ci_hi)
      },
      {
        value: '\u00d7' + fold(COV.cl.half_width_log10).toFixed(1),
        number: fold(COV.cl.half_width_log10).toFixed(1), decimals: 1,
        prefix: '\u00d7',
        label: 'either side of the point estimate',
        note: 'the price of the guarantee, and the honest result'
      },
      {
        value: String(Math.round(COV.cl.n)),
        number: Math.round(COV.cl.n), decimals: 0,
        label: 'compounds in the held-out test split',
        note: 'scaffold-balanced, deduplicated by InChIKey'
      }
    ];
    /* The headline number counts up the first time it is seen.
     *
     * It animates the DIGITS only - the final frame is the string the page
     * would have rendered anyway, written from the same pct() and fold()
     * calls, so the motion cannot drift from the measurement. A number
     * that is measured should not be theatre: it runs once, never on a
     * redraw, and a reader who prefers reduced motion gets the final value
     * immediately with no intermediate states at all. */
    $('hero-stats').innerHTML = tiles.map(function (t) {
      return '<div class="stat"><strong data-to="' + t.number +
        '" data-dp="' + t.decimals + '" data-pre="' + (t.prefix || '') +
        '" data-post="' + (t.suffix || '') + '">' + t.value + '</strong>' +
why(t) + '</div>';
    }).join('');
    countUp($('hero-stats').querySelectorAll('strong[data-to]'));
    function why(t) {
      return '<span class="stat-label">' + t.label + '</span>' +
             '<span class="stat-note">' + t.note + '</span>';
    }

    var figure = $('cloud').parentNode;
    var tip = window.Charts.tooltip(figure);
    window.Mol3D.cloud($('cloud'), B.compounds.map(function (c) {
      return {
        pc: c.pc,
        covered: c.covered_auc,
        label: c.name || 'unnamed compound',
        detail: 'AUC ' + (c.covered_auc ? 'inside' : 'outside') +
                ' its interval · |error| ' + sig(c.abs_error_cl, 2) + ' log10'
      };
    }), { tip: tip });
  })();

  /* ---- the scale ladder: four orbiting medallions ------------------- */

  (function ladder() {
    var svg = $('orbit');
    if (!svg) return;

    /* The figure stands at the centre; the four scales sit at the corners
     * around it, each a medallion holding a miniature of real data. */
    var CENTRE = [500, 318];
    var STATIONS = [
      { at: [262, 176], tag: 'structure', text: 'SMILES, hashed to 2048 bits' },
      { at: [262, 452], tag: 'parameters', text: 'how fast, and how far' },
      { at: [738, 176], tag: 'exposure', text: 'total drug the body sees' },
      { at: [738, 452], tag: 'population', text: 'one body is not every body' }
    ];
    var RADIUS = 62;

    var defs = svgEl('defs', {});
    svg.appendChild(defs);

    /* The figure goes down first, so the tethers and medallions sit over
     * it. It is a flat illustration on a near-white ground, blended with
     * multiply so that ground disappears into the section behind it -
     * cheaper and sharper than cutting an alpha channel by hand.
     *
     * If the file is missing, the generated figure in human3d.js takes its
     * place. Keeping that fallback means the page still draws on a clean
     * checkout, before anyone has fetched the artwork. */
    var FIGURE = { w: 310, h: 414 };
    var art = svgEl('image', {
      href: 'img/body-run.webp',
      x: CENTRE[0] - FIGURE.w / 2,
      y: CENTRE[1] - FIGURE.h / 2,
      width: FIGURE.w,
      height: FIGURE.h,
      preserveAspectRatio: 'xMidYMid meet',
      style: 'mix-blend-mode: multiply'
    });
    art.addEventListener('error', function () {
      if (art.parentNode) art.parentNode.removeChild(art);
      window.Human3D.figure(svg, { cx: CENTRE[0], cy: CENTRE[1], scale: 152 });
    });
    svg.appendChild(art);

    /* Tethers next, so everything else sits on top of them. */
    STATIONS.forEach(function (station) {
      var dx = CENTRE[0] - station.at[0];
      var dy = CENTRE[1] - station.at[1];
      var length = Math.hypot(dx, dy);
      var ux = dx / length, uy = dy / length;
      var x1 = station.at[0] + ux * (RADIUS + 4);
      var y1 = station.at[1] + uy * (RADIUS + 4);
      /* Stop the tether clear of the artwork's bounding box rather than
       * at the figure's edge, so no dashed line crosses the illustration. */
      var x2 = CENTRE[0] - ux * 176;
      var y2 = CENTRE[1] - uy * 176;
      svg.appendChild(svgEl('path', {
        d: 'M' + x1 + ' ' + y1 + ' Q' + ((x1 + x2) / 2) + ' ' + y1 +
           ' ' + x2 + ' ' + y2,
        fill: 'none', stroke: '#C9D8E4', 'stroke-width': 1,
        'stroke-dasharray': '3 4'
      }));
      svg.appendChild(svgEl('circle', {
        cx: x2, cy: y2, r: 2.5, fill: '#B8CCDC'
      }));
    });

    pill(svg, CENTRE[0] + 128, CENTRE[1] - 64, 'whole body');

    STATIONS.forEach(function (station, index) {
      var mx = station.at[0], my = station.at[1];

      var medallion = svgEl('g', { class: 'medallion' });
      medallion.appendChild(svgEl('circle', {
        cx: mx, cy: my, r: RADIUS, fill: '#FFFFFF',
        stroke: '#DDE6ED', 'stroke-width': 1
      }));
      medallion.appendChild(svgEl('circle', {
        cx: mx, cy: my, r: RADIUS - 8, fill: '#F6F9FB', stroke: 'none'
      }));

      /* Clip the miniature to its disc. The data decides how far these
       * marks reach, so the frame has to be enforced rather than assumed. */
      var clip = svgEl('clipPath', { id: 'medallion-clip-' + index });
      clip.appendChild(svgEl('circle', { cx: mx, cy: my, r: RADIUS - 8 }));
      defs.appendChild(clip);
      var inner = svgEl('g', { 'clip-path': 'url(#medallion-clip-' + index + ')' });
      medallion.appendChild(inner);
      drawMedallion(inner, index, mx, my);
      svg.appendChild(medallion);

      pill(svg, mx, my + RADIUS, station.tag);
      svg.appendChild(svgEl('text', {
        x: mx, y: my + RADIUS + 34, 'text-anchor': 'middle', class: 'orbit-sub'
      }, station.text));
    });

    /* A label in a rounded outline, the way the reference does it. Sized
     * from the text so it never clips a longer word. */
    function pill(parent, x, y, label) {
      var width = label.length * 6.4 + 22;
      var group = svgEl('g', {});
      group.appendChild(svgEl('rect', {
        x: x - width / 2, y: y - 11, width: width, height: 22, rx: 11,
        fill: '#FFFFFF', stroke: '#DDE6ED', 'stroke-width': 1
      }));
      group.appendChild(svgEl('text', {
        x: x, y: y + 4, 'text-anchor': 'middle', class: 'orbit-tag'
      }, label));
      parent.appendChild(group);
      return group;
    }

    /* Each medallion holds a miniature of real data, not an icon. */
    function drawMedallion(group, index, mx, my) {
      var i;
      if (index === 0) {
        var geometry = B.conformers[B.rack[0]];
        if (geometry) {
          var atoms = geometry.atoms;
          var extent = 1e-6;
          atoms.forEach(function (a) {
            extent = Math.max(extent, Math.hypot(a.x, a.y));
          });
          var k = 34 / extent;
          (geometry.bonds || []).forEach(function (b) {
            group.appendChild(svgEl('line', {
              x1: mx + atoms[b[0]].x * k, y1: my - atoms[b[0]].y * k,
              x2: mx + atoms[b[1]].x * k, y2: my - atoms[b[1]].y * k,
              stroke: '#AEBDCA', 'stroke-width': 1.4
            }));
          });
          atoms.forEach(function (a) {
            var spec = window.Mol3D.ELEMENT[a.el];
            group.appendChild(svgEl('circle', {
              cx: mx + a.x * k, cy: my - a.y * k, r: a.el === 'C' ? 2 : 3,
              fill: spec ? spec.fill : '#8A9BAD'
            }));
          });
        }
      } else if (index === 1) {
        for (i = 0; i < B.compounds.length; i += 2) {
          var c = B.compounds[i];
          group.appendChild(svgEl('circle', {
            cx: mx + c.cl_pred_log10 * 11,
            cy: my - c.vd_pred_log10 * 15,
            r: 1.5, fill: '#3B7DD8', opacity: 0.5
          }));
        }
        group.appendChild(svgEl('line', {
          x1: mx - 38, y1: my, x2: mx + 38, y2: my,
          stroke: '#C6D4E0', 'stroke-width': 1
        }));
        group.appendChild(svgEl('line', {
          x1: mx, y1: my - 38, x2: mx, y2: my + 38,
          stroke: '#C6D4E0', 'stroke-width': 1
        }));
      } else if (index === 2) {
        var pts = [];
        for (i = 0; i <= 40; i++) {
          var t = i / 40;
          pts.push((i ? 'L' : 'M') + (mx - 36 + t * 62) + ' ' +
                   (my + 24 - 46 * Math.exp(-3.1 * t)));
        }
        group.appendChild(svgEl('path', {
          d: pts.join(' '), fill: 'none', stroke: '#3B7DD8', 'stroke-width': 2
        }));
        group.appendChild(svgEl('line', {
          x1: mx + 32, y1: my - 20, x2: mx + 32, y2: my + 20,
          stroke: '#C98A2E', 'stroke-width': 2
        }));
        [-20, 20].forEach(function (dy) {
          group.appendChild(svgEl('line', {
            x1: mx + 27, y1: my + dy, x2: mx + 37, y2: my + dy,
            stroke: '#C98A2E', 'stroke-width': 2
          }));
        });
      } else {
        for (var p = 0; p < 7; p++) {
          var decay = 1.45 + p * 0.68;
          var height = 44 - p * 1.1;
          var d = [];
          for (i = 0; i <= 28; i++) {
            var u = i / 28;
            d.push((i ? 'L' : 'M') + (mx - 34 + u * 66) + ' ' +
                   (my + 22 - height * Math.exp(-decay * u)));
          }
          group.appendChild(svgEl('path', {
            d: d.join(' '), fill: 'none', stroke: '#9FB0C0',
            'stroke-width': 1, opacity: 0.75
          }));
        }
      }
    }
  })();

  /* ---- the run, played forward ------------------------------------- */

  (function runner() {
    if (!$('run-stage') || !window.Sim) return;

    var DOSE = B.provenance.dose_mg_per_kg;

    /* One fixed window for every compound, and one fixed height.
     *
     * This panel used to run for three half-lives of whichever compound
     * was loaded. That is defensible per compound and useless across
     * them: three half-lives is always a fall of exactly 8x, and the
     * frame was fitted to that fall, so 115 of the 116 named compounds
     * drew the SAME straight line. Only the axis numbers changed. A
     * reader watching the rack cycle saw one picture over and over and
     * could reasonably conclude the model says the same thing about
     * every drug.
     *
     * On a fixed day-long axis the compounds separate: a short half-life
     * dives off the bottom within a few hours, a long one barely tilts.
     * That difference is the whole content of a clearance prediction, and
     * it was the one thing the old framing threw away. */
    var RUN_WINDOW_H = 24;
    var RUN_SPAN_DECADES = 3;
    /* Given as a one-hour infusion rather than an instantaneous bolus.
     *
     * A bolus curve starts at its maximum and only falls: there is no
     * absorption step in the model, so there is nothing that can rise. An
     * infusion gives the shape a real IV line has - concentration climbs
     * while the drug goes in, peaks when the bag empties, and falls after.
     *
     * One hour is a STATED SCENARIO, not a measured fact, in the same way
     * the 1 mg/kg dose is. It is clinically ordinary, and it is long
     * enough to see: the measured profiles this project holds use 15
     * minutes, which across a day-long axis is one per cent of the width
     * and invisible.
     *
     * AUC is untouched by this - D/CL holds for any linear model whatever
     * the infusion does - so every number the page reports and calibrates
     * is the same as before. The peak is NOT: C(T) sits below the bolus
     * Cmax of D/V, and by a long way for a fast compound. The panel says
     * so rather than letting the picture quietly disagree with the
     * endpoint the page states an interval on. */
    var RUN_INFUSION_MIN = 60;

    /* The body is the supplied illustration, tinted through a mask cut to
     * its shell alone. The organs keep their own colour: they are
     * landmarks, and this project predicts nothing about any one tissue.
     * The tint multiplies, so a near-white colour leaves the artwork
     * untouched and a deep one carries it the whole way. */
    var tintEl = $('run-tint');
    var body = {
      tint: function (colour) { tintEl.style.backgroundColor = colour; }
    };
    var by = {};
    B.compounds.forEach(function (c) { by[c.inchikey] = c; });
    /* The rack, because those are the compounds with a name worth showing. */
    var queue = B.rack.map(function (k) { return by[k]; })
      .filter(function (c) { return c && c.cl_pred_log10 != null; });
    if (!queue.length) return;

    $('run-total').textContent = queue.length;

    var at = 0, current = null, player = null;

    function load(index) {
      at = (index + queue.length) % queue.length;
      current = queue[at];
      var cl = Math.pow(10, current.cl_pred_log10);
      var v = Math.pow(10, current.vd_pred_log10);
      var half = PK.halfLife(cl, v);
      var tMax = RUN_WINDOW_H;

      current.cl = cl;
      current.v = v;
      /* The peak of the curve actually drawn: end of infusion, not D/V. */
      current.peak = PK.peakOf(cl, v, DOSE, RUN_INFUSION_MIN);
      current.bolusPeak = DOSE / v * 1000;
      current.tMax = tMax;
      /* A fixed depth below this compound's own peak, not the
       * concentration the window happens to end on. With a fixed window
       * that end value is astronomically small for a fast compound, and
       * using it would stretch the body's tint scale over twenty decades
       * and leave the figure dark for the whole run. */
      current.floor = current.peak / Math.pow(10, RUN_SPAN_DECADES);
      current.half = half;

      $('run-name').textContent = current.name || 'unnamed';
      /* The page is called molecule to patient; the molecule belongs on
       * screen while its curve runs. These are the embedded conformers,
       * the same geometry RDKit produced for the rack. */
      var geometry = B.conformers[current.inchikey];
      var slot = $('run-molecule');
      if (slot) {
        while (slot.firstChild) slot.removeChild(slot.firstChild);
        if (geometry) {
          window.Mol3D.molecule(slot, geometry, {});
        }
      }
      $('run-index').textContent = at + 1;
      $('run-half').textContent = sig(half, 2);
      /* Say the gap out loud. The drawn peak is the end-of-infusion
       * concentration; the Cmax the page attaches an interval to is the
       * bolus value D/V. For a fast compound those differ severalfold,
       * and a reader comparing this panel with the exposure table should
       * be told why rather than left to find it. */
      var ratio = current.bolusPeak / current.peak;
      $('run-note').innerHTML =
        'Peak <b>' + sig(current.peak, 3) + '</b> ng/mL at 1 h, when the ' +
        'infusion ends. The Cmax this page calibrates is the <b>bolus</b> ' +
        'value, Dose / V = <b>' + sig(current.bolusPeak, 3) + '</b> ng/mL &mdash; ' +
        'the instantaneous upper bound, &times;' + ratio.toFixed(2) + ' this ' +
        'peak. Total exposure is the same either way: AUC = Dose / CL holds ' +
        'however the dose goes in.';
      $('run-auc').textContent = Math.round(current.auc_pred).toLocaleString();
      var q = B.quantiles_90.cl;
      $('run-interval').textContent =
        Math.round(current.auc_pred / Math.pow(10, q)).toLocaleString() + ' to ' +
        Math.round(current.auc_pred * Math.pow(10, q)).toLocaleString();

      if (player) player.pause();
      player = window.Sim.run({
        tMax: tMax,
        /* Fast enough that a reader sees the whole arc without waiting,
         * slow enough to read the clock. */
        speed: tMax / 11,
        onTick: paint,
        onEnd: function () {
          $('run-play').textContent = 'Replay';
          /* The next compound, so leaving it running shows the pipeline
           * doing this over and over rather than once. */
          window.setTimeout(function () {
            if (!document.hidden && autoplay) { load(at + 1); player.play(); }
          }, 1100);
        },
        onPlay: function () { $('run-play').textContent = 'Pause'; },
        onPause: function () { $('run-play').textContent = 'Play'; }
      });
      paint(0);
    }

    var autoplay = false;

    function paint(t) {
      var c = PK.concentration(current.cl, current.v, DOSE, t, RUN_INFUSION_MIN);
      var fraction = window.Sim.fractionOf(c, current.peak, current.floor);
      body.tint(window.Sim.shade(fraction), fraction > 0.55 ? '#1F5BA8' : '#9BBAD2');

      $('run-clock').textContent = t.toFixed(1);
      $('run-conc').textContent = c >= 1000
        ? Math.round(c).toLocaleString()
        : sig(c, 3);
      /* The fraction of the dose the body has finished with, read off the
       * mass balance - dose = eliminated + still in the body + not yet
       * infused. The old 1 - e^(-kt) is the bolus form and would have
       * claimed the body was clearing drug it had not been given yet. */
      $('run-cleared').textContent = Math.round(
        PK.clearedBy(current.cl, current.v, DOSE, t, RUN_INFUSION_MIN) * 100);

      $('run-scrub').value = Math.round(t / current.tMax * 1000);
      trace(t);
    }

    var curve = $('run-curve');
    function trace(t) {
      while (curve.firstChild) curve.removeChild(curve.firstChild);
      var pad = { l: 62, r: 22, t: 20, b: 52 };
      var x0 = pad.l, x1 = 880 - pad.r, y0 = pad.t, y1 = 400 - pad.b;
      /* The same height for every compound, so slopes can be compared
       * between them by eye. Framing to each run instead is what made
       * them all look identical. */
      var top = Math.log10(current.peak) + 0.08;
      var floor = Math.log10(current.floor);
      var X = function (v) { return x0 + v / current.tMax * (x1 - x0); };
      var Y = function (v) {
        return y1 - (Math.max(floor, Math.log10(v)) - floor) / (top - floor) * (y1 - y0);
      };

      /* Whole decades alone leave one line on a panel framed to a single
       * half-life's fall, so step 1-2-5 within each decade: the standard
       * log minor tick, and enough of them to read a level off. */
      var levels = [];
      for (var e = Math.floor(floor); e <= Math.ceil(top); e++) {
        [1, 2, 5].forEach(function (m) {
          var value = m * Math.pow(10, e);
          var at = Math.log10(value);
          if (at >= floor && at <= top) levels.push(value);
        });
      }
      levels.forEach(function (value) {
        curve.appendChild(svgEl('line', {
          x1: x0, x2: x1, y1: Y(value), y2: Y(value),
          stroke: '#E4ECF3', 'stroke-width': 1
        }));
        curve.appendChild(svgEl('text', {
          x: x0 - 10, y: Y(value) + 4, 'text-anchor': 'end', class: 'tick'
        }, value >= 1000 ? (value / 1000) + 'k' : String(value)));
      });
      /* Round hour ticks, so the axis is readable without the clock. */
      var raw = current.tMax / 5;
      var mag = Math.pow(10, Math.floor(Math.log10(raw)));
      var step = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; })
        .filter(function (c) { return c >= raw; })[0] || mag * 10;
      for (var h = 0; h <= current.tMax + 1e-9; h += step) {
        curve.appendChild(svgEl('text', {
          x: X(h), y: y1 + 24, 'text-anchor': 'middle', class: 'tick'
        }, String(Math.round(h * 100) / 100)));
      }
      curve.appendChild(svgEl('text', {
        x: (x0 + x1) / 2, y: 388, 'text-anchor': 'middle', class: 'axis-title'
      }, 'hours after dose'));

      /* The whole curve, faint: where the run is going.
       *
       * A compound that reaches the bottom of the panel before the day is
       * out stops being drawn there, rather than being clamped and drawn
       * flat along the floor. The clamped version read as "concentration
       * holds steady at the detection floor", which is the opposite of
       * what has happened - the drug is gone. The exit time is the exact
       * crossing, so the line meets the bottom edge instead of stopping
       * at whichever sample fell past it. */
      var kRate = current.cl / current.v;
      var tInf = RUN_INFUSION_MIN / 60;
      /* Where the curve enters the panel on the way up and leaves it on
       * the way down. Both are exact crossings, so the line meets the
       * bottom edge rather than starting or stopping at whichever sample
       * happened to fall outside. */
      var plateau = PK.plateauOf(current.cl, DOSE, RUN_INFUSION_MIN);
      var tStart = -Math.log(1 - current.floor / plateau) / kRate;
      var exitAt = tInf + Math.log(current.peak / current.floor) / kRate;
      var tEnd = Math.min(current.tMax, exitAt);
      var peakAt = Math.min(tInf, tEnd);

      /* Sampled in two phases. The rise is an hour of a day-long axis, so
       * spreading 150 points evenly would spend six of them on the only
       * part of the curve that has a shape and round the peak off. */
      var times = [];
      var i;
      for (i = 0; i <= 50; i++) times.push(tStart + (peakAt - tStart) * i / 50);
      for (i = 1; i <= 130; i++) times.push(peakAt + (tEnd - peakAt) * i / 130);

      var whole = [], sofar = [];
      times.forEach(function (time) {
        var value = PK.concentration(current.cl, current.v, DOSE, time,
          RUN_INFUSION_MIN);
        whole.push([X(time), Y(value)]);
        if (time <= t) sofar.push([X(time), Y(value)]);
      });
      function d(points) {
        return points.map(function (p, i) {
          return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
        }).join(' ');
      }
      curve.appendChild(svgEl('path', {
        d: d(whole), fill: 'none', stroke: '#C9D8E4', 'stroke-width': 1.5
      }));
      if (sofar.length > 1) {
        curve.appendChild(svgEl('path', {
          d: d(sofar), fill: 'none', stroke: '#3B7DD8', 'stroke-width': 2.4,
          'stroke-linecap': 'round'
        }));
      }
      var now = PK.concentration(current.cl, current.v, DOSE, t,
        RUN_INFUSION_MIN);
      curve.appendChild(svgEl('line', {
        x1: X(t), x2: X(t), y1: y0, y2: y1,
        stroke: '#3B7DD8', 'stroke-width': 1, 'stroke-dasharray': '3 3',
        opacity: 0.5
      }));
      /* No marker once the curve has left the panel: a dot parked on the
       * bottom edge would be reporting a concentration that is not there. */
      if (t >= tStart && t <= tEnd) {
        curve.appendChild(svgEl('circle', {
          cx: X(t), cy: Y(now), r: 5, fill: '#3B7DD8',
          stroke: '#FFFFFF', 'stroke-width': 2
        }));
      }
    }

    $('run-play').addEventListener('click', function () {
      autoplay = true;
      if (player.state.playing) player.pause(); else player.play();
    });
    $('run-next').addEventListener('click', function () {
      var wasPlaying = player.state.playing;
      load(at + 1);
      if (wasPlaying) player.play();
    });
    $('run-scrub').addEventListener('input', function () {
      autoplay = false;
      player.pause();
      player.seek(this.value / 1000 * current.tMax);
    });

    load(0);
  })();

  /* ---- the three measured curves ------------------------------------ */

  (function curves() {
    var grid = $('curve-grid');
    if (!grid || !B.curves || !B.curves.length) return;
    var tip = Charts.tooltip(document.body);

    B.curves.forEach(function (c) {
      var card = document.createElement('article');
      card.className = 'curve-card';

      var route = c.bolus
        ? 'IV bolus'
        : c.infusion_min + ' min infusion';
      /* Predicted over measured, as a fold. 1.00 is exact. */
      var fold = c.fold_model;
      var verdict = fold >= 0.5 && fold <= 2.0
        ? 'within 2-fold'
        : 'outside 2-fold';

      card.innerHTML =
        '<header class="curve-head">' +
        '<svg class="curve-mol" viewBox="0 0 92 64" role="img" aria-label="' +
        c.name + ', skeletal structure"></svg>' +
        '<div class="curve-head-text">' +
        '<h3>' + c.name + '</h3>' +
        '<span class="curve-dose">' + c.dose_mg_kg + ' mg/kg &middot; ' + route + '</span>' +
        '</div>' +
        '</header>' +
        '<svg class="curve-plot" viewBox="0 0 360 230" role="img" aria-label="' +
        c.name + ': predicted curve against measured points"></svg>' +
        '<dl class="curve-figures">' +
        '<div><dt>predicted AUC</dt><dd>' + fmt(c.auc_pred) + '</dd></div>' +
        '<div><dt>measured AUC</dt><dd class="is-truth">' + fmt(c.auc_obs) + '</dd></div>' +
        '<div><dt>fold error</dt><dd>&times;' + fold.toFixed(2) +
        ' <span class="curve-verdict">' + verdict + '</span></dd></div>' +
        '</dl>' +
        '<p class="curve-basis">AUC on a <b>' + c.auc_basis + '</b> basis, ' +
        c.auc_truth_source + '. The 90% interval runs ' + fmt(c.auc_lo) +
        ' to ' + fmt(c.auc_hi) + ' ng&middot;h/mL' +
        (c.auc_obs >= c.auc_lo && c.auc_obs <= c.auc_hi
          ? ', and the measurement falls inside it.'
          : ', and the measurement falls outside it.') +
        '</p>' +
        (c.cmax_pred
          ? '<p class="curve-note">Cmax predicted ' + fmt(c.cmax_pred) +
            ' against ' + fmt(c.cmax_obs) + ' ng/mL measured, out by &times;' +
            (c.cmax_pred / c.cmax_obs).toFixed(2) +
            '. One compartment under-predicts the peak of a drug that ' +
            'distributes in two, which is a known limit of the simulator ' +
            'rather than of the prediction.</p>'
          : '');

      grid.appendChild(card);
      window.Mol3D.sketch(card.querySelector('.curve-mol'),
        B.conformers[c.inchikey], { weight: 1.0, dot: 2.0 });

      var plot = card.querySelector('.curve-plot');
      Charts.measuredCurve(plot, {
        measured: zip(c.times, c.conc),
        predicted: zip(c.grid, c.predicted),
        lombardo: zip(c.grid, c.lombardo),
        tip: tip
      });
      /* The prediction draws itself in; the measured marks do not. The
       * measurement is the one thing on this card we did not produce, and
       * it should already be there when the prediction arrives to be
       * judged against it. */
      onFirstView(plot, function () {
        drawPath(plot.querySelector('.series-line'), 1100);
      });
    });

    /* The limits, written from the data rather than asserted. */
    var names = B.curves.map(function (c) { return c.name; });
    var bases = B.curves.map(function (c) { return c.auc_basis; });
    var distinct = bases.filter(function (b, i) { return bases.indexOf(b) === i; });
    var caveats = [
      '<b>Three is not a coverage experiment.</b> ' + names.join(', ') +
      ' are three compounds. The 91.8% coverage reported above rests on ' +
      B.coverage.cl[1].n + ' compounds against Lombardo; these three test ' +
      'something different and smaller &mdash; whether the model agrees with ' +
      'patients at all.',
      '<b>The curves are digitised by eye</b> from published figures, ' +
      'accurate to roughly 10&ndash;15%, and are marked PILOT in the ' +
      'repository rather than curated. A fold error of 1.08 and one of ' +
      '1.00 are not meaningfully different at that precision.',
      '<b>The AUC basis is not the same for all three</b> (' +
      distinct.join(', ') + '). A digitised curve gives you area up to its ' +
      'last sample, while the prediction runs to infinity, so where the ' +
      'paper reported no AUC the prediction is truncated to the curve\'s own ' +
      'last time point. Comparing the two directly would overstate the error ' +
      '&mdash; for midazolam, by about a factor of two.',
      '<b>All three sit in the test split</b>, so none was trained or ' +
      'calibrated on. That is the one thing here that is beyond doubt.'
    ];
    $('curve-caveats').innerHTML = caveats.map(function (c) {
      return '<li>' + c + '</li>';
    }).join('');

    function zip(a, b) {
      return a.map(function (v, i) { return [v, b[i]]; });
    }
    function fmt(v) {
      return v >= 1000 ? Math.round(v).toLocaleString() : sig(v, 3);
    }
  })();

  /* ---- method: five stages, each tied to real numbers --------------- */

  var STAGES = [
    {
      tag: 'structure',
      short: 'Fingerprint',
      out: '2048 bits',
      caption: 'The selected compound in 3D — the molecular graph is the only '
             + 'input the model is given.',
      title: 'A molecule becomes a fingerprint',
      body: 'Morgan fingerprints hash each atom\'s circular neighbourhood into ' +
            '2048 bits. This is the only thing the model ever sees — no assay ' +
            'values, no human data, nothing about the drug beyond its graph.',
      claim: 'Claims nothing yet. It is a representation, not a prediction.'
    },
    {
      tag: 'parameters',
      short: 'Predict',
      out: 'CL and V',
      caption: 'Predicted against measured for this compound. The bar is the '
             + "ensemble's disagreement, not a calibrated interval.",
      title: 'An ensemble predicts two numbers',
      body: '<b class="gl" data-gl="clearance">Clearance</b> sets how fast the curve falls; <b class="gl" data-gl="volume">volume of distribution</b> ' +
            'sets how high it starts. The ensemble also reports its own ' +
            '<b class="gl" data-gl="spread">disagreement</b>, which turns out to carry real signal about error.',
      claim: 'R² ' + sig(B.accuracy.cl.r2_log10, 3) + ' on clearance and ' +
             sig(B.accuracy.vdss.r2_log10, 3) + ' on volume, in log10. ' +
             'That is near the literature ceiling, on a harder split.'
    },
    {
      tag: 'calibration',
      short: 'Calibrate',
      out: 'one width',
      caption: 'Absolute error for all 183 test compounds, against the width '
             + 'the calibration split chose. Everything right of the line missed.',
      title: 'Residuals on a held-out split set the width',
      body: '<b class="gl" data-gl="conformal">Split conformal</b> takes the absolute errors on a <b class="gl" data-gl="calibset">calibration set</b> ' +
            'the model never trained on, and reads off the quantile that ' +
            'covers the requested fraction of them. No distribution is assumed.',
      claim: 'The ' + pct(COV.cl.nominal, 0) + ' quantile is ' +
             sig(Q.cl, 3) + ' in log10 — a factor of ' +
             fold(Q.cl).toFixed(1) + ' either side.'
    },
    {
      tag: 'exposure',
      short: 'Propagate',
      out: 'interval on AUC',
      caption: 'Both endpoints for this compound, on a log scale. Bracket is the '
             + 'interval, dot the prediction, diamond the measured value.',
      title: 'The interval transfers to exposure exactly',
      body: '<b class="gl" data-gl="auc">AUC</b> is dose over clearance and bolus <b class="gl" data-gl="cmax">Cmax</b> is dose over volume. ' +
            'Each is monotone in one parameter, so the interval carries across ' +
            'with its guarantee intact. For C(t) at a finite time it does not, ' +
            'and we draw no band there.',
      claim: 'Measured: ' + pct(COV.cl.empirical) + ' <b class="gl" data-gl="coverage">coverage</b> on AUC and ' +
             pct(COV.vdss.empirical) + ' on Cmax, both inside their Wilson ' +
             'intervals for a ' + pct(COV.cl.nominal, 0) + ' promise.'
    },
    {
      tag: 'decision',
      short: 'Decide',
      out: 'rank or decline',
      caption: 'How much of the test set each rule is willing to rank. One '
             + 'fixed width accepts nothing at all.',
      title: 'An agent declines what it cannot rank',
      body: 'Given the intervals, the agent refuses compounds whose interval ' +
            'is too wide to separate them. A single fixed width threshold ' +
            'rejects the whole set; a per-compound rule does not.',
      claim: ''
    }
  ];

  (function method() {
    var agentRows = B.agent.filter(function (r) { return r.rule !== 'constant width'; })
      .sort(function (a, b) { return a.budget - b.budget; });
    var constant = B.agent.filter(function (r) { return r.rule === 'constant width'; })[0];
    if (agentRows.length) {
      STAGES[4].claim = 'A constant-width rule accepts ' +
        (constant ? constant.n_accepted : 0) + ' of ' +
        (constant ? constant.n : COV.cl.n) + '. Per-compound widths accept ' +
        agentRows.map(function (r) { return pct(r.accept_fraction, 0); }).join(', ') +
        ' at rising budgets, with lower mean error on what they keep.';
    }

    /* The strip, not the prose, is what has to explain the pipeline. Five
     * nodes in a row, each with a glyph and a chip saying what it hands to
     * the next one, so a reader who never opens a stage can still follow
     * SMILES -> bits -> two numbers -> a width -> an interval -> a decision. */
    var strip = $('pipeline');
    var nodes = STAGES.map(function (stage, index) {
      var node = document.createElement('button');
      node.type = 'button';
      node.className = 'node';
      node.setAttribute('role', 'tab');
      node.innerHTML =
        '<span class="node-no">' + String(index + 1).padStart(2, '0') + '</span>' +
        '<svg class="node-glyph" viewBox="0 0 44 44" aria-hidden="true"></svg>' +
        '<span class="node-title">' + stage.short + '</span>' +
        '<span class="node-out">' + stage.out + '</span>';
      drawGlyph(node.querySelector('.node-glyph'), index);
      node.addEventListener('click', function () { select(index); });
      strip.appendChild(node);
      return node;
    });

    /* The five stages are laid out as five blocks of copy that scroll past
     * one pinned figure, rather than one block that swaps when a tab is
     * clicked.
     *
     * The copy is now STATIC MARKUP - all five exist in the document at
     * once. That is the point: the pipeline is a sequence, scrolling is
     * how a reader moves through a sequence, and a tab strip made them
     * hunt for the control that advanced it. It also means every stage is
     * in the page for find-in-page, for a reader who never scrolls, and
     * for anyone printing it.
     *
     * Scrolling only ever changes which stage is HIGHLIGHTED and what the
     * figure draws. It never rewrites the copy, so text cannot move or
     * vanish under someone mid-sentence. */
    var track = $('stage-track');
    var steps = STAGES.map(function (stage, index) {
      var step = document.createElement('div');
      step.className = 'stage-step';
      step.dataset.index = index;
      step.innerHTML =
        '<span class="stage-no">stage ' + (index + 1) + ' of ' + STAGES.length + '</span>' +
        '<h3>' + stage.title + '</h3>' +
        '<p>' + stage.body + '</p>' +
        '<p class="claim"><span class="claim-key">what it claims</span>' +
        stage.claim + '</p>';
      track.appendChild(step);
      if (window.__wireGlossary) window.__wireGlossary(step);
      return step;
    });

    var current = -1;
    /* Highlight a stage and draw it. Does not scroll and does not touch
     * the copy - the thing a scroll position, a tab click and the arrows
     * all funnel into. */
    function activate(index) {
      if (index === current) return;
      current = index;
      nodes.forEach(function (node, i) {
        node.classList.toggle('is-on', i === index);
        node.setAttribute('aria-selected', i === index);
      });
      steps.forEach(function (step, i) {
        step.classList.toggle('is-on', i === index);
      });
      var stage = STAGES[index];
      $('scene-tag').textContent = stage.tag;
      $('scene-caption').textContent = stage.caption;
      $('stage-label').textContent =
        String(index + 1) + ' / ' + STAGES.length + '  ' + stage.tag;
      drawScene(index);
    }

    /* The tabs and arrows now MOVE the reader rather than swapping content
     * under them. If they only highlighted, the figure would change while
     * the matching copy sat somewhere off screen. */
    function select(index) {
      index = (index + STAGES.length) % STAGES.length;
      if (!steps[index] || !steps[index].scrollIntoView) { activate(index); return; }
      steps[index].scrollIntoView({
        block: 'center',
        behavior: STILL ? 'auto' : 'smooth'
      });
      /* Activate immediately as well: a reader who clicks stage 4 should
       * see stage 4 drawn now, not once the scroll animation has caught
       * up, and the observer would otherwise fire for each step passed on
       * the way. */
      activate(index);
    }

    window.__selectStage = select;
    window.__stage = function () { return current; };

    /* Which step is the reader actually looking at? Whichever one is
     * nearest the middle of the viewport - measured directly rather than
     * trusting observer entry order, which depends on scroll direction and
     * would make the strip disagree with the figure when scrolling up. */
    function nearest() {
      var middle = window.innerHeight / 2;
      var best = 0;
      var bestGap = Infinity;
      steps.forEach(function (step, i) {
        var box = step.getBoundingClientRect();
        var gap = Math.abs(box.top + box.height / 2 - middle);
        if (gap < bestGap) { bestGap = gap; best = i; }
      });
      return best;
    }

    /* Driven by the scroll position itself rather than by an
     * IntersectionObserver. An observer only reports when a threshold is
     * CROSSED, so the stage could stay wrong after any scroll that did not
     * happen to cross one - a short drag inside a tall step, a jump from a
     * link, or a restored scroll position on reload. Asking where the
     * steps are is the direct question, and it is the same arithmetic
     * either way.
     *
     * The listener is passive and does no work per event: it sets a flag
     * and lets the next animation frame do the measuring, so a fast scroll
     * measures once per frame instead of once per event. */
    var pending = false;
    function onScroll() {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        /* Skip the measuring entirely while the section is nowhere near
         * the viewport. */
        var box = track.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        activate(nearest());
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    activate(0);

    $('prev').addEventListener('click', function () {
      select(current - 1);
    });
    $('next').addEventListener('click', function () {
      select(current + 1);
    });

    /* A 44x44 mark per stage. Each one is a miniature of the figure that
     * stage actually draws, so the strip previews the diagrams. */
    function drawGlyph(svg, index) {
      var ink = '#3B7DD8', soft = '#AEBDCA', warn = '#B4594A';
      function add(name, attrs) {
        svg.appendChild(svgEl(name, attrs));
      }
      if (index === 0) {
        [[13, 15], [22, 11], [31, 16], [22, 22], [16, 31], [28, 31]].forEach(
          function (pt, i) {
            add('circle', { cx: pt[0], cy: pt[1], r: 2.6,
              fill: i % 3 === 1 ? ink : soft });
          });
        [[13, 15, 22, 11], [22, 11, 31, 16], [22, 11, 22, 22],
         [22, 22, 16, 31], [22, 22, 28, 31]].forEach(function (l) {
          add('line', { x1: l[0], y1: l[1], x2: l[2], y2: l[3],
            stroke: soft, 'stroke-width': 1.4 });
        });
      } else if (index === 1) {
        [14, 28].forEach(function (y, i) {
          add('line', { x1: 9, y1: y, x2: 35, y2: y, stroke: soft, 'stroke-width': 1.4 });
          add('circle', { cx: i ? 19 : 26, cy: y, r: 3.2, fill: ink });
        });
        add('line', { x1: 9, y1: 36, x2: 35, y2: 36, stroke: '#E4ECF3', 'stroke-width': 1 });
      } else if (index === 2) {
        [6, 12, 17, 13, 8, 5].forEach(function (h, i) {
          add('rect', { x: 8 + i * 4.6, y: 32 - h, width: 3.4, height: h,
            fill: ink, opacity: 0.55, rx: 1 });
        });
        add('line', { x1: 31, y1: 8, x2: 31, y2: 34, stroke: warn, 'stroke-width': 1.8 });
      } else if (index === 3) {
        add('line', { x1: 22, y1: 10, x2: 22, y2: 34, stroke: ink, 'stroke-width': 1.8 });
        [10, 34].forEach(function (y) {
          add('line', { x1: 15, y1: y, x2: 29, y2: y, stroke: ink, 'stroke-width': 1.8 });
        });
        add('circle', { cx: 22, cy: 21, r: 3.2, fill: ink,
          stroke: '#FFFFFF', 'stroke-width': 1.4 });
      } else {
        [0, 1, 2].forEach(function (row) {
          [0, 1, 2].forEach(function (col) {
            var keep = row + col < 3;
            add('circle', {
              cx: 13 + col * 9, cy: 13 + row * 9, r: 3,
              fill: keep ? ink : 'none',
              stroke: keep ? 'none' : warn, 'stroke-width': 1.4,
              opacity: keep ? 0.75 : 1
            });
          });
        });
      }
    }
  })();

  /* Each scene plots real data for the stage - none is an icon. */
  function drawScene(index) {
    var svg = $('scene');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var tip = sceneTip();

    if (index === 0) {
      window.Mol3D.molecule(svg, B.conformers[selected], {});
      return;
    }
    if (index === 1) {
      paramSpread(svg);
      return;
    }
    if (index === 2) {
      errorHistogram(svg, tip);
      return;
    }
    if (index === 3) {
      window.Charts.exposureColumnWide = null;
      propagation(svg);
      return;
    }
    agentBars(svg, tip);
  }

  var sceneTipCache = null;
  function sceneTip() {
    if (!sceneTipCache) sceneTipCache = window.Charts.tooltip($('scene').parentNode);
    return sceneTipCache;
  }

  function paramSpread(svg) {
    var c = byKey[selected];
    var rows = [
      { key: 'clearance (log10 L/h/kg)', point: c.cl_pred_log10, spread: c.spread_cl, obs: c.cl_obs_log10 },
      { key: 'volume (log10 L/kg)', point: c.vd_pred_log10, spread: c.spread_vd, obs: c.vd_obs_log10 }
    ];
    rows.forEach(function (row, i) {
      var y = 120 + i * 130;
      var lo = Math.min(row.point - row.spread, row.obs) - 0.4;
      var hi = Math.max(row.point + row.spread, row.obs) + 0.4;
      var x = function (v) { return 60 + ((v - lo) / (hi - lo)) * 400; };
      svg.appendChild(svgEl('text', { x: 60, y: y - 34, class: 'scene-key' }, row.key));
      svg.appendChild(svgEl('line', {
        x1: 60, x2: 460, y1: y, y2: y, stroke: '#E4ECF3', 'stroke-width': 1
      }));
      svg.appendChild(svgEl('line', {
        x1: x(row.point - row.spread), x2: x(row.point + row.spread),
        y1: y, y2: y, stroke: '#3B7DD8', 'stroke-width': 2, opacity: 0.45
      }));
      svg.appendChild(svgEl('circle', {
        cx: x(row.point), cy: y, r: 5, fill: '#3B7DD8',
        stroke: '#FFFFFF', 'stroke-width': 2
      }));
      svg.appendChild(svgEl('path', {
        d: 'M' + (x(row.obs) - 6) + ' ' + y + ' L' + x(row.obs) + ' ' + (y - 6) +
           ' L' + (x(row.obs) + 6) + ' ' + y + ' L' + x(row.obs) + ' ' + (y + 6) + ' Z',
        fill: '#0C224A', stroke: '#FFFFFF', 'stroke-width': 1.5
      }));
      svg.appendChild(svgEl('text', {
        x: x(row.point), y: y + 24, 'text-anchor': 'middle', class: 'scene-note'
      }, 'predicted'));
      svg.appendChild(svgEl('text', {
        x: x(row.obs), y: y - 16, 'text-anchor': 'middle', class: 'scene-note'
      }, 'measured'));
    });
    svg.appendChild(svgEl('text', {
      x: 60, y: 350, class: 'scene-note'
    }, 'bar = ensemble disagreement, not a calibrated interval'));
  }

  function errorHistogram(svg, tip) {
    var errors = B.compounds.map(function (c) { return c.abs_error_cl; });
    var max = Math.max.apply(null, errors.concat([Q.cl]));
    var bins = 22, counts = new Array(bins).fill(0);
    errors.forEach(function (e) {
      counts[Math.min(bins - 1, Math.floor((e / max) * bins))]++;
    });
    var peak = Math.max.apply(null, counts);
    var x = function (v) { return 56 + (v / max) * 420; };
    var y = function (n) { return 320 - (n / peak) * 250; };

    counts.forEach(function (n, i) {
      var left = x((i / bins) * max), right = x(((i + 1) / bins) * max);
      var bar = svgEl('rect', {
        x: left + 1, y: y(n), width: Math.max(1, right - left - 2),
        height: 320 - y(n), fill: '#3B7DD8', opacity: 0.55, rx: 2
      });
      bar.addEventListener('mouseenter', function (event) {
        tip.show(event, n + ' compounds',
          '|error| ' + ((i / bins) * max).toFixed(2) + '–' +
          (((i + 1) / bins) * max).toFixed(2) + ' log10');
      });
      bar.addEventListener('mouseleave', function () { tip.hide(); });
      svg.appendChild(bar);
    });

    svg.appendChild(svgEl('line', {
      x1: 56, x2: 476, y1: 320, y2: 320, stroke: '#C6D4E0', 'stroke-width': 1
    }));
    svg.appendChild(svgEl('line', {
      x1: x(Q.cl), x2: x(Q.cl), y1: 54, y2: 320,
      stroke: '#B4594A', 'stroke-width': 2
    }));
    svg.appendChild(svgEl('text', {
      x: x(Q.cl) - 8, y: 48, 'text-anchor': 'end', class: 'scene-key rule'
    }, pct(COV.cl.nominal, 0) + ' quantile ' + sig(Q.cl, 3)));
    svg.appendChild(svgEl('text', {
      x: 56, y: 348, class: 'scene-note'
    }, 'absolute clearance error on the test split, log10'));
    svg.appendChild(svgEl('text', {
      x: 476, y: 348, 'text-anchor': 'end', class: 'scene-note'
    }, 'width comes from the calibration split'));
  }

  function propagation(svg) {
    var c = byKey[selected];
    var q = Q.cl;
    var rows = [
      ['AUC(0→∞)', 'Dose / CL', c.auc_pred, c.auc_pred / fold(q), c.auc_pred * fold(q), c.auc_obs, 'ng·h/mL'],
      ['Cmax (bolus)', 'Dose / V', c.cmax_pred, c.cmax_pred / fold(Q.vdss), c.cmax_pred * fold(Q.vdss), c.cmax_obs, 'ng/mL']
    ];
    rows.forEach(function (row, i) {
      var y = 96 + i * 150;
      var lo = Math.log10(Math.min(row[3], row[5])) - 0.3;
      var hi = Math.log10(Math.max(row[4], row[5])) + 0.3;
      var x = function (v) { return 70 + ((Math.log10(v) - lo) / (hi - lo)) * 380; };
      svg.appendChild(svgEl('text', { x: 70, y: y - 36, class: 'scene-key' }, row[0]));
      svg.appendChild(svgEl('text', { x: 70, y: y - 20, class: 'scene-note' }, row[1] + ', ' + row[6]));
      svg.appendChild(svgEl('line', {
        x1: x(row[3]), x2: x(row[4]), y1: y, y2: y,
        stroke: '#3B7DD8', 'stroke-width': 2
      }));
      [row[3], row[4]].forEach(function (end) {
        svg.appendChild(svgEl('line', {
          x1: x(end), x2: x(end), y1: y - 8, y2: y + 8,
          stroke: '#3B7DD8', 'stroke-width': 2
        }));
      });
      svg.appendChild(svgEl('circle', {
        cx: x(row[2]), cy: y, r: 5, fill: '#3B7DD8', stroke: '#FFFFFF', 'stroke-width': 2
      }));
      var inside = row[5] >= row[3] && row[5] <= row[4];
      svg.appendChild(svgEl('path', {
        d: 'M' + (x(row[5]) - 6) + ' ' + y + ' L' + x(row[5]) + ' ' + (y - 6) +
           ' L' + (x(row[5]) + 6) + ' ' + y + ' L' + x(row[5]) + ' ' + (y + 6) + ' Z',
        fill: inside ? '#0C224A' : '#B4594A', stroke: '#FFFFFF', 'stroke-width': 1.5
      }));
      svg.appendChild(svgEl('text', {
        x: x(row[5]), y: y + 26, 'text-anchor': 'middle', class: 'scene-note'
      }, inside ? 'measured — inside' : 'measured — outside'));
    });
    svg.appendChild(svgEl('text', {
      x: 70, y: 352, class: 'scene-note'
    }, 'log scale · ' + (byKey[selected].name || 'this compound')));
  }

  function agentBars(svg, tip) {
    var rows = B.agent.slice().sort(function (a, b) { return a.budget - b.budget; });
    rows.forEach(function (row, i) {
      var y = 70 + i * 68;
      var width = row.accept_fraction * 330;
      svg.appendChild(svgEl('text', { x: 56, y: y - 10, class: 'scene-key' },
        row.rule + (row.budget ? ' · budget ' + row.budget : '')));
      svg.appendChild(svgEl('rect', {
        x: 56, y: y, width: 330, height: 14, fill: '#EEF5F4', rx: 4
      }));
      var bar = svgEl('rect', {
        x: 56, y: y, width: Math.max(0, width), height: 14,
        fill: row.accept_fraction ? '#3B7DD8' : '#B4594A', rx: 4
      });
      bar.addEventListener('mouseenter', function (event) {
        tip.show(event, row.n_accepted + ' of ' + row.n + ' accepted',
          row.mean_error_accepted === null
            ? 'nothing accepted, so no error to report'
            : 'mean |error| ' + sig(row.mean_error_accepted, 2) + ' accepted vs ' +
              sig(row.mean_error_declined, 2) + ' declined');
      });
      bar.addEventListener('mouseleave', function () { tip.hide(); });
      svg.appendChild(bar);
      svg.appendChild(svgEl('text', {
        x: 396, y: y + 12, class: 'scene-note'
      }, pct(row.accept_fraction, 0)));
    });
    svg.appendChild(svgEl('text', {
      x: 56, y: 352, class: 'scene-note'
    }, 'fraction of 183 compounds the agent will rank'));
  }

  /* ---- bench -------------------------------------------------------- */

  var selected = B.rack[0];
  var benchTip = null;

  (function bench() {
    benchTip = window.Charts.tooltip(document.querySelector('.bench-grid'));

    var rack = $('rack');
    /* Every named compound, not the rack's fourteen. The rack stays what it
     * was - a curated spread that the run section steps through - but the
     * bench is where someone looks for a drug they know, and being told
     * "not on the list" for 102 of the 116 we actually hold was the wrong
     * answer. */
    var keys = (B.named && B.named.length) ? B.named : B.rack;
    var total = keys.length;
    var misses = keys.filter(function (k) { return !byKey[k].covered_auc; }).length;
    var filter = 'all';
    var query = '';

    /* Sketches are drawn when a chip first scrolls into view. Drawing all
     * 116 up front is about 3,500 SVG nodes built before the section is
     * even reached, and the strip is scrolled, so most are never seen. */
    var lazy = window.IntersectionObserver ? new IntersectionObserver(
      function (entries, self) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          sketch(entry.target);
          self.unobserve(entry.target);
        });
      }, { root: rack, rootMargin: '120px' }
    ) : null;

    function sketch(button) {
      if (button.dataset.drawn) return;
      button.dataset.drawn = '1';
      window.Mol3D.sketch(button.querySelector('.chip-mol'),
        B.conformers[button.dataset.key], { weight: 0.9, dot: 1.7 });
    }

    var chips = keys.map(function (key) {
      var c = byKey[key];
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.dataset.key = key;
      button.dataset.name = (c.name || '').toLowerCase();
      button.dataset.covered = c.covered_auc ? 'in' : 'out';
      button.innerHTML =
        '<svg class="chip-mol" viewBox="0 0 64 44" aria-hidden="true"></svg>' +
        '<span class="chip-name">' + (c.name || key.slice(0, 8)) + '</span>' +
        '<span class="chip-note">' + (c.covered_auc ? 'inside' : 'outside') + '</span>';
      button.addEventListener('click', function () { choose(key); });
      rack.appendChild(button);
      return button;
    });

    function apply() {
      var shown = 0;
      chips.forEach(function (button) {
        var ok = (filter === 'all' || button.dataset.covered === filter) &&
          (!query || button.dataset.name.indexOf(query) !== -1);
        button.hidden = !ok;
        if (ok) {
          shown++;
          if (lazy) lazy.observe(button); else sketch(button);
        }
      });
      $('bench-empty').hidden = shown > 0;
      $('bench-count').textContent = shown === total
        ? total + ' named compounds · ' + misses + ' outside'
        : shown + ' of ' + total + ' shown';
    }

    $('bench-search').addEventListener('input', function (event) {
      query = event.target.value.trim().toLowerCase();
      apply();
    });

    Array.prototype.forEach.call(
      document.querySelectorAll('.picker-filters button'),
      function (button) {
        button.addEventListener('click', function () {
          filter = button.dataset.filter;
          Array.prototype.forEach.call(button.parentNode.children, function (other) {
            other.classList.toggle('is-on', other === button);
          });
          apply();
        });
      }
    );

    apply();
    choose(selected);
  })();


  function choose(key) {
    selected = key;
    /* Match on the chip's own key, not on its position. The rack used to be
     * a fixed fourteen where index and key agreed; the picker filters and
     * hides, so the nth chip is no longer the nth compound. */
    Array.prototype.forEach.call($('rack').children, function (chip) {
      chip.classList.toggle('is-on', chip.dataset.key === key);
    });
    renderBench();
    if (window.__stage && (window.__stage() === 0 || window.__stage() === 1 ||
        window.__stage() === 3)) {
      drawScene(window.__stage());
    }
  }


  /* The structure card. It used to be a caption over a mostly empty square,
   * which left the one element on the bench a chemist could actually check
   * looking like an afterthought.
   *
   * The composition is counted off the conformer itself. These geometries
   * carry heavy atoms only - RDKit's hydrogens are implicit - so the card
   * says "heavy atoms" and never prints a formula it would have to invent
   * the hydrogens for.
   */
  function molCard(c) {
    var geometry = B.conformers[c.inchikey];
    if (!geometry) {
      return '<div class="mol-card"><span class="mol-kicker">structure</span>' +
        '<p class="mol-none">No 3D geometry could be embedded for this compound.</p></div>';
    }

    var counts = {};
    geometry.atoms.forEach(function (a) {
      counts[a.el] = (counts[a.el] || 0) + 1;
    });
    var order = Object.keys(counts).sort(function (a, b) {
      if (a === 'C') return -1;
      if (b === 'C') return 1;
      return counts[b] - counts[a] || a.localeCompare(b);
    });
    var chips = order.map(function (el) {
      var spec = window.Mol3D.ELEMENT[el] || { fill: '#8A9BAD' };
      return '<span class="el"><i style="background:' + spec.fill + '"></i>' +
        el + '<b>' + counts[el] + '</b></span>';
    }).join('');

    return '<div class="mol-card">' +
      '<header class="mol-head">' +
      '<span class="mol-kicker">structure</span>' +
      '<span class="mol-drag">drag to rotate</span>' +
      '</header>' +
      '<svg id="mol" viewBox="0 0 250 160" role="img" aria-label="' +
      (c.name || 'This compound') + ' in three dimensions"></svg>' +
      '<div class="mol-comp">' + chips +
      '<span class="el is-bond">' + geometry.bonds.length + ' bonds</span>' +
      '</div>' +
      '<p class="mol-foot">' + geometry.atoms.length +
      ' heavy atoms, hydrogens implicit. Embedded with ETKDG and relaxed ' +
      'with MMFF &mdash; one plausible conformer, not the bound pose.</p>' +
      '</div>';
  }

  function renderBench() {
    var c = byKey[selected];
    var cl = Math.pow(10, c.cl_pred_log10);
    var vd = Math.pow(10, c.vd_pred_log10);
    var halfLife = window.PK.halfLife(cl, vd);
    var tMax = Math.max(6, Math.min(96, halfLife * 5));

    $('plot-title').textContent = (c.name || 'unnamed compound') + ' · predicted curve';

    window.Charts.curvePlot($('curve'), {
      curve: window.PK.curve(cl, vd, P.dose_mg_per_kg, tMax, 160),
      patients: window.PK.population(cl, vd, P.dose_mg_per_kg, tMax, 9,
        window.PK.CV_ASSUMED, 20261225),
      halfLife: halfLife,
      tMax: tMax,
      tip: benchTip,
      at: function (t) { return window.PK.concentration(cl, vd, P.dose_mg_per_kg, t); }
    });

    /* Strokes on once, on arrival. A concentration-time curve IS a
     * trajectory, so drawing it as one says something true; replaying it
     * on every compound change would just be noise on a click. */
    onFirstView($('curve'), function () {
      drawPath($('curve').querySelector('.series-line'));
    });

    $('curve-legend').innerHTML =
      '<span class="key"><i class="swatch series"></i>predicted, typical patient</span>' +
      '<span class="key"><i class="swatch assumed"></i>virtual patients — assumed 30% CV, not measured</span>';

    $('tiles').innerHTML = [
      tile('clearance', sig(cl, 3), 'L/h/kg',
        'log10 ' + c.cl_pred_log10.toFixed(3) + ' · measured ' + c.cl_obs_log10.toFixed(3)),
      tile('volume', sig(vd, 3), 'L/kg',
        'log10 ' + c.vd_pred_log10.toFixed(3) + ' · measured ' + c.vd_obs_log10.toFixed(3)),
      tile('half-life', halfLife.toFixed(1), 'h', 'ln2 · V / CL, from the two above'),
      tile('ensemble spread', sig(c.spread_cl, 2), 'log10',
        'the model\'s own disagreement on clearance')
    ].join('') +
      molCard(c);

    window.Mol3D.molecule($('mol'), B.conformers[selected], {});

    window.Charts.exposureColumn($('exposure'), {
      point: c.auc_pred,
      lo: c.auc_pred / fold(Q.cl),
      hi: c.auc_pred * fold(Q.cl),
      observed: c.auc_obs
    });

    $('exposure-readout').innerHTML =
      '<dt>AUC point</dt><dd>' + Math.round(c.auc_pred).toLocaleString() + ' ng·h/mL</dd>' +
      '<dt>' + pct(COV.cl.nominal, 0) + ' interval</dt><dd>' +
      Math.round(c.auc_pred / fold(Q.cl)).toLocaleString() + ' – ' +
      Math.round(c.auc_pred * fold(Q.cl)).toLocaleString() + '</dd>' +
      '<dt>measured</dt><dd>' + Math.round(c.auc_obs).toLocaleString() + '</dd>';

    var inside = c.covered_auc;
    $('verdict').innerHTML =
      '<h3 class="mono small">verdict</h3>' +
      '<p class="verdict-line ' + (inside ? 'is-in' : 'is-out') + '">' +
      (inside ? '◆ measured AUC falls inside the interval'
              : '◇ measured AUC falls outside the interval') + '</p>' +
      '<p class="note">This compound is one of ' + Math.round(COV.cl.n) +
      '. The ' + pct(COV.cl.nominal, 0) + ' guarantee is ' +
      '<b class="gl" data-gl="marginal">marginal</b> — it holds across the set, ' +
      'and says nothing about this molecule on its own.</p>';
    if (window.__wireGlossary) window.__wireGlossary($('verdict'));
  }

  function tile(key, value, unit, note) {
    return '<div class="tile"><span class="mono small muted">' + key + '</span>' +
      '<strong>' + value + '<em>' + unit + '</em></strong>' +
      '<span class="tile-note">' + note + '</span></div>';
  }

  /* ---- evidence ------------------------------------------------------ */

  (function evidence() {
    var tipT = window.Charts.tooltip($('scatter-tanimoto').parentNode);
    var tipS = window.Charts.tooltip($('scatter-spread').parentNode);

    window.Charts.scatter($('scatter-tanimoto'), {
      points: B.compounds,
      x: function (c) { return c.nn_tanimoto_train; },
      y: function (c) { return c.abs_error_cl; },
      covered: function (c) { return c.covered_auc; },
      xLabel: 'nearest-neighbour Tanimoto to training set',
      yLabel: '|clearance error|, log10',
      rule: Q.cl,
      ruleLabel: pct(COV.cl.nominal, 0) + ' half-width',
      tip: tipT,
      detail: function (c) {
        return 'similarity ' + sig(c.nn_tanimoto_train, 2) +
               ' · |error| ' + sig(c.abs_error_cl, 2);
      }
    });
    $('cap-tanimoto').textContent =
      'Spearman ' + B.error_predictors.tanimoto_to_train.toFixed(3) +
      '. Structural distance to the training set is flat against error, so we do ' +
      'not build an applicability domain on it — however reasonable that sounds.';

    window.Charts.scatter($('scatter-spread'), {
      points: B.compounds,
      x: function (c) { return c.spread_cl; },
      y: function (c) { return c.abs_error_cl; },
      covered: function (c) { return c.covered_auc; },
      xLabel: 'ensemble spread on clearance, log10',
      yLabel: '|clearance error|, log10',
      rule: Q.cl,
      ruleLabel: pct(COV.cl.nominal, 0) + ' half-width',
      tip: tipS,
      detail: function (c) {
        return 'spread ' + sig(c.spread_cl, 2) + ' · |error| ' + sig(c.abs_error_cl, 2);
      }
    });
    $('cap-spread').textContent =
      'Spearman +' + B.error_predictors.ensemble_spread.toFixed(3) +
      '. Weak, but real: when the ensemble disagrees with itself, it is more ' +
      'often wrong. This is what a per-compound interval width is built on.';

    var tipC = window.Charts.tooltip($('calibration').parentNode);
    window.Charts.calibration($('calibration'), B.coverage.cl, tipC);

    var head = '<thead><tr><th>promised</th><th>delivered</th>' +
      '<th>Wilson 95%</th><th>half-width</th><th>fold either side</th></tr></thead>';
    var body = B.coverage.cl.map(function (row) {
      return '<tr><td>' + pct(row.nominal, 0) + '</td><td>' + pct(row.empirical) +
        '</td><td class="mono small">' + pct(row.ci_lo) + '–' + pct(row.ci_hi) +
        '</td><td class="mono small">' + row.half_width_log10.toFixed(3) +
        '</td><td class="mono small">×' + row.fold_either_side.toFixed(1) +
        '</td></tr>';
    }).join('');
    $('coverage-table').innerHTML =
      '<caption>AUC(0→∞), ' + Math.round(COV.cl.n) + ' held-out compounds</caption>' +
      head + '<tbody>' + body + '</tbody>';
  })();

  /* ---- where this sits against published work ---------------------- */

  (function literature() {
    if (!$('lit-bars')) return;
    var EA = B.endpoint_accuracy;
    if (!EA) return;

    var ours = B.coverage.cl.filter(function (r) { return r.nominal === 0.9; })[0];

    /* Each row carries what it measured, because the rows do NOT measure
     * the same thing and the chart alone cannot say so. "figure" is this
     * repository's own audit trail: Jia's numbers were read off the paper
     * (D-042, D-002), the rest came in with the project proposal and have
     * not been checked against their sources here. A number we have not
     * verified is labelled as one rather than quietly promoted. */
    var ROWS = [
      {
        name: 'This project',
        measured: 'IV AUC, scaffold split',
        tight: EA.auc.within_2fold,
        loose: EA.auc.within_5fold,
        looseFold: 5,
        ours: true,
        endpoint: 'AUC(0&rarr;&infin;), human, IV bolus',
        split: 'scaffold-balanced, 183 held out',
        interval: '<b>yes &mdash; ' + pct(ours.empirical) + ' measured against a ' +
          pct(ours.nominal, 0) + ' promise</b>',
        verified: 'this bundle, ' + B.provenance.commit,
        note: 'Restates our clearance accuracy exactly. Hardest test split in this set.'
      },
      {
        name: 'Jia 2025',
        measured: 'hybrid PBPK, IV AUC',
        tight: 0.43, loose: 0.80, looseFold: 5,
        endpoint: 'AUC, human, IV',
        split: '88/12, no scaffold split',
        interval: 'none &mdash; 0 mentions in the full text',
        verified: 'quoted from the paper (D-042)',
        note: 'ML predicts parameters, PBPK simulates the profile. The one figure here read straight off the paper.'
      },
      {
        name: 'Jia 2025',
        measured: 'hierarchical ML, IV AUC',
        tight: 0.60, loose: 0.92, looseFold: 5,
        endpoint: 'AUC, human, IV',
        split: '88/12, no scaffold split',
        interval: 'none &mdash; 0 mentions in the full text',
        verified: 'D-002; abstract gives 40&ndash;60%',
        note: 'Their pure-ML arm, and the strongest AUC number in this set. Same paper, same easier split.'
      },
      {
        name: 'Li 2024',
        measured: 'ML-PBPK, IV AUC',
        tight: 0.65, loose: 0.825, looseFold: 3,
        endpoint: 'AUC, human, IV',
        split: 'not recorded here',
        interval: 'not recorded here',
        verified: 'from the proposal, unverified',
        note: 'Reports a 3-fold threshold, not 5-fold, so its pale bar is not comparable with the others.'
      },
      {
        name: 'Geci 2024',
        measured: 'best free tool, ORAL AUC',
        tight: 0.39, loose: 0.66, looseFold: 5,
        endpoint: 'AUC, human, <b>oral</b>',
        split: 'not recorded here',
        interval: 'proposed, stated not done',
        verified: 'from the proposal, unverified',
        note: 'Oral, not IV. Absorption and first-pass metabolism are inside this number and not inside ours.'
      },
      {
        name: 'Jost 2026',
        measured: 'CMT-PINN, RAT conc.',
        tight: 0.659, loose: 0.835, looseFold: 3,
        endpoint: '<b>concentration, rat</b>',
        split: 'not recorded here',
        interval: 'called for, not implemented',
        verified: 'from the proposal, unverified',
        note: 'A different species and a different quantity: per-timepoint concentration, not an area. Not on our axis at all.'
      }
    ];

    /* Redraw on the width change rather than once: the wide layout's label
     * gutter leaves a phone a thumbnail, and the narrow one wastes half a
     * desktop card. Listening to the query, not to every resize event,
     * means this fires twice in a session at most. */
    var tip = window.Charts.tooltip($('lit-bars').parentNode);
    var narrow = window.matchMedia('(max-width: 720px)');
    function drawBars() {
      window.Charts.comparison($('lit-bars'), {
        rows: ROWS, compact: narrow.matches
      }, tip);
    }
    drawBars();
    growBars($('lit-bars'));
    if (narrow.addEventListener) narrow.addEventListener('change', drawBars);
    else if (narrow.addListener) narrow.addListener(drawBars);

    var head = '<thead><tr><th>system</th><th>what it measured</th>' +
      '<th>test split</th><th>calibrated interval</th><th>figure</th></tr></thead>';
    var body = ROWS.map(function (r) {
      return '<tr' + (r.ours ? ' class="is-ours"' : '') + '><td>' + r.name +
        '</td><td class="small">' + r.endpoint +
        '</td><td class="small">' + r.split +
        '</td><td class="small">' + r.interval +
        '</td><td class="small faint">' + r.verified + '</td></tr>';
    }).join('');
    $('lit-table').innerHTML = head + '<tbody>' + body + '</tbody>';

    $('lit-identity').innerHTML =
      'Our AUC figure is <b>' + pct(EA.auc.within_2fold) + ' within 2-fold</b> &mdash; and that is ' +
      'the same number as our clearance accuracy, ' + pct(B.accuracy.cl.within_2fold) +
      ', which is not a coincidence. Since <span class="mono">AUC = Dose/CL</span> exactly, the AUC ' +
      'fold error is the clearance fold error inverted, and &ldquo;within 2-fold&rdquo; does not care which ' +
      'way round it is. So this column restates the parameter rather than measuring a curve. ' +
      'The published figures were scored against digitised human profiles, which is a harder ' +
      'thing to get right. Read our bar as a <b>parameter accuracy standing in for an endpoint</b>.';

    $('lit-gap').innerHTML =
      'None of the five attaches a calibrated interval to what it reports. Jia mentions ' +
      'uncertainty nowhere in the full text; Jost closes by calling for confidence intervals ' +
      'and implements none; Geci proposes ensembling to obtain one and states it was not done. ' +
      'Ours is measured: a ' + pct(ours.nominal, 0) + ' interval covered <b>' + pct(ours.empirical) +
      '</b> of ' + Math.round(ours.n) + ' held-out compounds, &plusmn;' +
      ours.half_width_log10.toFixed(2) + ' log10 wide &mdash; a factor of ' +
      ours.fold_either_side.toFixed(1) + ' either side. That width is the honest cost of the ' +
      'guarantee, and it is the part of this project the chart above cannot rank.';
  })();


  /* ---- the coverage dial --------------------------------------------- */

  /* Four promises, and what each one actually costs and delivers.
   *
   * The verdicts here are RECOMPUTED in the browser - each compound's
   * |clearance error| against that level's half-width - rather than read
   * from covered_auc, which is fixed at the headline 90%. The generator
   * asserts that this reproduces the committed coverage at all four levels
   * (check_coverage_recomputable); if it ever stops doing so the build says
   * so, because then this panel would be inventing verdicts.
   *
   * It is deliberately a local control and not a page-wide one. The hero,
   * the method claims, the scatter rules and the bench all state the 90%
   * result; a dial that moved them would let the page disagree with its own
   * headline while a reader scrolled.
   */
  (function dial() {
    if (!$('dial')) return;

    /* Weakest promise first, so dragging right asks for more. */
    var LEVELS = B.coverage.cl.slice().sort(function (a, b) {
      return a.nominal - b.nominal;
    });
    var errors = B.compounds.map(function (c) { return c.abs_error_cl; })
      .filter(function (e) { return e != null; });
    var N = errors.length;

    $('dial').max = String(LEVELS.length - 1);
    $('dial').value = String(LEVELS.map(function (l) { return l.nominal; })
      .indexOf(COV.cl.nominal));
    $('dial-stops').innerHTML = LEVELS.map(function (l) {
      return '<i>' + pct(l.nominal, 0) + '</i>';
    }).join('');

    /* The widest level sets the scale, so the bars shrink against a fixed
     * axis instead of being rescaled to fill the panel each time - which
     * would show no narrowing at all. */
    var widest = Math.max.apply(null, LEVELS.map(function (l) {
      return l.half_width_log10;
    }));

    function drawWidth(row) {
      var svg = $('dial-width');
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var x0 = 14, x1 = 384, mid = (x0 + x1) / 2;
      var span = (x1 - x0) / 2 / (widest * 1.08);

      /* The other three levels, ghosted, so the chosen one is read against
       * what the alternatives would have cost. */
      /* Spaced by DRAW order, not by level index: three of the four are
       * always ghosted, and indexing by level left two labels colliding
       * whenever the two narrowest widths sat next to each other. */
      var drawn = 0;
      LEVELS.forEach(function (other) {
        if (other.nominal === row.nominal) return;
        var w = other.half_width_log10 * span;
        var y = 20 + drawn * 14;
        drawn++;
        svg.appendChild(svgEl('line', {
          x1: mid - w, x2: mid + w, y1: y, y2: y,
          stroke: '#DDE6ED', 'stroke-width': 3, 'stroke-linecap': 'round'
        }));
        /* Labelled, or they are three grey lines a reader cannot price. */
        svg.appendChild(svgEl('text', {
          x: mid + w + 7, y: y + 3.5, class: 'tick'
        }, pct(other.nominal, 0)));
      });

      var w = row.half_width_log10 * span;
      svg.appendChild(svgEl('line', {
        x1: mid - w, x2: mid + w, y1: 92, y2: 92,
        stroke: '#3B7DD8', 'stroke-width': 9, 'stroke-linecap': 'round'
      }));
      [-1, 1].forEach(function (side) {
        svg.appendChild(svgEl('line', {
          x1: mid + side * w, x2: mid + side * w, y1: 80, y2: 104,
          stroke: '#1F5BA8', 'stroke-width': 2
        }));
      });
      svg.appendChild(svgEl('circle', {
        cx: mid, cy: 92, r: 3.5, fill: '#FFFFFF',
        stroke: '#1F5BA8', 'stroke-width': 2
      }));
      svg.appendChild(svgEl('text', {
        x: mid, y: 74, 'text-anchor': 'middle', class: 'dial-point'
      }, 'predicted AUC'));
      svg.appendChild(svgEl('text', {
        x: mid, y: 126, 'text-anchor': 'middle', class: 'dial-fold'
      }, '\u00d7' + row.fold_either_side.toFixed(1) + ' either side'));
      svg.appendChild(svgEl('text', {
        x: mid, y: 143, 'text-anchor': 'middle', class: 'tick'
      }, '\u00b1' + row.half_width_log10.toFixed(3) + ' log10'));
    }

    function drawDots(row) {
      var svg = $('dial-dots');
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      /* One mark per compound, in order of how badly it was predicted, so
       * the boundary is a single clean front that advances as the promise
       * weakens rather than speckle. */
      var order = errors.slice().sort(function (a, b) { return a - b; });
      var cols = 21, size = 18, r = 3.6;
      order.forEach(function (e, i) {
        var inside = e <= row.half_width_log10;
        var cx = 16 + (i % cols) * size;
        var cy = 16 + Math.floor(i / cols) * size;
        svg.appendChild(svgEl('circle', {
          cx: cx, cy: cy, r: r,
          fill: inside ? '#3B7DD8' : '#FFFFFF',
          stroke: inside ? '#3B7DD8' : '#B4594A',
          'stroke-width': 1.4
        }));
      });
    }

    function show() {
      var row = LEVELS[Number($('dial').value)];
      var inside = errors.filter(function (e) {
        return e <= row.half_width_log10;
      }).length;
      drawWidth(row);
      drawDots(row);
      Array.prototype.forEach.call($('dial-stops').children, function (node, i) {
        node.classList.toggle('is-on', LEVELS[i].nominal === row.nominal);
      });
      $('dial-readout').innerHTML =
        'Promise <b>' + pct(row.nominal, 0) + '</b>, delivered <b>' +
        pct(row.empirical) + '</b> &mdash; ' + inside + ' of ' + N +
        ' inside, ' + (N - inside) + ' outside. Wilson 95% ' +
        pct(row.ci_lo) + '&ndash;' + pct(row.ci_hi) +
        ', and the interval spans a factor of ' +
        row.fold_either_side.toFixed(1) + ' either side of the point. ' +
        (row.empirical >= row.nominal
          ? 'Delivered at or above what was promised.'
          : 'Delivered <b>below</b> what was promised.');
    }

    $('dial').addEventListener('input', show);
    show();
  })();

})();

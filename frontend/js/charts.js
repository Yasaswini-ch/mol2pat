/* SVG figures for the results page.
 *
 * Every function here is handed numbers and draws them. None computes a
 * result: the curve shape comes from PK.curve, everything else arrives in
 * the bundle already measured.
 *
 * TWO DRAWING RULES THAT ARE NOT STYLE CHOICES.
 *
 * 1. The calibrated interval is NEVER drawn as a ribbon around the curve.
 *    It calibrates AUC - one number, the area - and a band hugging C(t)
 *    would read as "the curve is in here at every instant", which is the
 *    claim CLAUDE.md I-1 exists to forbid. So the interval lives in its own
 *    vertical log column beside the plot, off the time axis, as a bracket
 *    around a single point.
 *
 * 2. Virtual patients are hairlines in a neutral ink, labelled assumed, and
 *    never shaded into a band that could be mistaken for the calibrated one
 *    (I-7, T-5). They answer a different question and are not measured.
 */
(function (global) {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  var INK = {
    series: '#3B7DD8',
    seriesDeep: '#1F5BA8',
    missed: '#B4594A',
    assumed: '#9FB0C0',
    observed: '#0C224A',
    grid: '#E4ECF3',
    axis: '#C6D4E0',
    text: '#546376',
    faint: '#8A9BAD'
  };

  function el(name, attrs, text) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) {
        node.setAttribute(key, attrs[key]);
      }
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function clear(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function frame(svg, pad) {
    var box = svg.viewBox.baseVal;
    return {
      x0: pad.left, y0: pad.top,
      x1: box.width - pad.right,
      y1: box.height - pad.bottom,
      w: box.width - pad.left - pad.right,
      h: box.height - pad.top - pad.bottom
    };
  }

  function linear(d0, d1, r0, r1) {
    var span = (d1 - d0) || 1;
    return function (value) { return r0 + ((value - d0) / span) * (r1 - r0); };
  }

  /* Whole decades that fall INSIDE a log10 range. Rounding outwards instead
   * would place gridlines off the plot, or force the axis to a decade
   * boundary and leave a third of the panel empty above the data. */
  function decades(lo, hi) {
    var out = [];
    for (var e = Math.ceil(lo - 1e-9); e <= Math.floor(hi + 1e-9); e++) out.push(e);
    if (!out.length) out.push(Math.round((lo + hi) / 2));
    return out;
  }

  function siLabel(exponent) {
    if (exponent >= 6) return '1e' + exponent;
    if (exponent >= 3) return (Math.pow(10, exponent - 3)) + 'k';
    if (exponent >= 0) return String(Math.pow(10, exponent));
    return Math.pow(10, exponent).toFixed(Math.min(3, -exponent));
  }

  /* ---- shared tooltip --------------------------------------------- */

  function tooltip(host) {
    var node = document.createElement('div');
    node.className = 'tip';
    node.setAttribute('role', 'status');
    host.appendChild(node);
    return {
      show: function (event, title, detail) {
        node.innerHTML = '';
        var strong = document.createElement('strong');
        strong.textContent = title;
        node.appendChild(strong);
        if (detail) {
          var span = document.createElement('span');
          span.textContent = detail;
          node.appendChild(span);
        }
        var bounds = host.getBoundingClientRect();
        node.style.left = (event.clientX - bounds.left) + 'px';
        node.style.top = (event.clientY - bounds.top) + 'px';
        node.classList.add('is-on');
      },
      hide: function () { node.classList.remove('is-on'); }
    };
  }

  /* ---- concentration against time, log y --------------------------- */

  function curvePlot(svg, spec) {
    if (!svg) return;
    clear(svg);
    var pad = { left: 56, right: 18, top: 16, bottom: 38 };
    var f = frame(svg, pad);

    var all = [].concat.apply([], (spec.patients || []).concat([spec.curve]));
    var values = all.map(function (p) { return p[1]; })
      .filter(function (v) { return v > 0 && isFinite(v); });
    /* Frame to the data with a little headroom, not to the next decade. */
    var top = Math.log10(Math.max.apply(null, values)) + 0.12;
    var floor = Math.max(top - 4.2, Math.log10(Math.min.apply(null, values)) - 0.12);

    var x = linear(0, spec.tMax, f.x0, f.x1);
    var y = linear(floor, top, f.y1, f.y0);

    var grid = el('g', { class: 'grid' });
    decades(floor, top).forEach(function (e) {
      grid.appendChild(el('line', {
        x1: f.x0, x2: f.x1, y1: y(e), y2: y(e), stroke: INK.grid, 'stroke-width': 1
      }));
      grid.appendChild(el('text', {
        x: f.x0 - 9, y: y(e) + 3.5, 'text-anchor': 'end', class: 'tick'
      }, siLabel(e)));
    });
    svg.appendChild(grid);

    var hours = el('g', { class: 'grid' });
    for (var t = 0; t <= spec.tMax + 1e-9; t += spec.tMax / 6) {
      hours.appendChild(el('text', {
        x: x(t), y: f.y1 + 20, 'text-anchor': 'middle', class: 'tick'
      }, t.toFixed(t < 10 ? 1 : 0)));
    }
    hours.appendChild(el('text', {
      x: (f.x0 + f.x1) / 2, y: f.y1 + 34, 'text-anchor': 'middle', class: 'axis-title'
    }, 'hours after dose'));
    hours.appendChild(el('text', {
      x: 12, y: (f.y0 + f.y1) / 2, 'text-anchor': 'middle', class: 'axis-title',
      transform: 'rotate(-90 12 ' + ((f.y0 + f.y1) / 2) + ')'
    }, 'ng/mL'));
    svg.appendChild(hours);

    function path(points) {
      return points
        .filter(function (p) { return p[1] > 0; })
        .map(function (p, i) {
          var clamped = Math.max(floor, Math.log10(p[1]));
          return (i ? 'L' : 'M') + x(p[0]).toFixed(2) + ' ' + y(clamped).toFixed(2);
        })
        .join(' ');
    }

    (spec.patients || []).forEach(function (patient) {
      svg.appendChild(el('path', {
        d: path(patient), fill: 'none', stroke: INK.assumed,
        'stroke-width': 1, opacity: 0.55
      }));
    });

    svg.appendChild(el('path', {
      class: 'series-line',
      d: path(spec.curve), fill: 'none', stroke: INK.series,
      'stroke-width': 2, 'stroke-linejoin': 'round'
    }));

    /* Half-life marker: a vertical hairline where the curve has halved. It
     * is read off the same closed form, not a separate claim. */
    if (spec.halfLife && spec.halfLife < spec.tMax) {
      var hl = el('g', { class: 'marker' });
      hl.appendChild(el('line', {
        x1: x(spec.halfLife), x2: x(spec.halfLife), y1: f.y0, y2: f.y1,
        stroke: INK.seriesDeep, 'stroke-width': 1, 'stroke-dasharray': '3 3', opacity: 0.6
      }));
      hl.appendChild(el('text', {
        x: x(spec.halfLife) + 5, y: f.y0 + 12, class: 'tick'
      }, 't½ ' + spec.halfLife.toFixed(1) + ' h'));
      svg.appendChild(hl);
    }

    /* Hover crosshair. */
    if (spec.tip) {
      var cross = el('line', {
        y1: f.y0, y2: f.y1, stroke: INK.faint, 'stroke-width': 1, opacity: 0
      });
      svg.appendChild(cross);
      var hit = el('rect', {
        x: f.x0, y: f.y0, width: f.w, height: f.h, fill: 'transparent'
      });
      hit.addEventListener('mousemove', function (event) {
        var bounds = svg.getBoundingClientRect();
        var box = svg.viewBox.baseVal;
        var local = ((event.clientX - bounds.left) / bounds.width) * box.width;
        var t = Math.max(0, Math.min(spec.tMax,
          ((local - f.x0) / f.w) * spec.tMax));
        var c = spec.at(t);
        cross.setAttribute('x1', x(t));
        cross.setAttribute('x2', x(t));
        cross.setAttribute('opacity', 0.8);
        spec.tip.show(event, c.toPrecision(3) + ' ng/mL',
          'at ' + t.toFixed(2) + ' h, typical patient');
      });
      hit.addEventListener('mouseleave', function () {
        cross.setAttribute('opacity', 0);
        spec.tip.hide();
      });
      svg.appendChild(hit);
    }
  }

  /* ---- exposure: a point and its interval, in its own log column ---- */

  function exposureColumn(svg, spec) {
    if (!svg) return;
    clear(svg);
    var pad = { left: 30, right: 30, top: 18, bottom: 18 };
    var f = frame(svg, pad);
    var mid = (f.x0 + f.x1) / 2;

    var lo = Math.log10(spec.lo), hi = Math.log10(spec.hi);
    var point = Math.log10(spec.point);
    var observed = spec.observed > 0 ? Math.log10(spec.observed) : null;
    var span = Math.max(0.35, (hi - lo) * 0.14);
    var bottom = Math.min(lo, observed === null ? lo : observed) - span;
    var topv = Math.max(hi, observed === null ? hi : observed) + span;
    var y = linear(bottom, topv, f.y1, f.y0);

    decades(bottom, topv).forEach(function (e) {
      svg.appendChild(el('line', {
        x1: f.x0 - 6, x2: f.x1 + 6, y1: y(e), y2: y(e),
        stroke: INK.grid, 'stroke-width': 1
      }));
      svg.appendChild(el('text', {
        x: f.x1 + 10, y: y(e) + 3, class: 'tick'
      }, siLabel(e)));
    });

    /* The bracket: a capped vertical rule. Caps matter - an uncapped line
     * reads as a gradient, and this interval has hard ends. */
    var bracket = el('g', {});
    bracket.appendChild(el('line', {
      x1: mid, x2: mid, y1: y(lo), y2: y(hi),
      stroke: INK.series, 'stroke-width': 2
    }));
    [lo, hi].forEach(function (value) {
      bracket.appendChild(el('line', {
        x1: mid - 8, x2: mid + 8, y1: y(value), y2: y(value),
        stroke: INK.series, 'stroke-width': 2
      }));
    });
    svg.appendChild(bracket);

    svg.appendChild(el('circle', {
      cx: mid, cy: y(point), r: 4.5, fill: INK.series,
      stroke: '#FFFFFF', 'stroke-width': 2
    }));

    if (observed !== null) {
      /* Measured value as a distinct shape, not a second hue alone. */
      var inside = observed >= lo && observed <= hi;
      var mark = el('g', {});
      mark.appendChild(el('path', {
        d: 'M' + (mid - 7) + ' ' + y(observed) +
           ' L' + mid + ' ' + (y(observed) - 7) +
           ' L' + (mid + 7) + ' ' + y(observed) +
           ' L' + mid + ' ' + (y(observed) + 7) + ' Z',
        fill: inside ? INK.observed : INK.missed,
        stroke: '#FFFFFF', 'stroke-width': 2
      }));
      svg.appendChild(mark);
    }
  }

  /* ---- scatter ----------------------------------------------------- */

  function scatter(svg, spec) {
    if (!svg) return;
    clear(svg);
    var pad = { left: 52, right: 16, top: 16, bottom: 46 };
    var f = frame(svg, pad);
    var points = spec.points;

    var xs = points.map(spec.x), ys = points.map(spec.y);
    var xLo = spec.xDomain ? spec.xDomain[0] : Math.min.apply(null, xs);
    var xHi = spec.xDomain ? spec.xDomain[1] : Math.max.apply(null, xs);
    var yHi = Math.max.apply(null, ys);
    var x = linear(xLo, xHi, f.x0, f.x1);
    var y = linear(0, yHi, f.y1, f.y0);

    var grid = el('g', { class: 'grid' });
    for (var i = 0; i <= 4; i++) {
      var value = (yHi / 4) * i;
      grid.appendChild(el('line', {
        x1: f.x0, x2: f.x1, y1: y(value), y2: y(value),
        stroke: INK.grid, 'stroke-width': 1
      }));
      grid.appendChild(el('text', {
        x: f.x0 - 8, y: y(value) + 3.5, 'text-anchor': 'end', class: 'tick'
      }, value.toFixed(1)));
    }
    for (var j = 0; j <= 4; j++) {
      var xv = xLo + ((xHi - xLo) / 4) * j;
      grid.appendChild(el('text', {
        x: x(xv), y: f.y1 + 18, 'text-anchor': 'middle', class: 'tick'
      }, xv.toFixed(2)));
    }
    svg.appendChild(grid);

    svg.appendChild(el('text', {
      x: (f.x0 + f.x1) / 2, y: f.y1 + 36, 'text-anchor': 'middle', class: 'axis-title'
    }, spec.xLabel));
    svg.appendChild(el('text', {
      x: 13, y: (f.y0 + f.y1) / 2, 'text-anchor': 'middle', class: 'axis-title',
      transform: 'rotate(-90 13 ' + ((f.y0 + f.y1) / 2) + ')'
    }, spec.yLabel));

    /* A reference line only where one is meaningful: the calibration
     * half-width, above which a compound's truth fell outside. */
    if (spec.rule !== undefined && spec.rule <= yHi) {
      svg.appendChild(el('line', {
        x1: f.x0, x2: f.x1, y1: y(spec.rule), y2: y(spec.rule),
        stroke: INK.missed, 'stroke-width': 1, 'stroke-dasharray': '4 3', opacity: 0.75
      }));
      svg.appendChild(el('text', {
        x: f.x1 - 4, y: y(spec.rule) - 6, 'text-anchor': 'end', class: 'tick rule'
      }, spec.ruleLabel || '90% half-width'));
    }

    var marks = el('g', {});
    points.forEach(function (p) {
      var covered = spec.covered ? spec.covered(p) : true;
      var dot = el('circle', {
        cx: x(spec.x(p)), cy: y(spec.y(p)), r: 4,
        fill: covered ? INK.series : 'none',
        stroke: covered ? '#FFFFFF' : INK.missed,
        'stroke-width': covered ? 1 : 1.6,
        opacity: covered ? 0.72 : 0.95,
        class: 'dot'
      });
      if (spec.tip) {
        dot.addEventListener('mouseenter', function (event) {
          spec.tip.show(event, p.name || 'unnamed compound', spec.detail(p));
        });
        dot.addEventListener('mouseleave', function () { spec.tip.hide(); });
      }
      marks.appendChild(dot);
    });
    svg.appendChild(marks);
  }

  /* ---- calibration: nominal against empirical, with Wilson bars ----- */

  function calibration(svg, rows, tip) {
    if (!svg) return;
    clear(svg);
    var pad = { left: 52, right: 18, top: 18, bottom: 46 };
    var f = frame(svg, pad);
    var x = linear(0.6, 1.0, f.x0, f.x1);
    var y = linear(0.6, 1.0, f.y1, f.y0);

    var grid = el('g', { class: 'grid' });
    [0.6, 0.7, 0.8, 0.9, 1.0].forEach(function (v) {
      grid.appendChild(el('line', {
        x1: f.x0, x2: f.x1, y1: y(v), y2: y(v), stroke: INK.grid, 'stroke-width': 1
      }));
      grid.appendChild(el('text', {
        x: f.x0 - 8, y: y(v) + 3.5, 'text-anchor': 'end', class: 'tick'
      }, Math.round(v * 100) + '%'));
      grid.appendChild(el('text', {
        x: x(v), y: f.y1 + 18, 'text-anchor': 'middle', class: 'tick'
      }, Math.round(v * 100) + '%'));
    });
    svg.appendChild(grid);

    svg.appendChild(el('line', {
      x1: x(0.6), y1: y(0.6), x2: x(1.0), y2: y(1.0),
      stroke: INK.faint, 'stroke-width': 1, 'stroke-dasharray': '5 4'
    }));
    svg.appendChild(el('text', {
      x: (f.x0 + f.x1) / 2, y: f.y1 + 36, 'text-anchor': 'middle', class: 'axis-title'
    }, 'nominal coverage'));
    svg.appendChild(el('text', {
      x: 13, y: (f.y0 + f.y1) / 2, 'text-anchor': 'middle', class: 'axis-title',
      transform: 'rotate(-90 13 ' + ((f.y0 + f.y1) / 2) + ')'
    }, 'empirical'));

    rows.forEach(function (row) {
      var group = el('g', {});
      group.appendChild(el('line', {
        x1: x(row.nominal), x2: x(row.nominal),
        y1: y(row.ci_lo), y2: y(row.ci_hi),
        stroke: INK.series, 'stroke-width': 2, opacity: 0.45
      }));
      [row.ci_lo, row.ci_hi].forEach(function (cap) {
        group.appendChild(el('line', {
          x1: x(row.nominal) - 5, x2: x(row.nominal) + 5,
          y1: y(cap), y2: y(cap), stroke: INK.series, 'stroke-width': 2, opacity: 0.45
        }));
      });
      group.appendChild(el('circle', {
        cx: x(row.nominal), cy: y(row.empirical), r: 5,
        fill: INK.series, stroke: '#FFFFFF', 'stroke-width': 2
      }));
      if (tip) {
        group.addEventListener('mouseenter', function (event) {
          tip.show(event,
            Math.round(row.nominal * 100) + '% promised, ' +
            (row.empirical * 100).toFixed(1) + '% delivered',
            'Wilson 95% ' + (row.ci_lo * 100).toFixed(1) + '-' +
            (row.ci_hi * 100).toFixed(1) + '%, half-width ' +
            row.half_width_log10.toFixed(3) + ' log10');
        });
        group.addEventListener('mouseleave', function () { tip.hide(); });
      }
      svg.appendChild(group);
    });
  }


  /* Round hour ticks. Dividing the range into five equal parts gives
   * labels like 1.1 and 3.2, which nobody reads as a time. */
  function niceTicks(max) {
    var raw = max / 5;
    var magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
    var step = [1, 2, 2.5, 5, 10].map(function (m) { return m * magnitude; })
      .filter(function (candidate) { return candidate >= raw; })[0] || magnitude * 10;
    var out = [];
    for (var t = 0; t <= max + 1e-9; t += step) {
      out.push(Math.round(t * 1000) / 1000);
    }
    return out;
  }

  /* Predicted curve against the points it is predicting.
   *
   * The measured marks are the only independent truth on this page, so
   * they are drawn last, largest, and in the darkest ink: nothing should
   * read as more authoritative than the measurement.
   *
   * There is deliberately no band around the line. The calibrated interval
   * attaches to AUC and is drawn on the endpoint beside the plot (I-1); a
   * ribbon hugging C(t) would assert a guarantee this project does not
   * have, and would look exactly like one that does.
   */
  function measuredCurve(svg, spec) {
    if (!svg) return;
    clear(svg);
    var pad = { left: 58, right: 20, top: 18, bottom: 42 };
    var f = frame(svg, pad);

    var values = []
      .concat(spec.predicted.map(function (p) { return p[1]; }))
      .concat(spec.lombardo.map(function (p) { return p[1]; }))
      .concat(spec.measured.map(function (p) { return p[1]; }))
      .filter(function (v) { return v > 0 && isFinite(v); });
    var top = Math.log10(Math.max.apply(null, values)) + 0.14;
    var floor = Math.log10(Math.min.apply(null, values)) - 0.18;
    if (top - floor < 1.2) { floor = top - 1.2; }

    var tMax = spec.measured[spec.measured.length - 1][0] * 1.06;
    var x = linear(0, tMax, f.x0, f.x1);
    var y = linear(floor, top, f.y1, f.y0);

    var grid = el('g', { class: 'grid' });
    decades(floor, top).forEach(function (e) {
      grid.appendChild(el('line', {
        x1: f.x0, x2: f.x1, y1: y(e), y2: y(e),
        stroke: INK.grid, 'stroke-width': 1
      }));
      grid.appendChild(el('text', {
        x: f.x0 - 9, y: y(e) + 3.5, 'text-anchor': 'end', class: 'tick'
      }, siLabel(e)));
    });
    svg.appendChild(grid);

    var axes = el('g', { class: 'grid' });
    niceTicks(tMax).forEach(function (t) {
      axes.appendChild(el('text', {
        x: x(t), y: f.y1 + 20, 'text-anchor': 'middle', class: 'tick'
      }, String(t)));
    });
    axes.appendChild(el('text', {
      x: (f.x0 + f.x1) / 2, y: f.y1 + 36, 'text-anchor': 'middle',
      class: 'axis-title'
    }, 'hours after dose'));
    axes.appendChild(el('text', {
      x: 12, y: (f.y0 + f.y1) / 2, 'text-anchor': 'middle',
      class: 'axis-title',
      transform: 'rotate(-90 12 ' + ((f.y0 + f.y1) / 2) + ')'
    }, 'ng/mL'));
    svg.appendChild(axes);

    function path(points) {
      return points
        .filter(function (p) { return p[1] > 0 && p[0] <= tMax; })
        .map(function (p, i) {
          return (i ? 'L' : 'M') + x(p[0]).toFixed(2) + ' ' +
                 y(Math.max(floor, Math.log10(p[1]))).toFixed(2);
        })
        .join(' ');
    }

    /* What the curve would be with the measured parameters rather than the
     * predicted ones - the ceiling this model is working towards. */
    svg.appendChild(el('path', {
      d: path(spec.lombardo), fill: 'none', stroke: INK.assumed,
      'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.9
    }));
    svg.appendChild(el('path', {
      class: 'series-line',
      d: path(spec.predicted), fill: 'none', stroke: INK.series,
      'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
    }));

    var tip = spec.tip;
    spec.measured.forEach(function (point) {
      if (!(point[1] > 0)) return;
      var cx = x(point[0]);
      var cy = y(Math.max(floor, Math.log10(point[1])));
      /* A surface ring so a mark stays legible where it sits on the line. */
      svg.appendChild(el('circle', {
        cx: cx, cy: cy, r: 4.5, fill: INK.observed,
        stroke: '#FFFFFF', 'stroke-width': 2
      }));
      if (!tip) return;
      var hit = el('circle', { cx: cx, cy: cy, r: 12, fill: 'transparent' });
      hit.style.cursor = 'crosshair';
      hit.addEventListener('mouseenter', function (event) {
        tip.show(event,
          point[1].toLocaleString() + ' ng/mL',
          'measured at ' + point[0] + ' h');
      });
      hit.addEventListener('mouseleave', function () { tip.hide(); });
      svg.appendChild(hit);
    });
  }

  /* Published comparators against ours, as a fraction within a fold.
   *
   * ONE RULE THAT IS NOT A STYLE CHOICE. A taller bar here does not mean a
   * better model, because the rows do not measure the same thing: the
   * thresholds differ (2-fold against 3- or 5-fold), the species and route
   * differ, and only some were measured on a scaffold-held-out test set.
   * So every bar carries its own threshold label and its own badges, the
   * rows are NOT sorted into a ranking, and ours is marked rather than
   * placed first. Sorting them by height would make the panel assert a
   * league table the evidence does not support.
   *
   * The looser threshold is drawn as a pale backing bar, never stacked on
   * top: within-5-fold CONTAINS within-2-fold, so stacking the two would
   * double-count the same compounds.
   */
  function comparison(svg, spec, tip) {
    if (!svg) return;
    clear(svg);
    var rows = spec.rows;

    /* Two layouts, because one does not survive both widths.
     *
     * Wide: name and qualifier in a left gutter, bars beside them. The
     * gutter has to be generous - the qualifier is the part that stops the
     * chart being read as a league table, and a clipped qualifier hides
     * exactly that.
     *
     * Narrow: the same gutter would leave the bars a thumbnail, so the
     * label moves above its own bar and the chart grows downwards. Nothing
     * is dropped between the two; a phone reader loses no row and no
     * caveat. */
    var compact = !!spec.compact;
    var W = compact ? 360 : 620;
    var rowH = compact ? 62 : 0;
    var H = compact ? rows.length * rowH + 52 : 300;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

    var pad = compact
      ? { left: 14, right: 46, top: 6, bottom: 40 }
      : { left: 200, right: 46, top: 16, bottom: 40 };
    var f = frame(svg, pad);
    var x = linear(0, 1, f.x0, f.x1);
    var band = f.h / rows.length;
    var thickness = compact ? 14 : Math.min(16, band * 0.42);

    var grid = el('g', { class: 'grid' });
    var ticks = compact ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1];
    ticks.forEach(function (v) {
      grid.appendChild(el('line', {
        x1: x(v), x2: x(v), y1: f.y0, y2: f.y1,
        stroke: INK.grid, 'stroke-width': 1
      }));
      grid.appendChild(el('text', {
        x: x(v), y: f.y1 + 17, 'text-anchor': 'middle', class: 'tick'
      }, Math.round(v * 100) + '%'));
    });
    svg.appendChild(grid);
    svg.appendChild(el('text', {
      x: (f.x0 + f.x1) / 2, y: f.y1 + 34, 'text-anchor': 'middle', class: 'axis-title'
    }, compact ? 'within the stated fold error'
               : 'of compounds within the stated fold error'));

    rows.forEach(function (row, i) {
      var top = f.y0 + band * i;
      var cy = compact ? top + rowH - 22 : top + band / 2;
      var group = el('g', {});
      var ink = row.ours ? INK.series : INK.assumed;

      if (compact) {
        group.appendChild(el('text', {
          x: f.x0, y: top + 12,
          class: row.ours ? 'bar-name is-ours' : 'bar-name'
        }, row.name));
        group.appendChild(el('text', {
          x: f.x0, y: top + 25, class: 'bar-sub'
        }, row.measured));
      } else {
        group.appendChild(el('text', {
          x: f.x0 - 10, y: cy - 3, 'text-anchor': 'end',
          class: row.ours ? 'bar-name is-ours' : 'bar-name'
        }, row.name));
        group.appendChild(el('text', {
          x: f.x0 - 10, y: cy + 9, 'text-anchor': 'end', class: 'bar-sub'
        }, row.measured));
      }

      /* The looser threshold, behind. It CONTAINS the solid bar - within
       * 5-fold includes everything within 2-fold - so the two are drawn
       * from the same origin and never stacked, which would count the same
       * compounds twice. */
      if (row.loose != null) {
        group.appendChild(el('rect', {
          class: 'bar-grow',
          x: f.x0, y: cy - thickness / 2,
          width: Math.max(0, x(row.loose) - f.x0), height: thickness,
          rx: 3, fill: ink, opacity: 0.18
        }));
        group.appendChild(el('text', {
          x: x(row.loose) + 6, y: cy + 3.5, class: 'bar-loose'
        }, Math.round(row.loose * 100) + '% @' + row.looseFold + 'x'));
      }

      group.appendChild(el('rect', {
        class: 'bar-grow',
        x: f.x0, y: cy - thickness / 2,
        width: Math.max(0, x(row.tight) - f.x0), height: thickness,
        rx: 3, fill: ink, stroke: '#FFFFFF', 'stroke-width': 1
      }));
      group.appendChild(el('text', {
        x: Math.max(f.x0 + 26, x(row.tight) - 8), y: cy + 3.5,
        'text-anchor': 'end', class: 'bar-value'
      }, Math.round(row.tight * 100) + '%'));

      if (tip) {
        group.addEventListener('mouseenter', function (event) {
          tip.show(event, row.name + ' - ' + Math.round(row.tight * 100) +
            '% within 2-fold', row.note);
        });
        group.addEventListener('mouseleave', function () { tip.hide(); });
      }
      svg.appendChild(group);
    });
  }


  global.Charts = {
    tooltip: tooltip,
    curvePlot: curvePlot,
    measuredCurve: measuredCurve,
    exposureColumn: exposureColumn,
    scatter: scatter,
    calibration: calibration,
    comparison: comparison,
    INK: INK
  };
})(window);

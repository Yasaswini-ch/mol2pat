/* The case study. Every figure in the copy is computed from the same bundle
 * the main page reads, ../data/bundle.js; none is typed here.
 * The ranges are on total exposure (AUC) only. No band is drawn on C(t). */
(function () {
  'use strict';
  var B = window.MTP_BUNDLE, NS = 'http://www.w3.org/2000/svg';
  if (!B) {
    document.querySelector('main').innerHTML = '<p class="top">The data bundle did not load. Run make frontend to generate frontend/data/bundle.js.</p>';
    return;
  }
  var D = {
    commit: B.provenance.commit, dose: B.provenance.dose_mg_per_kg, q: B.quantiles_90.cl,
    coverage: B.coverage.cl.filter(function (r) { return Math.abs(r.nominal - (1 - B.provenance.headline_alpha)) < 1e-9; })[0]
  };
  var $ = function (id) { return document.getElementById(id); };
  var FOLD = Math.pow(10, D.q);
  var EXAMPLE = 'Carvedilol';
  var EL = { C: '#4A5A6A', N: '#3B7DD8', O: '#B4594A', S: '#C98A2E', P: '#8A6BBF', F: '#5FA88A', Cl: '#5FA88A', Br: '#9A6B4A', I: '#8A6BBF' };

  /* Lay a stored 3D shape flat on its two widest axes, found by power
   * iteration on the coordinate covariance. */
  function flat(c) {
    if (!c) return null;
    var p = c.atoms.map(function (a) { return [a.x, a.y, a.z]; }), n = p.length;
    var mean = [0, 1, 2].map(function (k) { return p.reduce(function (s, v) { return s + v[k]; }, 0) / n; });
    p = p.map(function (v) { return v.map(function (q, k) { return q - mean[k]; }); });
    var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
    var cov = [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return p.reduce(function (s, v) { return s + v[i] * v[j]; }, 0); }); });
    function axis(not) {
      var v = [.61, .53, .59];
      for (var i = 0; i < 200; i++) {
        v = cov.map(function (row) { return dot(row, v); });
        if (not) { var d = dot(v, not); v = v.map(function (q, k) { return q - d * not[k]; }); }
        var len = Math.sqrt(dot(v, v)) || 1;
        v = v.map(function (q) { return q / len; });
      }
      return v;
    }
    var u = axis(), w = axis(u);
    return { a: c.atoms.map(function (a, i) { return [a.el, dot(p[i], u), dot(p[i], w)]; }), b: c.bonds.map(function (b) { return Array.isArray(b) ? b : [b.a, b.b]; }) };
  }

  var cases = B.compounds.map(function (c) {
    return { name: c.name, pred: c.auc_pred, obs: c.auc_obs, inside: c.covered_auc, shape: B.conformers[c.inchikey] };
  }).sort(function (a, b) { return a.pred - b.pred; });
  cases.forEach(function (c, i) {
    c.i = i; c.lo = c.pred / FOLD; c.hi = c.pred * FOLD;
    c.off = Math.max(c.obs / c.pred, c.pred / c.obs);
    c.label = c.name || 'Unnamed compound';
  });
  var out = cases.filter(function (c) { return !c.inside; }).sort(function (a, b) { return b.off - a.off; });
  var named = cases.filter(function (c) { return c.name; });
  var namedOut = out.filter(function (c) { return c.name; });
  var one = named.filter(function (c) { return c.name === EXAMPLE; })[0];
  var worst = namedOut[0];

  function num(v) { return Number(v.toPrecision(3)).toLocaleString('en-US'); }
  function times(v) { return v < 10 ? v.toFixed(1) : String(Math.round(v)); }
  function pct(v) { return (v * 100).toFixed(1) + '%'; }
  function el(name, attrs, parent, text) {
    var n = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text !== undefined) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---- words ---- */
  $('n-all').textContent = cases.length;
  $('n-in').textContent = cases.length - out.length;
  $('n-out').textContent = out.length;
  $('one-name').textContent = 'Take ' + one.name.toLowerCase();
  $('one-text').innerHTML = 'From this structure the model predicted an exposure of <b>' + num(one.pred) + '</b>. The measured value is <b>' + num(one.obs) +
    '</b>. Close, but one good guess proves little, so we also gave a range: <b>' + num(one.lo) + ' to ' + num(one.hi) + '</b>.';
  $('band-text').innerHTML = 'Each range runs <b>' + FOLD.toFixed(1) + ' times</b> either side of the prediction. That is wide, and it is the width it takes to aim for 90% of compounds. We set it before looking at these measurements.';
  $('score-text').innerHTML = 'That is <b>' + pct(D.coverage.empirical) + '</b> inside, against a target of 90%. With this many compounds the true rate is plausibly anywhere from <b>' +
    pct(D.coverage.ci_lo) + '</b> to <b>' + pct(D.coverage.ci_hi) + '</b>. It describes the whole set, not any single compound.';
  $('worst-name').textContent = worst.name + ' was our worst named miss';
  $('worst-text').innerHTML = 'We predicted <b>' + num(worst.pred) + '</b>. The measured value is <b>' + num(worst.obs) + '</b>, which is <b>' + times(worst.off) + ' times</b> ' + (worst.obs > worst.pred ? 'higher' : 'lower') + '.';
  var above = out.filter(function (c) { return c.obs > c.hi; }).length;
  /* The list below this holds only the misses we have names for, which is
   * fewer than out.length. Saying so here stops a reader counting the
   * buttons, getting a smaller number than the sentence above promised,
   * and having nowhere to resolve it. */
  $('lean-text').innerHTML = 'Of the ' + out.length + ' misses, <b>' + above + '</b> were cleared more slowly than our range allowed and <b>' + (out.length - above) + '</b> faster. ' +
    namedOut.length + ' of them are named in our data and appear below; the other ' + (out.length - namedOut.length) + ' are unnamed.';
  $('source').textContent = 'Exposure is AUC for a ' + D.dose + ' mg/kg intravenous dose. Measured values are worked out from clearance measured in people (Lombardo 2018), not read from individual blood curves. All ' +
    cases.length + ' compounds were held out of training. ' + (cases.length - named.length) + ' have no name in our data. Built from bundle ' + D.commit + '.';

  function drawMol(svg, c) {
    svg.textContent = '';
    if (c.mol === undefined) c.mol = flat(c.shape);
    svg.style.display = c.mol ? '' : 'none';
    if (!c.mol) return;
    var xs = c.mol.a.map(function (a) { return a[1]; }), ys = c.mol.a.map(function (a) { return a[2]; });
    var x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys), w = Math.max.apply(0, xs) - x0, h = Math.max.apply(0, ys) - y0;
    svg.setAttribute('viewBox', [x0 - .6, y0 - .6, w + 1.2, h + 1.2].join(' '));
    svg.setAttribute('preserveAspectRatio', 'xMinYMid meet');
    c.mol.b.forEach(function (b) {
      var p = c.mol.a[b[0]], q = c.mol.a[b[1]];
      el('line', { x1: p[1], y1: p[2], x2: q[1], y2: q[2], 'stroke-width': .16 }, svg);
    });
    c.mol.a.forEach(function (a) { el('circle', { cx: a[1], cy: a[2], r: a[0] === 'C' ? .24 : .38, fill: EL[a[0]] || '#8A9BAD' }, svg); });
  }
  drawMol($('one-mol'), one);
  drawMol($('worst-mol'), worst);

  /* ---- chart ---- */
  var chart = $('chart'), stage = $('stage'), tip = $('tip');
  var step = 0, chosen = worst, W, H, x, y, pick;
  var M = { t: 14, r: 10, b: 30, l: 42 };
  var LO = 60, HI = 3e6;

  function draw() {
    W = chart.clientWidth; H = chart.clientHeight;
    if (!W || !H) return;
    chart.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    chart.textContent = '';
    var pitch = (W - M.l - M.r) / cases.length, r = Math.max(2.4, Math.min(4.5, pitch * .72));
    x = function (i) { return M.l + pitch * (i + .5); };
    y = function (v) { return M.t + (H - M.t - M.b) * (1 - Math.log(v / LO) / Math.log(HI / LO)); };
    [[100, '100'], [1e3, '1k'], [1e4, '10k'], [1e5, '100k'], [1e6, '1M']].forEach(function (t) {
      el('line', { x1: M.l, x2: W - M.r, y1: y(t[0]), y2: y(t[0]), 'class': 'grid' }, chart);
      el('text', { x: M.l - 8, y: y(t[0]) + 4, 'text-anchor': 'end', 'class': 'tick' }, chart, t[1]);
    });
    el('text', { x: M.l, y: H - 8, 'class': 'tick' }, chart, 'Lowest predicted');
    el('text', { x: W - M.r, y: H - 8, 'text-anchor': 'end', 'class': 'tick' }, chart, 'Highest predicted');
    cases.forEach(function (c) {
      var n = el('line', { x1: x(c.i), x2: x(c.i), y1: y(c.hi), y2: y(c.lo), 'class': 'range', 'stroke-width': Math.max(1, pitch * .55) }, chart);
      n.style.transitionDelay = c.i * 3 + 'ms';
    });
    cases.forEach(function (c) { el('circle', { cx: x(c.i), cy: y(c.obs), r: r, 'class': 'dot' + (c.inside ? '' : ' is-out') }, chart); });
    namedOut.slice(0, 4).forEach(function (c) {
      var left = x(c.i) > W * .6;
      el('text', { x: x(c.i) + (left ? -10 : 10), y: y(c.obs) + 4, 'text-anchor': left ? 'end' : 'start', 'class': 'name' }, chart, c.name);
    });
    pick = el('g', { 'class': 'pick' }, chart);
    showPick();
  }

  function showPick(hover) {
    if (!pick) return;
    var c = hover || (step === 1 ? one : step === 5 ? chosen : null);
    pick.textContent = '';
    pick.setAttribute('class', 'pick' + (c ? ' is-on' : '') + (c && !c.inside ? ' is-out' : ''));
    if (!c) return;
    el('line', { x1: x(c.i), x2: x(c.i), y1: y(c.hi), y2: y(c.lo) }, pick);
    el('line', { x1: x(c.i) - 14, x2: x(c.i) + 14, y1: y(c.pred), y2: y(c.pred), 'class': 'guess' }, pick);
    el('circle', { cx: x(c.i), cy: y(c.obs), r: 7 }, pick);
  }

  function showTip(c) {
    showPick(c);
    tip.hidden = !c;
    if (!c) return;
    tip.textContent = '';
    var b = document.createElement('b'); b.textContent = c.label; tip.appendChild(b);
    tip.appendChild(document.createTextNode('Measured ' + num(c.obs) + ', predicted ' + num(c.pred) + '. ' + (c.inside ? 'Inside its range.' : 'Outside its range.')));
    var left = chart.offsetLeft + x(c.i), top = chart.offsetTop + y(c.obs);
    left = left > stage.clientWidth / 2 ? left - tip.offsetWidth - 16 : left + 16;
    tip.style.left = Math.max(4, left) + 'px';
    tip.style.top = Math.max(4, Math.min(stage.clientHeight - tip.offsetHeight - 4, top - tip.offsetHeight / 2)) + 'px';
  }

  chart.addEventListener('pointermove', function (e) {
    var box = chart.getBoundingClientRect(), px = e.clientX - box.left, py = e.clientY - box.top, best = null, d = 32 * 32;
    cases.forEach(function (c) {
      var dx = x(c.i) - px, dy = y(c.obs) - py, q = dx * dx + dy * dy;
      if (q < d) { d = q; best = c; }
    });
    chart._near = best;
    showTip(best);
  });
  chart.addEventListener('pointerleave', function () { showTip(null); });
  chart.addEventListener('click', function () { if (chart._near && step === 5) choose(chart._near); });
  var at = null;
  chart.addEventListener('keydown', function (e) {
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    at = at === null ? (d > 0 ? 0 : cases.length - 1) : Math.max(0, Math.min(cases.length - 1, at + d));
    showTip(cases[at]);
  });
  chart.addEventListener('blur', function () { at = null; showTip(null); });

  /* ---- look one up ---- */
  named.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (c) {
    var o = document.createElement('option'); o.value = c.name; $('names').appendChild(o);
  });
  namedOut.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = c.name;
    b.onclick = function () { choose(c); };
    c.button = b; $('misses').appendChild(b);
  });
  function choose(c) {
    chosen = c;
    namedOut.forEach(function (m) { m.button.setAttribute('aria-pressed', String(m === c)); });
    var box = $('case');
    box.innerHTML = '<svg class="mol" aria-hidden="true"></svg><p><b></b> <span></span></p>';
    drawMol(box.querySelector('svg'), c);
    box.querySelector('b').textContent = c.label + (c.inside ? ' landed inside.' : ' landed outside.');
    box.querySelector('span').textContent = 'Predicted ' + num(c.pred) + ', with a range of ' + num(c.lo) + ' to ' + num(c.hi) + '. Measured ' + num(c.obs) + ', ' + times(c.off) + ' times ' + (c.obs > c.pred ? 'higher.' : 'lower.');
    showPick();
  }
  $('find').addEventListener('input', function () {
    var v = this.value.trim().toLowerCase();
    var hit = named.filter(function (c) { return c.name.toLowerCase() === v; })[0];
    if (hit) choose(hit);
  });
  choose(worst);

  /* scope="col" so a screen reader reading a cell announces which column it
   * is in. A 183-row six-column table is unusable without it. */
  $('table').innerHTML = '<thead><tr><th scope="col">Compound</th><th scope="col">Predicted</th><th scope="col">Range from</th><th scope="col">Range to</th><th scope="col">Measured</th><th scope="col">Result</th></tr></thead>';
  var body = $('table').createTBody();
  cases.forEach(function (c) {
    var row = body.insertRow();
    [c.label, num(c.pred), num(c.lo), num(c.hi), num(c.obs), c.inside ? 'Inside' : 'Outside'].forEach(function (v) { row.insertCell().textContent = v; });
  });

  /* ---- scroll: the step crossing the reading line sets the chart ---- */
  var steps = [].slice.call(document.querySelectorAll('.step'));
  function onScroll() {
    var line = innerHeight * (innerWidth <= 820 ? .8 : .55), now = 0;
    steps.forEach(function (s, i) { if (s.getBoundingClientRect().top < line) now = i; });
    if (now === step && stage.dataset.step) return;
    step = now; stage.dataset.step = now; showPick();
  }
  addEventListener('scroll', onScroll, { passive: true });
  new ResizeObserver(function () { draw(); onScroll(); }).observe(chart);
  draw(); onScroll();
})();

/* A very small 3D renderer: rotate, project, depth-sort, draw into SVG.
 *
 * WHY NOT THREE.JS. The page has to open by double-clicking `index.html`,
 * with no build step, no package manager and no network - the repository has
 * no JavaScript toolchain and should not grow one for a results page. What is
 * actually needed here is perspective projection and a painter's-algorithm
 * sort over at most a couple of hundred primitives, which is this file. A
 * WebGL dependency would be the larger thing to maintain, not the smaller.
 *
 * Two views, both drawing real numbers from the bundle:
 *   molecule() - ETKDG/MMFF conformer coordinates from RDKit
 *   cloud()    - the first three principal components of the Morgan
 *                fingerprints, which is the feature space the model sees
 */
(function (global) {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  /* Tuned CPK. Element identity is categorical, so every heteroatom also
   * gets a visible letter - the colour is a reinforcement, never the only
   * cue. Carbon stays unlabelled, as a chemist would draw it. */
  var ELEMENT = {
    C:  { fill: '#4A5A6A', r: 0.70, label: false },
    N:  { fill: '#3B7DD8', r: 0.66, label: true },
    O:  { fill: '#B4594A', r: 0.64, label: true },
    S:  { fill: '#C98A2E', r: 0.86, label: true },
    P:  { fill: '#8A6BBF', r: 0.84, label: true },
    F:  { fill: '#5FA88A', r: 0.58, label: true },
    Cl: { fill: '#5FA88A', r: 0.80, label: true },
    Br: { fill: '#9A6B4A', r: 0.86, label: true },
    I:  { fill: '#8A6BBF', r: 0.94, label: true }
  };
  var UNKNOWN = { fill: '#8A9BAD', r: 0.74, label: true };

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) {
        node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }

  function clear(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function reducedMotion() {
    return global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* Yaw about the vertical axis, then pitch about the horizontal one. */
  function rotate(p, yaw, pitch) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var x = p[0] * cy + p[2] * sy;
    var z = -p[0] * sy + p[2] * cy;
    var cx = Math.cos(pitch), sx = Math.sin(pitch);
    return [x, p[1] * cx - z * sx, p[1] * sx + z * cx];
  }

  /* Attach drag-to-rotate plus an idle spin. Returns a state object the
   * caller's draw function reads. */
  function controller(svg, draw, spin, options) {
    options = options || {};
    var state = {
      yaw: options.yaw === undefined ? 0.5 : options.yaw,
      pitch: options.pitch === undefined ? -0.25 : options.pitch,
      dragging: false,
      hover: false
    };
    var last = null;

    function point(event) {
      var touch = event.touches && event.touches[0];
      return [(touch || event).clientX, (touch || event).clientY];
    }
    function down(event) {
      state.dragging = true;
      last = point(event);
      svg.classList.add('is-dragging');
    }
    function move(event) {
      if (!state.dragging) return;
      var now = point(event);
      state.yaw += (now[0] - last[0]) * 0.011;
      /* A molecule may tumble; a standing human may not. With the pitch
       * locked the figure turns on the spot, which is the only rotation
       * that still reads as a body. */
      if (!options.lockPitch) {
        state.pitch += (now[1] - last[1]) * 0.011;
        state.pitch = Math.max(-1.35, Math.min(1.35, state.pitch));
      }
      last = now;
      if (event.cancelable) event.preventDefault();
      draw(state);
    }
    function up() {
      state.dragging = false;
      svg.classList.remove('is-dragging');
    }

    svg.addEventListener('mousedown', down);
    svg.addEventListener('touchstart', down, { passive: true });
    global.addEventListener('mousemove', move);
    global.addEventListener('touchmove', move, { passive: false });
    global.addEventListener('mouseup', up);
    global.addEventListener('touchend', up);
    svg.addEventListener('mouseenter', function () { state.hover = true; });
    svg.addEventListener('mouseleave', function () { state.hover = false; });

    draw(state);

    if (spin && !reducedMotion()) {
      var tick = function () {
        if (!state.dragging && !state.hover) {
          state.yaw += spin;
          draw(state);
        }
        global.requestAnimationFrame(tick);
      };
      global.requestAnimationFrame(tick);
    }
    return state;
  }

  /* ---- ball and stick ---------------------------------------------- */

  function molecule(svg, geometry, options) {
    if (!svg) return;
    clear(svg);
    if (!geometry || !geometry.atoms || !geometry.atoms.length) {
      svg.appendChild(el('text', {
        x: 50, y: 50, 'text-anchor': 'middle', class: 'mol-empty'
      })).textContent = 'no 3D geometry';
      return;
    }
    options = options || {};

    var box = svg.viewBox.baseVal;
    var cx = box.width / 2, cy = box.height / 2;
    var atoms = geometry.atoms;
    var bonds = geometry.bonds || [];

    /* Frame the molecule from its own extent, so a big steroid and a small
     * amine both fill the panel rather than one of them vanishing. */
    var extent = 1e-6;
    atoms.forEach(function (a) {
      extent = Math.max(extent, Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z));
    });
    var k = (Math.min(box.width, box.height) * 0.42) / extent;
    var camera = extent * 4.0;

    var bondGroup = el('g', { class: 'mol-bonds' });
    var atomGroup = el('g', { class: 'mol-atoms' });
    svg.appendChild(bondGroup);
    svg.appendChild(atomGroup);

    var bondNodes = bonds.map(function (b) {
      var order = Math.max(1, Math.min(3, b[2] || 1));
      var group = el('g', {});
      for (var i = 0; i < order; i++) group.appendChild(el('line', {}));
      bondGroup.appendChild(group);
      return { group: group, a: b[0], b: b[1], order: order };
    });

    var atomNodes = atoms.map(function (a) {
      var spec = ELEMENT[a.el] || UNKNOWN;
      var group = el('g', {});
      group.appendChild(el('circle', { fill: spec.fill, class: 'mol-atom' }));
      if (spec.label) {
        var text = el('text', { class: 'mol-label', 'text-anchor': 'middle' });
        text.textContent = a.el;
        group.appendChild(text);
      }
      atomGroup.appendChild(group);
      return { group: group, spec: spec, atom: a };
    });

    function draw(state) {
      var projected = atoms.map(function (a) {
        var r = rotate([a.x, a.y, a.z], state.yaw, state.pitch);
        var scale = camera / (camera - r[2]);
        return {
          x: cx + r[0] * k * scale,
          y: cy - r[1] * k * scale,
          z: r[2],
          scale: scale
        };
      });

      bondNodes.forEach(function (bond) {
        var p = projected[bond.a], q = projected[bond.b];
        var dx = q.x - p.x, dy = q.y - p.y;
        var length = Math.sqrt(dx * dx + dy * dy) || 1;
        /* Offset the extra lines of a double or triple bond perpendicular
         * to it, in screen space, which is where they must look parallel. */
        var nx = -dy / length, ny = dx / length;
        var gap = 2.6;
        var depth = (p.scale + q.scale) / 2;
        for (var i = 0; i < bond.order; i++) {
          var shift = (i - (bond.order - 1) / 2) * gap;
          var line = bond.group.childNodes[i];
          line.setAttribute('x1', p.x + nx * shift);
          line.setAttribute('y1', p.y + ny * shift);
          line.setAttribute('x2', q.x + nx * shift);
          line.setAttribute('y2', q.y + ny * shift);
          line.setAttribute('stroke-width', (2.6 * depth).toFixed(2));
        }
        bond.group.setAttribute('opacity', (0.30 + 0.62 * (depth - 0.6)).toFixed(3));
        bond.group.dataset.z = (projected[bond.a].z + projected[bond.b].z) / 2;
      });

      atomNodes.forEach(function (node, i) {
        var p = projected[i];
        var radius = node.spec.r * k * 0.46 * p.scale;
        var circle = node.group.childNodes[0];
        circle.setAttribute('cx', p.x);
        circle.setAttribute('cy', p.y);
        circle.setAttribute('r', radius.toFixed(2));
        if (node.group.childNodes[1]) {
          var label = node.group.childNodes[1];
          label.setAttribute('x', p.x);
          label.setAttribute('y', p.y + radius * 0.36);
          label.setAttribute('font-size', (radius * 1.05).toFixed(2));
          label.setAttribute('opacity', radius > 5 ? 1 : 0);
        }
        /* Depth cue: nearer atoms are more opaque. Perspective already
         * makes them larger. */
        node.group.setAttribute('opacity', (0.46 + 0.54 * (p.scale - 0.6)).toFixed(3));
        node.group.dataset.z = p.z;
      });

      /* Painter's algorithm. Sorting the DOM is the whole hidden-surface
       * story at this primitive count. */
      sortByDepth(bondGroup);
      sortByDepth(atomGroup);
    }

    return controller(svg, draw, options.spin === undefined ? 0.0032 : options.spin);
  }

  function sortByDepth(parent) {
    var nodes = Array.prototype.slice.call(parent.childNodes);
    nodes.sort(function (a, b) {
      return Number(a.dataset.z) - Number(b.dataset.z);
    });
    nodes.forEach(function (node) { parent.appendChild(node); });
  }

  /* ---- the chemical-space cloud ------------------------------------ */

  function cloud(svg, points, options) {
    if (!svg || !points || !points.length) return;
    clear(svg);
    options = options || {};

    var box = svg.viewBox.baseVal;
    var cx = box.width / 2, cy = box.height / 2;
    var k = Math.min(box.width, box.height) * 0.37;
    var camera = 3.4;

    var tip = options.tip;
    var group = el('g', { class: 'cloud-points' });
    svg.appendChild(group);

    var nodes = points.map(function (p) {
      /* Filled for covered, hollow ring for missed: the distinction never
       * rests on hue alone. */
      var node = el('circle', {
        class: p.covered ? 'cloud-dot is-covered' : 'cloud-dot is-missed',
        fill: p.covered ? '#3B7DD8' : 'none',
        stroke: p.covered ? 'none' : '#B4594A',
        'stroke-width': 1.6
      });
      if (tip) {
        node.addEventListener('mouseenter', function (event) {
          tip.show(event, p.label, p.detail);
        });
        node.addEventListener('mouseleave', function () { tip.hide(); });
      }
      group.appendChild(node);
      return node;
    });

    function draw(state) {
      points.forEach(function (p, i) {
        var r = rotate(p.pc, state.yaw, state.pitch);
        var scale = camera / (camera - r[2]);
        var node = nodes[i];
        node.setAttribute('cx', cx + r[0] * k * scale);
        node.setAttribute('cy', cy - r[1] * k * scale);
        node.setAttribute('r', (3.0 * scale).toFixed(2));
        node.setAttribute('opacity', (0.34 + 0.62 * (scale - 0.72)).toFixed(3));
        node.dataset.z = r[2];
      });
      sortByDepth(group);
    }

    return controller(svg, draw, options.spin === undefined ? 0.0022 : options.spin);
  }

  global.Mol3D = { molecule: molecule, cloud: cloud, ELEMENT: ELEMENT };
})(window);

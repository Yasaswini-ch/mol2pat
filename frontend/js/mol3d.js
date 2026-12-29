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


  /* Turn a molecule to face the viewer before drawing it.
   *
   * These conformers are centred on the origin but arbitrarily oriented, so
   * framing them by their 3D radius means a long flat molecule pointing
   * away from the camera is drawn at a fifth of its panel - measured at 20%
   * of the width for Carvedilol - while a compact one fills it. The scale
   * was honest and the result was unreadable.
   *
   * So: longest atom-to-atom axis across the screen, the widest direction
   * perpendicular to it up the screen, and the thinnest left pointing at
   * the viewer. Spin is about the vertical axis, which can only swap the
   * horizontal axis with the thinnest one, so the drawing never grows out
   * of its box. No eigensolver: with at most fifty atoms the furthest pair
   * is quicker to find directly, and it is the axis a chemist would pick.
   */
  function orient(atoms) {
    var n = atoms.length;
    if (n < 3) return atoms.map(function (a) { return { el: a.el, x: a.x, y: a.y, z: a.z }; });

    var i, j, best = -1, pi = 0, pj = 0, d;
    for (i = 0; i < n; i++) {
      for (j = i + 1; j < n; j++) {
        d = (atoms[i].x - atoms[j].x) * (atoms[i].x - atoms[j].x) +
            (atoms[i].y - atoms[j].y) * (atoms[i].y - atoms[j].y) +
            (atoms[i].z - atoms[j].z) * (atoms[i].z - atoms[j].z);
        if (d > best) { best = d; pi = i; pj = j; }
      }
    }
    var u = norm([atoms[pj].x - atoms[pi].x,
                  atoms[pj].y - atoms[pi].y,
                  atoms[pj].z - atoms[pi].z]);
    if (!u) return atoms.map(function (a) { return { el: a.el, x: a.x, y: a.y, z: a.z }; });

    /* The atom furthest off that axis fixes the second direction. */
    var far = -1, v = null;
    atoms.forEach(function (a) {
      var p = [a.x, a.y, a.z];
      var along = p[0] * u[0] + p[1] * u[1] + p[2] * u[2];
      var perp = [p[0] - along * u[0], p[1] - along * u[1], p[2] - along * u[2]];
      var len = perp[0] * perp[0] + perp[1] * perp[1] + perp[2] * perp[2];
      if (len > far) { far = len; v = perp; }
    });
    v = norm(v);
    if (!v) return atoms.map(function (a) { return { el: a.el, x: a.x, y: a.y, z: a.z }; });
    var w = [u[1] * v[2] - u[2] * v[1],
             u[2] * v[0] - u[0] * v[2],
             u[0] * v[1] - u[1] * v[0]];

    return atoms.map(function (a) {
      return {
        el: a.el,
        x: a.x * u[0] + a.y * u[1] + a.z * u[2],
        y: a.x * v[0] + a.y * v[1] + a.z * v[2],
        z: a.x * w[0] + a.y * w[1] + a.z * w[2]
      };
    });
  }

  function norm(v) {
    var m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    if (!(m > 1e-9)) return null;
    return [v[0] / m, v[1] / m, v[2] / m];
  }

  /* Half-extents along each screen axis, for framing. */
  function halfExtents(atoms) {
    var ax = 1e-6, ay = 1e-6;
    atoms.forEach(function (a) {
      ax = Math.max(ax, Math.abs(a.x));
      ay = Math.max(ay, Math.abs(a.y));
    });
    return [ax, ay];
  }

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
    var atoms = orient(geometry.atoms);
    var bonds = geometry.bonds || [];

    /* Frame against both screen axes, so a long molecule and a squat one
     * each fill their panel. The margin leaves room for the atom radii,
     * which are drawn outside this extent. */
    var half = halfExtents(atoms);
    var k = Math.min(box.width / (2 * half[0]), box.height / (2 * half[1])) * 0.80;
    var extent = 1e-6;
    atoms.forEach(function (a) {
      extent = Math.max(extent, Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z));
    });
    var camera = extent * 4.0;

    /* The bonds need a stroke COLOUR here, not only a width: SVG defaults
     * stroke to none, and nothing in the stylesheet supplied one, so every
     * bond in this viewer was drawn invisibly and the molecule read as a
     * loose cloud of dots. */
    var bondGroup = el('g', {
      class: 'mol-bonds',
      stroke: '#6C7F92',
      'stroke-linecap': 'round',
      fill: 'none'
    });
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

    /* Still by default, and draggable.
     *
     * An idle yaw spin turns the long axis away from the camera, so a flat
     * elongated molecule - which most drugs are - collapses to a cluster of
     * dots for half of every revolution, however well it was framed to
     * begin with. orient() picks the one view that shows the molecule
     * broadside; spinning throws that away. Drag still reaches every angle,
     * and the card says so. */
    return controller(svg, draw, options.spin === undefined ? 0 : options.spin);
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


  /* A still, thumbnail-sized skeleton: bonds as hairlines, heteroatoms as
   * small coloured dots, carbon left bare as a chemist draws it. No letters
   * - at this size they would be illegible noise - and no animation, so a
   * rack of fourteen costs fourteen draws and not fourteen rAF loops.
   *
   * This exists so a compound card carries the compound. A name alone makes
   * every card look like every other card, and the structure is the one
   * thing on the page a chemist can check at a glance.
   */
  function sketch(svg, geometry, options) {
    if (!svg) return;
    clear(svg);
    if (!geometry || !geometry.atoms || !geometry.atoms.length) return;
    options = options || {};

    var box = svg.viewBox.baseVal;
    var cx = box.width / 2, cy = box.height / 2;
    var atoms = orient(geometry.atoms);
    var bonds = geometry.bonds || [];
    var yaw = options.yaw === undefined ? 0.5 : options.yaw;
    var pitch = options.pitch === undefined ? -0.25 : options.pitch;
    var cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    var cosP = Math.cos(pitch), sinP = Math.sin(pitch);

    var points = atoms.map(function (a) {
      var x = a.x * cosY - a.z * sinY;
      var z = a.x * sinY + a.z * cosY;
      var y = a.y * cosP - z * sinP;
      return { x: x, y: y, el: a.el };
    });

    /* Frame from the projected extent on each axis, so a long molecule and
     * a compact one both fill the thumbnail. */
    var sx = 1e-6, sy = 1e-6;
    points.forEach(function (p) {
      sx = Math.max(sx, Math.abs(p.x));
      sy = Math.max(sy, Math.abs(p.y));
    });
    var k = Math.min(box.width / (2 * sx), box.height / (2 * sy)) * 0.88;
    var at = function (p) { return [cx + p.x * k, cy - p.y * k]; };

    var bondGroup = el('g', {
      stroke: options.ink || '#8CA3B8',
      'stroke-width': options.weight || 1.1,
      'stroke-linecap': 'round',
      fill: 'none'
    });
    bonds.forEach(function (b) {
      var p = at(points[b[0]]), q = at(points[b[1]]);
      bondGroup.appendChild(el('line', {
        x1: p[0].toFixed(2), y1: p[1].toFixed(2),
        x2: q[0].toFixed(2), y2: q[1].toFixed(2)
      }));
    });
    svg.appendChild(bondGroup);

    var dots = el('g', {});
    points.forEach(function (p) {
      if (p.el === 'C') return;
      var spec = ELEMENT[p.el] || UNKNOWN;
      var xy = at(p);
      dots.appendChild(el('circle', {
        cx: xy[0].toFixed(2), cy: xy[1].toFixed(2),
        r: options.dot || 2.1,
        fill: spec.fill
      }));
    });
    svg.appendChild(dots);
  }

  global.Mol3D = { molecule: molecule, cloud: cloud, sketch: sketch, ELEMENT: ELEMENT };
})(window);

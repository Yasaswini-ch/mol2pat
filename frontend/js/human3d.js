/* A rotating anatomical figure, generated rather than drawn.
 *
 * WHY THIS IS CODE AND NOT AN IMAGE. The reference for this section is a
 * licensed illustration from a biotech studio's site. Copying it is not
 * ours to do, and tracing it would be the same thing more slowly. So the
 * figure here is built: a standing body lofted from elliptical
 * cross-sections, organs as stacked slices inside it, turning on the spot.
 *
 * HOW IT IS PROPORTIONED. Heights run -1 at the soles to +1 at the crown,
 * and the landmarks sit where a canonical figure puts them: chin at 0.73,
 * shoulders 0.66, waist 0.34, hip 0.10, knee -0.36, ankle -0.88. Widths
 * are the usual fractions of stature - shoulder breadth about a quarter of
 * it, waist a little over a seventh. Getting these wrong is what makes a
 * generated body read as a mannequin, so they are written out level by
 * level rather than interpolated from a few control points.
 *
 * It is ANATOMY AS A DIAGRAM, and the page should not pretend otherwise.
 * The organ positions are roughly where those organs sit and are not a
 * segmentation of anybody. Nothing in the model depends on this drawing -
 * the figure marks where the four scales meet, and that is all it claims.
 * The numbers live in the medallions around it.
 *
 * Drawn with the same projection as mol3d.js: rotate, project, outline,
 * paint. The pitch is fixed, because a standing body that tumbles stops
 * reading as a body.
 */
(function (global) {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  /* [height, half-width, half-depth]. Head through pelvis. */
  var TORSO = [
    [1.000, 0.030, 0.034],
    [0.975, 0.056, 0.064],
    [0.945, 0.067, 0.080],
    [0.905, 0.069, 0.086],
    [0.862, 0.062, 0.080],
    [0.822, 0.050, 0.066],
    [0.792, 0.041, 0.049],
    [0.762, 0.043, 0.051],
    [0.732, 0.072, 0.062],
    [0.700, 0.128, 0.078],
    [0.668, 0.166, 0.088],
    [0.630, 0.176, 0.098],
    [0.580, 0.172, 0.104],
    [0.520, 0.166, 0.108],
    [0.460, 0.156, 0.106],
    [0.400, 0.144, 0.100],
    [0.340, 0.134, 0.093],
    [0.280, 0.136, 0.091],
    [0.220, 0.150, 0.095],
    [0.160, 0.168, 0.100],
    [0.105, 0.176, 0.103],
    [0.055, 0.174, 0.101],
    [0.015, 0.166, 0.098]
  ];

  /* [height, half-width, half-depth, distance from the midline]. */
  var ARM = [
    [0.655, 0.058, 0.058, 0.176],
    [0.600, 0.056, 0.056, 0.196],
    [0.520, 0.050, 0.050, 0.208],
    [0.430, 0.045, 0.045, 0.216],
    [0.350, 0.041, 0.041, 0.222],
    [0.260, 0.038, 0.038, 0.228],
    [0.170, 0.035, 0.035, 0.232],
    [0.080, 0.031, 0.031, 0.234],
    [0.010, 0.029, 0.029, 0.234],
    [-0.040, 0.034, 0.030, 0.232],
    [-0.095, 0.029, 0.025, 0.230]
  ];

  var LEG = [
    [0.030, 0.082, 0.090, 0.092],
    [-0.050, 0.078, 0.086, 0.092],
    [-0.150, 0.070, 0.078, 0.091],
    [-0.250, 0.062, 0.070, 0.089],
    [-0.360, 0.053, 0.060, 0.086],
    [-0.450, 0.049, 0.058, 0.084],
    [-0.560, 0.045, 0.055, 0.081],
    [-0.680, 0.039, 0.048, 0.078],
    [-0.800, 0.032, 0.040, 0.075],
    [-0.880, 0.027, 0.034, 0.073],
    [-0.935, 0.026, 0.052, 0.072],
    [-0.978, 0.025, 0.074, 0.072]
  ];

  /* Indicative positions, not a segmentation. Ordered back to front so the
   * painter's pass puts the heart in front of the lungs. */
  var ORGANS = [
    { name: 'left lung',  c: [-0.068, 0.515, -0.012], r: [0.052, 0.090, 0.055], fill: '#CE9086', slices: 9 },
    { name: 'right lung', c: [0.068, 0.515, -0.012], r: [0.052, 0.090, 0.055], fill: '#CE9086', slices: 9 },
    { name: 'kidneys-l',  c: [-0.080, 0.310, -0.040], r: [0.025, 0.034, 0.028], fill: '#8E5A4E', slices: 5 },
    { name: 'kidneys-r',  c: [0.080, 0.310, -0.040], r: [0.025, 0.034, 0.028], fill: '#8E5A4E', slices: 5 },
    { name: 'stomach',    c: [-0.066, 0.352, 0.022], r: [0.045, 0.040, 0.040], fill: '#B4594A', slices: 6 },
    { name: 'liver',      c: [0.055, 0.358, 0.018], r: [0.080, 0.045, 0.060], fill: '#A24C3C', slices: 7 },
    { name: 'intestines', c: [0.000, 0.215, 0.024], r: [0.100, 0.072, 0.068], fill: '#BE6E5C', slices: 9 },
    { name: 'heart',      c: [-0.022, 0.470, 0.046], r: [0.044, 0.048, 0.040], fill: '#9E3F35', slices: 7 }
  ];

  var SHELL = '#8FB0CA';
  var SKIN = '#C3D9E9';
  var EDGE = '#9BBAD2';
  var SEGMENTS = 24;

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) {
        node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }

  function ring(halfWidth, halfDepth, y, offsetX) {
    var points = [];
    for (var s = 0; s < SEGMENTS; s++) {
      var a = (s / SEGMENTS) * Math.PI * 2;
      points.push([offsetX + Math.cos(a) * halfWidth, y, Math.sin(a) * halfDepth]);
    }
    return points;
  }

  /* One limb or trunk: a run of rings the outline walks down and back up. */
  function loft(rows, mirror) {
    return rows.map(function (row) {
      var offset = (row.length > 3 ? row[3] : 0) * (mirror === undefined ? 1 : mirror);
      return { y: row[0], points: ring(row[1], row[2], row[0], offset) };
    });
  }

  function buildOrgans() {
    return ORGANS.map(function (organ) {
      var slices = [];
      for (var i = 0; i < organ.slices; i++) {
        /* Slice an ellipsoid at evenly spaced heights; each slice's radius
         * follows from the ellipsoid, so the stack reads as a rounded
         * volume rather than a cylinder. */
        var u = -1 + (2 * (i + 0.5)) / organ.slices;
        var shrink = Math.sqrt(Math.max(0, 1 - u * u));
        var y = organ.c[1] + u * organ.r[1];
        slices.push({
          y: y,
          points: ring(organ.r[0] * shrink, organ.r[2] * shrink, y, organ.c[0])
            .map(function (p) { return [p[0], p[1], p[2] + organ.c[2]]; })
        });
      }
      return { name: organ.name, fill: organ.fill, slices: slices };
    });
  }

  function rotateY(p, yaw) {
    var c = Math.cos(yaw), s = Math.sin(yaw);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  }

  function figure(svg, options) {
    if (!svg) return null;
    options = options || {};
    var cx = options.cx, cy = options.cy, scale = options.scale || 150;
    var camera = 6.0;
    /* A slight downward tilt, fixed: enough to see the tops of the
     * cross-sections, not enough to look like a bird's eye view. */
    var pitch = -0.13;

    var group = el('g', { class: 'human' });
    svg.appendChild(group);

    group.appendChild(el('ellipse', {
      cx: cx, cy: cy, rx: scale * 0.46, ry: scale * 1.06,
      fill: '#E7F0F6', opacity: 0.7
    }));

    /* Trunk and limbs are separate lofts, so each gets its own outline and
     * the arms read as arms instead of bulges on the torso. */
    var parts = [
      { rings: loft(ARM, -1), behind: true },
      { rings: loft(LEG, -1), behind: true },
      { rings: loft(LEG, 1), behind: true },
      { rings: loft(ARM, 1), behind: true },
      { rings: loft(TORSO), trunk: true }
    ];

    var skins = parts.map(function () {
      var node = el('path', {
        class: 'human-skin',
        fill: SKIN, stroke: EDGE, 'stroke-width': 1.1,
        'stroke-linejoin': 'round', opacity: 0.85
      });
      group.appendChild(node);
      return node;
    });

    /* The simulation shades the whole shell one colour, because that is
     * exactly what one compartment means: the drug is assumed to mix
     * instantly and evenly, so there is no "more here than there" to draw.
     * The organs keep their own colour - they are landmarks, not a claim
     * about where the drug went. */
    function tint(fill, edge) {
      skins.forEach(function (node) {
        node.setAttribute('fill', fill || SKIN);
        node.setAttribute('stroke', edge || EDGE);
      });
    }

    var organGroup = el('g', { class: 'human-organs' });
    group.appendChild(organGroup);
    var organs = buildOrgans();
    var organNodes = organs.map(function (organ) {
      var organEl = el('g', {});
      organ.slices.forEach(function () {
        organEl.appendChild(el('path', {
          fill: organ.fill, stroke: 'none', opacity: 0.46
        }));
      });
      organGroup.appendChild(organEl);
      return organEl;
    });

    /* Only every other trunk section is drawn, and faintly. Enough to say
     * "this is a volume described by cross-sections"; any more and the
     * figure turns into a stack of plates. */
    var trunk = parts[parts.length - 1].rings;
    var scan = trunk.filter(function (r, i) { return i > 7 && i % 2 === 0; });
    var scanNodes = scan.map(function () {
      var node = el('path', {
        fill: 'none', stroke: SHELL, 'stroke-width': 0.8, opacity: 0.26
      });
      group.appendChild(node);
      return node;
    });

    function project(p, yaw) {
      var r = rotateY(p, yaw);
      var y = r[1] * Math.cos(pitch) - r[2] * Math.sin(pitch);
      var z = r[1] * Math.sin(pitch) + r[2] * Math.cos(pitch);
      var k = camera / (camera - z);
      return [cx + r[0] * scale * k, cy - y * scale * k, z];
    }

    function pathOf(points, yaw) {
      var d = '';
      for (var i = 0; i < points.length; i++) {
        var p = project(points[i], yaw);
        d += (i ? 'L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2);
      }
      return d + 'Z';
    }

    /* Walk down the right edge of a run of rings, then back up the left.
     * Convex cross-sections make this the true silhouette, and rebuilding
     * it each frame is what keeps the body solid as it turns. */
    function outline(rings, yaw) {
      var right = [], left = [];
      rings.forEach(function (r) {
        var lo = null, hi = null;
        r.points.forEach(function (p) {
          var q = project(p, yaw);
          if (!lo || q[0] < lo[0]) lo = q;
          if (!hi || q[0] > hi[0]) hi = q;
        });
        right.push(hi);
        left.push(lo);
      });
      var d = 'M' + right[0][0].toFixed(2) + ' ' + right[0][1].toFixed(2);
      var i;
      for (i = 1; i < right.length; i++) {
        d += 'L' + right[i][0].toFixed(2) + ' ' + right[i][1].toFixed(2);
      }
      for (i = left.length - 1; i >= 0; i--) {
        d += 'L' + left[i][0].toFixed(2) + ' ' + left[i][1].toFixed(2);
      }
      return d + 'Z';
    }

    function draw(state) {
      parts.forEach(function (part, i) {
        skins[i].setAttribute('d', outline(part.rings, state.yaw));
      });
      organs.forEach(function (organ, i) {
        var node = organNodes[i];
        organ.slices.forEach(function (slice, j) {
          node.childNodes[j].setAttribute('d', pathOf(slice.points, state.yaw));
        });
      });
      scan.forEach(function (r, i) {
        scanNodes[i].setAttribute('d', pathOf(r.points, state.yaw));
      });
    }

    var state = {
      yaw: options.yaw === undefined ? -0.30 : options.yaw,
      dragging: false, hover: false
    };
    var last = null;

    function point(event) {
      var touch = event.touches && event.touches[0];
      return [(touch || event).clientX, (touch || event).clientY];
    }
    function down(event) { state.dragging = true; last = point(event); }
    function move(event) {
      if (!state.dragging) return;
      var now = point(event);
      state.yaw += (now[0] - last[0]) * 0.010;
      last = now;
      if (event.cancelable) event.preventDefault();
      draw(state);
    }
    function up() { state.dragging = false; }

    group.addEventListener('mousedown', down);
    group.addEventListener('touchstart', down, { passive: true });
    global.addEventListener('mousemove', move);
    global.addEventListener('touchmove', move, { passive: false });
    global.addEventListener('mouseup', up);
    global.addEventListener('touchend', up);
    group.addEventListener('mouseenter', function () { state.hover = true; });
    group.addEventListener('mouseleave', function () { state.hover = false; });

    draw(state);

    var still = global.matchMedia &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) {
      /* Turn slowly and reverse at the edges, so the figure keeps coming
       * back to the front - a rotation that returns reads as "you may turn
       * this", which is the point. */
      var direction = 1;
      var tick = function () {
        if (!state.dragging && !state.hover) {
          state.yaw += 0.0020 * direction;
          if (state.yaw > 0.48) direction = -1;
          if (state.yaw < -0.78) direction = 1;
          draw(state);
        }
        global.requestAnimationFrame(tick);
      };
      global.requestAnimationFrame(tick);
    }

    return { state: state, draw: draw, group: group, tint: tint };
  }

  /* The landmark data is shared with the WebGL body in body3d.js, so the
   * two renderings cannot drift into different anatomy. */
  global.Human3D = {
    figure: figure, ORGANS: ORGANS, TORSO: TORSO, ARM: ARM, LEG: LEG
  };
})(window);

/**
 * The homepage hero animation: the design system's kit appears piece by piece,
 * lines up as a finished screen, and the screen turns into the compass rose.
 *
 * No dependencies. Every shape is an outline of the same number of points, so
 * any shape can become any other by moving its points. Colors are CSS custom
 * properties (--hc-*, set in HeroCompass.vue), so the drawing follows the theme.
 *
 *   const show = createHeroCompass(element); // builds the SVG inside element
 *   show(2.4);                               // draws the moment 2.4s in
 *   show(DURATION);                          // the finished compass
 *
 * To play it, see playHeroCompass() at the end of this file.
 */

/** Seconds from blank to the finished compass. */
export const DURATION = 7.4;

/* ---------- timing (seconds) ---------- */

const NEEDLE_WINDS = [4.7, 6.05]; // the star turns back as it forms…
const NEEDLE_FREE = 5.75; // …then is let go and swings to north
const COMPASS_SET = 6; // the dial's edge marks and shadow fade in around here
const DRIFT_SETTLES = [2.5, 3.7]; // loose pieces stop drifting
const DRIFT = 4; // how far they drift, in SVG units

/* ---------- maths ---------- */

const POINTS = 120; // per outline
const TURN = Math.PI * 2;
const QUARTER = Math.PI / 2;

const lerp = (a, b, u) => a + (b - a) * u;
const clamp = (v) => Math.min(1, Math.max(0, v));

const EASE = {
  flow: (u) => u * u * u * (u * (6 * u - 15) + 10), // starts and stops with no jolt
  rise: (u) => 1 - Math.pow(1 - u, 4),
  io: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  out: (u) => 1 - Math.pow(1 - u, 3),
};
/** How far through a..b the time t is, 0 to 1, eased. */
const span = (t, a, b, ease = 'io') => EASE[ease](clamp((t - a) / (b - a)));

/* ---------- outlines: arrays of [x, y] ---------- */

const rotate = (pts, angle) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return pts.map(([x, y]) => [x * c - y * s, x * s + y * c]);
};
const move = (pts, x, y) => pts.map(([a, b]) => [a + x, b + y]);
const middle = (pts) => [0, 1].map((d) => pts.reduce((sum, p) => sum + p[d], 0) / pts.length);
const scale = (pts, k) => {
  const [x, y] = middle(pts);
  return pts.map(([a, b]) => [x + (a - x) * k, y + (b - y) * k]);
};
const rotateAbout = (pts, angle, x, y) => move(rotate(move(pts, -x, -y), angle), x, y);
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Rounds off sharp corners very slightly, so they stay clean while a shape changes. */
function soften(points) {
  const pts = points.filter((p, i) => distance(p, points[(i + 1) % points.length]) > 0.01);
  const n = pts.length;
  return pts.flatMap((corner, i) => {
    const before = pts[(i + n - 1) % n];
    const after = pts[(i + 1) % n];
    const toBefore = distance(before, corner);
    const toAfter = distance(after, corner);
    const cos =
      ((before[0] - corner[0]) * (after[0] - corner[0]) + (before[1] - corner[1]) * (after[1] - corner[1])) /
      (toBefore * toAfter);
    if (cos < -0.88) return [corner]; // already nearly straight
    const cut = Math.min(1.6, toBefore * 0.4, toAfter * 0.4);
    const start = [0, 1].map((d) => corner[d] + ((before[d] - corner[d]) * cut) / toBefore);
    const end = [0, 1].map((d) => corner[d] + ((after[d] - corner[d]) * cut) / toAfter);
    return [0, 0.25, 0.5, 0.75, 1].map((u) =>
      [0, 1].map((d) => (1 - u) * (1 - u) * start[d] + 2 * u * (1 - u) * corner[d] + u * u * end[d]),
    );
  });
}

/** Redraws an outline with exactly POINTS points, always the same way round, with more of them at the bends. */
function resample(points) {
  let area = 0;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    area += a[0] * b[1] - b[0] * a[1];
  });
  const pts = soften(area < 0 ? [...points].reverse() : points);
  const n = pts.length;
  const next = (i) => pts[(i + 1) % n];
  const lengths = pts.map((p, i) => distance(next(i), p));
  const outline = lengths.reduce((a, b) => a + b, 0);
  const bends = pts.map((p, i) => {
    const before = pts[(i + n - 1) % n];
    const after = next(i);
    const angle = Math.atan2(after[1] - p[1], after[0] - p[0]) - Math.atan2(p[1] - before[1], p[0] - before[0]);
    return Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
  });
  const weights = lengths.map((l, i) => (l ? l + (outline * 0.5 * (bends[i] + bends[(i + 1) % n])) / 2 / TURN : 0));
  const total = weights.reduce((a, b) => a + b, 0);

  const out = [];
  let i = 0;
  let walked = 0;
  for (let k = 0; k < POINTS; k++) {
    const target = (total * k) / POINTS;
    while (i < n - 1 && walked + weights[i] < target) walked += weights[i++];
    const u = weights[i] ? (target - walked) / weights[i] : 0;
    out.push([lerp(pts[i][0], next(i)[0], u), lerp(pts[i][1], next(i)[1], u)]);
  }
  return out;
}

/** Starts `to` at the point that best matches the start of `from`, so shapes don't twist as they change. */
function align(from, to) {
  const centred = (pts) => move(pts, ...middle(pts).map((v) => -v));
  const a = centred(from);
  const b = centred(to);
  let best = Infinity;
  let offset = 0;
  for (let k = 0; k < POINTS; k++) {
    let sum = 0;
    for (let i = 0; i < POINTS; i += 3) {
      const q = b[(i + k) % POINTS];
      sum += (a[i][0] - q[0]) ** 2 + (a[i][1] - q[1]) ** 2;
    }
    if (sum < best) {
      best = sum;
      offset = k;
    }
  }
  return to.map((_, i) => to[(i + offset) % POINTS]);
}

/* ---------- shapes ---------- */

const arc = (x, y, r, from, to, steps = 14) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = lerp(from, to, i / steps);
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
const circle = (x, y, r) => resample(arc(x, y, r, 0, TURN, 96).slice(0, -1));
const box = (x, y, w, h, r) => {
  const a = w / 2 - r;
  const b = h / 2 - r;
  return resample([
    ...arc(x + a, y + b, r, 0, QUARTER),
    ...arc(x - a, y + b, r, QUARTER, 2 * QUARTER),
    ...arc(x - a, y - b, r, 2 * QUARTER, 3 * QUARTER),
    ...arc(x + a, y - b, r, 3 * QUARTER, 4 * QUARTER),
  ]);
};
/** The top or bottom half of a rounded box: each half becomes one side of a compass point. */
const halfBox = (x, y, w, h, r, top) => {
  const a = w / 2 - r;
  const b = h / 2 - r;
  const side = top ? -1 : 1;
  return resample([
    [x - w / 2, y],
    ...arc(0, 0, r, QUARTER * 2, QUARTER).map(([p, q]) => [x - a + p, y + side * (b + q)]),
    ...arc(0, 0, r, QUARTER, 0).map(([p, q]) => [x + a + p, y + side * (b + q)]),
    [x + w / 2, y],
  ]);
};
const polygon = (x, y, k, pts, flip = 1) => resample(pts.map(([a, b]) => [x + a * k * flip, y + b * k]));
/** One side of a compass point, turned to face `angle`. */
const point = (angle, side, length = 46, waist = 9.2) => {
  const edge = Array.from({ length: 15 }, (_, i) => {
    const u = i / 14;
    const v = 1 - u;
    return [
      v * v * length + 2 * v * u * length * 0.467 + u * u * waist,
      side * (2 * v * u * 4.6 + u * u * waist),
    ];
  });
  return resample(rotate([...edge, [0, 0]], angle).map(([x, y]) => [x * 2.1, y * 2.1]));
};

// The letter A is solid with two cut-outs over it, so it can change shape cleanly
const LETTER = [[0, -55], [-14, -55], [-52, 55], [0, 55]];
const LETTER_HOLE = [[0, -20], [9, 5], [-9, 5]];
const LETTER_GAP = [[-17, 29], [17, 29], [24, 56], [-24, 56]];
const PEAK_LEFT = [[-46, 34], [-14, -12], [0, 8], [0, 34]];
const PEAK_RIGHT = [[0, 34], [0, 8], [22, -26], [46, 14], [46, 34]];

/* ---------- the finished compass: part → outline, fill, stroke ---------- */

const COMPASS = {
  tile: [circle(0, 0, 147), 'white', 'edge'],
  face: [circle(0, 0, 113), 'face', 'mid'],
  dotNW: [circle(-44.5, -44.5, 8.4), 'soft', 'mid'],
  dotNE: [circle(44.5, -44.5, 8.4), 'soft', 'mid'],
  dotSW: [circle(-44.5, 44.5, 8.4), 'soft', 'mid'],
  dotSE: [circle(44.5, 44.5, 8.4), 'soft', 'mid'],
  eastA: [point(0, -1), 'pale', 'mid'],
  eastB: [point(0, 1), 'facet', 'mid'],
  southA: [point(QUARTER, -1), 'pale', 'mid'],
  southB: [point(QUARTER, 1), 'facet', 'mid'],
  westA: [point(2 * QUARTER, -1), 'pale', 'mid'],
  westB: [point(2 * QUARTER, 1), 'facet', 'mid'],
  northA: [point(-QUARTER, -1, 50, 9.9), 'ink', 'ink'],
  northB: [point(-QUARTER, 1, 50, 9.9), 'facet', 'ink'],
  hub: [circle(0, 0, 14.5), 'white', 'ink'],
};
const SWINGS = new Set(Object.keys(COMPASS).filter((id) => /^(dot|north|east|south|west)/.test(id)));

/** Bottom to top. */
const ORDER = [
  'tile', 'face', 'track', 'sun',
  'dotNW', 'dotNE', 'dotSW', 'dotSE',
  'eastA', 'eastB', 'southA', 'southB', 'westA', 'westB', 'northA', 'northB',
  'hub', 'letterHole', 'letterGap',
];

/* ---------- the story: what each part looks like, and when ---------- */

const frame = (t, shape, fill, stroke, opacity = 1, ease = 'io') => ({ t, shape, fill, stroke, opacity, ease });
const below = (shape) => move(scale(shape, 0.82), 0, 14); // where a piece floats up from

/** Appears loose at `appears`, glides to its place on the screen from `glides`, then becomes its part of the compass. */
function piece(id, { loose, placed, fill, stroke = fill, appears, glides, pivot }) {
  const [shape, endFill, endStroke] = COMPASS[id];
  return [
    frame(appears, below(loose), fill, stroke, 0),
    frame(appears + 0.8, loose, fill, stroke, 1, 'rise'),
    frame(glides, loose, fill, stroke),
    frame(glides + 1.15, placed, fill, stroke, 1, 'flow'),
    frame(4.7, placed, fill, stroke),
    { ...frame(6.05, shape, endFill, endStroke, 1, 'flow'), pivot },
  ];
}
/** The same, but fades away instead of joining the compass. */
function extra({ loose, placed, fill, stroke = fill, appears, glides }) {
  return [
    frame(appears, below(loose), fill, stroke, 0),
    frame(appears + 0.8, loose, fill, stroke, 1, 'rise'),
    frame(glides, loose, fill, stroke),
    frame(glides + 1.15, placed, fill, stroke, 1, 'flow'),
    frame(4.65, placed, fill, stroke),
    frame(5.2, placed, fill, stroke, 0, 'flow'),
  ];
}
/** A hole in the letter: page-colored, and closes just before the letter changes shape. */
function cutout(shape) {
  const loose = rotateAbout(polygon(...LETTER_LOOSE, shape), LETTER_LEAN, LETTER_LOOSE[0], LETTER_LOOSE[1]);
  const placed = polygon(...LETTER_PLACED, shape);
  return [
    frame(0.65, below(loose), 'paper', 'paper', 0),
    frame(1.45, loose, 'paper', 'paper', 1, 'rise'),
    frame(2.7, loose, 'paper', 'paper'),
    frame(3.85, placed, 'white', 'white', 1, 'flow'),
    frame(4.45, placed, 'white', 'white'),
    frame(4.85, scale(placed, 0.1), 'ink', 'ink', 1, 'flow'),
    frame(4.9, scale(placed, 0.1), 'ink', 'ink', 0),
  ];
}

const LETTER_LOOSE = [-104, -10, 1.05]; // x, y, size
const LETTER_PLACED = [-119, -28, 0.72];
const LETTER_LEAN = -0.13;
const PICTURE = [102, -66];
const PICTURE_LEAN = 0.1;
// Pieces that swing round a quarter turn into place: [from, to, angle]
const TO_SOUTH = [[88, 84], [0, 34], QUARTER];
const TO_EAST = [[92, 4], [34, 0], QUARTER];

const lean = (shape) => rotateAbout(shape, PICTURE_LEAN, ...PICTURE);
const letter = (id, flip) =>
  piece(id, {
    loose: rotateAbout(polygon(...LETTER_LOOSE, LETTER, flip), LETTER_LEAN, LETTER_LOOSE[0], LETTER_LOOSE[1]),
    placed: polygon(...LETTER_PLACED, LETTER, flip),
    fill: 'ink',
    appears: 0.65,
    glides: 2.7,
  });
const button = (id, top) =>
  piece(id, {
    loose: halfBox(100, 78, 136, 50, 25, top),
    placed: halfBox(88, 84, 132, 42, 21, top),
    fill: 'ink',
    appears: 1.05,
    glides: 2.85,
    pivot: TO_SOUTH,
  });
const field = (id, top) =>
  piece(id, {
    loose: halfBox(-92, 112, 150, 48, 10, top),
    placed: halfBox(-77, 84, 158, 42, 9, top),
    fill: 'pale',
    appears: 1.25,
    glides: 2.8,
  });
const peak = (id, shape, fill, appears) =>
  piece(id, {
    loose: lean(polygon(PICTURE[0], PICTURE[1] + 15, 1.15, shape)),
    placed: polygon(92, -8, 1.04, shape),
    fill,
    stroke: 'mid',
    appears,
    glides: 2.75,
    pivot: TO_EAST,
  });
const swatch = (id, i, fill, stroke) =>
  piece(id, {
    loose: circle(-152 + i * 46, -140, 18),
    placed: circle(-144 + i * 28, -104, 9),
    fill,
    stroke,
    appears: 0.15 + i * 0.1,
    glides: 2.6 + i * 0.04,
  });

const page = box(0, 0, 344, 262, 18);
const PARTS = {
  // The page the pieces line up on, which rounds off into the compass's case
  tile: [
    frame(2.5, scale(page, 0.95), 'white', 'edge', 0),
    frame(3.4, page, 'white', 'edge', 1, 'rise'),
    frame(4.65, page, 'white', 'edge'),
    frame(6, ...COMPASS.tile, 1, 'flow'),
  ],
  dotNW: swatch('dotNW', 0, 'white', 'mid'),
  dotSW: swatch('dotSW', 1, 'pale', 'mid'),
  dotNE: swatch('dotNE', 2, 'facet', 'mid'),
  dotSE: swatch('dotSE', 3, 'ink', 'ink'),
  northA: letter('northA', 1),
  northB: letter('northB', -1),
  letterHole: cutout(LETTER_HOLE),
  letterGap: cutout(LETTER_GAP),
  southA: button('southA', true),
  southB: button('southB', false),
  westB: field('westB', true),
  westA: field('westA', false),
  // The switch: its knob becomes the compass's hub
  track: extra({ loose: box(-4, 42, 66, 35, 17.5), placed: box(-52, 24, 36, 19, 9.5), fill: 'facet', appears: 1.4, glides: 2.7 }),
  hub: piece('hub', { loose: circle(11.5, 42, 12.5), placed: circle(-43.5, 24, 7), fill: 'white', stroke: 'mid', appears: 1.4, glides: 2.7 }),
  // The picture: its frame becomes the dial
  face: piece('face', { loose: lean(box(...PICTURE, 136, 112, 12)), placed: box(92, -22, 124, 100, 10), fill: 'soft', stroke: 'mid', appears: 1.65, glides: 2.75 }),
  sun: extra({ loose: lean(circle(PICTURE[0] - 32, PICTURE[1] - 28, 10)), placed: circle(62, -48, 9), fill: 'white', stroke: 'mid', appears: 1.8, glides: 2.75 }),
  eastA: peak('eastA', PEAK_LEFT, 'pale', 1.75),
  eastB: peak('eastB', PEAK_RIGHT, 'facet', 1.8),
};

/** Detail lines: drawn from `from`, faded out at `to`. `on` keeps a line on its moving part. */
const LINES = [
  { d: 'M72 78H128', from: 1.5, to: 4.8, color: 'onink', on: 'southA' }, // button label
  { d: 'M-150 112H-88', from: 1.7, to: 4.8, color: 'mid', on: 'westB' }, // field text
  // Guidelines, for as long as things are lining up
  ...['M-154 -190V190', 'M154 -190V190', 'M-196 -76H196', 'M-196 105H196'].map((d, i) => ({
    d, from: 2.65 + i * 0.06, to: 4.1, color: 'mid', width: 1.5, dash: '5 6',
  })),
  { d: 'M-172 -80H172', from: 3.6, to: 4.75, color: 'edge', width: 2 }, // the screen's header rule
  { d: 'M-70 -54H6', from: 3.7, to: 4.75, color: 'ink', width: 5 }, // heading
  { d: 'M-70 -30H12M-70 -10H-14', from: 3.8, to: 4.75, color: 'line', width: 4 }, // body text
];

// Line up each outline with the one before it, once
for (const frames of Object.values(PARTS)) {
  for (let i = 1; i < frames.length; i++) {
    const now = frames[i];
    const before = frames[i - 1];
    if (!now.pivot) {
      now.shape = align(before.shape, now.shape);
      continue;
    }
    // Compare the two outlines as if both were centred and facing the same way, so the piece turns rather than folds
    const [from, to, angle] = now.pivot;
    now.start = move(before.shape, -from[0], -from[1]);
    now.end = align(now.start, rotate(move(now.shape, -to[0], -to[1]), -angle));
    now.shape = move(rotate(now.end, angle), ...to);
  }
}

/* ---------- drawing ---------- */

const SVG = 'http://www.w3.org/2000/svg';
const color = (name) => `var(--hc-${name})`;
const blend = (a, b, u) => {
  if (u <= 0 || a === b) return color(a);
  if (u >= 1) return color(b);
  return `color-mix(in oklab, ${color(b)} ${(u * 100).toFixed(1)}%, ${color(a)})`;
};
const toPath = (pts, close = 'Z') => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}${close}`;
/** The visible side of a tile that is `depth` thick. */
const sidePath = (pts, depth) => {
  let left = 0;
  let right = 0;
  pts.forEach(([x], i) => {
    if (x < pts[left][0]) left = i;
    if (x > pts[right][0]) right = i;
  });
  const edge = [];
  for (let i = right; ; i = (i + 1) % POINTS) {
    edge.push(pts[i]);
    if (i === left) break;
  }
  return toPath([...edge, ...[...edge].reverse().map(([x, y]) => [x, y + depth])]);
};

// Touch the page only when a value has changed
const written = new WeakMap();
const changed = (el, name, value) => {
  let seen = written.get(el);
  if (!seen) written.set(el, (seen = {}));
  if (seen[name] === value) return false;
  seen[name] = value;
  return true;
};
const setAttr = (el, name, value) => changed(el, name, value) && el.setAttribute(name, value);
const setStyle = (el, name, value) => {
  const v = typeof value === 'number' ? String(Math.round(value * 1000) / 1000) : value;
  if (changed(el, `style.${name}`, v)) el.style[name] = v;
};

let count = 0; // for unique gradient ids

/** Builds the drawing inside `host` and returns a function that shows it at any moment, in seconds. */
export function createHeroCompass(host) {
  const add = (tag, attrs, parent) => {
    const el = document.createElementNS(SVG, tag);
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    parent.appendChild(el);
    return el;
  };
  host.textContent = '';
  const svg = add('svg', { viewBox: '-200 -200 400 400', 'aria-hidden': 'true', focusable: 'false' }, host);

  // The shadow is a gradient, not a blur: much cheaper to redraw
  const shadowId = `hero-compass-shadow-${++count}`;
  const gradient = add('radialGradient', { id: shadowId }, svg);
  for (const [offset, opacity] of [[0, 0.34], [0.35, 0.25], [0.7, 0.07], [1, 0]]) {
    const stop = add('stop', { offset }, gradient);
    stop.style.stopColor = color('shadow');
    stop.style.stopOpacity = opacity;
  }
  const shadow = add('ellipse', { cy: 170, rx: 150, ry: 30, fill: `url(#${shadowId})` }, svg);

  const side = add('path', { class: 'hc-side' }, svg);
  const paths = {};
  let ticks;
  let marker;
  for (const id of ORDER) {
    if (id === 'dotNW') {
      ticks = add('path', { class: 'hc-ticks', pathLength: 1 }, svg);
      marker = add('path', { class: 'hc-part' }, svg);
      marker.style.fill = color('ink');
    }
    paths[id] = add('path', { class: 'hc-part' }, svg);
  }
  const lines = LINES.map((line) => {
    const el = add('path', { class: 'hc-line', d: line.d }, svg);
    el.style.stroke = color(line.color);
    el.style.strokeWidth = line.width ?? 3;
    if (line.dash) el.style.strokeDasharray = line.dash;
    return el;
  });

  const rim = arc(0, 0, 130, QUARTER * 1.4, QUARTER * 2.55, 40);
  ticks.setAttribute('d', toPath(rim, ''));
  marker.setAttribute('d', toPath(circle(...rim[40], 5)));

  return function show(t) {
    // The needle: wound back while the star forms, then let go like a real one
    let swing = 0;
    if (t < DURATION) {
      const free = t - NEEDLE_FREE;
      const bounce = free <= 0 ? 1 : Math.exp(-3 * free) * (Math.cos(5.2 * free) + (3 / 5.2) * Math.sin(5.2 * free));
      swing = -0.6 * span(t, ...NEEDLE_WINDS, 'flow') * bounce * (1 - span(t, DURATION - 0.5, DURATION, 'flow'));
    }
    const drift = DRIFT * (1 - span(t, ...DRIFT_SETTLES, 'flow'));

    const now = {};
    for (const id of ORDER) {
      const frames = PARTS[id];
      let i = 0;
      while (i < frames.length - 2 && t >= frames[i + 1].t) i++;
      const a = frames[i];
      const b = frames[i + 1];
      const raw = clamp((t - a.t) / (b.t - a.t));
      const u = EASE[b.ease](raw);

      const from = b.pivot ? b.start : a.shape;
      const to = b.pivot ? b.end : b.shape;
      let pts = from.map((p, j) => [lerp(p[0], to[j][0], u), lerp(p[1], to[j][1], u)]);
      if (b.pivot) {
        const [start, end, angle] = b.pivot;
        pts = move(rotate(pts, angle * u), lerp(start[0], end[0], u), lerp(start[1], end[1], u));
      }
      if (SWINGS.has(id)) pts = rotate(pts, swing);
      const phase = PHASE[id];
      pts = move(pts, Math.sin(t * 1.9 + phase) * drift * 0.5, Math.cos(t * 2.2 + phase) * drift);
      now[id] = pts;

      const el = paths[id];
      setAttr(el, 'd', toPath(pts));
      setStyle(el, 'opacity', lerp(a.opacity, b.opacity, clamp(raw * (a.opacity < b.opacity ? 5 : 1.8))));
      setStyle(el, 'fill', blend(a.fill, b.fill, clamp(u)));
      setStyle(el, 'stroke', blend(a.stroke, b.stroke, clamp(u)));
      if (id === 'tile') {
        setAttr(side, 'd', sidePath(pts, 15 * span(t, ...NEEDLE_WINDS)));
        setStyle(side, 'opacity', el.style.opacity);
      }
    }

    const marks = span(t, COMPASS_SET - 0.2, COMPASS_SET + 0.5);
    setStyle(ticks, 'opacity', marks);
    setStyle(marker, 'opacity', marks);
    setStyle(shadow, 'opacity', span(t, COMPASS_SET - 0.5, COMPASS_SET + 0.1));

    lines.forEach((el, i) => {
      const line = LINES[i];
      if (line.on) {
        const home = middle(PARTS[line.on][1].shape);
        const here = middle(now[line.on]);
        setAttr(el, 'transform', `translate(${here[0] - home[0]} ${here[1] - home[1]})`);
      }
      setStyle(el, 'opacity', t < line.from ? 0 : 1 - span(t, line.to - 0.15, line.to + 0.1));
      setStyle(el, 'clipPath', `inset(-10px ${(1 - span(t, line.from, line.from + 0.4, 'out')) * 100}% -10px -10px)`);
    });
  };
}

// Pieces made of several parts drift together
const PHASE = Object.fromEntries(
  ORDER.map((id) => {
    const group = { face: 's', sun: 's', eastA: 'e', eastB: 'e', track: 'h', hub: 'h', letterHole: 'n', letterGap: 'n' };
    return [id, (group[id] ?? id[0]).charCodeAt(0)];
  }),
);

/** Plays it once, then calls onEnd(). Returns { skip, stop }. */
export function playHeroCompass(show, onEnd = () => {}) {
  let last = 0;
  let clock = 0;
  let request;
  const tick = (now) => {
    // A slow moment slows the drawing down slightly; it never jumps ahead
    clock = Math.min(DURATION, clock + (last ? Math.min(now - last, 34) / 1000 : 0));
    last = now;
    show(clock);
    if (clock < DURATION) request = requestAnimationFrame(tick);
    else onEnd();
  };
  request = requestAnimationFrame(tick);
  return {
    skip: () => { clock = DURATION; },
    stop: () => cancelAnimationFrame(request),
  };
}

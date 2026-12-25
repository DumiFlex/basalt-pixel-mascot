/* A page for a place that has none. OpenCode's server and its terminal have no elements, no canvas and nobody who looks.
   The player only needs a little of all that, and this is that little: elements that remember their style, a canvas that
   keeps its pixels, and a clock somebody else moves on. view.js says what is to be seen on it.
   Nothing here touches the real globals, which belong to OpenCode. build.mjs puts what is exported here in the place of the
   globals instead, in the player too (`inject`). */
/* ---- the clock: run(now) does what is due ---- */
const timers = new Map(),
  frames = new Map();
let ids = 0;
const later = (fn, ms = 0, every = 0) => {
  timers.set(++ids, { fn, at: performance.now() + (+ms || 0), every });
  return ids;
};
export const setTimeout = (fn, ms) => later(fn, ms);
export const setInterval = (fn, ms) => later(fn, ms, Math.max(4, ms || 0));
export const clearTimeout = id => {
  timers.delete(id);
};
export const clearInterval = clearTimeout;
export const requestAnimationFrame = fn => {
  frames.set(++ids, fn);
  return ids;
};
export const cancelAnimationFrame = id => {
  frames.delete(id);
};
export function run(t = performance.now()) {
  for (const [id, q] of [...timers].filter(([, q]) => q.at <= t).sort((a, b) => a[1].at - b[1].at)) {
    if (!timers.has(id)) continue;
    if (q.every) q.at = t + q.every;
    else timers.delete(id);
    q.fn();
  }
  const l = [...frames.values()];
  frames.clear();
  for (const fn of l) fn(t);
  for (const a of [...moving]) a.step(t);
}

/* ---- what somebody listens to ---- */
const ears = new Map();
export const addEventListener = (name, fn) => {
  if (!ears.has(name)) ears.set(name, new Set());
  ears.get(name).add(fn);
};
export const removeEventListener = (name, fn) => {
  ears.get(name)?.delete(fn);
};
export const emit = (name, e = {}) => {
  for (const fn of [...(ears.get(name) || [])]) fn({ type: name, preventDefault() {}, ...e });
};

/* ---- things that move by themselves ---- */
const moving = new Set();
class Motion {
  constructor(e, keys, o) {
    const n = keys.length - 1;
    this.keys = keys.map((k, i) => ({ at: k.offset ?? i / n, m: k.transform && matrix(k.transform, e), o: k.opacity }));
    Object.assign(this, { e, ms: o.duration || 1, delay: o.delay || 0, fill: o.fill, easing: o.easing, t0: performance.now() });
    moving.add(this);
  }
  step(t) {
    const past = t - this.t0 - this.delay;
    if (past < 0 && this.fill !== 'both') return;
    let k = Math.max(0, Math.min(1, past / this.ms));
    const over = k === 1;
    if (this.easing === 'ease-out') k = 1 - (1 - k) ** 2;
    else if (this.easing === 'ease-in') k *= k;
    else if (/ease/.test(this.easing)) k = k * k * (3 - 2 * k);
    const i = Math.max(
        0,
        this.keys.findLastIndex(q => q.at <= k),
      ),
      a = this.keys[i],
      b = this.keys[Math.min(i + 1, this.keys.length - 1)],
      q = b.at > a.at ? (k - a.at) / (b.at - a.at) : 0,
      mix = (x, y) => x + (y - x) * q;
    this.now = {
      m: a.m && a.m.map((v, j) => mix(v, (b.m || a.m)[j])),
      o: a.o === undefined ? undefined : mix(+a.o, +(b.o ?? a.o)),
    };
    this.e.motion = this;
    if (!over) return;
    moving.delete(this);
    if (!this.fill || this.fill === 'none' || this.fill === 'backwards') this.cancel();
    this.onfinish?.();
  }
  cancel() {
    moving.delete(this);
    if (this.e.motion === this) this.e.motion = null;
  }
}

/* ---- where a transform puts things: [a, b, c, d, x, y], as in CSS ---- */
export const times = (p, q) => [
  p[0] * q[0] + p[2] * q[1],
  p[1] * q[0] + p[3] * q[1],
  p[0] * q[2] + p[2] * q[3],
  p[1] * q[2] + p[3] * q[3],
  p[0] * q[4] + p[2] * q[5] + p[4],
  p[1] * q[4] + p[3] * q[5] + p[5],
];
export const ONE = [1, 0, 0, 1, 0, 0];
const known = new Map();
function matrix(text, e) {
  if (!text) return ONE;
  let m = known.get(text);
  if (m && !text.includes('%')) return m;
  m = ONE;
  for (const [, name, args] of text.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const raw = args.split(','),
      size = [e?.offsetWidth || 0, e?.offsetHeight || 0],
      v = raw.map((x, i) => (x.includes('%') ? (parseFloat(x) / 100) * size[name === 'translateY' ? 1 : i] : parseFloat(x)));
    const turn = raw[0].includes('deg') ? (v[0] * Math.PI) / 180 : v[0];
    m = times(
      m,
      name === 'translate'
        ? [1, 0, 0, 1, v[0], v[1] || 0]
        : name === 'translateX'
          ? [1, 0, 0, 1, v[0], 0]
          : name === 'translateY'
            ? [1, 0, 0, 1, 0, v[0]]
            : name === 'rotate'
              ? [Math.cos(turn), Math.sin(turn), -Math.sin(turn), Math.cos(turn), 0, 0]
              : name === 'scale'
                ? [v[0], 0, 0, v[1] ?? v[0], 0, 0]
                : name === 'scaleX'
                  ? [v[0], 0, 0, 1, 0, 0]
                  : name === 'scaleY'
                    ? [1, 0, 0, v[0], 0, 0]
                    : name === 'skewX'
                      ? [1, 0, Math.tan(turn), 1, 0, 0]
                      : ONE,
    );
  }
  if (known.size > 4000) known.clear();
  known.set(text, m);
  return m;
}

/* ---- the canvas: pixels, and the few ways the player fills them ---- */
const inks = new Map();
/* #rgb to #rrggbbaa as the number a pixel is kept as */
export const ink = c => {
  let v = inks.get(c);
  if (v === undefined) {
    const h = c.length < 6 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c,
      at = i => parseInt(h.slice(i, i + 2) || 'ff', 16);
    inks.set(c, (v = ((at(7) << 24) | (at(5) << 16) | (at(3) << 8) | at(1)) >>> 0));
  }
  return v;
};
const over = (a, b) => {
  const k = (a >>> 24) / 255;
  if (k === 1 || !b) return a;
  if (!k) return b;
  const kb = (b >>> 24) / 255,
    o = k + kb * (1 - k),
    ch = s => Math.round((((a >>> s) & 255) * k + ((b >>> s) & 255) * kb * (1 - k)) / o) << s;
  return ((Math.round(o * 255) << 24) | ch(16) | ch(8) | ch(0)) >>> 0;
};
const inked = new WeakMap();
class Paint {
  constructor(c) {
    Object.assign(this, { c, m: ONE, box: null, stack: [], fillStyle: '#000' });
  }
  createImageData(w, h) {
    return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
  }
  putImageData(img) {
    const q = new Uint32Array(img.data.buffer);
    this.c.px = q.slice();
    this.c.turn++;
  }
  save() {
    this.stack.push([this.m, this.box]);
  }
  restore() {
    [this.m, this.box] = this.stack.pop() || [ONE, null];
  }
  translate(x, y) {
    this.m = times(this.m, [1, 0, 0, 1, x, y]);
  }
  scale(x, y) {
    this.m = times(this.m, [x, 0, 0, y, 0, 0]);
  }
  beginPath() {}
  rect(...r) {
    this.path = r;
  }
  clip() {
    this.box = this.path;
  }
  dot(x, y, v) {
    const { c, box: b } = this;
    if (x < 0 || y < 0 || x >= c.width || y >= c.height || (b && (x < b[0] || y < b[1] || x >= b[0] + b[2] || y >= b[1] + b[3])))
      return;
    const i = y * c.width + x;
    c.px[i] = over(v, c.px[i]);
  }
  fillRect(x, y, w, h) {
    const v = ink(this.fillStyle);
    for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) this.dot(a + this.m[4], b + this.m[5], v);
    this.c.turn++;
  }
  drawImage(from, x, y, w = from.width, h = from.height) {
    const n = from.width / w;
    for (let b = 0; b < h; b++)
      for (let a = 0; a < w; a++) {
        const v = from.px[Math.floor(b * n) * from.width + Math.floor(a * n)],
          X = x + a;
        if (v) this.dot(this.m[0] < 0 ? this.m[4] - X - 1 : this.m[4] + X, this.m[5] + y + b, v);
      }
    this.c.turn++;
  }
}

/* ---- elements ---- */
const LEVELS = { 'pxm-front': 5, 'pxm-back': 0, 'pxm-top': 3, 'pxm-behind': 1, 'pxm-among': 2, 'pxm-shade': 0, 'pxm-say': 6 },
  FIRST = { 'pxm-pet': 2, 'pxm-thing': 4, 'pxm-ball': 4, 'pxm-little': 4, 'pxm-extra': 4 };
const camel = k => (k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, x) => x.toUpperCase()));
class Style {
  constructor(e) {
    Object.defineProperty(this, 'e', { value: e, enumerable: false });
  }
  setProperty(k, v) {
    this[camel(k)] = v;
  }
  set cssText(text) {
    for (const s of text.split(';')) {
      const i = s.indexOf(':');
      if (i > 0) this[camel(s.slice(0, i).trim())] = s.slice(i + 1).trim();
    }
  }
}
/* how large words are, in px: view.js says so, because it draws them */
export const letters = { w: 8, h: 16, most: 30 };
export function lines(text, most = letters.most) {
  /* with breaks of its own it is a tag, whose lines stay whole when they are only a little longer */
  if (String(text).includes('\n')) return text.split('\n').flatMap(l => lines(l, most + 8));
  const out = [];
  let l = '';
  for (let w of String(text).split(/\s+/)) {
    while (w.length > most) {
      if (l) out.push(l);
      out.push(w.slice(0, most));
      w = w.slice(most);
      l = '';
    }
    if (l && l.length + 1 + w.length > most) {
      out.push(l);
      l = w;
    } else l = l ? `${l} ${w}` : w;
  }
  if (l) out.push(l);
  return out;
}
let count = 0;
export class Element {
  constructor(tag) {
    Object.assign(this, {
      tagName: tag.toUpperCase(),
      kids: [],
      parentElement: null,
      names: new Set(),
      told: {},
      style: new Style(this),
      n: ++count,
    });
    this._text = '';
    this.fades = null;
    if (tag === 'canvas') Object.assign(this, { px: new Uint32Array(300 * 150), _w: 300, _h: 150, turn: 0 });
    const s = this.names;
    this.classList = {
      add: (...l) => l.forEach(x => this.gets(x)),
      remove: (...l) => l.forEach(x => s.delete(x)),
      contains: x => s.has(x),
      toggle: (x, on = !s.has(x)) => {
        if (on) this.gets(x);
        else s.delete(x);
        return on;
      },
    };
  }
  gets(x) {
    if (!x || this.names.has(x)) return;
    this.names.add(x);
    if (x === 'pxm-fade') this.fades = { from: this.opacity(), to: 0, t0: performance.now(), ms: 200 };
  }
  get className() {
    return [...this.names].join(' ');
  }
  set className(v) {
    this.names.clear();
    for (const x of v.split(/\s+/)) if (x) this.names.add(x);
  }
  get textContent() {
    return this._text || this.kids.map(k => k.textContent).join('');
  }
  set textContent(v) {
    this.replaceChildren();
    this._text = String(v);
  }
  /* a canvas that gets another size is empty again */
  get width() {
    return this._w;
  }
  set width(v) {
    this._w = v | 0;
    this.blank();
  }
  get height() {
    return this._h;
  }
  set height(v) {
    this._h = v | 0;
    this.blank();
  }
  blank() {
    if (!this.px) return;
    this.px = new Uint32Array(this._w * this._h);
    this.turn++;
  }
  /* a whole picture at once, colours as numbers or as the player writes them (player/animator.js, paint) */
  show(w, h, px) {
    this._w = w;
    this._h = h;
    if (!(px instanceof Uint32Array)) {
      let q = inked.get(px);
      if (!q) inked.set(px, (q = Uint32Array.from(px, c => (c ? ink(c) : 0))));
      px = q;
    }
    if (this.px !== px) this.turn++;
    this.px = this.whole = px; // nobody paints on it any more, so it can be told apart by what it is
  }
  getContext() {
    return (this.pen ||= new Paint(this));
  }
  /* ---- the tree ---- */
  put(e, i) {
    e.remove();
    this.kids.splice(i, 0, e);
    e.parentElement = this;
  }
  append(...l) {
    for (const e of l) {
      e.remove();
      this.put(e, this.kids.length);
    }
  }
  prepend(e) {
    this.put(e, 0);
  }
  before(e) {
    if (e === this) return;
    e.remove();
    this.parentElement?.put(e, this.parentElement.kids.indexOf(this));
  }
  after(e) {
    if (e === this) return;
    e.remove();
    this.parentElement?.put(e, this.parentElement.kids.indexOf(this) + 1);
  }
  remove() {
    const l = this.parentElement?.kids;
    if (l) l.splice(l.indexOf(this), 1);
    this.parentElement = null;
  }
  replaceChildren() {
    for (const k of [...this.kids]) k.remove();
  }
  get isConnected() {
    let e = this;
    while (e.parentElement) e = e.parentElement;
    return !!e.root;
  }
  contains(e) {
    for (; e; e = e.parentElement) if (e === this) return true;
    return false;
  }
  compareDocumentPosition(e) {
    const p = this.parentElement?.kids || [];
    return p.indexOf(e) > p.indexOf(this) ? 4 : 2;
  }
  getElementsByTagName(tag) {
    const out = [],
      T = tag.toUpperCase(),
      go = e => {
        for (const k of e.kids) {
          if (k.tagName === T) out.push(k);
          go(k);
        }
      };
    go(this);
    return out;
  }
  matches() {
    return false;
  }
  closest() {
    return null;
  }
  setAttribute(k, v) {
    this.told[k] = String(v);
  }
  getAttribute(k) {
    return this.told[k] ?? null;
  }
  /* ---- its place ---- */
  get offsetWidth() {
    if (this.names.has('pxm-say')) return Math.max(...this.said.map(l => l.length)) * letters.w + 2 * letters.w;
    if (this._text) return this._text.length * letters.w;
    const w = parseFloat(this.style.width);
    return Number.isFinite(w) ? w : this.px ? this._w : 0;
  }
  get offsetHeight() {
    if (this.names.has('pxm-say')) return this.said.length * letters.h;
    if (this._text) return letters.h;
    const h = parseFloat(this.style.height);
    return Number.isFinite(h) ? h : this.px && this._w ? (this.offsetWidth * this._h) / this._w : 0;
  }
  get said() {
    return (
      this.wrapped?.text === this.textContent
        ? this.wrapped
        : (this.wrapped = { text: this.textContent, l: lines(this.textContent) })
    ).l;
  }
  get clientWidth() {
    return this.offsetWidth;
  }
  get clientHeight() {
    return this.offsetHeight;
  }
  get level() {
    const z = this.style.zIndex;
    if (z !== undefined && z !== '') return +z;
    for (const k in LEVELS) if (this.names.has(k)) return LEVELS[k];
    for (const k in FIRST) if (this.names.has(k)) return FIRST[k];
    return 0;
  }
  matrix() {
    const s = this.style,
      own = this.motion?.now?.m || matrix(s.transform, this);
    let m = own;
    if (s.scale) {
      const [a, b = a] = String(s.scale).split(' ').map(Number);
      m = times([a, 0, 0, b, 0, 0], m);
    }
    if (m !== ONE && s.transformOrigin && !/^0 0/.test(s.transformOrigin)) {
      const size = [this.offsetWidth, this.offsetHeight],
        [x, y] = s.transformOrigin.split(' ').map((v, i) => (v.includes('%') ? (parseFloat(v) / 100) * size[i] : parseFloat(v)));
      m = times(times([1, 0, 0, 1, x, y], m), [1, 0, 0, 1, -x, -y]);
    }
    return m;
  }
  opacity(t = performance.now()) {
    const s = this.style.opacity;
    let o = s === undefined || s === '' ? (this.names.has('pxm-shade') ? 0 : 1) : +s;
    if (this.motion?.now?.o !== undefined) return this.motion.now.o;
    const slow = /opacity ([\d.]+)(ms|s)/.exec(this.style.transition || ''),
      ms = this.names.has('pxm-shade') ? 700 : slow ? slow[1] * (slow[2] === 's' ? 1000 : 1) : 0;
    if (this.names.has('pxm-fade')) o = 0;
    else if (ms && this.fades?.to !== o)
      this.fades = { from: this.fades ? (this.shown ?? o) : this.names.has('pxm-shade') ? 0 : 1, to: o, t0: t, ms };
    const f = this.fades;
    if (f && (ms || this.names.has('pxm-fade'))) {
      const k = Math.min(1, (t - f.t0) / f.ms);
      o = f.from + (f.to - f.from) * k;
    }
    return (this.shown = o);
  }
  getBoundingClientRect() {
    const w = this.offsetWidth,
      h = this.offsetHeight;
    let m = this.matrix();
    for (let p = this.parentElement; p; p = p.parentElement) m = times(p.matrix(), m);
    const xs = [m[4], m[4] + m[0] * w, m[4] + m[2] * h, m[4] + m[0] * w + m[2] * h],
      ys = [m[5], m[5] + m[1] * w, m[5] + m[3] * h, m[5] + m[1] * w + m[3] * h],
      left = Math.min(...xs),
      right = Math.max(...xs),
      top = Math.min(...ys),
      bottom = Math.max(...ys);
    return { left, right, top, bottom, x: left, y: top, width: right - left, height: bottom - top };
  }
  getClientRects() {
    return this.isConnected ? [this.getBoundingClientRect()] : [];
  }
  checkVisibility() {
    return true;
  }
  /* ---- moving and pressing ---- */
  animate(keys, o) {
    return new Motion(this, keys, typeof o === 'number' ? { duration: o } : o);
  }
  setPointerCapture() {
    hand.on = this;
  }
}

/* ---- the page itself ---- */
export const layer = new Element('div');
layer.root = true;
/* what of the real page is under the layer, for them to stand on: view.js fills it */
export const under = [];
export const document = {
  hidden: false,
  visibilityState: 'visible',
  baseURI: 'https://localhost/',
  body: layer,
  createElement: tag => new Element(tag),
  hasFocus: () => layer.focused !== false,
  addEventListener,
  removeEventListener,
  elementsFromPoint: (x, y) => under.filter(e => x >= e.left && x <= e.right && y >= e.top && y <= e.bottom),
};
export const getComputedStyle = () => ({ backgroundColor: 'transparent', cursor: 'auto' });
export let devicePixelRatio = 2;
export const setDensity = n => {
  devicePixelRatio = n;
};
/* the surface says whether somebody wants less motion */
export const matchMedia = undefined;
const kept = new Map();
export const cupboard = { onWrite: null };
export const localStorage = {
  getItem: k => kept.get(k) ?? null,
  setItem: (k, v) => {
    kept.set(k, v);
    cupboard.onWrite?.(k, v);
  },
  removeItem: k => kept.delete(k),
};

/* ---- the hand: what the pointer does, given to what is under it ---- */
const hand = { on: null, pressed: null };
const SOLID = ['pxm-hit', 'pxm-more', 'pxm-thing', 'pxm-coin', 'pxm-ball', 'pxm-little', 'pxm-press'];
/* where it can be taken hold of, or null */
function grip(e) {
  if (e.style.pointerEvents === 'none' || e.style.visibility === 'hidden') return null;
  if (e.names.has('pxm-more') && !e.parentElement.names.has('pxm-near')) return null;
  const button = e.names.has('pxm-say') && e.tagName === 'BUTTON';
  if (!button && !SOLID.some(c => e.names.has(c))) return null;
  if (e.names.has('pxm-picked')) return null;
  let r = e.getBoundingClientRect();
  if (e.kids[0]?.px && !r.height) r = e.kids[0].getBoundingClientRect();
  if (e.names.has('pxm-more')) r = { ...r, right: r.left + dots(e) + 8, bottom: r.top + dots(e) + 8 };
  return r;
}
const touches = (e, x, y) => {
  const r = grip(e);
  return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
};
export const dots = e => parseFloat(e.style['--dots']) || 22;
export function at(x, y) {
  let best = null;
  const go = (e, z) => {
    if (touches(e, x, y) && (!best || z >= best.z)) best = { e, z };
    for (const k of e.kids) go(k, e === layer ? k.level : z);
  };
  for (const k of layer.kids) go(k, k.level);
  return best?.e || null;
}
/* everything the pointer could take hold of, for a host that has to put something there: { n, x, y, w, h, dots }, back to front */
export function hits() {
  const out = [];
  const go = (e, z) => {
    const r = grip(e);
    if (r) out.push({ n: e.n, z, x: r.left, y: r.top, w: r.right - r.left, h: r.bottom - r.top, dots: e.names.has('pxm-more') });
    for (const k of e.kids) go(k, z);
  };
  for (const k of layer.kids) go(k, k.level);
  return out.sort((a, b) => a.z - b.z);
}
export function point(type, x, y, button = 0) {
  const target = hand.on || at(x, y),
    e = {
      type: 'pointer' + type,
      clientX: x,
      clientY: y,
      button,
      buttons: type === 'up' ? 0 : hand.pressed || type === 'down' ? 1 : 0,
      pointerType: 'mouse',
      pointerId: 1,
      isTrusted: true,
      target,
      preventDefault() {},
    };
  if (type === 'down') hand.pressed = target;
  emit(e.type, e);
  if (type === 'down' && button === 2) {
    hand.pressed = null;
    target?.oncontextmenu?.(e);
    return;
  }
  target?.['on' + e.type]?.(e);
  if (type !== 'up') return;
  const was = hand.pressed;
  hand.on = hand.pressed = null;
  if (was && at(x, y) === was) {
    emit('click', { ...e, type: 'click' });
    was.onclick?.(e);
  }
}

/* Plays the drawings of one pack on a canvas, and eases from each into the next. */
import { Album, isKept } from './kept.js';
import { density } from './util.js';
const inks = new Map();
const ink = c => {
  let v = inks.get(c);
  if (v === undefined) {
    const h = c.length < 6 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c,
      at = i => parseInt(h.slice(i, i + 2) || 'ff', 16);
    inks.set(c, (v = ((at(7) << 24) | (at(5) << 16) | (at(3) << 8) | at(1)) >>> 0));
  }
  return v;
};
export const album = new Album(ink);
/* one frame onto a canvas that is exactly as large as the picture */
const drawn = new WeakMap(); // what is on a canvas, and how many times as large it is painted there
export function paint(canvas, w, h, px) {
  if (canvas.show) return canvas.show(w, h, px); // a canvas that isn't one of a browser takes the picture as it is
  const n = drawn.get(canvas)?.n || 1,
    W = w * n;
  drawn.set(canvas, { w, h, px, n });
  if (canvas.width !== W || canvas.height !== h * n) {
    canvas.width = W;
    canvas.height = h * n;
  }
  const x = canvas.getContext('2d'),
    img = x.createImageData(W, h * n),
    q = new Uint32Array(img.data.buffer);
  /* a number for each pixel first, and then as large as it has to be */
  const to = n === 1 ? q : new Uint32Array(w * h);
  if (isKept(px)) px.fill(to);
  else for (let i = 0; i < to.length; i++) to[i] = px[i] ? ink(px[i]) : 0;
  if (n > 1)
    for (let b = 0, i = 0; b < h; b++) {
      const from = b * W * n;
      for (let a = 0; a < w; a++, i++) if (to[i]) q.fill(to[i], from + a * n, from + a * n + n);
      for (let k = 1; k < n; k++) q.copyWithin(from + k * W, from, from + W);
    }
  x.putImageData(img, 0, 0);
}
/* When a drawn pixel isn't a whole number of screen pixels, the browser would make some of them wider than others, and eyes
   come out lopsided. So such a picture is painted larger and scaled down smoothly: every pixel is the same, only its edge is
   a little soft. cell: how large a drawn pixel is on the page */
export function sharp(canvas, cell) {
  const d = drawn.get(canvas),
    size = cell * density();
  if (!d || !(size > 0)) return;
  const even = Math.abs(size - Math.round(size)) < 0.01,
    n = even || size < 1 ? 1 : Math.abs(size * 2 - Math.round(size * 2)) < 0.02 ? Math.round(size * 2) : Math.ceil(size) * 2;
  canvas.style.imageRendering = even ? '' : 'auto';
  if (n === d.n) return;
  d.n = n;
  paint(canvas, d.w, d.h, d.px);
}
/* the same for everything on a layer */
export function sharpen(layer) {
  for (const c of layer.getElementsByTagName('canvas')) {
    const d = drawn.get(c);
    if (d) sharp(c, parseFloat(c.style.width) / d.w);
  }
}

const STEPS = 5,
  ON_AND_ON = 1e6;
export class Animator {
  constructor(pack, canvas, still = () => false) {
    Object.assign(this, {
      pack,
      canvas,
      holds: still,
      dress: {},
      id: '',
      opts: {},
      cycles: 0,
      rate: 1,
      f: -1,
      t0: 0,
      mix: 1,
      pic: null,
      from: null,
      done: null,
    });
    /* the browser had to start its drawing anew, and what was on the canvas is gone */
    canvas.addEventListener?.('contextrestored', () => {
      drawn.delete(canvas);
      this.redraw = true;
    });
  }
  get still() {
    return this.holds();
  }
  /* the picture you see, a colour for each pixel. One that was kept is drawn again when somebody wants to know */
  get pic() {
    return (this.picture ||= this.shown && this.pack.draw(...this.shown));
  }
  set pic(px) {
    this.picture = px;
    this.shown = null;
  }
  /* cycles 0 goes on and on. skip: starts with the prop already there, picked up from where it lies. on: ends with it still in hand, for what comes next.
     at: the frame it starts with.
     stay [a, b]: once it is at frame b it goes round between the two, until go() lets it finish.
     The promise says whether it got to the end. */
  play(id, { cycles = 1, rate = 1, skip = false, on = false, stay = null, at = 0, ...opts } = {}, now = performance.now()) {
    this.settle(false);
    if (!this.pack.anims[id]) id = this.pack.states.idle[0];
    this.from = this.pic;
    this.mix = this.pic && !this.still ? 0 : 1;
    if (skip) opts.lying = true;
    Object.assign(this, {
      id,
      opts,
      on,
      stay,
      rate,
      cycles: cycles || ON_AND_ON,
      f: at - 1,
      t0: now - ((skip ? this.pack.intro(id) : at) / this.pack.fps(id) / rate) * 1000,
    });
    this.begun?.();
    return new Promise(ok => {
      this.done = ok;
    });
  }
  /* on with it: from where it is, or from frame f */
  go(f, now = performance.now()) {
    this.stay = null;
    if (f === undefined) return;
    this.f = f - 1;
    this.t0 = now - (f / this.pack.fps(this.id) / this.rate) * 1000;
    this.redraw = true;
  }
  /* it comes back from out of sight: nothing to ease out of */
  forget() {
    this.pic = this.from = null;
    this.mix = 1;
  }
  settle(ok) {
    const d = this.done;
    this.done = null;
    d?.(ok);
  }
  get length() {
    return this.pack.total(this.id, this.cycles) - (this.on ? this.pack.outro(this.id) : 0);
  }
  /* Puts the prop away from wherever it is now, so nothing vanishes. False when there is nothing to put away. */
  finish(rate = 2, now = performance.now()) {
    if (!this.id || this.opts.laid) return false; // nothing has been drawn yet, or what he has with him lies on the page (nest.js)
    const p = this.pack,
      [into, last, thrown = Infinity] = p.hold?.(this.id) || [0, Infinity], // from where to where in the loop it has the thing in its hand, and when it lets go of it
      round = p.total(this.id) - p.intro(this.id) - p.outro(this.id),
      gets = p.intro(this.id) + (this.opts.lying ? 0 : into),
      out = this.on ? 0 : p.outro(this.id) + Math.max(0, round - last),
      f = Math.max(0, this.f),
      end = this.length - out;
    if (this.still || f >= end || this.opts.undo || (!out && !p.undo)) return false;
    /* still getting it out: he does that backwards, however he would clear up at the end */
    if (p.undo && f < gets) {
      this.opts = { ...this.opts, undo: true };
      this.cycles = 1;
      this.on = false;
      this.stay = null;
      this.f = this.length - f - 1;
      this.rate = Math.max(this.rate, rate);
      this.t0 = now - ((this.f + 1) / p.fps(this.id) / this.rate) * 1000;
      return true;
    }
    if (!out) return false;
    /* it has thrown it: that has to land first, so only faster */
    if (f - p.intro(this.id) >= thrown) {
      this.stay = null;
      this.cycles = Math.min(this.cycles, Math.floor((f - p.intro(this.id)) / round) + 1);
      this.rate = Math.max(this.rate, rate);
      this.t0 = now - ((f + 1) / p.fps(this.id) / this.rate) * 1000;
      return true;
    }
    const k = Math.min(1, f / (gets || out));
    if (f >= (gets || out) && round > 0) this.opts = { ...this.opts, cut: (f - p.intro(this.id)) % round }; // a drawing may use this to put the prop away the way it is right now
    this.cycles = 1;
    this.stay = null;
    this.f = this.length - Math.max(1, Math.round(out * k)) - 1;
    this.rate = Math.max(this.rate, rate);
    this.t0 = now - ((this.f + 1) / p.fps(this.id) / this.rate) * 1000;
    return true;
  }
  /* how many frames went by */
  step(now, look) {
    const fps = this.pack.fps(this.id) * this.rate;
    let f = Math.floor(((now - this.t0) / 1000) * fps);
    if (this.stay && f >= this.stay[1]) {
      const [a, b] = this.stay,
        back = Math.ceil((f - b + 1) / (b - a)) * (b - a);
      this.t0 += (back / fps) * 1000;
      this.f -= back;
      f -= back;
    }
    if (f <= this.f && !this.redraw) return 0;
    this.redraw = false;
    const n = this.f < 0 ? 1 : Math.max(0, f - this.f),
      len = this.length;
    if (f > this.f) this.heard?.(this.f + 1, Math.min(f, len - 1));
    this.f = f;
    if (f >= len) {
      const id = this.id;
      this.settle(true);
      if (this.id !== id || this.f !== f) return 0;
    }
    this.draw(
      this.still
        ? Math.min(len - 1, this.pack.intro(this.id) + (this.pack.states?.over?.includes(this.id) ? this.up : 20))
        : f < len
          ? f
          : this.pack.anims[this.id].once || this.pack.outro(this.id)
            ? len - 1
            : f % len,
      look,
    );
    return n;
  }
  /* the still picture for quiet hours: about halfway through it looks over the edge */
  get up() {
    const p = this.pack,
      id = this.id;
    return Math.round((p.total(id) - p.intro(id) - p.outro(id)) * 0.55);
  }
  draw(f, look) {
    const o = { ...this.dress, ...this.opts, ...look, cycles: this.cycles };
    if (this.mix < 1) {
      this.mix = Math.min(1, this.mix + 1 / STEPS);
      o.from = this.from;
      o.mix = this.mix;
    }
    const { W, H } = this.pack;
    if (this.canvas.show) {
      this.pic = this.pack.draw(this.id, f, o);
      return paint(this.canvas, W, H, this.pic);
    }
    const { drawn: px, kept } = album.get(this.pack, this.id, f, o);
    this.pic = px;
    this.shown = [this.id, f, o];
    if (!kept || drawn.get(this.canvas)?.px !== kept) paint(this.canvas, W, H, kept || px);
  }
}

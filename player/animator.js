/* Plays the drawings of one pack on a canvas, and eases from each into the next. */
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
/* one frame onto a canvas that is exactly as large as the picture */
export function paint(canvas, w, h, px) {
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const x = canvas.getContext('2d'),
    img = x.createImageData(w, h),
    q = new Uint32Array(img.data.buffer);
  for (let i = 0; i < q.length; i++) if (px[i]) q[i] = ink(px[i]);
  x.putImageData(img, 0, 0);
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
  }
  get still() {
    return this.holds();
  }
  /* cycles 0 goes on and on. skip: starts with the prop already in hand. on: ends with it still in hand, for what comes next.
     at: the frame it starts with.
     stay [a, b]: once it is at frame b it goes round between the two, until go() lets it finish.
     The promise says whether it got to the end. */
  play(id, { cycles = 1, rate = 1, skip = false, on = false, stay = null, at = 0, ...opts } = {}, now = performance.now()) {
    this.settle(false);
    if (!this.pack.anims[id]) id = this.pack.states.idle[0];
    this.from = this.pic;
    this.mix = this.pic && !this.still ? 0 : 1;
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
    if (!this.id) return false; // nothing has been drawn yet, so there is nothing to put away
    const p = this.pack,
      out = this.on ? 0 : p.outro(this.id),
      f = Math.max(0, this.f),
      end = this.length - out;
    if (!out || this.still || f >= end) return false;
    const into = p.intro(this.id) || out,
      k = Math.min(1, f / into),
      loop = p.total(this.id) - p.intro(this.id) - out;
    if (f >= into && loop > 0) this.opts = { ...this.opts, cut: (f - p.intro(this.id)) % loop }; // a drawing may use this to put the prop away the way it is right now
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
        ? Math.min(len - 1, this.pack.intro(this.id) + 20)
        : f < len
          ? f
          : this.pack.anims[this.id].once || this.pack.outro(this.id)
            ? len - 1
            : f % len,
      look,
    );
    return n;
  }
  draw(f, look) {
    const o = { ...this.dress, ...this.opts, ...look, cycles: this.cycles };
    if (this.mix < 1) {
      this.mix = Math.min(1, this.mix + 1 / STEPS);
      o.from = this.from;
      o.mix = this.mix;
    }
    this.pic = this.pack.draw(this.id, f, o);
    paint(this.canvas, this.pack.W, this.pack.H, this.pic);
  }
}

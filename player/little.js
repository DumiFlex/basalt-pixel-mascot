/* The little ones: helpers at work, friends that tag along, and extras in a secret. */
import { crisp, ease, el, hill, lerp, now, cellOf } from './util.js';
import { paint } from './animator.js';

export class Little {
  /* look: which of the pack's little ones. sink: 1 is out of sight below the ground, 0 stands on it. lift: how far above it. */
  constructor(world, pet, { look = 0, x = pet.x, surface = pet.key, sink = 1 } = {}) {
    Object.assign(this, {
      world,
      pet,
      pack: pet.pack.little,
      look,
      x,
      surface,
      sink,
      lift: 0,
      dir: -1,
      state: 'resting',
      opts: {},
      left: Infinity,
      f: 0,
      seen: -1,
      start: now(),
      moves: [],
      alive: true,
      done: null,
    });
    this.canvas = el('canvas', 'pxm-little', world.layer);
    this.canvas.onclick = () => {
      world.touched = now();
      if (this.onclick) this.onclick();
      else if (this.lift === 0 && !this.leaving) this.hop();
    };
    world.littles.add(this);
  }
  get cell() {
    return cellOf(this.world.unit * this.pack.scale);
  }
  get ground() {
    return this.world.surface(this.surface);
  }
  /* ---- what it does ---- */
  set(state, opts = {}, loops = Infinity) {
    this.done?.();
    this.done = null;
    Object.assign(this, {
      state,
      opts,
      start: now(),
      seen: -1,
      left: loops === Infinity ? Infinity : loops * this.pack.total(this.look, state),
    });
    return this;
  }
  play(state, loops = 1, opts) {
    this.set(state, opts, loops);
    return new Promise(ok => {
      this.done = ok;
    });
  }
  over(ms, fn) {
    return new Promise(ok => {
      this.moves.push({ t0: now(), ms: this.world.still ? 1 : ms, fn, ok });
    });
  }
  rise() {
    const a = this.sink;
    return this.over(300, t => {
      this.sink = lerp(a, 0, t);
    });
  }
  duck() {
    const a = this.sink;
    return this.over(300, t => {
      this.sink = lerp(a, 1, t);
    });
  }
  async walk(x, state = 'walking', opts) {
    const a = this.x,
      far = Math.abs(x - a);
    if (far < 3) return;
    this.dir = x > a ? 1 : -1;
    this.set(state, opts);
    await this.over((far / (this.pack.speed * this.cell)) * 1000, t => {
      this.x = lerp(a, x, t);
    });
    this.set('resting');
  }
  async jump(x, lift = 0, high = 30) {
    const a = this.x,
      b = this.lift;
    if (Math.abs(x - a) > 4) this.dir = x > a ? 1 : -1;
    this.set('jumping');
    await this.over(420, t => {
      this.x = lerp(a, x, t);
      this.lift = lerp(b, lift, t) + high * hill(t);
    });
    this.set('resting');
  }
  async hop(high = 22) {
    const was = this.state,
      o = this.opts,
      b = this.lift;
    this.set('happy');
    await this.over(420, t => {
      this.lift = b + high * hill(t);
    });
    if (this.state === 'happy') this.set(was, o);
  }
  async leave() {
    if (this.leaving) return;
    this.leaving = true;
    this.moves = [];
    const b = this.lift;
    if (b)
      await this.over(260, t => {
        this.lift = b * (1 - t * t);
      });
    await this.duck();
    this.remove();
  }
  remove() {
    this.alive = false;
    this.world.littles.delete(this);
    this.canvas.remove();
  }
  /* ---- every frame ---- */
  step(t) {
    if (this.moves.length) {
      const l = this.moves;
      this.moves = [];
      for (const m of l) {
        const k = Math.min(1, (t - m.t0) / m.ms);
        m.fn(k);
        if (k < 1) this.moves.push(m);
        else m.ok();
      }
    }
    if (!this.alive) return;
    const p = this.pack,
      f = this.world.still ? 20 : Math.floor(((t - this.start) / 1000) * p.fps),
      k = this.cell,
      s = this.ground,
      c = this.canvas.style;
    if (f >= this.left) {
      const d = this.done;
      this.done = null;
      this.left = Infinity;
      this.set('resting');
      d?.();
      return;
    }
    if (f !== this.seen) {
      this.seen = f;
      const pic = p.draw(this.look, this.state, f, { dir: this.dir, ...this.opts });
      paint(this.canvas, pic.w, pic.h, pic.px);
      c.width = pic.w * k + 'px';
      this.flip = pic.flip;
    }
    if (!s) {
      c.visibility = 'hidden';
      return;
    }
    const low = ease(this.sink) * p.feet.y * k;
    c.visibility = this.sink >= 1 ? 'hidden' : '';
    c.transform = `translate(${crisp(this.x - p.feet.x * k)}px,${crisp(s.y - p.feet.y * k - this.lift + low)}px)${this.flip ? ` translateX(${2 * p.feet.x * k}px) scaleX(-1)` : ''}`;
    c.clipPath = low ? `inset(-20px -20px ${Math.max(0, (p.h - p.feet.y) * k + low)}px)` : '';
  }
}

/* Helpers find a place beside their mascot and get to work; there is one for each thing that runs. */
export class Crew {
  constructor(world) {
    this.world = world;
    this.jobs = new Map();
  }
  sync(ids) {
    const w = this.world,
      pet = w.pets[0];
    for (const [id, l] of this.jobs)
      if (!pet || !ids.includes(id) || l.pet !== pet) {
        this.jobs.delete(id);
        this.home(l);
      }
    if (!pet) return;
    for (const id of ids)
      if (!this.jobs.has(id)) {
        const slots = [...this.jobs.values()].map(l => l.slot);
        let slot = 0;
        while (slots.includes(slot)) slot++;
        const l = new Little(w, pet, { look: w.nextLook() });
        l.slot = slot;
        l.x = this.spot(l);
        this.jobs.set(id, l);
        l.rise();
      }
    if (this.jobs.size) w.most(pet, 'crew', this.jobs.size);
  }
  async home(l) {
    l.busy = true;
    await l.play('done');
    await l.leave();
  }
  friend(pet, x) {
    const l = new Little(this.world, pet, { look: this.world.nextLook(), x });
    l.slot = this.jobs.size;
    l.friend = now() + 60000;
    l.rise();
    this.jobs.set('friend' + l.friend, l);
    return l;
  }
  spot(l) {
    const p = l.pet,
      s = p.ground,
      gap = l.pack.gap * l.cell,
      side = l.slot % 2 ? -1 : 1,
      n = l.slot >> 1,
      a = s.x0 + gap / 2,
      b = s.x1 - gap / 2;
    const x = p.x + side * (p.half + gap * (n + 0.7)),
      other = p.x - side * (p.half + gap * (n + 1.2));
    return Math.max(a, Math.min(b, x < a || x > b ? other : x));
  }
  step(t) {
    for (const [id, l] of this.jobs) {
      if (l.friend && t > l.friend) {
        this.jobs.delete(id);
        this.home(l);
        continue;
      }
      if (l.busy || l.moves.length) continue;
      if (l.surface !== l.pet.key && l.pet.on && !l.pet.roof) {
        l.busy = true;
        l.duck()
          .then(() => {
            l.surface = l.pet.key;
            l.x = this.spot(l);
            return l.rise();
          })
          .then(() => {
            l.busy = false;
          });
        continue;
      }
      const x = this.spot(l);
      if (Math.abs(x - l.x) > (l.friend ? 24 : 10)) {
        l.walk(x);
        continue;
      }
      l.dir = l.pet.x > l.x ? 1 : -1;
      const want = l.friend ? 'resting' : 'working';
      if (l.state !== want && l.state !== 'happy') l.set(want);
    }
  }
}

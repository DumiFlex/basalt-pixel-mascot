/* The little ones: helpers at work, friends that tag along, and extras in a secret. */
import { crisp, cutAt, ease, el, hill, lerp, now, cellOf } from './util.js';
import { paint } from './animator.js';
import { clamp } from './rules.js';

/* when their mouths are open in the drawings, and how many frames lie between two calls */
const TALKS = /^(happy|done|tap-)/,
  TALK = 24;

export class Little {
  /* look: which of the pack's little ones. sink: 1 is out of sight, 0 stands there. lift: how far above the ground.
     Little ones come and go by the nearer end of what they stand on. below: true makes one come up where it is, out of an egg or a basket. */
  constructor(world, pet, { look = 0, x = pet.x, surface = pet.key, sink = 1, below = false } = {}) {
    Object.assign(this, {
      world,
      pet,
      pack: pet.pack.little,
      look,
      x,
      surface,
      sink,
      below,
      side: 0,
      pace: 1,
      lift: 0,
      back: 0, // how far behind its mascot it walks, as a little higher up
      size: 1,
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
    return cellOf(this.world.unit, this.pack.scale);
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
  /* faster or slower legs, without a jump in the step they are at */
  tempo(pace) {
    const t = now();
    this.start = t - ((t - this.start) * this.pace) / pace;
    this.pace = pace;
  }
  over(ms, fn) {
    return new Promise(ok => {
      this.moves.push({ t0: now(), ms: this.world.still ? 1 : ms, fn, ok });
      this.world.wake?.();
    });
  }
  /* by the side, and by the ground only when that doesn't work */
  get aside() {
    return !this.below && !this.lift && !!this.ground && !this.world.still;
  }
  get nearer() {
    return this.world.nearer(this.ground, this.x);
  }
  past(side) {
    const s = this.ground,
      p = this.pack;
    return side > 0 ? s.x1 + p.w * this.cell : s.x0 - p.w * this.cell;
  }
  /* they are small and in a hurry: never longer than a moment */
  async scurry(x) {
    const a = this.x,
      ms = (Math.abs(x - a) / (this.pack.speed * this.cell)) * 1000;
    this.dir = x > a ? 1 : -1;
    this.pace = clamp(ms / 1500, 1, 4);
    this.set('walking');
    this.canvas.classList.add('pxm-back'); // behind the mascot, not across its face
    this.way = [a, x];
    await this.over(Math.min(1500, ms), t => {
      this.x = lerp(...this.way, t);
    });
    this.canvas.classList.remove('pxm-back');
    this.pace = 1;
  }
  /* an end in the middle of the page is an edge to jump off, not a way out */
  ledge(side) {
    return this.world.ledge(this.ground, side);
  }
  /* over the edge and down out of the window, or the same way back up: t runs from standing there to being gone */
  async leap(side, out) {
    const s = this.ground,
      p = this.pack,
      a = side > 0 ? s.x1 - 6 : s.x0 + 6,
      b = a + side * 46 * this.world.unit,
      deep = this.world.bottom(b) - s.y + p.h * this.cell,
      ms = clamp(260 + Math.sqrt(deep) * 26, 420, 1000);
    this.dir = out ? side : -side;
    this.set('jumping');
    this.sink = 0;
    await this.over(ms, k => {
      const t = out ? k : 1 - k;
      this.x = lerp(a, b, t);
      this.lift = 26 * this.world.unit * hill(Math.min(1, t * 1.6)) - deep * Math.max(0, t * 1.25 - 0.25) ** 2;
    });
    if (!out) this.lift = 0;
  }
  /* from: by which end, the nearer one when nobody says */
  async rise(from = 0) {
    if (!this.aside || this.sink !== 1) return this.up();
    const x = this.x,
      side = from || this.nearer;
    if (this.ledge(side)) {
      await this.leap(side, false);
      await this.scurry(x);
      this.set('resting');
      return;
    }
    this.x = this.past(side);
    this.side = side;
    this.sink = 0;
    await this.scurry(x);
    this.side = 0;
    this.set('resting');
  }
  async duck(to = 0) {
    if (!this.aside || this.sink) return this.under();
    const side = this.side || to || this.nearer;
    if (!this.side && this.ledge(side)) {
      await this.scurry(side > 0 ? this.ground.x1 - 6 : this.ground.x0 + 6);
      if (this.ground) await this.leap(side, true);
      this.lift = 0;
      this.sink = 1;
      return;
    }
    this.side = side;
    await this.scurry(this.past(side));
    this.sink = 1;
    this.side = 0;
  }
  up() {
    const a = this.sink;
    return this.over(300, t => {
      this.sink = lerp(a, 0, t);
    });
  }
  under() {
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
    this.way = [a, x];
    await this.over((far / (this.pack.speed * this.cell)) * 1000, t => {
      this.x = lerp(...this.way, t);
    });
    this.set('resting');
  }
  async jump(x, lift = 0, high = 30) {
    const a = this.x,
      b = this.lift;
    if (Math.abs(x - a) > 4) this.dir = x > a ? 1 : -1;
    this.set('jumping');
    this.world.sounds.effect('hop', { x: a, loud: 0.35, pitch: 1.5 });
    this.way = [a, x];
    await this.over(420, t => {
      this.x = lerp(...this.way, t);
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
    await this.duck(this.on); // on its own side, not through its mascot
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
      f = this.world.still ? 20 : Math.floor(((t - this.start) / 1000) * p.fps * this.pace),
      k = this.cell * this.size,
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
    if (f !== this.seen || k !== this.wide) {
      const calls = Math.min(3, Math.floor(f / TALK) + 1);
      if (TALKS.test(this.state) && (this.seen < 0 || Math.floor(this.seen / TALK) + 1 < calls)) this.world.sounds.small(this);
      this.seen = f;
      this.wide = k;
      const pic = p.draw(this.look, this.state, f, { dir: this.dir, like: this.pet.player?.dress, ...this.opts });
      paint(this.canvas, pic.w, pic.h, pic.px);
      c.width = pic.w * k + 'px';
      this.flip = pic.flip;
    }
    if (!s) {
      c.visibility = 'hidden';
      return;
    }
    const low = ease(this.sink) * p.feet.y * k,
      deep = this.lift < 0 ? this.world.behind(this.x, s.y - this.lift) : 0; // it jumped down behind the taskbar
    c.visibility = this.sink >= 1 ? 'hidden' : '';
    c.transform = `translate(${crisp(this.x - p.feet.x * k)}px,${crisp(s.y - p.feet.y * k - this.lift - this.back + low)}px)${this.flip ? ` translateX(${2 * p.feet.x * k}px) scaleX(-1)` : ''}`;
    c.clipPath = cutAt({
      left: this.x - (this.flip ? p.w - p.feet.x : p.feet.x) * k,
      wide: p.w * k,
      side: this.side,
      edge: this.side > 0 ? s.x1 : s.x0,
      flip: this.flip,
      low: low + deep && Math.max(0, (p.h - p.feet.y) * k + low + deep),
    });
  }
}

/* Helpers find a place beside their mascot and get to work; there is one for each thing that runs. */
export class Crew {
  constructor(world) {
    this.world = world;
    this.jobs = new Map();
    this.trail = new WeakMap(); // where each mascot was a moment ago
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
        l.on = this.trail.get(pet)?.dir ? -this.trail.get(pet).dir : slot % 2 ? -1 : 1;
        l.x = pet.x + l.on * 1e4; // last in the row
        this.jobs.set(id, l);
        l.due = true; // it comes with the next step
      }
    if (this.jobs.size) w.most(pet, 'crew', this.jobs.size);
  }
  async home(l) {
    l.busy = true;
    if (l.state === 'walking') this.stop(l);
    await l.play('done');
    await new Promise(ok => setTimeout(ok, (l.slot || 0) * 160)); // one after the other
    await l.leave();
  }
  friend(pet, x) {
    const l = new Little(this.world, pet, { look: this.world.nextLook(), x, below: true });
    l.slot = this.jobs.size;
    l.on = x < pet.x ? -1 : 1;
    l.friend = now() + 60000;
    this.jobs.set('friend' + l.friend, l);
    return l;
  }
  /* Who stands where: on either side of it in a row, the first one nearest. Where there is no room left on one side they
     go to the other */
  places(pet) {
    const s = pet.ground,
      l = [...this.jobs.values()].filter(q => q.pet === pet),
      at = new Map();
    if (!s || !l.length) return at;
    const gap = l[0].pack.gap * l[0].cell,
      a = s.x0 + gap / 2,
      b = s.x1 - gap / 2,
      far = i => pet.half + gap * (i + 0.7),
      rows = new Map([-1, 1].map(d => [d, l.filter(q => q.on === d).sort((q, r) => (q.x - r.x) * d)])),
      fits = (d, i) => (d > 0 ? pet.x + far(i) <= b : pet.x - far(i) >= a);
    if (!this.trail.get(pet)?.dir)
      for (const d of [-1, 1])
        for (
          const [mine, other] = [rows.get(d), rows.get(-d)];
          mine.length && !fits(d, mine.length - 1) && fits(-d, other.length);
        ) {
          const q = mine.pop();
          q.on = -d;
          other.push(q);
        }
    for (const d of [-1, 1]) rows.get(d).forEach((q, i) => at.set(q, clamp(pet.x + d * far(i), a, b)));
    return at;
  }
  /* which way it is walking: 1, -1, or 0 for standing there. A shuffle on the spot is no walk */
  going(pet, dt) {
    const w = this.trail.get(pet),
      v = w && w.key === pet.key ? pet.x - w.x : 0;
    if (!w || w.key !== pet.key) {
      this.trail.set(pet, { key: pet.key, x: pet.x, way: 0, dir: 0, speed: 0, rest: 0 });
      return 0;
    }
    w.x = pet.x;
    if (Math.abs(v) < 0.05) {
      w.rest += dt;
      if (w.rest > 0.25) w.dir = w.way = w.speed = 0;
    } else {
      w.rest = 0;
      w.way = Math.sign(v) === Math.sign(w.way) ? w.way + v : v;
      w.speed = Math.abs(v) / dt;
      if (Math.abs(w.way) > 5 * this.world.unit) w.dir = Math.sign(v);
    }
    return w.dir;
  }
  step(t) {
    const dt = clamp((t - (this.t ?? t)) / 1000, 0.001, 0.1);
    this.t = t;
    for (const pet of new Set([...this.jobs.values()].map(l => l.pet))) this.follow(pet, dt, t);
  }
  /* They walk behind it, stop when it stops, and never stand in its way: whoever is in front when it sets off or turns
     round goes round the back of it, as soon as there is room behind */
  follow(pet, dt, t) {
    const u = this.world.unit,
      out = !pet.on || pet.held || pet.air || pet.roof || pet.sink,
      dir = this.going(pet, dt),
      s = pet.ground;
    if (dir && !out)
      for (const l of this.jobs.values())
        if (l.pet === pet && l.on === dir) {
          const back = pet.x - dir * (pet.half + l.pack.gap * l.cell * 0.7);
          if (back >= s.x0 && back <= s.x1) l.on = -dir;
        }
    const at = this.places(pet);
    for (const [id, l] of this.jobs) {
      if (l.pet !== pet) continue;
      if (l.friend && t > l.friend) {
        this.jobs.delete(id);
        this.home(l);
        continue;
      }
      if (l.due) {
        if (pet.side) continue; // not through somebody who is only half in himself
        l.due = false;
        l.surface = pet.key;
        l.x = at.get(l) ?? pet.x;
        l.rise(l.on);
      }
      if (l.busy || l.moves.length) continue;
      if (l.surface !== pet.key && pet.on && !pet.roof) {
        l.busy = true;
        l.duck()
          .then(() => {
            l.surface = pet.key;
            l.x = this.places(pet).get(l) ?? l.x;
            return l.rise(l.on);
          })
          .then(() => {
            l.busy = false;
          });
        continue;
      }
      if (out || !at.has(l)) {
        if (l.state === 'walking') this.stop(l);
        continue;
      }
      const left = at.get(l) - l.x,
        far = Math.abs(left),
        way = Math.sign(left);
      if (this.world.still) l.x = at.get(l);
      else if (far > (l.state === 'walking' ? 1 : dir ? 4 : l.friend ? 24 : 10)) {
        const own = l.pack.speed * l.cell,
          clear = pet.half + l.pack.gap * l.cell * 0.5,
          past = (l.x - pet.x) * l.on, // how far it is on its own side of the mascot
          round = past < clear,
          v = Math.max(own, (this.trail.get(pet).speed || 0) * 1.15, round ? own * 3.5 : Math.min(far * 3, own * 3));
        if (l.state !== 'walking') l.set('walking');
        l.dir = way;
        l.tempo(clamp(v / own, 1, 3));
        l.x += way * Math.min(far, v * dt);
        l.back = round ? 4 * u * hill(clamp((past + clear) / (2 * clear), 0, 1)) : 0;
        l.canvas.classList.toggle('pxm-back', round);
        continue;
      }
      if (l.state === 'walking') this.stop(l);
      if (dir) continue;
      l.dir = pet.x > l.x ? 1 : -1;
      const want = l.friend ? 'resting' : 'working';
      if (l.state !== want && l.state !== 'happy') l.set(want);
    }
  }
  stop(l) {
    l.tempo(1);
    l.back = 0;
    l.canvas.classList.remove('pxm-back');
    l.set('resting');
  }
}

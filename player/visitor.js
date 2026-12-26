/* Another mascot who only drops by for a scene: the real one, in its own drawings, without being one of yours for longer than
   that. It walks in from the side, does what it is told like a guest does, and walks out again when the scene is over.
   A scene gets one from s.visit('nimbo'); null when that mascot isn't in this set, or is here already. */
import { crisp, cutAt, el, hill, lerp, now } from './util.js';
import { clamp } from './rules.js';
import { Animator } from './animator.js';

export class Visitor {
  constructor(world, pack, surface) {
    Object.assign(this, {
      world,
      pack,
      surface,
      x: 0,
      dir: 1,
      lift: 0,
      side: 0,
      alive: true,
      moves: [],
      bubble: null,
      scene: true,
    });
    this.canvas = el('canvas', 'pxm-extra', world.layer);
    this.canvas.ariaHidden = 'true';
    this.canvas.style.visibility = 'hidden';
    this.player = new Animator(pack, this.canvas, () => world.still);
    this.pet = this; // told what to do like a guest: g.do(x => x.play('wave')), g.pet.x
    this.loop(pack.states.idle[0]);
    world.littles.add(this);
  }
  get name() {
    return this.world.save.pets[this.pack.id]?.name || this.pack.name;
  }
  get high() {
    return this.pack.body.h * this.cell;
  }
  get y() {
    return this.ground.y - this.lift;
  }
  get cell() {
    return this.world.unit;
  }
  get half() {
    return (this.pack.body.w / 2) * this.cell;
  }
  get ground() {
    return this.world.surface(this.surface);
  }
  hop() {}
  /* ---- what it does ---- */
  play(id, o) {
    return this.player.play(id, o, now());
  }
  loop(id, o = {}) {
    this.player.play(id, { ...o, cycles: 0 }, now());
  }
  do(fn, most = 9000) {
    return Promise.race([Promise.resolve(fn(this)), new Promise(ok => setTimeout(ok, most))]);
  }
  over(ms, fn) {
    return new Promise(ok => {
      this.moves.push({ t0: now(), ms: this.world.still ? 1 : ms, fn, ok });
    });
  }
  say(text, act, ms = 4500) {
    this.hush();
    if (!this.world.settings.bubbles || this.leaving) return;
    const b = (this.bubble = el('div', 'pxm-say', this.world.layer));
    b.setAttribute('role', 'status');
    b.textContent = this.world.line(text);
    setTimeout(() => {
      if (this.bubble === b) this.hush();
    }, ms);
  }
  hush() {
    const b = this.bubble;
    this.bubble = null;
    if (!b) return;
    b.classList.add('pxm-fade');
    setTimeout(() => b.remove(), 200);
  }
  /* ---- coming and going, by the side. Where the ground ends in the middle of the page it jumps ---- */
  ledge(side) {
    return this.world.ledge(this.ground, side);
  }
  /* all of it out of sight, with whatever it wears or holds */
  past(side) {
    const s = this.ground;
    return side > 0 ? s.x1 + this.pack.feet.x * this.cell : s.x0 - this.pack.feet.x * this.cell;
  }
  async walk(x, kind = 'walk') {
    const a = this.x,
      m = this.pack.moves[kind] || this.pack.moves.walk;
    if (Math.abs(x - a) < 1) return;
    this.dir = x > a ? 1 : -1;
    this.loop(m.id);
    this.way = [a, x];
    await this.over((Math.abs(x - a) / (m.speed * this.cell * this.pack.fps(m.id))) * 1000, t => {
      this.x = lerp(...this.way, t);
    });
    this.way = null;
    this.loop(this.pack.states.idle[0]);
  }
  async leap(side, out) {
    const s = this.ground,
      a = side > 0 ? s.x1 - this.half : s.x0 + this.half,
      b = a + side * 80 * this.cell,
      deep = this.world.bottom(b) - s.y + this.pack.H * this.cell;
    this.dir = out ? side : -side;
    this.loop(this.pack.states.leap[0]);
    await this.over(clamp(300 + Math.sqrt(deep) * 28, 500, 1100), k => {
      const t = out ? k : 1 - k;
      this.x = lerp(a, b, t);
      this.lift = 34 * this.cell * hill(Math.min(1, t * 1.6)) - deep * Math.max(0, t * 1.25 - 0.25) ** 2;
    });
    if (!out) this.lift = 0;
  }
  async arrive(x, side) {
    if (this.world.still) {
      this.x = x;
      this.dir = -side;
    } else if (this.ledge(side)) {
      this.x = this.past(side);
      await this.leap(side, false);
    } else {
      this.x = this.past(side);
      this.side = side;
    }
    await this.walk(x, 'run');
    this.side = 0;
    this.dir = -side;
  }
  async leave(side) {
    if (this.leaving) return;
    this.leaving = true;
    this.moves = [];
    this.hush();
    const s = this.ground;
    if (s && !this.world.still) {
      side = this.side || side || this.world.nearer(s, this.x);
      if (!this.side && this.ledge(side)) {
        await this.walk(side > 0 ? s.x1 - this.half : s.x0 + this.half);
        if (this.ground) await this.leap(side, true);
      } else {
        this.side = side;
        await this.walk(this.past(side), 'run');
      }
    }
    this.remove();
  }
  remove() {
    this.alive = false;
    this.world.littles.delete(this);
    this.player.settle(false);
    this.canvas.remove();
    this.hush();
  }
  /* ---- every frame ---- */
  step(t) {
    const l = this.moves;
    this.moves = [];
    for (const m of l) {
      const k = Math.min(1, (t - m.t0) / Math.max(1, m.ms));
      m.fn(Math.max(0, k));
      if (k < 1) this.moves.push(m);
      else m.ok();
    }
    if (!this.alive) return;
    const p = this.pack,
      k = this.cell,
      s = this.ground,
      c = this.canvas.style,
      deep = s && this.lift < 0 ? this.world.behind(this.x, s.y - this.lift) : 0, // it jumped down behind the taskbar
      flip = p.turn === 'flip' && this.dir * p.faces < 0;
    if (flip !== this.flip) this.player.redraw = true;
    this.flip = flip;
    this.player.step(t, { flip });
    if (!s) return this.remove();
    c.visibility = this.world.mode() === 'hidden' ? 'hidden' : '';
    c.width = p.W * k + 'px';
    c.transform = `translate(${crisp(this.x - p.feet.x * k)}px,${crisp(s.y - p.feet.y * k - this.lift)}px)${flip ? ` translateX(${2 * p.feet.x * k}px) scaleX(-1)` : ''}`;
    c.clipPath = cutAt({
      left: this.x - (flip ? p.W - p.feet.x : p.feet.x) * k,
      wide: p.W * k,
      side: this.side,
      edge: this.side > 0 ? s.x1 : s.x0,
      flip,
      low: deep && (p.H - p.feet.y) * k + deep,
    });
    const b = this.bubble;
    if (b) {
      const w = this.world.layer.clientWidth,
        x = clamp(this.x - b.offsetWidth / 2, 6, Math.max(6, w - b.offsetWidth - 6)),
        y = Math.max(6, s.y - this.lift - (p.body.h + 5) * k - b.offsetHeight);
      b.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    }
  }
}

/* The nest. Whoever can build one (`nest` in the pack) leaves it on the page when he gets up, and there it is for everybody: he
   comes back to it, somebody else sits down in it, or he takes it apart, from inside or from beside it. There is one at a time.
   It is two pictures, one behind whoever sits in it and one in front of him; while nobody does, everybody walks past in front
   of it. Below: what happens when he finds somebody in there. */
import { NEST } from './odds.js';
import { along, clamp, one } from './rules.js';
import { crisp, el, now } from './util.js';
import { paint } from './animator.js';
import { AMONG } from './order.js';
import { aside, face, flung, shout, take, until } from './pranks.js';

const GRAVITY = 2600;
/* what doesn't get anybody out of it: he does that sitting down */
const STAYS = ['nest', 'tap', 'sleep', 'thrown', 'held', 'leave'];
const some = ([a, b]) => a + Math.random() * (b - a);

export class Nest {
  constructor(world) {
    this.world = world;
    this.clear();
  }
  /* as if there had never been one */
  clear() {
    this.far?.remove();
    this.near?.remove();
    const p = this.sitter;
    Object.assign(this, {
      on: false,
      owner: null,
      sitter: null,
      hop: null,
      keeps: null,
      far: null,
      near: null,
      alt: 0,
      v: 0,
      yields: false,
    });
    if (p) p.perch = 0;
  }
  get def() {
    return this.owner.pack.nest;
  }
  get u() {
    return this.world.unit;
  }
  /* from its middle to its end */
  get half() {
    return 22 * this.u;
  }
  get surface() {
    return this.world.surface(this.key);
  }
  /* it may lie there: all of it is on the ground, and so is the widest of those who could sit in it */
  room(x, s) {
    const [l, r] = s.pad || [0, 0],
      a = s.x0 + l + 27 * this.u,
      b = s.x1 - r - 27 * this.u;
    return a < b ? clamp(x, a, b) : (s.x0 + s.x1) / 2;
  }
  /* is there enough ground for it, and for everybody who is there already? */
  fits(p) {
    const s = p.ground,
      l = this.world.pets.filter(q => !q.gone && (q.heading || q.on) === s.key);
    return !s.hang && l.reduce((n, q) => n + q.half * 1.7, 54 * this.u) <= s.x1 - s.x0;
  }
  /* nobody else stands in the middle of it. It counts for them like one of their own */
  crowds(p, x, s) {
    return (
      this.on && p !== this.sitter && p !== this.owner && this.key === s.key && Math.abs(x - this.x) < (this.half + p.half) * 0.8
    );
  }
  /* how far above the ground somebody sits in it */
  lift(p) {
    return Math.min(p.pack.body.seat ?? 6, this.high) * p.cell;
  }
  /* ---- the picture ---- */
  lay(p, high, x) {
    const w = this.world;
    this.clear();
    const { nest } = p.pack,
      near = el('button', 'pxm-thing pxm-nest', w.layer);
    Object.assign(this, {
      on: true,
      owner: p,
      key: p.on || p.ground.key,
      high,
      near,
      x: this.room(x, p.ground),
      place: p.ground.place,
    });
    this.ground = p.ground;
    this.front = el('canvas', 'pxm-art', near);
    this.far = el('canvas', 'pxm-extra pxm-nest', w.layer);
    this.far.ariaHidden = 'true';
    near.ariaLabel = w.line(nest.name);
    near.onclick = () => this.call(q => this.enter(q));
    near.oncontextmenu = e => {
      e.preventDefault();
      this.call(q => this.takeApart(q));
    };
    this.old = w.odds.t + NEST.old * 60;
    this.back = w.odds.t + some(NEST.away) * 60;
    this.guest = w.odds.t + some(NEST.empty) * 60;
    this.shown = this.at = '';
    this.show();
    this.order();
  }
  show() {
    if (this.shown === this.high) return;
    this.shown = this.high;
    const { far, near } = this.def.pic(this.high);
    paint(this.far, far.w, far.h, far.px);
    paint(this.front, near.w, near.h, near.px);
    this.world.stirred = now();
  }
  /* you press it: whoever built it does something about it */
  call(fn) {
    const p = this.owner,
      w = this.world;
    w.touched = now();
    if (this.sitter || !w.free(p) || !this.reached(p)) return;
    p.go(() => fn(p), 'nest');
    p.asked = true;
  }
  reached(p) {
    return p.key === this.key || this.world.reach(p).some(s => s.key === this.key);
  }
  /* What is in front of what. Whoever climbs in is in front of it until his feet are over the rim, and behind the near side of it
     from then on; when he climbs out it is the other way round */
  order() {
    const h = this.hop,
      p = this.sitter || h?.p;
    if (h) {
      const over = h.p.y <= this.y - this.high * this.u;
      if (over) h.inside = h.into;
      if (!h.into && Math.abs(h.p.x - this.x) > this.half + h.p.half) h.inside = false;
      if (!h.into && h.p.y > this.y - this.alt - 3 * this.u) h.inside = false; // the ground went away under both: he drops past it, not through it
    }
    const inside = !!this.sitter || !!h?.inside,
      z = inside || h ? (p.tier ?? AMONG) : 1,
      how = `${p && (inside || h) ? p.id : ''}${inside}${z}`;
    if (how === this.at) return;
    this.at = how;
    this.far.style.zIndex = this.near.style.zIndex = z;
    this.near.style.pointerEvents = p ? 'none' : '';
    if (!p) for (const e of [this.near, this.far]) this.world.layer.prepend(e);
    else {
      p.root.before(this.far);
      if (inside) p.root.after(this.near);
      else p.root.before(this.near);
    }
  }
  put() {
    const u = this.u,
      d = this.def,
      hide = !this.surface && this.lost && this.world.last - this.lost > 250, // no longer than whoever stood beside it hangs there
      left = 38 + 16 - d.x, // so far from the left end of his own picture, so the two never lie half a pixel apart
      x = crisp(this.x - 54 * u) + left * u,
      y = crisp(this.y - d.y * u - this.alt),
      key = [x, y, u, !!hide].join();
    if (key === this.drawn && this.near.style.transform) return;
    this.drawn = key;
    this.world.stirred = now();
    for (const e of [this.far, this.near]) {
      e.style.transform = `translate(${x}px,${y}px)`;
      e.style.visibility = hide ? 'hidden' : '';
      e.style.opacity = hide ? '0' : ''; // the plugins that draw by themselves know only this one
    }
    this.far.style.width = this.front.style.width = d.w * u + 'px';
  }
  /* the page moved what it lies on */
  slide(key, to) {
    if (this.on && key === this.key) this.x = to(this.x, 27 * this.u);
  }
  step(dt) {
    if (!this.on) return;
    const w = this.world,
      s = this.surface,
      p = this.sitter;
    if (this.owner.dead && !w.pets.some(q => q.id === this.owner.id)) return this.fade();
    if (s && w.settings.places.includes(s.place)) {
      this.lost = 0;
      this.ground = s;
      this.y = s.y;
      this.x = this.room(this.x, s);
    } else {
      this.lost ||= w.last;
      if (w.last - this.lost > 250 && (s || !this.ground?.el?.getClientRects().length)) {
        if (!this.loose()) return;
      }
    }
    if (this.alt > 0) {
      this.v += GRAVITY * dt;
      this.alt = Math.max(0, this.alt - this.v * dt);
      if (!this.alt) {
        if (this.v > 160) w.sounds.effect('rustle', { by: this.owner, x: this.x, loud: 0.8 });
        this.v = 0;
      }
    }
    /* somebody took him out of it, or he flew out */
    if (p && (p.held || p.air || p.dead || p.gone || p.on !== this.key)) this.release();
    const h = this.hop;
    if (h && !(h.p.air || h.p.held) && now() - h.t0 > 60) this.hop = null;
    if (h?.p.dead) this.hop = null;
    if (this.sitter) {
      this.sitter.x = this.x;
      /* one that was never finished: he goes on with it as soon as he sits in it */
      if (
        this.sitter === this.owner &&
        this.high < this.def.rim &&
        this.owner.busy === 'nest' &&
        w.last - (this.grew || 0) > 160
      ) {
        this.grew = w.last;
        this.high = this.high < 3 ? 3 : this.high + 1;
        w.sounds.effect('rustle', { by: this.owner, x: this.x, loud: 0.4 });
        this.owner.perch = this.lift(this.owner);
      }
    }
    this.show();
    this.order();
    this.put();
  }
  /* what it lay on is gone: it falls onto the first edge below it, and with nothing there it goes too */
  loose() {
    const w = this.world,
      was = this.ground,
      open = w.surfaces().filter(s => !s.hang && s.key !== this.key && w.settings.places.includes(s.place)),
      twin = open.filter(s => s.place === was.place),
      same = twin.length === 1 && !twin[0].high && twin[0],
      to = same || open.filter(s => s.y >= was.y - 2 && this.x > s.x0 && this.x < s.x1).sort((a, b) => a.y - b.y)[0];
    if (!to) return this.fade();
    if (same) this.x = along(this.x, was, to, 27 * this.u);
    else if (!w.still) this.alt += to.y - was.y;
    this.key = to.key;
    this.ground = to;
    this.y = to.y;
    this.lost = 0;
    return true;
  }
  fade() {
    const l = [this.far, this.near];
    this.far = this.near = null;
    this.clear();
    for (const e of l) {
      e.classList.add('pxm-fade');
      setTimeout(() => e.remove(), 300);
    }
    return false;
  }
  /* he is out of it, one way or another */
  release() {
    const p = this.sitter;
    if (!p) return;
    p.perch = 0;
    this.sitter = null;
    this.hop = { p, into: false, inside: true, t0: now() };
    this.empty();
  }
  empty() {
    const { t } = this.world.odds;
    this.back = t + some(NEST.away) * 60;
    this.guest = t + some(NEST.empty) * 60;
  }
  /* a control of the page right under the pointer, and it is in front of it: the click goes through */
  yield(at, x, y) {
    if (!this.on) return;
    const near = at && !at.down && Math.abs(x - this.x) < this.half + 6 && y > this.y - 12 * this.u && y < this.y + 2,
      on = !!near && !!this.world.control(x, y, true);
    if (on === this.yields) return;
    this.yields = on;
    this.near.classList.toggle('pxm-yield', on);
    this.far.classList.toggle('pxm-yield', on);
  }
  /* ---- in and out ---- */
  /* does he leave it for this? */
  parts(p, busy) {
    return this.sitter === p && this.keeps !== p && !STAYS.includes(busy);
  }
  /* he is drawn with it, or it is there and only he is drawn: the same picture either way, in the same moment */
  swap(p, laid) {
    p.player.opts = { ...p.player.opts, laid };
    p.player.redraw = true;
    p.player.step(now());
  }
  async enter(p) {
    if (!this.on || (this.sitter && this.sitter !== p)) return false;
    if (this.sitter === p) return true;
    const s = this.surface,
      [a, b] = p.range(s),
      far = this.half + p.half * 0.75,
      side = p.key === this.key && p.x < this.x ? -1 : 1,
      from = [side, -side].map(k => this.x + k * far).find(x => x >= a && x <= b) ?? clamp(this.x + side * far, a, b);
    if (p.key !== this.key) await p.jump(s, from);
    else await p.walk(from);
    if (!this.on || this.sitter) return false;
    this.hop = { p, into: true, inside: false, t0: now() };
    await p.jump(this.surface, this.x, { high: 16 * this.u, seat: this.lift(p) });
    return this.sitter === p;
  }
  /* he has landed in it (Pet.jump) */
  sits(p) {
    if (!this.on || p.on !== this.key || (this.sitter && this.sitter !== p)) return;
    this.hop = null;
    this.sitter = p;
    p.perch = this.lift(p);
    p.x = this.x;
    p.y = this.y - p.perch;
    const mine = p === this.owner,
      { t } = this.world.odds;
    this.until = t + some(mine ? NEST.sits : NEST.visits) * 60;
    this.notice = t + some(NEST.notice);
    this.world.sounds.effect('rustle', { by: this.owner, x: this.x, loud: 0.7 });
    if (this.world.still) return;
    this.world.stirred = now();
  }
  async out(p, side = 0) {
    if (this.sitter !== p) return;
    const [a, b] = p.range(),
      far = this.half + p.half + 3 * this.u,
      fits = k => this.x + k * far >= a && this.x + k * far <= b,
      free = k => fits(k) && !this.world.crowded(p, this.x + k * far, p.ground),
      l = side ? [side, -side] : [p.dir, -p.dir],
      k = l.find(free) ?? l.find(fits) ?? l[0];
    this.sitter = null;
    this.hop = { p, into: false, inside: true, t0: now() };
    this.empty();
    await p.jump(p.ground, this.x + k * far, { high: 16 * this.u, seat: 0 });
  }
  /* what he does in there */
  rest(p) {
    const mine = p === this.owner && !this.world.still;
    if (mine) {
      const [id] = this.def.sits;
      p.loop(id, { at: p.pack.intro(id), laid: true });
    } else p.loop(p.pick('quiet'));
  }
  sit(p) {
    p.go(async () => {
      for (let n = 0; ; n++) {
        if (p === this.owner) {
          const id = this.def.sits[n % this.def.sits.length],
            round = (p.pack.anims[id] && p.pack.total(id, 2) - p.pack.total(id, 1)) / p.pack.fps(id);
          if (n || p.player.id !== id) p.loop(id, { at: p.pack.intro(id), laid: true });
          await p.wait(round * 1000 * (n % 2 ? 2 : 1));
        } else {
          p.loop(p.pick(['quiet', 'idle', 'asleep'][n % 3]));
          await p.wait(9000 + Math.random() * 9000);
        }
      }
    }, 'nest');
  }
  /* ---- building it, and taking it apart ---- */
  /* He builds it where he stands, or as near as there is room. False when it can't stay there. What he plays draws the nest itself;
     the moment he sits in it, it becomes this one */
  async build(p) {
    const w = this.world,
      { nest: d } = p.pack,
      s = p.ground;
    if (this.on || w.still || p.roof || !this.fits(p)) return false;
    let x = this.room(p.room(p.x), s);
    if (w.covers(p, x, s)) x = this.room(w.clear(p, s, x) ?? x, s);
    if (Math.abs(x - p.x) > 4) await p.walk(x);
    if (this.on) return false;
    const into = p.pack.intro(d.build);
    p.seen(d.build);
    p.player.play(d.build, { dir: p.dir, cycles: 0 });
    await p.each(() => {
      if (p.player.id !== d.build) return true;
      if (p.player.f < into) return false;
      this.lay(p, d.rim, p.x);
      this.sits(p);
      this.swap(p, true);
      return true;
    });
    return true;
  }
  /* sitting in it: he gets up and it goes back under his wing, the way it came */
  async packUp(p) {
    const { build } = this.def;
    p.loop(build, { at: p.pack.intro(build), laid: true });
    await p.wait(500);
    await p.each(() => {
      this.clear();
      p.player.opts = { ...p.player.opts, laid: false };
      p.player.finish(1);
      p.player.step(now());
      return true;
    });
    if (p.player.done) await p._(new Promise(ok => (p.player.done = ok)));
  }
  /* from beside it. Whoever sits in it comes down with it */
  async takeApart(p) {
    if (!this.on) return false;
    if (this.sitter === p) {
      await this.packUp(p);
      return true;
    }
    const d = this.def,
      far = d.gap * this.u,
      s = this.surface;
    if (p.key !== this.key) await p.jump(s, this.x + far * 2);
    const [a, b] = p.range(),
      side = [p.x < this.x ? -1 : 1, p.x < this.x ? 1 : -1].find(k => this.x + k * far >= a && this.x + k * far <= b);
    if (!side) return this.fade();
    await p.walk(this.x + side * far);
    if (!this.on) return false;
    p.x = this.x + side * far;
    p.dir = -side;
    p.seen(d.apart);
    const done = p.player.play(d.apart, { dir: p.dir, laid: true });
    await p.each(() => {
      const f = Math.max(0, p.player.f);
      if (!this.on || p.player.id !== d.apart) return true;
      if (f < d.flat) {
        this.high = Math.max(3, Math.round(d.torn(f)));
        if (this.sitter) this.sitter.perch = this.lift(this.sitter);
        this.show();
        return false;
      }
      this.clear();
      this.swap(p, false);
      return true;
    });
    await p._(done);
    return true;
  }
  /* He is taken away in the middle of building it, or of taking it apart: what there is of it stays where it is. hard: he doesn't
     even get to put the twigs away */
  dropped(p, hard) {
    const d = p.pack.nest,
      q = p.player;
    if (!d || this.on || q.opts.laid || this.world.still || p.roof || p.air || (q.id === d.build ? !hard : q.id !== d.apart))
      return;
    const f = q.opts.undo ? q.length - 1 - q.f : q.f,
      loop = p.pack.total(q.id, 2) - p.pack.total(q.id, 1),
      into = p.pack.intro(q.id),
      at = f < into || !(loop > 0) ? f : f < q.length - p.pack.outro(q.id) ? into : p.pack.total(q.id) - (q.length - f),
      left = d.left(q.id, at);
    if (left) this.lay(p, left.high, p.x + p.dir * left.ahead * p.cell);
  }
  /* ---- by itself, asked a few times a second. True: he has something to do ---- */
  thinks(p, t) {
    if (!this.on) return false;
    const w = this.world,
      { odds } = w,
      mine = p === this.owner,
      idle = !p.busy && p.status === 'idle';
    if (this.sitter === p) {
      if (idle) {
        this.sit(p);
        return true;
      }
      if (!['nest', 'sleep'].includes(p.busy) || w.still) return false;
      if (t - (this.checked || 0) > 1500) {
        this.checked = t;
        /* a button turned up behind it: that is no place for a nest */
        this.hides = w.covers(p, this.x, p.ground) ? (this.hides || 0) + 1 : 0;
        if (this.hides > 1) {
          this.hides = 0;
          p.go(() => (mine ? this.packUp(p) : this.out(p)), 'nest');
          return true;
        }
      }
      if (p.busy === 'sleep') return true;
      const { sleep } = w.settings;
      if (sleep && t - w.touched > sleep * 60000) {
        p.sleep();
        return true;
      }
      if (w.calm()) return true;
      /* an easter egg or something with the others: that is worth getting up for */
      const big = p === w.pets[0] && (odds.due('egg') || (w.pets.length > 1 && odds.due('scene')));
      if (odds.t > this.until || big)
        p.go(() => (mine && (odds.t > this.old || Math.random() < NEST.packs) ? this.packUp(p) : this.out(p)), 'nest');
      return true;
    }
    if (!idle || p.roof || w.calm() || w.still || this.hop || w.together.hush?.open || w.together.show(p)) return false;
    if (mine) {
      if (!this.reached(p)) return false;
      if (this.sitter) {
        if (odds.t < this.notice) return false;
        this.notice = odds.t + 15;
        w.together.prank('squatter', p);
        return !!p.busy;
      }
      const hides = t - (this.checked || 0) > 3000 && ((this.checked = t), !!w.control(this.x, this.y - 6 * this.u));
      if (odds.t < this.back && !hides) return false;
      p.go(async () => {
        if (hides || odds.t > this.old || Math.random() < NEST.undoes) await this.takeApart(p);
        else await this.enter(p);
      }, 'nest');
      return true;
    }
    /* warm, soft, and nobody in it */
    if (this.sitter || p.key !== this.key || odds.t < this.guest || this.high < this.def.rim) return false;
    this.guest = odds.t + some(NEST.empty) * 60;
    if (w.settings.wander === 'none' || w.covers(p, this.x, p.ground)) return false;
    p.go(() => this.enter(p), 'nest');
    return true;
  }
  /* he comes down on top of it: then he sits in it */
  under(p) {
    return (
      this.on && !this.sitter && !this.world.still && p.on === this.key && !p.roof && Math.abs(p.x - this.x) < this.half * 1.2
    );
  }
  async caught(p) {
    this.hop = { p, into: true, inside: false, t0: now() };
    await p.jump(this.surface, this.x, { high: 14 * this.u, seat: this.lift(p) });
  }
}

/* ---- somebody sits in it, and it isn't him ---- */
/* out of it with a swing, away from him */
const tossed = (g, away) =>
  g.do(async x => {
    await flung(x, away, 1.1);
    await x.act('failed', { rate: 1.4 });
    if (Math.abs(x.x - x.world.nest.x) < x.world.nest.half + x.half + 20 * x.world.unit) await yields(x, away);
    else x.loop(x.idle());
  }, 9000);
/* a few steps away from it, so that there is room for him, and looks at it from there */
const yields = async (x, away) => {
  const n = x.world.nest;
  if (n.sitter === x) await n.out(x, away);
  await x.walk(clamp(n.x + away * (n.half + x.half + 22 * x.world.unit), ...x.range()));
  face(x, n);
  x.loop(x.idle());
};
/* each gets the stage, him, the guest, and to which side of the nest he stands */
const TOOLS = {
  /* two warnings, and then he means it */
  sweep: async (s, p, g, side, hits) => {
    const n = s.world.nest;
    await s._(p.walk(n.x + side * 47 * s.u));
    face(p, n);
    g.do(x => (face(x, p), x.loop(x.pick('scared'))));
    const call = s.play('sweep');
    for (const [i, f] of hits.entries()) {
      await s._(until(p, () => p.player.f >= f || p.player.id !== 'sweep'));
      s.sound('thump', { x: n.x, loud: 0.5 + i * 0.2 });
      if (i < hits.length - 1) g.pet.wobble(0.35 + i * 0.2);
      else if (!s.firm) {
        const gone = tossed(g, -side);
        s.react('laugh');
        await s._(call);
        return s._(gone);
      }
    }
    await s._(call);
  },
  /* right into his ear */
  loud: async (s, p, g, side, hits) => {
    const n = s.world.nest;
    await s._(p.walk(n.x + side * 62 * s.u));
    face(p, n);
    g.do(x => (face(x, p), x.loop(x.idle())));
    const call = s.play('loud');
    for (const [i, f] of hits.entries()) {
      await s._(until(p, () => p.player.f >= f || p.player.id !== 'loud'));
      if (i < hits.length - 1) {
        g.pet.wobble(0.25 + i * 0.2);
        if (!i) g.do(x => x.loop(x.pick('scared')));
      } else {
        const gone = tossed(g, -side);
        s.react('ouch');
        await s._(call);
        return s._(gone);
      }
    }
  },
  /* he doesn't say anything. He doesn't have to */
  knife: async (s, p, g, side, hits) => {
    const n = s.world.nest;
    await s._(p.walk(n.x + side * (g.pet.half + 49 * s.u))); // the point stays clear of whoever it is
    face(p, n);
    g.do(x => (face(x, p), x.loop(x.idle())));
    const call = s.play('knife');
    await s._(until(p, () => p.player.f >= hits[0] || p.player.id !== 'knife'));
    g.do(x => x.loop(x.pick('scared')));
    s.react('ouch');
    await s._(until(p, () => p.player.f >= hits[1] || p.player.id !== 'knife'));
    s.says(g.pet, 'I was just leaving.');
    const gone = g.do(async x => {
      await x.wait(700);
      await n.out(x, -side);
      await x.stride(clamp(x.x - side * 90 * s.u, ...x.range()), x.pack.moves.flee || x.pack.moves.run || x.pack.moves.walk);
      face(x, p);
      x.loop(x.pick('scared'));
    }, 9000);
    await s._(call);
    await s._(gone);
  },
};
export const NESTS = {
  squatter: {
    lead: p => !!p.pack.nest,
    /* whoever is in it, also when he is asleep */
    pick: lead => {
      const { nest } = lead.world;
      return nest?.on && nest.owner === lead && nest.sitter && nest.sitter !== lead ? [nest.sitter] : null;
    },
    play: async (s, q) => {
      const p = s.pet,
        w = s.world,
        n = w.nest,
        d = p.pack.nest,
        u = s.u;
      if (n.on && n.owner !== p) return;
      let g = null;
      /* you want to see it now: he builds one, and doesn't look for a moment */
      if (!n.sitter || n.sitter === p) {
        [g] = s.invite(true, q);
        if (!g) return;
        g.do(async x => {
          if (x.key !== p.key) await x.jump(p.ground, x.x);
          x.loop(x.idle());
        });
        if (!n.on && !(await s._(n.build(p)))) return;
        await s.wait(900);
        const [a, b] = p.range(),
          k = q.x < n.x ? 1 : -1,
          room = d => (d > 0 ? b - n.x : n.x - a),
          off = room(k) > 80 * u ? k : room(-k) > room(k) ? -k : k;
        await s._(n.out(p, off));
        await s._(p.walk(clamp(n.x + off * 96 * u, a, b)));
        p.dir = off;
        p.loop(p.pick('quiet'));
        await s._(g.do(x => n.enter(x), 12000));
        if (n.sitter !== q) return;
        g.do(x => x.loop(x.pick('quiet')));
        await s.wait(1600);
      }
      if (p.key !== n.key) await s._(p.jump(n.surface, clamp(n.x + (p.x < n.x ? -1 : 1) * 100 * u, ...p.range(n.surface))));
      s.star = p; // what he swings goes in front of whoever is in there
      n.keeps = q;
      s.risks.push(() => {
        if (n.keeps === q) n.keeps = null;
      });
      /* he stands on the side he came from, unless there is no room to swing anything */
      const [a, b] = p.range(),
        d0 = p.x < n.x ? -1 : 1,
        side = n.x + d0 * 74 * u >= a && n.x + d0 * 74 * u <= b ? d0 : -d0,
        far = [n.x + side * (74 * u + p.half), n.x - side * 100 * u];
      face(p, n);
      if (!q.asleep) g ||= s.invite(true, q)[0]; // before the others make room, or it would do that too
      aside(s, Math.min(...far), Math.max(...far));
      await s._(p.glance('notice'));
      s.says(p, one(d.mine), 1800);
      await s.wait(900);
      await s._(p.walk(n.x + side * 64 * u, 'run'));
      face(p, n);
      g ||= s.invite(true, q)[0];
      if (!g || n.sitter !== q) return;
      await s._(shout(p));
      const kind = take(q),
        tools = Object.keys(d.tools).filter(k => k !== n.last),
        tool = one(tools);
      n.last = tool;
      if (kind === 'unmoved') await cushion(s, p, g, side);
      else if (kind === 'hide' && Math.random() < 0.5) await vanished(s, p, g, side);
      else if (Math.random() < NEST.spite) return spite(s, p, g, side);
      else {
        if (kind === 'stomp') await stomped(s, p, g, side);
        if (g.here && n.sitter === q) await TOOLS[tool](s, p, g, side, d.tools[tool]);
      }
      n.keeps = null;
      if (n.sitter === q && g.here) await s._(g.do(x => yields(x, -side)));
      if (!n.on || (n.sitter && n.sitter !== p)) return;
      w.count(p, 'squatter');
      if (await s._(n.enter(p))) {
        n.rest(p);
        s.says(p, one(d.back), 1800);
        await s.wait(2000);
      }
    },
  },
};
/* a heavy one doesn't like to be shouted at */
async function stomped(s, p, g, side) {
  const id = g.pet.pick('stomp'),
    ms = (g.pet.pack.total(id) / g.pet.pack.fps(id)) * 1000;
  let hit = false;
  p.loop(p.idle());
  g.do(async x => {
    face(x, p);
    x.loop(id);
    await x.wait(ms * 0.4);
    hit = true;
    if (!x.pack.quakes?.[id]) x.world.quake(x, Math.max(0.5, x.pack.heavy || 0));
    await x.wait(ms * 0.6);
    x.loop(x.idle());
  });
  await s._(until(p, () => hit, 3000));
  s.react('ouch');
  await s._(flung(p, side, 0.9));
  await s._(p.act('failed', { rate: 1.4 }));
}
/* nothing gets this one out. So he takes the seat above it */
async function cushion(s, p, g, side) {
  const n = s.world.nest,
    q = g.pet,
    d = p.pack.nest,
    calm = () => g.do(x => (face(x, p), x.loop(x.pick('unmoved'))));
  calm();
  s.firm = true;
  await TOOLS.sweep(s, p, { ...g, pet: q, do: calm }, side, d.tools.sweep);
  await s._(p.act('snubbed', { rate: 1.3 }));
  const { body } = q.pack,
    top = n.lift(q) + (body.back ?? (body.h - (body.over || 0)) * 0.86) * q.cell;
  await s._(p.walk(n.x + side * (n.half + p.half * 0.75)));
  await s._(p.jump(n.surface, n.x, { high: q.high + 10 * s.u, seat: top, on: q }));
  p.loop(p.pick('quiet'));
  s.says(p, one(d.top), 2200);
  s.react('laugh');
  await s.wait(5200);
  /* that is enough. It gets up, and he comes down where he wanted to be all along */
  s.says(q, '…', 900);
  await s.wait(900);
  n.keeps = null;
  const off = g.do(x => yields(x, -side));
  p.loop(p.pick('scared'));
  await s.wait(140);
  await s._(p.jump(n.surface, n.x, { high: 12 * s.u, seat: n.lift(p) }));
  await s._(off);
}
/* it looks as if nobody were in it any more */
async function vanished(s, p, g, side) {
  const n = s.world.nest,
    q = g.pet,
    id = q.pick('hide');
  let there = false;
  g.do(async x => {
    there = true;
    await x.play(id);
    x.loop(x.idle());
  }, 14000);
  await s._(until(p, () => there, 2000));
  await s.wait(600);
  p.loop(p.pick('thinking'));
  await s.wait(1500);
  s.says(p, 'Hm. Nobody.', 1200);
  await s._(p.walk(n.x + side * (n.half + p.half * 0.75)));
  await s._(p.jump(n.surface, n.x, { high: 40 * s.u, seat: n.lift(q) + q.pack.body.h * q.cell * 0.5, on: q }));
  s.sound('squeak', { by: q, x: q.x });
  s.react('laugh');
  g.do(x => x.act('tickle', { rate: 1.2 }));
  await s._(flung(p, side, 1));
  await s._(p.act('scared', { rate: 1.3 }));
  n.keeps = null;
  await s._(g.do(x => yields(x, -side)));
}
/* if he can't have it, nobody can */
async function spite(s, p, g, side) {
  const n = s.world.nest;
  s.says(p, one(p.pack.nest.spite), 1800);
  g.do(x => (face(x, p), x.loop(x.pick('scared'))));
  await s.wait(700);
  await s._(p.walk(n.x + side * (p.pack.nest.gap + 4) * s.u));
  const apart = n.takeApart(p);
  /* the second pull, and there is nothing left to sit in */
  g.do(async x => {
    await until(p, () => p.player.id === p.pack.nest.apart && p.player.f >= 24, 3000);
    n.keeps = null;
    await n.out(x, -side);
    face(x, p);
    x.loop(x.pick('scared'));
  });
  await s._(apart);
  g.do(async x => {
    await x.act('failed', { rate: 1.3 });
    await x.walk(x.room(x.x - side * 60 * s.u));
  });
  s.react('laugh');
  await s._(p.act('done'));
}

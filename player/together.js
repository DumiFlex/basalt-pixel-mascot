/* What they do with each other: scenes for everybody, running from something that rolls, and other people's things.
   Any number of mascots can take part; a pack only has states for it (scared, faint, revive, party, hero), nothing here
   knows who is who. */
import { clamp, isWinter, one } from './rules.js';
import { ease, hill, now } from './util.js';
import { Scene } from './scene.js';
import { PRANKS, Ice } from './pranks.js';

const COLOURS = ['#ff5f6d', '#ffd45e', '#5fd0c0', '#c39bff', '#7fd46a', '#6cc4ec'];
const rnd = (a, b) => a + Math.random() * (b - a);
/* a costume comes and goes in a cloud */
const poof = (s, p) => {
  if (!p.pack.costume) return;
  for (let i = 0; i < 12; i++)
    s.bit(p.x + rnd(-1, 1) * p.half, p.y - rnd(0.1, 1) * p.high, {
      color: one(['#ffffff', '#cfc8d4', '#a59fae']),
      size: rnd(4, 8) * s.u,
      to: [[rnd(-14, 14) * s.u, rnd(-16, -4) * s.u, 0]],
      ms: rnd(350, 650),
    });
};
/* what one of them is doing that nobody pulls it out of */
const BUSY = ['held', 'drop', 'thrown', 'secret', 'moment', 'group', 'danger', 'play'];

/* Somebody who takes part. It does what it is told, one thing after another, until it is let go. One you pick up or tap
   leaves, and nobody waits for it. */
class Guest {
  constructor(pet, lead) {
    this.pet = pet;
    this.list = [];
    pet.go(async () => {
      pet.cast = lead;
      this.run = pet.run;
      this.ready?.();
      while (!this.over) {
        const fn = this.list.shift();
        if (fn) await fn(pet);
        else await pet.wait(60);
      }
      await pet.back();
      if (pet.status === 'idle') await pet.walk(pet.free(pet.homeX()));
    }, 'group');
  }
  get here() {
    return !this.pet.dead && (this.run === undefined || this.run === this.pet.run);
  }
  /* resolves when it is done, has left, or takes too long */
  do(fn, most = 9000) {
    const t0 = now();
    let done = false;
    this.list.push(async p => {
      await fn(p);
      done = true;
    });
    return new Promise(ok => {
      const look = () => (done || !this.here || now() - t0 > most ? ok() : setTimeout(look, 50));
      look();
    });
  }
  free() {
    this.over = true;
  }
}

/* ---- scenes for everybody. s is the stage of the one who starts it, l the others ---- */
export const GROUP = {
  party: async (s, l) => {
    const all = [s.pet, ...l.map(g => g.pet)];
    s.every(430, () => {
      const p = one(all);
      s.burst(p.x + rnd(-60, 60), p.y - p.high - rnd(10, 90), COLOURS, 14, 60, s.u * 2);
    });
    const kids = [-1, 1].map(k => {
      const at = k < 0 ? Math.min(...all.map(p => p.x - p.half)) : Math.max(...all.map(p => p.x + p.half));
      return s.little({ x: s.inside(at + k * 14 * s.u) });
    });
    for (const k of kids) k.rise().then(() => k.alive && k.set('happy'));
    s.every(700, () => {
      const k = one(kids);
      if (k.alive && !k.moves.length) k.hop();
    });
    for (const g of l) g.do(p => p.loop(p.pick('party')));
    s.set(s.pet.pick('party'));
    await s.wait(7500);
    for (const p of all) s.world.count(p, 'party');
  },
  heroes: async (s, l) => {
    const all = [s.pet, ...l.map(g => g.pet)].sort((a, b) => a.x - b.x),
      mid = s.pet.x;
    for (const p of all) p.dir = p.x > mid ? -1 : 1;
    s.shade(0.35);
    const each = all.map(async (p, i) => {
      await s.wait(i * 260);
      const g = l.find(q => q.pet === p);
      const show = async q => {
        poof(s, q);
        q.costume(q.pack.costume);
        await q.act('hero');
        poof(s, q);
        q.costume();
      };
      await (g ? g.do(show, 12000) : s._(show(p)));
    });
    await s.all(each);
    s.shade(0);
    for (const p of all) s.world.count(p, 'heroes');
  },
  race: async (s, l) => {
    const p0 = s.pet,
      { x0, x1 } = s.ground,
      left = p0.x - x0 > x1 - p0.x,
      all = [p0, ...l.map(g => g.pet)],
      start = (p, i) => (left ? p.range()[1] - i * p.half * 1.2 : p.range()[0] + i * p.half * 1.2);
    const tell = (p, fn) => {
      const g = l.find(q => q.pet === p);
      return g ? g.do(fn, 15000) : s._(fn(p));
    };
    await s.all(
      all.map((p, i) =>
        tell(p, async q => {
          await q.walk(start(q, i), 'run');
          q.dir = left ? -1 : 1;
          q.loop(q.idle());
        }),
      ),
    );
    for (const n of ['3', '2', '1']) {
      s.bit((x0 + x1) / 2, s.ground.y - p0.high * 1.4, {
        text: n,
        color: '#ffd45e',
        size: 34,
        to: [
          [0, -8, 1],
          [0, -26, 0],
        ],
        ms: 700,
      });
      await s.wait(600);
    }
    let first = null;
    await s.all(
      all.map(p =>
        tell(p, async q => {
          const m = q.pack.moves.run || q.pack.moves.walk,
            speed = m.speed * q.pack.fps(m.id) * (m.rate || 1);
          /* everybody has a chance, however short the legs */
          await q.stride(q.range()[left ? 0 : 1], { ...m, rate: ((m.rate || 1) * rnd(62, 82)) / speed });
          q.dir = left ? 1 : -1;
          if (!first) {
            first = q;
            s.burst(q.x, q.y - q.high, COLOURS, 22, 80, s.u * 2);
            q.loop(q.pick('party'));
          } else q.loop(q.idle());
        }),
      ),
    );
    await s.wait(2200);
    if (first) s.world.count(first, 'won');
  },
  snow: async (s, l) => {
    const all = [s.pet, ...l.map(g => g.pet)],
      tell = (p, fn) => {
        const g = l.find(q => q.pet === p);
        if (g) g.do(fn);
        else fn(p);
      };
    for (let i = 0; i < 9; i++) {
      const p = all[i % all.length],
        q = one(all.filter(x => x !== p)),
        d = Math.sign(q.x - p.x) || 1,
        a = [p.x + d * p.half * 0.7, p.y - p.high * 0.55],
        b = [q.x + rnd(-8, 8), q.y - q.pack.body.h * q.cell * rnd(0.4, 0.8)];
      tell(p, x => {
        x.dir = d;
        x.loop(x.pick('kick'));
      });
      await s.wait(260);
      s.bit(...a, {
        color: '#f3f6ff',
        size: 5 * s.u,
        ms: 460,
        to: Array.from({ length: 8 }, (_, k) => {
          const t = (k + 1) / 8;
          return [(b[0] - a[0]) * t, (b[1] - a[1]) * t - 60 * hill(t)];
        }),
      });
      await s.wait(460);
      s.burst(...b, ['#fff', '#dbe8f4'], 9, 36, 2 * s.u);
      const x0 = q.x;
      tell(q, x => {
        x.dir = -d;
        x.loop(x.pick(i > 5 ? 'tickle' : 'scared'));
        x.over(160, t => {
          x.x = clamp(x0 + d * 5 * s.u * t, ...x.range());
        });
      });
      await s.wait(320);
    }
    for (const g of l) g.do(p => p.loop(p.pick('tickle')));
    await s.play(s.pet.pick('tickle'));
  },
};

export class Together {
  constructor(world) {
    this.world = world;
    this.dangers = new Set();
    this.ice = new Ice(world);
  }
  /* who could join in. asked: you want it now, so whatever they do can wait */
  others(lead, asked = false) {
    const w = this.world;
    return w.pets.filter(
      p =>
        p !== lead &&
        !p.held &&
        !p.air &&
        !p.silent &&
        p.status === 'idle' &&
        w.standing(p).some(s => s.key === lead.key) &&
        (asked ? !['held', 'drop', 'thrown'].includes(p.busy) : !BUSY.includes(p.busy) && !p.asleep && p.key === lead.key),
    );
  }
  /* the scenes that make sense right now */
  get choices() {
    const s = this.world.settings;
    return Object.keys(GROUP).filter(k => k !== 'snow' || (s.season && isWinter(new Date())));
  }
  /* by itself, now and then */
  any(lead) {
    if (!this.others(lead).length) return;
    /* what it is like: the one who has something in mind mostly does that */
    const own = Object.entries(lead.pack.pranks || {}).filter(([id]) => id !== 'wake' && this.ready(id, lead));
    if (own.length && Math.random() < 0.6) {
      let n = Math.random() * own.reduce((sum, [, k]) => sum + k, 0);
      this.play(own.find(([, k]) => (n -= k) < 0)?.[0] || own[0][0], lead);
    } else if (Math.random() < 0.15 && this.ready('ice', lead)) this.play('ice', lead);
    else if (Math.random() < 0.5) this.world.meet();
    else this.play(one(this.choices), lead);
  }
  /* Somebody dozed off next to one who can't leave that alone. Not all the time: a nap has to be possible */
  rouse(lead) {
    if (!lead.pack.pranks?.wake || now() - (this.roused || -1e9) < 200000 || !this.ready('wake', lead)) return false;
    this.roused = now();
    if (Math.random() < 0.6) this.play('wake', lead);
    return lead.busy === 'group';
  }
  /* can this one happen now? With no lead: is there anybody who could start it? */
  ready(id, lead, asked = false) {
    const make = PRANKS[id];
    if (!make) return !!GROUP[id] && !!lead && this.others(lead, asked).length > 0;
    const l = lead ? [lead] : this.world.pets;
    return l.some(p => !p.held && make.lead(p) && this.partners(id, p, asked).length > 0);
  }
  /* do these mascots have what it takes for it? For a button, whatever they are doing now */
  possible(id, ids) {
    const make = PRANKS[id],
      l = this.world.packs.filter(p => ids.includes(p.id)).map(pack => ({ pack }));
    return l.some(p => make.lead(p) && l.some(q => q !== p && (!make.with || make.with(q))));
  }
  partners(id, lead, asked) {
    const make = PRANKS[id];
    return (make.sleepers && !asked ? this.asleep(lead) : this.others(lead, asked)).filter(p => !make.with || make.with(p));
  }
  asleep(lead) {
    return this.world.pets.filter(p => p !== lead && p.asleep && !p.roof && !p.held && p.key === lead.key);
  }
  play(id, lead, asked = false) {
    if (PRANKS[id]) return this.prank(id, lead, asked);
    if (!GROUP[id] || this.world.still || !lead) return;
    lead.go(async () => {
      await lead.down();
      lead.cast = lead;
      const s = (lead.scene = new Scene(lead)),
        l = s.invite(asked);
      if (!l.length) return;
      await s.gather(l);
      await s._(GROUP[id](s, l));
    }, 'group');
  }
  /* one of the scenes in pranks.js: somebody has something in mind with somebody else */
  prank(id, lead, asked = false) {
    lead ||= one(this.world.pets.filter(p => this.ready(id, p, asked)));
    if (!lead || this.world.still || !this.ready(id, lead, asked)) return;
    lead.go(async () => {
      await lead.down();
      lead.cast = lead;
      await this.act(id, (lead.scene = new Scene(lead)), asked);
    }, 'group');
  }
  async act(id, s, asked) {
    const make = PRANKS[id],
      l = this.partners(id, s.pet, asked);
    if (!l.length) return;
    await s._(make.play(s, make.several ? s.invite(asked) : one(l)));
  }
  guests(lead, asked, only) {
    return this.others(lead, asked)
      .filter(p => !only || p === only)
      .map(p => new Guest(p, lead));
  }
  /* side by side around the middle of where they are, in the order they stand in. free: room to keep at the lead's right */
  async gather(stage, guests, free = 0) {
    const lead = stage.pet,
      s = lead.ground,
      all = [lead, ...guests.map(g => g.pet)].sort((a, b) => a.x - b.x),
      wide = all.reduce((n, p) => n + p.half * 2.7, free),
      k = Math.min(1, (s.x1 - s.x0) / wide);
    let x = clamp(lead.x - (wide * k) / 2, s.x0, Math.max(s.x0, s.x1 - wide * k));
    const spots = new Map();
    for (const p of all) {
      spots.set(p, x + p.half * 1.35 * k);
      x += (p.half * 2.7 + (p === lead ? free : 0)) * k;
    }
    const mid = (s.x0 + s.x1) / 2,
      go = async p => {
        const to = spots.get(p);
        if (p.key !== s.key) await p.jump(s, to);
        else await p.walk(to, 'run');
        p.dir = p === lead ? (to > mid ? -1 : 1) : to > spots.get(lead) ? -1 : 1;
        p.loop(p.idle());
      };
    await stage.all([go(lead), ...guests.map(g => g.do(go))]);
  }

  /* ---- something that rolls ----
     x() says where its middle is, half how wide. Everybody in its way sees it coming, runs, and jumps over it at the last
     moment. Now and then somebody is too slow. */
  danger({ from, surface, x, half, luck = 0.35 }) {
    const h = { from, surface, at: x, half, luck, x: x(), v: 0, dir: 0, on: true, t: now(), seen: new Set() };
    this.dangers.add(h);
    return () => {
      h.on = false;
      this.dangers.delete(h);
    };
  }
  step(t) {
    const w = this.world;
    this.ice.step(t);
    for (const h of this.dangers) {
      const x = h.at(),
        dt = (t - h.t) / 1000;
      if (!Number.isFinite(x) || dt <= 0) continue;
      h.v = h.v * 0.7 + (0.3 * (x - h.x)) / dt;
      h.x = x;
      h.t = t;
      if (Math.abs(h.v) < 30) continue;
      h.dir = Math.sign(h.v);
      for (const l of w.littles)
        if (!l.lift && !l.leaving && !h.seen.has(l) && Math.abs(l.x - x) < h.half * 1.6 && !l.scene) {
          h.seen.add(l);
          l.hop(h.half * 2.2);
        }
      for (const q of w.things.set)
        if (q.surface === h.surface && !h.seen.has(q) && Math.abs(q.x - x) < h.half) {
          h.seen.add(q); // whatever lies in its way flies off
          w.things.kick(q, h.dir * rnd(120, 420), rnd(380, 620));
        }
      for (const p of w.pets) {
        const far = (p.x - x) * h.dir - h.half - p.half;
        if (p === h.from || h.seen.has(p) || p.key !== h.surface || p.roof || p.held || p.air || p.silent) continue;
        if (far < -h.half || ['held', 'drop', 'thrown', 'secret', 'group'].includes(p.busy)) continue;
        h.seen.add(p);
        p.go(async () => {
          await this.dodge(p, h);
          await p.back();
        }, 'danger');
      }
    }
  }
  async dodge(p, h) {
    const u = this.world.unit,
      P = p.pack,
      far = () => (p.x - h.x) * h.dir - h.half - p.half * 0.8,
      close = () => !h.on || far() < Math.max(6 * u, Math.abs(h.v) * 0.12);
    p.hush();
    p.dir = -h.dir;
    p.loop(p.pick('scared'));
    const nerve = rnd(50, 130) * u;
    await p.every(() => !h.on || far() < nerve);
    if (h.on) {
      const m = P.moves.flee || P.moves.run || P.moves.walk,
        end = () => p.range()[h.dir > 0 ? 1 : 0];
      if (Math.abs(end() - p.x) > 12) {
        p.dir = h.dir;
        p.loop(m.id, { rate: m.rate });
        await p.each(n => {
          const left = end() - p.x;
          p.x += Math.sign(left) * Math.min(Math.abs(left), m.speed * p.cell * Math.min(n, 4));
          return close() || Math.abs(end() - p.x) < 1;
        });
        if (!close()) {
          p.dir = -h.dir;
          p.loop(p.pick('scared'));
        }
      }
      await p.every(close);
    }
    if (!h.on) return;
    if (Math.random() < h.luck) {
      await this.bowl(p, h.dir);
      return;
    }
    await this.over(p, h);
    p.dir = h.dir;
    await p.act('meet');
  }
  /* up, and down again once it has passed */
  async over(p, h) {
    const u = this.world.unit,
      y = p.y,
      ms = clamp((((h.half + p.half) * 2) / Math.max(120, Math.abs(h.v))) * 1000 + 200, 520, 1300),
      high = h.half * 2 + 16 * u,
      key = p.key;
    p.air = true;
    p.on = '';
    p.loop(p.flies ? p.pack.moves.fly.id : p.pick('air'));
    await p.over(ms, t => {
      p.y = y - high * Math.min(1, hill(t) * 1.25);
    });
    p.land(this.world.surface(key) || p.fallback(), p.x);
    await p.act('land', { rate: 1.5 });
  }
  /* knocked out for a moment. Nobody gets hurt */
  async bowl(p, dir) {
    const u = this.world.unit,
      x0 = p.x,
      flat = p.pack.states.flat && Math.random() < 0.5;
    p.dir = -dir;
    if (!flat)
      p.over(520, t => {
        p.x = clamp(x0 + dir * 34 * u * ease(t), ...p.range());
      });
    await p.act(flat ? 'flat' : p.pack.states.faint ? 'faint' : 'failed');
    this.world.count(p, 'bowled');
    if (flat || !p.pack.states.faint) return;
    await p.wait(rnd(700, 1800));
    await p.act('revive');
  }

  /* ---- things that somebody else brought ---- */
  fiddle(p, t) {
    if (!t.live || t.by) return;
    const w = this.world,
      owner = t.pet,
      free = q =>
        !q.dead &&
        !BUSY.includes(q.busy) &&
        !q.asleep &&
        !q.held &&
        !q.air &&
        !q.roof &&
        q.status === 'idle' &&
        q.key === t.surface;
    p.go(async () => {
      const s = w.surface(t.surface);
      await p.down();
      if (s && p.key !== s.key) await p.jump(s);
      const side = p.x < t.x ? -1 : 1;
      await p.walk(t.x + side * (p.half + 4 * w.unit));
      if (!t.live || t.by) return;
      p.dir = t.x > p.x ? 1 : -1;
      if (Math.random() < (p.pack.steals ?? 0.3)) await this.steal(p, t, owner, free);
      else {
        /* kicked over to whoever brought it, who may then do something with it */
        const to = free(owner) && owner !== p ? Math.sign(owner.x - t.x) || p.dir : p.dir;
        if (to !== p.dir) {
          await p.walk(t.x - to * (p.half + 4 * w.unit));
          p.dir = to;
        }
        if (!t.live) return;
        const kick = p.act('kick', { rate: 1.4 });
        await p.wait(220);
        const far = owner !== p && owner.key === t.surface ? Math.abs(owner.x - t.x) : rnd(80, 200);
        w.things.kick(t, to * clamp(far * 1.5, 120, 620), rnd(380, 520));
        await kick;
        if (owner !== p && free(owner) && t.live) owner.use(t);
      }
    });
  }
  /* off with it; whoever brought it runs after, and gets it back */
  async steal(p, t, owner, free) {
    const w = this.world,
      [a, b] = p.range(),
      to = p.x - a > b - p.x ? a : b,
      chased = owner !== p && free(owner);
    t.by = p;
    w.things.set.delete(t); // so it isn't the first to be tidied away
    w.things.set.add(t);
    p.hush();
    let caught = false;
    if (chased)
      owner.go(async () => {
        owner.dir = Math.sign(p.x - owner.x) || 1;
        await owner.act('scared', { rate: 1.5 });
        const m = owner.pack.moves.run || owner.pack.moves.walk;
        owner.loop(m.id, { rate: (m.rate || 1) * 1.25 });
        await owner.each(n => {
          const d = p.x - owner.x,
            gap = (owner.half + p.half) * 0.9;
          owner.dir = Math.sign(d) || 1;
          if (Math.abs(d) <= gap || t.by !== p) return true;
          owner.x = clamp(
            owner.x + owner.dir * Math.min(Math.abs(d) - gap, m.speed * owner.cell * 1.25 * Math.min(n, 4)),
            ...owner.range(),
          );
          return owner.x === owner.range()[owner.dir > 0 ? 1 : 0]; // no further that way
        });
        caught = true;
        await owner.wait(500);
        if (t.live) owner.use(t);
      });
    const m = p.pack.moves.sneak || p.pack.moves.walk;
    await p.stride(to, chased ? p.pack.moves.run || m : m);
    for (let i = 0; chased && i < 40 && !caught; i++) await p.wait(100);
    this.put(t);
    await p.act(caught ? 'scared' : 'tickle');
  }
  put(t) {
    const p = t.by;
    if (!p) return;
    t.by = null;
    t.surface = p.shelf().key;
    /* it falls from where it was carried */
    t.x = p.x + p.dir * p.reach * 0.75;
    t.alt = Math.max(1, p.pack.body.h * p.cell * 0.38 - (t.h * this.world.unit) / 2);
    t.v = 0;
  }
}

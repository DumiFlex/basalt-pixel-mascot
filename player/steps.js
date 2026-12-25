/* Plays the lists of steps of a custom mascot on a stage (scene.js). What a step can be is in format.js; what comes in here has
   been through its check.

   runner({ id, pics, mixed, has }) gives run(stage, steps, me, them) and run.ok(conditions, pet, them)
     me    who the steps are about: a pet, or a guest when somebody else started the scene. The one on stage without it
     them  the other one: a pet, a guest, or a list of guests */
import { SEASONS, clamp, has as wears, one } from './rules.js';
import { hill, lerp, now } from './util.js';
import { Little } from './little.js';

const LONGEST = 45000,
  GROUND = 4;
export function runner({ pics, mixed, has }) {
  const ok = (is, pet, them) => {
    const w = pet.world,
      s = pet.ground,
      d = new Date(),
      other = Array.isArray(them) ? them[0] : them,
      q = other?.pet || other;
    if (!is) return true;
    if (is.level && pet.level < is.level) return false;
    if (is.wears && !wears(pet.wears, [is.wears])) return false;
    if (is.here && !w.pets.some(p => p.id === is.here && p !== pet && !p.gone)) return false;
    if (is.mood) {
      const tie = q ? w.together.tie(pet.id, q.id) || 'neither' : '';
      if (tie !== is.mood) return false;
    }
    if (is.hour) {
      const [a, b] = is.hour,
        h = d.getHours();
      if (a <= b ? h < a || h >= b : h < a && h >= b) return false;
    }
    if (is.season && !SEASONS[is.season].is(d)) return false;
    if (is.room && (pet.dir > 0 ? s.x1 - pet.x : pet.x - s.x0) - pet.half < is.room * w.unit) return false;
    return is.chance === undefined || Math.random() < is.chance;
  };

  async function run(s, steps, me, them) {
    const guest = g => (g?.pet ? g : null),
      mine = { pet: guest(me)?.pet || me || s.pet, guest: guest(me) },
      others = (Array.isArray(them) ? them : them ? [them] : []).map(g => ({ pet: guest(g)?.pet || g, guest: guest(g) })),
      starts = new Map([mine, ...others].map(a => [a, a.pet.x])),
      end = now() + LONGEST,
      u = s.u;
    /* tells one of them what to do, and goes on when that is done or somebody picked it up */
    const tell = (a, fn) => (a.guest ? s._(a.guest.do(fn, 15000)) : a.pet === s.pet ? s._(fn(a.pet)) : s._());
    const each = (x, fn) =>
      x.who === 'them' ? s.all(others.map((a, i) => tell(a, p => fn(p, a, i)))) : tell(mine, p => fn(p, mine, 0));
    /* the one it is about on the other side: the nearest of them, or your mascot */
    const facing = a =>
      a === mine ? [...others].sort((p, q) => Math.abs(p.pet.x - a.pet.x) - Math.abs(q.pet.x - a.pet.x))[0]?.pet : mine.pet;
    const spot = (to, a, i = 0) => {
      const p = a.pet,
        [x0, x1] = p.range();
      if (typeof to === 'number') return p.x + p.dir * to * u;
      if (to === 'left') return x0;
      if (to === 'right') return x1;
      if (to === 'middle') return (x0 + x1) / 2;
      if (to === 'start') return starts.get(a);
      const q = /them$/.test(to) ? facing(a) : mine.pet;
      if (!q) return p.x;
      if (to.startsWith('on-')) return q.x;
      const side = (p.x < q.x ? -1 : 1) * (to.startsWith('past-') ? -1 : 1) * (i % 2 ? -1 : 1),
        gap = (p.half + q.half) * 0.95 + (i >> 1) * p.half * 1.8,
        x = q.x + side * gap;
      /* no room on that side: the other one */
      return x < x0 - 2 || x > x1 + 2 ? clamp(q.x - side * gap, x0, x1) : x;
    };
    /* everything on the ground starts there: whoever stands on somebody's head hops off first */
    const down = async p => {
      if (p.air) await p.fall(0, 0, p.hopped || null);
      if (p.gone) await p.rise();
    };
    const look = (p, x) => {
      if (Math.abs(x - p.x) > 4) p.dir = x > p.x ? 1 : -1;
    };
    const anim = (x, p, a) => {
      const own = a === mine && has(x.what),
        id = own
          ? x.what
          : p.pack.anims[x.what] && !p.pack.states[x.what] && a !== mine
            ? x.what
            : p.pick(p.pack.states[x.what] ? x.what : x.or || 'moment');
      return x.move && a === mine ? mixed(own ? x.what : id, x.move) : id;
    };
    const leap = async (x, p, a, i) => {
      const on = typeof x.to === 'string' && x.to.startsWith('on-'),
        key = p.on || p.hopped || p.key,
        from = [p.x, p.y],
        q = on && (x.to === 'on-me' ? mine.pet : facing(a)),
        high = (x.high || 26) * u;
      const to = x.to === undefined ? p.x : clamp(spot(x.to, a, i), ...p.range(p.world.surface(key) || p.ground)),
        floor = p.world.surface(key)?.y ?? p.ground.y,
        y = q ? q.y - (q.pack.body.h - (q.pack.body.over || 0)) * q.cell * 0.9 : x.to === undefined ? p.y : floor,
        air = p.air && x.to === undefined;
      await p.away();
      look(p, to);
      p.air = true;
      p.on = '';
      p.hopped = key;
      p.jumps = p.pick('air'); // it means to: no scream
      p.loop(p.jumps);
      p.world.sounds.cue(p, 'hop');
      await p.over(clamp(240 + Math.sqrt(high) * 34, 320, 900), t => {
        p.x = lerp(from[0], to, t);
        p.y = lerp(from[1], y, t) - high * hill(t);
      });
      if (q || air) {
        p.loop(p.pick('quiet'));
        return;
      }
      p.land(p.world.surface(key) || p.fallback(), to);
      await p.touch();
    };
    const from = (p, where) => {
      const h = p.pack.body.h * p.cell;
      return where === 'head'
        ? [p.x, p.y - h]
        : where === 'feet'
          ? [p.x, p.y - GROUND]
          : where === 'front'
            ? [p.x + p.dir * p.reach, p.y - h * 0.4]
            : [p.x, p.y - h * 0.5];
    };
    const DO = {
      wait: x => s.wait(x.ms),
      play: x =>
        each(x, async (p, a) => {
          if (p.gone) await p.rise();
          for (let i = 0; i < (x.times || 1); i++) await p.play(anim(x, p, a), { rate: x.rate || 1 });
        }),
      keep: x =>
        each(x, async (p, a) => {
          await p.away();
          p.loop(anim(x, p, a), { rate: x.rate || 1 });
        }),
      walk: x =>
        each(x, async (p, a, i) => {
          await down(p);
          await p.walk(spot(x.to, a, i), 'walk');
          p.rest();
        }),
      run: x =>
        each(x, async (p, a, i) => {
          await down(p);
          await p.walk(spot(x.to, a, i), 'run');
          p.rest();
        }),
      jump: x => each(x, (p, a, i) => leap(x, p, a, i)),
      fly: x =>
        each(x, async (p, a, i) => {
          if (!p.flies || String(x.to).startsWith('on-')) return leap({ ...x, high: 60 }, p, a, i);
          const key = p.on || p.hopped || p.key,
            to = clamp(spot(x.to, a, i), ...p.range(p.world.surface(key) || p.ground));
          await p.flap(to, (p.world.surface(key) || p.ground).y);
          p.land(p.world.surface(key) || p.fallback(), to);
          await p.touch();
        }),
      leave: x => each(x, async p => (p.gone ? undefined : (await down(p), p.duck()))),
      return: x => each(x, p => (p.gone ? p.rise() : undefined)),
      turn: x =>
        each(x, (p, a) => {
          if (x.to === 'round') p.dir = -p.dir;
          else if (x.to === 'left' || x.to === 'right') p.dir = x.to === 'left' ? -1 : 1;
          else {
            const q = x.to === 'me' ? mine.pet : facing(a);
            if (q) look(p, q.x);
          }
        }),
      say: x => {
        const say = p => p.say(Array.isArray(x.text) ? one(x.text) : x.text, null, x.ms || 2600);
        for (const a of x.who === 'them' ? others.slice(0, 1) : [mine]) say(a.pet);
        return s._();
      },
      burst: x => {
        for (const a of x.who === 'them' ? others : [mine])
          s.burst(...from(a.pet, x.from || 'middle'), x.colours, x.count || 16, (x.far || 45) * u, 2 * u);
        return s._();
      },
      throw: async x => {
        const pic = pics[x.picture];
        await s.all(
          (x.who === 'them' ? others : [mine]).map(async a => {
            for (let i = 0; i < (x.count || 1); i++) {
              const p = a.pet,
                q = x.at === 'them' ? facing(a) : x.at === 'me' ? mine.pet : null;
              if (q) look(p, q.x);
              const [x0, y0] = from(p, 'front'),
                far = 90 * u,
                [x1, y1] = q
                  ? from(q, 'middle')
                  : x.at === 'up'
                    ? [p.x, p.y - p.high - far]
                    : [clamp(p.x + p.dir * far * 1.6, 8, s.w - 8), p.y];
              tell(a, z => z.play(z.pick('kick'), { rate: 1.6 }));
              await s.wait(200);
              const it = s.prop(pic, x0, y0);
              await fly(480, t =>
                it.at(lerp(x0, x1, t), lerp(y0, y1, t) - (x.at === 'up' ? 0 : 46 * u * hill(t)) + (it.h / 2) * (q ? 1 : 0)),
              );
              if (x.at === 'ahead' || !x.at) s.wait(700).then(() => it.down());
              else it.away(120);
            }
          }),
        );
      },
      show: x => {
        for (const a of x.who === 'them' ? others : [mine]) {
          const p = a.pet,
            g = p.world.surface(p.on) || p.ground,
            side = x.at === 'behind' ? -1 : 1,
            px =
              x.at === 'left'
                ? g.x0 + 24 * u
                : x.at === 'right'
                  ? g.x1 - 24 * u
                  : x.at === 'middle'
                    ? (g.x0 + g.x1) / 2
                    : x.at === 'front' || x.at === 'behind'
                      ? p.x + p.dir * side * (p.reach + 6 * u)
                      : p.x,
            it = s.prop(pics[x.picture], px, x.at === 'above' ? p.y - p.high - 6 * u : p.air ? p.y : g.y);
          const lies = x.at !== 'above' && !p.air;
          if (lies) it.up();
          if (x.ms) setTimeout(() => (lies ? it.down() : it.away()), s.still ? 300 : x.ms);
        }
        return s._();
      },
      sound: x => {
        const by = x.who === 'them' ? others[0]?.pet : mine.pet;
        if (by) s.world.sounds.effect(x.what, { by, loud: x.loud ?? 0.8, pitch: x.pitch });
        return s._();
      },
      shake: x => {
        s.shake(x.force ? x.force * 1.5 : 5);
        return s._();
      },
      dark: x => {
        s.shade(x.how);
        return s._();
      },
      grow: x =>
        each(x, p => {
          const a = p.size;
          return p.over(x.ms ?? 400, t => {
            p.size = lerp(a, x.size, t * t * (3 - 2 * t));
          });
        }),
      little: async x => {
        const p = mine.pet,
          n = x.count || 1,
          l = Array.from({ length: n }, (_, i) => {
            const side = i % 2 ? -1 : 1,
              q = new Little(s.world, p, {
                surface: p.key,
                look: s.world.nextLook(),
                x: clamp(p.x + side * (p.half + (14 + 18 * (i >> 1)) * u), ...p.range()),
              });
            s.extras.add(q);
            q.onclick = () => q.set('happy', {}, 1);
            return q;
          });
        await s.all(l.map(q => q.rise()));
        for (const q of l) q.set(x.act || 'happy');
        await s.wait(x.ms || 3000);
        for (const q of l) if (q.alive) q.leave();
      },
      everybody: x => s.everybody(x.what),
      repeat: async x => {
        for (let i = 0; i < x.times; i++) await go(x.steps);
      },
      all: x => s.all(x.steps.map(y => go([y]))),
      'one-of': x => go(one(x.lists)),
      if: x => (ok(x.is, mine.pet, others[0]?.pet) ? go(x.then) : go(x.else || [])),
    };
    const fly = (ms, fn) =>
      s._(
        new Promise(done => {
          const t0 = now();
          s.tick(t => {
            const k = s.still ? 1 : clamp((t - t0) / ms, 0, 1);
            fn(k);
            if (k < 1) return true;
            done();
            return false;
          });
        }),
      );
    const go = async l => {
      for (const x of l) {
        if (now() > end) return;
        await s._(DO[x.do](x));
      }
    };
    await s._(Promise.race([go(steps), s.wait(LONGEST)]));
    s.shade(0);
  }
  run.ok = ok;
  return run;
}

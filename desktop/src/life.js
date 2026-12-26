/* What they do because they live on a desktop: they ride on windows, fall off when you pull hard, throw a ball from one
   window to another, hide behind one, have a look at a new one, listen to music, and mind the battery and the time. All of
   it from the outside: where windows are, never what is in them. */
import { BALL, BALL_SIZE } from '../../player/things.js';
import { clamp, one } from '../../player/rules.js';
import { hears } from '../../player/beat.js';
import { hill, lerp, now } from '../../player/util.js';

const MINUTE = 60000,
  PULL = 2300, // px a second: faster than this and they can't hold on
  SHAKE = 5, // times to and fro
  EVERY = [4, 9], // minutes between two of the games in here
  AWAY = 5, // minutes you have to be gone to be welcomed back
  COMPANY = 25; // minutes at the computer that are worth a snack
const ball = { w: BALL_SIZE, h: BALL_SIZE, px: BALL };
const between = (a, b) => a + Math.random() * (b - a);
/* late enough for bed */
export const isNight = (d = new Date()) => d.getHours() >= 23 || d.getHours() < 6;

/* the tip of Gus's beak while he flies, in pixels of the drawing from his feet */
const BEAK = [34, 32];

/* front: where the window you have in front is, null when nobody knows, nothing when it is our own panel: that hears you itself */
export function createLife({ front = () => null, store, desk, own, say, desktop }) {
  const world = () => store.world,
    free = p => p.status === 'idle' && !p.busy && !p.held && !p.air && !p.silent && !p.roof && !p.asleep,
    ready = () => world() && !world().gone && !world().still && world().mode() === 'off' && !world().calm(),
    may = x => own()[x] !== false;
  let next = now() + between(1.5, 4) * MINUTE,
    visited = now(),
    stole = now() + between(6, 15) * MINUTE, // when Gus wants the pointer next
    idle = 0,
    company = 0,
    music = false,
    silent = -Infinity, // when the music stopped
    heard = 0, // when they listen to it next
    geared = 0, // and when with their things
    session = null, // the last time they did: until when, and who was there
    late = '',
    battery = null,
    low = false;

  /* ---- on a window that moves ---- */
  const rides = new WeakMap();
  function ride(moved) {
    if (!may('windows')) return;
    for (const l of moved)
      for (const p of world()?.pets || []) {
        if (p.held || p.air || p.gone || p.sink || p.busy === 'thrown' || desk.under(p) !== l) continue;
        const t = now(),
          r = rides.get(p)?.line === l && t - rides.get(p).t < 600 ? rides.get(p) : { line: l, turns: [], dir: 0 },
          v = Math.hypot(l.vx, l.vy),
          dir = Math.abs(l.vx) > 350 ? Math.sign(l.vx) : 0;
        if (!r.t && v > 60) p.wobble(0.12);
        r.t = t;
        if (dir && dir !== r.dir) {
          r.dir = dir;
          r.turns = [...r.turns.filter(x => t - x < 1300), t];
        }
        rides.set(p, r);
        const shaken = r.turns.length > SHAKE;
        if (v < PULL && !shaken) continue;
        rides.delete(p);
        const vx = clamp(l.vx * 0.3, -620, 620);
        p.go(async () => {
          if (store.settings.bubbles) p.say(say(one(['whoa', 'hey', 'careful'])), null, 1400);
          await p.fall(vx, -280, false);
          if (shaken && p.has('woozy')) await p.act('woozy');
          await p.back();
        }, 'thrown');
      }
  }

  /* ---- games ---- */
  /* two who stand on different things and can see each other */
  function couple() {
    const l = world().pets.filter(free);
    let best = null;
    for (const a of l)
      for (const b of l) {
        const far = Math.hypot(a.x - b.x, a.y - b.y);
        if (a === b || a.key === b.key || Math.abs(a.x - b.x) < 160 || far > 1700) continue;
        if (!best || far < best[2]) best = [a, b, far];
      }
    return best;
  }
  /* a ball from one window to the other and back. The last throw goes wrong */
  function toss([a, b]) {
    const w = world();
    let over = false;
    return w.scene(
      async s => {
        const turn = (p, q) => {
            p.dir = q.x < p.x ? -1 : 1;
          },
          here = () => !over && b.busy === 'group' && !b.held && !b.air,
          hand = p => [p.x + p.dir * p.half * 0.7, p.y - p.high * 0.5];
        s.risks.push(() => {
          over = true;
        });
        b.go(async () => {
          turn(b, a);
          await b.act('hello');
          b.loop(b.idle());
          await b.every(() => over);
          await b.back();
        }, 'group');
        turn(a, b);
        await s.play(a.pick('hello'));
        s.set(a.idle());
        await s.wait(900);
        const it = s.prop(ball, ...hand(a)),
          fly = (from, to, high, ms, down = 0) => {
            const t0 = now();
            return s._(
              new Promise(ok => {
                s.steps.add(t => {
                  const k = Math.min(1, (t - t0) / ms);
                  it.at(lerp(from[0], to[0], k), lerp(from[1], to[1], k) - high * hill(k) + down * k * k, 0, k * 7);
                  if (k < 1) return true;
                  ok();
                  return false;
                });
              }),
            );
          };
        const throws = 4 + Math.floor(Math.random() * 3);
        for (let n = 0; n < throws && here(); n++) {
          const [p, q] = n % 2 ? [b, a] : [a, b],
            last = n === throws - 1,
            far = Math.hypot(p.x - q.x, p.y - q.y);
          turn(p, q);
          turn(q, p);
          p.loop(p.pick('kick'));
          w.sounds.effect('thump', { x: p.x, pitch: 1.5 });
          const from = hand(p),
            to = hand(q);
          if (last) to[1] -= q.high * 0.9; // over its head
          const back = setTimeout(() => (p === a ? !over : here()) && p.loop(p.idle()), 420);
          await fly(from, to, 60 + far * 0.22, 460 + far * 0.5);
          clearTimeout(back);
          p.loop(p.idle());
          w.sounds.effect('boing', { x: q.x, loud: 0.5, pitch: 1.3 });
          if (last) {
            const d = Math.sign(to[0] - from[0]) || 1;
            await s.all([
              fly(to, [to[0] + d * 260, to[1]], 90, 900, w.bottom(to[0]) - to[1] + 60),
              (async () => {
                await s.wait(300);
                if (here()) q.act('scared');
                p.act('tickle');
                await s.wait(1300);
              })(),
            ]);
          }
        }
        for (const p of [a, b]) {
          w.count(p, 'play');
          w.earn(p, 'play');
        }
        w.together.bond(a, b, 1);
      },
      { lead: a },
    );
  }
  /* down behind the window it stands on, a look over the edge somewhere else, and up again */
  function hide(p) {
    const s0 = p.ground,
      line = desk.under(p);
    if (!line || s0.x1 - s0.x0 < p.half * 5) return false;
    /* how far down it is when its eyes are over the edge: two thirds of it show, some have a big hat */
    const eyes = 0.5 - Math.sin(Math.asin(1 - (2 * 0.33 * p.pack.body.h) / p.pack.feet.y) / 3);
    return world().scene(
      async s => {
        await s._(p.duck(true));
        for (let n = 0, most = 1 + Math.round(Math.random()); n <= most; n++) {
          await s.wait(between(500, 1300));
          const [a, b] = p.range();
          p.x = clamp(p.x + one([-1, 1]) * between(p.half * 1.5, (b - a) * 0.6), a, b);
          p.dir = one([-1, 1]);
          if (n === most) break;
          p.gone = false;
          p.loop(p.idle());
          await s.carry(260, t => {
            p.sink = lerp(1, eyes, t);
          });
          await s.wait(1100);
          await s.carry(160, t => {
            p.sink = lerp(eyes, 1, t);
          });
          p.gone = true;
        }
        await s._(p.rise(true));
        const near = world().pets.filter(q => q !== p && free(q) && Math.abs(q.x - p.x) < 420 && Math.abs(q.y - p.y) < 260);
        for (const q of near.slice(0, 1)) q.go(() => ((q.dir = p.x < q.x ? -1 : 1), q.act('scared')));
        await s.play(p.pick(near.length ? 'tickle' : 'meet'));
      },
      { lead: p },
    );
  }
  /* a window that has just opened: somebody goes and has a look */
  function visit(win) {
    const w = world(),
      l = w.pets.filter(free).flatMap(p =>
        w
          .reach(p)
          .filter(s => desk.lineOf(s.el)?.win === win && s.key !== p.on && s.x1 - s.x0 > p.half * 3)
          .map(s => [Math.hypot(clamp(p.x, s.x0, s.x1) - p.x, s.y - p.y), p, s]),
      );
    if (!l.length) return false;
    const [, p, s] = l.reduce((a, b) => (b[0] < a[0] ? b : a));
    p.go(async () => {
      await p.act('meet');
      await p.jump(s, clamp(p.x, s.x0, s.x1));
      if (p.has('edge')) await p.play(p.pick('edge'));
      await p.back();
    });
    return true;
  }
  /* Gus comes for the pointer itself, and flies a round with it. Pull at the mouse and he pulls back. Whether he gets it,
     how far it comes your way and when he has to let go is up to main/thief.js */
  let gone = null,
    pull = null; // how far you have pulled him off his way
  function steal(p) {
    const w = world();
    let mine = false,
      freed = false,
      fights = false;
    return w.scene(
      async s => {
        const beak = () => [p.x + p.dir * BEAK[0] * p.cell, p.y - BEAK[1] * p.cell],
          /* where the pointer is on the layer */
          there = () => {
            const b = w.layer.getBoundingClientRect();
            return [w.pointer.x - b.left, w.pointer.y - b.top];
          };
        s.risks.push(() => {
          if (mine) desktop.say('drop');
          gone = null;
        });
        gone = () => {
          freed = true;
        };
        p.dir = there()[0] < p.x ? -1 : 1;
        s.set('stare');
        await s.wait(900);
        const [x, y] = there(),
          d = x < p.x ? -1 : 1;
        await s._(p.flap(x - d * BEAK[0] * p.cell, y + BEAK[1] * p.cell, true));
        /* you may have moved it meanwhile: he goes after it for a while */
        const till = now() + 2600;
        let near = false;
        await s._(
          p.every(dt => {
            const [px, py] = there();
            if (Math.abs(px - p.x) > BEAK[0] * p.cell * 1.3) p.dir = px < p.x ? -1 : 1;
            const [bx, by] = beak(),
              far = Math.hypot(px - bx, py - by),
              k = Math.min(1, (640 * dt) / Math.max(1, far));
            near = far < 8;
            p.x += (px - bx) * k;
            p.y += (py - by) * k;
            return near || now() > till;
          }),
        );
        mine = near && (await s._(desktop.take()));
        if (mine) {
          w.sounds.effect('squeak', { by: p });
          if (store.settings.bubbles) p.say(say('mine'), null, 1500);
          /* a round over the same screen, away from where it was */
          const { x0, x1, y0 } = p.view,
            [x, y] = [p.x, p.y],
            room = p.half * 3,
            side = x - x0 > x1 - x ? -1 : 1,
            to = clamp(x + side * between(380, 760), x0 + room, x1 - room),
            top = Math.max(y0 + p.crest, y - between(120, 260));
          let t = 0;
          p.dir = side;
          pull = { x: 0, y: 0 };
          await s._(
            p.every(dt => {
              const far = Math.hypot(pull.x, pull.y),
                hard = far > 24;
              if (hard && !fights) {
                w.sounds.effect('honk', { by: p });
                if (store.settings.bubbles) p.say(say(one(['letGo', 'notYours', 'mineToo'])), null, 1800);
              }
              if (hard !== fights) p.loop(p.pack.moves.fly.id, { rate: hard ? 2.2 : 1 });
              fights = hard;
              /* he gets nowhere while you hold on */
              t = Math.min(1, t + (dt / 2.6) * (1 - 0.85 * Math.min(1, far / 60)));
              p.x = lerp(x, to, t);
              p.y = lerp(y, top, Math.sin(t * Math.PI * 0.75)) + 10 * Math.sin(t * 19) * (1 - t);
              const [bx, by] = beak(),
                { left, top: up } = w.layer.getBoundingClientRect();
              if (!freed) desktop.say('carry', bx + left, by + up);
              p.x += pull.x + (hard ? 2 * Math.sin(now() * 0.06) : 0);
              p.y += pull.y;
              return freed || t >= 1;
            }),
          );
          desktop.say('drop');
          mine = false;
        }
        const kept = near && !freed;
        /* you had pulled hard, and suddenly there is nothing left to hold on to */
        if (freed && fights) {
          const d = Math.sign(pull.x) || p.dir;
          await s._(p.fall(-d * 280, -220, false));
          if (p.has('woozy')) await s.play('woozy');
        } else await s._(p.wing(w.surface('floor', p.x), p.x));
        if (store.settings.bubbles) p.say(say(kept ? 'gaveBack' : near ? 'gotAway' : 'tooFast'), null, 2600);
        await s.play(p.pick(kept ? 'thanks' : 'snubbed'));
      },
      { lead: p },
    );
  }
  const goose = () => world()?.pets.find(p => p.id === 'gus' && p.flies);
  const play = what => {
    if (!world() || world().mode() !== 'off') return false;
    if (what === 'catch') {
      const c = couple();
      return !!c && toss(c);
    }
    if (what === 'hide')
      return world()
        .pets.filter(free)
        .some(p => hide(p));
    if (what === 'listen') return listen(true);
    if (what === 'pointer') return !!goose() && !!world().pointer && steal(goose());
    return false;
  };

  /* ---- a screen that a program had to itself ---- */
  /* whoever was on it is with the others meanwhile, and goes back to where it was when the screen is free again */
  const out = new Map(); // id of the mascot: { screen, x, since }
  const on = p => desk.screenAt(p.x, p.y - 1)?.id;
  /* before anybody has moved: d is what comes next */
  function leaving(d) {
    const still = new Set(d.screens.map(s => s.id));
    for (const p of world()?.pets || []) {
      const screen = on(p);
      if (!screen || still.has(screen)) continue;
      /* still waiting to go home when the next screen goes: home stays where it was */
      if (!out.has(p.id)) out.set(p.id, { screen, x: p.x, since: 0 });
      out.get(p.id).fresh = true;
    }
  }
  /* and right after it: they come to the nearest free spots of the screen that is left, beside each other. Is that their own,
     then to where they were */
  function arrive() {
    const w = world();
    for (const [id, o] of out) {
      const p = store.pet(id);
      if (!o.fresh || !p) continue;
      o.fresh = false;
      w.measured = undefined; // the floors are other ones now
      if (p.held || (!p.air && w.surface(p.on))) continue;
      const x = desk.screens().some(s => s.id === o.screen) ? o.x : p.x,
        s = w.surface('floor', x);
      if (!s) continue;
      Object.assign(p, { on: s.key, stood: '', side: 0, sink: 0, air: false, heading: '', y: s.y });
      p.x = p.room(clamp(x, ...p.range(s)));
      p.go(() => p.back());
      p.root.animate({ opacity: [0, 1] }, 350);
    }
  }
  /* somebody was on the way to a screen when it went: it can't stay where nobody sees it */
  function lost() {
    for (const p of world().pets)
      if (!p.air && !p.held && !p.gone && !p.scene && !world().surface(p.on)) {
        const s = desk.screenAt(p.x, p.y - 1);
        if (!s || (p.x >= s.x0 && p.x <= s.x1 && p.y >= s.y0 && p.y <= s.y1 + 1)) continue;
        out.set(p.id, { screen: null, x: clamp(p.x, s.x0, s.x1), since: 0, fresh: true });
        arrive();
        out.delete(p.id);
      }
  }
  /* also while you type, and when they hold still: it is where they belong */
  const homing = setInterval(() => {
    if (world() && desk.screens().length) lost();
    if (!out.size || !world() || world().gone || world().mode() !== 'off') return;
    const t = now();
    for (const [id, o] of out) {
      const p = store.pet(id),
        free = desk.screens().some(s => s.id === o.screen);
      if (!p || p.held) out.delete(id);
      if (!free) o.since = 0;
      if (!p || p.held || !free) continue;
      o.since ||= t;
      if (t - o.since < 800 || p.air || p.asleep || (p.busy && p.busy !== 'moment')) continue;
      out.delete(id);
      const [to] = world()
        .surfaces()
        .filter(s => s.place === 'floor' && desk.screenAt(clamp(o.x, s.x0, s.x1), s.y - 1)?.id === o.screen)
        .sort((a, b) => Math.abs(clamp(o.x, a.x0, a.x1) - o.x) - Math.abs(clamp(o.x, b.x0, b.x1) - o.x));
      if (to && on(p) !== o.screen) p.go(() => p.jump(to, o.x));
    }
  }, 200);

  /* ---- music ---- */
  /* For a while they nod along where they stand, all to the same beat. Now and then they come together and take out what
     they hear their music with: a scene of the player when there are several, and whoever is alone does it by itself.
     asked: you pressed the button, with or without music */
  function listen(asked, gear = asked) {
    const w = world(),
      l = w.pets.filter(p => free(p) && p.has('nod')),
      ms = asked ? 14000 : gear ? between(20000, 34000) : between(20000, 40000),
      on = () => asked || music || now() - silent < 800, // the moment between two songs doesn't count
      left = new Set(l);
    if (!l.length) return false;
    w.hears = music;
    session = { on, until: now() + ms, had: new Set(l) };
    if (gear)
      for (const lead of l) {
        const near = l.filter(p => left.has(p) && (asked || p.key === lead.key));
        if (!left.has(lead) || near.length < 2) continue;
        w.together.play('listen', lead, asked);
        if (lead.busy === 'group') for (const p of near) left.delete(p);
      }
    for (const p of left) p.go(() => hears(p, ms, { gear, on }).then(() => p.back()));
    return true;
  }
  /* whoever was busy when they began nods along as soon as it can */
  function join(t) {
    if (!session || !session.on() || session.until - t < 6000) return;
    for (const p of world().pets) {
      if (!free(p) || !p.has('nod') || session.had.has(p)) continue;
      session.had.add(p);
      p.go(() => hears(p, session.until - t, { on: session.on }).then(() => p.back()));
    }
  }
  /* with their things every few minutes, just nodding in between, and nothing at all for a moment after each */
  function enjoy(t) {
    /* somebody is in the middle of something: the others wait a little, so that all of them begin together */
    const soon = world().pets.some(p => p.has('nod') && !free(p) && !p.asleep && !p.held && !p.silent);
    if (soon && t < heard + 12000) return;
    const gear = t > geared;
    if (!listen(false, gear)) return;
    if (gear) geared = t + between(3, 6) * MINUTE;
    heard = t + between(45000, 90000) + (gear ? 20000 : 0);
  }

  /* ---- the battery ---- */
  navigator.getBattery?.().then(b => {
    battery = b;
    let on = b.charging;
    const look = () => {
      const p = one((world()?.pets || []).filter(free));
      if (!may('power') || !p || !ready()) return;
      if (b.charging && !on && low) {
        p.go(() => (p.say(say('charged'), null, 3500), p.act('party')));
        low = false;
      } else if (!b.charging && b.level <= 0.2 && !low) {
        low = true;
        p.go(() => (p.say(say('batteryLow', { n: Math.round(b.level * 100) }), null, 6000), p.act('hungry')));
      }
      on = b.charging;
    };
    b.addEventListener('chargingchange', () => setTimeout(look, 1500));
    b.addEventListener('levelchange', look);
    setInterval(look, MINUTE);
  });

  const tick = setInterval(() => {
    if (!ready() || !desk.screens().length) return;
    const t = now(),
      w = world(),
      { wander } = store.settings;
    if (music && may('music') && idle < 600 && t > heard) enjoy(t);
    join(t);
    const g = own().pointer && wander !== 'none' && t > stole && goose();
    /* you are there, but the pointer rests */
    if (g && free(g) && idle < 60 && w.pointer && !w.pointer.down && t - (w.moved || 0) > 4000 && t - (w.moved || 0) < 60000) {
      stole = t + between(20, 45) * MINUTE * w.odds.busy;
      steal(g);
    }
    if (wander === 'none' || !may('windows') || t < next) return;
    next = t + 25000; // nobody has time: again in a moment
    const c = couple(),
      hiders = w.pets.filter(p => free(p) && desk.under(p)),
      games = [c && (() => toss(c)), hiders.length && (() => hide(one(hiders)))].filter(Boolean);
    if (games.length && one(games)()) next = t + between(...EVERY) * MINUTE * w.odds.busy;
  }, 1000);

  return {
    play,
    ride,
    leaving,
    arrive,
    opened(edges) {
      if (!ready() || !may('windows') || store.settings.wander === 'none' || now() - visited < MINUTE || !edges.length) return;
      visited = now();
      if (Math.random() < 0.6) setTimeout(() => ready() && visit(edges[0].win), 1200);
    },
    music(on) {
      if (on && !music) heard = Math.max(now() + 2500, Math.min(heard, now() + 15000)); // a few seconds in, not right away
      if (!on && music) silent = now();
      music = on;
      if (world()) world().hears = on;
    },
    /* seconds since you last did anything, once a second */
    idle(s) {
      const w = world(),
        was = idle;
      idle = s;
      if (!w) return;
      const t = now();
      if (s < 60 && ++company >= COMPANY * 60 && w.pets.length) {
        company = 0;
        const p = one(w.pets);
        for (const q of w.pets) {
          w.count(q, 'done');
          w.earn(q, 'done');
        }
        if (store.settings.snacks) w.news(p, w.snack(p));
      }
      w.touched = Math.max(w.touched, t - s * 1000);
      /* keys were pressed: the pointer stood still, and yet you did something */
      if (s < 1 && t - (w.moved || 0) > 1200) {
        const at = front();
        if (at === undefined) w.typed = t;
        else w.types(at);
      }
      if (may('night') && isNight() && s > 90 && store.settings.sleep)
        w.touched = Math.min(w.touched, t - store.settings.sleep * MINUTE - 1000);
      if (was >= AWAY * 60 && s < 10 && ready()) {
        const p = one(w.pets.filter(q => !q.held && !q.air && q.status === 'idle'));
        if (p) p.go(() => (p.say(say('back'), null, 3000), p.act('hello')), 'hello');
      }
      const day = new Date().toDateString();
      if (may('night') && s < 30 && new Date().getHours() === 23 && late !== day && ready()) {
        const p = one(w.pets.filter(free));
        if (p) {
          late = day;
          p.go(() => (p.say(say('late'), null, 5000), p.act(p.has('bedtime') ? 'bedtime' : 'hungry')));
        }
      }
    },
    freed: () => gone?.(),
    tugged: p => (pull = p),
    get goose() {
      return !!world()?.pets.some(p => p.id === 'gus');
    },
    get battery() {
      return !!battery && !(battery.charging && battery.chargingTime === 0 && battery.level === 1);
    },
    stop: () => (clearInterval(tick), clearInterval(homing)),
  };
}

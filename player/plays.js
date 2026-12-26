/* More of what they do with each other, one entry per scene, in the same shape as in pranks.js:
     lead(p)      who may start it
     with(p)      who it can be done to
     several      `play` gets everybody else as guests, not one of them
     mood         what it does to how they get along: more than 0 brings them together
   Nothing here knows who is who. What a scene needs from a mascot is in its pack, and props are drawn here. */
import { clamp, isOn, one, pieces, putOn } from './rules.js';
import { crisp, ease, hill, lerp, now, row } from './util.js';
import { paint } from './animator.js';
import { BALL, BALL_SIZE } from './things.js';
import { ROUND } from './band.js';
import { cheater, referee, sulks } from './referee.js';
import { sings } from './band.js';
import { BAR, listen, nod, places, others } from './beat.js';
import { carolFor } from './carol.js';
import { holds, bottomOf, lend, mouth } from './hands.js';
import { PAIL, pail } from './pail.js';
import { carried, wide } from './order.js';
import { cast, outline, room } from './shadow.js';

const SWAY = 3; // how far the head of a shadow goes from side to side, as the fire does

const rnd = (a, b) => a + Math.random() * (b - a),
  has = (p, state) => !!p.pack.states[state],
  anybody = () => true,
  heavy = p => p.pack.heavy || 0,
  tough = p => heavy(p) >= 1,
  size = p => heavy(p) * 1e4 + p.pack.body.w * p.pack.body.h,
  back = p => (p.pack.body.h - (p.pack.body.over || 0)) * p.cell * 0.86,
  runs = p => p.pack.moves.flee || p.pack.moves.run || p.pack.moves.walk,
  face = (p, x) => {
    p.dir = x < p.x ? -1 : 1;
  },
  mix = l =>
    l
      .map(x => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map(x => x[1]);
export const until = (p, ok, most = 8000) => {
  const t0 = now();
  return p.every(() => ok() || now() - t0 > most);
};
/* tells any of them what to do, whether it started the scene or came along */
/* The one who leads does one thing after the other as well: two at once would leave it walking on the spot */
const teller = (s, l) => {
  let line = Promise.resolve();
  return (p, fn, most) =>
    p === s.pet ? (line = line.then(() => s._(fn(p)))) : (l.find(g => g.pet === p)?.do(fn, most) ?? Promise.resolve());
};
/* how high each of them talks, for the parts of the carol */
export const heights = l => Object.fromEntries(l.map(q => [q.pack.id, q.pack.sounds?.tone]));
const everyone = (s, l) => [s.pet, ...l.map(g => g.pet)];
/* What their instruments need in front of them and behind them, in drawn pixels */
const STAND = { gus: [16, 0], moby: [24, 0], rollo: [10, 0], cobble: [9, 0], brick: [6, 16], bruno: [2, 0] };
/* Where the band stands: whoever sings in the middle, the others in the order they are in, everybody turned to the middle
   and with room for what they play. Closer together where there is little room */
const lineUp = (all, singer, { x0, x1 }, u) => {
  const row = all.filter(q => q !== singer).sort((a, b) => a.x - b.x),
    mid = row.length >> 1;
  if (singer) row.splice(mid, 0, singer);
  const dirs = new Map(row.map((q, i) => [q, i < mid || (q === singer && row.length > 1) ? 1 : -1])),
    parts = row.map(q => {
      const [front, back] = STAND[q.pack.id] || q.pack.stand || [0, 0],
        [a, b] = dirs.get(q) > 0 ? [back, front] : [front, back];
      return [q, q.half * 1.15 + a * u, q.half * 1.15 + b * u];
    }),
    wide = parts.reduce((n, [, a, b]) => n + a + b, 0),
    k = Math.min(1, (x1 - x0) / wide),
    spots = new Map();
  let x = (x0 + x1 - wide * k) / 2;
  for (const [q, a, b] of parts) {
    spots.set(q, x + a * k);
    x += (a + b) * k;
  }
  return { spots, dirs };
};
export const come = async (x, s, to, kind = 'run') => {
  if (x.key !== s.pet.key) await x.jump(s.ground, to);
  else await x.walk(to, kind);
};
/* onto somebody or something, in one leap */
export const hop = async (x, to, y, high, ms = 620) => {
  const x0 = x.x,
    y0 = x.y;
  face(x, to);
  x.air = true;
  x.on = '';
  x.loop(x.pick('leap'));
  await x.over(ms, t => {
    x.x = lerp(x0, to, t);
    x.y = lerp(y0, typeof y === 'function' ? y() : y, t) - high * hill(t);
  });
};

/* ---- props ---- */
export const pic = (w, h, fn) => ({ w, h, px: Array.from({ length: w * h }, (_, i) => fn(i % w, Math.floor(i / w)) || null) });
export const sketch = (key, ...rows) => {
  const w = Math.max(...rows.map(r => r.length));
  return pic(w, rows.length, (x, y) => key[rows[y][x]]);
};
const INK = '#2a1a22',
  WOOD = ['#c08a4e', '#a06a3a', '#8a562f', '#6e4226'];
const TUB = 17;
const tub = w =>
  pic(w, TUB, (x, y) => {
    const e = Math.min(x, w - 1 - x);
    if (e < Math.floor(y / 6)) return null;
    if (e === Math.floor(y / 6) || y === TUB - 1 || (y === 0 && e > 0)) return INK;
    if (y < 3) return y === 1 ? WOOD[0] : WOOD[1];
    if (y === 6 || y === 12) return '#d9a441';
    return x % 9 === 4 ? WOOD[3] : y > 12 ? WOOD[3] : WOOD[x % 9 < 4 ? 1 : 2];
  });
const BUSH = pic(46, 25, (x, y) => {
  const blobs = [
    [10, 16, 10],
    [23, 12, 12],
    [36, 16, 10],
  ];
  let near = 9;
  for (const [a, b, r] of blobs) near = Math.min(near, Math.hypot(x - a, (y - b) * 1.05) - r);
  if (y > 14) near = Math.min(near, x < 1 || x > 44 ? 9 : -1);
  if (near > 0) return null;
  if (near > -1.2 || y === 24) return '#173a24';
  const berry = (x * 7 + y * 13) % 53 === 0;
  return berry ? '#ff6b6b' : y < 8 || (x + y * 3) % 11 < 2 ? '#7fd46a' : (x * 5 + y * 7) % 13 < 3 ? '#2f7a3c' : '#49a653';
});
const CRATE = pic(42, 25, (x, y) => {
  const e = Math.min(x, 41 - x, y, 24 - y);
  if (!e) return INK;
  if (e < 4) return e === 1 ? WOOD[0] : WOOD[1];
  if (e === 4) return WOOD[3];
  const slope = Math.abs((y - 4) * 2 - (x - 4)) < 4;
  return slope ? WOOD[0] : y % 6 === 2 ? WOOD[3] : WOOD[2];
});
const SNOWY = pic(44, 23, (x, y) => {
  const top = 3 + 5 * Math.abs(Math.sin(x / 7.2)) * (x / 44) + Math.max(0, 7 - x) * 1.6 + Math.max(0, x - 36) * 1.6;
  if (y < top) return null;
  return y < top + 1 ? '#7d9cc4' : y < top + 4 ? '#ffffff' : (x + y) % 9 === 0 ? '#c9dcf0' : y > 18 ? '#b9cfe8' : '#e8f1fb';
});
const CAMERA = sketch(
  { k: INK, a: '#4a4560', b: '#6b6588', l: '#9fdcff', w: '#ffffff', r: '#ff5f6d', o: WOOD[1] },
  '....kkkkk......',
  '..kkkaaakkkkkk.',
  '.kaabbbbbbbbark',
  '.kabbkkkkbbbbak',
  '.kabkllwkkbbbak',
  '.kabklllkkbbbak',
  '.kabbkkkkbbbbak',
  '.kaaaaaaaaaaaak',
  '..kkkkkkkkkkkk.',
  '......kok......',
  '......kok......',
  '.....kookk.....',
  '.....kokok.....',
  '....kok.kok....',
  '....kok.kok....',
  '...kok...kok...',
  '...kok...kok...',
  '..kok.....kok..',
  '..kok.....kok..',
  '.kok.......kok.',
  '.kkk.......kkk.',
);
const GOAL = pic(26, 48, (x, y) => {
  if (y < 3 || x < 3) return y === 0 || x === 0 || (y === 2 && x > 2) || (x === 2 && y > 2) ? '#8e93b5' : '#ffffff';
  if (x > 26 - 2 - (47 - y) * 0.12) return x < 26 - (47 - y) * 0.12 ? '#c9cde4' : null;
  return (x + y) % 5 === 0 || (x - y + 60) % 5 === 0 ? '#c9cde488' : null;
});
/* what makes room for itself: it comes up out of the ground, and goes back there */
const put = async (s, l, up = true) => {
  await s.carry(380, t => {
    const k = up ? 1 - ease(t) : ease(t);
    for (const p of l) p.at(p.x, p.y, k * p.h);
  });
  if (!up) for (const p of l) p.away(0);
};
const stand = (s, picture, x, cls) => {
  const p = s.prop(picture, x, s.ground.y, cls);
  Object.assign(p, { x, y: s.ground.y });
  p.at(x, p.y, p.h);
  return p;
};
/* nobody can break these in two */
const WHOLE = ['water', 'mug', 'soup', 'noodles', 'jar', 'drop', 'battery', 'cable'];
/* something somebody carries in front of him for as long as `by` says who. It ends where the ground ends, like he does */
export const held = (s, picture, first, lift = 0.38) => {
  const p = s.prop(picture, -999, -999),
    it = { by: first, away: () => ((it.by = null), p.away(0)), el: p.el, at: p.at, h: p.h, tilt: 0 };
  s.tick(() => {
    const q = it.by;
    if (!q) return false;
    carried(p.el, q);
    const { x0, x1 } = s.ground,
      w = picture.w * s.u,
      a = q.x + (it.dx ? it.dx(q) : q.dir * q.reach * 0.75) - w / 2,
      b = q.y - (it.dy ? it.dy(q) : q.pack.body.h * q.cell * lift + p.h / 2);
    p.el.style.visibility = q.gone ? 'hidden' : '';
    p.el.style.transformOrigin = '50% 100%';
    p.el.style.transform = `translate(${crisp(a)}px,${crisp(b)}px) rotate(${it.tilt}rad) scaleX(${it.flip ? -1 : 1})`;
    p.el.style.clipPath = `inset(-40px ${Math.max(0, a + w - x1)}px -40px ${Math.max(0, x0 - a)}px)`;
    return true;
  });
  return it;
};
/* thrown from one point to another */
export const toss = (s, it, from, to, ms = 520, high = 60) => {
  it.by = null;
  return s.carry(ms, t => {
    it.at(lerp(from[0], to[0], t), lerp(from[1], to[1], t) - high * s.u * hill(t));
  });
};
export const splash = (s, x, y, n = 14, far = 40) => s.burst(x, y, ['#6cc4ec', '#c8ecff', '#4a8fe0'], n, far * s.u, 2 * s.u);
const steam = (s, x, y) =>
  s.bit(x, y, {
    color: one(['#ffffffcc', '#dfe6f0cc']),
    size: rnd(3, 6) * s.u,
    ms: rnd(900, 1500),
    to: [
      [rnd(-6, 6) * s.u, -18 * s.u, 0.8],
      [rnd(-12, 12) * s.u, -38 * s.u, 0],
    ],
  });
const NOTES = ['#ffd45e', '#6cc4ec', '#ff7f8f', '#8fe07a', '#c39bff'];
export const note = (s, p) =>
  s.bit(p.x + rnd(-0.6, 0.6) * p.half, p.y - p.high - 4 * s.u, {
    text: one(['♪', '♫']),
    color: one(NOTES),
    size: 12 + 4 * s.u,
    ms: 1300,
    to: [
      [rnd(-8, 8) * s.u, -14 * s.u, 1],
      [rnd(-18, 18) * s.u, -34 * s.u, 0],
    ],
  });

/* ---- hats ----
   What somebody has on his head as a thing of its own: what differs between a drawing with it and one without. */
export const headOf = p => pieces(p.wears).find(x => p.pack.slots?.head?.includes(x)) || (p.pack.bald ? p.pack.wear[0].id : null);
/* the hats it could have been given for a scene: its own, not what another plugin brought */
export const hatsOf = p =>
  (p.pack.slots?.head || []).filter(x => !x.includes(':') && x !== p.pack.bald && x !== p.pack.wear[0].id);
export const single = p => !p.pack.slots?.full?.includes(p.wears) || p.wears === p.pack.wear[0].id;
export const without = (p, wears) => {
  const hat = headOf({ pack: p.pack, wears }),
    off = putOn(p.pack, wears, p.pack.bald || hat),
    hand = p.pack.brings?.[hat]; // what it holds with that hat stays in its hand
  return hand && !pieces(wears).some(x => p.pack.slots.hand?.includes(x)) ? putOn(p.pack, off, hand) : off;
};
/* the largest piece of what is marked. Whoever makes room for a hat, a bird for example, is not part of the hat */
const biggest = (W, on) => {
  let best = [];
  const seen = new Set();
  on.forEach((x, i) => {
    if (!x || seen.has(i)) return;
    const l = [i];
    seen.add(i);
    for (const k of l)
      for (const d of [-W - 1, -W, 1 - W, -1, 1, W - 1, W, W + 1])
        if (on[k + d] && !seen.has(k + d)) {
          seen.add(k + d);
          l.push(k + d);
        }
    if (l.length > best.length) best = l;
  });
  return best;
};
export const hatPic = (p, on, off) => {
  const P = p.pack,
    id = P.states.idle[0],
    a = P.draw(id, 0, { ...P.dress(on, p.colour), shadow: false }),
    b = P.draw(id, 0, { ...P.dress(off, p.colour), shadow: false }),
    hits = biggest(
      P.W,
      a.map((c, i) => !!c && c !== b[i]),
    ).map(i => [i % P.W, Math.floor(i / P.W)]);
  if (!hits.length) return null;
  const all = new Set(hits.map(([x, y]) => y * P.W + x)),
    xs = hits.map(q => q[0]),
    ys = hits.map(q => q[1]),
    [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
    w = x1 - x0 + 1;
  return {
    ...pic(w, y1 - y0 + 1, (x, y) => {
      const i = (y0 + y) * P.W + x0 + x;
      return all.has(i) ? a[i] : null;
    }),
    /* its bottom middle, seen from the feet of somebody who looks the way he is drawn */
    dx: x0 + w / 2 - P.feet.x,
    dy: P.feet.y - y1 - 1,
  };
};
export const facing = p => (p.pack.turn === 'flip' ? p.dir * p.pack.faces : 1);
/* where a hat sits on him: where one of his own does */
export const crown = p => {
  const id = hatsOf(p)[0],
    bare = p.pack.bald || p.pack.wear[0].id,
    h = id && hatPic(p, id, bare);
  return h ? { x: h.dx, y: h.dy } : { x: 0, y: p.pack.body.h };
};

/* ---- a fountain somebody or something sits on ----
   Moby blows it himself: the water is part of his own drawing (`fountain` in the pack names the animation), only as high as
   the scene wants it, and the drawing says where the top is. For who has no water of its own the same fountain comes up from
   behind its back. level 0 to 1 is how much of its height it reaches, FULL is that in fountains of Moby's (22 pixels) */
const FULL = 1.35;
const WATER = { edge: '#2a63b8', dark: '#4aa8f0', mid: '#8fd6ff', light: '#ffffff' };
export const jet = (s, p) => {
  const u = s.u,
    own = p.pack.fountain,
    flow = { sp: 0, at: null },
    t0 = now(),
    it = { level: 0 },
    /* it is never quite still, and what sits on it goes along */
    high = () => Math.max(0, it.level * (FULL + 0.11 * Math.sin((now() - t0) / 230) + 0.05 * Math.sin((now() - t0) / 97))),
    side = () => (p.mirrored ? -1 : 1) * p.cell,
    back_ = back(p) * 0.92;
  it.middle = () => p.x + (flow.at ? flow.at[0] * side() : 0);
  it.foot = () => p.y - (flow.at ? flow.at[1] * p.cell : back_);
  it.top = () => p.y - (flow.at ? flow.at[2] * p.cell : back_ + (22 * high() + 3) * u);
  /* what p does under it */
  it.blow = () => (own ? p.loop(own, { flow }) : p.loop(p.pick('party')));
  it.away = () => (it.level = 0);
  s.tick(() => {
    flow.sp = high();
    return true;
  });
  if (!own) spray(s, p, it, high, () => p.y - back_);
  return it;
};
/* Moby's fountain once more, point for point, as a thing of its own */
const spray = (s, p, it, high, foot) => {
  const W = 41,
    M = W >> 1,
    T = 52,
    G = T - 10;
  let f = 0;
  const draw = k => {
    const on = new Uint8Array(W * T),
      h = Math.round(22 * k),
      top = G - h,
      q = Math.min(1, h / 9),
      get = (x, y) => x >= 0 && y >= 0 && x < W && y < T && on[y * W + x],
      set = (x, y) => {
        if (x >= 0 && y >= 0 && x < W && y < T) on[y * W + x] = 1;
      };
    for (let j = 0; j <= h; j++) {
      const r = 1.5 + (j < 3 ? 0.6 : 0) + 0.5 * Math.sin((j + f * 1.6) * 0.8),
        wide = Math.max(2, Math.round(r * 2));
      for (let i = 0; i < wide; i++) set(Math.round(M - r) + i, G - j);
    }
    /* the cap: a round line through these points */
    const P = [
        [-7, 3.5],
        [-5, -1.4],
        [0, -3.4],
        [5, -1.4],
        [7, 3.5],
        [3, 1.6],
        [0, 2.8],
        [-3, 1.6],
      ].map(([x, y], i) => [M + x * q, top + y * q + (i === 2 ? Math.sin(f / 2) * 0.7 : 0)]),
      line = P.flatMap((_, i) => {
        const [a, b, c, d] = [7, 0, 1, 2].map(n => P[(i + n) % 8]);
        return Array.from({ length: 10 }, (_, n) =>
          [0, 1].map(
            z =>
              0.5 *
              (2 * b[z] +
                (c[z] - a[z]) * (n / 10) +
                (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * (n / 10) ** 2 +
                (3 * b[z] - a[z] - 3 * c[z] + d[z]) * (n / 10) ** 3),
          ),
        );
      });
    for (let y = 0; y < T; y++)
      for (let x = 0; x < W; x++) {
        let inside = false;
        line.forEach(([x1, y1], i) => {
          const [x2, y2] = line[(i + 1) % line.length];
          if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside;
        });
        if (inside) set(x, y);
      }
    const px = new Array(W * T).fill(null),
      dot = (x, y, c) => {
        if (x >= 0 && y >= 0 && x < W && y < T) px[Math.round(y) * W + Math.round(x)] = c;
      };
    for (let y = 0; y < T; y++)
      for (let x = 0; x < W; x++)
        if (get(x, y))
          dot(
            x,
            y,
            !get(x, y + 1) || !get(x + 1, y) || !get(x + 1, y + 1)
              ? WATER.dark
              : !get(x, y - 1) || !get(x - 1, y - 1)
                ? WATER.light
                : WATER.mid,
          );
        else if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) dot(x, y, WATER.edge);
    for (let j = 1; j < h - 1; j++) if ((j + f * 2) % 7 < 3) dot(M, G - j, WATER.light);
    /* drops on both sides */
    if (h > 6)
      for (let i = 0; i < 6; i++) {
        const t = ((f + i * 4) % 24) / 24,
          x = Math.round(M + (i % 2 ? 1 : -1) * (6 + 5 * t + i * 0.5)),
          y = Math.round(top + 2 + (h + 8) * t * t),
          c = i % 3 ? WATER.mid : WATER.light;
        if (y < T)
          for (const [a, b] of [
            [0, -1],
            [0, 0],
            [-1, 0],
          ])
            dot(x + a, y + b, c);
      }
    return px;
  };
  const col = s.prop({ w: W, h: T, px: draw(0) }, p.x, p.y, '', { of: p, behind: true });
  s.every(1000 / 16, () => f++);
  s.tick(() => {
    const k = high();
    col.el.style.visibility = k < 0.05 ? 'hidden' : '';
    if (k >= 0.05) paint(col.el, W, T, draw(k));
    col.at(it.middle(), foot() + (T - 1 - G) * s.u);
    return true;
  });
};

/* ---- the scenes ---- */
export const PLAYS = {
  /* lifts them up on a jet of water. Somebody is always too heavy for it */
  fountain: {
    lead: p => !!p.pack.pranks?.fountain,
    several: true,
    mood: 2,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        big = l.find(g => tough(g.pet)),
        riders = [...mix(l.filter(g => g !== big)).slice(0, big ? 2 : 3), ...(big ? [big] : [])],
        [a, b] = p.range(),
        room = Math.min(110 * u, (b - a) / 2);
      await s.walk(clamp(p.x, a + room, b - room), 'run');
      await s.gather(l);
      const water = jet(s, p),
        { top, foot } = water;
      for (const g of riders) {
        if (!g.here) continue;
        const q = g.pet;
        const cheer = state => {
          for (const o of l) if (o !== g) o.do(x => (face(x, p.x), x.loop(x.pick(state))));
        };
        cheer('quiet');
        water.blow();
        let up = false,
          off = false;
        const ride = g.do(async x => {
          await hop(x, water.middle(), () => top() + 4 * u, 46 * u);
          up = true;
          if (tough(x)) splash(s, p.x, foot(), 10);
          x.loop(x.pick('scared'), { shadow: false }); // no ground under it
          await x.every(() => {
            x.x = water.middle() + Math.sin(now() / 260) * 3 * u * water.level;
            x.y = top() + 4 * u;
            return off;
          });
          await x.fall(one([-1, 1]) * rnd(170, 260), -240);
          if (!tough(x)) await x.walk(x.room());
          face(x, p.x);
          await x.act(tough(x) ? 'failed' : 'tap', { rate: 1.3 });
          if (tough(x)) await x.walk(x.room());
          x.loop(x.pick('quiet'));
        }, 20000);
        await until(p, () => up || !g.here, 2500);
        if (!g.here) continue;
        if (tough(q)) {
          /* it pushes and pushes, and all that comes is steam */
          await s.carry(900, t => (water.level = 0.14 * Math.abs(Math.sin(t * 9))));
          p.loop(p.pick('scared'));
          s.every(110, () => water.level && steam(s, p.x + rnd(-1, 1) * q.half, top()));
          await s.carry(1500, t => (water.level = 0.1 + 0.05 * Math.sin(t * 40)));
          s.burst(p.x, foot(), ['#ffffff', '#c8ecff', '#6cc4ec'], 26, 90 * u, 3 * u);
          off = true;
          water.level = 0;
          p.loop(p.pick('tickle'));
        } else {
          await s.carry(900, t => (water.level = ease(t)));
          q.loop(q.pick('party'), { shadow: false });
          cheer('party');
          await s.wait(1900);
          off = true;
          await s.carry(420, t => (water.level = 1 - ease(t)));
        }
        await s._(ride);
      }
      water.away();
      for (const g of l) g.do(x => x.act('tickle', { rate: 1.2 }));
      await s._(p.act('done'));
      for (const x of everyone(s, l)) s.world.count(x, 'fountain');
    },
  },
  /* a tub for everybody. It gets a little warm when the one with the fire inside climbs in */
  bath: {
    lead: p => !!p.pack.pranks?.bath,
    several: true,
    mood: 2,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        tell = teller(s, l),
        { x0, x1, y } = s.ground,
        gap = 0.72,
        in_ = [p];
      let wide = p.half * 2;
      const queue = l.map(g => g.pet).sort((a, b) => (a.pack.hot ? 1 : 0) - (b.pack.hot ? 1 : 0) || size(b) - size(a));
      for (const q of queue)
        if (wide + q.half * 2 * gap < x1 - x0 - 30 * u || q.pack.hot) {
          in_.push(q);
          wide += q.half * 2 * gap;
        }
      wide = Math.min(wide, x1 - x0 - 16 * u);
      const mid = clamp(p.x, x0 + wide / 2 + 8 * u, x1 - wide / 2 - 8 * u);
      /* from left to right as they stand now, so nobody has to pass anybody */
      const seats = new Map();
      let at = mid - wide / 2;
      const row = [...in_].sort((a, b) => a.x - b.x),
        k = wide / row.reduce((n, q) => n + q.half * 2, 0);
      for (const q of row) {
        seats.set(q, at + q.half * k);
        at += q.half * 2 * k;
      }
      const edge = q => (q.x < mid ? mid - wide / 2 - q.half * 1.1 : mid + wide / 2 + q.half * 1.1);
      await s.all(row.map(q => tell(q, x => come(x, s, clamp(edge(x), ...x.range())).then(() => face(x, mid)))));
      const box = stand(s, tub(Math.round(wide / u) + 8), mid, 'pxm-front');
      await put(s, [box]);
      let hot = 0;
      const brim = y - TUB * u;
      s.every(260, () => steam(s, mid + rnd(-0.45, 0.45) * wide, brim));
      s.every(70, () => {
        if (hot)
          s.bit(mid + rnd(-0.47, 0.47) * wide, brim + u, {
            color: one(['#ffb35c', '#ff7a33', '#ffffff']),
            size: rnd(2, 4) * u,
            ms: 420,
            to: [[rnd(-3, 3) * u, -rnd(6, 16) * u, 0]],
          });
      });
      const enter = async x => {
        const to = seats.get(x);
        await x.jump(s.ground, to, { high: 44 * u });
        splash(s, x.x, brim, 12, 26);
        face(x, mid);
        x.loop(x.pick(has(x, 'bathing') ? 'bathing' : 'quiet'));
      };
      const warm = in_.filter(q => q.pack.hot);
      for (const q of in_.filter(x => !x.pack.hot)) {
        await tell(q, enter);
        await s.wait(350);
      }
      await s.wait(warm.length ? 1200 : 3000);
      for (const q of warm) {
        await tell(q, enter);
        await s.wait(900);
        hot = 1;
        box.el.animate(
          [0, 1, -1, 1, 0].map(n => ({ marginLeft: n * u + 'px' })),
          { duration: 160, iterations: 16 },
        );
        for (const x of in_)
          if (x !== q && !has(x, 'unmoved')) x === p ? p.loop(p.pick('scared')) : tell(x, z => z.loop(z.pick('scared')));
        await s.wait(1300);
        /* everybody out, except for him and whoever nothing can upset */
        const jump = x => async z => {
          splash(s, z.x, brim, 10, 34);
          const d = z.x < mid ? -1 : 1,
            to = z.room(clamp(mid + d * (wide / 2 + rnd(0.9, 1.6) * z.half), ...z.range()));
          await z.jump(s.ground, to, { high: 90 * u });
          await z.act('scared', { rate: 1.3 });
          face(z, mid);
          z.loop(z.idle());
        };
        await s.all(in_.filter(x => x !== q && !has(x, 'unmoved')).map(x => tell(x, jump(x))));
        await tell(q, x => x.act('done'));
        hot = 0;
      }
      await s.wait(warm.length ? 700 : 1500);
      await put(s, [box], false);
      for (const x of in_) s.world.count(x, 'bath');
      await s.all(in_.map(x => tell(x, z => z.act('tap'), 6000)));
    },
  },
  /* sits on his back and is carried across. The end comes sooner than expected */
  ride: {
    lead: p => !!p.pack.pranks?.ride,
    with: p => !tough(p),
    mood: 3,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const [a, b] = p.range(),
        far = p.x - a > b - p.x ? a : b,
        near = far === a ? b : a;
      await s.walk(Math.abs(far - p.x) < 200 * s.u ? near : p.x, 'run');
      await s._(g.do(x => come(x, s, clamp(p.x - Math.sign(far - p.x) * (p.half + x.half), ...x.range()))));
      p.dir = Math.sign(far - p.x) || 1;
      p.loop(p.idle());
      let up = false,
        off = false;
      const sudden = Math.random() < 0.5;
      const ride = g.do(async x => {
        await hop(x, p.x, p.y - back(p), 34 * s.u);
        x.dir = p.dir;
        x.loop(x.pick('party'));
        up = true;
        await x.every(() => {
          x.x = p.x;
          x.y = p.y - back(p) + Math.abs(Math.sin(now() / 150)) * 1.5 * s.u;
          return off;
        });
        await x.fall(p.dir * (sudden ? -420 : -190), sudden ? -420 : -200);
        face(x, p.x);
        await x.act(sudden ? 'failed' : 'meet', { rate: 1.2 });
        await x.walk(x.room());
      }, 30000);
      await until(p, () => up || !g.here, 2500);
      if (!g.here) return;
      await s.wait(500);
      const m = { ...p.pack.moves.walk, rate: 1.8 };
      await s._(p.stride(p.x + (far - p.x) * 0.55, m));
      if (sudden) {
        off = true; // he has seen something to eat
        await s._(p.stride(far, p.pack.moves.run || m));
        await s._(p.act('thinking'));
      } else {
        await s._(p.stride(far, m));
        off = true;
      }
      await s._(ride);
      face(p, q.x);
      await s._(p.act('tap'));
      s.world.count(p, 'rides');
      s.world.count(q, 'rides');
    },
  },
  /* takes the hat off somebody's head and wears it himself */
  hat: {
    lead: p => !!p.pack.pranks?.hat,
    with: p => !!hatsOf(p).length,
    mood: -2,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q);
      if (!g) return;
      /* somebody without a hat has just got a new one */
      let on = q.wears;
      if (!single(q) || !headOf(q)) on = one(hatsOf(q));
      const bare = without(q, on),
        hat = hatPic(q, on, bare);
      if (!hat) return;
      const [a, b] = p.range(),
        side = q.x - a > b - q.x ? 1 : -1; // he comes from where there is less room, and has the rest to run
      let gone = false,
        fled = false,
        there = false,
        again = false;
      const owner = g.do(async x => {
        if (x.key !== p.key) await x.jump(p.ground, x.x);
        x.dir = -side;
        if (on !== x.wears) x.costume(on);
        await x.act('done');
        x.loop(x.idle());
        await until(x, () => gone, 15000);
        x.costume(bare);
        await x.act('scared', { rate: 1.4 });
        x.loop(x.pick('thinking'));
        await until(x, () => fled, 5000);
        face(x, p.x);
        const m = { ...runs(x), rate: (runs(x).rate || 1) * 1.1 };
        x.loop(m.id, { rate: m.rate });
        await x.each(n => {
          const d = p.x - x.x,
            gap = (x.half + p.half) * 0.95;
          x.dir = Math.sign(d) || 1;
          if (Math.abs(d) <= gap + 1) return there;
          x.x = clamp(x.x + x.dir * Math.min(Math.abs(d) - gap, m.speed * x.cell * Math.min(n, 4)), ...x.range());
        });
        x.loop(x.idle());
        await until(x, () => again, 9000);
        x.costume(on === x.wears ? undefined : on);
        await x.act('tap');
      }, 40000);
      const spot = clamp(q.x + side * (q.half + p.half) * 0.95, a, b);
      await s.walk(clamp(spot + side * 60 * u, a, b));
      await s.wait(700);
      await s._(p.stride(spot, p.pack.moves.sneak || p.pack.moves.walk));
      face(p, q.x);
      const grab = p.pick(has(p, 'snatch') ? 'snatch' : 'take'),
        got = s.play(grab, { item: null });
      await s.wait((p.pack.total(grab) / p.pack.fps(grab)) * 1000 * (p.pack.grabs ?? 0.45));
      if (!g.here) return;
      q.costume(bare);
      gone = true;
      const it = held(s, hat, p, 0.6);
      it.flip = facing(q) < 0;
      await s._(got);
      const end = side > 0 ? a : b;
      /* past him and away */
      await s.jump(s.ground, clamp(q.x - side * (q.half + p.half) * 1.3, a, b), { high: q.high + 12 * u });
      fled = true;
      await s._(p.stride(end, p.pack.moves.run || p.pack.moves.walk));
      there = true;
      p.dir = side;
      const seat = crown(p);
      it.dx = z => facing(z) * seat.x * z.cell;
      it.dy = z => seat.y * z.cell + it.h;
      p.loop(p.pick('quiet'));
      s.burst(p.x, p.y - p.high, ['#ffd45e', '#ffffff'], 10, 30 * u, 2 * u);
      await until(p, () => Math.abs(q.x - p.x) < (q.half + p.half) * 1.1 || !g.here, 9000);
      if (!g.here) return;
      await s.wait(900);
      p.loop(p.pick('scared'));
      const own = [q.x + facing(q) * hat.dx * q.cell, q.y - hat.dy * q.cell];
      it.flip = false;
      it.el.style.clipPath = '';
      await toss(s, it, [p.x + facing(p) * seat.x * p.cell, p.y - seat.y * p.cell], own, 520, 30);
      again = true;
      it.el.remove();
      await s._(p.act(has(p, 'snubbed') ? 'snubbed' : 'failed'));
      await s._(owner);
      s.world.count(p, 'hats');
    },
  },
  /* a snack lies there, and then it doesn't. Works from the other end of the page */
  tongue: {
    lead: p => !!p.pack.pranks?.tongue && !!p.pack.tongue,
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        T = p.pack.tongue,
        [g] = s.invite(true, q);
      if (!g) return;
      const [a, b] = p.range(),
        side = q.x - a > b - q.x ? -1 : 1, // where he will be, seen from the snack
        food = one(q.pack.foods),
        picture = q.pack.thing(food.id),
        own = !!q.pack.hands?.items[food.id] && !!q.pack.states.take;
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const x0 = own ? q.x + side * q.apart(food.id) : clamp(q.x + side * (q.half + (picture.w / 2 + 4) * u), a, b),
        y0 = s.ground.y;
      const free = p.room(clamp(x0 + side * rnd(120, 190) * u, a, b)),
        from = (free - x0) * side > 80 * u ? free : clamp(x0 + side * 150 * u, a, b);
      g.do(x => {
        x.dir = side;
        x.loop(x.idle());
      });
      await s.walk(from, 'run');
      p.dir = -side;
      const it = s.prop(picture, x0, y0, 'pxm-front');
      await it.up(380);
      const enjoys = g.do(async x => {
        if (!own) {
          await x.act('tap', { rate: 1.3 });
          x.loop(x.pick('quiet'));
          return;
        }
        /* it picks it up itself, and is so happy with it */
        it.el.style.visibility = 'hidden';
        await x.act('take', { item: food.id, dir: side });
        x.item = food.id;
        x.loop(x.pack.moves.carry.id, { item: food.id, rate: 0.5 });
        s.says(x, 'Yum!', 1300);
        const y = x.y;
        for (let i = 0; i < 2; i++) await x.over(300, t => (x.y = y - 9 * u * hill(t)));
        x.y = y;
        await x.wait(700);
      });
      p.loop(p.pick('quiet'));
      await s._(enjoys);
      p.loop(T.open);
      await s.wait(420);
      const mouth = () => [p.x + p.dir * T.at[0] * p.cell, p.y - T.at[1] * p.cell],
        goal = own ? holds(q) : [x0, y0 - (picture.h / 2) * u];
      let out = 0,
        full = false;
      s.line(
        T.colour,
        3 * u,
        () => {
          if (out < 0) return null;
          const [mx, my] = mouth();
          return [mx, my, lerp(mx, goal[0], out), lerp(my, goal[1], out)];
        },
        p,
      );
      await s.carry(170, t => (out = t));
      full = true;
      it.el.style.visibility = '';
      q.item = null;
      if (own) g.do(x => x.loop(x.pick('scared')));
      await s.carry(300, t => {
        out = 1 - t;
        const [mx, my] = mouth();
        it.at(lerp(mx, goal[0], out), lerp(my, goal[1], out) + (picture.h / 2) * u);
      });
      out = -1;
      it.away(0);
      const wonders = g.do(async x => {
        if (!own) await x.act('scared', { rate: 1.4 });
        s.says(x, '…?', 1300);
        for (const d of [-side, side, -side]) {
          x.dir = d;
          x.loop(x.pick('thinking'));
          await x.wait(700);
        }
        x.dir = side;
        x.loop(x.idle());
        await x.wait(900);
      }, 12000);
      await s._(p.act('tap', { rate: 1.2 }));
      if (full && has(p, 'hide')) await s._(p.act('hide'));
      else await s._(p.act('tickle'));
      await s._(wonders);
      await s._(g.do(x => x.act('failed', { rate: 1.2 })));
      s.world.count(p, 'tongue');
    },
  },
  /* whoever played the last trick gets a bucket of cold water, and they are even */
  revenge: {
    lead: p => !p.world || p !== p.world.together.culprit(),
    with: p => !p.world || p === p.world.together.culprit(),
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        T = s.world.together,
        bad = l.find(g => g.pet === T.culprit());
      if (!bad) return;
      const q = bad.pet,
        rest = l.filter(g => g !== bad),
        [a, b] = p.range(),
        side = p.x < q.x ? -1 : 1,
        /* room on both sides of him */
        x0 = clamp(q.x, a + 70 * u, Math.max(a + 70 * u, b - 70 * u));
      /* where he will come from: the nearer side. Somebody with a stick in the other hand comes with the bucket in front */
      const hand = dir => Math.sign(holds({ pack: p.pack, dir, x: 0, y: 0, cell: 1 })[0]),
        near = p.pack.turn === 'dir' && hand(1) === hand(-1) ? -hand(1) : p.nearer < 0 ? -1 : 1,
        sits = row([q, ...rest.map(g => g.pet)], x0, -near, near < 0 ? b - x0 : x0 - a);
      let wet = false,
        lies = false,
        done = false;
      const victim = bad.do(async x => {
        await come(x, s, x0, 'walk');
        lies = true;
        x.dir = -side;
        x.loop(x.pick('asleep'));
        await until(x, () => wet, 40000);
        await x.fall(0, -620);
        if (x.pack.loves?.includes('rain') && !x.pack.pranks?.chase) {
          /* that was lovely. Once more? */
          await x.act('done');
          await x.act('party', { rate: 1.1 });
          face(x, p.x);
          await x.act('thanks');
          done = true;
          return;
        }
        if (tough(x)) {
          /* it is gone before it has run down */
          s.sound('fire', { x: x.x });
          for (let i = 0; i < 26; i++) s.wait(i * 60).then(() => steam(s, x.x + rnd(-1, 1) * x.half, x.y - rnd(0.3, 1) * x.high));
          done = true;
          x.loop(x.pick('scared'));
          await x.wait(1600);
          face(x, p.x);
          await x.act('failed');
          return;
        }
        for (let i = 0, d = -side; i < 2; i++, d = -d) {
          const [c, e] = x.range();
          await x.stride(d > 0 ? Math.min(e, x.x + 190 * u) : Math.max(c, x.x - 190 * u), runs(x));
        }
        await x.walk(x.room());
        face(x, p.x);
        await x.act('snubbed' in x.pack.states ? 'snubbed' : 'failed');
        done = true;
      }, 60000);
      /* he goes to get it, the others wait on the other side of the bed */
      rest.forEach(g =>
        g.do(async x => {
          await come(x, s, clamp(sits.get(x), ...x.range()), 'run');
          face(x, x0);
          x.loop(x.idle());
        }),
      );
      await s.walk(near < 0 ? a : b, 'run');
      await s.duck();
      await s.wait(600);
      /* it hangs from his mouth or his hand, in his own drawing. One a mascot of yours has is only in front of it */
      const own = pail(p),
        it = own ? null : held(s, PAIL, p, 0.5),
        tip = (a, full) => p.loop(p.pack.moves.carry.id, { item: (p.item = pail(p, a, full)), rate: 0.01 });
      p.item = own || null;
      await s._(until(p, () => lies || !bad.here, 8000));
      await s.rise();
      const at = clamp(
          x0 + (p.x < x0 ? -1 : 1) * (own ? wide(q) + Math.abs(holds(p)[0] - p.x) + 10 * u : q.half + p.half + 8 * u),
          a,
          b,
        ),
        d = Math.sign(x0 - at) || 1;
      const close = clamp(at - d * 40 * u, a, b);
      await (own ? s._(p.stride(close, p.pack.moves.carry)) : s.walk(close));
      await s._(
        p.stride(at, own ? { ...p.pack.moves.carry, rate: 0.5 } : p.pack.moves.sneak || { ...p.pack.moves.walk, rate: 0.6 }),
      );
      p.dir = d;
      if (own) tip(0, true);
      else p.loop(p.idle());
      await s.wait(900);
      if (own) {
        /* it swings back, and then all of it goes over the one asleep */
        s.sound('creak', { x: p.x, loud: 0.5 });
        for (const a of [-0.3, -0.6, -0.8]) {
          tip(a, true);
          await s.wait(110);
        }
        await s.wait(260);
        s.sound('whoosh', { x: p.x });
        for (const a of [-0.2, 0.5]) {
          tip(a, true);
          await s.wait(50);
        }
        tip(1.2, true);
      } else {
        it.dy = z => z.high * 0.9 + it.h * 0.4;
        await s.carry(260, t => {
          it.tilt = d * 1.9 * ease(t);
        });
      }
      const [hx, hy] = own ? holds(p) : [p.x + d * p.reach * 0.9, p.y - p.high],
        [bx, by] = own ? [hx + d * 7 * p.cell, hy + 6 * p.cell] : [hx, hy],
        over = own ? Math.min(-10 * u, s.ground.y - q.high - 14 * u - by) : 0; // in a bow, so it comes down on top
      for (let i = 0; i < 60; i++)
        s.bit(bx + rnd(-3, 3) * u, by, {
          color: one(['#6cc4ec', '#c8ecff', '#4a8fe0']),
          size: rnd(2, 4) * u,
          delay: i * 5,
          ms: 460,
          to: [
            ...(own ? [[(q.x - bx) * rnd(0.45, 0.6), over + rnd(-4, 9) * u, 1]] : []),
            [q.x - bx + rnd(-16, 16) * u, s.ground.y - by - rnd(0, 24) * u, 0.8],
          ],
        });
      if (own) s.wait(130).then(() => tip(1.9, false));
      await s.wait(330);
      wet = true;
      s.sound('splash', { x: q.x, loud: 1 });
      splash(s, q.x, s.ground.y - q.high * 0.5, 44, 60);
      s.every(140, () => {
        if (!done && !q.gone)
          s.bit(q.x + rnd(-1, 1) * q.half, q.y - rnd(0.2, 0.9) * q.high, {
            color: '#8fd4f5',
            size: 2 * u,
            ms: 480,
            to: [[0, 26 * u, 0]],
          });
      });
      for (const g of rest) g.do(x => x.act('tickle').then(() => x.loop(x.pick('party'))));
      await s.wait(500);
      let left = null;
      if (own) {
        for (const a of [1.2, 0.5, 0]) {
          tip(a, false);
          await s.wait(70);
        }
        /* down with it, his mouth is needed for laughing */
        const empty = p.item;
        p.item = null;
        await s.play(p.pick('give'), { item: empty, dir: d, had: true, steady: true });
        left = s.prop(PAIL, p.x + d * p.lays, s.ground.y);
      } else {
        await s.carry(240, t => (it.tilt = d * 1.9 * (1 - ease(t))));
        it.dy = null;
      }
      p.loop(p.pick('party'));
      await s.wait(own ? 1500 : 2600);
      if (own) await left.down(260);
      else it.away();
      s.burst(
        p.x + d * (own ? p.lays : p.reach * 0.75),
        own ? s.ground.y - 6 * u : p.y - p.high * 0.4,
        ['#ffffff', '#cfc8d4'],
        8,
        24 * u,
        3 * u,
      );
      await s._(victim);
      T.even(q);
      for (const x of [p, ...rest.map(g => g.pet)]) s.world.count(x, 'revenge');
    },
  },
  /* one counts, the others hide. They are not very good at it */
  hide: {
    lead: anybody,
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        { x0, x1 } = s.ground,
        [a, b] = p.range(),
        left = p.x - a < b - p.x,
        d = left ? 1 : -1,
        /* what somebody can hide behind, with room to walk between */
        need = Math.max(...l.map(g => g.pet.half * 2)) + 26 * u,
        n = Math.min(l.length, Math.max(1, Math.floor((x1 - x0 - p.half * 4) / need))),
        hiders = mix(l).slice(0, n),
        step = (x1 - x0 - p.half * 3) / n,
        winter = s.world.settings.season && [11, 0, 1].includes(new Date().getMonth());
      const spots = hiders.map((g, i) => (left ? x0 + p.half * 3 : x1 - p.half * 3) + d * step * (i + 0.5));
      await s.walk(left ? a : b, 'run');
      p.dir = -d;
      p.loop(p.pick('quiet'));
      const kinds = mix([BUSH, CRATE, winter ? SNOWY : BUSH, BUSH, CRATE]),
        bare = g => has(g.pet, 'hide');
      const props = hiders.map((g, i) => (bare(g) ? null : stand(s, kinds[i % kinds.length], spots[i], 'pxm-front')));
      await put(s, props.filter(Boolean));
      const found = new Set(),
        hidden = new Set(); // whoever has got there
      hiders.forEach((g, i) =>
        g.do(async x => {
          await x.wait(i * 200);
          await come(x, s, spots[i], 'run');
          x.dir = -d;
          if (bare(g)) {
            /* it needs nothing to hide behind */
            hidden.add(g);
            await until(x, () => p.dir === d, 60000);
            while (!found.has(g)) await Promise.race([x.act('hide', { rate: 0.6 }), until(x, () => found.has(g), 20000)]);
            return;
          }
          x.loop(x.pick('quiet'));
          await x.over(260, t => (x.sink = 0.42 * t));
          hidden.add(g);
          await until(x, () => found.has(g), 60000);
          await x.over(160, t => (x.sink = 0.42 * (1 - t)));
          x.sink = 0;
          await x.fall(0, -520);
          await x.act('tickle', { rate: 1.2 });
          x.loop(x.idle());
        }, 70000),
      );
      for (const g of l) if (!hiders.includes(g)) g.do(x => (face(x, p.x), x.loop(x.pick('quiet'))));
      /* it counts to ten, and on for as long as somebody is still on the way */
      for (let i = 1; i <= 10 || (i <= 30 && hiders.some(g => g.here && !hidden.has(g))); i++) {
        p.say(String(i), null, 690);
        s.world.sounds.effect('tick', { x: p.x, pitch: 0.8 + Math.min(i, 10) * 0.06 }); // higher the closer it gets to ten
        await s.wait(700);
      }
      p.dir = d;
      if (l.length < 3) await s._(p.act('meet', { rate: 1.3 }));
      let best = null;
      for (const [i, g] of hiders.entries()) {
        if (!g.here) continue;
        const beside = clamp(spots[i] - d * (g.pet.half + p.half * 0.7), a, b);
        await s.walk(beside, n > 2 && !i ? 'run' : 'walk');
        p.dir = d;
        p.loop(p.pick('thinking'));
        s.sound('giggle', { by: g.pet, loud: 0.5 }); // it can't help it
        await s.wait(n > 2 ? 700 : 1100);
        if (bare(g)) {
          if (!best?.here) best = g; // looks right through them, and the first one wins
          await s.jump(s.ground, clamp(spots[i] + d * (g.pet.half + p.half), a, b), { high: g.pet.high + 14 * u });
          continue;
        }
        found.add(g);
        s.sound('tada');
        props[i].el.animate(
          [0, 2, -2, 2, 0].map(k => ({ marginLeft: k * u + 'px' })),
          { duration: 200 },
        );
        await s._(p.act(has(p, 'shout') ? 'shout' : 'meet', { rate: 1.5 }));
        s.world.count(p, 'found');
      }
      await put(s, props.filter(Boolean), false);
      if (!best?.here) for (const g of hiders) found.add(g);
      if (best?.here) {
        for (const k of [-d, d, -d]) {
          p.dir = k;
          p.loop(p.pick('thinking'));
          await s.wait(700);
        }
        for (const g of hiders) found.add(g); // nobody goes on hiding
        await s.wait(900);
        s.burst(best.pet.x, best.pet.y - best.pet.high, NOTES, 20, 70 * u, 2 * u);
        s.sound('tada', { x: best.pet.x });
        for (const g of l) g.do(x => x.act(g === best ? 'party' : 'tickle'));
        s.world.count(best.pet, 'hidden');
        await s._(p.act('failed', { rate: 1.2 }));
      } else {
        for (const g of l) g.do(x => x.act('party'));
        await s._(p.act('done'));
      }
    },
  },
  /* a penalty each */
  goal: {
    lead: anybody,
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        tell = teller(s, l),
        all = everyone(s, l),
        { x0, x1, y } = s.ground,
        mid = (x0 + x1) / 2,
        right = p.x < mid,
        d = right ? 1 : -1,
        keeper = one(l).pet,
        line = (right ? x1 : x0) - d * (30 * u + keeper.half),
        team = all.filter(q => q !== keeper),
        most = Math.max(...team.map(q => q.half)),
        /* the ball lies as far away as it can with everybody behind it who waits for a turn */
        queue = team.reduce((n, q) => n + q.half * 1.8, 0),
        free = x1 - x0 - 60 * u - keeper.half * 2 - most * 2.2 - 26 * u,
        spot = line - d * clamp(free - queue, 90 * u, 240 * u),
        k = Math.min(1, Math.max(0.4, (free - Math.abs(line - spot)) / queue)),
        places = new Map();
      let at = spot - d * (most * 2.2 + 26 * u);
      for (const q of team) {
        places.set(q, at - d * q.half * 0.9 * k);
        at -= d * q.half * 1.8 * k;
      }
      const net = { ...GOAL };
      if (right) net.px = GOAL.px.map((_, i) => GOAL.px[i]);
      else net.px = GOAL.px.map((_, i) => GOAL.px[Math.floor(i / 26) * 26 + 25 - (i % 26)]);
      const goal = stand(s, net, (right ? x1 : x0) - d * 15 * u, 'pxm-back');
      const ready = tell(keeper, async x => {
        await come(x, s, line);
        x.dir = -d;
        x.loop(x.idle());
      });
      await put(s, [goal]);
      await s.all(
        team.map(q =>
          tell(q, async x => {
            await come(x, s, clamp(places.get(x), ...x.range()));
            x.dir = d;
            x.loop(x.idle());
          }),
        ),
      );
      await s._(ready); // nobody shoots at an empty goal
      const kid = s.little({ x: s.inside((line + spot) / 2) });
      kid.rise();
      const ball = s.prop({ w: BALL_SIZE, h: BALL_SIZE, px: BALL }, spot, y, 'pxm-front');
      ball.up();
      ball.el.style.transformOrigin = '50% 50%';
      const bird = referee(s),
        cheat = cheater(team.slice(0, 3), s);
      if (bird) await bird.come((right ? x1 : x0) - d * 15 * u, y - net.h * u);
      let goals = 0,
        plugged = false;
      for (const q of team.slice(0, 3)) {
        if (q !== p && !l.find(g => g.pet === q)?.here) continue;
        ball.at(spot, y);
        if (q === cheat && bird) {
          /* nobody is looking, so the ball can lie a little nearer. Somebody is always looking */
          const near = line - d * (keeper.half + 44 * u);
          await tell(q, async x => {
            await x.walk(spot - d * x.half * 0.8);
            const a = x.x,
              to = near - d * x.half * 0.8,
              /* on tiptoe if it gets there in good time that way */
              need = m => Math.abs(to - a) / u / (m.speed * x.pack.fps(m.id) * 2.4),
              { sneak, walk } = x.pack.moves,
              m = sneak && need(sneak) < 3 ? sneak : walk;
            let over = false;
            s.steps.add(() => {
              if (x.x === a && ball.near === undefined) return true;
              const b = clamp(x.x + d * x.half * 0.8, ...(right ? [spot, near] : [near, spot]));
              ball.near = b;
              ball.at(b, y, 0, (b - spot) / (6 * u));
              if (!over && kid.alive && Math.abs(b - kid.x) < 20 * u) {
                over = true;
                kid.hop(34);
              }
              return !ball.stop;
            });
            await x.stride(to, { ...m, rate: Math.max(m.rate || 1, need(m)) });
            x.loop(x.pick('quiet'));
          });
          ball.stop = true;
          const red = await bird.foul(q, tell);
          s.carry(500, t => ball.at(lerp(near, spot, t), y - 20 * u * hill(t), 0, -8 * t));
          if (red) {
            tell(q, async x => {
              await x.walk(clamp(mid - d * 9999, ...x.range()));
              x.dir = d;
              x.loop(sulks(x));
            });
            await s.wait(700);
            continue;
          }
          await tell(q, x => x.walk(clamp(places.get(x), ...x.range())));
        }
        /* He takes a megaphone to the one who runs up, and the ball ends up in it. With his next word it comes out again */
        const plug = !plugged && keeper.pack.plugs && s.world.odds.rare('plug', s.asked),
          save = plug || Math.random() < 0.42,
          high = rnd(4, 26) * u,
          into = (right ? x1 : x0) - d * 12 * u,
          hands = line - d * keeper.half * 0.6;
        await tell(q, async x => {
          await x.walk(clamp(spot - d * (x.half + 26 * u), ...x.range()));
          x.dir = d;
          x.loop(x.idle());
          await x.wait(400);
          await x.stride(spot - d * x.half * 0.95, x.pack.moves.run || x.pack.moves.walk);
        });
        if (plug) {
          plugged = true;
          const { id, x: far, y: up, hits, out } = keeper.pack.plugs,
            c = keeper.cell,
            f = n => s._(until(keeper, () => keeper.player.id !== id || keeper.player.f >= n, 6000)),
            mouth = () => [keeper.x - d * far * c, y - up * c + (ball.h || 0) / 2];
          tell(keeper, async x => {
            x.dir = -d;
            await x.play(id);
            x.loop(x.idle());
          });
          await s._(until(keeper, () => keeper.player.id === id, 3000));
          await f(hits - 10);
          tell(q, x => x.act('kick', { rate: 1.6 }));
          await s.carry(330, t => {
            const [a, b] = mouth();
            ball.at(lerp(spot, a, t), lerp(y, b, t) - 14 * u * hill(t));
          });
          s.world.sounds.effect('thump', { x: keeper.x, loud: 0.6 });
          s.burst(...mouth(), ['#ffffff', '#ffd45e'], 8, 24 * u, 2 * u);
          let stuck = true;
          s.steps.add(() => stuck && (ball.at(...mouth()), true));
          await f(out);
          stuck = false;
          s.world.sounds.effect('boing', { x: keeper.x, loud: 0.8 });
          const [a, b] = mouth();
          await s.carry(800, t => ball.at(lerp(a, spot, t), lerp(b, y, t * t) - 40 * u * hill(t), 0, -d * 12 * t));
          tell(q, x => x.act('failed', { rate: 1.6 }));
          s.world.count(keeper, 'saves');
          await s.wait(900);
          tell(q, async x => {
            await x.walk(clamp(places.get(x), ...x.range()));
            x.dir = d;
            x.loop(x.idle());
          });
          continue;
        }
        tell(q, x => x.act('kick', { rate: 1.6 }));
        tell(keeper, async x => {
          await x.wait(120);
          if (save || Math.random() < 0.5) await x.jump(s.ground, x.x - d * 4 * u, { high: 24 * u });
          else await x.act('scared', { rate: 1.6 });
          x.dir = -d;
          x.loop(x.idle());
        });
        const to = save ? hands : into;
        await s.carry(430, t => ball.at(lerp(spot, to, t), y - high * t - 16 * u * hill(t)));
        if (save) {
          s.burst(hands, y - high, ['#ffffff', '#ffd45e'], 8, 24 * u, 2 * u);
          s.sound('groan', { x: mid });
          tell(q, x => x.act('failed', { rate: 1.6 }));
          await s.carry(700, t =>
            ball.at(lerp(hands, spot + d * 40 * u, t), y - high * (1 - t) - 50 * u * Math.abs(Math.sin(t * 7)) * (1 - t)),
          );
          s.world.count(keeper, 'saves');
        } else {
          goals++;
          s.sound('crowd', { x: mid });
          s.bit(mid, y - 96 * u, {
            text: 'GOAL!',
            color: '#ffd45e',
            size: 30,
            ms: 1300,
            to: [
              [0, -10, 1],
              [0, -22, 0],
            ],
          });
          s.burst(q.x, q.y - q.high, NOTES, 16, 60 * u, 2 * u);
          tell(q, x => x.act('party', { rate: 1.2 }));
          await s.carry(420, t => ball.at(into, y - high * (1 - t) * (1 - t)));
          s.world.count(q, 'goals');
        }
        await s.wait(900);
        tell(q, async x => {
          await x.walk(clamp(places.get(x), ...x.range()));
          x.dir = d;
          x.loop(x.idle());
        });
      }
      ball.down();
      const won = goals * 2 >= Math.min(3, team.length);
      if (kid.alive) kid.hop();
      await s.all(all.map(q => tell(q, x => x.act((q === keeper) !== won ? 'party' : 'failed'))));
      await s.all([put(s, [goal], false), bird?.leave()]);
    },
  },
  /* everything he does, they do. He notices */
  copy: {
    lead: anybody,
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet;
      await s.gather(l);
      const mid = (s.ground.x0 + s.ground.x1) / 2,
        same = async (state, o, stay) => {
          const rest = l.map((g, i) =>
            g.do(async x => {
              await x.wait(260 + i * 170);
              x.dir = p.dir;
              await x.act(has(x, state) ? state : 'failed', o);
              if (stay) return;
              x.dir = p.dir;
              x.loop(x.idle());
            }),
          );
          await s._(p.act(state, o));
          if (!stay) p.loop(p.idle());
          await s.all(rest);
        };
      p.dir = p.x < mid ? 1 : -1;
      await same('hello', { rate: 1.3 });
      p.dir = -p.dir;
      p.loop(p.idle());
      await s.wait(500);
      await same('kick', { rate: 1.2 });
      /* he looks at them; they look at something else */
      for (const g of l) g.do(x => ((x.dir = -x.dir), x.loop(x.idle())));
      p.dir = -p.dir;
      p.loop(p.pick('thinking'));
      await s.wait(1700);
      await same('tickle', { rate: 1.2 });
      await same(has(p, 'faint') ? 'faint' : 'failed', { rate: 1.1 }, true);
      /* now they are all lying there, and he gets up again */
      if (has(p, 'revive')) await s._(p.act('revive', { rate: 1.4 }));
      await s._(p.act('done'));
      await s.all(l.map(g => g.do(x => x.act(has(x, 'revive') ? 'revive' : 'tap'))));
    },
  },
  /* Everybody waits with an instrument until it is their turn, and plays from their first note on. Whoever sings comes last,
     for a whole round. Once in a while he can't wait */
  band: {
    lead: p => has(p, 'music'),
    several: true,
    whole: true,
    mood: 2,
    play: async (s, l, { early = s.world.odds.rare('early', s.asked) } = {}) => {
      const p = s.pet,
        u = s.u,
        tell = teller(s, l),
        all = everyone(s, l),
        singer = all.find(q => has(q, 'mic')) || all.find(q => sings(q.pack.sounds?.plays)),
        others = mix(all).filter(q => q !== singer);
      /* the parts are made while they find their places */
      const tuning = Promise.resolve(s.world.sounds.jam?.(all));
      s.risks.push(() => tuning.then(m => m?.stop()));
      await s.gather(l);
      s.star = singer; // in front, with his microphone
      const { spots, dirs } = lineUp(all, singer, s.ground, u),
        wait = q => {
          q.dir = dirs.get(q);
          q.loop(q.pick(has(q, 'ready') ? 'ready' : 'quiet'));
        };
      const ready = s.all(
        all.map(q => tell(q, async x => (await come(x, s, clamp(spots.get(x), ...x.range()), 'walk'), wait(x)))),
      );
      s.shade(0.45);
      const music = await s._(tuning);
      await ready;
      if (singer && has(singer, 'mic')) await tell(singer, async x => (await x.act('mic'), wait(x)));
      else await s.wait(900);

      const BAR = (ROUND * 1000) / 4,
        playing = new Map(), // and what it looks like when they do
        t0 = now() + 50,
        at = q => q.player.id === playing.get(q),
        /* until just before a bar, and then exactly on it */
        bar = async (n, q) => {
          await s.wait(Math.max(0, t0 + n * BAR - 90 - now()));
          music?.join(q);
          await s.wait(Math.max(0, t0 + n * BAR - now()));
          const id = q.pick(has(q, 'music') ? 'music' : 'party');
          playing.set(q, id);
          return tell(q, x => x.loop(id));
        };
      music?.again();
      s.every(380, () => {
        for (const q of playing.keys()) if (at(q) && Math.random() < 0.7) note(s, q);
      });
      /* you took somebody away from it: nothing is heard of an instrument nobody plays */
      s.every(120, () => {
        for (const q of playing.keys()) at(q) ? music?.join(q) : music?.rest(q);
      });
      /* a new one every bar */
      for (let i = 0; i < others.length; i++) {
        await bar(i, others[i]);
        if (early && singer && has(singer, 'early') && i === Math.min(1, others.length - 1))
          tell(singer, async x => (await x.act('early'), wait(x)));
      }
      /* the song begins with the next round, but not before he is done being embarrassed */
      let sung = Math.ceil((others.length + (early ? 1 : 0)) / 4) * 4;
      if (early && sung < 8) sung = 8;
      if (singer) await bar(sung, singer);
      s.every(520, () => s.burst(one(all).x + rnd(-30, 30) * u, s.ground.y - rnd(60, 110) * u, NOTES, 10, 40 * u, 2 * u));
      await s.wait(t0 + (sung + 4) * BAR - now()); // once round with everybody in it
      playing.clear();
      for (const q of others) tell(q, wait);
      /* he had the last word, and he knows it */
      const drop = singer && tell(singer, x => x.act(has(x, 'micdrop') ? 'micdrop' : 'done'), 7000);
      music?.stop(); // only now, or they would play on alone
      await s.wait(singer ? 3000 : 400);
      s.sound('tada');
      s.shade(0);
      for (const q of all) s.world.count(q, 'band');
      await s.all(all.map(q => (q === singer ? drop : tell(q, x => x.act('done'), 7000))));
    },
  },
  /* Music is on and they listen to it, all to the same beat (beat.js). First they only nod along; then one after another
     takes out what it hears its music with, and at the end everything goes back to where it came from. Is there real music on
     this computer (`hears` of the world), they listen to that, for as long as it lasts */
  listen: {
    lead: p => has(p, 'nod'),
    with: q => has(q, 'nod'),
    several: true,
    mood: 1,
    play: async (s, l) => {
      const w = s.world,
        all = everyone(s, l),
        tell = teller(s, l),
        real = !!w.hears,
        width = all.reduce((n, q) => n + q.half * 3, 0),
        floor = w.together.stage(s.pet, width),
        { spots, dirs, gear } = places(all, floor, s.u, others(w, all, floor.key));
      await s.all(
        all.map(q =>
          tell(q, async x => {
            const to = clamp(spots.get(x), ...x.range(floor));
            if (x.key !== floor.key) await x.jump(floor, to);
            else if (Math.abs(to - x.x) > 3) await x.walk(to);
            x.dir = dirs.get(x);
            nod(x);
          }),
        ),
      );
      let quiet = 0; // since when nothing is heard any more; the moment between two songs doesn't count
      const on = () => {
        if (!real || w.hears) quiet = 0;
        else quiet ||= now();
        return !quiet || now() - quiet < 800;
      };
      const start = Math.ceil((now() + 300) / BAR) * BAR,
        step = gear.size > 5 ? BAR / 2 : BAR,
        end = start + (gear.size + 1) * step + (real ? rnd(16, 30) * 1000 : 5 * BAR);
      await s.wait(start - now());
      const music = !real && s.asked && s.music('groove', { loop: true });
      s.every(BAR / 2, () => {
        for (const q of all) if (!has(q, 'listen') && !q.gone && q.player.id === q.pick('nod')) note(s, q);
      });
      await s.all(
        mix([...gear]).map((q, i) =>
          tell(q, async x => (await listen(x, start + (i + 1) * step, end, on), nod(x)), end - start + 9000),
        ),
      );
      while (on() && now() < end) await s.wait(200);
      music?.stop?.();
      await s.wait(BAR / 4);
    },
  },
  /* A carol, each with a voice of its own (carol.js has the words and who sings when). It snows for
     as long as they sing. Without sound it is just as pretty */
  carol: {
    lead: () => true,
    several: true,
    whole: true,
    mood: 2,
    play: async (s, l) => {
      const all = everyone(s, l),
        tell = teller(s, l),
        u = s.u,
        singing = new Map();
      await s.gather(l);
      const mid = (Math.min(...all.map(q => q.x)) + Math.max(...all.map(q => q.x))) / 2;
      s.shade(0.45);
      s.every(110, () => {
        const y = s.ground.y;
        s.bit(rnd(0, s.w), 0, {
          color: one(['#ffffff', '#dbe8f4', '#f3f6ff']),
          size: one([1, 2, 2, 3]) * u,
          ms: rnd(4200, 6800),
          to: [
            [rnd(-20, 20) * u, y * 0.5, 0.9],
            [rnd(-30, 30) * u, y, 0.7],
          ],
        });
      });
      for (const q of all)
        tell(q, x => {
          if (Math.abs(mid - x.x) > 4) face(x, mid);
          x.loop(x.pick('quiet'));
        });
      await s.wait(1100);
      const song = carolFor(
          all.map(q => q.pack.id),
          heights(all),
        ),
        music = Promise.resolve(s.world.sounds.sing?.(all));
      s.risks.push(() => music.then(m => m?.stop())); // when it is over, or somebody interrupts it
      await s._(music);
      const t0 = now();
      let line = -1;
      s.every(230, () => {
        for (const [q, on] of singing) if (on && Math.random() < 0.28) note(s, q);
      });
      while (now() - t0 < song.length * 1000) {
        const t = (now() - t0) / 1000,
          i = song.words.findLastIndex(w => w[0] <= t);
        if (i > line) {
          line = i;
          s.say(song.words[i][1], 1000 * ((song.words[i + 1]?.[0] ?? song.length) - song.words[i][0]) - 150);
        }
        for (const q of all) {
          const on = (song.parts[q.pack.id] || []).some(([at, d]) => t >= at && t < at + d);
          if (singing.get(q) === on) continue;
          singing.set(q, on);
          tell(q, x => x.loop(x.pick(on ? (has(x, 'sing') ? 'sing' : 'music') : 'quiet')));
        }
        await s.wait(50);
      }
      singing.clear();
      await s.wait(500);
      s.shade(0);
      for (const q of all) {
        s.burst(q.x, q.y - q.high, NOTES, 14, 50 * u, 2 * u);
        s.world.count(q, 'carol');
      }
      await s.all(all.map(q => tell(q, x => x.act('party', { rate: 1.3 }), 7000)));
    },
  },
  /* a story by the fire. There is something behind him */
  story: {
    lead: p => !!p.pack.pranks?.story && !!p.pack.anims.campfire,
    several: true,
    mood: 2,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        { x1, y } = s.ground;
      await s.walk(Math.min(p.x, x1 - p.half - 56 * u), 'run');
      await s.gather(l, 52 * u, -22 * u); // and with room for what is behind him
      p.dir = 1;
      const watch = g => g.do(x => (face(x, p.x), x.loop(x.pick('quiet'))));
      l.forEach(watch);
      s.shade(0.62);
      const dim = s.glow(p.x + 8 * u, y); // for a shadow to be seen in
      await s.play('marshmallow', { rate: 1.8 });
      p.loop(p.pick(has(p, 'tale') ? 'tale' : 'asleep'));
      /* its own shadow, and it grows. It starts right behind him, as large as he is, so nothing appears out of nowhere */
      const shape = outline(p.pack, p.pick('party'), 8, p.pack.dress(p.wears, p.colour)),
        left = (p.x - p.view.x0) / u,
        max = Math.max(1.2, Math.min(3, (y - p.view.y0 - 10) / (shape.h * u))),
        lean = clamp(shape.foot * max - left, 0, 24), // near the edge of the page it leans in, and none of its face is cut off
        size = room(shape, max, lean + SWAY),
        wall = { ...size, px: cast(shape, size, { size: 1 }) },
        dark = s.prop(wall, p.x, y, 'pxm-back');
      let big = 1,
        open = 0,
        x = p.x,
        drawn = 0;
      const st = dark.el.style;
      s.tick(t => {
        dark.at(x, y);
        if (t - drawn < 66) return true; // as often as the others are drawn, or its edge would swim
        drawn = t;
        const k = (big - 1) / Math.max(0.1, max - 1);
        paint(dark.el, size.w, size.h, cast(shape, size, { size: big, lean: k * (lean + SWAY * Math.sin(t / 620)), open }));
        return true;
      });
      st.opacity = 0;
      st.transition = 'opacity .8s';
      void dark.el.offsetWidth;
      st.opacity = 0.88;
      for (const [k, g] of [
        [0.35, null],
        [0.7, one(l)],
        [1, one(l)],
      ]) {
        const from = big,
          to = 1 + (max - 1) * k;
        g?.do(async x => {
          await x.act('scared', { rate: 1.2 });
          x.loop(x.pick('quiet'));
        });
        await s.carry(1500, t => (big = lerp(from, to, ease(t))));
        await s.wait(500);
      }
      await s.carry(260, t => (open = lerp(0.4, 1, t)));
      for (const g of l) g.do(x => x.loop(x.pick('scared')));
      await s.wait(1100);
      s.says({ x: p.x + (lean / 2) * u, y: y - 33 * max * u }, 'BOO!', 1300); // over its eyes
      /* into the arms of the one who never minds, or of the biggest */
      const brave = l.find(g => has(g.pet, 'unmoved')) || l.reduce((m, g) => (size(g.pet) > size(m.pet) ? g : m)),
        rest = l.filter(g => g !== brave);
      brave.do(x => (face(x, p.x), x.loop(x.pick(has(x, 'unmoved') ? 'unmoved' : 'scared'))));
      const pile = rest.map((g, i) =>
        g.do(async x => {
          await x.fall(0, -rnd(420, 560));
          const q = brave.pet,
            top = q.y - back(q);
          if (!i && !tough(x)) {
            await hop(x, q.x, top, 40 * u, 480);
            x.loop(x.pick('scared'));
            await x.wait(2600);
            await x.fall(-(q.dir || 1) * 130, -220);
            await x.walk(x.room());
          } else {
            await x.jump(s.ground, clamp(q.x + (i % 2 ? 1 : -1) * (q.half + x.half) * 0.62, ...x.range()), { high: 50 * u });
            face(x, p.x);
            x.loop(x.pick('scared'));
            await x.wait(2000);
            await x.walk(x.room());
          }
        }, 14000),
      );
      await s.wait(1600);
      /* and then it was only one of the little ones */
      const from = big,
        there = s.inside(p.x - (p.half + 14 * u));
      s.shade(0.25);
      dim();
      await s.carry(700, t => {
        const k = ease(t);
        big = lerp(from, 0.4, k);
        x = lerp(p.x, there, k);
        open = Math.max(0, 1 - 3 * t);
      });
      const kid = s.little({ x: there });
      kid.rise().then(() => kid.alive && kid.set('happy'));
      dark.away(400);
      await s._(p.act('tickle'));
      s.shade(0);
      await s.all(pile);
      for (const x of everyone(s, l)) s.world.count(x, 'story');
      await s.all(l.map(g => g.do(x => x.act('tickle', { rate: 1.3 }))));
    },
  },
  /* everybody in the picture? */
  photo: {
    lead: anybody,
    several: true,
    whole: true,
    mood: 2,
    play: async (s, l) => {
      const p = s.pet,
        u = s.u,
        tell = teller(s, l),
        all = everyone(s, l),
        [a, b] = p.range(),
        d = p.x - a < b - p.x ? -1 : 1;
      await s.gather(l, 0, d * 30 * u); // with room for the camera
      const own = p.x,
        x = clamp(
          d < 0 ? Math.min(...all.map(q => q.x - q.half)) - 34 * u : Math.max(...all.map(q => q.x + q.half)) + 34 * u,
          s.ground.x0 + 10 * u,
          s.ground.x1 - 10 * u,
        );
      const cam = { ...CAMERA };
      if (d < 0) cam.px = CAMERA.px.map((_, i) => CAMERA.px[Math.floor(i / 15) * 15 + 14 - (i % 15)]);
      const box = stand(s, cam, x, 'pxm-front');
      await put(s, [box]);
      await s.walk(clamp(x - d * (p.half + 8 * u), a, b), 'run');
      p.dir = d;
      await s._(p.act('take', { rate: 1.3, item: p.pack.hands && lend(p.pack, 'nothing') })); // only the button
      for (const g of l) g.do(z => ((z.dir = d), z.loop(z.pick('party'))));
      s.every(500, () => s.bit(x, box.y - 23 * u, { color: '#ff5f6d', size: 3 * u, ms: 240, to: [[0, 0, 1]] }));
      await s.walk(own, 'run');
      p.dir = d;
      p.loop(p.pick('party'));
      const away = l.length > 1 && Math.random() < 0.6 ? one(l) : null; // there is always one
      away?.do(z => ((z.dir = -d), z.loop(z.pick('moment'))));
      await s.wait(1500);
      const flash = s.box(0, 0, s.w, s.h, 'background:#fff;opacity:0;z-index:6;transition:opacity .08s');
      void flash.el.offsetWidth;
      flash.el.style.opacity = 0.9;
      const shot = picture(s, all);
      shot.el.style.opacity = 0; // still in the camera
      await s.wait(110);
      flash.away(500);
      await s.wait(500);
      for (const q of all) tell(q, z => z.loop(z.idle()));
      /* it comes out of the camera, and everybody wants to see it */
      const W = shot.w * shot.k,
        H = shot.h * shot.k,
        cx = clamp((Math.min(...all.map(q => q.x)) + Math.max(...all.map(q => q.x))) / 2, W / 2 + 8, s.w - W / 2 - 8),
        cy = Math.max(H / 2 + W * 0.026 + 16, s.ground.y - Math.max(...all.map(q => q.high)) - H / 2 - 26 * u);
      const at = (px, py, z, turn) => {
        shot.el.style.transform = `translate(${crisp(px - W / 2)}px,${crisp(py - H / 2)}px) rotate(${turn}deg) scale(${z})`;
      };
      at(x, box.y - 18 * u, 0.08, -14);
      shot.el.style.opacity = 1;
      await s.carry(760, t => at(lerp(x, cx, ease(t)), lerp(box.y - 18 * u, cy, ease(t)), 0.08 + 0.92 * ease(t), -14 + 11 * t));
      s.burst(cx, cy, NOTES, 18, W * 0.5, 2 * u);
      await s.wait(3400);
      const laugh = s.all(all.map(q => tell(q, z => z.act(z === away?.pet ? 'failed' : 'tickle'), 7000)));
      await s.wait(1500);
      await s.carry(520, t => {
        at(cx, cy - 20 * u * ease(t), 1 - 0.2 * t, -3);
        shot.el.style.opacity = 1 - t;
      });
      await laugh;
      await put(s, [box], false);
      for (const q of all) s.world.count(q, 'photo');
    },
  },
  /* one yawns, and that was that */
  yawn: {
    lead: p => !!p.pack.anims.yawn,
    several: true,
    mood: 1,
    play: async (s, l) => {
      const p = s.pet,
        line = [...l].sort((a, b) => Math.abs(a.pet.x - p.x) - Math.abs(b.pet.x - p.x)),
        yawn = x => x.play(x.pack.anims.yawn ? 'yawn' : x.pick('moment'), { rate: 1.1 });
      let dawn = false;
      line.forEach((g, i) =>
        g.do(async x => {
          x.loop(x.idle());
          await x.wait(1500 + i * 1300);
          await yawn(x);
          x.loop(x.pick('asleep'));
          await until(x, () => dawn, 40000);
          await x.wait(i * 250);
          await x.act('waking', { rate: 1.2 });
        }, 1),
      );
      await s._(yawn(p));
      p.loop(p.idle());
      await s.wait(1500 + line.length * 1300 + 900);
      /* and it doesn't stop at the big ones */
      const kids = [...s.world.littles].filter(k => k.pet === p || l.some(g => g.pet === k.pet)).slice(0, 4);
      for (let i = 0; i < 4; i++) {
        if (kids[i]) s.sound('yawn', { by: kids[i].pet, x: kids[i].x, loud: 0.35, pitch: 1.9 + i * 0.12 });
        await s.wait(325);
      }
      /* now he is the only one who is awake */
      for (const g of [line[0], line.at(-1)]) {
        face(p, g.pet.x);
        p.loop(p.pick('thinking'));
        await s.wait(1000);
      }
      await s._(yawn(p));
      p.loop(p.pick('asleep'));
      await s.wait(6000);
      dawn = true;
      await s._(p.act('waking', { rate: 1.2 }));
      await s.wait(line.length * 250 + 600);
    },
  },
  /* half for you, half for me. Also the way to say sorry */
  share: {
    lead: anybody,
    mood: 4,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q);
      if (!g) return;
      const sour = s.world.together.mood(p, q) < -2,
        d = q.x > p.x ? 1 : -1,
        foods = p.pack.foods.filter(f => !WHOLE.includes(f.id)),
        food = one(foods.length ? foods : p.pack.foods),
        thing = p.pack.thing(food.id);
      g.do(async x => {
        if (x.key !== p.key) await x.jump(p.ground, x.x);
        if (sour) {
          x.dir = d;
          await x.act(has(x, 'snubbed') ? 'snubbed' : 'failed');
          x.dir = d;
        } else face(x, p.x);
        x.loop(x.idle());
      });
      /* he goes and gets it */
      await s.walk(p.nearer < 0 ? p.range()[0] : p.range()[1], 'run');
      await s.duck();
      await s.wait(500);
      const it = held(s, thing, p, 0.42);
      await s.rise();
      const side = p.x < q.x ? -1 : 1,
        w = Math.ceil(thing.w / 2),
        off = (w / 2 + 3) * u, // how far each half ends up from the middle: right where that one picks things up
        mid = clamp(q.x + side * (q.apart('gift') + off), s.ground.x0, s.ground.x1);
      await s.walk(clamp(mid + side * (p.apart('gift') + off), ...p.range()));
      face(p, q.x);
      p.loop(p.idle());
      await toss(s, it, [p.x + p.dir * p.reach * 0.75, p.y - p.high * 0.3], [mid, s.ground.y], 360, 12);
      await s._(
        g.do(async x => {
          face(x, p.x);
          await x.act(sour ? 'thinking' : 'tap', { rate: 1.3 });
          x.loop(x.idle());
        }),
      );
      /* broken in two */
      it.el.remove();
      const halves = [0, 1].map(k => {
        const picture = pic(w, thing.h, (x, y) => thing.px[y * thing.w + x + k * (thing.w - w)]);
        return {
          pet: k === (side > 0 ? 1 : 0) ? p : q,
          picture,
          x: mid + (k ? off : -off),
          prop: s.prop(picture, mid + (k ? 1 : -1) * (w / 2) * u, s.ground.y, 'pxm-front'),
        };
      });
      await s.carry(300, t =>
        halves.forEach((h, k) => h.prop.at(mid + (k ? 1 : -1) * (w / 2 + 3 * t) * u, s.ground.y - 8 * u * hill(t))),
      );
      const crumbs = (x, y) => {
        for (let i = 0; i < 6; i++)
          s.bit(x, y, {
            color: one(thing.px.filter(Boolean)),
            size: 2 * u,
            delay: i * 40,
            ms: 420,
            to: [[rnd(-6, 6) * u, 14 * u, 0]],
          });
      };
      const bite = async (x, h) => {
        await x.wait(250);
        if (x.pack.hands && x.pack.states.take) {
          /* picks it up. One with arms throws it into its mouth, the others have it in their mouth and bite it smaller */
          const { px } = h.picture,
            some = n =>
              pic(w, thing.h, (i, j) =>
                j < (thing.h * n) / 3 + (n && i % 4 < 2 ? 1 : 0) ? null : px[j * w + (x.mirrored ? w - 1 - i : i)],
              ),
            left = [0, 1, 2].map(n => lend(x.pack, `half ${n}`, some(n))),
            none = lend(x.pack, 'nothing'),
            hold = item => x.loop(x.pack.moves.carry.id, { item, rate: 0.01, had: true, steady: true }), // it has it: nothing grows in its hand
            to = h.x - x.dir * x.apart('gift');
          if (Math.abs(to - x.x) > 2) await x.stride(clamp(to, ...x.range()), x.pack.moves.walk);
          const { el } = h.prop;
          x.wait(60).then(() => (el.style.visibility = 'hidden'));
          await x.act('take', { item: left[0], rate: 1.2 });
          hold(left[0]);
          await x.wait(420);
          if (x.pack.hands.up) {
            const [ax, ay] = bottomOf(x, left[0]),
              [bx, by] = mouth(x),
              low = (thing.h / 2) * u; // it is placed by its bottom
            el.style.visibility = '';
            hold(none);
            await x.over(420, t => h.prop.at(lerp(ax, bx, t), lerp(ay, by + low, t) - 16 * u * hill(t), 0, 0, 1 - 0.5 * t * t));
            h.prop.away(0);
            s.sound('crack', { x: x.x, loud: 0.4 });
            crumbs(bx, by);
            await x.wait(500);
          } else
            for (const item of [left[1], left[2], none]) {
              s.sound('crack', { x: x.x, loud: 0.4 });
              crumbs(...holds(x));
              hold(item);
              await x.wait(420);
            }
          await x.act('tap', { rate: 1.1 });
          return;
        }
        /* up to the mouth with it, and in */
        const [hx, hy] = [mid + (h.prop === halves[1].prop ? 1 : -1) * (w / 2 + 3) * u, s.ground.y];
        await x.over(200, t => h.prop.at(lerp(hx, x.x + x.dir * x.half * 0.8, ease(t)), lerp(hy, x.y - x.high * 0.35, ease(t))));
        h.prop.away(0);
        crumbs(x.x + x.dir * x.half * 0.8, x.y - x.high * 0.4);
        await x.act('tap', { rate: 1.1 });
      };
      await s.all(halves.map(h => (h.pet === p ? s._(bite(p, h)) : g.do(x => bite(x, h)))));
      for (const x of [p, q]) s.world.count(x, 'shared');
    },
  },
  /* friends sit together for a while */
  sit: {
    lead: anybody,
    mood: 1,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const side = p.x < q.x ? -1 : 1;
      if (q.key !== p.key) await s.jump(q.ground);
      g.do(x => (face(x, p.x), x.loop(x.idle())));
      await s.walk(clamp(q.x + side * (q.half + p.half) * 0.86, ...p.range()));
      face(p, q.x);
      await s._(p.act('meet'));
      await s._(g.do(x => x.act('tap')));
      /* and now they look the same way */
      const d = p.x < (s.ground.x0 + s.ground.x1) / 2 ? 1 : -1;
      g.do(x => ((x.dir = d), x.loop(x.pick('quiet'))));
      p.dir = d;
      p.loop(p.pick('quiet'));
      s.every(1500, () =>
        s.bit((p.x + q.x) / 2 + rnd(-8, 8) * s.u, p.y - Math.max(p.high, q.high) - 2 * s.u, {
          text: '♥',
          color: '#ff7f9f',
          size: 10 + 4 * s.u,
          ms: 1500,
          to: [
            [rnd(-6, 6) * s.u, -14 * s.u, 1],
            [rnd(-10, 10) * s.u, -30 * s.u, 0],
          ],
        }),
      );
      await s.wait(rnd(7000, 11000));
    },
  },
  /* two who don't get along, and too little room */
  huff: {
    lead: anybody,
    mood: 0,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      const side = p.x < q.x ? -1 : 1;
      let music;
      if (s.world.together.tie(p.id, q.id) === 'rivals') {
        s.mute([p, q]); // not a word
        music = s.music('showdown', { loop: true }); // they may be far apart
      }
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      g.do(x => x.loop(x.idle()));
      await s.walk(clamp(q.x + side * (q.half + p.half) * 1.25, ...p.range()));
      face(p, q.x);
      p.loop(p.pick('scared'));
      g.do(x => (face(x, p.x), x.loop(x.pick('scared'))));
      await s.wait(900);
      p.dir = side;
      p.loop(p.idle());
      g.do(x => ((x.dir = -side), x.loop(x.idle())));
      await s.wait(1100);
      const sulk = x => x.act(has(x, 'snubbed') ? 'snubbed' : 'waiting', { rate: 1.2 });
      await s.all([s._(sulk(p)), g.do(sulk)]);
      music?.stop();
      g.do(x => x.walk(x.x - side * rnd(50, 110) * s.u));
      await s.walk(p.x + side * rnd(60, 130) * s.u);
    },
  },
};

/* what the camera saw: every one of them as he is drawn right now */
function picture(s, all) {
  const u = s.u,
    edge = 4,
    x0 = Math.min(...all.map(p => p.x - p.half)) - 10 * u,
    x1 = Math.max(...all.map(p => p.x + p.half)) + 10 * u,
    y1 = s.ground.y,
    w = Math.round((x1 - x0) / u),
    tall = Math.round(Math.max(...all.map(p => p.high)) / u) + 16,
    W = w + edge * 2,
    H = tall + 8 + edge + 12,
    c = document.createElement('canvas'),
    k = Math.max(1, Math.min(u * 0.8, (s.w * 0.6) / W, (y1 * 0.55) / H));
  c.className = 'pxm-extra pxm-front';
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  const fill = (col, ...r) => {
    g.fillStyle = col;
    g.fillRect(...r);
  };
  fill('#fffdf4', 0, 0, W, H);
  ['#5b6fb8', '#8a86cf', '#c99bc4', '#f2b8a0'].forEach((col, i) =>
    fill(col, edge, edge + Math.floor((tall * i) / 4), w, Math.ceil(tall / 4)),
  );
  fill('#4f7a55', edge, edge + tall, w, 8);
  g.save();
  g.beginPath();
  g.rect(edge, edge, w, tall + 8);
  g.clip();
  for (const p of all) {
    const flip = p.mirrored,
      P = p.pack,
      fx = edge + Math.round((p.x - x0) / u),
      fy = edge + tall + 3;
    g.save();
    g.translate(fx, fy);
    g.scale(flip ? -1 : 1, 1);
    g.drawImage(p.canvas, -P.feet.x, -P.feet.y, P.W, P.H);
    g.restore();
  }
  g.restore();
  s.world.layer.append(c);
  s.parts.add(c);
  Object.assign(c.style, { width: W * k + 'px', filter: 'drop-shadow(0 4px 10px #0008)', zIndex: 6 });
  return { el: c, w: W, h: H, k };
}

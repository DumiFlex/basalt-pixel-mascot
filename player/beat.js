/* Listening to music together. Everything in it goes at 120 beats a minute, and the beat is the clock on the wall: whoever
   starts to nod nods in time with all the others, wherever they stand and whenever they began.
   `nod` is listening with nothing in its hands, `listen` with what it plays its music on. */
import { BEAT } from './band.js';
import { clamp } from './rules.js';
import { now } from './util.js';

export const BAR = BEAT * 4000; // in milliseconds; in one bar they sway once to each side
/* a mascot that is turned round begins half a bar later, so that they all sway to the same side */
const late = p => (p.mirrored ? BAR / 2 : 0);
const mod = (a, b) => ((a % b) + b) % b;
/* how one of its animations fits in: how long it takes to get its things out, and how long one round is */
const times = (p, id) => {
  const P = p.pack,
    fps = P.fps(id) / 1000,
    round = (P.total(id, 2) - P.total(id, 1)) / fps;
  return { into: P.intro(id) / fps, out: P.outro(id) / fps, round, fits: round > 0 && mod(round + 1, BAR) < 2 };
};
/* goes on nodding, in time */
export function nod(p) {
  const id = p.pick(p.has('nod') ? 'nod' : 'quiet'),
    { round, fits } = times(p, id);
  p.loop(id);
  if (!fits) return;
  const at = mod(now() - late(p), round);
  p.player.t0 = now() - at;
  p.player.f = Math.floor((at / 1000) * p.pack.fps(id)) - 1; // what it has missed is not heard now
}
/* Takes its things out, listens and puts them away again, all in time. from: not before then, until: about when it is over.
   on(): false as soon as there is nothing to listen to any more */
export async function listen(p, from, until, on = () => true) {
  const id = p.pick('listen'),
    { into, out, round } = times(p, id),
    first = from + into - late(p), // the first moment its music could begin
    start = from + mod(-first, BAR);
  await p.wait(Math.max(0, start - now()));
  if (!on()) return;
  p.seen(id);
  let over = false;
  const cycles = Math.max(1, Math.round((until - start - into - out) / round)),
    done = p.player.play(id, { dir: p.dir, cycles }).then(() => (over = true));
  p.player.t0 = Math.min(now(), start);
  while (!over) {
    await Promise.race([done, p.wait(200)]);
    if (!over && !on()) return p.away();
  }
}
/* One of them by itself. gear: with what it plays its music on, if there is room for that */
export async function hears(p, ms, { gear = false, on = () => true } = {}) {
  const t0 = now(),
    at = gear && places([p], p.ground, p.world.unit, others(p.world, [p], p.key));
  if (at && at.gear.has(p)) {
    const x = clamp(at.spots.get(p), ...p.range());
    if (Math.abs(x - p.x) > 3) await p.walk(x);
    p.dir = at.dirs.get(p);
  }
  nod(p);
  if (at && at.gear.has(p)) {
    await listen(p, now() + BAR, t0 + ms - BAR, on);
    nod(p);
  }
  while (on() && now() - t0 < ms) await p.wait(200);
}

/* How far it goes to each side of its feet with this animation, in drawn pixels: [left, right], the way it is drawn. Taken
   from the moment a new round begins, when no note is in the air. looks: at so many moments of a round, for something that
   stretches in the middle of it */
const seen = new WeakMap();
export function reach(p, state, looks = 1) {
  const P = p.pack,
    id = p.pick(state),
    { dress } = p.player,
    was = seen.get(dress)?.[id];
  if (was) return was;
  const round = P.total(id, 2) - P.total(id, 1);
  let [a, b] = [P.W, 0];
  for (let n = 0; n < looks; n++) {
    const px = P.draw(id, P.total(id, 2) - P.outro(id) + Math.round((round * n) / looks), { ...dress, cycles: 3 });
    for (let i = 0; i < px.length; i++)
      if (px[i]) {
        a = Math.min(a, i % P.W);
        b = Math.max(b, (i % P.W) + 1);
      }
  }
  const r = a < b ? [P.feet.x - a, b - P.feet.x] : [P.body.w / 2, P.body.w / 2];
  seen.set(dress, { ...seen.get(dress), [id]: r });
  return r;
}
/* whoever stands on the same edge and doesn't take part */
export const others = (w, all, key) => w.pets.filter(q => !all.includes(q) && !q.gone && !q.air && q.key === key);
/* Where everybody stands: in the order they are in, turned to the middle, and with as much room as each needs, so that
   nothing of one is in front of another, and beside those who don't take part (by). Where that is too much, whoever needs most for its things leaves them where they are.
   Gives { spots, dirs, gear }: x and dir of each, and who takes something out */
export function places(all, { x0, x1 }, u, by = [], gap = 5) {
  const row = [...all].sort((a, b) => a.x - b.x),
    mid = Math.ceil(row.length / 2),
    alone = row.length === 1,
    dirs = new Map(row.map((p, i) => [p, alone ? p.dir : i < mid ? 1 : -1])),
    gear = new Set(row.filter(p => p.has('listen'))),
    sides = (p, state) => {
      const [a, b] = reach(p, state).map(n => (n + gap / 2) * p.cell),
        turned = p.pack.turn === 'flip' && dirs.get(p) !== p.pack.faces;
      return turned ? [b, a] : [a, b];
    },
    of = p => sides(p, gear.has(p) ? 'listen' : p.has('nod') ? 'nod' : 'quiet'),
    wide = () => row.reduce((n, p) => n + of(p)[0] + of(p)[1], 0),
    more = p => {
      const [a, b] = sides(p, 'listen'),
        [c, d] = sides(p, p.has('nod') ? 'nod' : 'quiet');
      return a + b - c - d;
    };
  const middle = row.reduce((n, p) => n + p.x, 0) / row.length,
    bare = row.reduce((n, p) => n + sides(p, p.has('nod') ? 'nod' : 'quiet').reduce((a, b) => a + b), 0),
    want = wide(),
    /* the gaps between the others: the nearest that is wide enough, or else the widest */
    ends = by
      .map(q => [q.bound, (Math.max(...reach(q, 'quiet')) + gap / 2) * q.cell])
      .map(([x, r]) => [x - r, x + r])
      .sort((a, b) => a[0] - b[0]),
    gaps = [];
  let from = x0;
  for (const [a, b] of [...ends, [x1, x1]]) {
    gaps.push([from, Math.min(a, x1)]);
    from = Math.max(from, b);
  }
  const far = ([a, b]) => Math.abs(clamp(middle, a + want / 2, b - want / 2) - middle),
    fit = gaps.filter(([a, b]) => b - a >= want).sort((a, b) => far(a) - far(b))[0],
    best = fit || gaps.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a));
  if (best[1] - best[0] >= Math.min(bare, x1 - x0)) [x0, x1] = best;
  else if (alone) gear.clear();
  while (gear.size > (alone ? 0 : 1) && wide() > x1 - x0) {
    const most = [...gear].reduce((a, b) => (more(b) > more(a) ? b : a));
    if (more(most) <= u) break; // it wouldn't help
    gear.delete(most);
  }
  const k = Math.min(1, (x1 - x0) / wide()),
    spots = new Map();
  let x = clamp(middle - (wide() * k) / 2, x0, Math.max(x0, x1 - wide() * k));
  for (const p of row) {
    const [a, b] = of(p);
    spots.set(p, x + a * k);
    x += (a + b) * k;
  }
  return { spots, dirs, gear };
}

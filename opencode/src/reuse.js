/* Drawing a frame costs far more here than in a browser, and most animations go round and round. So a frame that was drawn
   before is taken out of a drawer again. */
const MOST = 700,
  drawer = new Map();
/* these few don't come back to the same picture after a round */
const WANDERS = { cobble: ['marshmallow'], moby: ['shower', 'ponder', 'rush', 'proud', 'sulk', 'shaken'] };

/* Drawing takes half of the time at most: what isn't used is saved up, for a moment. While there is some left, everybody
   draws as they please, only not all in the same turn (`spent`, set back to 0 with each). When there is none, everybody waits
   after drawing for as long as that took, times two, times how many they are, so nobody is left out. Meanwhile they keep the
   picture they had, and still walk on. With `every` 2 only every second frame is drawn, which also finds more of them in the
   drawer. */
export const thrift = { every: 1, together: 1, spent: 0 };
const TURN = 8, // ms
  SAVED = 250;
let purse = SAVED,
  counted = performance.now();
const left = () => {
  const t = performance.now();
  purse = Math.min(SAVED, purse + (t - counted) / 2);
  counted = t;
  return purse;
};
export function reuse(pack) {
  let had = null, // the newest picture, and of which animation
    next = 0;
  /* the player also draws to measure (how tall is it with that hat?). Those have to be right, so they are never put off */
  const runs = o => 'cycles' in o && !o.steady;
  /* For how tall and wide it is, the player goes through a whole flight or walk. A few pictures out of it are enough */
  const rough = new Map([
    [pack.moves?.fly?.id, 12],
    [pack.moves?.walk?.id, 24],
    [pack.states?.idle?.[0], 24],
    [pack.hang?.states?.idle?.[0], 24],
  ]);
  const waits = (id, o) => runs(o) && had?.id === id && (thrift.spent > TURN || (left() <= 0 && performance.now() < next));
  const make = (id, f, o) => {
    const t0 = performance.now(),
      px = draw(id, f, o),
      t1 = performance.now();
    left();
    purse -= t1 - t0;
    thrift.spent += t1 - t0;
    if (runs(o)) next = t1 + (t1 - t0) * (2 * thrift.together - 1);
    return px;
  };
  const keep = (id, o, px) => {
    if (runs(o)) had = { id, px };
    return px;
  };
  const { draw } = pack,
    rounds = new Map();
  const round = id => {
    let r = rounds.get(id);
    if (!r)
      rounds.set(
        id,
        (r = {
          into: pack.intro(id),
          out: pack.outro(id),
          loop: WANDERS[pack.id]?.includes(id) ? 0 : pack.total(id, 2) - pack.total(id, 1),
        }),
      );
    return r;
  };
  return {
    ...pack,
    draw(id, f, o = {}) {
      /* on the way from one drawing to the next every frame is a new one */
      if (o.from || !pack.anims[id]) return waits(id, o) ? had.px : keep(id, o, make(id, f, o));
      const { into, out, loop } = round(id),
        { cycles, ...look } = o,
        end = pack.total(id, cycles || 1) - out;
      /* somewhere in the middle: the same as one round after the first */
      const middle = loop > 0 && f >= into + loop && f < end - loop,
        now = middle ? into + loop + ((f - into) % loop) : f,
        few = runs(o) ? thrift.every : (!o.steady && rough.get(id)) || 1,
        at = now - (now % few);
      let key;
      try {
        key = `${pack.id} ${id} ${at} ${middle ? '' : cycles} ${JSON.stringify(look)}`;
      } catch {
        return keep(id, o, make(id, f, o));
      }
      let px = drawer.get(key);
      if (px) drawer.delete(key);
      else if (waits(id, o)) return had.px;
      else px = make(id, f - (now - at), o);
      drawer.set(key, px);
      if (drawer.size > MOST) drawer.delete(drawer.keys().next().value);
      return keep(id, o, px);
    },
  };
}

/* Drawing a frame costs far more here than in a browser, and most animations go round and round. So a frame that was drawn
   before is taken out of a drawer again. */
/* what draws something by itself has no name, so such a picture is never taken for another one */
const plain = (_, v) => {
  if (typeof v === 'function') throw new TypeError('no name');
  return v;
};
const MOST = 700,
  drawer = new Map();
/* these few don't come back to the same picture after a round */
const WANDERS = { cobble: ['marshmallow'], moby: ['shower', 'ponder', 'rush', 'proud', 'sulk', 'shaken'] };

/* Everybody draws, and then waits for as long as that took, times two, times how many they are: so the drawing takes half of
   the time at most, and nobody is left out. Meanwhile they keep the picture they had, and still walk on. With `every` 2 only
   every second frame is drawn, which also finds more of them in the drawer. */
export const thrift = { every: 1, together: 1, owed: false }; // owed: somebody still shows the picture before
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
  const waits = (id, o) => runs(o) && had?.id === id && performance.now() < next && (thrift.owed = true);
  const make = (id, f, o) => {
    const t0 = performance.now(),
      px = draw(id, f, o),
      t1 = performance.now();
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
        key = `${pack.id} ${id} ${at} ${middle ? '' : cycles} ${JSON.stringify(look, plain)}`;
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

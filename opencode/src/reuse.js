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

/* Drawing takes half of the time at most: what isn't used is saved up, for a moment. While there is some left, everybody
   draws as they please, only not all in the same turn (`spent`, set back to 0 with each). When there is none, everybody waits
   after drawing for as long as that took, times two, times how many they are, so nobody is left out. Meanwhile they keep the
   picture they had, and still walk on. They always come in the same order, so whoever was put off for longest has a turn even
   when the time is used up: otherwise the last one would see all the others draw and keep the same picture, with feet that
   slide. For the same reason those on their way have as much time again for themselves. With `every` 2 only every second
   frame is drawn, which also finds more of them in the drawer. */
const late = new Set(); // who was put off since they last drew, whoever waits longest first
export const thrift = {
  every: 1,
  together: 1,
  spent: 0,
  walked: 0, // the same for those on their way
  due: null, // who has a turn whatever was spent
  /* a new turn, with so many of them */
  turn(together) {
    Object.assign(thrift, { together: Math.max(1, together), spent: 0, walked: 0, due: null });
    for (const me of late) {
      late.delete(me);
      /* not somebody who left or does something else by now */
      if (performance.now() - me.asked < GONE) return void (thrift.due = me);
    }
  },
};
const TURN = 8, // ms
  SAVED = 250,
  GONE = 200;
let purse = SAVED,
  counted = performance.now();
const left = () => {
  const t = performance.now();
  purse = Math.min(SAVED, purse + (t - counted) / 2);
  counted = t;
  return purse;
};
/* How far the page goes to each side is another number with every step, and hardly a drawing asks for it: only what flies about
   or says something stays on the page. So this tells whether it was asked for, and one that wasn't fits everywhere */
const asking = room => {
  const watched = { asked: false };
  room.forEach((v, i) => Object.defineProperty(watched, i, { get: () => ((watched.asked = true), v) }));
  return watched;
};
const ASKS = Symbol('it depends on the room');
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
  const me = { asked: 0 },
    ways = new Set([...Object.values(pack.moves || {}), pack.hang?.walk].map(m => m?.id));
  const waits = (id, o) => {
    if (!runs(o) || had?.id !== id) return false;
    me.asked = performance.now();
    if (
      thrift.due === me ||
      (ways.has(id) && thrift.walked <= TURN) ||
      (thrift.spent <= TURN && (left() > 0 || me.asked >= next))
    )
      return false;
    late.add(me);
    return true;
  };
  const make = (id, f, o) => {
    if (runs(o)) late.delete(me);
    const t0 = performance.now(),
      px = draw(id, f, o),
      t1 = performance.now();
    left();
    purse -= t1 - t0;
    thrift[ways.has(id) ? 'walked' : 'spent'] += t1 - t0;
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
          /* a walk is the same from its first step on, others may start with something */
          same: [pack.moves?.walk?.id, pack.hang?.walk?.id].includes(id) && !pack.intro(id),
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
      const { into, out, loop, same } = round(id),
        { cycles, room, ...look } = o,
        end = pack.total(id, cycles || 1) - out;
      /* somewhere in the middle: the same as one round after the first */
      const middle = loop > 0 && f >= (same ? 0 : into + loop) && f < end - loop,
        now = middle ? into + loop + ((f - into) % loop) : f,
        few = runs(o) ? thrift.every : (!o.steady && rough.get(id)) || 1,
        at = now - (now % few);
      let key;
      try {
        key = `${pack.id} ${id} ${at} ${middle ? '' : cycles} ${JSON.stringify(look, plain)}`;
      } catch {
        return keep(id, o, make(id, f, o));
      }
      const there = k => {
        const px = drawer.get(k);
        if (px) {
          drawer.delete(k);
          drawer.set(k, px);
        }
        return px;
      };
      let px = there(key);
      if (px === ASKS) px = there((key += ` ${room}`));
      if (!px) {
        if (waits(id, o)) return had.px;
        const watched = room && asking(room);
        px = make(id, f - (now - at), watched ? { ...o, room: watched } : o);
        if (watched?.asked && !key.endsWith(` ${room}`)) {
          drawer.set(key, ASKS);
          key += ` ${room}`;
        }
        drawer.set(key, px);
        while (drawer.size > MOST) drawer.delete(drawer.keys().next().value);
      }
      return keep(id, o, px);
    },
  };
}

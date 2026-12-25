/* From one place to the next. The server says about 30 times a second where everybody is, and a screen shows 60 pictures or
   more, so on the way they are also seen in between. */
const FAR = 40; // whoever is that much further on jumped, and is there at once

export function createGlide(now = Date.now) {
  const at = new Map(); // who -> where it came from, where it goes, since when
  let took = 33, // ms from one answer to the next, about
    last = 0,
    moving = false;
  const spot = q => {
    const k = Math.min(1, (now() - q.since) / took);
    return [q.from[0] + (q.to[0] - q.from[0]) * k, q.from[1] + (q.to[1] - q.from[1]) * k];
  };
  return {
    /* everybody is where they are, without a way there */
    stay: () => at.clear(),
    /* new places are here, as [who, x, y]. Those left out are gone */
    news(l) {
      const t = now(),
        seen = new Set();
      if (t - last < 100) took += (t - last - took) / 8;
      last = t;
      moving = false;
      for (const [who, ...to] of l) {
        seen.add(who);
        const q = at.get(who),
          from = q && spot(q);
        const near = from && Math.hypot(to[0] - from[0], to[1] - from[1]) < FAR;
        if (near && (to[0] !== from[0] || to[1] !== from[1])) moving = true;
        at.set(who, { from: near ? from : to, to, since: t });
      }
      for (const who of at.keys()) if (!seen.has(who)) at.delete(who);
    },
    /* how far it is from where it goes, now */
    behind(who) {
      const q = at.get(who);
      if (!q) return [0, 0];
      const [x, y] = spot(q);
      return [x - q.to[0], y - q.to[1]];
    },
    /* whether there is anything to see before the next news */
    get moving() {
      return moving && now() - last < took + 20;
    },
  };
}

/* Where mascots can be on a desktop. Only arithmetic: what Windows says goes in, the places come out, all in real screen
   pixels. win.js asks Windows, test/desktop.test.mjs checks this. */
const TOP = 40, // an edge this close to the top of its screen has no room for anybody
  THIN = 30, // and one this close to the bottom is the taskbar's
  SHORT = 70, // shorter than this is no place to stand
  BODY = 96; // how high up somebody standing there reaches

const hits = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
/* what is left of some stretches when one is taken out */
export const cut = (l, a, b) =>
  l.flatMap(([x0, x1]) =>
    b <= x0 || a >= x1
      ? [[x0, x1]]
      : [
          [x0, a],
          [b, x1],
        ].filter(([p, q]) => q - p > 0),
  );
const less = (l, out) => out.reduce((s, [a, b]) => cut(s, a, b), l);
const over = (w, m) =>
  Math.max(0, Math.min(w.x1, m.x1) - Math.max(w.x0, m.x0)) * Math.max(0, Math.min(w.y1, m.y1) - Math.max(w.y0, m.y0));

/* Which window, if any, has this screen to itself: a game, a film, a presentation. A maximised window has a title bar and
   isn't one, and neither is one that something else lies over by more than half */
export function filling(windows, m) {
  let above = 0;
  for (const w of windows) {
    const all = w.x0 <= m.x0 && w.y0 <= m.y0 && w.x1 >= m.x1 && w.y1 >= m.y1;
    if (all && !w.maximised && !w.glass) return w;
    above += over(w, m);
    if (above > ((m.x1 - m.x0) * (m.y1 - m.y0)) / 2) return null;
  }
  return null;
}

/* windows   from the top one down: { id, app, x0, y0, x1, y1, maximised, glass }
   screens   { id, x0, y0, x1, y1, work: { x0, y0, x1, y1 } }, work is without the taskbar
   stayOff   (app) => true for the ones nobody may stand on or in front of
   closed    ids of screens they are to stay away from
   scale     how large things are drawn, 1.5 for 150%
   Gives { free, full, floors, ceilings, edges }: the screens they can be on, whether something fills one of the others, and
   the places on the free ones */
export function survey({ windows, screens, stayOff = () => false, closed = [], scale = 1 }) {
  const px = n => n * scale,
    off = windows.map((w, i) => ({ ...w, i })).filter(w => stayOff(w.app));
  /* where one of those can be seen in this strip, so whoever stands there would be in front of it */
  const taken = (y0, y1) =>
    off
      .filter(w => w.y0 < y1 && w.y1 > y0)
      .flatMap(w =>
        windows
          .slice(0, w.i)
          .filter(v => !stayOff(v.app) && v.y0 <= Math.max(y0, w.y0) && v.y1 >= Math.min(y1, w.y1))
          .reduce((l, v) => cut(l, v.x0, v.x1), [[w.x0, w.x1]]),
      );
  const long = ([a, b]) => b - a >= px(SHORT);
  const full = screens.filter(m => filling(windows, m));
  let free = screens.filter(m => !closed.includes(m.id) && !full.includes(m));
  const floors = [],
    ceilings = [];
  for (const m of free) {
    const { x0, y0, x1, y1 } = m.work;
    for (const [a, b] of less([[x0, x1]], taken(y1 - px(BODY), y1)).filter(long))
      floors.push({ screen: m.id, x0: a, x1: b, y: y1 });
    for (const [a, b] of less([[x0, x1]], taken(y0, y0 + px(BODY))).filter(long))
      ceilings.push({ screen: m.id, x0: a, x1: b, y: y0 });
  }
  const edges = windows.flatMap((w, i) => {
    if (stayOff(w.app) || w.glass) return [];
    const { y0: y } = w,
      on = free.filter(m => y >= m.y0 + px(TOP) && y <= m.work.y1 - px(THIN) && w.x1 > m.x0 && w.x0 < m.x1);
    /* one line, however many screens it goes over */
    const seen = on
      .map(m => [Math.max(w.x0, m.x0), Math.min(w.x1, m.x1)])
      .sort((a, b) => a[0] - b[0])
      .reduce((l, [a, b]) => {
        const last = l[l.length - 1];
        if (last && a <= last[1] + 1) last[1] = Math.max(last[1], b);
        else l.push([a, b]);
        return l;
      }, []);
    const covered = windows
      .slice(0, i)
      .filter(v => v.y0 <= y + 2 && v.y1 > y + 2)
      .map(v => [v.x0, v.x1]);
    return less(seen, [...covered, ...taken(y - px(BODY), y)])
      .filter(long)
      .map(([a, b]) => ({ win: w.id, x0: a, x1: b, y, all: [w.x0, w.x1] }));
  });
  /* a screen with nothing at all to stand on is as good as taken */
  free = free.filter(
    m => floors.some(f => f.screen === m.id) || edges.some(e => e.y > m.y0 && e.y <= m.y1 && e.x0 < m.x1 && e.x1 > m.x0),
  );
  const here = id => free.some(m => m.id === id);
  return {
    free,
    full: full.length > 0,
    floors: floors.filter(f => here(f.screen)),
    ceilings: ceilings.filter(c => here(c.screen)),
    edges: edges.filter(e => free.some(m => hits({ x0: e.x0, x1: e.x1, y0: e.y - 1, y1: e.y + 1 }, m))),
  };
}
/* the smallest rectangle around all of them */
export const around = l =>
  l.length
    ? {
        x0: Math.min(...l.map(r => r.x0)),
        y0: Math.min(...l.map(r => r.y0)),
        x1: Math.max(...l.map(r => r.x1)),
        y1: Math.max(...l.map(r => r.y1)),
      }
    : null;
/* An edge keeps its name while it moves, is covered in part or falls into pieces: the piece with most of the old one has it */
export function name(edges, before, next) {
  const taken = new Set(),
    was = [...before];
  return edges
    .map(e => {
      const same = was
        .filter(b => b.win === e.win && !taken.has(b.key))
        .map(b => [Math.min(e.x1 - e.all[0], b.x1 - b.all[0]) - Math.max(e.x0 - e.all[0], b.x0 - b.all[0]), b])
        .filter(([n]) => n > 0)
        .sort((a, b) => b[0] - a[0])[0]?.[1];
      if (same) taken.add(same.key);
      return { ...e, key: same?.key };
    })
    .map(e => ({ ...e, key: e.key ?? next() }));
}

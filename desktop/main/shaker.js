/* The window somebody heavy comes down on shakes for a third of a second, only while the setting for it is on. It goes a few
   pixels down and up and ends exactly where it was. Whoever moves it meanwhile wins: then it is left where it is.
   at(id) gives where a window is, move(id, x, y) puts it there, busy() says whether you hold something */
const LASTS = 340, // ms
  SETTLES = 120, // ms until it is surely back: a window moves when its program gets round to it
  STEP = 15,
  WAY = [0, 1, -0.6, 0.35, -0.2, 0];
export const sway = k => {
  const n = Math.min(1, Math.max(0, k)) * (WAY.length - 1),
    i = Math.min(WAY.length - 2, Math.floor(n));
  return WAY[i] + (WAY[i + 1] - WAY[i]) * (n - i);
};
export function shaker({ at, move, busy, now = Date.now, later = setTimeout }) {
  let has = null;
  /* still ours to move: only as far away as we put it ourselves */
  const ours = () => {
    const p = at(has.id);
    return !!p && p.x === has.x && Math.abs(p.y - has.y) <= has.px;
  };
  function step() {
    if (!has) return;
    const k = (now() - has.since) / LASTS;
    if (k > 1 + SETTLES / LASTS) return void (has = null);
    if (!has.done) {
      if (!ours() || busy()) {
        if (ours()) move(has.id, has.x, has.y);
        has = null;
        return;
      }
      has.done = k >= 1;
      move(has.id, has.x, has.y + Math.round(has.px * sway(k)));
    }
    later(step, STEP);
  }
  return {
    /* seen: the window as the mascots know it */
    shake(seen, force) {
      const p = !has && seen && Number.isFinite(force) && !busy() && at(seen.id);
      if (!p) return false;
      has = { id: seen.id, ...p, seen, px: Math.round(2 + 10 * Math.min(1, Math.max(0, force))), since: now(), done: false };
      step();
      return true;
    },
    /* where it stands as far as they are concerned: nobody falls off because of this */
    still: w => (has?.id === w.id ? { ...w, x0: has.seen.x0, y0: has.seen.y0, x1: has.seen.x1, y1: has.seen.y1 } : w),
    stop() {
      if (has && !has.done && ours()) move(has.id, has.x, has.y);
      has = null;
    },
  };
}

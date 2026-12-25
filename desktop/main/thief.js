/* Somebody carries your pointer away. Whatever the page asks for, this decides: never while the pointer is in use, never for
   long, and as soon as you move the mouse yourself it is yours again.
   at() gives where it is, put(x, y) moves it, busy() says whether it is in use, freed() is called when you take it back */
const LONGEST = 5000, // ms
  PULL = 40, // px of your own moving that it takes
  FADE = 0.8; // how much of that still counts one step later: a table that shakes doesn't free it
export function thief({ at, put, busy, freed, now = Date.now }) {
  let has = null;
  const free = () => {
    if (!has) return;
    has = null;
    freed();
  };
  return {
    take() {
      const p = at();
      if (has || !p || busy()) return false;
      has = { since: now(), at: p, pull: 0 };
      return true;
    },
    carry(x, y) {
      if (!has || !Number.isFinite(x) || !Number.isFinite(y)) return;
      const p = at();
      if (!p) return free();
      has.pull = has.pull * FADE + Math.hypot(p.x - has.at.x, p.y - has.at.y);
      if (has.pull > PULL || now() - has.since > LONGEST || busy()) return free();
      put(x, y);
      has.at = at() || p; // it may have stopped at the edge of the screen
    },
    drop() {
      has = null;
    },
  };
}

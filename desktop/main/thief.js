/* Somebody carries your pointer away. Whatever the page asks for, this decides: never while the pointer is in use and never
   for long. Pull at it and he pulls back: it comes your way as far as you pull, and slips back to him when you ease off.
   A firm pull has it back in half a second, any other within FIGHT, and a button that is pressed at once.
   at() gives where it is, put(x, y) moves it, busy() says whether it is in use, tug(x, y) is told how far you have pulled it
   away from where he wants it, and freed() is called when you have it back */
const LONGEST = 6500, // ms, whatever happens
  FIGHT = 2500, // ms from the first real pull until he can't hold it any more
  GRIP = 600, // px of your own pulling that wear him out
  SHAKES = 40, // px: less than that is only a table that shakes
  REST = 700, // ms in which two thirds of his strength come back
  SLIP = 170, // ms in which two thirds of the way back to him are done
  REACH = 170; // px it comes your way at most
export function thief({ at, put, busy, freed, tug = () => {}, now = Date.now }) {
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
      const t = now();
      has = { since: t, last: t, at: p, worn: 0, x: 0, y: 0, fight: 0 };
      return true;
    },
    carry(x, y) {
      if (!has || !Number.isFinite(x) || !Number.isFinite(y)) return;
      const p = at();
      if (!p) return free();
      const t = now(),
        dx = p.x - has.at.x,
        dy = p.y - has.at.y,
        gone = t - has.last,
        slip = Math.exp(-gone / SLIP);
      has.last = t;
      has.worn = has.worn * Math.exp(-gone / REST) + Math.hypot(dx, dy);
      if (has.worn > SHAKES) has.fight ||= t;
      else if (has.worn < SHAKES / 2) has.fight = 0; // you let him have it
      if (has.worn > GRIP || (has.fight && t - has.fight > FIGHT) || t - has.since > LONGEST || busy()) return free();
      has.x = has.x * slip + dx;
      has.y = has.y * slip + dy;
      const far = Math.hypot(has.x, has.y),
        k = Math.min(1, REACH / Math.max(1, far));
      has.x *= k;
      has.y *= k;
      put(x + has.x, y + has.y);
      has.at = at() || p; // it may have stopped at the edge of the screen
      tug(has.x, has.y);
    },
    drop() {
      has = null;
    },
  };
}

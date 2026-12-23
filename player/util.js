export const NEVER = new Promise(() => {}); // what an interrupted story waits for: it simply never goes on
export const wait = ms => new Promise(ok => setTimeout(ok, ms));
export const now = () => performance.now();
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t * t * (3 - 2 * t);
export const hill = t => 4 * t * (1 - t);
export const el = (tag, cls, parent) => {
  const e = document.createElement(tag);
  e.className = cls;
  if (tag === 'button') e.type = 'button';
  parent?.append(e);
  return e;
};
export const crisp = v => {
  const dpr = devicePixelRatio || 1;
  return Math.round(v * dpr) / dpr;
};
/* the size of one drawn pixel, always a whole number of screen pixels */
export const cellOf = k => {
  const dpr = devicePixelRatio || 1;
  return Math.max(1, Math.round(k * dpr)) / dpr;
};

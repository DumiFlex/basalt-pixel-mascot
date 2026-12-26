export const NEVER = new Promise(() => {}); // what an interrupted story waits for: it simply never goes on
export const wait = ms => new Promise(ok => setTimeout(ok, ms));
export const now = () => performance.now();
export const DAY = 864e5; // ms
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t * t * (3 - 2 * t);
export const hill = t => 4 * t * (1 - t);
/* Side by side from x on towards d, closer together when there is only so much space. Gives where each of them stands. */
export const row = (pets, x, d, space = Infinity, k = 0.92) => {
  const need = pets.reduce((n, p, i) => n + (i ? p.half + pets[i - 1].half : 0), 0) * k,
    tight = need > space ? Math.max(0, space / need) : 1,
    places = new Map();
  pets.forEach((p, i) => {
    if (i) x += d * (p.half + pets[i - 1].half) * k * tight;
    places.set(p, x);
  });
  return places;
};
export const el = (tag, cls, parent) => {
  const e = document.createElement(tag);
  e.className = cls;
  if (tag === 'button') e.type = 'button';
  parent?.append(e);
  return e;
};
/* How many screen pixels one pixel of the page has. Asked for in every frame, and in Firefox it has been seen to be missing
   altogether (an add-on that hides it, for one, can do that). Then the last one that was there still counts. */
let known = 1;
export const density = () => {
  const n = globalThis.devicePixelRatio;
  return n > 0 ? (known = n) : known;
};
export const crisp = v => {
  const dpr = density();
  return Math.round(v * dpr) / dpr;
};
/* How large a drawn pixel is at each size, in screen pixels. Each is at least one more than the one before: rounding must
   never make two of them the same. */
const SIZES = { small: 1, medium: 1.5, large: 2, huge: 3 };
/* `compact` is half way between small and medium. Mostly those are one screen pixel apart, and then it is a pixel and a
   half: sharp() in animator.js keeps that even. */
export function unitOf(size) {
  if (size === 'compact') return (unitOf('small') + unitOf('medium')) / 2;
  const dpr = density();
  let n = 0;
  for (const k in SIZES) {
    n = Math.max(n + 1, Math.round(SIZES[k] * dpr));
    if (k === size) break;
  }
  return n / dpr;
}
/* the size of one drawn pixel of something that is `scale` times as large as the mascots: a whole number of screen pixels,
   or just what theirs is */
export const cellOf = (unit, scale = 1) => {
  const dpr = density();
  return scale === 1 ? unit : Math.max(1, Math.round(unit * scale * dpr)) / dpr;
};

/* The clip-path of a picture that is partly past a side (`side` 1: right, -1: left) of what it stands on, or partly below it.
   left: where the picture starts. flip: mirrored, so its own left and right have changed places. */
export function cutAt({ left, wide, side, edge, flip, low = 0 }) {
  if (!side) return low ? `inset(-40px -40px ${low}px)` : '';
  const out = Math.max(0, side > 0 ? left + wide - edge : edge - left),
    right = side > 0 !== !!flip;
  return `inset(-40px ${right ? out : -40}px ${low}px ${right ? -40 : out}px)`;
}

/* The bucket of water, held by its handle: between the teeth, in a beak or in a hand. The drawing of whoever has it puts it
   there (hands.js), and it hangs down from the grip. Tipped, only the tub turns: it hangs on the two ends of the handle. */
import { floorOf, holds } from './hands.js';

const INK = '#241822',
  WIRE = '#dfe5ee',
  R = 5, // from the middle of the rim to where the handle is fixed
  H = 9, // how high the tub is, its dark line included
  HANDLE = 7; // how high the handle stands over the rim, where there is room

/* the tub at a point of it: x from its middle, y down from its rim */
const tub = (x, y, full) => {
  const half = y < 2 ? 5.6 : 5 - (y - 2) * 0.35;
  if (y < 0 || y >= H - 1 || Math.abs(x) > half) return null;
  if (y < 1) return full ? (Math.abs(x + 2) < 1.2 ? '#c8ecff' : '#6cc4ec') : '#3f4a5e';
  if (y < 2 || (y >= 4.6 && y < 5.6)) return '#5d6a80';
  return x < 2 - half ? '#dfe5ee' : x > half - 1.6 ? '#737f93' : '#a3aebf';
};
/* The handle, that high over the rim, and the tub turned by a (radians, forwards) between its two ends, with a dark line
   around it all. The grip is the top of the handle. As [x, y, colour] from there */
const drawn = (high, a, full) => {
  const at = new Map(),
    [sin, cos] = [Math.sin(a), Math.cos(a)],
    low = Math.max(high, Math.round(Math.abs(R * sin)) + 3),
    put = (x, y, c) => at.set(`${x} ${y}`, [x, y, c]);
  for (let y = -H; y <= H; y++)
    for (let x = -H; x <= H; x++) {
      const c = tub(x * cos + y * sin, y * cos - x * sin + 0.01, full);
      if (c) put(x, low + y, c);
    }
  for (const k of [-1, 1]) {
    const [x, y] = [k * R * cos, low + k * R * sin];
    for (let i = 0; i <= 20; i++) {
      const t = (i / 20) * (Math.PI / 2);
      put(Math.round(x * Math.sin(t)), Math.round(y * (1 - Math.cos(t))), WIRE);
    }
  }
  for (const [x, y] of [...at.values()])
    for (const [i, j] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      if (!at.has(`${x + i} ${y + j}`)) put(x + i, y + j, INK);
  return [...at.values()];
};

/* What it carries from now on, as the name of a thing of its own: the bucket, tipped by a, with or without water in it.
   `hook` in the pack's hands says where the handle hangs when that isn't right at the grip. '' for one who can't, a mascot
   somebody made */
export const pail = (p, a = 0, full = true) => {
  const h = p.pack.hands;
  if (!h) return '';
  const id = `pail ${a.toFixed(1)} ${full}`;
  if (!h.items[id]) {
    const [hx, hy] = h.hook || [0, 0],
      face = p.pack.turn === 'dir' ? 1 : p.pack.faces,
      grip = (p.y - holds(p)[1]) / p.cell - hy, // so far from the ground
      dots = drawn(Math.max(2, Math.min(HANDLE, Math.floor(grip) - H)), a * face, full),
      low = Math.max(...dots.map(([, j]) => j));
    h.items[id] = (d, x, y) => {
      const u = Math.round(x + h.at[0]) + hx,
        ground = floorOf(p.pack) - low,
        v = Math.round(y) >= ground + low ? ground : Math.min(Math.round(y + h.at[1]) + hy, ground), // put down, it stands
        draw = () => dots.forEach(([i, j, c]) => h.rect(d, u + i, v + j, 1, 1, c));
      if (h.whole) h.whole(x, y, draw);
      else draw();
    };
    h.items[id].grip = h.at;
  }
  return id;
};
/* the same as a picture, empty, with its handle down: for when it stands on the ground */
export const PAIL = (() => {
  const dots = drawn(2, 0, false),
    W = 13,
    top = Math.min(...dots.map(([, y]) => y)),
    high = Math.max(...dots.map(([, y]) => y)) - top + 1,
    px = new Array(W * high).fill(null);
  for (const [x, y, c] of dots) if (Math.abs(x) < 7) px[(y - top) * W + x + 6] = c;
  return { w: W, h: high, px };
})();

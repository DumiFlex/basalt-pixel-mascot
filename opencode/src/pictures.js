/* Small still pictures for the panel, by name: { w, h, px }, or null when there is no such thing. */
import { document } from './page.js';
import { paint } from '../../player/animator.js';
import { coin, landscape, written } from './land.js';

/* one frame round where the mascot stands. whole: a tail or a tall hat that sticks out makes it larger */
function cut(pack, px, pad, whole) {
  let w = Math.min(pack.W, pack.body.w + pad),
    h = Math.min(pack.H, pack.body.h + pad),
    x0 = Math.max(0, Math.min(pack.W - w, Math.round(pack.feet.x - w / 2))),
    y0 = Math.max(0, pack.feet.y + 2 - h);
  if (whole) {
    let [x1, y1] = [x0 + w, y0 + h];
    px.forEach((on, i) => {
      if (!on) return;
      const x = i % pack.W,
        y = Math.floor(i / pack.W);
      [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
    });
    [w, h] = [x1 - x0, y1 - y0];
  }
  const out = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out.push(px[(y + y0) * pack.W + x + x0]);
  return { w, h, px: out };
}
/* the empty edge goes, so everybody sits in the middle */
function trim({ w, h, px }) {
  const c = document.createElement('canvas');
  paint(c, w, h, px);
  px = c.px;
  let [x0, x1, y0, y1] = [w, 0, h, 0];
  px.forEach((v, i) => {
    if (!(v >>> 24)) return;
    const x = i % w,
      y = (i / w) | 0;
    [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
  });
  if (x1 <= x0) return null;
  const W = x1 - x0,
    out = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) out.push(px[y * w + x]);
  return { w: W, h: y1 - y0, px: out };
}
const MAKE = {
  /* how it looks in an outfit and a colour */
  wear: (pack, wear, colour) => cut(pack, pack.draw(pack.states.idle[0], 0, pack.dress(wear, colour)), 20, true),
  thing: (pack, id) => pack.thing(id, 0),
  /* one moment out of an animation */
  play: (pack, id, wear) =>
    cut(pack, pack.draw(id, Math.floor(pack.total(id) * 0.55), pack.dress(wear, pack.colours[0]?.id)), 14),
  badge: (pack, id, got) => pack.badge(id, got === 'got'),
};
/* what is whole already */
const READY = {
  land: (w, h, dark) => landscape(+w, +h, dark === 'dark', new Date()),
  text: (colour, edge, ...words) => written(words.join(' '), colour, edge === '-' ? '' : edge),
  coin,
};
/* name: 'wear gus tophat+bow white', 'land 150 60 dark', 'text #ffffff #14122b Who moves in first?' */
export function picture(packs, name) {
  const [kind, id, ...rest] = String(name).split(' '),
    pack = packs.find(p => p.id === id);
  try {
    if (READY[kind]) return READY[kind](id, ...rest);
    return trim(MAKE[kind](pack, ...rest));
  } catch {
    return null;
  }
}

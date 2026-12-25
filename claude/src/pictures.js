/* Small still pictures for the panel. The hooks ask for them by name, because the drawings are in here. */
import { paint } from '../../player/animator.js';
import { document } from './page.js';
import { css, mesh } from './view.js';

/* a part of one frame, round where the mascot stands; a tail or a tall hat that sticks out makes it larger */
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
const dotsOf = ({ w, h, px }) => {
  const c = document.createElement('canvas');
  paint(c, w, h, px);
  return { w, h, px: c.px };
};
/* the empty edge goes, so everybody sits in the middle */
function trim({ w, h, px }) {
  let x0 = w,
    x1 = 0,
    y0 = h,
    y1 = 0;
  px.forEach((v, i) => {
    if (!(v >>> 24)) return;
    const x = i % w,
      y = (i / w) | 0;
    [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
  });
  if (x1 <= x0) return { w, h, px };
  const out = new Uint32Array((x1 - x0) * (y1 - y0));
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) out[(y - y0) * (x1 - x0) + x - x0] = px[y * w + x];
  return { w: x1 - x0, h: y1 - y0, px: out };
}
/* [width, height, what is in the svg], in drawn pixels */
function shapes(pic) {
  const { w, h, px } = trim(dotsOf(pic)),
    by = [];
  /* A panel full of these may only be so long, so they are written short: from where the last one ended, what is one pixel
     high is a line and not a box, and with the quotes that need no \\ on the way */
  for (const [a, b, c, d, v] of mesh(px, w, h)) {
    const colour = css(v);
    if (by[by.length - 1]?.colour !== colour) by.push({ colour, box: '', line: '', at: null, on: null });
    const l = by[by.length - 1],
      from = (p, x, y) => (p ? `m${x - p[0]}${y < p[1] ? '' : ' '}${y - p[1]}` : null);
    if (d - b === 1) {
      l.line += `${from(l.on, a, b) || `M${a} ${b}.5`}h${c - a}`;
      l.on = [c, b];
    } else {
      l.box += `${from(l.at, a, b) || `M${a} ${b}`}h${c - a}v${d - b}h${a - c}z`;
      l.at = [a, b];
    }
  }
  return [
    w,
    h,
    by
      .map(
        ({ colour, box, line }) =>
          (box ? `<path fill='${colour}' d='${box}'/>` : '') + (line ? `<path stroke='${colour}' d='${line}'/>` : ''),
      )
      .join(''),
  ];
}
const MAKE = {
  /* how it looks in an outfit and a colour */
  wear: (pack, wear, colour) => shapes(cut(pack, pack.draw(pack.states.idle[0], 0, pack.dress(wear, colour)), 20, true)),
  thing: (pack, id) => shapes(pack.thing(id, 0)),
  /* one moment out of an animation */
  play: (pack, id, wear) =>
    shapes(cut(pack, pack.draw(id, Math.floor(pack.total(id) * 0.55), pack.dress(wear, pack.colours[0]?.id)), 14)),
  badge: (pack, id, got) => shapes(pack.badge(id, got === 'got')),
};
/* name: 'wear gus tophat+bow white'. Something that can't be drawn is an empty picture, so nobody asks for it again and again */
export function picture(packs, name) {
  const [kind, id, ...rest] = name.split(' '),
    pack = packs.find(p => p.id === id);
  try {
    return MAKE[kind](pack, ...rest);
  } catch {
    return [1, 1, ''];
  }
}

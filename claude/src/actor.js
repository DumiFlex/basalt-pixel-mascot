/* The mascot on the stage of the panel, alive, in what it wears or is trying on. A drawing of its own: it needs only the pack.
   props { actor: { pet, wear, colour, cue: [n, animation, options], cell, height, ground } } */
import { paint } from '../../player/animator.js';
import { document } from './page.js';
import { css, mesh } from './view.js';

const UNIT = 2;
const now = { n: null, id: '', f: 0, opts: {}, pet: '', last: 0 },
  canvas = document.createElement('canvas');
let props = null,
  on = null,
  kids = [],
  shown = '',
  turn = 0;
const idle = pack => {
  const l = pack.states.idle;
  Object.assign(now, { id: Math.random() < 0.7 ? l[0] : l[Math.floor(Math.random() * l.length)], f: 0, opts: {}, asked: false });
};
export function actor(next, surface, packs) {
  props = next;
  const { Box } = surface.elements;
  if (on !== surface) {
    on = surface;
    shown = '';
    surface.every(33, () => step(surface, packs));
    surface.onPointer(e => {
      const pack = packs.find(p => p.id === props.pet);
      if (e.type === 'down' && pack && Math.abs(e.x - surface.columns / 2) < (pack.body.w * UNIT) / props.cell.w)
        play(pack, 'tap', {});
    });
  }
  return Box({ width: surface.columns || '100%', height: surface.rows || '100%', children: kids });
}
function play(pack, id, opts) {
  if (!pack.anims[id]) id = pack.states[id]?.[0];
  if (id) Object.assign(now, { id, opts, f: opts.skip ? pack.intro(id) : 0, asked: true });
}
function step(surface, packs) {
  const pack = packs.find(p => p.id === props.pet),
    { columns, rows } = surface,
    t = performance.now();
  if (!pack || !columns || !rows) return;
  const still = surface.isMotionReduced,
    [n = 0, what, opts] = props.cue || [];
  if (now.pet !== pack.id) {
    now.pet = pack.id;
    now.n ??= n;
    idle(pack);
  }
  if (n !== now.n) {
    now.n = n;
    play(pack, what, opts || {});
    now.last = 0;
  }
  if (t - now.last < 1000 / pack.fps(now.id) - 8) return;
  now.last = t;
  if (still) now.f = now.asked ? Math.floor(pack.total(now.id) * 0.55) : 0;
  else if (++now.f >= pack.total(now.id)) idle(pack);
  const own = pack.dress(now.opts.wear || props.wear, props.colour),
    { skip, ...look } = now.opts,
    look1 = `${pack.id} ${now.id} ${now.f} ${props.wear} ${props.colour} ${columns} ${rows}`;
  if (look1 === shown) return;
  shown = look1;
  paint(
    canvas,
    pack.W,
    pack.H,
    pack.draw(now.id, Math.min(now.f, pack.total(now.id) - 1), { ...own, ...look, lying: skip, cycles: 1 }),
  );
  const { w, h } = props.cell,
    x0 = (columns * w) / 2 - pack.feet.x * UNIT,
    y0 = props.height - props.ground + 4 - pack.feet.y * UNIT,
    r = v => Math.round(v * 1000) / 1000;
  kids = mesh(canvas.px, pack.W, pack.H).map(([a, b, c, d, v]) =>
    Box1(surface, {
      position: 'absolute',
      left: r((x0 + a * UNIT) / w),
      top: r((y0 + b * UNIT) / h),
      width: r(((c - a) * UNIT + 0.1) / w),
      height: r(((d - b) * UNIT + 0.1) / h),
      backgroundColor: css(v),
    }),
  );
  if (kids.length > 620) kids.length = 620; // as much as one drawing may hold
  surface.setState(++turn);
}
const Box1 = (surface, p) => surface.elements.Box(p);

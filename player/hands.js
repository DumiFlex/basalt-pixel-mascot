/* Carrying what belongs to somebody else: drawn in its own mouth or on its own arm, like the things it brings itself. */

/* only the part of a picture that has something on it */
function trim({ w, h, px }) {
  let x0 = w,
    x1 = 0,
    y0 = h,
    y1 = 0;
  px.forEach((c, i) => {
    if (!c) return;
    const x = i % w,
      y = Math.floor(i / w);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  });
  const n = x1 - x0 + 1,
    m = y1 - y0 + 1;
  return { w: n, h: m, px: Array.from({ length: n * m }, (_, i) => px[(y0 + Math.floor(i / n)) * w + x0 + (i % n)]) };
}

/* a stick is held at its end, and across when it is held in a mouth */
export const lies = (pack, id) => !!pack.hands && !pack.hands.up && ['umbrella', 'pinwheel', 'marsh'].includes(id);

/* The name under which this pack can carry a thing of another one from now on, or '' when it can't: a mascot somebody made.
   It stands on its bottom middle like all the others do; where it is held, the drawing of whoever carries it knows. */
export function borrow(pack, owner, id, dress) {
  const { hands } = pack;
  if (!hands) return '';
  if (pack === owner) return id;
  const look = dress && owner.thing.length > 1 ? Object.values(dress).join(',') + ' ' : '',
    name = owner.id + ' ' + look + id;
  if (!hands.items[name]) {
    const pic = trim(owner.thing(id, dress));
    hands.items[name] = (d, x, y) => {
      const a = Math.round(x) - (pic.w >> 1),
        b = Math.round(y) - pic.h + 1,
        draw = () => pic.px.forEach((c, i) => c && hands.rect(d, a + (i % pic.w), b + Math.floor(i / pic.w), 1, 1, c));
      if (hands.whole) hands.whole(x, y, draw);
      else draw();
    };
  }
  return name;
}

/* where its mouth is */
export const mouth = p => {
  const [x, y] = p.pack.mouth || [p.pack.body.w * 0.4, p.pack.body.h * 0.5];
  return [p.x + p.dir * x * p.cell, p.y - y * p.cell];
};
/* Where the grip of what it carries is, from its feet in pixels of its drawing. Its own drawing says so: it is given a short
   line to carry, each dot of another colour, and one of those is looked up in the picture. A single one could be behind a beak */
const DOTS = [0, 1, -1, 2, -2, 3, -3, 4, -4].map(y => [y, '#01020' + (y + 5)]),
  grips = new WeakMap();
/* The row of the ground in its own drawings, for what hangs so low that it would go into it: where it puts things down */
const floors = new WeakMap();
export const floorOf = pack => {
  const h = pack.hands,
    id = pack.states.give?.[0];
  if (!floors.has(pack) && id) {
    let row = Infinity;
    h.items.floor = (d, x, y) => (row = Math.round(y));
    pack.draw(id, pack.total(id) - 1, { item: 'floor', had: true, steady: true, dir: pack.turn === 'dir' ? 1 : pack.faces });
    floors.set(pack, row);
  }
  return floors.get(pack) ?? Infinity;
};
export const holds = q => {
  const { pack } = q,
    h = pack.hands;
  if (!h) return mouth(q);
  if (!grips.has(pack)) grips.set(pack, {});
  const known = grips.get(pack),
    dir = pack.turn === 'dir' ? q.dir : pack.faces; // drawn both ways, with the hand on the other side
  if (!(dir in known)) {
    h.items.nothing ??= () => {};
    h.items.dot ??= (d, x, y) => {
      const draw = () => DOTS.forEach(([v, c]) => h.rect(d, Math.round(x + h.at[0]), Math.round(y + h.at[1]) + v, 1, 1, c));
      if (h.whole) h.whole(x, y, draw);
      else draw();
    };
    h.items.dot.grip = h.at;
    const px = pack.draw(pack.moves.carry.id, 0, { item: 'dot', had: true, steady: true, cycles: 1e6, dir }),
      seen = DOTS.map(([v, c]) => [v, px.indexOf(c)]).find(([, i]) => i >= 0);
    known[dir] = seen
      ? [(seen[1] % pack.W) + 0.5 - pack.feet.x, pack.feet.y - Math.floor(seen[1] / pack.W) - 0.5 + seen[0]]
      : null;
  }
  const at = known[dir];
  return at ? [q.x + (q.mirrored ? -1 : 1) * at[0] * q.cell, q.y - at[1] * q.cell] : mouth(q);
};

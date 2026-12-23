/* Outfits as buttons with a picture, in the groups that go together: one of each group can be on at a time. */
import { paint } from '../dist/pixel-mascots.mjs';

const NAMES = { head: 'Head', neck: 'Neck', hand: 'Hand', full: 'Costumes' },
  one = l => l[Math.floor(Math.random() * l.length)];
/* the mascot in one piece of clothing, without the empty space around him */
export function portrait(pack, wear, colour = pack.colours?.[0]?.id) {
  const px = pack.draw(pack.states.idle[0], 0, pack.dress(wear, colour)),
    c = document.createElement('canvas');
  let [x0, x1, y0, y1] = [pack.W, 0, pack.H, 0];
  px.forEach((on, i) => {
    if (!on) return;
    const x = i % pack.W,
      y = Math.floor(i / pack.W);
    [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
  });
  const w = x1 - x0;
  paint(
    c,
    w,
    y1 - y0,
    Array.from({ length: w * (y1 - y0) }, (_, i) => px[(y0 + Math.floor(i / w)) * pack.W + x0 + (i % w)]),
  );
  c.ariaHidden = 'true';
  return c;
}
export function wardrobe(box, pack, { button, isOn, putOn, legend = 'Outfit' }) {
  const slotted = Object.values(pack.slots || {}).flat(),
    groups = pack.slots
      ? Object.keys(NAMES)
          .map(k => [
            pack.slotNames?.[k] || NAMES[k],
            pack.wear.filter((w, i) => pack.slots[k]?.includes(w.id) || (k === 'full' && !i && !slotted.includes(w.id))),
            k,
          ])
          .filter(([, l]) => l.length)
      : [[legend, pack.wear, 'full']],
    all = [];
  const mark = () => all.forEach(([b, id]) => (b.ariaPressed = String(isOn(id))));
  for (const [name, list] of groups) {
    const f = document.createElement('div'),
      l = document.createElement('span'),
      row = document.createElement('div');
    f.className = 'slot';
    f.role = 'group';
    f.ariaLabel = l.textContent = name;
    row.append(
      ...list.map(w => {
        const b = button(w.name, () => {
          putOn(w.id);
          mark();
        });
        b.prepend(portrait(pack, w.id));
        all.push([b, w.id]);
        return b;
      }),
    );
    f.append(l, row);
    box.append(f);
  }
  /* something from every group, or now and then a whole costume */
  const parts = groups.filter(([, , k]) => k !== 'full'),
    whole = groups.find(([, , k]) => k === 'full');
  const mix = button('Mix an outfit', () => {
    const picks = parts.length && (!whole || Math.random() < 0.8) ? parts.map(([, l]) => one(l)) : [one(whole[1])];
    for (const w of picks) if (!isOn(w.id)) putOn(w.id);
    mark();
  });
  mix.className = 'mix';
  box.prepend(mix);
  mark();
  return mark;
}

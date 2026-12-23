/* Outfits as buttons, in the groups that go together: one of each group can be on at a time. */
const NAMES = { head: 'Head', neck: 'Neck', hand: 'Hand', full: 'Costumes' };
export function wardrobe(box, pack, { button, isOn, putOn, legend = 'Outfit' }) {
  const slotted = Object.values(pack.slots || {}).flat(),
    groups = pack.slots
      ? Object.keys(NAMES)
          .map(k => [
            pack.slotNames?.[k] || NAMES[k],
            pack.wear.filter((w, i) => pack.slots[k]?.includes(w.id) || (k === 'full' && !i && !slotted.includes(w.id))),
          ])
          .filter(([, l]) => l.length)
      : [[legend, pack.wear]],
    all = [];
  const mark = () => all.forEach(([b, id]) => (b.ariaPressed = String(isOn(id))));
  for (const [name, list] of groups) {
    const f = document.createElement('fieldset'),
      l = document.createElement('legend');
    l.textContent = name;
    f.append(
      l,
      ...list.map(w => {
        const b = button(w.name, () => {
          putOn(w.id);
          mark();
        });
        all.push([b, w.id]);
        return b;
      }),
    );
    box.append(f);
  }
  mark();
  return mark;
}

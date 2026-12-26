/* What lies around says what it is when the pointer rests on it: its name, who brought it and what a click does. One tag for
   all of them. It goes by the pointer alone and is one plain bubble, so it also works where a host draws the elements itself. */
import { clamp } from './rules.js';
import { el, now } from './util.js';

const WAIT = 550, // this long the pointer has to stay on it
  NEXT = 90, // and this long on the next one, right after a tag
  WARM = 500;
export class Tag {
  constructor(world) {
    this.world = world;
    this.on = this.done = this.el = null;
    this.warm = -1e9;
  }
  /* what is there to be named; a thing in somebody's mouth or hands is still that thing */
  all() {
    const { things, toy } = this.world;
    return [...things.set, ...things.coins, ...things.kept, ...(things.mail ? [things.mail] : []), ...(toy ? [toy] : [])];
  }
  /* what the host has no words for is left out */
  word(key, v) {
    const s = this.world.t(key, v);
    return s && s !== key ? s : '';
  }
  text(t) {
    const w = this.world,
      [name, more] =
        t === w.toy
          ? [this.word('ball'), this.word('ballTip')]
          : w.things.coins.has(t)
            ? [this.word('coin'), this.word('coinTip')]
            : t.thing.keeper
              ? [t.thing.name, t.thing.keeper.tip()]
              : t === w.things.mail
                ? [t.thing.name, this.word('parcelTip')]
                : [t.thing.name, t !== w.things.meal && this.word('thingTip', { name: t.pet.name })];
    return [name, more].filter(Boolean).join('\n');
  }
  box(t) {
    const r = t.el.getBoundingClientRect();
    return r.height ? r : t.c.getBoundingClientRect();
  }
  /* is the pointer (still) on it? */
  under(t) {
    const p = this.world.pointer,
      r = p && this.box(t);
    return !!r && p.x >= r.left - 2 && p.x <= r.right + 2 && p.y >= r.top - 2 && p.y <= r.bottom + 2;
  }
  /* the pointer moved, and this is what it is on */
  point(target) {
    const w = this.world,
      p = w.pointer,
      { meal } = w.things;
    let t = null;
    if (p && !p.touch && !p.down)
      /* a meal can't be clicked, so nothing says that the pointer is on it */
      t = this.all().find(q => q.el === target || q.el.contains(target)) || (meal && this.under(meal) ? meal : null);
    if (t !== this.done) this.done = null; // pressed: no more about this one until you come back to it
    if (t === this.on || (t && t === this.done)) return;
    this.hide();
    this.on = t;
    this.at = now() + (now() - this.warm < WARM ? NEXT : WAIT);
  }
  press() {
    this.done = this.on;
    this.hide();
  }
  hide() {
    if (this.el) this.warm = now();
    this.el?.remove();
    this.el = this.on = null;
  }
  step(t) {
    const q = this.on;
    if (!q) return;
    if (q.live === false || q.held === true || !q.el.isConnected || q.el.style.visibility === 'hidden' || !this.under(q))
      return this.hide();
    if (t < this.at) return;
    const w = this.world;
    if (!this.el) {
      const text = this.text(q);
      if (!text) return;
      this.el = el('div', 'pxm-extra pxm-say pxm-tag', w.layer);
      this.el.setAttribute('role', 'tooltip');
      this.el.textContent = text;
    }
    /* above it, or below when there is no room */
    const r = this.box(q),
      b = w.layer.getBoundingClientRect(),
      [x, y] = [(r.left + r.right) / 2 - b.left, r.top - b.top],
      { offsetWidth: wide, offsetHeight: high } = this.el,
      v = w.view(x, y),
      up = y - high - 8,
      to = up < v.y0 + 6 ? r.bottom - b.top + 8 : up;
    this.el.style.transform = `translate(${Math.round(clamp(x - wide / 2, v.x0 + 6, Math.max(v.x0, v.x1 - wide - 12) + 6))}px,${Math.round(to)}px)`;
  }
}

/* Drawing a picture takes a hundred times as long as putting it on the page, and most animations go round: standing about is
   often only a handful of pictures. So what was drawn once is kept, small, and shown again. Whatever a picture depends on is
   in its name; when that isn't certain, it is drawn anew. */
const MOST = 6e6, // bytes for all of them together, the ones nobody asked for longest go first
  SMALL = 120; // bytes one of them needs besides its pixels, about

/* These never come back to the same picture: something in them goes at a pace of its own. test/kept.test.mjs looks at every
   animation of every mascot and says when one is missing here */
export const DRIFTS = {
  cobble: ['campfire', 'marshmallow', 'tale'],
  moby: ['full', 'load', 'over', 'ponder', 'proud', 'rush', 'scribe', 'shaken', 'shower', 'snore', 'sulk', 'teach'],
};

/* What has a life of its own while it is worn: a cat that moves its tail, smoke, lights. It doesn't wait for the mascot to come
   round again. test/kept-wear.test.mjs says when one is missing */
export const LIVELY = {
  cobble: ['flowers', 'none', 'moss', 'clay', 'disco', 'quartz', 'cauldron'],
  bruno: ['goldbow', 'butterfly'],
  gus: ['glitter', 'peacock', 'hen', 'tree'],
  moby: ['scarf', 'monocle', 'firework', 'cupid', 'meadow', 'balloons'],
  brick: 'lights rocket hearts nest squirrel candle clock flowerbox castle telly chimney robot'.split(' '),
  nimbo: 'propeller dish bulb goblin antlers frog chicks owl ghost lantern gale thunder'.split(' '),
  nook: 'vane aerial cat washing stuck wreath lovebirds stork ears swallows witch stand birdhouse rabbit treehouse haunted gingerbread arcade fridge caped'.split(
    ' ',
  ),
};
/* The rounds are only alike when nothing else is going on: these change how the mascot looks, and anything not in here may
   just as well move something. What comes from a plugin of somebody else is called plugin:thing, and nobody knows what it does */
const WORN = ['outfit', 'hat', 'neck', 'suit', 'face'],
  CALM = [...WORN, 'colour', 'lava', 'dir', 'flip', 'shadow'],
  AT = ['gaze', 'lx', 'ly', 'settled']; // looks at one spot, and has arrived there
export const calm = (pack, o) =>
  Object.keys(o).every(
    k => CALM.includes(k) || (o.settled && AT.includes(k)) || o[k] === undefined || o[k] === null || o[k] === false,
  ) &&
  !WORN.some(k => o[k] && `${o[k]}`.split('+').some(x => x.includes(':') || LIVELY[pack.id]?.includes(x))) &&
  !`${o.colour || ''}`.includes(':');

/* Which picture is it really? From the second round on, every round is like the one before: gives the frame of the second
   round, or nothing for the first round, the last one and what comes after */
export function round(pack, id, f, cycles = 1) {
  if (DRIFTS[pack.id]?.includes(id)) return undefined;
  const into = pack.intro(id),
    loop = pack.total(id, 2) - pack.total(id, 1);
  if (!(loop > 0) || f < into + loop || f >= pack.total(id, cycles) - pack.outro(id) - loop) return undefined;
  return into + loop + ((f - into) % loop);
}

/* a name for these options, or nothing when one of them can't be told by its looks (a function that draws something) */
const nameOf = v => {
  if (v === null || ['string', 'number', 'boolean', 'undefined'].includes(typeof v))
    return typeof v === 'string' ? JSON.stringify(v) : `${v}`;
  if (Array.isArray(v)) {
    const l = v.map(nameOf);
    return l.includes('') ? '' : `[${l}]`;
  }
  if (typeof v !== 'object' || Object.getPrototypeOf(v) !== Object.prototype) return '';
  let s = '{';
  for (const k in v) {
    if (v[k] === undefined) continue;
    const n = nameOf(v[k]);
    if (!n) return '';
    s += `${k}:${n},`;
  }
  return s + '}';
};

/* How far the page goes to each side is another number with every step, and hardly a drawing asks for it. This tells whether
   it did */
const watch = room => {
  const seen = { asked: false },
    l = [];
  room.forEach((v, i) => Object.defineProperty(l, i, { enumerable: true, get: () => ((seen.asked = true), v) }));
  return [seen, l];
};

/* a picture as the rows and columns that have something in them, a byte for each pixel */
class Kept {
  constructor(w, h, x, y, wide, inks, dots) {
    Object.assign(this, { w, h, x, y, wide, inks, dots });
  }
  get bytes() {
    return SMALL + this.dots.length + this.inks.length * 4;
  }
  /* onto a picture of w by h that is still empty, a number for each pixel */
  fill(q) {
    const { w, x, y, wide, inks, dots } = this;
    for (let i = 0, at = y * w + x; i < dots.length; at += w) for (let a = 0; a < wide; a++, i++) q[at + a] = inks[dots[i]];
  }
  like(o) {
    const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
    return (
      this.w === o.w &&
      this.h === o.h &&
      this.x === o.x &&
      this.y === o.y &&
      this.wide === o.wide &&
      same(this.inks, o.inks) &&
      same(this.dots, o.dots)
    );
  }
}
export function keep(px, w, h, ink) {
  let x0 = w,
    x1 = -1,
    y0 = h,
    y1 = -1;
  for (let y = 0, i = 0; y < h; y++)
    for (let x = 0; x < w; x++, i++)
      if (px[i]) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        y1 = y;
      }
  if (x1 < 0) return new Kept(w, h, 0, 0, 0, Uint32Array.of(0), new Uint8Array());
  const wide = x1 - x0 + 1,
    dots = new Uint8Array(wide * (y1 - y0 + 1)),
    inks = [0],
    at = new Map();
  for (let y = y0, i = 0; y <= y1; y++)
    for (let x = x0; x <= x1; x++, i++) {
      const c = px[y * w + x];
      if (!c) continue;
      let n = at.get(c);
      if (n === undefined) {
        if (inks.length > 255) return null; // so many colours are never kept
        at.set(c, (n = inks.length));
        inks.push(ink(c));
      }
      dots[i] = n;
    }
  return new Kept(w, h, x0, y0, wide, Uint32Array.from(inks), dots);
}
export const isKept = px => px instanceof Kept;

const ROOM = Symbol('it depends on the room');
export class Album {
  constructor(ink, most = MOST) {
    Object.assign(this, { ink, most, bytes: 0, named: new Map(), alike: new Map(), ids: new WeakMap(), count: 0 });
  }
  /* something was drawn anew under an old name: an outfit from somebody else that came or went */
  clear() {
    this.named.clear();
    this.alike.clear();
    this.bytes = 0;
  }
  name(pack, id, f, o) {
    const { cycles, room, from, mix, ...look } = o;
    if (from || !pack.anims[id]) return '';
    const n = nameOf(look),
      at = n && calm(pack, look) ? round(pack, id, f, cycles) : undefined;
    if (!n) return '';
    let p = this.ids.get(pack);
    if (!p) this.ids.set(pack, (p = ++this.count));
    return `${p} ${id} ${at ?? `${f}!`} ${cycles} ${n}`;
  }
  /* The picture for this frame. `drawn` is there when it had to be drawn, and then it is what the pack gave. */
  get(pack, id, f, o) {
    /* somebody looks at your pointer: a little different every time, so there is no point in keeping it */
    let name = (!o.settled && (o.gaze || o.lx !== undefined)) || pack.custom ? '' : this.name(pack, id, f, o);
    if (!name) return { drawn: pack.draw(id, f, o) };
    let kept = this.find(name);
    if (kept === ROOM) kept = this.find((name += ` ${o.room}`));
    if (kept) return { kept };
    const [seen, room] = o.room ? watch(o.room) : [],
      drawn = pack.draw(id, f, room ? { ...o, room } : o);
    if (seen?.asked && !name.endsWith(` ${o.room}`)) {
      this.put(name, ROOM);
      name += ` ${o.room}`;
    }
    return { drawn, kept: this.put(name, keep(drawn, pack.W, pack.H, this.ink)) };
  }
  find(name) {
    const x = this.named.get(name);
    if (!x) return undefined;
    this.named.delete(name);
    this.named.set(name, x);
    return x;
  }
  /* pictures that look the same are one and the same, so whoever shows it already has nothing to do */
  put(name, x) {
    if (!x) return undefined;
    if (x !== ROOM) {
      let sum = x.x * 31 + x.y;
      for (let i = 0; i < x.dots.length; i++) sum = (Math.imul(sum, 31) + x.dots[i]) | 0;
      const was = this.alike.get(sum);
      if (was?.like(x)) x = was;
      else {
        x.sum = sum;
        x.names = 0;
        this.alike.set(sum, x);
        this.bytes += x.bytes;
      }
      x.names++;
    }
    this.named.set(name, x);
    this.bytes += name.length + SMALL;
    while (this.bytes > this.most && this.named.size > 1) {
      const [old, y] = this.named.entries().next().value;
      this.named.delete(old);
      this.bytes -= old.length + SMALL;
      if (y === ROOM || --y.names) continue;
      this.bytes -= y.bytes;
      if (this.alike.get(y.sum) === y) this.alike.delete(y.sum);
    }
    return x;
  }
}

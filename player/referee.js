/* The referee: Bruno's little bird, with a striped shirt and a whistle. It comes to a race or to football even when Bruno isn't
   there, watches from above, and shows a card to whoever cheats. The second yellow one is a red one, and with a red one you sit
   the rest of it out. Next time you are welcome again. */
import { clamp, one } from './rules.js';
import { paint } from './animator.js';
import { el, ease, hill, lerp } from './util.js';

const W = 44, // the size of its picture, in drawn pixels, with the middle of its feet at FEET, H
  H = 46,
  FEET = 22,
  INK = '#17131f',
  CARDS = { yellow: ['#ffd43d', '#ffe98c', '#e0a51c'], red: ['#e5343f', '#ff7f7f', '#a81d2c'] },
  CARD = [12, 16];

/* its body, striped like a referee's shirt. The head stays blue, so you see who it is */
const picture = (pack, f, { fly, card, up = 0, blow }) => {
  const from = pack.draw('bird', f, { colour: 'brown', fly, shadow: false }),
    px = Array(W * H).fill(null),
    put = (x, y, c) => {
      if (x >= 0 && x < W && y >= 0 && y < H) px[Math.round(y) * W + Math.round(x)] = c;
    };
  let low = 0,
    left = 1e9;
  from.forEach((c, i) => {
    if (!c) return;
    low = Math.max(low, Math.floor(i / pack.W));
    left = Math.min(left, i % pack.W);
  });
  const x0 = FEET - 8,
    y0 = H - 1 - low;
  /* it pulls the card out from behind the wing */
  if (card && up > 0) {
    const [w, h] = CARD,
      cx = x0 + 9,
      cy = Math.round(lerp(H - 10, H - 30, up)),
      [main, light, dark] = CARDS[card];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const rim = !x || !y || x === w - 1 || y === h - 1;
        if ((!x || x === w - 1) && (!y || y === h - 1)) continue;
        put(cx + x, cy + y, rim ? INK : x === 1 || y === 1 ? light : x === w - 2 || y === h - 2 ? dark : main);
      }
  }
  from.forEach((c, i) => {
    if (!c) return;
    const x = (i % pack.W) - left,
      y = Math.floor(i / pack.W);
    put(x0 + x, y0 + y, c !== INK && x > 6 && !/^#f/.test(c) ? (x % 4 < 2 ? '#f7f7fb' : '#34303f') : c);
  });
  /* the whistle in its beak */
  const wy = y0 + low - (fly ? 8 : 6);
  for (const [x, y, c] of [
    [-1, 0, '#c9cde4'],
    [-2, 0, '#8e93b5'],
    [-3, 0, '#8e93b5'],
    [-2, 1, '#8e93b5'],
    [-3, 1, '#5c617f'],
  ])
    put(x0 + x, wy + y, c);
  if (blow)
    for (const [x, y] of [
      [-6, -1],
      [-7, 1],
      [-6, 3],
    ])
      put(x0 + x - (f % 6 < 3 ? 1 : 0), wy + y, '#ffffff');
  return px;
};

export class Referee {
  constructor(s, pack) {
    this.s = s;
    this.pack = pack;
    this.cell = s.u;
    this.o = { fly: 1 };
    this.dir = -1;
    this.el = el('canvas', 'pxm-extra pxm-top', s.world.layer);
    this.el.style.width = W * this.cell + 'px';
    s.parts.add(this.el);
    /* the one on Bruno is this one: while it works, he has nobody on his back */
    this.home = s.world.pets.find(p => p.id === 'bruno' && p.on === s.pet.key) || null;
    if (this.home) this.lone(true);
    s.risks.push(() => this.home && this.lone(false));
    let last = '';
    s.steps.add(t => {
      if (this.gone) return false;
      const f = Math.floor((t / 1000) * 30),
        o = this.o,
        key = JSON.stringify([o.fly ? f % 12 : 0, o]) + (o.blow ? f : '');
      if (key !== last) {
        last = key;
        paint(this.el, W, H, picture(pack, f % 60, o));
      }
      const bob = o.fly ? 2 * this.cell * Math.sin(t / 260) : 0;
      this.el.style.transformOrigin = '50% 100%';
      this.el.style.transform = `translate(${this.x - (W * this.cell) / 2}px,${this.y - H * this.cell + bob}px) scaleX(${-this.dir})`;
      return true;
    });
  }
  lone(on) {
    const p = this.home;
    p.player.dress = { ...p.player.dress, nobird: on };
    p.player.redraw = true;
  }
  /* in a bow to somewhere, looking where it flies */
  async fly(x, y, ms) {
    const { s } = this,
      a = this.x,
      b = this.y,
      far = Math.hypot(x - a, y - b);
    this.o = { fly: 1 };
    if (Math.abs(x - a) > 4) this.dir = x > a ? 1 : -1;
    await s.carry(ms ?? clamp(far * 2.2, 260, 1100), t => {
      const k = ease(t);
      this.x = lerp(a, x, k);
      this.y = lerp(b, y, k) - Math.min(40, far * 0.12) * hill(t);
    });
  }
  /* to the place it watches from: from his back, or from the nearer side */
  async come(x, y) {
    const { s, home } = this;
    this.x = home ? home.x : x < s.w / 2 ? -40 : s.w + 40;
    this.y = home ? home.y - home.high * 0.8 : y - 60;
    this.post = [x, y];
    await this.fly(x, y);
  }
  whistle() {
    this.o = { ...this.o, blow: true };
    this.s.world.sounds.effect('referee', { x: this.x, loud: 0.8, scene: this.s });
    return this.s.wait(750).then(() => (this.o = { ...this.o, blow: false }));
  }
  /* Somebody cheated. Resolves to true when it was the red card. tell: how the scene talks to those who are in it */
  async foul(p, tell) {
    const { s } = this,
      book = s.world.together.book,
      red = (book.get(p.id) || 0) > 0,
      card = red ? 'red' : 'yellow',
      side = p.x > s.w / 2 ? -1 : 1,
      sound = (name, o) => s.world.sounds.effect(name, { x: p.x, scene: s, ...o });
    if (red) book.delete(p.id);
    else book.set(p.id, 1);
    await this.whistle();
    tell(p, async x => {
      x.dir = side;
      x.loop(x.pick('quiet'));
    });
    await this.fly(p.x + side * (p.half + 14 * s.u), p.y + (p.lane || 0) - p.high * 0.55);
    this.dir = -side;
    sound('drumroll', { loud: 0.6 });
    await s.wait(1200);
    sound(red ? 'redcard' : 'yellowcard', { loud: 0.85 });
    await s.carry(140, t => (this.o = { fly: 1, card, up: Math.ceil(t * 5) / 5 }));
    if (p.pack.sounds?.make?.protest) setTimeout(() => s.open && s.world.sounds.cue(p, 'protest'), red ? 1100 : 550);
    if (red) setTimeout(() => s.open && s.world.sounds.effect('boo', { loud: 0.5, scene: s }), 700);
    /* it lives on Bruno, so he gets his card with a kiss */
    const kind = p.id === 'bruno';
    if (kind) s.burst(p.x, p.y - p.high, ['#ff7d9c', '#ffb3c4'], 10, 40 * s.u, 2 * s.u);
    const upset = tell(p, x => x.act(kind ? 'tap' : 'failed', { rate: 1.4 }), 4000);
    await s.wait(1500);
    await s.carry(180, t => (this.o = { fly: 1, card, up: Math.ceil((1 - t) * 5) / 5 }));
    await upset;
    await this.fly(...this.post);
    return red;
  }
  async leave() {
    const { s, home } = this;
    if (home) await this.fly(home.x, home.y - home.high * 0.75);
    else await this.fly(this.x < s.w / 2 ? -60 : s.w + 60, this.y - 60, 900);
    if (home) this.lone(false);
    this.home = null;
    this.gone = true;
    s.drop(this.el, 0);
  }
}
/* somebody who might cheat this time, or nobody: those who are known for it a little more often */
export const cheater = (all, s) =>
  s.world.odds.rare('cheat', s.asked) ? one(all.flatMap(p => (p.pack.cheats ? [p, p, p] : [p]))) : null;
/* how somebody looks who has to sit it out */
export const sulks = p => ['sulk', 'grumpy'].find(id => p.pack.anims[id]) || p.pick('quiet');
/* null when there is no bird to be had */
export const referee = s => {
  const pack = s.world.packs.find(p => p.id === 'bruno');
  return pack && !s.still ? new Referee(s, pack) : null;
};

/* What lies around: the things a mascot brings, its meal, and the ball. */
import { along, clamp, one } from './rules.js';
import { el, now, crisp } from './util.js';
import { paint } from './animator.js';
import { COIN } from './coin.js';
import { carried } from './order.js';
import { holds, mouth } from './hands.js';

const GRAVITY = 2600;
export class Things {
  constructor(world) {
    this.world = world;
    this.set = new Set();
    this.meals = new Set(); // what they were given and haven't eaten yet
    this.coins = new Set();
    this.taken = new Set();
    this.mail = null; // the parcel, see post.js. It is nobody's, so nobody plays with it or tidies it away
  }
  /* everything that lies there */
  get all() {
    return [...this.set, ...this.coins, ...this.meals, this.mail].filter(Boolean);
  }
  get size() {
    return this.set.size;
  }
  /* where something may lie: with enough room to stand beside it */
  room(x, s) {
    const edge = 14 * this.world.unit;
    return clamp(x, s.x0 + edge, Math.max(s.x0 + edge, s.x1 - edge));
  }
  /* puts something down beside a mascot; a meal can't be clicked, and stays until it is eaten */
  drop(
    pet,
    thing,
    {
      x = pet.x + pet.dir * pet.lays,
      falls = false,
      meal = false,
      flip = !!pet.flip, // the way round it was carried
      on = pet.key,
      alt = falls && !this.world.still ? 130 : 0,
    } = {},
  ) {
    const w = this.world,
      dress = pet.player?.dress,
      pic = thing.pic || pet.pack.thing(thing.id, dress),
      { mail } = thing;
    if (mail) this.lift(this.mail);
    else if (!meal) this.trim(Math.max(1, w.settings.things) - 1);
    const b = el(meal ? 'div' : 'button', 'pxm-thing', w.layer),
      c = el('canvas', 'pxm-art', b),
      t = {
        el: b,
        c,
        pet,
        thing,
        dress,
        x,
        surface: on,
        live: true,
        born: now(),
        alt,
        v: 0,
        w: pic.w,
        h: pic.h,
      };
    this.turn(t, flip);
    t.even = pic.px.every((c, i) => (c || null) === (pic.px[i - 2 * (i % pic.w) + pic.w - 1] || null));
    paint(c, pic.w, pic.h, pic.px);
    if (meal) this.meals.add(t);
    else {
      b.ariaLabel = thing.name;
      b.onclick = () => {
        w.touched = now();
        if (mail) w.post.open(t);
        else this.press(t);
      };
      b.oncontextmenu = e => {
        e.preventDefault();
        if (mail) w.post.toss(t);
        else this.lift(t, true);
      };
      if (mail) {
        this.mail = t;
        w.post.opens = null;
      } else this.set.add(t);
    }
    if (!meal) carried(b, pet); // it was in its hands just now
    this.place(t);
    return t;
  }
  /* A coin on the floor. It is in the purse already: picked up by a click, or by itself after a while */
  coin(pet, x, { on = pet.key, alt = 0 } = {}) {
    const w = this.world,
      b = el('button', 'pxm-thing pxm-coin', w.layer),
      t = {
        el: b,
        c: el('canvas', 'pxm-art', b),
        pet,
        x,
        surface: on,
        live: true,
        born: now(),
        alt,
        v: 0,
        w: COIN.w,
        h: COIN.h + 1, // as high as it lies in the drawing
      };
    paint(t.c, COIN.w, COIN.h, COIN.px);
    b.ariaLabel = w.t('coin');
    b.onclick = () => {
      w.touched = now();
      this.pick(t, true);
    };
    this.coins.add(t);
    this.place(t);
    return t;
  }
  pick(t, asked) {
    if (!t.live) return;
    this.world.sounds.effect('coin', { x: t.x, asked });
    t.live = false;
    this.coins.delete(t);
    t.el.classList.add('pxm-picked');
    setTimeout(() => t.el.remove(), 700);
  }
  /* Whoever brought it does something with it, or somebody else who stands nearer to it */
  press(t) {
    const w = this.world,
      near = w.pets.filter(p => p !== t.pet && p.key === t.surface && !p.held && !p.air && !p.silent && p.busy !== 'secret'),
      busy = t.pet.silent || t.pet.held || t.pet.key !== t.surface;
    if (t.by) {
      const thief = t.by;
      w.together.put(t); // caught in the act
      thief.go(() => thief.act('scared'));
    } else (near.length && Math.random() < (busy ? 0.85 : 0.35) ? one(near) : t.pet).use(t);
  }
  /* sends it flying */
  kick(t, vx, up) {
    t.alt = Math.max(1, t.alt);
    t.v = -up;
    t.vx = vx;
  }
  /* somebody has it now: it goes in the same picture in which they are drawn with it, so it is never gone in between */
  take(t) {
    if (!t.live) return;
    this.taken.add(t.el);
    this.meals.delete(t); // eaten, or given back by whoever holds it
    this.lift(t, false, true);
  }
  lift(t, fade, taken) {
    if (!t?.live) return;
    t.live = false;
    this.set.delete(t);
    this.coins.delete(t);
    if (this.meals.delete(t)) t.pet.giveBack(t.thing); // nobody gets to it any more
    if (this.mail === t) this.mail = null;
    if (fade && !this.world.still) {
      t.el.classList.add('pxm-fade');
      setTimeout(() => t.el.remove(), 300);
    } else if (!taken) t.el.remove();
  }
  trim(n) {
    if (!n) this.lift(this.mail, true);
    for (const t of [...this.set].slice(0, Math.max(0, this.set.size - n))) this.lift(t, true);
  }
  old(ms) {
    for (const t of [...this.set]) if (now() - t.born > ms) this.lift(t, true);
  }
  turn(t, flip) {
    t.flip = flip;
    t.c.style.transform = flip ? 'scaleX(-1)' : '';
  }
  place(t) {
    const w = this.world,
      s = w.surface(t.surface),
      k = w.unit;
    if (t.by) {
      const p = t.by;
      carried(t.el, p);
      t.el.style.visibility = p.silent ? 'hidden' : '';
      t.c.style.width = t.w * k + 'px';
      /* he draws it himself, and this is only there to be clicked. Somebody who can't has it hanging from his mouth */
      t.el.style.opacity = t.drawn ? 0 : '';
      if (t.drawn && t.flip !== p.flip) this.turn(t, p.flip);
      const [x, y] = t.drawn ? holds(p) : mouth(p);
      t.el.style.transform = `translate(${crisp(x - (t.w * k) / 2)}px,${crisp(y - k)}px)`;
      return;
    }
    if (s && (w.settings.places.includes(s.place) || s.place !== t.place)) {
      t.lost = 0;
      t.on = s;
      t.place = w.settings.places.includes(s.place) ? s.place : '';
    } else {
      /* what it lay on is gone, or nobody goes there any more. Scrolled out of view is not gone: it stays on it */
      t.lost ||= w.last;
      if (w.last - t.lost > 300 && (s || !t.on?.el?.getClientRects().length)) return this.loose(t);
    }
    t.el.style.visibility = s ? '' : 'hidden';
    t.el.style.opacity = '';
    if (!s) return;
    t.x = this.room(t.x, s);
    /* put down behind somebody, it stays behind him until he has gone. But the parcel is there to be seen */
    if (t === this.mail && !t.by) t.el.style.zIndex = 3;
    else if (
      t.el.style.zIndex &&
      !w.pets.some(p => !p.gone && p.key === t.surface && Math.abs(p.x - t.x) < p.half + (t.w * k) / 2)
    )
      t.el.style.zIndex = '';
    t.c.style.width = t.w * k + 'px';
    t.el.style.transform = `translate(${crisp(t.x - (t.w * k) / 2)}px,${crisp(s.y - (t.h - 1) * k - t.alt)}px)`;
  }
  /* The page drew the same edge anew: it lies there as before. Else it falls straight down from where it was, onto the first
     edge below it; with nothing there it goes. */
  loose(t) {
    const w = this.world,
      was = t.on,
      open = w.surfaces().filter(s => !s.hang && s.key !== t.surface && w.settings.places.includes(s.place)),
      twin = was && open.filter(s => s.place === was.place),
      same = twin?.length === 1 && !twin[0].high && twin[0],
      to = same || (was && open.filter(s => s.y >= was.y - 2 && t.x > s.x0 && t.x < s.x1).sort((a, b) => a.y - b.y)[0]);
    if (!to) return this.lift(t, true);
    if (same) t.x = along(t.x, was, to, (t.w * w.unit) / 2);
    else if (!w.still) {
      t.alt += to.y - was.y;
      t.v = 0;
    }
    t.surface = to.key;
    t.lost = 0;
    this.place(t);
  }
  step(dt) {
    for (const el of this.taken) el.remove();
    this.taken.clear();
    for (const t of this.coins) if (now() - t.born > 9000) this.pick(t);
    for (const t of this.all) {
      if (t.by && (t.by.dead || t.by.run !== t.held)) {
        if (t.held === undefined && !t.by.dead) t.held = t.by.run;
        else this.world.together.put(t); // it was interrupted, and lets go
      }
      if (!t.by) t.held = undefined;
      if (t.vx) {
        const s = this.world.surface(t.surface);
        t.x += t.vx * dt;
        if (s && this.room(t.x, s) !== t.x) t.vx *= -0.5;
        if (!t.alt) t.vx = 0;
      }
      if (t.alt > 0) {
        t.v += GRAVITY * dt;
        t.alt -= t.v * dt;
        if (t.alt <= 0) {
          const hard = t.v > 300;
          if (t.v > 160)
            this.world.sounds.effect(this.coins.has(t) ? 'clink' : 'knock', { x: t.x, loud: Math.min(1, t.v / 900) });
          t.alt = hard ? 1 : 0;
          t.v = hard ? -t.v * 0.3 : 0;
        }
      }
      this.place(t);
    }
  }
  clear() {
    for (const el of this.taken) el.remove();
    this.trim(0);
    for (const t of [...this.meals]) this.lift(t);
    this.lift(this.mail);
    for (const t of [...this.coins]) this.lift(t);
  }
}

const N = 9,
  BALL = Array.from({ length: N * N }, (_, i) => {
    const x = i % N,
      y = Math.floor(i / N),
      d = Math.hypot(x - 4, y - 4);
    return d > 4.4 ? null : d > 3.5 ? '#1d1420' : x < 3 && y < 4 ? '#ffffff' : (x + y) % 6 < 3 ? '#ff5f6d' : '#ffe08a';
  });
export { BALL, N as BALL_SIZE };
export class Ball {
  constructor(world, pet) {
    const s = pet.shelf(),
      [a, b] = pet.range(s);
    Object.assign(this, {
      world,
      x: clamp(pet.x + (pet.x > (a + b) / 2 ? -1 : 1) * 90, a, b),
      y: s.y - 160,
      vx: (Math.random() - 0.5) * 200,
      vy: 0,
      surface: s.key,
      until: now() + 90000,
      kicked: 0,
      turn: 0,
    });
    this.el = el('button', 'pxm-ball', world.layer);
    this.el.ariaLabel = world.t('ball');
    this.c = el('canvas', 'pxm-art', this.el);
    paint(this.c, N, N, BALL);
    this.grab();
  }
  get r() {
    return (N / 2) * this.world.unit;
  }
  grab() {
    const b = this.el,
      L = this.world.layer;
    let path = null;
    b.onpointerdown = e => {
      b.setPointerCapture(e.pointerId);
      path = [[e.clientX, e.clientY, now()]];
      this.held = true;
    };
    b.onpointermove = e => {
      if (!path) return;
      const q = L.getBoundingClientRect(),
        t = now();
      this.x = e.clientX - q.left;
      this.y = e.clientY - q.top + this.r;
      path = [...path.filter(p => t - p[2] < 90), [e.clientX, e.clientY, t]];
    };
    b.onpointerup = b.onpointercancel = () => {
      if (!path) return;
      const [a, z] = [path[0], path[path.length - 1]],
        k = Math.max(0.016, (z[2] - a[2]) / 1000);
      this.held = false;
      this.vx = clamp((z[0] - a[0]) / k, -1300, 1300) || (Math.random() - 0.5) * 500;
      this.vy = clamp((z[1] - a[1]) / k, -1300, 900) || -420;
      this.until = now() + 90000;
      path = null;
    };
  }
  step(dt, t) {
    const w = this.world,
      s = w.surface(this.surface) || w.surface('floor'),
      r = this.r;
    if (!this.held) {
      this.vy += 1500 * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.turn += (this.vx * dt) / r;
      if (this.y > s.y) {
        this.y = s.y;
        if (this.vy > 90) w.sounds.effect('boing', { x: this.x, loud: Math.min(1, this.vy / 900), pitch: 1.3 });
        this.vy = Math.abs(this.vy) > 90 ? -this.vy * 0.62 : 0;
        this.vx *= 0.86;
      }
      if (this.x < s.x0 + r || this.x > s.x1 - r) {
        this.x = clamp(this.x, s.x0 + r, Math.max(s.x0 + r, s.x1 - r));
        this.vx *= -0.7;
        if (Math.abs(this.vx) > 60) w.sounds.effect('knock', { x: this.x, loud: 0.5 });
      }
      if (t > this.until) {
        w.ball();
        return;
      }
      this.chase(s, t);
    }
    this.c.style.width = N * w.unit + 'px';
    this.el.style.transform = `translate(${crisp(this.x - r)}px,${crisp(this.y - r * 2)}px)`;
    this.c.style.transform = `rotate(${Math.round(this.turn * 4) / 4}rad)`;
  }
  /* whoever is nearest runs after it and knocks it on, to the other one if there is one */
  chase(s, t) {
    const w = this.world,
      free = w.pets.filter(
        p => p.key === this.surface && !p.held && !p.air && (!p.busy || p.busy === 'play') && (!p.status || p.status === 'idle'),
      ),
      pet = free.sort((a, b) => Math.abs(a.x - this.x) - Math.abs(b.x - this.x))[0];
    if (!pet) return;
    const far = Math.abs(pet.x - this.x),
      reach = pet.half + this.r;
    if (far > reach) {
      if (!pet.busy) pet.go(() => pet.walk(this.x, 'run'), 'play');
      return;
    }
    if (this.y < s.y - 26 * w.unit || t - this.kicked < 700) return;
    const other = free.find(p => p !== pet),
      dir = other ? Math.sign(other.x - pet.x) || 1 : pet.x > (s.x0 + s.x1) / 2 ? -1 : 1;
    this.kicked = t;
    w.sounds.effect('thump', { x: this.x, pitch: 1.5 });
    this.vx = dir * (180 + Math.random() * 260);
    this.vy = -480 - Math.random() * 160;
    pet.dir = dir;
    w.count(pet, 'play');
    w.earn(pet, 'play');
    pet.go(() => pet.act('kick', { rate: 1.6 }), 'play');
  }
  remove() {
    this.el.remove();
  }
}

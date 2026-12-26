/* Keeping you company while you type. After a few seconds they settle down and look at where you write (`mind`). Go on for
   longer, and now and then one of them, never two, takes out what it types with and types along (`types`). When you are done
   after a long stretch there is a small nod (`well`), and that is all.
   All it knows is that somebody types right now and roughly where: never what. How often is in odds.js. */
import { TYPING } from './odds.js';
import { reach } from './beat.js';
import { clamp, one } from './rules.js';
import { now } from './util.js';

const between = ([a, b]) => a + Math.random() * (b - a);
const STEPS = 900; // px: further than that nobody walks to type
const LOOKS = 8; // moments of a round, to see how far they stretch in it
const ASIDE = 120; // and to sit down
const HALF = n => Math.round(n * 2) / 2;

export class Company {
  constructor(world) {
    Object.assign(this, {
      world,
      start: 0,
      last: -1e9,
      place: null,
      next: 0,
      nodded: -1e9,
      who: null,
      before: null,
      sized: new WeakMap(),
    });
  }
  /* you typed something. place: the box around where, in pixels of the layer, and the `screen` that is on when there are
     several. Nothing: right below them. false: somewhere they can't see */
  note(place = null, t = now()) {
    if (!this.start || t - this.last > TYPING.pause * 1000) {
      this.start = t;
      this.next = t + between(TYPING.first) * 1000;
    }
    this.last = t;
    this.place = place;
  }
  get on() {
    const w = this.world;
    return w.settings.company && w.mode() === 'off' && !w.still;
  }
  /* are you at it? A moment to think doesn't count as the end, and one key doesn't count as a start */
  get writing() {
    return this.on && this.last - this.start > TYPING.least * 1000 && now() - this.last < TYPING.pause * 1000;
  }
  /* is that somewhere p can't see it: on another screen? Then it leaves you alone */
  far(p) {
    const s = this.place?.screen;
    if (this.place === false) return true;
    return !!s && (p.x < s.x0 || p.x > s.x1 || p.y < s.y0 - 40 || p.y > s.y1 + 80);
  }
  /* was it long enough for a nod? */
  long(p) {
    return p.has('well') && this.last - this.start > TYPING.long * 1000 && (p.nodded ?? -1e9) < this.last - TYPING.nods * 1000;
  }
  /* Measuring how far they stretch takes a moment, and you are typing: so one after the other, and only once. true: all are */
  ready(state) {
    const p = this.world.pets.find(p => p.has(state) && !this.sized.get(p.player.dress)?.includes(p.pack.id + state));
    if (!p) return true;
    const { dress } = p.player;
    reach(p, state, LOOKS);
    this.sized.set(dress, [...(this.sized.get(dress) || []), p.pack.id + state]);
    return false;
  }
  /* a few times a second */
  step(t) {
    if (!this.writing || !this.ready('mind')) return;
    const { pets, together } = this.world;
    for (const p of pets) {
      const free = !p.busy && p.status === 'idle' && !p.roof && !p.held && !p.air && !p.gone && !p.side && !p.asleep;
      if (!free || !p.has('mind') || p.food || together.hush?.open || this.far(p)) p.settles = 0;
      else if (t > (p.settles ||= t + between(TYPING.settle) * 1000)) {
        p.settles = 0;
        p.go(() => this.sit(p), 'mind');
      }
    }
    if (t < this.next || this.who || !this.ready('types')) return;
    /* whoever has room for it, where it stands or further along. Not the same one again, if it can be helped */
    const l = pets.filter(p => p.busy === 'mind' && p.has('types') && !this.far(p) && this.spot(p)),
      others = l.filter(p => p !== this.before);
    if (l.length) this.who = this.before = one(others.length ? others : l);
    this.next = t + between(TYPING.again) * 1000;
  }
  /* until you are done */
  async sit(p) {
    const id = p.pick('mind');
    this.face(p);
    /* a few steps aside when it would lie on somebody's tail */
    const at = this.spot(p, 'mind', ASIDE);
    if (at) await this.go(p, at.x);
    if (at) p.dir = at.d;
    p.tight = !at;
    p.loop(id);
    try {
      while (this.writing && !this.far(p)) {
        await p.wait(250);
        if (this.who === p) {
          await this.along(p);
          this.who = null;
          p.loop(id);
        } else if (this.face(p)) p.loop(id);
      }
    } finally {
      if (this.who === p) this.who = null;
    }
    await p.wait(Math.random() * 600);
    await this.nod(p);
    await p.back();
  }
  async nod(p) {
    if (!this.long(p)) return;
    p.nodded = this.last;
    await p.act('well');
  }
  /* takes its things out, types along for a while, and puts them away again: sooner when you stop */
  async along(p) {
    const id = p.pick('types'),
      { pack } = p,
      fps = pack.fps(id),
      round = (pack.total(id, 2) - pack.total(id, 1)) / fps,
      at = this.spot(p);
    if (!at) return;
    await this.go(p, at.x);
    const d = this.side(p);
    if (!d) return; // somebody else was quicker
    p.dir = d;
    p.seen(id);
    let over = false;
    const cycles = Math.max(1, Math.round(between(TYPING.along) / round)),
      done = p.player.play(id, { dir: d, cycles }).then(() => (over = true));
    while (!over) {
      await Promise.race([done, p.wait(200)]);
      if (!over && (!this.writing || this.far(p) || now() - this.last > TYPING.stops * 1000)) return p.away();
    }
  }
  /* past the others, and nobody there has it make way (`makeWay` in pet.js) */
  async go(p, x) {
    if (Math.abs(x - p.x) <= 3) return;
    p.passing = p.run; // broken off, a walk never comes back here: the next thing it does has another number
    await p.walk(x);
    p.passing = 0;
  }
  /* the nearest place on the same edge where its things fit: { x, d } */
  spot(p, state = 'types', most = STEPS) {
    const s = p.ground,
      [a, b] = p.range(s),
      here = this.side(p, state);
    if (here) return { x: p.x, d: here };
    if (this.world.settings.wander === 'none') return null;
    for (let n = 12; n <= most; n += 12)
      for (const x of [p.x - n, p.x + n]) {
        const d = x >= a && x <= b && !this.world.covers(p, x, s) && this.side(p, state, x);
        if (d) return { x, d };
      }
    return null;
  }
  /* The side its things fit on, so that nothing of them is in front of somebody else or past the edge. 0: neither */
  side(p, state = 'types', at = p.x) {
    const s = p.ground,
      { x0, x1 } = p.view,
      ends = (q, dir, state, x = q.x) => {
        const [a, b] = reach(q, state, LOOKS).map(n => (n + 2) * q.cell);
        return q.pack.turn === 'flip' && dir !== q.pack.faces ? [x - b, x + a] : [x - a, x + b];
      },
      by = this.world.pets
        .filter(q => q !== p && !q.gone && !q.air && q.key === p.key)
        .map(q => ends(q, q.dir, q.has('mind') ? 'mind' : 'quiet')),
      fits = d => {
        const [a, b] = ends(p, d, state, at);
        return a >= Math.max(s.x0, x0) && b <= Math.min(s.x1, x1) && by.every(([c, e]) => b < c || a > e);
      },
      turns = p.pack.turn === 'flip' ? [p.dir, -p.dir] : [p.dir];
    return turns.find(fits) || 0;
  }
  /* turns round to where you write. true: it did */
  face(p) {
    const at = this.at(p);
    if (!at || Math.abs(at.x) < 0.5 || p.pack.gaze?.turns === false || Math.sign(at.x) === p.dir) return false;
    const was = p.dir;
    p.dir = -was;
    if (this.side(p, 'mind') === -was) return true;
    p.dir = was; // no room for its nose over there, so it only turns its head
    return false;
  }
  /* Where it has to look, -1 to 1 to the right and down, in steps, so that it doesn't twitch. Nothing: right below it, which is
     how `mind` is drawn */
  at(p) {
    const b = this.place;
    /* with somebody right beside it, it keeps to itself: only its eyes go down */
    const below = p.tight ? { x: 0, y: 1 } : null;
    if (!b) return below;
    const over = b.y0 > p.y - 16;
    if (over && p.x > b.x0 - p.half && p.x < b.x1 + p.half) return below;
    const x = (b.x0 + b.x1) / 2 - p.x,
      y = (b.y0 + b.y1) / 2 - (p.y - p.pack.body.h * p.cell * 0.75);
    return { x: HALF(clamp(x / 280, -1, 1)), y: HALF(clamp(y / 180, -1, 1)) };
  }
  /* the same for its drawing, on every picture, and gliding there. `steady` once it has arrived: from then on every round is
     like the one before */
  look(p, dt) {
    const minds = p.busy === 'mind' && p.pack.states.mind?.includes(p.player.id),
      to = minds && this.at(p);
    if (!minds || (!to && !p.heed)) {
      p.heed = null;
      return undefined;
    }
    const h = (p.heed ||= { k: 0, x: to.x, y: to.y, steady: false }),
      a = 1 - Math.exp(-dt * (p.pack.gaze?.speed || 5)),
      aim = { k: to ? 1 : 0, x: to ? to.x : h.x, y: to ? to.y : h.y };
    h.steady = true;
    for (const i in aim)
      if (Math.abs(aim[i] - h[i]) < 0.02) h[i] = aim[i];
      else {
        h[i] += (aim[i] - h[i]) * a;
        h.steady = false;
      }
    if (!h.k) {
      p.heed = null;
      return undefined;
    }
    const x = h.x * (p.mirrored ? -1 : 1),
      { k, y, steady: settled } = h;
    return p.pack.gaze?.eyes
      ? { lx: x * k * 1.4, ly: lerp1(y, k), settled }
      : { gaze: { k, x, y, qk: k, qx: x, qy: y }, settled };
  }
}
/* eyes that only come along go from looking down to where it is */
const lerp1 = (y, k) => 1 + (y - 1) * k;

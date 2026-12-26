/* One mascot: where it is, what it is doing, and what it does when you touch it. */
import { NEVER, crisp, cutAt, ease, el, hill, lerp, now } from './util.js';
import { coinIcon } from './coin.js';
import { HUNGRY, allowed, called, MAX_SNACKS, clamp, coloured, has, hungry, isWinter, levelOf, one, wearing } from './rules.js';
import { Animator } from './animator.js';
import { Scene } from './scene.js';
import { Gaze } from './gaze.js';
import { HUNGER, ROAM, SMALL, pauseOf } from './odds.js';
import { Shake, hold } from './shake.js';
import { spotOf } from './hands.js';
import { hatch, pocket, unpack } from './unpack.js';
import { PAPER } from './post.js';

const PEEKS = 0.35; // how often it looks round the corner before it comes back in
/* how fast the take-off is played */
const RUNUP = 1.4;
const SOON = 1.7, // seconds: as long as the others wait for somebody without getting bored
  GRAVITY = 2600,
  THROW = 1500;

const BRIEF = ['done', 'tap', 'tickle', 'failed', 'thanks', 'thinking', 'full', 'meet'];
/* how far in front of it the coin comes to rest in its `coin` animation, in drawn pixels */
const COIN_AT = 34.5;
export class Pet {
  constructor(world, pack) {
    Object.assign(this, {
      world,
      pack,
      id: pack.id,
      x: 0,
      y: 0,
      dir: 1,
      sink: 0,
      side: 0,
      perch: 0, // px above the ground it sits, in a nest or on somebody
      size: 1,
      on: '',
      run: 0,
      busy: '',
      status: 'idle',
      asleep: false,
      air: false,
      gone: false,
      held: false,
      fresh: true,
      taps: 0,
      meals: 0,
      moves: [],
      bubble: null,
      scene: null,
      asking: null,
    });
    this.root = el('div', 'pxm-pet', world.layer);
    this.canvas = el('canvas', 'pxm-art', this.root);
    this.canvas.ariaHidden = 'true';
    this.hit = el('button', 'pxm-hit', this.root);
    this.more = el('button', 'pxm-more', this.root);
    this.more.tabIndex = -1; // the keyboard opens the panel from the mascot itself
    el('i', '', this.more);
    this.player = new Animator(pack, this.canvas, () => world.still);
    this.player.begun = () => {
      world.wake?.();
      world.sounds.prepare(this, this.player.id);
    };
    this.player.heard = (from, to) => {
      world.sounds.frames(this, from, to);
      this.strikes(from, to);
    };
    this.nextAt = now() + 4000;
    this.dressUp();
    this.pointer();
    this.arrive();
  }
  get own() {
    return this.world.save.pets[this.id];
  }
  get name() {
    return this.own.name || this.pack.name;
  }
  /* words of its pack that have its name in them, with the name you gave it */
  called(text) {
    return called(this.world.line(text), this.pack.name, this.name);
  }
  get peckish() {
    return hungry(this.own, this.world.settings);
  }
  get level() {
    return levelOf(this.own.xp);
  }
  get cell() {
    return this.world.unit * this.size;
  }
  /* from its feet to the top of what it wears today, not counting what it holds up for a moment */
  get high() {
    return (this.roof ? this.pack.body.h : this.tall) * this.cell;
  }
  /* from its feet to the highest thing on it while it flies, in what it wears: feathers, a hat, a parachute. Closer to the
     top of the window than that it doesn't fly, or it would be cut off there */
  get crest() {
    const dress = this.player.dress,
      p = this.pack;
    if (this.crested?.dress !== dress) {
      let top = p.feet.y;
      for (let f = 0; f < p.total(p.moves.fly.id); f += 3) {
        const px = p.draw(p.moves.fly.id, f, dress);
        for (let y = 0; y < top; y++) {
          let n = 0; // a stray spark doesn't count
          for (let x = 0; x < p.W; x++) if (px[y * p.W + x]) n++;
          if (n > 2) top = y;
        }
      }
      this.crested = { dress, rows: p.feet.y - top + 1 };
    }
    return this.crested.rows * this.cell;
  }
  /* how far the middle of it, its head and its hat, is over its usual height at this moment: in a hop, or in a tall costume */
  get peak() {
    const { W, feet, body } = this.pack,
      px = this.player.pic,
      [a, z] = [Math.max(0, Math.round(feet.x - body.w / 4)), Math.min(W - 1, Math.round(feet.x + body.w / 4))],
      usual = Math.round(feet.y - this.high / this.cell);
    if (!px) return 0;
    for (let y = Math.max(0, usual - 12); y < usual; y++) {
      let n = 0; // a spark or a drop doesn't count
      for (let x = a; x <= z; x++) if (px[y * W + x]) n++;
      if (n > 5) return (usual - y) * this.cell;
    }
    return 0;
  }
  /* from its feet to the foremost pixel of a drawing */
  front(id, f) {
    const p = this.pack,
      px = p.draw(id, f, this.player.dress);
    let x = 0;
    while (x < p.feet.x && !px.some((c, i) => c && i % p.W === x)) x++;
    return (p.feet.x - x) * this.cell;
  }
  /* how far in front of it things lie when it puts them down or picks them up; body.reach in the pack */
  get reach() {
    return (this.pack.body.reach ?? this.pack.body.w * 0.625) * this.cell;
  }
  /* where it puts something down, when that is not where it stands to pick it up; body.lays in the pack */
  get lays() {
    return this.pack.body.lays ? this.pack.body.lays * this.cell : this.reach;
  }
  get half() {
    return (this.pack.body.w / 2) * this.cell;
  }
  /* ---- where it stands ---- */
  get ground() {
    return this.world.surface(this.on) || this.fallback();
  }
  get key() {
    return this.ground.key;
  }
  get roof() {
    return !this.air && !!this.ground.hang;
  }
  fallback() {
    const l = this.world.reach(this).filter(s => !s.hang),
      free = l.filter(s => this.world.roomy(this, s));
    for (const q of [free, l]) {
      const s = q.find(x => x.place === this.own.place) || q.find(x => !x.high);
      if (s) return s;
    }
    return this.world.surface('floor');
  }
  /* a place everybody gets to, for what it leaves behind */
  shelf() {
    const s = this.ground;
    return s.hang || s.high ? this.world.reach(this).find(q => !q.hang && !q.high) || this.world.surface('floor') : s;
  }
  range(s = this.ground) {
    /* pad: how far they keep away from its ends, [left, right], where a tail would be cut off */
    const [l, r] = s.pad || [0, 0],
      a = s.x0 + this.half + l,
      b = s.x1 - this.half - r;
    return a < b ? [a, b] : [(s.x0 + s.x1) / 2, (s.x0 + s.x1) / 2];
  }
  homeX(s = this.ground) {
    const [a, b] = this.range(s),
      mine = this.world.pets.indexOf(this),
      /* side by side, each with the room it needs */
      along = this.world.pets.slice(0, Math.max(0, mine)).reduce((sum, p) => sum + p.half + this.half + 14 * this.world.unit, 0),
      side = this.world.settings.side,
      at = this.own.at;
    if (at !== null && s.place === this.own.place) return a + (b - a) * at;
    if (side === 'middle') return clamp((a + b) / 2 + along, a, b);
    return (side === 'auto' ? this.world.homeSide(s.place) : side) === 'left'
      ? Math.min(b, a + 18 + along)
      : Math.max(a, b - 18 - along);
  }
  /* x, or the nearest spot where it stands in front of nothing and nobody */
  free(x, s = this.ground) {
    const w = this.world;
    return w.covers(this, x, s) || w.crowded(this, x, s) ? (w.clear(this, s, x) ?? (s.key === this.key ? this.room(x) : x)) : x;
  }
  /* where it is on its way to, or where it is */
  get bound() {
    return this.way?.key === (this.heading || this.on) ? this.way.x : this.x;
  }
  /* the spot nearest to x where it stands beside the others and not in them. On a crowded edge: where there is most room */
  room(x = this.x) {
    const [a, b] = this.range(),
      l = this.world.pets.filter(q => q !== this && !q.gone && (q.heading || q.on) === this.key),
      gap = at => l.reduce((n, q) => Math.min(n, Math.abs(q.bound - at) / (q.half + this.half)), 0.95);
    let best = clamp(x, a, b),
      most = gap(best);
    for (let d = 8; most < 0.95 && d < b - a; d += 8)
      for (const at of [x - d, x + d])
        if (at >= a && at <= b && gap(at) > most + 0.02) {
          best = at;
          most = gap(at);
        }
    return best;
  }
  /* after something with the others: it stays around, or goes home when it isn't one to wander */
  async settle() {
    if (this.status !== 'idle' || this.roof || this.air || this.world.nest.sitter === this) return;
    const x = this.room(ROAM[this.world.settings.wander] > 0.2 ? this.x : this.homeX());
    if (Math.abs(x - this.x) > 8) await this.walk(x);
  }
  arrive() {
    const s = this.fallback();
    this.on = s.key;
    this.heading = '';
    this.x = this.free(this.homeX(s), s);
    this.y = s.y;
    const w = this.world,
      sly =
        this.aside && !this.ledge(this.nearer) && (w.settings.pets.length === 1 || w.last - w.born > 5000) && Math.random() < 0.5;
    this.go(async () => {
      if (sly) {
        const { x } = this,
          side = this.nearer;
        this.x = this.past(side);
        await this.peep(side);
        await this.stride(x, (Math.abs(x - this.x) > 260 && this.pack.moves.run) || this.pack.moves.walk);
        this.side = 0;
      } else if (!this.world.still) {
        this.y = s.y - 120;
        this.air = true;
        await this.fall(0, 0, s.key);
      }
      await this.act('hello');
    }, 'hello');
  }
  stay() {
    const s = this.ground,
      [a, b] = this.range(s);
    this.stray = 0;
    this.own.place = s.place;
    this.perched = now() + (s.high || s.hang ? 600000 : 0); // you put it there, so it stays a while
    this.own.at = b > a ? clamp((this.x - a) / (b - a), 0, 1) : 0;
    this.world.store();
  }
  /* did you ask for what it is doing, or for the scene it is in? */
  get invited() {
    return this.asked || !!this.cast?.asked;
  }
  /* is this because of something you did just now? */
  get answers() {
    return (
      this.invited || !!this.held || ['tap', 'drop'].includes(this.busy) || this.pack.foods.some(f => f.eat === this.player.id)
    );
  }
  /* ---- one thing at a time: a new wish ends the old one ----
     An interrupted story is never resumed; what it waits for simply never happens. */
  async go(fn, busy = 'act') {
    if (this.parting && busy !== 'leave') return this.remove(); // it was about to go anyway
    this.heading = ''; // the place it is jumping to
    const r = ++this.run,
      dozing = this.asleep;
    this.moves = [];
    this.way = null;
    this.letGo();
    this.world.nest.dropped(this, busy === 'held' || busy === 'thrown');
    this.scene?.close(true);
    this.scene = null;
    this.busy = busy;
    this.asked = this.world.sounds.clicked; // whether you pressed something for this
    this.clumsy = undefined; // sure to slip, or sure not to
    this.cast = null; // whose scene for several it takes part in
    this.part = null; // and that scene, when somebody else has started it
    this.item = null;
    if (this.played) this.costume();
    this.asleep = false;
    this.leaving = false;
    this.root.classList.remove('pxm-asleep');
    if (busy !== 'held') {
      await this.recover();
      if (r !== this.run) return;
      if (dozing && !['tap', 'sleep', 'thrown', 'over'].includes(busy)) await this.act('waking', { rate: 1.5 });
      if (this.world.nest.parts(this, busy)) await this.world.nest.out(this);
      if (r !== this.run) return;
    }
    try {
      await fn();
    } catch (e) {
      console.error('pixel mascots:', e);
    }
    if (r !== this.run || this.world.gone) return;
    this.scene?.close();
    this.scene = null;
    await this.recover();
    this.busy = '';
    this.cast = this.part = null;
    this.asked = false;
    this.nextAt = now() + pauseOf(this.world.settings.wander, this.world.pets.length) * 1000;
    if (this.status !== 'idle' && busy !== 'work') this.go(() => this.work(), 'work');
    else this.rest();
  }
  /* the ground shook a little, somewhere else: it is felt, and nothing stops for it */
  wobble(k) {
    const up = 2 + 22 * k;
    this.root.animate?.(
      [0, -up, 0, -up * 0.4, 0].map((y, i) => ({ translate: `0 ${y}px`, rotate: `${[0, 1.6, -1.6, 0.8, 0][i]}deg` })),
      { duration: 420, easing: 'ease-out' },
    );
  }
  /* Interrupted with something in hand: that falls to the ground, and lies there for the next time. Not when it was
     used up already, or far enough along to be put away. */
  letGo() {
    const h = this.holding,
      w = this.world;
    this.holding = null;
    for (const f of this.served || []) this.giveBack(f);
    this.served = null;
    if (!h || w.gone || this.dead) return;
    if (h.meal) {
      if (!h.eats || this.player.f < this.player.length / 4) this.giveBack(h.meal);
      return;
    }
    if (h.carried ? this.side || this.sink : h.using && this.player.f > this.player.length * 0.7) return;
    const s = w.surface(h.on || this.key);
    if (!s) return;
    this.player.on = true; // nothing left to put away
    const t = w.things.drop(this, h.thing, {
      on: s.key,
      x: h.x ?? this.x + this.dir * this.lays,
      alt: h.x === undefined && !w.still ? this.pack.body.h * this.cell * 0.38 : 0,
    });
    t.known = h.known;
  }
  /* back to normal after whatever was interrupted */
  async recover() {
    this.size = this.flat = 1;
    this.lane = this.row = 0;
    if (this.air && !this.world.water?.holds(this)) await this.fall();
    if (this.gone) {
      this.gone = false;
      this.sink = 1;
    }
    if (this.side) await this.enter(this.side);
    else if (this.sink) {
      this.loop(this.idle());
      await this.rise();
    }
  }
  _(p) {
    const r = this.run;
    return Promise.resolve(p).then(v => (r === this.run && !this.world.gone ? v : NEVER));
  }
  wait(ms) {
    return this._(new Promise(ok => setTimeout(ok, ms)));
  }
  over(ms, fn) {
    return this._(
      new Promise(ok => {
        this.moves.push({ t0: now(), ms: this.world.still ? 1 : ms, fn, ok });
        this.world.wake?.();
      }),
    );
  }
  /* tick(dt) runs on every screen frame, until it says true */
  every(tick) {
    return this._(
      new Promise(ok => {
        this.moves.push({ tick, ok });
        this.world.wake?.();
      }),
    );
  }
  /* frames(n) runs whenever the drawing moves on, so the feet never slide. True ends it. */
  each(frames) {
    return this._(
      new Promise(ok => {
        this.moves.push({ frames, ok });
        this.world.wake?.();
      }),
    );
  }
  /* ---- playing ---- */
  has(state) {
    return !!(this.roof ? this.pack.hang?.states[state] : this.pack.states[state]);
  }
  pick(state) {
    return one((this.roof && this.pack.hang?.states[state]) || this.pack.states[state] || this.pack.states.idle);
  }
  idle() {
    return this.pick(this.world.calm() || this.world.together?.hush?.open ? 'quiet' : 'idle');
  }
  rest() {
    if (this.world.gone) return;
    if (this.world.nest.sitter === this) this.world.nest.rest(this);
    else this.loop(this.idle());
  }
  loop(id, o = {}) {
    const had = o.item && o.item === this.item; // it has it already, so it doesn't grow in its hand once more
    this.player.play(id, { dir: this.dir, ...(had && { had, steady: true }), ...o, cycles: 0 });
  }
  async play(id, o = {}) {
    if (id === this.pack.nest?.build && (await this.nests(o))) return;
    if (!this.pack.chains?.[this.player.id]?.includes(id)) await this.away(); // it needs the same thing in its hand
    this.seen(id);
    await this._(this.player.play(id, { dir: this.dir, ...o }));
  }
  /* It builds itself a nest: that stays, so there is nothing to wait for once it sits in it. One that is there already it goes
     back to. Where there is no room for one it has it for itself, and longer than one round */
  async nests(o) {
    const n = this.world.nest;
    if (n.on && n.owner === this && (n.sitter ? n.sitter === this : n.reached(this))) await n.enter(this);
    else if (!(await n.build(this))) {
      o.cycles ??= 4;
      return false;
    }
    if (o.cycles) await this.wait(4000);
    return true;
  }
  /* what it holds goes back where it came from, before anything else */
  away() {
    if (!this.player.finish()) return this._();
    return this._(
      new Promise(ok => {
        this.player.done = ok;
      }),
    );
  }
  /* a custom mascot can say in its file what it does about something: one of its `reacts` that fits now */
  reaction(on, q, what) {
    const l = this.pack.reacts?.filter(
      x =>
        x.on === on &&
        (!x.of || x.of === q?.id || x.of === `${q?.id}:${what}`) &&
        Math.random() < x.often &&
        (!x.if || this.pack.ok(x.if, this, q)),
    );
    return l?.length ? one(l) : null;
  }
  async respond(x, q) {
    const stage = (this.scene = new Scene(this));
    await stage._(x.play(stage, q));
    stage.close();
    if (this.scene === stage) this.scene = null;
    await this.recover();
  }
  act(state, o) {
    const mine = this.pack.reacts && !this.scene && !this.cast && !this.roof && this.reaction(state);
    if (mine) return this._(this.respond(mine));
    /* the nightcap it sleeps in is still on its head */
    const next = state === 'waking' && this.pack.wakes?.[this.player.id];
    if (next) return this.play(next, { skip: true, ...o });
    const id = this.pick(state);
    /* with others waiting for it nobody takes a bow for seven seconds */
    if (this.cast && BRIEF.includes(state)) o = { rate: clamp(this.pack.total(id) / this.pack.fps(id) / 3.2, 1, 1.8), ...o };
    if (!this.scene && !this.cast) this.inwards(id);
    return this.play(id, o);
  }
  /* how far its drawings go in front of it and behind it, in px */
  get spread() {
    const p = this.pack,
      l = p.feet.x * this.cell,
      r = (p.W - p.feet.x) * this.cell;
    return p.faces < 0 ? [l, r] : [r, l];
  }
  /* close to the edge of the page it faces the other way, or half of what it does would be cut off */
  inwards(id) {
    const p = this.pack,
      { x0, x1 } = this.view,
      room = d => (d > 0 ? x1 - this.x : this.x - x0);
    if (p.turn !== 'flip' || this.air || this.side || this.leaving || this.gone || this.item || id === p.states.takeoff?.[0])
      return;
    if (room(this.dir) < this.spread[0] && room(-this.dir) > room(this.dir)) this.dir = -this.dir;
  }
  /* before something big it takes a few steps away from the edge of the page */
  async stage(x = this.x) {
    if (this.roof || this.air) return;
    const [front, back] = this.spread,
      [l, r] = this.pack.turn === 'flip' ? [front, front] : this.pack.faces < 0 ? [front, back] : [back, front],
      { x0, x1 } = this.view,
      at = x0 + l < x1 - r ? clamp(x, x0 + l, x1 - r) : (x0 + x1) / 2;
    if (Math.abs(at - this.x) > 5) await this.walk(at === x ? at : this.free(at));
    this.inwards();
  }
  /* a mascot of your own can be gone from the list while the last of it is still falling */
  seen(id) {
    if (this.world.watched[this.id]?.has(id)) this.world.count(this, 'anim:' + id);
  }
  /* ---- getting about ---- */
  async walk(x, kind) {
    const s = this.ground,
      [a, b] = this.range(s);
    x = clamp(x, a, b);
    const far = Math.abs(x - this.x);
    if (far < 5) return;
    if (this.world.nest.sitter === this) await this.world.nest.out(this, Math.sign(x - this.x));
    if (this.world.still) {
      this.x = x;
      return;
    }
    this.way = { key: s.key, x };
    const P = this.pack,
      m = this.roof ? P.hang.walk : P.moves[kind] || (far > 260 && !kind && P.moves.run) || P.moves.walk;
    await this.away();
    await this.stride(x, this.cast && !this.roof ? this.hurry(far, m) : m);
  }
  /* With others waiting for it nobody strolls: it runs, and moves its legs as much faster as it takes to be there in good
     time. So those with a long way arrive about when the others do */
  hurry(far, m) {
    const { walk, run, carry } = this.pack.moves,
      time = m => far / (m.speed * this.cell * this.pack.fps(m.id) * (m.rate || 1));
    if (![walk, run, carry].includes(m)) return m; // on tiptoe, on a sled: that is part of the story
    if (m === walk && run && time(m) > SOON) m = run;
    const k = clamp(time(m) / SOON, 1, 7),
      legs = Math.min(k, 3); // faster than that they are only a blur, so the steps get longer
    return k > 1 ? { ...m, rate: (m.rate || 1) * legs, speed: (m.speed * k) / legs } : m;
  }
  /* the page moved what it stands on, or where it is going. A scene is built around one spot, so it ends when that moves */
  slide(key, to) {
    if (this.way?.key === key) this.way.x = to(this.way.x, this.half);
    if (this.held || this.air || this.on !== key) return;
    const x = this.x;
    this.x = to(x, this.half);
    if (this.scene?.busy) {
      this.moved = (this.moved || 0) + Math.abs(this.x - x);
      if (this.moved > 24) this.go(() => this.back());
    } else this.moved = 0;
  }
  /* the walking itself, also past the end of the ground */
  async stride(x, m) {
    if (Math.abs(x - this.x) < 1) return;
    this.dir = x > this.x ? 1 : -1;
    const way = (this.way = { key: this.on, x }),
      /* past the end only on the way out: anywhere else the end is as far as it gets, and it stops there */
      goal = () => (this.side || this.leaving || this.air ? way.x : clamp(way.x, ...this.range()));
    const ice = this.world.together.ice;
    for (let slips = true; slips;) {
      this.loop(m.id, { rate: m.rate, item: this.item });
      slips = false;
      await this.each(n => {
        const left = goal() - this.x,
          d = Math.min(Math.abs(left), m.speed * this.cell * Math.min(n, 4));
        this.x += Math.sign(left) * d;
        if (m.ice) ice.lay(this);
        else slips = ice.under(this);
        return slips || Math.abs(goal() - this.x) < 1;
      });
      if (slips) await ice.slip(this);
    }
    if (this.way === way) this.way = null;
    /* there, and nothing else comes right after it: nobody goes on walking on the spot */
    const r = this.run,
      at = this.x;
    setTimeout(() => {
      if (r === this.run && this.player.id === m.id && !this.item && !this.air && !this.side && !this.gone && !this.leaving)
        if (Math.abs(this.x - at) < 1) this.rest();
    }, 150);
  }
  /* ---- out of sight and back: by the nearer end of what it stands on, and only straight down (or up, on the roof) when that
     doesn't work. sink 1 is out of sight either way; side says at which end it is half gone, 0 when it isn't ---- */
  get aside() {
    return !this.world.still && !this.roof && !this.air && !!this.world.surface(this.on) && this.world.mode() === 'off';
  }
  get nearer() {
    return this.world.nearer(this.ground, this.x);
  }
  /* where it stands when the last of it is past the end */
  past(side) {
    const s = this.ground;
    return side > 0 ? s.x1 + this.half + 10 * this.cell : s.x0 - this.half - 10 * this.cell;
  }
  /* an end in the middle of the page is an edge to jump off, not a way out */
  ledge(side) {
    return this.world.ledge(this.ground, side);
  }
  /* what it looks like while it jumps off or up */
  loopLeap() {
    this.loop(this.item ? this.pack.moves.carry.id : this.pack.states.leap ? this.pick('leap') : this.pick('air'), {
      item: this.item,
    });
  }
  async exit() {
    const side = this.nearer,
      m = this.pack.moves;
    await this.away();
    if (this.ledge(side)) {
      await this.leapOut(side);
      return;
    }
    this.side = side;
    await this.stride(
      this.past(side),
      (this.item && m.carry) || (this.parting && m.leave) || (Math.abs(this.past(side) - this.x) > 260 && m.run) || m.walk,
    );
    this.gone = true;
    this.sink = 1;
    this.side = 0;
    this.x = clamp(this.x, ...this.range());
  }
  /* off the edge: whoever can fly flies out of the window, everybody else jumps down out of it */
  async leapOut(side) {
    const s = this.ground,
      w = this.world.layer,
      P = this.pack,
      edge = side > 0 ? s.x1 : s.x0;
    this.leaving = true;
    const wings = this.flies && !this.item,
      to = edge - side * (this.half * 0.5 + (wings ? this.runup : 0));
    if ((to - this.x) * side > 0)
      await this.stride(to, P.moves.run && Math.abs(edge - this.x) > 200 ? P.moves.run : P.moves.walk);
    this.dir = side;
    if (wings) {
      await this.flap(this.outside(side), Math.max(Math.min(this.sky, s.y), s.y - 180));
    } else {
      let vy = -560;
      this.loopLeap();
      if (!this.item && this.pack.states.leap) await this.wait(420); // it crouches first
      this.leaving = false;
      this.air = true;
      this.on = '';
      const end = w.clientHeight + this.high * 1.3;
      await this.every(dt => {
        vy += GRAVITY * dt;
        this.y += vy * dt;
        this.x += side * 210 * dt;
        return this.y > end;
      });
    }
    this.gone = true;
    this.sink = 1;
    this.land(s, this.x);
  }
  /* and back up onto it, or in through the air */
  async leapIn(side) {
    const s = this.ground,
      w = this.world.layer,
      [a, b] = this.range(s),
      x1 = side > 0 ? b - 6 : a + 6,
      v = this.world.view(x1, s.y),
      x0 = clamp(x1 + side * (this.half + 70), v.x0 + this.half, Math.max(v.x0, v.x1 - this.half * 2) + this.half),
      y0 = w.clientHeight + this.high * 1.2,
      item = this.item;
    this.sink = 0;
    this.gone = false;
    this.player.forget();
    this.air = true;
    this.on = '';
    this.dir = -side;
    if (this.flies && !item) {
      this.y = Math.max(Math.min(v.y0 + this.crest, s.y), s.y - 180);
      this.x = this.outside(side, v);
      await this.flap(x1, s.y);
    } else {
      this.x = x0;
      this.y = y0;
      this.loop(item ? this.pack.moves.carry.id : this.pick('air'), { item });
      const up = 34 * this.world.unit;
      await this.over(clamp(300 + Math.sqrt(y0 - s.y) * 24, 460, 1000), t => {
        const k = 1 - t;
        this.x = lerp(x0, x1, t);
        this.y = s.y - up * hill(Math.min(1, k * 1.6)) + (y0 - s.y) * Math.max(0, k * 1.25 - 0.25) ** 2;
      });
    }
    this.land(s, x1);
    if (!item) await this.touch();
  }
  /* what can be seen around it */
  get view() {
    return this.world.view(this.x, this.y);
  }
  /* as high as it can fly there without being cut off */
  get sky() {
    return this.view.y0 + this.crest;
  }
  /* past that side of what can be seen */
  outside(side, { x0, x1 } = this.view) {
    return side > 0 ? x1 + this.half * 2 : x0 - this.half * 2;
  }
  /* wings: only what the pack can really do */
  get flies() {
    return !!this.pack.moves.fly && !this.world.still && this.world.layer.clientHeight > this.crest * 1.15;
  }
  /* how far it runs before its feet leave the ground; `lifts` in the pack: the drawing of its take-off runs on the spot from
     frame `run` on (none: it goes straight up) and is off the ground at frame `at` */
  get runup() {
    const l = this.pack.lifts;
    return l?.run === undefined ? 0 : (l.at - l.run) * this.pack.moves.run.speed * this.cell;
  }
  /* through: it doesn't slow down at the end, something else will stop it */
  async flap(to, y, through = false) {
    const way = typeof to === 'object' ? to : { x: to },
      m = this.pack.moves.fly,
      l = this.pack.lifts,
      s = this.air ? null : this.ground;
    if (Math.abs(way.x - this.x) > 4) this.dir = way.x > this.x ? 1 : -1;
    const ahead = s && (this.dir > 0 ? s.x1 - this.x : this.x - s.x0);
    await this.away();
    this.leaving = false;
    this.air = true;
    this.on = '';
    /* with others waiting for it the wings beat faster, and it is there sooner */
    const fast = this.cast
      ? clamp(
          Math.hypot(way.x - this.x, y - this.y) / (m.speed * this.cell * this.pack.fps(m.id) * (m.rate || 1) * 1.6) / SOON,
          1,
          2.6,
        )
      : 1;
    let up = false,
      pace = 0;
    /* no room for the run-up: it just flies off */
    if (l && s && this.has('takeoff') && ahead >= this.runup) {
      this.act('takeoff', { rate: RUNUP }).then(() => up && this.loop(m.id, { rate: fast * (m.rate || 1) }));
      await this.each(n => {
        const f = this.player.f;
        if (l.run !== undefined && f > l.run) this.x += this.dir * this.pack.moves.run.speed * this.cell * Math.min(n, 4);
        return f >= l.at;
      });
      up = true;
      pace = this.runup ? this.pack.moves.run.speed * this.cell * this.pack.fps('takeoff') * RUNUP : 0;
    } else this.loop(m.id, { rate: fast * (m.rate || 1) });
    const x0 = this.x,
      y0 = this.y,
      far = Math.hypot(way.x - x0, y - y0),
      high = Math.min(60 * this.world.unit, far * 0.25),
      time = clamp(far / (m.speed * this.cell * this.pack.fps(m.id) * (m.rate || 1) * 1.6 * fast), up ? 1.3 / fast : 0.5, 5),
      push = Math.min(2.5, (pace * time) / Math.max(1, Math.abs(way.x - x0))); // as fast as it was running
    await this.over(1000 * time, t => {
      const k = ease(t);
      this.x = lerp(x0, way.x, t * t * (through ? 2 - t : 3 - 2 * t) + push * t * (1 - t) ** 2);
      const line = lerp(y0, y, k); // to a place right under the top it goes straight, without the curve
      this.y = Math.max(Math.min(this.sky, line), line - high * hill(k) + 3 * this.cell * Math.sin(t * far * 0.03) * hill(t));
    });
    up = false;
  }
  /* comes in as far as it was going to, but never makes you wait for a long walk */
  async enter(side = 0) {
    const [a, b] = this.range(),
      to = clamp(this.x, a, b),
      m = this.pack.moves;
    if (!side && this.ledge(this.nearer)) {
      side = this.nearer;
      await this.leapIn(side);
      const near = 110 + this.half;
      await this.stride(side > 0 ? Math.max(to, b - near) : Math.min(to, a + near), this.item ? m.carry : m.walk);
      if (!this.item) this.loop(this.idle());
      return;
    }
    if (!side) {
      side = this.nearer;
      this.x = this.past(side);
      if (!this.item && !this.scene && !this.asked && this.status === 'idle' && Math.random() < PEEKS) await this.peep(side);
    }
    this.side = side;
    this.sink = 0;
    this.gone = false;
    const far = 150;
    await this.stride(side > 0 ? Math.max(to, b - far) : Math.min(to, a + far), this.item ? m.carry : m.walk);
    this.side = 0;
    if (!this.item) this.loop(this.idle());
  }
  /* Out of sight behind that end: it comes just far enough to look round the corner, with the rest of it still hidden */
  async peep(side) {
    const s = this.ground,
      m = this.pack.moves;
    this.side = side;
    this.sink = 0;
    this.gone = false;
    await this.stride(
      (side > 0 ? s.x1 : s.x0) + side * (this.pack.peeks ?? 0.1) * this.pack.body.w * this.cell,
      m.sneak && !m.sneak.holds ? m.sneak : m.walk,
    );
    this.dir = -side;
    await this.play(this.pick('peek'));
  }
  /* where it can look round the corner: here, or on something else it gets to that ends at the edge of the page */
  corner() {
    const open = s => this.world.exits(s, -1) || this.world.exits(s, 1);
    return this.aside ? [this.ground, ...this.world.reach(this).filter(s => !s.hang && !s.high)].find(open) : null;
  }
  /* it walks out of the page, waits a moment, looks round the corner, and comes back in */
  lurk(s) {
    this.go(async () => {
      if (s.key !== this.on) await this.jump(s, clamp(this.x, s.x0, s.x1));
      const out = d => this.world.exits(this.ground, d),
        side = out(this.nearer) ? this.nearer : -this.nearer,
        back = this.x;
      if (!out(side)) return;
      const m = this.pack.moves;
      this.side = side;
      await this.stride(this.past(side), (Math.abs(this.past(side) - this.x) > 260 && m.run) || m.walk);
      await this.wait(500 + Math.random() * 900);
      await this.peep(side);
      if (Math.random() < 0.35) {
        /* not yet: away again, and one more look */
        await this.stride(this.past(side), m.walk);
        await this.wait(400 + Math.random() * 600);
        await this.peep(side);
      }
      const far = this.half + 60 + Math.random() * 160,
        [a, b] = this.range(s);
      await this.stride(side > 0 ? Math.max(a, Math.min(back, b - far)) : Math.min(b, Math.max(back, a + far)), m.walk);
      this.side = 0;
    });
  }
  /* behind: down behind the edge it stands on all the same, and up again from behind it */
  duck(behind) {
    if (!behind && this.aside && !this.sink) return this.exit();
    const a = this.sink;
    this.air = false;
    return this.over(340 * (1 - a), t => {
      this.sink = lerp(a, 1, t);
    }).then(v => {
      this.gone = true;
      return v;
    });
  }
  rise(behind) {
    if (!behind && this.aside && this.sink === 1) return this.enter();
    const a = this.sink;
    this.gone = false;
    return this.over(340 * a, t => {
      this.sink = lerp(a, 0, t);
    });
  }
  /* It hits the ground in one of its drawings: the others feel that like a landing. The drawing has a sound of its own */
  strikes(from, to) {
    const f = this.pack.quakes?.[this.player.id];
    if (f === undefined || f < from || f > to || this.roof || this.air || this.sink || this.side || this.held) return;
    this.world.quake(this, this.pack.heavy || 0.5, true);
  }
  /* falls like what it is, and lands on the first place below that it may stand on */
  /* onto: the only thing it may land on. By itself that is what it hopped up from, with false whatever comes first.
     wings: this fast it remembers that it has some */
  async fall(vx = 0, vy = 0, onto = null, wings = Infinity) {
    const w = this.world,
      was = this.on;
    if (onto === false) onto = '';
    else onto ||= this.air ? this.hopped : this.on && !this.ground.hang ? this.on : '';
    this.hopped = onto;
    this.jumps = ''; // what it says in the air it only says when it falls, not when it jumps
    this.air = true;
    this.side = 0;
    this.on = '';
    if (w.still) {
      this.land(this.fallback(), this.x);
      return;
    }
    this.loop(this.pick('air'));
    let bounced = false,
      flies = false,
      slides = 0,
      under = null, // whom it fell on
      hurt = false,
      s = null;
    /* a fall from one and a half times its own height is a hard one, whatever size it is */
    const hard = Math.sqrt(3 * GRAVITY * this.high),
      weight = p => p.pack.heavy || 0,
      bulk = p => p.pack.body.w * p.pack.body.h,
      solid = q => weight(q) > weight(this) || (weight(q) === weight(this) && bulk(q) > bulk(this) * 1.4),
      crash = this.busy !== 'thrown' && !this.scene && !this.cast;
    await this.every(dt => {
      const before = this.y,
        low = w.bottom(this.x),
        { x0, x1 } = this.view;
      vy += GRAVITY * dt;
      this.y += vy * dt;
      this.x += vx * dt;
      const q = crash && !under && !hurt && vy > hard * 0.45 && this.below(before);
      if (q) {
        const d = this.x < q.x ? -1 : 1;
        if (solid(q)) {
          /* that one doesn't even notice */
          hurt = true;
          this.y = q.y - q.high;
          vy = -Math.max(hard * 0.35, vy * 0.45);
          vx = d * (q.half + this.half) * 1.6;
          w.sounds.effect('boing', { x: this.x, loud: 0.7 });
          if (!q.busy) q.go(() => q.act(q.has('unmoved') ? 'unmoved' : 'land'));
          return false;
        }
        under = { pet: q, off: false };
        q.flat = 0.99;
        q.go(() => q.flatten(under), 'thrown');
      }
      if (this.x < x0 + this.half || this.x > x1 - this.half) {
        if (Math.abs(vx) > 900) this.meet('wall');
        this.x = clamp(this.x, x0 + this.half, Math.max(x0 + this.half, x1 - this.half));
        vx *= -0.45;
      }
      const home = onto && w.surface(onto);
      if (home) {
        const [a, b] = this.range(home);
        if (this.x < a || this.x > b) {
          this.x = clamp(this.x, a, b);
          vx *= -0.45;
        }
      }
      if (this.y < -this.pack.body.h * this.cell * 1.5 && vy < -200) this.meet('space');
      s =
        w
          .standing(this)
          .filter(
            q =>
              !q.hang &&
              (!home || q.key === onto) &&
              this.x >= q.x0 - 4 &&
              this.x <= q.x1 + 4 &&
              before <= q.y + 3 &&
              this.y >= q.y,
          )
          .sort((a, b) => a.y - b.y)[0] || null;
      if (!s && this.y < low)
        return (flies = vy > wings && !this.met && this.y > this.high * 1.3 && this.above() > this.high * 0.8);
      this.y = s ? s.y : low;
      if (under && !under.off) {
        /* and off the one it fell on, to the side with room for it */
        const far = (under.pet.half + this.half) * 1.15,
          [a, b] = this.range(s || w.surface('floor', this.x)),
          d = this.x < under.pet.x ? -1 : 1,
          to = this.x + d * far < a || this.x + d * far > b ? -d : d;
        under.off = true;
        bounced = true;
        w.sounds.effect('thump', { x: this.x, loud: 0.9 });
        if (weight(this)) w.quake(this, weight(this) * Math.min(1, (vy / hard) ** 2), false, s?.key || 'floor');
        vy = -hard * 0.6;
        vx = (to * far * GRAVITY) / (-2 * vy);
        return false;
      }
      /* onto ice at an angle: the flatter and the faster it comes in, the more of that is left for sliding */
      if (s && Math.abs(vx) > Math.max(90, vy * 0.2) && w.together.ice.at(s, this.x)) {
        slides = vx * (0.45 + (0.55 * Math.abs(vx)) / Math.hypot(vx, vy));
        return true;
      }
      /* somebody heavy is felt at every landing, the more the higher it came from */
      const force = weight(this) * Math.min(1, (vy / hard) ** 2);
      if (force > 0.04 && !bounced) w.quake(this, force, false, s?.key || 'floor');
      if (vy < hard || bounced) return true;
      bounced = true;
      w.sounds.effect('thump', { x: this.x, loud: 0.6 });
      vy *= -0.22;
      vx *= 0.4;
      return false;
    });
    if (flies) {
      await this.remember(vx, vy);
      return;
    }
    if (s) this.land(s, this.x);
    else {
      const f = w.surface('floor', this.x);
      if (this.x < f.x0 - this.half || this.x > f.x1 + this.half) return this.climb(f);
      this.land(f, this.x);
    }
    if (was && was !== this.on) this.stray = now() + 5000 + Math.random() * 9000;
    if (slides) await this.glide(slides);
    else await this.touch();
    if (hurt) await this.act(this.has('woozy') ? 'woozy' : 'failed');
    if (!s && !w.standing(this).includes(this.ground)) await this.jump(this.fallback());
  }
  /* there is no ground under it: it falls out of the window, and comes back up onto the nearest */
  async climb(s) {
    const { layer } = this.world,
      side = this.x > s.x1 ? 1 : -1;
    let vy = 700;
    await this.every(dt => {
      vy += GRAVITY * dt;
      this.y += vy * dt;
      return this.y > layer.clientHeight + this.high * 1.3;
    });
    this.gone = true;
    this.sink = 1;
    this.land(s, clamp(side > 0 ? s.x1 : s.x0, ...this.range(s)));
    await this.wait(400);
    await this.enter();
  }
  /* whose head it just came down on */
  below(before) {
    return this.world.pets.find(
      q =>
        q !== this &&
        !(q.held || q.air || q.silent || q.roof || q.gone || q.sink || q.side || q.dead) &&
        before <= q.y - q.high * 0.75 &&
        this.y >= q.y - q.high * 0.85 &&
        Math.abs(q.x - this.x) < (q.half + this.half) * 0.55,
    );
  }
  /* Somebody fell on it: flat as a pancake until that one is off, then it pops up again and sees stars */
  async flatten(by) {
    this.loop(this.pick('scared'));
    await this.over(80, t => (this.flat = 1 - 0.68 * t));
    const t0 = now();
    await this.every(() => by.off || now() - t0 > 1500);
    await this.wait(450);
    this.world.sounds.effect('boing', { x: this.x, loud: 0.6, pitch: 1.2 });
    await this.over(520, t => (this.flat = 1 - 0.68 * Math.cos(t * 11) * (1 - t) ** 2));
    this.flat = 1;
    this.world.count(this, 'squashed');
    await this.act(this.has('woozy') ? 'woozy' : 'failed');
    await this.back();
  }
  /* It slides along on whatever it landed on: far on ice, not on bare ground. Whoever stands in the way is knocked along,
     and at an edge it goes over */
  async glide(v) {
    const w = this.world,
      s = this.ground,
      u = w.unit,
      lies = this.pack.glide,
      hit = new Set([this]),
      weight = p => p.pack.heavy || 0,
      t0 = now();
    let sound = 0,
      trail = 0,
      over = false;
    this.dir = Math.sign(v);
    const up = lies && this.player.play(this.pick('slip'), { dir: this.dir, at: lies[0], stay: lies });
    if (!lies) this.loop(this.pick('air'));
    if (w.together.ice.at(s, this.x)) w.together.ice.spray(this, 12, this.dir);
    await this.every(dt => {
      const icy = w.together.ice.at(s, this.x),
        slow = (icy ? 95 : 520) * u * dt,
        ends = w.surface(s.key) || s;
      if (icy && now() > sound) {
        w.sounds.effect('ice', { x: this.x, loud: clamp(Math.abs(v) / 900, 0.25, 0.8), pitch: 0.8 + Math.abs(v) / 2500 });
        sound = now() + 420;
      }
      if (icy && now() > trail) {
        w.together.ice.spray(this, 2, -this.dir);
        trail = now() + 70;
      }
      this.x += v * dt;
      v = Math.abs(v) <= slow ? 0 : v - Math.sign(v) * slow;
      for (const p of w.pets) {
        if (hit.has(p) || p.key !== s.key || p.held || p.air || p.roof || p.gone || p.sink || p.side || p.silent) continue;
        const far = (p.x - this.x) * Math.sign(v);
        if (far < 0 || far > (p.half + this.half) * 0.8 || Math.abs(v) < 60) continue;
        hit.add(p);
        const k = weight(p) > weight(this) ? 0.4 : 0.8,
          push = v * k;
        v *= 1 - k * 0.75;
        w.sounds.effect('thump', { x: p.x, loud: 0.6 });
        p.go(async () => {
          await p.glide(push);
          await p.back();
        }, 'thrown');
      }
      for (const l of w.littles)
        if (!l.lift && !l.leaving && l.surface === s.key && Math.abs(l.x - this.x) < this.half) l.hop(18);
      const [a, b] = [ends.x0, ends.x1],
        side = Math.sign(v);
      this.leaving = !!side && this.ledge(side); // past the end, but only where it can fall
      if (side && (side < 0 ? this.x < a - 6 : this.x > b + 6) && this.ledge(side)) return (over = true);
      if (!this.ledge(side) || !side) {
        const [l, r] = this.range(ends);
        if ((this.x < l && v < 0) || (this.x > r && v > 0)) v *= -0.45; // the side of the page
        this.x = clamp(this.x, l, r);
      }
      return !v || now() - t0 > 6000;
    });
    this.leaving = false;
    this.world.count(this, 'slipped');
    if (over) {
      this.stray = now() + 5000 + Math.random() * 9000;
      await this.fall(v, 0, false);
      return;
    }
    this.x = clamp(this.x, ...this.range());
    if (!up) return this.touch();
    await this.wait(250);
    this.player.go();
    await this._(up);
  }
  /* how much air there is below its feet */
  above() {
    const l = this.world.standing(this).filter(s => !s.hang && this.x >= s.x0 && this.x <= s.x1 && s.y >= this.y);
    return Math.min(this.world.layer.clientHeight, ...l.map(s => s.y)) - this.y;
  }
  /* Oh, right: wings. It brakes with everything it has, and then flies on as if that had been the plan */
  async remember(vx, vy) {
    const w = this.world,
      m = this.pack.moves.fly,
      { lines } = this.pack.recalls,
      t0 = now();
    if (Math.abs(vx) > 60) this.dir = Math.sign(vx);
    this.loop(m.id, { rate: 1.8 });
    await this.every(dt => {
      vy += (-110 * w.unit - vy) * Math.min(1, dt * 9);
      vx *= Math.exp(-dt * 3);
      const { x0, x1 } = this.view;
      this.y = Math.max(this.y + vy * dt, Math.min(this.y, this.sky));
      this.x = clamp(this.x + vx * dt, x0 + this.half, x1 - this.half);
      return now() - t0 > 650;
    });
    if (lines) this.say(one(lines), null, 2200);
    this.loop(m.id);
    const l = w.standing(this).filter(s => !s.hang),
      stays = w.settings.wander === 'none',
      below = l.filter(s => this.x >= s.x0 && this.x <= s.x1 && s.y >= this.y).sort((a, b) => a.y - b.y)[0],
      s = (stays && below) || one(l) || this.fallback();
    await this.wing(s, this.free(this.x + this.dir * (stays ? 40 : 90 + Math.random() * 260), s));
  }
  async wing(s, x) {
    const way = (this.way = { key: s.key, x: clamp(x, ...this.range(s)) });
    this.heading = s.key;
    await this.flap(way, s.y);
    this.land(this.world.surface(s.key) || s, way.x);
    this.way = null;
    await this.touch(this.pack.states.touchdown ? 'touchdown' : 'land');
  }
  /* The window is very clean, and a bird only finds out when it is there: flat against it, down it, off it. `pane` in the
     pack: { odds, hit, slide, after, lines }: the drawing it hits the glass with, the frame from which it slides, what it does on
     the ground afterwards, and what it says to the glass with the last of that */
  async pane() {
    const w = this.world,
      p = this.pack.pane,
      s = this.ground,
      { x0, x1 } = this.view,
      far = side => (side > 0 ? x1 - this.x : this.x - x0),
      l = [-1, 1].filter(side => far(side) > this.half * 5),
      side = l.length ? one(l) : far(1) > far(-1) ? 1 : -1,
      wall = () => (side > 0 ? this.view.x1 : this.view.x0),
      touching = (id, f) => wall() - side * this.front(id, f),
      top = Math.min(this.sky, s.y);
    await this.flap(touching(this.pack.moves.fly.id, 0), clamp(s.y - (60 + Math.random() * 60) * w.unit, top, s.y), true);
    this.dir = side;
    const end = this.pack.total(p.hit) - 1;
    let v = 0;
    this.play(p.hit);
    await this.each(n => {
      const f = Math.min(end, Math.floor(this.player.f));
      if (this.player.id !== p.hit) return false;
      this.x = touching(p.hit, f);
      if (f >= p.slide) this.y += v = Math.min(2 * this.cell, v + 0.1 * this.cell * n);
      return f >= end || this.y > w.layer.clientHeight - 4 * this.cell;
    });
    await this.fall(0, 60, false);
    await this.wait(250);
    for (const id of p.after.slice(0, -1)) await this.play(id);
    if (p.lines) this.say(one(p.lines), null, 3200);
    this.dir = side;
    await this.play(p.after.at(-1));
  }
  /* nothing under its feet any more: it falls, and climbs back to where it may be */
  async drop() {
    if (this.world.still) {
      const to = this.fallback();
      this.land(to, this.free(this.homeX(to), to));
      return;
    }
    await this.fall();
    if (!this.world.standing(this).some(q => q.key === this.key)) await this.jump(this.fallback());
  }
  /* the knees give way and that was it: no standing about afterwards */
  touch(state = 'land') {
    return this._(Promise.race([this.act(state, { rate: 1.5 }), this.wait(1200)]));
  }
  land(s, x = this.x) {
    const [a, b] = this.range(s);
    if (this.on !== s.key) this.since = now(); // how long it has been on this level
    this.on = s.key;
    this.hopped = '';
    this.stray = 0;
    this.perch = 0;
    this.heading = '';
    this.jumps = '';
    this.air = false;
    this.side = 0;
    this.x = clamp(x, a, b);
    this.y = s.y;
  }
  /* from one place to another in one jump; up to the ceiling it goes curled up */
  /* seat: how far above the ground it comes to sit, in the nest, or `on` somebody; 0 for a hop out of there */
  async jump(s, x, { anim, high, seat, on } = {}) {
    if (!s) return;
    const [a, b] = this.range(s),
      x0 = this.x,
      y0 = this.roof ? this.y + this.pack.body.h * this.cell : this.y,
      hang = !!s.hang;
    x = clamp(x ?? this.x, a, b);
    const sit = () => {
      if (!seat) return;
      this.perch = seat;
      this.y -= seat;
      if (!on) this.world.nest.sits(this);
    };
    if (this.world.still) {
      this.land(s, x);
      sit();
      return;
    }
    const way = (this.way = { key: s.key, x });
    this.heading = s.key; // the others count this one there already
    await this.away();
    if (Math.abs(x - x0) > 4) this.dir = x > x0 ? 1 : -1;
    if (this.flies && !anim && !hang && seat === undefined && (Math.abs(x - x0) > 220 || y0 - s.y > 90)) {
      await this.wing(s, x);
      return;
    }
    this.air = true;
    this.on = '';
    const id = anim || (hang ? this.pack.hang.up : this.pick('air'));
    this.jumps = anim ? '' : id;
    this.loop(id);
    if (!anim) this.world.sounds.cue(this, 'hop');
    const y1 = hang ? s.y + this.pack.body.h * this.cell : s.y - (seat || 0),
      up = hang ? 10 : (high ?? Math.max(46, (y0 - y1) * 0.25 + 46));
    await this.over(1000 * clamp(Math.hypot(x - x0, y1 - y0) / 700, 0.42, 1), t => {
      this.x = lerp(x0, way.x, t);
      this.y = lerp(y0, y1, t) - up * hill(t);
    });
    this.land(this.world.surface(s.key) || s, way.x);
    this.way = null;
    sit();
    if (hang) await this.act('tap');
    else if (!anim && seat === undefined) {
      if (this.pack.heavy) this.world.quake(this, this.pack.heavy * 0.5);
      await this.touch();
    }
  }
  async down() {
    if (this.roof) await this.fall();
  }
  /* ---- what the host is doing ---- */
  react(status) {
    const was = this.status;
    if (status === was) return;
    this.status = status;
    if (status === 'tool') this.tooled = true;
    this.turned = now() + Math.random() * 450; // not all of them at the same instant
    if (was === 'idle') this.alert = this === this.world.pets[0];
    if (this.held || ((this.busy === 'moment' || this.busy === 'secret') && status !== 'waiting')) return;
    if (this.busy === 'over' && status !== 'waiting') return; // quiet hours: only when a chat needs you it comes up
    if (status === 'idle') {
      if (this.busy === 'work')
        this.go(async () => {
          if (was === 'subagents') await this.act('thanks');
        });
      return;
    }
    if (this.busy === 'work' && status !== 'waiting' && was !== 'waiting') return; // see turnTo
    if (this.busy === 'act' && was !== 'idle' && status !== 'waiting') return; // a step out of the way: it works on after that
    this.go(() => this.work(), 'work');
  }
  /* what it should be seen doing. Many tool calls are over in a blink, and still each of them happened */
  get doing() {
    return this.tooled && ['thinking', 'writing'].includes(this.status) ? 'tool' : this.status;
  }
  /* The host is on to something else: this round ends early, when there was time to see what it is and what it has in its
     hand is put away */
  turnTo(t) {
    const r = this.round;
    if (this.busy !== 'work' || !r || r.state === this.doing || t < r.until || t < this.turned + 250) return;
    this.round = null;
    if (r.pacing) {
      if (this.way) this.way.x = this.x;
    } else if (!this.player.finish()) this.player.settle(true);
  }
  /* up and down, as far as there is room for it. False when there isn't */
  async pace() {
    const { world: w, ground: s, pack: P } = this,
      [a, b] = this.range(s),
      far = this.half * 3,
      ends = [-1, 1].map(d => {
        let x = this.x;
        for (let q = x + d * 12; q >= a && q <= b && Math.abs(q - this.x) <= far; q += d * 12) {
          if (w.covers(this, q, s) || w.crowded(this, q, s)) break;
          x = q;
        }
        return x;
      });
    if (w.still || this.roof || ends[1] - ends[0] < this.half * 1.5) return false;
    const round = this.round;
    round.pacing = true;
    this.seen('pace');
    let i = ends[1] - this.x > this.x - ends[0] ? 1 : 0;
    for (let n = 0; n < 3 && this.round === round; n++, i = 1 - i) {
      await this.stride(clamp(ends[i], ...this.range()), P.pace);
      if (this.round !== round) break;
      this.loop(this.pick('quiet'));
      await this.wait(350);
    }
    return true;
  }
  /* a short look, a start: what its `watches` say for it */
  async glance(what) {
    const id = this.pack.watches?.[what]?.[0];
    if (id && this.pack.anims[id] && !this.roof)
      await this.play(id, { rate: clamp(this.pack.total(id) / this.pack.fps(id) / 1.6, 1, 2.4) });
  }
  /* a tool said no */
  wince() {
    if (this.busy !== 'work' || this.air || now() < (this.winced || 0) || !this.pack.watches?.ouch) return;
    this.winced = now() + 8000;
    this.go(() => this.glance('ouch'));
  }
  async work() {
    if (this.alert) {
      this.alert = false;
      if (this.status !== 'waiting') await this.glance('notice');
    }
    for (let last = ''; this.status !== 'idle';) {
      const now_ = this.doing;
      if (now_ === 'tool') this.tooled = false;
      if (!this.has(now_)) await this.down();
      if (now_ === 'subagents' && last !== now_) await this.act('calling');
      last = now_;
      const P = this.pack,
        id = this.pick(now_),
        once = P.total(id) / P.fps(id),
        each = (P.total(id) - P.intro(id) - P.outro(id)) / P.fps(id);
      this.round = { state: now_, until: now() + Math.max(1600, (P.intro(id) / P.fps(id)) * 1000 + 1200) };
      if (id === 'pace' && P.pace) {
        if (!(await this.pace()))
          await this.play(
            P.states[now_].find(x => x !== id),
            { cycles: 2 },
          );
        continue;
      }
      this.inwards(id);
      await this.play(id, { cycles: P.anims[id].once ? 1 : Math.max(1, Math.round((5 - once) / each) + 1) });
    }
  }
  async back() {
    if (this.status !== 'idle') {
      this.busy = 'work';
      await this.work();
    }
  } // on with the work after a pause
  moment(kind, news) {
    if (!this.pack.states[kind]) return;
    if (this.held || this.air) {
      this.owed = { kind, news, till: now() + 8000 }; // in the middle of a jump: as soon as it stands
      return;
    }
    this.owed = null;
    this.go(async () => {
      if (!this.has(kind)) await this.down();
      await this.act(kind);
      if (news) {
        this.say(news);
        await this.wait(600);
      }
      await this.back();
    }, 'moment');
  }
  /* ---- quiet hours ----
     It goes down behind the edge it stands on and looks over it, each in its own way: the drawing for `over` does all of
     that. Without one it stands there as it is, only lower (see put) */
  get ducks() {
    return (
      this.world.mode() === 'peek' &&
      !!this.pack.states.over &&
      this.status !== 'waiting' &&
      !this.roof &&
      !this.held &&
      !this.air &&
      !this.gone &&
      !this.side
    );
  }
  duckDown() {
    this.go(async () => {
      await this.away();
      this.loop(this.pick('over'));
      await this.every(() => !this.ducks);
      await this.away();
      await this.back();
    }, 'over');
  }
  /* ---- by itself ---- */
  think(t) {
    const w = this.world,
      s = w.settings;
    if (this.held || this.air || w.water?.has(this)) return;
    if (this.owed && !['drop', 'thrown'].includes(this.busy)) {
      const { kind, news, till } = this.owed;
      this.owed = null;
      if (t < till) return this.moment(kind, news);
    }
    this.turnTo(t);
    /* What it stands on isn't there any more: another page, a panel that closed. A story ends for that as well, but only
       when it is really gone and not just being drawn again */
    const there = w.surface(this.on),
      story = ['secret', 'moment'].includes(this.busy);
    this.lostAt = this.on && !there ? this.lostAt || t : 0;
    if (this.on && !w.standing(this).some(q => q.key === this.on) && (!story || (!there && t - this.lostAt > 250))) {
      const to = this.fallback();
      if (!there && (this.gone || this.sink || this.side)) {
        this.on = to.key; // out of sight: it comes back where there is something to stand on
        this.x = clamp(this.x, ...this.range(to));
        this.go(() => this.back());
        return;
      }
      if (to.key !== this.on) {
        this.go(async () => {
          if (w.surface(this.on)) await this.jump(to);
          else await this.drop(); // the ground went away under its feet
        });
        return;
      }
    }
    if (this.ducks && ['', 'work', 'sleep'].includes(this.busy)) return this.duckDown();
    if (!this.asleep && t - (this.ate ??= t) >= 60000) {
      this.ate = t;
      if (this.own.empty < HUNGRY) {
        this.own.empty++;
        w.store();
      }
    }
    /* not in the middle of what the others play */
    const out = this.busy || this.status !== 'idle' || this.roof || t < (this.outAt || 0) ? undefined : w.together.inMiddle(this);
    if (out !== undefined) {
      this.outAt = t + 1500;
      this.go(async () => {
        await this.walk(out);
        this.loop(this.idle());
      });
      return;
    }
    if (w.nest.thinks(this, t)) return;
    if (this.makeWay(t)) return;
    if (this.busy || this.status !== 'idle') return;
    if (this.food) {
      this.go(() => this.dine()); // it was called away from its food
      return;
    }
    if (t < this.nextAt) return;
    if (s.sleep && t - w.touched > s.sleep * 60000) {
      if (!w.calm() && !w.still && !w.together.hush?.open && w.together.rouse(this)) return;
      this.sleep();
      return;
    }
    this.nextAt = t + 2000;
    if (w.calm() || w.still || w.together.hush?.open) return; // hush: the others sing
    if (w.together.show(this)) return; // nobody walks through a scene, or starts something beside it
    const roam = ROAM[s.wander],
      lost = this.stray && t > this.stray,
      old = one([...w.things.set].filter(q => !q.by && q.surface === this.key && t - q.born > 15000)); // whoever brought it
    /* something threw it onto another level: it has a look round there, and moves on */
    if (lost) {
      const l = w.reach(this).filter(q => q.key !== this.on && !q.hang),
        to = roam > 0 ? one(l.filter(q => w.roomy(this, q))) || one(l) : this.fallback();
      this.stray = 0;
      if (to && to.key !== this.on) {
        this.go(() => this.jump(to, roam > 0 ? this.x : this.free(this.homeX(to), to)));
        return;
      }
    }
    const due = this.due(t);
    if (due) {
      due.tried = t;
      this.use(due);
      return;
    }
    /* the big things, each when its time has come */
    if (!w.together.showing(this)) {
      if (w.odds.due('egg') && this.secret()) return;
      if (roam > 0 && w.odds.due('scene') && w.together.any(this)) return;
    }
    let p = Math.random(),
      corner = null;
    const may = (chance, ok = true) => {
      if (!ok) return false;
      p -= chance;
      return p < 0;
    };
    if (this.peckish && this.has('hungry') && w.odds.t >= (this.begs ??= w.odds.t + HUNGER * 60 * Math.random())) {
      this.begs = w.odds.t + HUNGER * 60;
      this.go(() => this.act('hungry'));
    } else if (may(SMALL.fetch, w.things.size < s.things)) this.fetch();
    else if (may(SMALL.old, !!old)) this.use(old);
    else if (may(SMALL.lurk, roam > 0 && !!(corner = this.corner()))) this.lurk(corner);
    else if (may(SMALL.stroll, roam > 0)) this.stroll(roam);
    else this.idly();
  }
  /* Something nobody clicked on for a while is not left to be tidied away: whoever brought it uses it, or somebody who
     stands next to it when that one doesn't come */
  due(t) {
    const w = this.world,
      wait = Math.min(75000, (w.settings.tidy || 5) * 30000);
    return [...w.things.set].find(q => {
      const age = t - q.born,
        here = q.surface === this.key;
      if (q.by || age < wait || t - (q.tried || 0) < 15000 || !w.surface(q.surface)) return false;
      return q.pet === this ? here || w.reach(this).some(s => s.key === q.surface) : here && age > wait * 1.5;
    });
  }
  /* standing in front of a button, or in somebody else, is fine for a moment, staying there is not */
  makeWay(t) {
    if ((this.busy && !['work', 'sleep', 'hello'].includes(this.busy)) || this.gone) {
      this.inWay = 0;
      return false;
    }
    if (t - (this.lookedAt || 0) < 600) return false;
    this.lookedAt = t;
    const w = this.world,
      s = this.ground;
    if (!w.covers(this, this.x, s) && !(this !== w.pets[0] && w.crowded(this, this.x, s))) {
      this.inWay = 0;
      return false;
    }
    this.inWay ||= t;
    if (t - this.inWay < 600) return false;
    const x = w.clear(this, s),
      full = this !== w.pets[0] && !w.roomy(this, s);
    this.inWay = x === undefined ? t + 8000 : 0;
    if ((x === undefined || full) && !s.hang) {
      /* no room for everybody here: somewhere else then */
      const to = w
        .reach(this)
        .find(q => q.key !== s.key && !q.hang && w.roomy(this, q) && w.clear(this, q, this.x) !== undefined);
      if (to) {
        this.go(async () => {
          await this.jump(to, w.clear(this, to, this.x));
          await this.back();
        });
        return true;
      }
    }
    if (x === undefined || Math.abs(x - this.x) < 5) return false;
    this.go(async () => {
      await this.walk(x);
      await this.back();
    });
    return true;
  }
  /* a small moment; now and then one of the longer ones the pack tells itself */
  idly() {
    const mine = !this.roof && this.reaction('idle');
    if (mine) return void this.go(() => this.respond(mine));
    const l = Object.values(this.pack.moments || {});
    if (!l.length || this.roof || Math.random() < 0.85)
      this.go(() => this.act(!this.roof && this.wintry && Math.random() < 0.2 ? 'snowy' : 'moment'));
    else
      this.go(async () => {
        const stage = (this.scene = new Scene(this));
        await stage._(one(l)(stage));
      });
  }
  /* dressed for it: one of these outfits, or for snow any other of the cold months, a whole Christmas costume too */
  suits(list) {
    const cold = id => ['winter', 'christmas'].includes(this.pack.wear.find(x => x.id === id)?.season);
    return has(this.wears, list) || (list.some(cold) && String(this.wears).split('+').some(cold));
  }
  /* something only for the cold months */
  get wintry() {
    return !!this.pack.states.snowy && this.world.settings.season && isWinter(new Date());
  }
  sleep() {
    this.go(async () => {
      /* now and then you see it go to bed; that ends in the pose the first of its ways to sleep begins with */
      const bed = !this.roof && this.world.nest.sitter !== this && this.has('bedtime') && Math.random() < 0.5;
      if (bed) await this.act('bedtime');
      this.asleep = true;
      this.root.classList.add('pxm-asleep');
      this.loop(bed ? this.pack.states.asleep[0] : this.pick('asleep'));
      await NEVER;
    }, 'sleep');
  }
  stroll(k) {
    this.go(async () => {
      if (this.pack.pane && this.flies && !this.roof && k > 0.3 && Math.random() < this.pack.pane.odds) return this.pane();
      const w = this.world,
        others = now() < this.perched ? [] : w.reach(this).filter(s => s.key !== this.on && (s.hang || w.roomy(this, s))),
        up = others.filter(s => s.high || s.hang),
        far = this.flies || this.pack.hang ? 0.3 : 0.15; // whoever can get up there likes it up there
      if (
        others.length &&
        Math.random() < (k === 1 ? 0.4 : k > 0.4 ? Math.max(0.24, far) : 0.08) + (now() - this.since > 60000 ? k * 0.8 : 0)
      ) {
        const l = up.length && Math.random() < 0.6 ? up : others,
          to = one([...new Set(l.map(s => s.place))]), // four cards are no better than one message box
          s = one(l.filter(s => s.place === to));
        if (this.has('edge') && !s.hang && s.y > this.ground.y + 40) await this.peer(s);
        await this.jump(s, clamp(this.x, s.x0, s.x1));
        if (s.high || s.hang) this.perched = now() + 90000 + Math.random() * 180000;
      }
      const s = this.ground,
        [a, b] = this.range(s),
        home = this.homeX(s);
      let x = home;
      for (let i = 0; i < 8 && (Math.abs(x - this.x) < 60 || w.covers(this, x, s)); i++)
        x = clamp(home + (Math.random() - 0.5) * 2 * (b - a) * k, a, b);
      const odd = Object.keys(this.pack.moves).filter(m => {
        const q = this.pack.moves[m];
        return !['walk', 'run', 'carry'].includes(m) && !q.hidden && allowed(q, this.level) && (!q.wear || this.suits(q.wear));
      });
      await this.walk(this.free(x), this.roof || !odd.length || Math.random() < 0.7 ? undefined : one(odd));
    });
  }
  /* before it jumps down it goes to the end of what it stands on, and looks how deep that is */
  async peer(s) {
    const [a, b] = this.range(),
      side = Math.abs(this.x - a) < Math.abs(this.x - b) ? -1 : 1;
    if ((side > 0 ? this.ground.x1 : this.ground.x0) !== clamp(side > 0 ? this.ground.x1 : this.ground.x0, s.x0, s.x1)) return;
    await this.walk(side > 0 ? b : a);
    this.dir = side;
    await this.play(this.pick('edge'));
  }
  /* ---- secrets ---- */
  /* switched off: found once, and from then on only when you ask for it */
  muted(id) {
    return this.own.secrets.includes(id) && this.world.settings.muted.includes(`${this.id}:${id}`);
  }
  secrets() {
    const w = this.world;
    return this.pack.secrets.filter(
      s =>
        !s.on &&
        !this.muted(s.id) &&
        allowed(s, this.level) &&
        (!s.wear || this.suits(s.wear)) &&
        (!s.needs || s.needs !== 'ceiling' || w.above(this.x)),
    );
  }
  /* turn: what somebody else makes of it, from together.turns. One it plays by itself gets that when it is time for it */
  secret(id, turn) {
    const w = this.world,
      name = `egg:${this.id}:`,
      l = w.odds.fresh(name, this.secrets(), x => x.id),
      fresh = l.filter(s => !this.own.secrets.includes(s.id));
    if (!id) turn = w.together.turn(this, l);
    const s =
      turn?.egg || (id ? this.pack.secrets.find(x => x.id === id) : fresh.length && Math.random() < 0.7 ? one(fresh) : one(l));
    if (!s) return false;
    w.odds.took('egg', name + s.id, !!id);
    this.go(async () => {
      if (this.roof && !s.anywhere) await this.down();
      /* not right in front of somebody: it needs the room */
      if (!s.byHand) await this.stage(w.crowded(this, this.x, this.ground) ? this.free(this.x) : this.x);
      const stage = (this.scene = new Scene(this)),
        found = () => {
          if (stage.open) this.world.found(this, s);
        },
        soon = s.byHand ? 0 : setTimeout(found, 5000);
      stage.found = found;
      stage.secret = s;
      if (id) turn ||= w.together.chance(this, s);
      if (!turn) w.together.onStage(this, stage);
      const taken = turn && (await stage._(w.together.twist(stage, turn)));
      if (!taken) await (typeof s.play === 'function' ? stage._(s.play(stage)) : this.play(s.play || s.id));
      clearTimeout(soon);
      if (!s.byHand) found();
    }, 'secret');
    this.asked ||= !!id;
    return true;
  }
  /* one of the things you can ask it for */
  special(id) {
    const a = this.pack.acts?.find(x => x.id === id);
    if (!a) return;
    this.go(async () => {
      await this.down();
      await this.stage();
      const stage = (this.scene = new Scene(this));
      if (typeof a.play === 'function') await stage._(a.play(stage));
      else await this.play(a.play);
    });
    this.asked = true;
  }
  /* a secret that answers something you did */
  meet(what) {
    const s = this.pack.secrets.find(x => x.on === what);
    if (s && allowed(s, this.level) && !this.muted(s.id)) {
      this.met = s;
      this.world.found(this, s);
    }
  }
  trick() {
    const l = this.own.secrets.filter(id => !this.muted(id) && !this.pack.secrets.find(s => s.id === id).on);
    if (l.length && Math.random() < 0.5) this.secret(one(l));
    else this.idly();
  }
  /* ---- things and food ---- */
  /* it has found a coin: takes it out, and puts it down in front of itself */
  coin(text) {
    this.go(async () => {
      await this.down();
      const w = this.world,
        far = (this.pack.coinAt ?? COIN_AT) * this.cell,
        [a, b] = this.range();
      /* never over the edge: it turns round, or looks for a spot with room on the side it puts things down */
      if (this.pack.turn !== 'dir') await this.walk(clamp(this.x, a, Math.max(a, b - far)));
      else if (this.x + this.dir * far > b || this.x + this.dir * far < a) this.dir *= -1;
      const side = this.pack.turn === 'dir' ? this.dir : 1;
      this.dir = side;
      await this.act(this.has('coin') ? 'coin' : 'give');
      this.dir = side;
      w.things.coin(this, this.x + this.dir * far);
      this.say(text, () => w.onPanel(this.id, 'looks'), 5000, null, coinIcon);
      await this.act('done');
    }, 'moment');
  }
  fetch(id) {
    if (!id && this.world.lucky()) return this.world.coin(this, this.world.t('coinFound'));
    this.go(async () => {
      await this.down();
      const t = this.pack.things.find(x => x.id === id) || one(this.pack.things);
      await this.bring(t, t.id);
    });
  }
  /* the same with something that isn't its own. item: the name its drawings know it by (hands.js), '' when they have none */
  deliver(t, item) {
    this.go(async () => {
      await this.down();
      await this.bring(t, item);
      if (t.mail) await this.offer();
    });
  }
  /* it makes you look at the parcel */
  async offer() {
    this.say(one(this.pack.post || ['A parcel for you!']));
    await this.act('waiting');
  }
  present(t) {
    this.go(async () => {
      if (!(await this.approach(t, this.pack.body.reach ? this.reach : this.half + 6))) return;
      this.world.things.kick(t, 0, 190);
      await this.offer();
    });
  }
  /* out by the nearer side, back in with it, and down it goes */
  async bring(t, item) {
    const w = this.world,
      [a, b] = this.range(),
      from = this.x,
      left = from - a < b - from,
      room = (b - a) * Math.max(0.12, ROAM[w.settings.wander] * 0.5),
      /* the side it holds things on; it stops where there is still room for it on that side */
      side = this.pack.turn === 'dir' || left ? 1 : -1,
      far = item ? this.laid(item) : this.lays,
      fits = x => w.things.room(x + side * far, this.ground) - side * far;
    await this.walk(left ? a : b, 'run');
    await this.duck();
    await this.wait(700);
    this.dir = left ? 1 : -1;
    let hangs = null;
    if (item) {
      this.item = item;
      this.holding = { thing: t, carried: true };
    } else {
      hangs = w.things.drop(this, t);
      hangs.by = this; // from its mouth
      w.things.place(hangs);
    }
    this.loop(this.pack.moves.carry.id, item ? { item } : {});
    await this.rise();
    await this.walk(clamp(fits(this.free(clamp(from + (left ? 1 : -1) * Math.random() * room, a + 20, b - 20))), a, b), 'carry');
    this.dir = side;
    this.item = null;
    await this._(this.player.play(this.pick('give'), { ...(item && { item }), dir: this.dir }));
    this.holding = null;
    if (hangs) w.together.put(hangs, true);
    else w.things.drop(this, t, { x: this.x + this.dir * far });
  }
  /* it goes there, and stops beside it: far away from the middle, on the side it comes from (or on `side`), unless there is no room to stand */
  async approach(t, far, side = 0) {
    const s = this.world.surface(t.surface);
    await this.down();
    if (s && this.key !== s.key) await this.jump(s);
    const [a, b] = this.range(),
      fits = k => t.x + k * far >= a - 4 && t.x + k * far <= b + 4;
    let back = side || (this.pack.turn === 'dir' || this.x < t.x ? -1 : 1);
    if (!fits(back) && fits(-back)) back = -back;
    await this.walk(t.x + back * far);
    if (!t.live || t.by) return false;
    this.dir = t.x > this.x ? 1 : -1;
    return true;
  }
  /* The parcel with the news (post.js). It is open to everybody, so it needs nothing its pack knows about */
  unwrap(t) {
    this.go(async () => {
      const w = this.world,
        { post } = w;
      if (!(await this.approach(t, this.pack.body.reach ? this.reach : this.half + 6))) return;
      const { version } = post.mail.due() || {},
        stage = (this.scene = new Scene(this));
      this.holding = { thing: t.thing, on: t.surface, x: t.x };
      await stage._(
        unpack(
          stage,
          t,
          () => (this.holding = null),
          async ({ x, y }) => {
            const { u } = stage;
            stage.burst(x, y, PAPER, 26, 60 * u, 2.5 * u);
            if (version)
              stage.bit(x, y - 4 * u, {
                text: version,
                color: '#ffe08a',
                size: Math.max(16, 12 * u),
                to: [
                  [0, -34 * u],
                  [0, -38 * u],
                  [0, -40 * u, 0],
                ],
                ms: 2200,
                easing: 'ease-out',
              });
            stage.set(this.has('happy') ? 'happy' : this.idle());
            await stage.wait(1500); // time to read it
            post.show(this);
          },
        ),
      );
      await this.act('party');
    }, 'secret');
    this.asked = true;
  }
  use(t) {
    if (!t.live) return;
    const own = this.pack.things.find(x => x.id === t.thing.id);
    if (!own || !(own.gives || this.same(t))) {
      this.world.together.fiddle(this, t); // it doesn't know what this is
      return;
    }
    this.go(async () => {
      const w = this.world,
        k = own,
        /* so far away that the thing is where the drawing has it */
        far = this.apart(k.id, k.gives ? null : k.use),
        /* what looks different from the other side is picked up the way round it lies */
        back = this.pack.turn === 'flip' && !t.even && !k.gives && this.pack.faces * (t.flip ? 1 : -1);
      if (!(await this.approach(t, far, back))) return;
      if (!t.known) {
        w.count(this, 'item:' + k.id);
        w.earn(this, 'thing');
        t.known = true;
      }
      const mine = (this.holding = { thing: t.thing, on: t.surface, x: t.x, known: true });
      /* it is opened where it lies, and something comes out */
      if (k.gives && typeof k.use !== 'function') {
        const stage = (this.scene = new Scene(this)),
          food = k.gives === 'snack' && w.treat(this);
        let news = '';
        await stage._(
          unpack(
            stage,
            t,
            () => {
              this.holding = null;
              if (food) news = w.snack(this, food);
            },
            from => (food ? pocket(stage, food, from).then(() => this.say(news)) : hatch(stage, from)),
          ),
        );
        await (food ? this.play(k.use) : this.act('tap'));
        return;
      }
      w.things.take(t);
      if (!k.quick) await this.grab(k.id, k.use);
      if (typeof k.use === 'function') {
        const stage = (this.scene = new Scene(this));
        await stage._(k.use(stage, t.x));
      } else {
        mine.using = true;
        await this._(this.player.play(k.use, { skip: true, item: k.id, dir: this.dir }));
      }
      this.holding = null;
      if (k.gives === 'snack') this.say(w.snack(this));
      else if (k.says) this.say(this.called(one(this.pack.sayings)), null, 6000);
    });
  }
  /* does it look the same to this one as to whoever brought it? */
  same(t) {
    if (t.pet.pack === this.pack) return true;
    const [a, b] = [t.pet, this].map(p => p.pack.thing(t.thing.id));
    return a.w === b.w && a.h === b.h && a.px.every((c, i) => (c || null) === (b.px[i] || null));
  }
  feed(id) {
    const f = this.pack.foods.find(x => x.id === id),
      own = this.own;
    if (!f || !own.snacks[id] || this.held) return false;
    this.wanted = this.peckish;
    own.snacks[id]--;
    own.empty = 0;
    this.meals++;
    this.world.store();
    if (this.dining === this.run && this.busy) {
      if (this.served)
        this.served.push(f); // it is still on its way down
      else this.serve(f); // it is eating already: this one waits on the ground
      return true;
    }
    this.go(async () => {
      await this.down();
      for (const x of this.served) this.serve(x);
      this.served = null;
      await this.wait(this.world.still ? 0 : 650);
      await this.dine();
    });
    this.dining = this.run;
    this.served = [f]; // and what else it is given before it is on the ground
    return true;
  }
  /* a snack comes down beside it, clear of those that lie there already */
  serve(f) {
    const w = this.world,
      [a, b] = this.range(),
      first = this.pack.turn !== 'dir' && this.x + this.half * 2.2 > b ? -1 : 1, // 'dir': it holds things on the right
      wide = this.pack.thing(f.id).w * w.unit,
      near = [...w.things.meals, ...w.things.set].filter(t => t.surface === this.key),
      clear = x => near.every(t => Math.abs(t.x - x) > (t.w * w.unit + wide) / 2 + 2 * w.unit),
      spots = [first, -first].flatMap(side =>
        Array.from({ length: 24 }, (_, i) => [this.x + side * (this.half * 1.6 + (i * wide) / 2), side]),
      ),
      free = spots.filter(([x]) => x >= a && x <= b && clear(x)),
      others = w.pets.filter(q => q !== this && q.key === this.key),
      /* on this side of everybody else, or it would have to eat right in front of them */
      mine = ([x]) => others.every(q => Math.abs(q.x - x) > q.half + wide / 2 && x > q.x === this.x > q.x),
      [x, side] = free.find(mine) || free[0] || [clamp(spots[0][0], a, b), first];
    w.things.drop(this, f, {
      x,
      falls: true,
      meal: true,
      flip: this.pack.turn === 'flip' && side * this.pack.faces < 0, // as it eats it
    });
  }
  /* the nearest of what it was given */
  get food() {
    const w = this.world;
    return [...w.things.meals]
      .filter(t => t.pet === this && w.surface(t.surface))
      .sort((p, q) => (q.surface === this.key) - (p.surface === this.key) || Math.abs(p.x - this.x) - Math.abs(q.x - this.x))[0];
  }
  /* eats all of it, one after the other */
  async dine() {
    this.dining = this.run;
    while (this.food) {
      for (let t; (t = this.food);) await this.eat(t);
      if (this.wanted || this.meals % 3 === 0) await this.act('full');
      this.wanted = false;
    }
  }
  giveBack(f) {
    const { snacks } = this.own;
    snacks[f.id] = Math.min(MAX_SNACKS, snacks[f.id] + 1);
    this.world.store();
  }
  /* How far from a thing it stands to pick it up, so that the thing lies where the drawing has it: the one of what it does with
     it, or else the one that picks it up first */
  apart(item, id) {
    const spot = this.lying(item, id) || this.lying(item, one(this.pack.states.take || ['']));
    return spot ? spot * this.cell : this.pack.body.reach ? this.reach : this.half + 6;
  }
  lying(item, id, last) {
    return this.pack.anims[id] ? spotOf(this.pack, id, item, this.dir, last) : 0;
  }
  /* how far in front of it a thing lies when it has put it down */
  laid(item) {
    return this.lying(item, this.pack.states.give?.[0], true) * this.cell || this.lays;
  }
  /* Picks it up off the ground, unless what comes next begins with that. False when it can do neither */
  async grab(item, id) {
    const { take } = this.pack.states;
    if (this.lying(item, id)) return true;
    if (take) await this._(this.player.play(one(take), { item, dir: this.dir }));
    return !!take;
  }
  async eat(t) {
    const w = this.world,
      f = t.thing,
      s = w.surface(t.surface),
      far = this.apart(f.id, f.eat);
    await this.down();
    if (s && this.key !== s.key) await this.jump(s);
    const [a, b] = this.range();
    let side = this.pack.turn === 'dir' ? 1 : Math.sign(t.x - this.x) || 1;
    if (this.pack.turn !== 'dir' && (t.x - side * far < a - 4 || t.x - side * far > b + 4)) side = -side; // no room to stand on that side
    await this.walk(t.x - side * far);
    while (t.live && t.alt > 0) await this.wait(60); // it is still falling
    if (!t.live) return;
    this.dir = side;
    w.things.take(t);
    this.holding = { meal: f };
    const got = await this.grab(f.id, f.eat); // then it needn't be taken out first
    this.holding.eats = true;
    await this._(this.player.play(f.eat, { item: f.id, dir: side, skip: got || f.skip }));
    this.holding = null;
    w.count(this, 'feed');
    w.count(this, 'feed:' + f.id);
    w.earn(this, 'fed');
    if (f.after) await this.play(f.after);
  }
  growUp(level, coins) {
    this.go(async () => {
      if (!this.has('growing')) await this.down();
      await this.act('growing');
      for (const k of [1.12, 1, 1.18, 1]) {
        this.size = this.world.still ? 1 : k;
        await this.wait(90);
      }
      this.say(
        this.world.t(coins ? 'levelCoins' : 'level', { n: level, coins }),
        () => this.world.onPanel(this.id, coins ? 'looks' : 'care'),
        9000,
        null,
        coins ? coinIcon : '',
      );
      await this.act('done');
      await this.back();
    }, 'moment');
  }
  dressUp() {
    this.hit.ariaLabel = this.more.ariaLabel = this.world.t('open', { name: this.name });
    const s = this.world.settings,
      wear = wearing(this.pack, this.own, s),
      colour = coloured(this.pack, this.own, s);
    if (wear === this.wears && colour === this.colour) return;
    this.wears = wear;
    this.colour = colour;
    this.player.dress = this.pack.dress(wear, colour);
    this.measure();
    this.player.redraw = true;
  }
  /* dressed up for one scene; without a name it gets its own clothes back */
  costume(wear) {
    this.played = !!wear;
    this.player.dress = this.pack.dress(wear || this.wears, this.colour);
    this.player.redraw = true;
  }
  /* how tall it is in this outfit, from a still of it standing around */
  measure() {
    const p = this.pack,
      id = p.states.idle[0],
      px = p.draw(id, Math.min(6, p.total(id) - 1), this.player.dress),
      half = Math.round(p.body.w * 0.35);
    let top = 0;
    scan: for (; top < p.feet.y; top++)
      for (let x = p.feet.x - half; x <= p.feet.x + half; x++) if (px[top * p.W + x]) break scan;
    this.tall = clamp(p.feet.y - top, p.body.h * 0.6, p.body.h + 16);
  }
  /* started over: it says hello as if it had just moved in */
  renew() {
    this.meals = 0;
    this.dressUp();
    this.go(() => this.act('hello'), 'hello');
  }
  /* ---- talking ---- */
  say(text, act, ms = 4500, about = null, pic = '') {
    if (this.dead || (this.asking && !about)) return; // small talk never covers a question
    this.hush();
    if (!this.world.settings.bubbles && !act) return;
    this.asking = about;
    const b = el(act ? 'button' : 'div', 'pxm-say', this.world.layer);
    if (act)
      b.onclick = () => {
        act();
        this.hush();
      };
    else b.setAttribute('role', 'status');
    b.textContent = this.world.line(text);
    if (pic) b.prepend(Object.assign(el('img', 'pxm-pic'), { src: pic, alt: '' }));
    this.bubble = b;
    if (ms)
      setTimeout(() => {
        if (this.bubble !== b) return;
        if (about) this.world.answered = about;
        this.hush();
      }, ms);
    this.placeBubble();
  }
  hush() {
    const b = this.bubble;
    this.bubble = null;
    this.asking = null;
    if (!b) return;
    b.classList.add('pxm-fade');
    setTimeout(() => b.remove(), 200);
  }
  /* on its way out, or not there at all: nobody is left to say it */
  get silent() {
    return this.gone || this.held || !!this.side || this.sink > 0.5;
  }
  /* above the head; what stays until you answer goes beside it, so it never lies on the question itself */
  bubbleAt(x, s) {
    const b = this.bubble,
      v = this.world.view(x, s ? s.y : this.y),
      wide = b.offsetWidth,
      high = b.offsetHeight,
      body = this.high * (1 - Math.max(this.sink, this.busy === 'over' ? 0.5 : 0)),
      hang = !!s?.hang,
      top = s ? s.y : this.y,
      [lo, hi, over] = [v.x0 + 6, v.x1 - 6, v.y0 + 6],
      fit = l => clamp(l, lo, Math.max(lo, hi - wide)),
      free = l =>
        l >= lo &&
        l + wide <= hi &&
        !this.world.pets.some(p => p !== this && p.x + p.half > l && p.x - p.half < l + wide && Math.abs(p.y - this.y) < body);
    if (this.asking) {
      const gap = this.half + 10,
        l = [x + gap, x - gap - wide].find(free);
      if (l !== undefined) return { x: l, y: hang ? top + body * 0.3 : top - body * 0.5 - high / 2 };
    }
    const y = hang ? top + body + 8 : top - body - 5 * this.world.unit - high;
    if (y >= over) return { x: fit(x - wide / 2), y };
    const gap = this.half + 10, // no room overhead: beside the head
      l = x + gap + wide <= hi ? x + gap : x - gap - wide;
    return { x: fit(l), y: Math.max(over, top - body) };
  }
  /* What a bubble may not lie on: the others, with their faces, and whatever was said before it */
  inTheWay(b) {
    const l = [];
    for (const q of this.world.pets) {
      if (q === this) continue;
      if (!q.silent && !this.roof)
        l.push({ x0: q.x - q.half * 0.85, x1: q.x + q.half * 0.85, y0: q.y - q.high, y1: q.y - q.high * 0.2 });
      const o = q.bubble && q.said;
      if (o && q.bubble.since < b.since) l.push({ x0: o.x - 4, x1: o.x + o.w + 4, y0: o.y - 4, y1: o.y + o.h + 4 });
    }
    return l;
  }
  placeBubble() {
    const b = this.bubble,
      p = this.bubbleAt(this.x, this.roof ? this.ground : null),
      [w, h] = [b.offsetWidth, b.offsetHeight],
      v = this.view,
      top = v.y0 + 6;
    if (!this.asking && !this.ground.hang && !this.sink) {
      b.up = Math.max(b.up || 0, this.peak); // it hops while it talks, and the bubble stays over the highest of it
      p.y = Math.max(top, p.y - b.up);
    }
    const from = p.y,
      l = this.inTheWay(b),
      hits = (x, y) => l.some(o => x < o.x1 && x + w > o.x0 && y < o.y1 && y + h > o.y0);
    b.since ??= now();
    if (hits(p.x, p.y)) {
      /* over its own head all the same: more to one side, or higher */
      const fit = l => clamp(l, v.x0 + 6, Math.max(v.x0 + 6, v.x1 - w - 6)),
        sides = [p.x, fit(this.x - 16), fit(this.x + 16 - w), fit(this.x - w * 0.25), fit(this.x - w * 0.75)],
        try_ = ([k, up]) => p.y - up >= top && !hits(sides[k], p.y - up);
      let at = b.place && try_(b.place) ? b.place : null; // it doesn't hop about while there is room where it is
      for (let up = 0; !at && p.y - up >= top; up += 6) {
        const k = sides.findIndex((_, i) => try_([i, up]));
        if (k >= 0) at = [k, up];
      }
      b.place = at;
      if (at) Object.assign(p, { x: sides[at[0]], y: p.y - at[1] });
    } else b.place = null;
    this.said = { x: p.x, y: p.y, w, h };
    b.style.transform = `translate(${Math.round(p.x)}px,${Math.round(p.y)}px)`;
    /* who says it */
    const over = !this.asking && !this.ground.hang && p.y + h < this.y - this.high && this.x > p.x && this.x < p.x + w;
    b.classList.toggle('pxm-tail', over);
    if (over) {
      b.style.setProperty('--at', `${Math.round(clamp(this.x - p.x, 14, w - 14))}px`);
      b.style.setProperty('--far', `${Math.round(from - p.y) + 7}px`);
    }
  }
  /* ---- your hand ---- */
  pointer() {
    const h = this.hit,
      w = this.world;
    let d = null;
    h.onpointerdown = e => {
      if (e.button) return;
      d = { x: e.clientX, y: e.clientY, ox: this.x, oy: this.roof ? this.y + this.pack.body.h * this.cell : this.y, path: [] };
      h.setPointerCapture(e.pointerId);
    };
    h.onpointermove = e => {
      if (!d) return;
      const x = e.clientX - d.x,
        y = e.clientY - d.y,
        t = now();
      if (!d.go && Math.hypot(x, y) > 6) {
        d.go = this.held = true;
        this.hush();
        this.go(async () => {
          this.air = true;
          this.on = '';
          this.hopped = '';
          this.gone = false;
          this.sink = 0;
          this.side = 0;
          this.size = this.flat = 1;
          this.root.classList.add('pxm-held');
          this.loop(this.pick('drag'));
          d.shake = new Shake(this);
          this.shake = d.shake;
          await hold(this);
        }, 'held');
      }
      if (d.go) {
        this.x = d.ox + x;
        this.y = d.oy + y;
        d.shake?.move(e.clientX, e.clientY);
        d.path = [...d.path.filter(p => t - p[2] < 90), [e.clientX, e.clientY, t]];
      }
    };
    const drop = () => {
      const q = d;
      d = null;
      if (!q) return;
      w.touched = now();
      if (!q.go) {
        this.tap();
        return;
      }
      const a = q.path[0],
        z = q.path[q.path.length - 1],
        dt = a && z && now() - z[2] < 60 ? (z[2] - a[2]) / 1000 : 0,
        v = i => (dt > 0.01 ? clamp((z[i] - a[i]) / dt, -THROW, THROW) : 0);
      this.held = false;
      this.shake = null;
      q.shake?.calm();
      this.root.classList.remove('pxm-held');
      this.air = false;
      /* how far its head is under the edge it could hang from. You may push it right through: the title over a chat looks like a
         roof to put it on */
      const above = s => this.y - this.pack.body.h * this.cell - s.y,
        up =
          this.pack.hang &&
          w
            .standing(this)
            .filter(s => s.hang && this.x >= s.x0 && this.x <= s.x1 && above(s) > -160 && above(s) < 80)
            .sort((a, b) => Math.abs(above(a)) - Math.abs(above(b)))[0],
        y = this.y,
        x = this.x;
      this.go(async () => {
        this.met = null;
        if (up) await this.jump(up, x);
        else {
          this.y = y;
          const r = this.flies && !q.shake?.dizzy && this.pack.recalls;
          await this.fall(v(0), v(1), null, r && Math.random() < r.odds ? 150 + Math.random() * 350 : Infinity);
        }
        if (w.nest.under(this)) await w.nest.caught(this);
        this.stay();
        const s = this.met;
        if (s?.play) {
          this.scene = new Scene(this);
          await this.scene._(s.play(this.scene));
        }
        if (q.shake?.dizzy && !up) await q.shake.after();
        await this.back();
      }, 'drop');
    };
    h.onpointerup = drop;
    h.onpointercancel = drop;
    h.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        w.onPanel(this.id);
      }
    };
    h.oncontextmenu = e => {
      e.preventDefault();
      w.onPanel(this.id);
    };
    this.more.onclick = () => w.onPanel(this.id);
  }
  tap() {
    const w = this.world;
    if (this.asking) {
      w.answer();
      return;
    }
    clearTimeout(this.tapT);
    this.taps++;
    this.tapT = setTimeout(() => {
      this.taps = 0;
    }, 900);
    w.count(this, 'tap');
    if (this.air || this.busy === 'secret' || this.busy === 'moment' || (this.busy === 'tap' && this.taps < 4)) return;
    const woke = this.asleep;
    if (woke) w.count(this, 'wake');
    this.go(async () => {
      await this.act(woke ? 'waking' : this.taps >= 4 ? 'tickle' : 'tap');
      await this.back();
    }, 'tap');
  }
  /* ---- every frame ---- */
  step(t, dt, look) {
    /* Rollo's eyes go along in nearly everything he does; the others look with more than their eyes, and only while they
       have nothing else to do */
    const eyes =
        look && !this.asleep && this.pack.gaze?.eyes
          ? {
              lx: clamp((look.x - this.x) / 160, -1.4, 1.4) * (this.pack.turn === 'flip' && this.flip ? -1 : 1),
              ly: clamp((look.y - this.y + this.pack.body.h * this.cell * 0.6) / 160, -1, 1),
            }
          : undefined,
      flip = this.mirrored;
    const gaze = this.watch(dt, look);
    if (flip !== this.flip) this.player.redraw = true; // letters in the drawing have to turn round with it
    this.flip = flip;
    /* whatever went wrong: nobody stays behind in a scene that is over */
    if (!this.part || this.part.open || this.busy !== 'group') this.late = 0;
    else if (t - (this.late ||= t) > 9000) this.go(() => this.back());
    const n = this.player.step(t, { ...eyes, gaze: gaze && gaze.view(flip), flip, room: this.margins });
    if (this.moves.length) {
      const l = this.moves,
        r = this.run;
      this.moves = [];
      const keep = [];
      for (const m of l) {
        let over;
        if (m.fn) {
          const k = Math.min(1, (t - m.t0) / Math.max(1, m.ms));
          m.fn(k);
          over = k >= 1;
        } else over = m.tick ? m.tick(dt) : n > 0 && m.frames(n);
        if (over) m.ok();
        else keep.push(m);
      }
      if (r === this.run) this.moves = [...keep, ...this.moves];
    }
    if (!this.held && !this.air) {
      const s = this.world.surface(this.on);
      if (s) {
        this.y = s.y - this.perch;
        const [a, b] = this.range(s);
        /* the page moved what it stands on far away in one go: it falls down to it, or jumps up */
        if (this.stood === s.key && Math.abs(s.y - this.wasY) > 70 && !this.gone && !this.side && !this.world.still && !s.hang) {
          this.y = this.wasY - this.perch;
          this.stood = '';
          this.go(async () => {
            if (s.y > this.y) await this.fall();
            else {
              this.air = true;
              await this.jump(s, this.x);
            }
            await this.back();
          }, 'drop');
        } else this.stood = s.key;
        this.wasY = s.y;
        if (!this.side && !this.leaving && (this.x < a || this.x > b)) {
          /* something was put over the spot where it stands: it falls off there */
          if (s.cut && !this.gone && !this.world.still && (this.x < s.x0 - this.half || this.x > s.x1 + this.half)) {
            this.stood = '';
            this.go(async () => {
              await this.fall(0, -240, false);
              await this.back();
            }, 'thrown');
          } else this.x = clamp(this.x, a, b);
        }
      }
    }
    this.shake?.step();
    this.scene?.step(t);
    this.put(dt);
  }
  /* it looks at the pointer, in its own way. Gives nothing while it has something better to do */
  watch(dt, look) {
    const { pack } = this;
    if (pack.gaze === false) return undefined;
    const g = (this.gaze ||= new Gaze(pack.gaze)),
      idle =
        !this.busy &&
        !this.scene &&
        !this.item &&
        !this.held &&
        !this.air &&
        !this.asleep &&
        !this.roof &&
        !this.gone &&
        !this.side &&
        this.status === 'idle' &&
        pack.states.idle.includes(this.player.id) &&
        !this.world.still &&
        !this.world.calm();
    if (!idle) {
      g.stop();
      return undefined;
    }
    const side = g.step(
      dt,
      look && { dx: look.x - this.x, dy: look.y - (this.y - pack.body.h * this.cell * 0.75) },
      this.half / 45,
      this.dir,
    );
    if (side) this.dir = side;
    return g;
  }
  /* how far the page goes to the left, to the right and above its feet, in pixels of the drawing: words stay inside that */
  get margins() {
    if (this.roof) return undefined;
    const c = this.cell,
      { x0, y0, x1 } = this.view,
      l = Math.max(this.x - x0, this.half) / c,
      r = Math.max(x1 - this.x, this.half) / c;
    return [...(this.mirrored ? [r, l] : [l, r]), (this.y - y0) / c].map(Math.floor);
  }
  /* is the canvas the mirror image of what is drawn? */
  get mirrored() {
    return this.pack.turn === 'flip' && this.dir * this.pack.faces < 0;
  }
  put(dt) {
    const p = this.pack,
      w = this.world,
      c = this.cell,
      roof = this.roof,
      feet = roof ? p.hang.feet : p.feet,
      flat = this.flat ?? 1,
      lane = this.lane || 0, // px in front of the others, on a race track
      over = this.busy === 'over', // it is down there by itself, in the drawing
      peek = w.mode() === 'peek' && this.status !== 'waiting' && !this.held && !this.air && (roof || !p.states.over) ? 0.55 : 0;
    this.low = (this.low ?? peek) + (peek - (this.low ?? peek)) * Math.min(1, dt * 6);
    if (Math.abs(peek - this.low) < 0.01) this.low = peek;
    const sink = Math.max(ease(this.sink), this.low),
      off = sink * (roof ? p.H - feet.y : feet.y) * c * (this.low === sink && sink ? p.body.h / feet.y : 1),
      flip = this.mirrored,
      side = this.side,
      edge = side && (side > 0 ? this.ground.x1 : this.ground.x0),
      hide = this.gone || w.mode() === 'hidden';
    this.flip = flip;
    const key = [
      this.close,
      crisp(this.x),
      crisp(this.y),
      c,
      this.high,
      hide,
      flip,
      off,
      roof,
      side,
      edge,
      flat,
      lane,
      this.row,
      over,
    ].join();
    if (key !== this.drawn) {
      this.drawn = key;
      w.stirred = now();
      const s = this.canvas.style,
        h = this.hit.style,
        bw = p.body.w * c,
        seen = over ? p.body.h * c * 0.5 : off, // how much of it is behind the edge
        bh = Math.max(0, this.high - seen),
        top = roof ? this.y : this.y - bh;
      this.root.style.visibility = hide ? 'hidden' : '';
      this.root.style.zIndex = this.row || '';
      s.width = p.W * c + 'px';
      s.height = p.H * c + 'px';
      s.transform = `translate(${crisp(this.x - feet.x * c)}px,${crisp(this.y - feet.y * c + (roof ? -off : off) + lane)}px)${flip ? ` translateX(${2 * feet.x * c}px) scaleX(-1)` : ''}${flat === 1 ? '' : ` translate(${feet.x * c}px,${feet.y * c}px) scale(${1 + (1 - flat) * 0.45},${flat}) translate(${-feet.x * c}px,${-feet.y * c}px)`}`;
      s.clipPath =
        roof && off >= 1
          ? `inset(${feet.y * c + off}px -40px -40px)`
          : cutAt({
              left: this.x - (flip ? p.W - feet.x : feet.x) * c,
              wide: p.W * c,
              side,
              edge,
              flip,
              low: off < 1 ? 0 : Math.max(0, (p.H - feet.y) * c + off),
            });
      const x0 = side < 0 ? Math.max(this.x - bw / 2, edge) : this.x - bw / 2,
        x1 = side > 0 ? Math.min(this.x + bw / 2, edge) : this.x + bw / 2;
      h.width = Math.max(0, x1 - x0) + 'px';
      h.height = Math.max(14, bh) + 'px';
      h.transform = `translate(${crisp(x0)}px,${crisp(top)}px)`;
      if (this.close) this.dots(seen, lane);
    }
    if (this.bubble && this.silent) this.hush();
    else if (this.bubble) this.placeBubble();
  }
  /* How far it reaches in every column while it stands about or walks, hats and tails included: up from its feet, or down
     from where it holds on. In drawn pixels, as it is drawn and not mirrored */
  get rim() {
    const { dress } = this.player,
      p = this.pack,
      roof = this.roof && !!p.hang;
    if (this.rims?.dress !== dress || this.rims.roof !== roof) {
      const far = new Array(p.W).fill(0),
        feet = roof ? p.hang.feet : p.feet;
      for (const id of roof ? [p.hang.states.idle[0]] : [p.states.idle[0], p.moves.walk.id])
        for (let f = 0; f < Math.min(p.total(id), 96); f += 3)
          p.draw(id, f, dress).forEach((on, i) => {
            if (!on) return;
            const x = i % p.W,
              y = (i - x) / p.W;
            far[x] = Math.max(far[x], roof ? y - feet.y + 1 : feet.y - y);
          });
      this.rims = { dress, roof, far, x: feet.x };
    }
    return this.rims;
  }
  /* The button with the three dots sits on its back, close to the outline and never on it, so the face stays free and
     nothing jumps when it moves its head. It stays on that side while you are near. off: how far it has sunk */
  dots(off, lane) {
    const c = this.cell,
      { roof, far, x: mid } = this.rim,
      v = this.view,
      size = 2 * Math.round(7 + 1.75 * c), // a little larger with the mascot, and only a little
      r = size / 2,
      box = size + 8, // what can be pressed
      turned = this.mirrored ? -1 : 1;
    const spot = side => {
      const x = side * this.half * 0.85;
      let up = 0;
      for (let dx = -r; dx <= r; dx++) {
        const n = far[Math.floor(mid + (turned * (x + dx)) / c)] || 0;
        up = Math.max(up, n * c + Math.sqrt(r * r - dx * dx));
      }
      return { side, x: this.x + x, up: up + 2 };
    };
    const fits = s => s.x > v.x0 + box / 2 && s.x < v.x1 - box / 2,
      both = [-1, 1].map(spot);
    let s = both.find(q => q.side === this.dotted);
    if (!s || !fits(s)) {
      const back = this.pack.turn === 'flip' ? -this.dir : both[0].up < both[1].up ? -1 : 1;
      s = both.find(q => q.side === back);
      if (!fits(s)) s = both.find(fits) || s;
      this.dotted = s.side;
    }
    const e = this.more.style,
      [lo, hi] = [v.x0 + box / 2, Math.max(v.x0, v.x1 - box) + box / 2],
      x = clamp(s.x, lo, hi);
    let y = roof ? this.y + s.up - off : this.y - s.up + off + lane;
    /* too close to the top of the window: beside it */
    let out = 0;
    if (y < v.y0 + box / 2) {
      y = v.y0 + box / 2;
      while (far.some((n, i) => n && Math.abs(turned * (i - mid) * c - (x + s.side * out - this.x)) < r + 2)) out += c;
    }
    e.setProperty('--dots', size + 'px');
    e.transform = `translate(${crisp(clamp(x + s.side * out, lo, hi) - box / 2)}px,${crisp(y - box / 2)}px)`;
  }
  /* switched off: it leaves by the side, or the way only it can. Nobody just vanishes while you look */
  leave() {
    if (this.world.still || this.world.mode() !== 'off' || this.gone || this.dead || document.hidden) return this.remove();
    this.hush();
    this.status = 'idle';
    this.parting = true;
    this.hit.style.pointerEvents = 'none';
    this.go(async () => {
      await this.down();
      const { nest } = this.world;
      if (nest.owner === this && nest.key === this.on) await nest.takeApart(this);
      else await nest.out(this);
      if (this.has('goodbye') && Math.random() < 0.5) await this.act('goodbye');
      else await this.exit();
      this.remove();
    }, 'leave');
  }
  remove() {
    this.world.parting.delete(this);
    this.dead = true;
    this.run++;
    this.moves = [];
    this.scene?.close(true);
    this.hush();
    this.root.remove();
  }
}

/* The mascots for OpenCode's desktop app, from the other side of a wire. The app gives a plugin a small interpreter on the
   thread that draws its window, and in there one picture of a mascot takes 20 to 40 ms. In OpenCode's server it takes two.
   So they live in the server (server.js), and the app says how large its window is and where the pointer went, and gets what
   is to be seen (desktop.js).

   createPlay({ kept, options })   one window full of them
     beat({ w, h, dpr, still, focused, events: [[type, x, y, button]], state, moments, asks, wants, panel, forget })
       gives { things, hits, carry, pictures, sounds, kept, menu, named, actor }, each only when there is something new
     stop() */
import { createHash } from 'node:crypto';
import { hits } from './page.js';
import { createStage } from './stage.js';
import { createActor } from './actor.js';
import { ask, menuOf } from './menu.js';
import { picture } from './pictures.js';
import { reuse } from './reuse.js';
import { png } from './png.js';
import { straight, turned } from './view.js';
import { wav } from './wav.js';
import { KIT, Sounds, gainOf, recipe } from '../../player/sound.js';
import { packs as all } from 'mascots';

const TUNE = 2.4, // seconds from which on a sound is a tune, as in player/sound.js
  MOST = 3000, // pictures the app keeps
  OFF = 300; // so many of those it hasn't shown for longest go at a time
const packs = all.map(reuse);

export function createPlay({ kept = {}, options = {} } = {}) {
  let dpr = 2,
    still = false,
    lastThings = '',
    lastHits = '',
    lastMenu = '',
    menuAt = 0,
    keptAt = 0,
    saved = null,
    ids = Date.now(), // never the numbers of an earlier start
    sounds = [],
    asked = null, // the panel that is to open. A mascot may ask between two beats, when the last answer is gone already
    out = {};
  const half = v => Math.round(v * dpr) / dpr;

  /* ---- pictures go over once, and then only their number ---- */
  let known = new WeakMap();
  const there = new Map(); // what a picture looks like -> its number, the one that was used last at the end
  const turnedOnes = new Map(),
    named = new Set(); // the pictures of the panel that went over
  const file = (px, w, k, flip) => [w * k, (px.length / w) * k, png(px, w, k, flip).toString('base64')];
  /* Much of what is put together anew looks like something that went over before, so it is told by its colours */
  const looksOf = (px, w, k, flip) => {
    const l = new Array(px.length);
    for (let i = 0; i < l.length; i++) l[i] = px[i] || '';
    return createHash('md5').update(`${w} ${k} ${flip} ${l.join()}`).digest('latin1');
  };
  const send = (px, w, k, flip) => {
    const looks = looksOf(px, w, k, flip);
    let n = there.get(looks);
    if (n) there.delete(looks);
    else {
      out.pictures ||= {};
      out.pictures[(n = { id: ++ids, looks }).id] = file(px, w, k, flip);
    }
    there.set(looks, n);
    return n;
  };
  /* one that is shown again. Null when the app put it away since */
  const again = n => {
    if (!n || there.get(n.looks) !== n) return null;
    there.delete(n.looks);
    there.set(n.looks, n);
    return n;
  };
  /* Not all of them at once: then everybody would stand still until theirs are back */
  const thin = () => {
    if (there.size <= MOST) return;
    for (const [looks, n] of there) {
      if (there.size <= MOST - OFF) break;
      there.delete(looks);
      (out.gone ||= []).push(n.id);
    }
    for (const [k, p] of turnedOnes) if (!there.has(p.n.looks)) turnedOnes.delete(k);
  };
  /* how many pixels of the screen a drawn one is wide */
  const large = v => Math.max(1, Math.min(8, Math.round(v * dpr)));
  const numberOf = (e, k, flip) => {
    const way = `${k} ${flip}`;
    let l;
    if (e.whole === e.px) {
      l = known.get(e.px);
      if (!l) known.set(e.px, (l = {}));
    } else {
      if (e.sent?.known !== known || e.sent.turn !== e.turn) e.sent = { known, turn: e.turn, l: {} };
      l = e.sent.l;
    }
    return (l[way] = again(l[way]) || send(e.px, e.width, k, flip)).id;
  };
  /* a turned one goes over as it is then, and this only tells which it was */
  const colours = e => {
    if (e.told?.turn !== e.turn || e.told.px !== e.px) e.told = { turn: e.turn, px: e.px, looks: looksOf(e.px, e.width) };
    return e.told.looks;
  };
  const forget = () => {
    known = new WeakMap();
    turnedOnes.clear();
    there.clear();
    lastThings = lastHits = lastMenu = '';
    named.clear();
    voices.clear();
  };

  /* ---- sounds: the app plays one at a time ---- */
  const voices = new Set(); // the ones the app has
  let tune = null,
    greeting = 0; // until when somebody who comes in says hello
  const lengths = new Map();
  const sound = (pack, name, volume, asked) => {
    const k = `${pack.id} ${name}`,
      t = performance.now();
    if (!lengths.has(k)) {
      const make = recipe(pack, name);
      lengths.set(k, make ? make(KIT) : null);
    }
    const x = lengths.get(k);
    if (!x || volume < 0.02) return 0;
    const long = x.length / 44100;
    if (tune && t < tune.until && !asked) return 0;
    if (long > TUNE) tune = { until: t + long * 1000 };
    else if (asked) tune = null;
    sounds.push({ k, volume: Math.min(1, Math.round(volume * 100) / 100) });
    return long;
  };
  Object.defineProperty(Sounds.prototype, 'on', {
    configurable: true,
    get() {
      return this.world.settings.sound && this.world.settings.volume > 0;
    },
  });
  Object.defineProperty(Sounds.prototype, 'may', { configurable: true, get: () => true });
  Object.assign(Sounds.prototype, {
    samples: () => null,
    prepare() {},
    wake: () => null,
    clear: async () => null, // a choir and a band need more than one voice at a time
    settle() {},
    hush() {
      if (tune || !this.on || this.world.calm(true)) sounds.push(null); // silent from now on, so also what is short stops
      tune = null;
    },
    end() {
      this.hush();
    },
    close() {
      this.hush();
    },
    score(name, { loud = 0.7, asked } = {}) {
      const none = { stop() {}, slow() {} };
      if (!this.on || this.quiet({ answers: asked }) || !sound({ id: '' }, name, loud * gainOf(this.world.settings.volume), true))
        return none;
      const mine = (tune ||= { until: performance.now() + 1000 });
      return { slow() {}, stop: () => tune === mine && this.hush() };
    },
    play(pack, name, side, { loud = 1, ease = 1, pet } = {}) {
      if (!this.on) return 0; // here, because all of them come through here
      /* everybody hops in one after the other, and only one can be heard at a time: so just their hellos, each to its end */
      if (stage.arriving) {
        const t = performance.now();
        if (name !== pack.sounds?.hello || t < greeting) return 0;
        const long = sound(pack, name, loud * gainOf(this.world.settings.volume), true);
        greeting = t + long * 1000;
        return long;
      }
      return sound(pack, name, loud * ease * gainOf(this.world.settings.volume), !!pet?.answers);
    },
  });

  /* ---- where they can stand: [from, to, how far down] each, in the room the app gave them ---- */
  let land = { box: [0, 0, 0] },
    news = null; // until somebody is there to hear it
  const parts = new Map(),
    floors = () => (land.beside?.length ? [...land.beside, land.box] : [land.box]).sort((a, b) => a[0] - b[0]),
    besides = () => land.beside || [],
    part = (name, at) => {
      if (!parts.has(name))
        parts.set(name, {
          get isConnected() {
            return !!at();
          },
          contains: () => false,
          getBoundingClientRect() {
            const [left, right, y] = at() || [0, 0, 0];
            return { left, right, top: y, bottom: y + 1, width: right - left, height: 1 };
          },
        });
      return parts.get(name);
    };

  /* one of the places left of the message box, on it or right of it. When there is no room left of it any more, the one on the
     right is still the one on the right */
  const spot = (name, all, q) => {
    const side = q => (q[1] <= land.box[0] ? 'left' : q[0] >= land.box[1] ? 'right' : 'box'),
      is = side(q);
    return part(`${name} ${is}`, () => all().find(q => side(q) === is));
  };

  /* the message box is in the way at one end of each place beside it */
  const shut = e => {
    const { left, right } = e.getBoundingClientRect(),
      [from, to, y] = land.box;
    return land.beside?.some(q => q[0] === left && q[2] > y) ? [left >= to, right <= from] : null;
  };

  /* ---- the mascots ---- */
  const stage = createStage({
    packs: all, // it has a drawer round each itself
    key: 'opencode-pixel-mascots',
    kept,
    letters: { w: 7, h: 17, most: 30 },
    density: dpr,
    still: () => still,
    /* In a session there is room beside the message box, down to the bottom of the window, and the title over it to hang from.
       Whoever falls lands on one of the floors: behind the message box nobody would be seen. Gaps beside it are none, but they
       go on to the edge of the window, so that is where everybody comes and goes */
    screens: () => [...floors(), ...(land.gaps || [])].map(q => ({ x0: q[0], y0: 0, x1: q[1], y1: q[2] })),
    places: [
      { id: 'box', elements: () => [part('box', () => land.box)] },
      { id: 'floor', elements: () => floors().map(q => spot('floor', floors, q)), shut },
      {
        id: 'beside',
        fresh: true,
        shut,
        elements: () => besides().map(q => spot('beside', besides, q)),
      },
      { id: 'ceiling', fresh: true, hang: true, elements: () => (land.top ? [part('top', () => land.top)] : []) },
    ],
    defaults: { sound: true, size: 'medium', places: ['box', 'beside', 'ceiling'] },
    onKeep: (kind, v) => {
      saved = { ...saved, [kind]: JSON.parse(v) };
      menuAt = 0;
    },
    onOpen() {},
    onPanel: (id, tab) => {
      asked = [id, tab || 'care'];
      return true;
    },
    ...options,
  });

  /* ---- what is to be seen, as plain lists ---- */
  const things = list => {
    const l = [];
    for (const q of list) {
      const o = Math.round(q.o * 50) / 50;
      if (q.kind === 'picture') {
        const { e, m } = q;
        if (straight(m)) {
          const W = half(Math.abs(m[0]) * e.width),
            H = half(Math.abs(m[3]) * e.height),
            flip = m[0] < 0,
            sx = W / q.w,
            sy = H / q.h;
          if (!W || !H) continue;
          const c = q.cut;
          l.push([
            'p',
            e.n,
            numberOf(e, large(W / e.width), flip),
            half(flip ? m[4] - W : m[4]),
            half(m[3] < 0 ? m[5] - H : m[5]),
            W,
            H,
            o,
            ...(c ? [[flip ? W - c[2] * sx : c[0] * sx, c[1] * sy, flip ? W - c[0] * sx : c[2] * sx, c[3] * sy].map(half)] : []),
          ]);
        } else {
          const k = `${colours(e)} ${m.slice(0, 4).map(v => v.toFixed(1))}`;
          let p = turnedOnes.get(k);
          if (!again(p?.n)) {
            p = turned(e, m);
            if (!p) continue;
            p = { w: p.w, h: p.h, cell: p.cell, dx: p.x - m[4], dy: p.y - m[5], n: send(p.px, p.w, large(p.cell), false) };
            turnedOnes.set(k, p);
          }
          l.push(['p', e.n, p.n.id, half(m[4] + p.dx), half(m[5] + p.dy), half(p.w * p.cell), half(p.h * p.cell), o]);
        }
      } else if (q.kind === 'box') {
        const { m, w, h, color } = q;
        if (straight(m))
          l.push([
            'b',
            half(m[4] + Math.min(0, m[0] * w)),
            half(m[5] + Math.min(0, m[3] * h)),
            half(Math.abs(m[0] * w)),
            half(Math.abs(m[3] * h)),
            color,
            o,
          ]);
        else {
          /* a line at an angle: a row of dots as thick as it is */
          const thick = Math.max(1, h * Math.hypot(m[2], m[3])),
            n = Math.min(120, Math.ceil((w * Math.hypot(m[0], m[1])) / thick));
          for (let i = 0; i < n; i++) {
            const p = ((i + 0.5) / n) * w;
            l.push([
              'b',
              half(m[4] + m[0] * p + (m[2] * h) / 2 - thick / 2),
              half(m[5] + m[1] * p + (m[3] * h) / 2 - thick / 2),
              thick,
              thick,
              color,
              o,
            ]);
          }
        }
      } else if (q.kind === 'say') l.push(['s', half(q.x), half(q.y), q.w, q.h, q.lines, q.press ? 1 : 0, o]);
      else if (q.kind === 'word') l.push(['w', half(q.x), half(q.y), q.text, q.color, o]);
      else if (q.kind === 'dots') l.push(['d', half(q.x), half(q.y), q.size]);
    }
    return l;
  };

  /* ---- the panel ---- */
  const actor = createActor(packs, () => still);

  return {
    stage,
    beat(x) {
      out = {};
      if (x.forget) {
        forget();
        out.fresh = true;
      }
      dpr = x.dpr > 0 ? Math.max(1, Math.round(x.dpr)) : dpr;
      still = !!x.still;
      for (const e of x.events || []) stage.point(...e);
      land = x.land || { box: [0, x.w, x.h] };
      if (x.awake) stage.wake();
      if (x.typed) stage.typing();
      if (x.state) stage.state(x.state);
      for (const m of x.moments || []) stage.moment(m);
      if (x.news) news = x.news;
      const list = stage.beat({ width: x.w, height: x.h, focused: x.focused !== false }),
        s = stage.store,
        t = performance.now();
      if (news && s?.world) {
        ask(s, 'news', news);
        news = null;
      }
      if (s?.world)
        for (const [what, ...rest] of x.asks || [])
          try {
            if (what === 'tap') actor.tap();
            else ask(s, what, ...rest);
            menuAt = 0;
          } catch (e) {
            out.error = String(e?.stack || e);
          }
      /* whoever the pointer carries, so the app can move them along without waiting for us: from which to which of the things */
      const root = s?.world?.pets.find(p => p.held)?.root,
        from = root ? list.findIndex(q => q.root === root) : -1,
        to = list.findLastIndex(q => q.root === root) + 1,
        parts = from < 0 ? [things(list)] : [[0, from], [from, to], [to]].map(q => things(list.slice(...q))), // prettier-ignore
        l = parts.flat(),
        looks = JSON.stringify(l);
      if (from >= 0) out.carry = [parts[0].length, parts[0].length + parts[1].length];
      if (looks !== lastThings) {
        lastThings = looks;
        out.things = l;
      }
      thin();
      const h = hits().map(q => [q.n, half(q.x), half(q.y), Math.ceil(q.w), Math.ceil(q.h)]),
        holds = JSON.stringify(h);
      if (holds !== lastHits) {
        lastHits = holds;
        out.hits = h;
      }
      if (x.panel && s?.world) {
        if (t - menuAt > 400) {
          menuAt = t;
          const menu = menuOf(s, x.panel.pet),
            is = JSON.stringify(menu);
          if (is !== lastMenu) {
            lastMenu = is;
            out.menu = menu;
          }
        }
        if (x.panel.pet && !x.panel.quick) {
          actor.set(x.panel);
          const a = actor.step(t);
          if (a) {
            const n = numberOf({ px: a.px, whole: a.px, width: a.pack.W }, large(3), false);
            out.actor = [n, a.pack.W, a.pack.H, a.pack.feet.x, a.pack.feet.y];
          }
        }
        const t0 = performance.now();
        for (const name of x.wants || []) {
          if (named.has(name)) continue;
          named.add(name);
          /* 'gus in a hat' gives how large it is, and '3:gus in a hat' the picture */
          const [, k, what] = name.match(/^(?:(\d+):)?(.*)$/),
            p = picture(packs, what);
          (out.named ||= {})[name] = p && (k ? file(p.px, p.w, Math.min(8, +k), false) : [p.w, p.h]);
          if (performance.now() - t0 > 12) break;
        }
      }
      if (sounds.length) {
        const last = sounds[sounds.length - 1];
        out.sound = last
          ? { ...last, ...(voices.has(last.k) ? {} : { wav: wav(lengths.get(last.k)).toString('base64') }) }
          : { stop: true };
        if (last) voices.add(last.k);
        sounds = [];
      }
      if (saved && t - keptAt > 1000) {
        out.kept = saved;
        saved = null;
        keptAt = t;
      }
      if (asked) out.open = asked;
      asked = null;
      return out;
    },
    stop: () => stage.stop(),
  };
}

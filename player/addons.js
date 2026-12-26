/* What other plugins bring: places to stand on, things to keep off, outfits, colours, snacks, tricks, drawings, whole mascots,
   and what happens on the page that the mascots should take notice of.

   store.extend({ id, name, ... }) checks it, puts it with everything else and gives back a handle:
     remove()            takes all of it out again. What people bought or wore is kept for when it comes back
     react(what, opts)   one of them plays the name of a trick, or a list of steps; opts: { who, text, asked, onClick }
     say(text, opts)     one of them says something; opts: { who, onClick }
   Everything in the description is written down in docs/other-plugins.md. Something wrong in it throws, and says where.

   Things are called `plugin:thing` from then on, so two plugins never get in each other's way, and carry `from: { id, name }`
   for the badge. People can leave a plugin out (the setting `without`): then nothing of it is there, and react() does nothing. */
import { album } from './animator.js';
import { types } from './format.js';
import { MOVES, MOVE_FPS, MOVE_FRAMES, mover } from './moves.js';
import { open } from './open.js';
import { PICS, mirrored } from './pictures.js';
import { MOTIONS, STATES } from './format.js';
import { RARITY, one } from './rules.js';
import { runner } from './steps.js';
import { now } from './util.js';

/* the least time between two reactions of one plugin nobody asked for */
export const GAP = 20000;
/* the most of everything */
const MOST = { outfits: 40, colours: 16, snacks: 16, tricks: 24, animations: 40, places: 12, mascots: 4 },
  LARGEST = { head: [44, 32], neck: [44, 32], snack: [16, 16], frame: [128, 128], prop: [64, 64] };

/* ---- what a description can hold ---- */
const { bad, text, number, whole, yes, colour, id, word, list, some, map, object, either, steps } = types;
const fn = {
  check: (v, at, c) => (typeof v === 'function' ? v : bad(c, at, 'should be a function')),
  says: 'function',
};
const isText = v => typeof v === 'string',
  isThing = v => !!v && typeof v === 'object';
/* a picture: rows of letters and a colour for each, or what picture() of the host made of a file */
const drawing = {
  check: (v, at, c) => {
    if (Array.isArray(v?.rows)) {
      const rows = v.rows,
        w = Math.max(0, ...rows.map(r => (isText(r) ? r.length : 0)));
      if (!rows.every(isText) || !w) return bad(c, `${at}.rows`, 'should be a list of texts, one for each row');
      if (w > 256 || rows.length > 256) return bad(c, at, 'is larger than 256 by 256');
      const key = map(colour, 64, { check: k => k }).check(v.colours || {}, `${at}.colours`, c);
      if (!key) return undefined;
      const none = [...new Set(rows.join(''))].filter(k => k !== '.' && k !== ' ' && !key[k]);
      if (none.length) return bad(c, `${at}.colours`, `has no colour for "${none[0]}"`);
      return { w, h: rows.length, px: rows.flatMap(r => [...r.padEnd(w, '.')].map(k => key[k] || null)) };
    }
    if (isThing(v) && v.w > 0 && v.h > 0 && v.w <= 256 && v.h <= 256 && v.px?.length === v.w * v.h)
      return { w: v.w, h: v.h, px: Array.from(v.px, x => (/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(x) ? x : null)) };
    return bad(c, at, 'should be a picture: { rows: ["..k..", ...], colours: { k: "#17131f" } }');
  },
  says: 'picture',
};
const image = [either([isText, id], [isThing, drawing]), 'A picture, or the name of one in `pictures`', true];
const point = some(2, number(-64, 256), 'two numbers like [8, 11]');
const goods = { id: [id, '', true], name: [text(40), '', true] },
  forWhom = { for: [list(id, 40, 1), 'Only for these mascots'] },
  price = { rarity: [word(Object.keys(RARITY)), ''] };
const piece = either([isText, id], [isThing, object({ picture: image, pin: [point, ''] })]);
const DESCRIPTION = object({
  id: [id, '', true],
  name: [text(40), '', true],
  pictures: [map(drawing, 80), ''],
  places: [list(object({ ...goods, elements: [fn, '', true], at: [fn, ''], hang: [yes, ''], on: [yes, ''] }), MOST.places), ''],
  avoid: [fn, ''],
  outfits: [
    list(
      object({
        ...goods,
        on: [word(['head', 'neck', 'full']), '', true],
        picture: [image[0], ''],
        pin: [point, ''],
        head: [piece, ''],
        neck: [piece, ''],
        tones: [some(3, colour, 'three colours, from dark to light'), ''],
        ...forWhom,
        ...price,
      }),
      MOST.outfits,
    ),
    '',
  ],
  colours: [
    list(
      object({ ...goods, tones: [some(3, colour, 'three colours, from dark to light'), '', true], ...forWhom, ...price }),
      MOST.colours,
    ),
    '',
  ],
  snacks: [list(object({ ...goods, picture: image, ...forWhom, ...price }), MOST.snacks), ''],
  animations: [
    list(
      object({
        id: goods.id,
        name: [text(40), ''],
        frames: [list(image[0], 120, 1), '', true],
        feet: [point, ''],
        fps: [number(1, 30), ''],
        once: [yes, ''],
        moments: [list(word(Object.keys(STATES)), 20), ''],
        for: [list(id, 40, 1), '', true],
      }),
      MOST.animations,
    ),
    '',
  ],
  tricks: [list(object({ ...goods, steps: [steps, '', true], ...forWhom }), MOST.tricks), ''],
  mascots: [
    list(
      {
        check: (v, at, c) =>
          isText(v) || v instanceof Uint8Array ? v : bad(c, at, 'should be the address of a .mascot, or its bytes'),
      },
      MOST.mascots,
    ),
    '',
  ],
});
const REACT = object({ who: [id, ''], text: [text(160), ''], asked: [yes, ''], onClick: [fn, ''] });

const fail = c => {
  const l = c.problems.filter(p => p.level === 'error');
  if (l.length) throw new Error(`pixelMascots: ${l.map(p => `${p.at} ${p.text}`).join('; ')}`);
};

/* ---- the drawings ---- */
/* the same picture as rows of letters, the way the mascots draw their own hats. pin: the spot that sits on the head or neck */
function sewn(pic, pin, flip) {
  const p = flip ? mirrored(pic) : pic,
    pal = {},
    names = new Map(),
    rows = [];
  for (let y = 0; y < p.h; y++)
    rows.push(
      p.px
        .slice(y * p.w, (y + 1) * p.w)
        .map(c => {
          if (!c) return '.';
          if (!names.has(c)) {
            const k = String.fromCharCode(0xe000 + names.size);
            names.set(c, k);
            pal[k] = c.slice(0, 7);
          }
          return names.get(c);
        })
        .join(''),
    );
  const x = Math.round(pin[0]);
  return { ...p, rows, pal, x: flip ? p.w - 1 - x : x, y: Math.round(pin[1]) };
}
const dark = c => [0.3, 0.59, 0.11].reduce((n, k, i) => n + k * parseInt(c.slice(1 + i * 2, 3 + i * 2), 16), 0) < 80;
const EYE = '#ffe08a';

/* Lets a pack play and wear what isn't its own. Its functions stay wrapped once they are: what has been taken out may still be
   on its way through the last frames */
const lent = new WeakMap();
function lend(pack) {
  if (lent.has(pack)) return lent.get(pack);
  const own = Object.fromEntries(['draw', 'total', 'fps', 'intro', 'outro', 'dress', 'thing'].map(k => [k, pack[k]])),
    plan = Object.create(null),
    suits = Object.create(null),
    food = Object.create(null),
    { W, H, feet, body } = pack,
    [base, stands] = pack.tailor?.bite || [];
  const moved = mover({ W, H, fx: feet.x, fy: feet.y, faces: pack.faces || 1, bw: body.w, bh: body.h });
  const still = o => ({ ...o, from: undefined, mix: 1 });
  pack.draw = (n, f, o = {}) => {
    /* its own drawings ease out of the pose they had before, and one of these has none */
    if (o.from && !o.from.P && !pack.custom) o = still(o);
    const p = plan[n];
    if (p?.move) {
      const at = Math.floor((f * pack.fps(p.of)) / MOVE_FPS) % pack.total(p.of),
        t = p.once ? Math.min(1, f / (MOVE_FRAMES - 1)) : (f % MOVE_FRAMES) / MOVE_FRAMES;
      return moved(pack.draw(p.of, at, still(o)), MOVES[p.move](t));
    }
    if (p) {
      const pic = p.frames[p.once ? Math.min(f, p.frames.length - 1) : f % p.frames.length],
        out = new Array(W * H).fill(null),
        x0 = feet.x - Math.round(pic.at[0]),
        y0 = feet.y - Math.round(pic.at[1]);
      pic.px.forEach((c, i) => {
        const x = x0 + (i % pic.w),
          y = y0 + Math.floor(i / pic.w);
        if (c && x >= 0 && y >= 0 && x < W && y < H) out[y * W + x] = c;
      });
      return out;
    }
    /* it eats something of its own, and what it was given is drawn in its place */
    const items = pack.hands?.items;
    if (n !== base || !stands || !food[o.item] || !items?.[o.item]) return own.draw(n, f, o);
    const mine = items[stands];
    items[stands] = items[o.item];
    try {
      return own.draw(n, f, o);
    } finally {
      items[stands] = mine;
    }
  };
  pack.total = (n, cycles = 1) =>
    plan[n] ? (plan[n].move ? MOVE_FRAMES : plan[n].frames.length) * (plan[n].once ? 1 : cycles) : own.total(n, cycles);
  pack.fps = n => (plan[n] ? (plan[n].move ? MOVE_FPS : plan[n].fps) : own.fps(n));
  pack.intro = n => (plan[n] ? 0 : own.intro(n));
  pack.outro = n => (plan[n] ? 0 : own.outro(n));
  pack.dress = (wear, tint) => {
    const s = suits[wear];
    return s ? own.dress(s.wear || pack.wear[0].id, s.colour || tint) : own.dress(wear, tint);
  };
  pack.thing = (n, o) => food[n] || own.thing(n, o);
  const host = {
    plan,
    suits,
    food,
    base,
    /* a drawing with a move on top, for steps that ask for it */
    mixed: (n, move) => {
      const name = `${n}~${move}`;
      if (!plan[name]) {
        const once = ['fall', 'getup'].includes(move);
        plan[name] = { of: n, move, once };
        pack.anims[name] = { name: `${pack.anims[n].name}, ${MOTIONS[move].toLowerCase()}`, group: 'Stand-in', once };
      }
      return name;
    },
  };
  lent.set(pack, host);
  return host;
}

/* takes a thing out of a list without making a new one: others hold on to it */
const drop = (l, x) => {
  const i = l ? l.indexOf(x) : -1;
  if (i >= 0) l.splice(i, 1);
};

/* ---- one plugin ---- */
class Addon {
  constructor(d, store) {
    Object.assign(this, { d, id: d.id, name: d.name, store, on: false, undo: new Map(), last: -1e9, packs: [] });
    this.from = { id: d.id, name: d.name };
    this.pics = Object.assign(Object.create(null), PICS, d.pictures);
    this.moves = new Set((d.animations || []).map(a => a.id));
    this.clothes = new Set((d.outfits || []).map(a => a.id));
  }
  get counts() {
    return Object.fromEntries(
      ['places', 'outfits', 'colours', 'snacks', 'tricks', 'mascots']
        .filter(k => this.d[k]?.length)
        .map(k => [k, this.d[k].length]),
    );
  }
  named(x) {
    return `${this.id}:${x}`;
  }
  /* What the types can't see: pictures that aren't there or are too large, a costume of nothing */
  check(c) {
    const pic = (v, at, [w, h]) => {
      const p = isText(v) ? this.pics[v] : v;
      if (!p) return bad(c, at, `is "${v}", and there is no such picture`);
      if (p.w > w || p.h > h) return bad(c, at, `is ${p.w} by ${p.h}, the largest is ${w} by ${h}`);
      if (!p.px.some(Boolean)) return bad(c, at, 'is empty: nothing is drawn there');
      return p;
    };
    const names = (k, l) => {
      const seen = new Set();
      for (const [i, x] of (l || []).entries()) {
        if (seen.has(x.id)) bad(c, `${k}[${i}].id`, `is "${x.id}", and another one is called that too`);
        seen.add(x.id);
      }
    };
    for (const k of ['places', 'outfits', 'colours', 'snacks', 'animations', 'tricks']) names(k, this.d[k]);
    const sat = (v, on, at, pin) => {
      const o = isText(v) || v?.rows || v?.px ? { picture: v, pin } : v,
        p = pic(o.picture, at, LARGEST[on]);
      return p && { pic: p, pin: o.pin || (on === 'head' ? [(p.w - 1) / 2, p.h - 1] : [(p.w - 1) / 2, 1]) };
    };
    this.wear = (this.d.outfits || []).map((o, i) => {
      const at = `outfits[${i}]`;
      if (o.on === 'full') {
        if (!o.head && !o.neck && !o.tones) bad(c, at, 'is a whole costume, and needs `head`, `neck` or `tones`');
        return { ...o, head: o.head && sat(o.head, 'head', `${at}.head`), neck: o.neck && sat(o.neck, 'neck', `${at}.neck`) };
      }
      if (!o.picture) return bad(c, `${at}.picture`, 'is missing');
      return { ...o, [o.on]: sat(o.picture, o.on, `${at}.picture`, o.pin) };
    });
    this.eats = (this.d.snacks || []).map((x, i) => ({ ...x, pic: pic(x.picture, `snacks[${i}].picture`, LARGEST.snack) }));
    this.films = (this.d.animations || []).map((a, i) => ({
      ...a,
      frames: a.frames.map((x, n) => {
        const p = pic(x, `animations[${i}].frames[${n}]`, LARGEST.frame);
        return p && { ...p, at: a.feet || [p.w / 2, p.h] };
      }),
    }));
    this.acts = (this.d.tricks || []).map((x, i) => ({ ...x, steps: this.known(x.steps, c, `tricks[${i}].steps`) }));
  }
  /* The same steps with the names everything has from now on */
  known(l, c, at) {
    return l.map((x, i) => {
      const y = { ...x },
        here = `${at}[${i}]`;
      if (x.what && this.moves.has(x.what) && (x.do === 'play' || x.do === 'keep')) y.what = this.named(x.what);
      if (x.picture && !this.pics[x.picture]) bad(c, `${here}.picture`, `is "${x.picture}", and there is no such picture`);
      if (x.is?.wears && this.clothes.has(x.is.wears)) y.is = { ...x.is, wears: this.named(x.is.wears) };
      for (const k of ['steps', 'then', 'else']) if (x[k]) y[k] = this.known(x[k], c, `${here}.${k}`);
      if (x.lists) y.lists = x.lists.map((q, n) => this.known(q, c, `${here}.lists[${n}]`));
      return y;
    });
  }
  /* The steps as this mascot plays them */
  play(pack, l) {
    const { mixed } = lend(pack);
    return stage => runner({ id: pack.id, pics: this.pics, mixed, has: n => !!pack.anims[n] })(stage, l);
  }
  /* Everything of it for one mascot. What it gives back takes it out again */
  fit(pack) {
    if (this.undo.has(pack) || !pack.tailor) return;
    const { from } = this,
      host = lend(pack),
      out = [],
      may = x => !x.for || x.for.includes(pack.id),
      flip = (pack.faces || 1) < 0,
      put = (l, x) => {
        l.push(x);
        out.push(() => drop(l, x));
      },
      keep = (x, name) => ({ id: name, name: x.name, from, auto: false, ...(x.rarity && { rarity: x.rarity }) }),
      slot = (on, name) => {
        if (!pack.slots) {
          pack.slots = {};
          out.push(() => delete pack.slots);
        }
        const l = pack.slots;
        if (!l[on]) {
          l[on] = [];
          out.push(() => delete l[on]);
        }
        put(l[on], name);
      },
      sew = (on, name, x) => {
        /* the drawing goes after its name: nobody asks for it any more by then */
        out.push(() => pack.tailor[on](name, null));
        pack.tailor[on](name, sewn(x.pic, x.pin, flip));
        slot(on, name);
      },
      dye = (name, tones) => {
        out.push(() => pack.tailor.colour(name, null));
        pack.tailor.colour(name, tones, dark(tones[1]) ? EYE : undefined);
      };
    for (const x of this.wear.filter(may)) {
      const name = this.named(x.id);
      if (x.on !== 'full') {
        sew(x.on, name, x[x.on]);
        put(pack.wear, keep(x, name));
        continue;
      }
      const parts = ['neck', 'head'].filter(on => x[on]),
        dyed = x.tones && pack.tailor.colour;
      if (!parts.length && !dyed) continue; // nothing of it would be seen on this one
      for (const on of parts) sew(on, `${name}.${on}`, x[on]);
      if (dyed) dye(name, x.tones);
      host.suits[name] = { wear: parts.map(on => `${name}.${on}`).join('+'), colour: dyed && name };
      out.push(() => delete host.suits[name]);
      slot('full', name);
      put(pack.wear, keep(x, name));
    }
    for (const x of pack.tailor.colour ? (this.d.colours || []).filter(may) : []) {
      const name = this.named(x.id);
      dye(name, x.tones);
      put(pack.colours, { ...keep(x, name), swatch: x.tones[1] });
    }
    for (const x of this.eats.filter(may)) {
      const name = this.named(x.id),
        items = !pack.custom && pack.hands?.items,
        own = pack.foods.find(f => f.eat === host.base) || pack.foods[0];
      host.food[name] = x.pic;
      if (items) {
        const { rect, whole: large } = pack.hands,
          { w, h, px } = x.pic;
        items[name] = (d, a, b) => {
          const x0 = Math.round(a) - (w >> 1),
            y0 = Math.round(b) - h + 1,
            draw = () => px.forEach((c, i) => c && rect(d, x0 + (i % w), y0 + Math.floor(i / w), 1, 1, c));
          if (large) large(a, b, draw);
          else draw();
        };
      }
      pack.tailor.food?.(name, x.pic);
      const mine = this.store.save.pets[pack.id];
      if (mine) mine.snacks[name] ??= 0;
      put(pack.foods, { ...keep(x, name), eat: host.base || own.eat, ...(own.skip && { skip: true }) });
      out.push(() => pack.tailor.food?.(name, null));
    }
    for (const x of this.films.filter(may)) {
      const name = this.named(x.id);
      host.plan[name] = {
        fps: x.fps || 8,
        once: !!x.once,
        frames: x.frames.map(p => (flip ? { ...mirrored(p), at: [p.w - p.at[0], p.at[1]] } : p)),
      };
      pack.anims[name] = { name: x.name || x.id, group: this.name, once: !!x.once };
      for (const s of x.moments || []) if (Array.isArray(pack.states[s])) put(pack.states[s], name);
      out.push(() => delete pack.anims[name]);
    }
    for (const x of this.acts.filter(may)) {
      if (!pack.acts) {
        pack.acts = [];
        out.push(() => delete pack.acts);
      }
      put(pack.acts, { id: this.named(x.id), name: x.name, from, play: this.play(pack, x.steps) });
    }
    this.undo.set(pack, out);
    album.clear(); // the same name may have been something else before
  }
  /* The names go first, then everybody changes, and then the drawings go: nobody is left with a hat that isn't there */
  strip(pack) {
    const l = this.undo.get(pack);
    this.undo.delete(pack);
    if (l) for (const fn of l.reverse()) fn();
  }
}

/* ---- all of them ---- */
export function createAddons({ store, places, rules }) {
  const all = [];
  const spots = (x, on) => {
    for (const p of x.d.places || []) {
      const id = x.named(p.id);
      if (on) {
        /* a mistake in somebody else's function is theirs, and the others keep walking */
        const safe = (f, none) => f && (e => attempt(x, () => f(e)) ?? none);
        places.push({ ...p, id, from: x.from, elements: safe(p.elements, []), at: safe(p.at) });
        rules.places.push(id);
        rules.defaults.places ??= [places[0].id];
        if (p.on !== false) rules.defaults.places.push(id);
      } else {
        drop(
          places,
          places.find(q => q.id === id),
        );
        drop(rules.places, id);
        drop(rules.defaults.places, id);
      }
    }
  };
  const attempt = (x, f) => {
    try {
      return f();
    } catch (e) {
      if (!x.told) console.error(`pixel mascots: ${x.name}`, e);
      x.told = true;
      return undefined;
    }
  };
  const bytesOf = async v => (isText(v) ? new Uint8Array(await (await fetch(v)).arrayBuffer()) : v);
  const invite = async x => {
    for (const v of x.d.mascots || []) {
      try {
        const { pack, problems } = await open([{ name: 'guest.mascot', bytes: await bytesOf(v) }], {
          known: store.packs.map(p => p.id),
        });
        if (!x.on || !all.includes(x)) return;
        if (!pack) throw new Error(problems.map(p => `${p.at} ${p.text}`).join('; '));
        if (store.pack(pack.id)) {
          console.warn(`pixel mascots: ${x.name} brings "${pack.id}", and one with that name lives here already`);
          continue;
        }
        pack.from = x.from;
        x.packs.push(pack);
        store.add(pack);
      } catch (e) {
        console.error(`pixel mascots: ${x.name}`, e);
      }
    }
  };
  const start = x => {
    x.on = true;
    spots(x, true);
    for (const p of store.packs) x.fit(p);
    invite(x);
  };
  const stop = x => {
    x.on = false;
    spots(x, false);
    for (const p of x.packs.splice(0)) if (store.pack(p.id) === p) store.remove(p.id, false);
    for (const p of [...x.undo.keys()]) x.strip(p);
  };
  const who = (x, { who: id, asked }) => {
    const w = store.world;
    if (!x.on || !all.includes(x) || !w || w.gone || w.calm(asked)) return null;
    if (!asked && now() - x.last < GAP) return null;
    const l = w.pets.filter(p => (!id || p.id === id) && !p.gone && !p.dead && !p.held && !p.silent);
    return l.length ? { w, l } : null;
  };
  const checked = (type, v) => {
    const c = { problems: [] },
      out = type.check(v, '', c);
    fail(c);
    return out;
  };
  const api = {
    list: all,
    /* the things of the page they keep off */
    avoid: () => all.flatMap(x => (x.on && x.d.avoid && attempt(x, () => [...x.d.avoid()])) || []),
    /* somebody new gets everything there is */
    fit: pack => all.forEach(x => x.on && x.fit(pack)),
    strip: pack => all.forEach(x => x.strip(pack)),
    /* what people have switched off goes, and comes back. True when something changed */
    tune(without) {
      const l = all.filter(x => x.on === without.includes(x.id));
      for (const x of l) (x.on ? stop : start)(x);
      return !!l.length;
    },
    extend(raw) {
      const c = { problems: [] },
        d = DESCRIPTION.check(raw, '', c);
      fail(c);
      if (d.id === 'roof' || all.some(x => x.id === d.id)) throw new Error(`pixelMascots: "${d.id}" is taken already`);
      const x = new Addon(d, store);
      x.check(c);
      fail(c);
      all.push(x);
      store.retune();
      const react = (what, opts = {}) => {
        const o = checked(REACT, opts);
        let l = what;
        if (isText(what)) {
          l = x.acts.find(a => a.id === what)?.steps;
          if (!l) throw new Error(`pixelMascots: there is no trick "${what}"`);
        } else if (what) {
          const p = { problems: [] };
          l = x.known(steps.check(what, 'steps', p) || [], p, 'steps');
          fail(p);
        }
        const free = who(x, o);
        if (!free) return false;
        const { w } = free,
          p = l && one(free.l.filter(q => q.pack.tailor && w.free(q, true))),
          words = w.settings.bubbles && o.text,
          click = o.onClick || false;
        /* nobody has a hand free: whoever is there says it at least */
        if (!p && !words) return false;
        x.last = now();
        if (p) {
          const play = x.play(p.pack, l);
          w.scene(
            stage => {
              if (words) p.say(words, o.onClick || null, 5000);
              return play(stage);
            },
            { lead: p, busy: true },
          );
        } else w.news(one(free.l), words, '', '', click);
        return true;
      };
      return {
        react,
        say: (words, opts = {}) => react(null, { ...opts, text: words }),
        remove: () => {
          if (!all.includes(x)) return;
          const was = x.on;
          x.on = false;
          drop(all, x);
          if (was) stop(x);
          store.retune();
        },
      };
    },
  };
  return api;
}

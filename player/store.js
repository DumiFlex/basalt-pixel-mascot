/* Settings and progress for one page: kept in this browser right away and, when the host has a place for them, there too.

   createMascots({ packs, places, key, defaults, t, line, homeSide, onOpen, onPanel, still, quakes, screens, heard }) gives a store:
     mount(layer)  starts the mascots on an element, returns a function that stops them
     link(remote)  a second place to keep things: { write(kind, value) }; then call receive(kind, value) with what it sends
     still()       says whether to hold still; without it the browser's own setting counts
     onPanel(id, tab)  shows a mascot's panel your own way; return true when you did, otherwise show() runs
     coins, owns(pet, kind, id), priceOf(thing), buy(pet, kind, id)   the purse; kind is 'wear', 'colours' or 'foods'
     award(id)  gives every mascot what its pack has with `reward: id`, for good; true when that was new
     starter   you begin with one mascot of your choice, and the others move in later: met, choose(id), room, next
     cast      more mascots who can't be had here, but may drop by in a scene of somebody else
     line(text)  another language for what is said in bubbles and is written down here or in a pack, in English
     quakes()  the element that shakes when something heavy lands (the setting "shake"). It is told { on, force }: the
               key of the place it came down on, and how hard, from 0 to 1
     screens(), heard()  for a layer over several screens, see world.js
     naps()        for a page that calls store.world.wake() whenever something they stand on moves: then no step is taken while
                   nobody does, see nap.js. Gives how many ms it takes there from asking for a frame to getting one, or false
     glides        false: walking, they are only moved with every new drawing, for a host that fills in the way itself
     version, asks   what runs here, and who is asked for a newer one, for the settings; both are up to the host
     offer(news)  there is a newer version of what they live in: { version, notes, update, key } or null. notes is an address,
               update() starts it, and without a version `key` names it. newer: that, with `hid` when you closed the line about
               it, or null; dismiss() closes it. Off with the setting `updates`, see post.js
     extend(description)  what another plugin brings, see addons.js; gives { react, say, remove }. addons: what there is
     settings, set(change)   save, edit(fn)   open, show(id, tab)   subscribe(fn)   world */
import {
  KINDS,
  MASCOT_PRICE,
  bought,
  cleanSave,
  cleanSettings,
  coinsOf,
  dayOf,
  gifts,
  isAward,
  greet,
  isOn,
  keyOf,
  levelsOf,
  mergeSaves,
  pieces,
  priceOf,
  purse,
  putOn,
  rewards,
  roomAt,
  roomFor,
  wearing,
  quietMode,
} from './rules.js';
import { createAddons } from './addons.js';
import { Sounds } from './sound.js';
import { World } from './world.js';
import { DAY } from './util.js';

const SLOW = 45000,
  same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function createMascots({
  packs,
  places,
  key = 'pixel-mascots',
  defaults = {},
  t,
  line,
  homeSide,
  onOpen,
  onPanel,
  still,
  quakes,
  screens,
  heard,
  naps,
  glides,
  starter = false,
  cast = [],
}) {
  packs = [...packs];
  places = [...places];
  defaults = { ...defaults, ...(defaults.places && { places: [...defaults.places] }) };
  /* the ones people added themselves live here without waiting for room */
  const home = () => packs.filter(p => !p.custom),
    moved = () => home().filter(p => s.met.includes(p.id)).length;
  const ears = new Set(),
    rules = {
      ids: packs.map(p => p.id),
      places: places.map(p => p.id),
      fresh: places.filter(p => p.fresh).map(p => p.id),
      defaults,
    };
  const read = k => {
      try {
        return JSON.parse(localStorage.getItem(`${key}.${k}`));
      } catch {
        return null;
      }
    },
    write = (k, v) => {
      try {
        localStorage.setItem(`${key}.${k}`, JSON.stringify(v));
      } catch {
        /* full or blocked: a linked store still has it */
      }
    };
  let remote = null,
    alone = null, // the voices while there is no world
    soon = 0,
    slow = 0,
    dirty = false;
  const s = {
    packs,
    places,
    open: null,
    tab: 'care',
    offered: null,
    newest: false, // the host has looked, and there is none
    world: null,
    writable: true,
    settings: null,
    save: cleanSave(read('save'), packs),
    subscribe: fn => {
      ears.add(fn);
      return () => ears.delete(fn);
    },
    tell: () => {
      for (const fn of [...ears]) fn();
    },
    /* who has moved in, and whether somebody else may */
    get met() {
      return starter && !s.settings.unlocked
        ? packs.filter(p => p.custom || s.save.met.includes(p.id)).map(p => p.id)
        : rules.ids;
    },
    get room() {
      return moved() < Math.min(home().length, roomFor(s.save));
    },
    /* what somebody new costs right now: nothing when there is room, null when everybody is here */
    get roomPrice() {
      return moved() >= home().length ? null : s.room ? 0 : MASCOT_PRICE;
    },
    get coins() {
      return coinsOf(s.save);
    },
    priceOf,
    owns(id, kind, what) {
      const x = s.pack(id)[kind].find(y => y.id === what);
      return !!x && bought(kind, x, s.save.pets[id], s.settings);
    },
    /* false when it is theirs already, or there are not enough coins */
    buy(id, kind, what) {
      const x = KINDS.includes(kind) && s.pack(id)?.[kind].find(y => y.id === what);
      if (!x || x.reward || !s.writable || s.owns(id, kind, what) || priceOf(x) > s.coins) return false;
      s.edit(v => {
        v.pets[id].bought[keyOf(kind, what)] = priceOf(x);
      });
      s.push();
      return true;
    },
    /* Something you did on this page, once and for good: also for those who move in later or get their reward drawn later.
       One of those on the page shows what it got */
    award(id) {
      if (!isAward(id) || s.save.awards.includes(id)) return false;
      const got = new Map();
      s.edit(v => {
        v.awards.push(id);
        for (const p of packs) got.set(p.id, rewards(p, v.pets[p.id], v.awards));
      });
      s.push();
      const p = s.world?.pets.find(q => got.get(q.id)?.length);
      if (p)
        s.world.news(
          p,
          t('rewardNew', {
            what: got
              .get(p.id)
              .map(x => x.name)
              .join(', '),
          }),
          'looks',
        );
      return [...got.values()].some(l => l.length);
    },
    /* the levels there are, and how many the next one waits for; null when everybody is here */
    get next() {
      return moved() < home().length ? { n: levelsOf(s.save), of: roomAt(Math.max(1, moved())) } : null;
    },
    choose(id) {
      const price = s.roomPrice;
      if (price === null || price > s.coins || s.met.includes(id) || !s.pack(id)) return;
      s.edit(v => {
        if (price) v.purse.rooms[id] = price;
        v.met.push(id);
      });
      s.set({ pets: [...s.settings.pets, id] });
      s.hello(id);
      today();
      s.push();
    },
    set(change) {
      /* one that isn't there yet keeps its place */
      const later = (k, known) => [...(change[k] || s.settings[k]), ...wish[k].filter(id => !known.includes(id))];
      if ('ears' in change) change = { ...change, ownEars: true };
      wish = cleanSettings({ ...wish, ...change, pets: later('pets', rules.ids), places: later('places', rules.places) }, rules);
      write('settings', wish);
      remote?.write('settings', wish);
      fit();
      if (!s.settings.sound) alone?.close();
      if ('sound' in change || 'volume' in change || 'ears' in change) s.world?.sounds.sample();
      /* when the last one goes out its panel stays: that is where they come back in */
      if (s.open && !s.settings.pets.includes(s.open)) s.open = s.settings.pets[0] || s.open;
      s.tell();
    },
    /* What a mascot sounds like, for when somebody picks it. Also works with no mascots on the page */
    hello(id) {
      const w = s.world;
      if (!w)
        alone ||= new Sounds({
          get settings() {
            return s.settings;
          },
          calm: () => quietMode(s.settings) !== 'off',
          pets: [],
          packs,
        });
      (w?.sounds || alone).hello(s.pack(id));
    },
    /* A mascot from a file, made by custom(). One with the same id takes the place of the old one, and keeps its level.
       out: puts it on the page, otherwise it is where it was */
    add(pack, out = false) {
      const old = s.pack(pack.id);
      if (old && !old.custom) return false;
      if (old) lift(pack.id);
      packs.push(pack);
      rules.ids.push(pack.id);
      addons.fit(pack);
      const known = cleanSave(s.save, packs);
      s.save.pets[pack.id] = known.pets[pack.id];
      delete s.save.away[pack.id];
      s.world?.know();
      if (out && !wish.pets.includes(pack.id)) s.set({ pets: [...s.settings.pets, pack.id] });
      else {
        fit();
        s.tell();
      }
      today();
      return true;
    },
    /* it goes, and what it learned waits in case it comes back. gone: it is taken out for good, not only to be replaced */
    remove(id, gone = true) {
      if (!s.pack(id)?.custom) return;
      lift(id);
      if (gone) {
        wish = { ...wish, pets: wish.pets.filter(x => x !== id) };
        write('settings', wish);
        remote?.write('settings', wish);
        s.keep();
      }
      fit();
      if (s.open === id) s.open = s.settings.pets[0] || null;
      s.tell();
    },
    /* one secret, by itself or only when asked for */
    mute(pet, secret, off = true) {
      const k = `${pet}:${secret}`,
        l = s.settings.muted.filter(x => x !== k);
      s.set({ muted: off ? [...l, k] : l });
    },
    /* progress starts over, for one mascot or for all of them; your settings stay */
    restart(id) {
      const blank = cleanSave(null, packs);
      s.edit(v => {
        if (!id) v.away = {};
        if (!id) v.purse = { ...blank.purse, day: v.purse.day, lucky: v.purse.lucky };
        for (const p of packs)
          if (!id || p.id === id)
            v.pets[p.id] = {
              ...blank.pets[p.id],
              name: v.pets[p.id].name,
              again: v.pets[p.id].again + 1,
              bare: dayOf(new Date()),
            };
        for (const k of Object.keys(v.bonds)) if (!id || k.split('|').includes(id)) delete v.bonds[k];
        for (const p of packs) rewards(p, v.pets[p.id], v.awards);
        /* what the others wear was paid with its levels too, so nobody ends up owing anything */
        v.purse.made += Math.max(0, -purse(v));
      });
      for (const p of s.world?.pets || []) if (!id || p.id === id) p.renew();
      if (starter && !id) {
        s.save.met = [];
        s.save.anew++;
        dirty = true;
        fit();
        s.tell();
      }
      s.push();
    },
    reset() {
      const { pets, rival, post } = s.settings;
      s.set({ ...cleanSettings({}, rules), pets, rival, post });
    },
    offer(news) {
      const x = news && { ...news, key: news.version || news.key };
      if (same(x, s.offered) && s.newest === !x) return;
      s.newest = !x;
      s.offered = x;
      s.tell();
    },
    get newer() {
      const x = s.settings.updates ? s.offered : null;
      return x && { ...x, hid: about(x).hid };
    },
    dismiss() {
      s.set({ post: { ...about(s.offered), done: true, hid: true } });
    },
    edit(fn) {
      fn(s.save);
      for (const p of s.world?.pets || []) p.dressUp();
      s.keep();
      s.tell();
    },
    keep() {
      dirty = true;
      soon ||= setTimeout(() => {
        soon = 0;
        write('save', s.save);
        s.tell();
      }, 400);
      slow ||= setTimeout(() => {
        slow = 0;
        s.push();
      }, SLOW);
    },
    push() {
      if (!dirty) return;
      write('save', s.save);
      if (remote) {
        dirty = false;
        remote.write('save', s.save);
      }
    },
    pet: id => s.world?.pets.find(p => p.id === id),
    pack: id => packs.find(p => p.id === id),
    wears: p => wearing(p, s.save.pets[p.id], s.settings),
    nameOf: id => s.save.pets[id].name || s.pack(id).name,
    show(id, tab) {
      s.open = id;
      if (tab) s.tab = tab;
      s.tell();
    },
    /* one piece on or off; a hat and a scarf can go together */
    putOn(id, piece) {
      const p = s.pack(id);
      s.wear(id, putOn(p, s.wears(p), piece));
    },
    isOn: (id, piece) => isOn(s.pack(id), s.wears(s.pack(id)), piece),
    wear(id, wear) {
      s.edit(v => {
        v.pets[id].wear = wear;
      });
      const p = s.pet(id);
      if (p) for (const x of pieces(wear)) s.world.count(p, 'wear:' + x);
    },
    colour(id, colour) {
      s.edit(v => {
        v.pets[id].colour = colour;
      });
      const p = s.pet(id);
      if (p) s.world.count(p, 'colour:' + colour);
    },
    goHome() {
      s.edit(v => {
        for (const p of Object.values(v.pets)) {
          p.at = null;
          p.place = '';
        }
      });
      for (const p of s.world?.pets || [])
        if (!p.held) {
          const f = p.fallback();
          p.go(() => p.jump(f, p.free(p.homeX(f), f)));
        }
    },
    mount(layer) {
      layer.classList.add('pxm-layer');
      alone?.close();
      alone = null;
      const w = (s.world = new World({
        layer,
        packs,
        cast,
        places,
        settings: s.settings,
        save: s.save,
        t,
        line,
        homeSide,
        still,
        onOpen,
        onSave: s.keep,
        onLevel: p => {
          if (starter && s.room) w.news(p, t('room'), 'care');
        },
        onPanel: (id, tab) => {
          if (!onPanel?.(id, tab)) s.show(id, tab);
        },
        quakes,
        screens,
        heard,
        avoid: addons.avoid,
        mail,
        naps,
        glides,
      }));
      today();
      const day = setInterval(today, 600000),
        go = () => {
          if (w.pets.length && w.odds.pause()) dirty = true;
          s.push();
        },
        leave = () => {
          if (document.visibilityState === 'hidden') go();
        };
      addEventListener('storage', other);
      addEventListener('pagehide', go);
      document.addEventListener('visibilitychange', leave);
      s.tell();
      return () => {
        clearInterval(day);
        removeEventListener('storage', other);
        removeEventListener('pagehide', go);
        document.removeEventListener('visibilitychange', leave);
        clearTimeout(soon);
        clearTimeout(slow);
        soon = slow = 0;
        go();
        w.dispose();
        if (s.world === w) s.world = null;
      };
    },
    link(r) {
      remote = r;
    },
    get addons() {
      return addons.list;
    },
    extend: d => addons.extend(d),
    /* another plugin came or went */
    retune() {
      wish = cleanSettings(wish, rules);
      fit();
      s.tell();
    },
    receive(kind, value) {
      if (kind === 'settings') {
        const next = cleanSettings(value, rules);
        if (same(next, wish)) return;
        wish = next;
        write('settings', next);
        fit();
      } else {
        const next = mergeSaves(s.save, value, packs);
        if (same(next, s.save)) return;
        for (const p of packs) s.save.pets[p.id] = next.pets[p.id];
        s.save.met = next.met;
        s.save.awards = next.awards;
        s.save.anew = next.anew;
        s.save.bonds = next.bonds;
        s.save.purse = next.purse;
        if (next.pace) s.save.pace = next.pace;
        s.save.away = next.away;
        fit();
      }
      s.tell();
    },
  };
  /* what you did with the news so far: another version starts anew */
  const about = ({ key: v }) => (s.settings.post?.v === v ? s.settings.post : { v, at: 0, done: false, hid: false });
  const mail = {
    /* it comes for a day, and once unpacked not again */
    due() {
      const x = s.settings.updates && s.writable && s.offered,
        p = x && about(x);
      return x && !p.done && !p.hid && (!p.at || Date.now() - p.at < DAY) ? x : null;
    },
    brought() {
      const p = about(s.offered);
      if (!p.at) s.set({ post: { ...p, at: Date.now() } });
    },
    opened() {
      s.set({ post: { ...about(s.offered), done: true, hid: false } });
    },
  };
  const lift = id => {
    const pack = s.pack(id);
    s.save.away[id] = { ...s.save.pets[id], here: false };
    s.world?.apply({ ...s.settings, pets: s.settings.pets.filter(x => x !== id) });
    packs.splice(packs.indexOf(pack), 1);
    addons.strip(pack);
    rules.ids.splice(rules.ids.indexOf(id), 1);
    delete s.save.pets[id];
    s.world?.know();
  };
  /* the first time they see you on a day: that is worth a coin, and a season that has begun brings its clothes */
  const today = () => {
    const w = s.world,
      date = dayOf(new Date());
    if (!w) return;
    for (const p of w.pets) if (greet(p.own)) w.check(p);
    if (s.settings.unlocked) return;
    for (const id of s.met) {
      const l = gifts(s.pack(id), s.save.pets[id]);
      if (!l.length) continue;
      w.store();
      const p = s.pet(id);
      if (p)
        w.news(
          p,
          t('seasonNew', {
            what:
              l
                .slice(0, 3)
                .map(x => x.name)
                .join(', ') + (l.length > 3 ? ' …' : ''),
          }),
          'looks',
        );
    }
    for (const p of w.pets) p.dressUp();
    if (s.save.purse.day === date || !w.pets.length) return;
    Object.assign(s.save.purse, { day: date, lucky: 0 });
    w.coin(w.pets[Math.floor(Math.random() * w.pets.length)], t('coinToday'));
  };
  /* your settings as they can be right now: only those who live here can be out */
  let wish = cleanSettings(read('settings'), rules);
  const addons = createAddons({ store: s, places, rules });
  const fit = () => {
    if (addons.tune(wish.without)) wish = cleanSettings(wish, rules);
    s.settings = wish;
    const l = wish.places.filter(id => rules.places.includes(id));
    s.settings = {
      ...wish,
      pets: wish.pets.filter(id => s.met.includes(id)),
      places: l.length ? l : rules.places.slice(0, 1),
    };
    s.world?.apply(s.settings);
  };
  fit();
  const other = e => {
    for (const k of ['save', 'settings']) if (e.key === `${key}.${k}` && e.newValue) s.receive(k, read(k));
  };
  return s;
}

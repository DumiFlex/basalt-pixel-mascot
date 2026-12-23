/* Settings and progress for one page: kept in this browser right away and, when the host has a place for them, there too.

   createMascots({ packs, places, key, defaults, t, homeSide, onOpen, onPanel, still, quakes }) gives a store:
     mount(layer)  starts the mascots on an element, returns a function that stops them
     link(remote)  a second place to keep things: { write(kind, value) }; then call receive(kind, value) with what it sends
     still()       says whether to hold still; without it the browser's own setting counts
     onPanel(id, tab)  shows a mascot's panel your own way; return true when you did, otherwise show() runs
     starter   you begin with one mascot of your choice, and the others move in later: met, choose(id), room, next
     quakes()  the element that shakes when something heavy lands (the setting "shake")
     settings, set(change)   save, edit(fn)   open, show(id, tab)   subscribe(fn)   world */
import { cleanSave, cleanSettings, greet, isOn, levelsOf, mergeSaves, pieces, putOn, roomAt, roomFor, wearing } from './rules.js';
import { World } from './world.js';

const SLOW = 45000,
  same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function createMascots({
  packs,
  places,
  key = 'pixel-mascots',
  defaults = {},
  t,
  homeSide,
  onOpen,
  onPanel,
  still,
  quakes,
  starter = false,
}) {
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
    soon = 0,
    slow = 0,
    dirty = false;
  const s = {
    packs,
    places,
    open: null,
    tab: 'care',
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
      return starter && !s.settings.unlocked ? s.save.met : rules.ids;
    },
    get room() {
      return s.met.length < Math.min(packs.length, roomFor(s.save));
    },
    /* the levels there are, and how many the next one waits for; null when everybody is here */
    get next() {
      return s.met.length < packs.length ? { n: levelsOf(s.save), of: roomAt(Math.max(1, s.met.length)) } : null;
    },
    choose(id) {
      if (!s.room || s.met.includes(id) || !s.pack(id)) return;
      s.edit(v => v.met.push(id));
      s.set({ pets: [...s.settings.pets, id] });
      s.push();
    },
    set(change) {
      wish = cleanSettings({ ...wish, pets: s.settings.pets, ...change }, rules);
      write('settings', wish);
      remote?.write('settings', wish);
      fit();
      if (s.open && !s.settings.pets.includes(s.open)) s.open = s.settings.pets[0] || null;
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
        for (const p of packs)
          if (!id || p.id === id) v.pets[p.id] = { ...blank.pets[p.id], name: v.pets[p.id].name, again: v.pets[p.id].again + 1 };
        for (const k of Object.keys(v.bonds)) if (!id || k.split('|').includes(id)) delete v.bonds[k];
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
      s.set({ ...cleanSettings({}, rules), pets: s.settings.pets });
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
      const w = (s.world = new World({
        layer,
        packs,
        places,
        settings: s.settings,
        save: s.save,
        t,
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
      }));
      for (const p of w.pets) if (greet(p.own)) w.check(p);
      const day = setInterval(() => {
          for (const p of w.pets) if (greet(p.own)) w.check(p);
        }, 600000),
        leave = () => {
          if (document.visibilityState === 'hidden') s.push();
        };
      addEventListener('storage', other);
      addEventListener('pagehide', s.push);
      document.addEventListener('visibilitychange', leave);
      s.tell();
      return () => {
        clearInterval(day);
        removeEventListener('storage', other);
        removeEventListener('pagehide', s.push);
        document.removeEventListener('visibilitychange', leave);
        clearTimeout(soon);
        clearTimeout(slow);
        soon = slow = 0;
        s.push();
        w.dispose();
        if (s.world === w) s.world = null;
      };
    },
    link(r) {
      remote = r;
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
        s.save.anew = next.anew;
        s.save.bonds = next.bonds;
        fit();
      }
      s.tell();
    },
  };
  /* your settings as they can be right now: only those who live here can be out */
  let wish = cleanSettings(read('settings'), rules);
  const fit = () => {
    s.settings = wish;
    s.settings = { ...wish, pets: wish.pets.filter(id => s.met.includes(id)) };
    s.world?.apply(s.settings);
  };
  fit();
  const other = e => {
    for (const k of ['save', 'settings']) if (e.key === `${key}.${k}` && e.newValue) s.receive(k, read(k));
  };
  return s;
}

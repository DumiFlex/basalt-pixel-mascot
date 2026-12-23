/* Settings and progress for one page: kept in this browser right away and, when the host has a place for them, there too.

   createMascots({ packs, places, key, defaults, t, homeSide, onOpen, onPanel, still, quakes }) gives a store:
     mount(layer)  starts the mascots on an element, returns a function that stops them
     link(remote)  a second place to keep things: { write(kind, value) }; then call receive(kind, value) with what it sends
     still()       says whether to hold still; without it the browser's own setting counts
     onPanel(id, tab)  shows a mascot's panel your own way; return true when you did, otherwise show() runs
     quakes()  the element that shakes when something heavy lands (the setting "shake")
     settings, set(change)   save, edit(fn)   open, show(id, tab)   subscribe(fn)   world */
import { cleanSave, cleanSettings, greet, mergeSaves, pieces, putOn, wearing } from './rules.js';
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
    settings: cleanSettings(read('settings'), rules),
    save: cleanSave(read('save'), packs),
    subscribe: fn => {
      ears.add(fn);
      return () => ears.delete(fn);
    },
    tell: () => {
      for (const fn of [...ears]) fn();
    },
    set(change) {
      s.settings = cleanSettings({ ...s.settings, ...change }, rules);
      write('settings', s.settings);
      remote?.write('settings', s.settings);
      s.world?.apply(s.settings);
      if (s.open && !s.settings.pets.includes(s.open)) s.open = s.settings.pets[0] || null;
      s.tell();
    },
    /* progress starts over, for one mascot or for all of them; your settings stay */
    restart(id) {
      const blank = cleanSave(null, packs);
      s.edit(v => {
        for (const p of packs)
          if (!id || p.id === id) v.pets[p.id] = { ...blank.pets[p.id], name: v.pets[p.id].name, again: v.pets[p.id].again + 1 };
      });
      for (const p of s.world?.pets || []) if (!id || p.id === id) p.renew();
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
        if (same(next, s.settings)) return;
        s.settings = next;
        write('settings', next);
        s.world?.apply(next);
      } else {
        const next = mergeSaves(s.save, value, packs);
        if (same(next, s.save)) return;
        for (const p of packs) s.save.pets[p.id] = next.pets[p.id];
        for (const p of s.world?.pets || []) p.dressUp();
      }
      s.tell();
    },
  };
  const other = e => {
    for (const k of ['save', 'settings']) if (e.key === `${key}.${k}` && e.newValue) s.receive(k, read(k));
  };
  return s;
}

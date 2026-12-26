/* The page of the desktop app: the player on a layer over all screens, the panel, and what connects them to the desktop. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createMascots, createShelf, css, packs } from '../../player/all.js';
import { lookout } from '../../player/post.js';
import look from '../../plugin/src/style.css';
import font from '../../plugin/src/jersey-10.woff2';
import { createUi } from '../../plugin/src/ui.js';
import { WORDS, say } from '../../plugin/src/words.js';
import { createAsk } from './ask.js';
import { createDesk } from './desk.js';
import { createFocus } from './focus.js';
import { createLife } from './life.js';
import { extra } from './settings.js';
import { timePage } from './time.js';
import { WORDS as MINE } from './words.js';

const { desktop } = window,
  $ = id => document.getElementById(id);
Object.assign(WORDS, MINE);
/* nobody finishes answers here, they keep you company */
for (const p of packs)
  for (const a of p.achievements)
    if (a.id === 'answers-100') Object.assign(a, { name: 'By your side', how: 'Keep you company for 40 hours' });

/* About 60 pictures a second are enough for them, also on a screen that shows 180: every one of them costs something, and
   this app is always open */
const LEAST = 12, // ms, and then the next picture the screen shows
  picture = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = fn => setTimeout(() => picture(fn), LEAST);
window.cancelAnimationFrame = clearTimeout;

async function begin() {
  const kept = await desktop.begin(),
    layer = $('mascots'),
    desk = createDesk({ layer, marks: $('desk') });
  let own = kept.own,
    life = null,
    time = null, // the focus timer and the reminders, see main/timer.js
    locked = false;
  const style = document.createElement('style');
  style.textContent = `@font-face{font-family:'Pixel Mascots';src:url(${font}) format('woff2')}${css}${look}`;
  document.head.prepend(style);

  const store = createMascots({
    packs,
    key: 'pixel-mascots-desktop',
    t: say,
    starter: true,
    places: desk.places,
    screens: desk.screens,
    naps: () => !open && LEAST, // every edge they stand on comes with a message, see 'desk'
    /* nothing to be heard over a film, or while you are away */
    heard: () => !locked && !!desk.now?.at && !desk.now.full,
    /* the real window they came down on, and only when you want it: some scenes ask for it by themselves */
    quakes: ({ on, force }) => {
      const l = store.settings.shake && desk.lineOf(store.world.surface(on)?.el);
      if (l) desktop.say('shake', l.kind === 'windows' ? l.win : l.key.replace(/b$/, ''), force);
      return null;
    },
    defaults: { places: ['floor', 'windows', 'ceiling'], sound: true, panel: 'window' },
  });
  if (kept.settings) store.receive('settings', kept.settings);
  if (kept.save) store.receive('save', kept.save);
  store.link({ write: (kind, value) => desktop.say('keep', kind, JSON.parse(JSON.stringify(value))) });
  const shelf = createShelf({ store, name: 'pixel-mascots-desktop' });

  /* ---- the panel ---- */
  /* You asked for something: when whoever does it is behind the panel, the panel goes, so you can see it */
  const acted = id => {
    const e = document.querySelector('.pxm-panel'),
      r = e?.getBoundingClientRect(),
      b = layer.getBoundingClientRect();
    if (
      r &&
      store.world.pets.some(
        p =>
          (!id || p.id === id) &&
          p.x + b.left + p.half > r.left &&
          p.x + b.left - p.half < r.right &&
          p.y + b.top > r.top &&
          p.y + b.top - p.high < r.bottom,
      )
    )
      store.show(null);
  };
  const ui = createUi(
    React,
    store,
    { box: new Set(), sidebar: new Set() },
    () => {},
    extra({
      own: () => own,
      life: () => life,
      desktop,
      acted,
      page: timePage({ time: () => time, say: (...x) => desktop.say('time', ...x) }),
    }),
  );
  createRoot($('panel')).render(React.createElement(ui.Panel));
  let open = false,
    spot = null; // the screen the panel is on
  /* whoever stands where the panel comes up runs out from behind it, and stays out while it is open */
  let clear = 0;
  const aside = () => {
    clearTimeout(clear);
    const e = document.querySelector('.pxm-panel');
    if (!e) return desk.aside(null);
    const b = layer.getBoundingClientRect(),
      r = e.getBoundingClientRect(),
      gap = 16,
      at = { x0: r.left - b.left - gap, x1: r.right - b.left + gap, y0: r.top - b.top, y1: r.bottom - b.top };
    /* from the panel on, everybody makes room for the next one */
    const run = all => {
      let x = at.x0;
      for (const p of [...(store.world?.pets || [])].sort((a, b) => b.x - a.x)) {
        if (p.held || p.air || p.roof || Math.abs(p.y - at.y1) > 40 || p.x - p.half > at.x1) continue;
        const to = Math.min(p.x, x - p.half);
        x = to - p.half * 0.9;
        if (to < p.x - 4 && (all || !p.busy)) p.go(() => p.walk(to, 'run'));
      }
    };
    run(false);
    /* and then whoever was still busy with something */
    clear = setTimeout(() => {
      run(true);
      clear = setTimeout(() => desk.aside(at), 1800);
    }, 1800);
  };
  const frame = () => {
    const is = !!document.querySelector('.pxm-panel');
    if (is) {
      const p = store.pet(store.open),
        d = desk.now,
        [x, y] = d?.at || [0, 0],
        s = (p && desk.screenAt(p.x, p.y)) || desk.screenAt(x, y);
      const fresh = !open,
        all = `${d?.w} ${d?.h}`;
      if (fresh) desktop.say('panel', true);
      /* it stays where it opened, until the screens themselves are others */
      if (s && (fresh || !spot || spot.all !== all))
        spot = { ...((!fresh && desk.screens().find(q => q.id === spot?.id)) || s), all };
      if (spot)
        Object.assign($('panel').style, {
          left: `${spot.work.x0 - x}px`,
          top: `${spot.work.y0 - y}px`,
          width: `${spot.work.x1 - spot.work.x0}px`,
          height: `${spot.work.y1 - spot.work.y0}px`,
        });
      open = true;
      if (fresh) aside();
    } else if (open) {
      open = false;
      spot = null;
      desktop.say('panel', false);
      aside();
    }
  };
  new MutationObserver(frame).observe($('panel'), { childList: true });
  const show = tab => {
    if (!tab) return store.show(null);
    if (!store.met.length) {
      store.later = false;
      return store.tell();
    }
    return store.show(store.open || store.settings.pets[0] || store.met[0], tab === true ? undefined : tab);
  };

  addEventListener('keydown', e => e.key === 'Tab' && document.documentElement.classList.add('keys'), true);
  addEventListener('pointerdown', () => document.documentElement.classList.remove('keys'), true);

  /* ---- the pointer ---- */
  /* Clicks go through this window until the pointer is on something of ours. While it isn't, the page hears of the pointer
     from the app, and hands that on as if it had come by itself */
  let solid = false,
    at = null,
    down = false;
  const touch = () => {
    if (down || !at) return;
    const e = document.elementFromPoint(at.x, at.y),
      on = !!e && e !== document.documentElement && e !== document.body;
    if (on !== solid) desktop.say('solid', (solid = on));
  };
  addEventListener(
    'pointermove',
    e => {
      if (store.world) store.world.moved = performance.now();
      if (!e.isTrusted) return;
      down = e.buttons > 0; // let go where the page didn't see it
      at = { x: e.clientX, y: e.clientY };
      touch();
    },
    { passive: true },
  );
  addEventListener(
    'pointerdown',
    e => {
      down = true;
      if (e.target.closest?.('.pxm-panel')) desktop.say('type');
    },
    true,
  );
  for (const x of ['pointerup', 'pointercancel'])
    addEventListener(
      x,
      () => {
        down = false;
        setTimeout(touch, 0);
      },
      true,
    );
  /* In a browser the pointer is gone when it leaves the page. Here it is still on the screen, only over something else, and
     nobody would hear of it again before it moves */
  for (const x of ['pointerout', 'blur'])
    addEventListener(x, e =>
      setTimeout(() => {
        if (at && !e.relatedTarget && store.world) store.world.pointer ||= { ...at, down: false, touch: false };
      }),
    );
  setInterval(touch, 100); // somebody walked under a pointer that stands still
  desktop.on('pointer', p => {
    at = p;
    /* on what it is over, so that things say what they are */
    (document.elementFromPoint(p.x, p.y) || document.documentElement).dispatchEvent(
      new PointerEvent('pointermove', { clientX: p.x, clientY: p.y, pointerType: 'mouse', isPrimary: true, bubbles: true }),
    );
    touch();
  });

  /* ---- a newer version ---- */
  store.version = own.version;
  store.asks = 'GitHub';
  const looks = lookout({
    key: 'pixel-mascots-desktop.newest',
    version: own.version,
    wanted: () => store.settings.updates,
    ask: () => desktop.newest(),
    tell: x =>
      store.offer(
        x && {
          version: x.version,
          notes: x.notes,
          word: 'download',
          update() {
            store.show(null);
            window.open(x.file);
          },
        },
      ),
  });
  let told = store.settings.updates;
  store.subscribe(() => {
    if (told !== store.settings.updates && (told = store.settings.updates)) looks.look();
  });

  /* ---- the desktop ---- */
  const ask = createAsk({ desk, store, own: () => own, desktop, say });
  setInterval(() => ask(open), 500);
  desktop.on('freed', () => life?.freed());
  desktop.on('tug', p => life?.tugged(p));
  let playing = false; // it may have started before anybody was here
  const start = () => {
    store.mount(layer);
    shelf.start();
    life = createLife({ store, desk, own: () => own, say, desktop, hush: () => focus.on });
    life.music(playing);
    store.known = true;
    store.tell();
    let was = '';
    setInterval(() => {
      const l = [...new Set(store.world.pets.map(p => desk.under(p)?.win).filter(Boolean))];
      if (was !== (was = l.join())) desktop.say('riding', l);
      /* switched off, and the last one has left */
      if (store.world.empty && !store.world.raf && !open) {
        store.push(); // this page goes, so nothing may still wait to be written down
        desktop.say('rest');
      }
    }, 120);
  };
  desktop.on('desk', d => {
    life?.leaving(d);
    const { moved, fresh } = desk.take(d);
    if (!life) start();
    else {
      life.arrive();
      life.ride(moved);
      life.opened(fresh);
    }
    store.world?.wake();
    if (open) frame();
  });
  desktop.on('idle', s => life?.idle(s));
  desktop.on('music', on => {
    playing = on;
    life?.music(on);
  });
  desktop.on('locked', on => (locked = on));
  desktop.on('own', o => {
    own = o;
    store.tell();
  });
  desktop.on('time', x => {
    time = x;
    store.tell();
  });
  const focus = createFocus({ store, time: () => time, say, desktop });
  desktop.on('news', focus.news);
  desktop.on('panel', show);
  desktop.on('home', () => store.goHome());
  desktop.on('out', on => store.set({ on }));
  window.pixelMascots = {
    store,
    desk,
    focus,
    get life() {
      return life;
    },
  }; // to look inside
  desktop.say('ready');
}
begin();

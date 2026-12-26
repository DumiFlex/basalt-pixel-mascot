/* The mascots without a browser: the player on the page of page.js, for whoever draws it. Knows nothing about OpenCode.

   createStage({ packs, key, kept, all, letters, density, still, places, defaults, ... })
     beat({ width, height, focused })   moves everything on, returns what is to be drawn from the back to the front (view.js)
     point(type, x, y, button)          the pointer: 'move', 'down', 'up', and 'out' when it left
     state(x), moment(kind)             what OpenCode is doing, as the player wants it
     typing()                           something in the message box changed
     letters({ w, h, most })            how much room a letter takes, in pixels
     store                              settings, progress, coins (player/store.js); null before the first beat */
import { cupboard, emit, layer, letters as size, localStorage, point, run, setDensity } from './page.js';
import { createMascots } from '../../player/store.js';
import { Animator } from '../../player/animator.js';
import { say } from '../../plugin/src/words.js';
import { reuse, thrift } from './reuse.js';
import { ROAM } from '../../player/odds.js';
import { scene } from './view.js';

/* Seconds until the next of them sets out for a walk, for all of them together. By themselves everybody waits longer the more
   they are, and here they are all in one narrow place, where it soon looks as if nobody ever walked. Few of them take their
   time: one alone goes a quarter as often as a full house */
const WALKS = { little: 25, some: 5, lots: 3 },
  FULL = 4; // so many are a full house

/* Turns can follow each other without a pause here, so somebody new may be asked for a step before its first animation */
const stepOnce = Animator.prototype.step;
Animator.prototype.step = function (...a) {
  return this.id ? stepOnce.apply(this, a) : 0;
};

export function createStage({ packs, key, kept = {}, letters, density = 2, places, onKeep, ...more }) {
  const seen = { state: '', moments: [] };
  let coming = [],
    stop = null,
    told = null;
  Object.assign(size, letters);
  setDensity(density);
  const start = () => {
    const pets = kept.settings?.pets || [],
      first = { ...kept };
    /* everybody is measured when they come in, and that takes a while: one at a time, so no turn takes too long */
    if (pets.length > 1) {
      first.settings = { ...kept.settings, pets: pets.slice(0, 1) };
      coming = pets.slice(1);
    }
    for (const k of ['save', 'settings']) if (first[k]) localStorage.setItem(`${key}.${k}`, JSON.stringify(first[k]));
    const store = (stage.store = createMascots({
      packs: packs.map(reuse),
      key,
      t: say,
      starter: true,
      places,
      quakes: () => null,
      ...more,
    }));
    cupboard.onWrite = (k, v) => {
      const kind = k.slice(key.length + 1);
      if (coming.length && kind === 'settings') return; // not everybody is in yet
      onKeep?.(kind, v);
    };
    stop = store.mount(layer);
  };
  let calm = 0,
    walkAt = 0,
    walked = null; // who went last
  const walk = world => {
    const t = performance.now(),
      { wander } = world.settings,
      gap = WALKS[wander] * Math.max(1, FULL / world.pets.length);
    if (!gap || t < walkAt) return;
    if (walkAt && !world.still && !world.calm() && !world.together.hush?.open) {
      const free = world.pets.filter(
          p => !p.busy && !p.asleep && p.status === 'idle' && !p.held && !p.air && !p.gone && !world.together.showing(p),
        ),
        fresh = free.filter(p => p !== walked),
        l = fresh.length ? fresh : free;
      if (!l.length) return void (walkAt = t + 1000);
      walked = l[Math.floor(Math.random() * l.length)];
      walked.stroll(ROAM[wander]);
    }
    walkAt = t + gap * (600 + Math.random() * 800);
  };
  const rubbing = new Set(); // their eyes: they are about to wake up
  const stage = {
    store: null,
    /* they are still coming in, which nobody needs to hear */
    get arriving() {
      return performance.now() < calm;
    },
    state(x) {
      told = x;
    },
    moment: kind => seen.moments.push(kind),
    letters: l => Object.assign(size, l),
    /* somebody is there, though not with the pointer over the mascots: as if a key was pressed */
    wake() {
      emit('keydown', { type: 'keydown', isTrusted: true, target: layer });
      const { world } = stage.store || {};
      if (!world || world.mode() !== 'off') return;
      /* also who is only on the way to bed */
      for (const p of world.pets)
        if (p.busy === 'sleep' && !rubbing.has(p)) {
          rubbing.add(p);
          /* not all in the same moment */
          setTimeout(() => {
            rubbing.delete(p);
            if (p.busy === 'sleep' && !p.held && !p.gone) p.go(async () => p.loop(p.idle()));
          }, Math.random() * 2500);
        }
    },
    typing() {
      stage.store?.world?.types('box');
    },
    density: setDensity,
    point(type, x, y, button = 0) {
      if (type === 'out') emit('pointerout', { relatedTarget: null, pointerType: 'mouse' });
      else point(type, x, y, button);
    },
    beat({ width, height, focused = true }) {
      Object.assign(layer.style, { width: `${width}px`, height: `${height}px` });
      if (!stage.store) {
        start();
        calm = performance.now() + 1500;
        return [];
      }
      const { store } = stage,
        { world } = store;
      thrift.turn(world.pets.length);
      layer.focused = focused;
      const s = JSON.stringify(told);
      if (told && s !== seen.state) {
        seen.state = s;
        world.onState(told);
      }
      for (const kind of seen.moments.splice(0)) world.onMoment(kind);
      if (coming.length) calm = performance.now() + 2500;
      else walk(world);
      run();
      if (coming.length) store.set({ pets: [...store.settings.pets, coming.shift()] });
      return scene(performance.now());
    },
    stop() {
      stop?.();
      stop = null;
    },
  };
  return stage;
}

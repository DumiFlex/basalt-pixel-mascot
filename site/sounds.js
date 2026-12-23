/* The sound switch in the corner of the stage. Off until you press it, and remembered like everything else on the page. */
import { Sounds, speaker } from '../dist/pixel-mascots.mjs';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* what: { on(), flip(), subscribe(fn) } */
function toggle(stage, what) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'loud';
  const mark = () => {
    const on = what.on(),
      text = on ? 'Turn sound off' : 'Turn sound on';
    b.classList.toggle('on', on);
    b.ariaLabel = b.title = text;
    b.innerHTML = `<svg viewBox="0 0 14 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${speaker(on)}"/></svg><span>${text}</span>`;
  };
  b.onclick = what.flip;
  what.subscribe(mark);
  mark();
  stage.append(b);
  /* it gives a little shake now and then, until somebody has pressed it */
  if (!still)
    setInterval(() => {
      if (!what.on() && !document.hidden)
        b.animate(
          [0, -4, 4, -3, 2, 0].map(d => ({ transform: `rotate(${d}deg)` })),
          { duration: 420 },
        );
    }, 9000);
}

export const sounds = (stage, mascots) =>
  toggle(stage, {
    on: () => mascots.settings.sound,
    flip: () => mascots.set({ sound: !mascots.settings.sound }),
    subscribe: fn => mascots.subscribe(fn),
  });

/* Cobble's page has a stage of its own, without the player: here it gets the same sounds. */
export function soundsFor(stage, pack, mascot, where) {
  const KEY = 'pixel-mascots-page-cobble-sound',
    settings = { sound: false, volume: 5 };
  try {
    settings.sound = localStorage.getItem(KEY) === '1';
  } catch {
    /* private window: it just forgets */
  }
  let clicked = -1e9,
    typed = -1e9,
    playing = null,
    mark = () => {};
  const pet = {
      id: pack.id,
      pack,
      player: mascot,
      get x() {
        return where();
      },
      get answers() {
        return performance.now() - clicked < 2500;
      },
    },
    world = { settings, layer: stage, packs: [pack], pets: [pet], gone: false, calm: () => performance.now() - typed < 2500 },
    player = new Sounds(world);
  for (const e of ['pointerup', 'click', 'keydown'])
    addEventListener(
      e,
      q => {
        player.touch(q);
        if (e !== 'keydown') clicked = performance.now();
        else if (q.target.matches?.('input')) typed = q.key === 'Enter' ? -1e9 : performance.now();
      },
      { passive: true, capture: true },
    );
  const before = mascot.onframe;
  mascot.onframe = (n, f) => {
    before?.(n, f);
    if (playing !== mascot.t0) {
      playing = mascot.t0;
      player.prepare(pack, mascot.id);
    }
    player.frames(pet, mascot.last - n + 1, mascot.last);
  };
  toggle(stage, {
    on: () => settings.sound,
    flip: () => {
      settings.sound = !settings.sound;
      try {
        localStorage.setItem(KEY, settings.sound ? '1' : '0');
      } catch {
        /* private window: it just forgets */
      }
      if (settings.sound) player.sample();
      else player.close();
      mark();
    },
    subscribe: fn => (mark = fn),
  });
}

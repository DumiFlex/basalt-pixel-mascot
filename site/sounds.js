/* The sound switch in the corner of the stage and the level beside it. Off until you press one of them. Sound and level are
   the same on every page here, and still there the next time. */
import { MAX_VOLUME, speaker } from '../dist/pixel-mascots.mjs';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  KEY = 'pixel-mascots-page.sound';
const read = key => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};
const write = (key, v) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* full or blocked: then it is only for this page */
  }
};

/* Call it with the key of the page's mascots before they are made: they begin with the level of the page you came from */
export const sameLevel = key => {
  const all = read(KEY);
  if (all) write(`${key}.settings`, { ...read(`${key}.settings`), ...all });
  return key;
};

export function sounds(stage, mascots) {
  const make = (tag, props = {}, ...l) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...l);
    return e;
  };
  const now = () => ({ sound: mascots.settings.sound && mascots.settings.volume > 0, volume: mascots.settings.volume }),
    same = (a, b) => a.sound === b.sound && a.volume === b.volume;
  const button = make('button', { type: 'button', className: 'loud' }),
    slider = make('input', { type: 'range', min: 0, max: MAX_VOLUME, ariaLabel: 'Sound level', title: 'Sound level' }),
    bars = make('span', { ariaHidden: 'true' }, ...Array.from({ length: MAX_VOLUME }, () => make('i')));
  let seen = null;
  const mark = () => {
    const v = now();
    if (seen && same(v, seen)) return;
    if (seen || v.sound) write(KEY, v);
    seen = v;
    const text = v.sound ? 'Turn sound off' : 'Turn sound on',
      level = v.sound ? v.volume : 0;
    button.classList.toggle('on', v.sound);
    button.ariaLabel = button.title = text;
    button.innerHTML = `<svg viewBox="0 0 14 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${speaker(v.sound)}"/></svg><span>${text}</span>`;
    slider.value = level;
    slider.setAttribute('aria-valuetext', level ? `${level} of ${MAX_VOLUME}` : 'Off');
    [...bars.children].forEach((b, i) => b.classList.toggle('on', i < level));
  };
  button.onclick = () => {
    const { sound, volume } = now();
    mascots.set({ sound: !sound, volume: volume || MAX_VOLUME / 2 });
  };
  /* All the way down is off. The switch then brings back the level from before you took hold of it */
  let before = 0;
  slider.onpointerdown = slider.onfocus = () => (before = mascots.settings.volume);
  slider.oninput = () => {
    const volume = Number(slider.value);
    mascots.set(volume ? { sound: true, volume } : { sound: false, volume: before || MAX_VOLUME / 2 });
  };
  mascots.subscribe(mark);
  mark();
  /* the level is outermost: the words on the switch change, and it mustn't move under your finger */
  stage.append(make('div', { className: 'sound' }, button, make('div', { className: 'level' }, bars, slider)));
  /* back on a page that was still open somewhere: what you have chosen since, without the sample you get for a change */
  const again = () => {
    const all = read(KEY);
    if (document.hidden || !all || same(all, now())) return;
    mascots.set(all);
    clearTimeout(mascots.world?.sounds.soon);
  };
  addEventListener('pageshow', e => e.persisted && again());
  document.addEventListener('visibilitychange', again);
  /* it gives a little shake now and then, until somebody has pressed it */
  if (!still)
    setInterval(() => {
      if (!now().sound && !document.hidden)
        button.animate(
          [0, -4, 4, -3, 2, 0].map(d => ({ transform: `rotate(${d}deg)` })),
          { duration: 420 },
        );
    }, 9000);
}

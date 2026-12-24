/* The sound switch in the corner of the stage. Off until you press it, and remembered like everything else on the page. */
import { speaker } from '../dist/pixel-mascots.mjs';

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

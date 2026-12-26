/* The little stage at the top of the panel: a landscape that follows the season and DSH's light or dark look, and the
   mascot itself, alive, in whatever it wears or is trying on. */
import { paint } from '../../player/animator.js';
import { isWinter, one } from '../../player/rules.js';

const DOT = 3, // one drawn pixel of the landscape
  GROUND = 12, // how high the ground is, in those
  UNIT = 2; // one drawn pixel of the mascot
const LAND = {
  winter: { far: '#a5d0e4', near: '#7fb8a4', tree: '#3f7f63', cap: '#ffffff', top: '#ffffff', low: '#dcebf5', dots: '#c5dcec' },
  spring: { far: '#a9d6cf', near: '#86c48a', tree: '#4d9a5c', cap: '#f6b9cf', top: '#a4d67a', low: '#8cc466', dots: '#fdf0f5' },
  summer: { far: '#9fd0c9', near: '#6fb36f', tree: '#3c8a4c', cap: '#5aa85c', top: '#93cb62', low: '#7bb851', dots: '#ffe27a' },
  autumn: { far: '#d9c3a8', near: '#c99a5e', tree: '#b4602f', cap: '#e08a3a', top: '#d8b36a', low: '#c79c54', dots: '#b4602f' },
};
const NIGHT = {
  winter: { far: '#2e2856', near: '#251f47', tree: '#173336', cap: '#e4e8ff', top: '#c9d0f2', low: '#aab3df', dots: '#e4e8ff' },
  spring: { far: '#2e2856', near: '#24303f', tree: '#1d4038', cap: '#8d6a94', top: '#3f6a4c', low: '#345a42', dots: '#b9a3cc' },
  summer: { far: '#2e2856', near: '#213245', tree: '#173a34', cap: '#255244', top: '#386447', low: '#2e553d', dots: '#d9cf7a' },
  autumn: { far: '#35284f', near: '#3b2a3f', tree: '#58301f', cap: '#8a5230', top: '#6b5237', low: '#5a442f', dots: '#a5683a' },
};
const seasonOf = d => (isWinter(d) ? 'winter' : ['spring', 'summer', 'autumn'][Math.floor((d.getMonth() - 2) / 3)]);

function landscape(canvas, dark, season) {
  const w = (canvas.width = Math.ceil(canvas.clientWidth / DOT) || 1),
    hi = (canvas.height = Math.ceil(canvas.clientHeight / DOT) || 1),
    c = (dark ? NIGHT : LAND)[season],
    base = hi - GROUND,
    x = canvas.getContext('2d');
  const box = (colour, a, b, wide, tall) => {
    x.fillStyle = colour;
    x.fillRect(Math.round(a), Math.round(b), wide, tall);
  };
  const sky = dark ? ['#1d1a3a', '#251f49', '#2f2858', '#3b3263'] : ['#8ec5ec', '#a3d0ef', '#b9dcf3', '#cfe8f7'];
  sky.forEach((s, i) => box(s, 0, (base * i) / sky.length, w, hi));
  if (dark) {
    for (let i = 0; i < w / 4; i++) box(i % 5 ? '#8d86c9' : '#ffffff', (i * 37) % w, (i * 23) % (base * 0.66), 1, 1);
    const mx = Math.round(w * 0.7);
    for (let j = -5; j <= 5; j++)
      for (let i = -5; i <= 5; i++)
        if (i * i + j * j < 30 && (i - 3) ** 2 + (j + 2) ** 2 > 20) box('#ffe9b0', mx + i, 19 + j, 1, 1);
  } else
    for (const [a, b] of [
      [0.39, 12],
      [0.1, 27],
      [0.8, 24],
    ]) {
      box('#ffffff', w * a, b, 16, 4);
      box('#ffffff', w * a + 4, b - 3, 8, 3);
    }
  const hill = (colour, up, high, long, off) => {
    for (let i = 0; i < w; i++) {
      const y = Math.round(base - up - high * (0.5 + 0.5 * Math.sin((i + off) / long)) - 2 * Math.sin((i + off) / 5));
      box(colour, i, y, 1, hi - y);
    }
  };
  hill(c.far, 9, 8, 17, 4);
  hill(c.near, 2, 7, 11, 60);
  for (const [a, b] of [
    [14, 8],
    [24, 11],
    [w - 16, 9],
  ]) {
    for (let i = 0; i < 9; i++) box(c.tree, a - (i >> 1), base - b + i, 1 + 2 * (i >> 1), 1);
    box(c.cap, a - 1, base - b + 2, 3, 1);
    box(c.cap, a - 3, base - b + 6, 7, 1);
  }
  box(c.top, 0, base, w, GROUND);
  box(c.low, 0, base + 5, w, GROUND);
  for (let i = 0; i < w / 5; i++) box(c.dots, (i * 29) % w, base + 2 + (i % 9), season === 'winter' ? 2 : 1, 1);
}

export function createStage({ React, h, t, cue }) {
  /* DSH says nowhere whether it is dark; the colour of its text does */
  function useDark(ref) {
    const [dark, set] = React.useState(false);
    React.useEffect(() => {
      const dot = document.createElement('canvas');
      dot.width = dot.height = 1;
      const x = dot.getContext('2d', { willReadFrequently: true });
      let later = 0;
      const read = () => {
          if (!ref.current) return;
          x.fillStyle = getComputedStyle(ref.current).color;
          x.fillRect(0, 0, 1, 1);
          const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
          set(r * 0.3 + g * 0.6 + b * 0.1 > 128);
        },
        look = () => {
          clearTimeout(later);
          later = setTimeout(read, 60);
        };
      read();
      const see = new MutationObserver(look),
        media = matchMedia('(prefers-color-scheme: dark)');
      for (const e of [document.documentElement, document.body]) see.observe(e, { attributes: true });
      media.addEventListener('change', look);
      return () => {
        clearTimeout(later);
        see.disconnect();
        media.removeEventListener('change', look);
      };
    }, []);
    return dark;
  }

  function Landscape() {
    const ref = React.useRef(null),
      dark = useDark(ref);
    React.useEffect(() => {
      const draw = () => ref.current && landscape(ref.current, dark, seasonOf(new Date())),
        see = new ResizeObserver(draw);
      see.observe(ref.current);
      draw();
      return () => see.disconnect();
    }, [dark]);
    return h('canvas', { ref, className: 'pxm-land', 'aria-hidden': true });
  }

  /* It idles by itself, and plays what it is asked to in between: cue = { pet, id, opts, n }, where n goes up each time */
  function Actor({ pack, wear, colour }) {
    const ref = React.useRef(null),
      now = React.useRef(null),
      still = React.useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
    const idle = () => {
      const l = pack.states.idle;
      return { id: Math.random() < 0.7 ? l[0] : one(l), f: 0, opts: {} };
    };
    if (now.current?.pack !== pack.id) now.current = { pack: pack.id, seen: cue.n, ...idle() };
    React.useEffect(() => {
      const dress = pack.dress(wear, colour);
      let timer = 0;
      const show = () => {
        const m = now.current,
          own = m.opts.wear ? pack.dress(m.opts.wear, colour) : dress,
          long = pack.total(m.id);
        paint(
          ref.current,
          pack.W,
          pack.H,
          pack.draw(m.id, Math.min(m.f, long - 1), { ...own, ...m.opts, lying: m.opts.skip, cycles: 1 }),
        );
      };
      const step = () => {
        if (!ref.current) return; // it is on its way out
        const m = now.current;
        if (cue.n !== m.seen) {
          m.seen = cue.n;
          if (cue.pet === pack.id && pack.anims[cue.id])
            Object.assign(m, { id: cue.id, opts: cue.opts, f: cue.opts.skip ? pack.intro(cue.id) : 0, asked: true });
          if (still) m.f = Math.floor(pack.total(m.id) * 0.55);
        } else if (still) {
          if (m.asked) Object.assign(m, idle(), { asked: false });
        } else if (!document.hidden && ++m.f >= pack.total(m.id)) Object.assign(m, idle(), { asked: false });
        show();
        timer = setTimeout(step, still ? (m.asked ? 1800 : 400) : 1000 / pack.fps(m.id));
      };
      show();
      timer = setTimeout(step, 1000 / pack.fps(now.current.id));
      return () => clearTimeout(timer);
    }, [pack, wear, colour]);
    /* the canvas is large enough for everything it does; its feet stand in the middle */
    return h('canvas', {
      ref,
      className: 'pxm-pic pxm-actor',
      'aria-hidden': true,
      style: {
        width: pack.W * UNIT,
        height: pack.H * UNIT,
        marginLeft: -pack.feet.x * UNIT,
        bottom: `calc(var(--pxm-ground) - ${(pack.H - pack.feet.y) * UNIT}px)`,
      },
    });
  }

  function Stage({ pack, wear, colour, onPoke, name, children }) {
    return h(
      'div',
      { className: 'pxm-stage' },
      h(
        'div',
        { className: 'pxm-scene' },
        h(Landscape),
        pack && h(Actor, { pack, wear, colour }),
        pack &&
          onPoke &&
          h('button', {
            type: 'button',
            className: 'pxm-poke',
            'aria-label': t('poke', { name }),
            style: { width: (pack.body.w + 8) * UNIT, height: (pack.body.h + 6) * UNIT },
            onClick: onPoke,
          }),
      ),
      children,
    );
  }
  return Stage;
}

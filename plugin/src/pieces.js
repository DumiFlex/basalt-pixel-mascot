/* The small parts every page of the panel is made of. */
import { paint, sharp } from '../../player/animator.js';
import { coinIcon } from '../../player/coin.js';
import { rarityOf } from '../../player/rules.js';

export const CROSS =
  'M0 0h1v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM4 4h1v1H4zM5 5h1v1H5zM6 6h1v1H6zM6 0h1v1H6zM5 1h1v1H5zM4 2h1v1H4zM2 4h1v1H2zM1 5h1v1H1zM0 6h1v1H0z';
export function createPieces({ React, h, t, useStore }) {
  /* k: how large a drawn pixel is; without it, as large as fits into max */
  function Pic({ data, max, k }) {
    const ref = React.useRef(null);
    k ||= Math.max(1, Math.floor((max / Math.max(data.w, data.h)) * 2) / 2);
    React.useEffect(() => {
      paint(ref.current, data.w, data.h, data.px);
      sharp(ref.current, k);
    }, [data, k]);
    return h('canvas', { ref, className: 'pxm-pic', 'aria-hidden': true, style: { width: data.w * k, height: data.h * k } });
  }
  /* a part of one frame, round where the mascot stands (or hangs) */
  const cut = (pack, px, wide, tall, hangs, whole) => {
    let w = Math.min(pack.W, wide),
      hi = Math.min(pack.H, tall),
      feet = hangs ? pack.hang.feet : pack.feet,
      x0 = Math.max(0, Math.min(pack.W - w, Math.round(feet.x - w / 2))),
      y0 = hangs ? feet.y : Math.max(0, feet.y + 2 - hi);
    const out = [];
    /* a tail or a tall hat that sticks out: the picture grows with it */
    if (whole) {
      let [x1, y1] = [x0 + w, y0 + hi];
      px.forEach((on, i) => {
        if (!on) return;
        const x = i % pack.W,
          y = Math.floor(i / pack.W);
        [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
      });
      [w, hi] = [x1 - x0, y1 - y0];
    }
    for (let y = 0; y < hi; y++) for (let x = 0; x < w; x++) out.push(px[(y + y0) * pack.W + x + x0]);
    return { w, h: hi, px: out };
  };
  /* a still of a mascot. pad: how much room there is round its body for hats and wings */
  function Portrait({ pack, anim, wear, colour, size = 64, pad = 22, k, hangs }) {
    const data = React.useMemo(() => {
      const id = anim || (hangs ? pack.hang.states.idle[0] : pack.states.idle[0]),
        f = anim ? Math.floor(pack.total(id) * 0.55) : 0;
      return cut(pack, pack.draw(id, f, pack.dress(wear, colour)), pack.body.w + pad, pack.body.h + pad, hangs, !anim);
    }, [pack, anim, wear, colour, pad, hangs]);
    return h(Pic, { data, max: size, k });
  }
  /* moving, so you see who they are before you choose */
  function Alive({ pack, anim, size }) {
    const [f, set] = React.useState(0),
      id = pack.states[anim]?.[0] || (pack.anims[anim] ? anim : pack.states.idle[0]),
      still = React.useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
    React.useEffect(() => {
      if (still) return undefined;
      const go = setInterval(() => set(n => n + 1), 1000 / pack.fps(id));
      return () => clearInterval(go);
    }, [pack, id]);
    const data = React.useMemo(() => {
      const dress = pack.dress(pack.wear[0].id, pack.colours[0]?.id);
      return cut(pack, pack.draw(id, f % pack.total(id), { ...dress, cycles: 1e6 }), pack.body.w + 34, pack.body.h + 27);
    }, [pack, id, f]);
    return h(Pic, { data, max: size });
  }
  function Thing({ pack, id, max = 36 }) {
    const data = React.useMemo(() => pack.thing(id, 0), [pack, id]);
    return h(Pic, { data, max });
  }

  const Coins = ({ n }) => h('span', { className: 'pxm-price' }, h('img', { src: coinIcon, alt: '', width: 16, height: 16 }), n);
  const Bar = ({ part }) => h('div', { className: 'pxm-bar' }, h('i', { style: { width: `${part * 100}%` } }));
  const rarity = thing => t(`rarity_${rarityOf(thing)}`);

  /* the badge on what another plugin brought */
  const From = ({ x }) => x.from && h('small', { className: 'pxm-from', title: t('fromPlugin', x.from) }, x.from.name);

  /* what you picked, and what you can do with it: at the bottom of the page, or right under where you picked it */
  const Offer = ({ title, sub, foot, children }) =>
    h(
      'div',
      { className: `pxm-offer${foot ? ' pxm-foot' : ''}` },
      h('span', { role: 'status' }, title && h('b', null, title), sub && h('small', null, sub)),
      children && h('div', { className: 'pxm-do' }, children),
    );
  /* buying: says what it costs, or how much is missing */
  function Buy({ n, name, onBuy, word }) {
    const s = useStore(),
      poor = n > s.coins;
    return h(
      'button',
      {
        type: 'button',
        className: 'pxm-go',
        disabled: poor || !s.writable,
        'aria-label': n ? t('buyFor', { name, n }) : undefined,
        onClick: onBuy,
      },
      n ? (poor ? t('short', { n: n - s.coins }) : h(React.Fragment, null, word || t('buy'), h(Coins, { n }))) : word,
    );
  }

  /* Small tabs: they change what you look at, and never what a mascot does. The arrow keys go from one to the next */
  const Kinds = ({ label, list, now, pick, className = '' }) => {
    const ref = React.useRef(null),
      ids = list.map(([id]) => id);
    const keys = e => {
      const i = ids.indexOf(now),
        next = { ArrowRight: ids[i + 1] ?? ids[0], ArrowLeft: ids[i - 1] ?? ids.at(-1), Home: ids[0], End: ids.at(-1) }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      pick(next);
      ref.current.children[ids.indexOf(next)].focus();
    };
    return h(
      'div',
      { ref, className: `pxm-kinds ${className}`, role: 'tablist', 'aria-label': label, onKeyDown: keys },
      list.map(([id, name]) =>
        h(
          'button',
          {
            key: id,
            type: 'button',
            role: 'tab',
            tabIndex: now === id ? 0 : -1,
            'aria-selected': now === id,
            onClick: () => pick(id),
          },
          name,
        ),
      ),
    );
  };

  /* ---- settings ---- */
  const Field = ({ label, help, tall, children }) =>
    h(
      'div',
      { className: `pxm-field${tall ? ' pxm-tall' : ''}` },
      h('span', null, label, help && h('small', null, help)),
      children,
    );
  const Switch = ({ label, name = label, help, on, off, set }) =>
    h(
      'label',
      { className: 'pxm-field' },
      h('span', null, label, help && h('small', null, help)),
      h('input', {
        type: 'checkbox',
        role: 'switch',
        className: 'pxm-switch',
        'aria-label': name,
        disabled: off,
        checked: on,
        onChange: e => set(e.target.checked),
      }),
    );
  /* a few answers side by side, so you see them all */
  const OneOf = ({ label, help, list, now, off, set }) =>
    h(
      Field,
      { label, help, tall: true },
      h(
        'div',
        { className: 'pxm-seg', role: 'group', 'aria-label': label },
        list.map(([id, name]) =>
          h('button', { key: id, type: 'button', disabled: off, 'aria-pressed': now === id, onClick: () => set(id) }, name),
        ),
      ),
    );
  const Slide = ({ label, help, max, now, off, set }) =>
    h(
      Field,
      { label, help },
      h('input', {
        type: 'range',
        'aria-label': label,
        disabled: off,
        min: 0,
        max,
        value: now,
        onChange: e => set(Number(e.target.value)),
      }),
      h('output', null, now),
    );
  /* what a newer version is called, and the buttons that go with it (store.offer) */
  const newer = x => (x.version ? t('newer', { v: x.version }) : t('newerNew'));
  const Notes = ({ x }) =>
    x.notes && h('a', { className: 'pxm-notes', href: x.notes, target: '_blank', rel: 'noreferrer' }, t('whatsNew'));
  const Update = ({ x }) =>
    x.update && h('button', { type: 'button', className: 'pxm-go', onClick: () => x.update() }, t(x.word || 'update'));
  /* the line under the stage, on every page of the panel until you close it */
  function News() {
    const s = useStore(),
      x = s.newer;
    if (!x || x.hid) return null;
    return h(
      'div',
      { className: 'pxm-news', role: 'status' },
      h('span', null, h('b', null, newer(x)), ' ', h(Notes, { x })),
      h(Update, { x }),
      h(
        'button',
        { type: 'button', className: 'pxm-x', 'aria-label': t('dismiss'), title: t('dismiss'), onClick: () => s.dismiss() },
        h(
          'svg',
          { viewBox: '0 0 7 7', width: 10.5, height: 10.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: CROSS }),
        ),
      ),
    );
  }
  return {
    newer,
    Notes,
    Update,
    News,
    Pic,
    Portrait,
    Alive,
    Thing,
    Coins,
    Bar,
    rarity,
    From,
    Offer,
    Buy,
    Kinds,
    Field,
    Switch,
    OneOf,
    Slide,
  };
}

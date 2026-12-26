/* The panel and the settings card. Both read the same store, so they always agree.
     stage.js     the mascot at the top      pages.js     care, outfits and finds
     settings.js  the settings               own.js       mascots people add
     pieces.js    the small parts of all of them */
import { speaker } from '../../player/speaker.js';
import { MAX_LEVEL, MAX_VOLUME, coloured, levelOf, progress, putOn } from '../../player/rules.js';
import { createPages } from './pages.js';
import { CROSS, createPieces } from './pieces.js';
import { createSettings } from './settings.js';
import { createStage } from './stage.js';
import { say } from './words.js';

const MOON = 'M4 0h4v1H7v1H6v2H5v3h1v2h1v1h2v1h2v-1h1v1h-1v1h-1v1H4v-1H2v-1H1V9H0V4h1V2h1V1h2z';
/* a pointer with nothing in its way */
const THROUGH = 'M0 0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H5v1h1v2h1v2H5v-2H4v-2H3v1H2v1H1v1H0z';
/* more(kit): what another host adds to the settings, { extra }: a component for each group that gets one, by its name in
   settings.js.
   `page` is a page of its own, { id, View }, with a tab after the first one. `alone` is for a host without a sidebar, chats or a text box: what is about those isn't there. acted(id) hears that you
   asked a mascot for something, or all of them: the host may want to get the panel out of the way */
export function createUi(React, store, marks, start, more) {
  const h = React.createElement,
    t = say;
  const useStore = () => {
    const [, set] = React.useState(0);
    React.useEffect(() => store.subscribe(() => set(n => n + 1)), []);
    return store;
  };
  /* What the pages share while this window is open: what the mascot on the stage is asked to play, what it is trying on,
     and the small tabs you looked at last */
  const cue = { pet: '', id: '', opts: {}, n: 0 },
    trying = { now: null },
    picked = { looks: '', finds: 'secrets', together: 'games', settings: 'who', sent: false };
  const act = (pack, id, opts = {}) => {
    const l = pack.anims[id] ? [id] : pack.states[id] || [];
    if (l.length) Object.assign(cue, { pet: pack.id, id: l[Math.floor(Math.random() * l.length)], opts, n: cue.n + 1 });
  };
  const turn = x => {
    trying.now = null;
    store.tab = x;
    store.tell();
  };
  const invite = () => {
    Object.assign(picked, { settings: 'who', sent: true });
    turn('settings');
  };

  /* How loud they are. It works while the sound is off too: moving it turns the sound on, and all the way down turns it off.
     The level from before that is kept for the next time */
  const Level = ({ off }) => {
    const s = useStore(),
      { sound, volume } = s.settings,
      before = React.useRef(volume);
    return h('input', {
      type: 'range',
      'aria-label': t('volume'),
      disabled: off,
      min: 0,
      max: MAX_VOLUME,
      value: sound ? volume : 0,
      onPointerDown: () => (before.current = volume || 5),
      onKeyDown: e => e.repeat || (before.current = volume || 5),
      onChange: e => {
        const n = Number(e.target.value);
        s.set(n ? { sound: true, volume: n } : { sound: false, volume: before.current });
      },
    });
  };

  /* the loudspeaker on the stage, with the level under it */
  function Loud() {
    const s = useStore(),
      { sound, volume } = s.settings;
    return h(
      'span',
      { className: 'pxm-sound' },
      h(
        'button',
        {
          type: 'button',
          className: 'pxm-key',
          disabled: !s.writable,
          'aria-pressed': sound,
          'aria-label': t('sSound'),
          title: t(sound ? 'soundOff' : 'soundOn'),
          onClick: () => s.set({ sound: !sound, volume: volume || 5 }),
        },
        h(
          'svg',
          {
            viewBox: sound ? '-0.5 0 14 11' : '0 0 14 11',
            width: 21,
            height: 16.5,
            shapeRendering: 'crispEdges',
            'aria-hidden': true,
          },
          h('path', { fill: 'currentColor', d: speaker(sound) }),
        ),
      ),
      h('span', { className: 'pxm-level' }, h('span', null, h(Level, { off: !s.writable }))),
    );
  }
  const kit = { React, h, t, useStore, cue, act, trying, picked, invite, Level };
  Object.assign(kit, createPieces(kit));
  Object.assign(kit, more?.(kit));
  const TABS = ['care', ...(kit.page ? [kit.page.id] : []), 'looks', 'finds', 'settings'];
  const { Portrait, Coins, Bar, From, Offer, Buy, News } = kit,
    Stage = createStage(kit);

  /* everybody there is: those who live here go in and out, and somebody new can move in */
  function Faces({ sel, setSel, off, first }) {
    const s = useStore();
    return h(
      'div',
      { className: 'pxm-grid', role: 'group', 'aria-label': t('sWho') },
      s.packs.map(p => {
        const met = s.met.includes(p.id),
          here = s.settings.pets.includes(p.id);
        return h(
          'button',
          {
            key: p.id,
            type: 'button',
            className: `pxm-item${met || first ? '' : ' pxm-shop'}`,
            disabled: off,
            'aria-pressed': met ? here : sel === p.id,
            onClick: () => {
              const out = met ? here : sel === p.id && !first;
              /* the last one out switches the light off */
              if (met && here && s.settings.pets.length < 2) s.set({ on: false });
              else if (met) s.set({ pets: here ? s.settings.pets.filter(x => x !== p.id) : [...s.settings.pets, p.id] });
              else setSel(out ? null : p.id);
              if (!out) s.hello(p.id);
            },
          },
          h(From, { x: p }),
          h(Portrait, {
            pack: p,
            wear: met ? s.wears(p) : p.wear[0].id,
            colour: met ? coloured(p, s.save.pets[p.id], s.settings) : p.colours[0]?.id,
            pad: 14,
            size: 72,
            k: p.body.w > 60 || p.body.h > 60 ? undefined : 1,
          }),
          h('span', null, s.nameOf(p.id)),
          !met && s.roomPrice > 0 && h(Coins, { n: s.roomPrice }),
          !met && !first && s.roomPrice === 0 && h('em', null, t('free')),
        );
      }),
    );
  }
  kit.Arrivals = function Arrivals({ off }) {
    const s = useStore(),
      [sel, setSel] = React.useState(null),
      p = s.pack(sel),
      open = p && !s.met.includes(sel),
      price = s.roomPrice;
    return h(
      'div',
      { className: 'pxm-arrivals' },
      h('p', null, price === null ? t('whoHelp') : price ? t('soonerHelp', s.next) : t('moreHelp')),
      h(Faces, { sel, setSel, off }),
      open &&
        h(
          Offer,
          { title: p.name, sub: p.about },
          h(Buy, { n: price, name: p.name, word: t('take', { name: p.name }), onBuy: () => s.choose(sel) }),
        ),
    );
  };
  /* nobody lives here yet: they introduce themselves on the stage */
  function First({ later }) {
    const s = useStore(),
      [sel, setSel] = React.useState(s.packs[0].id),
      p = s.pack(sel) || s.packs[0],
      choose = id => {
        setSel(id);
        act(s.pack(id), 'party');
        s.tell();
      };
    return h(
      'div',
      { className: 'pxm-inside' },
      h(
        Stage,
        { pack: p, wear: p.wear[0].id, colour: p.colours[0]?.id, name: p.name, onPoke: () => (act(p, 'tickle'), s.tell()) },
        h('div', { className: 'pxm-hud' }, h('div', { className: 'pxm-id' }, h('b', { className: 'pxm-name' }, p.name)), h(Loud)),
      ),
      h(
        'div',
        { className: 'pxm-body' },
        h('section', null, h('h3', null, t('first')), h('p', null, t('firstHelp'))),
        h(Faces, { sel: p.id, setSel: choose, off: !s.writable, first: true }),
      ),
      h(
        Offer,
        { foot: true, title: p.name, sub: p.about },
        later && h('button', { type: 'button', onClick: later }, t('later')),
        h(Buy, { n: 0, name: p.name, word: t('take', { name: p.name }), onBuy: () => s.choose(p.id) }),
      ),
    );
  }

  const { Care, Finds, Looks, Till } = createPages(kit),
    Settings = createSettings(kit);

  /* what lies over the stage: who this is, and the switches you want at hand on every page */
  function Hud({ pack, close }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      level = levelOf(own.xp),
      pct = Math.floor(progress(own.xp) * 100),
      { quiet, through } = s.settings;
    return h(
      'div',
      { className: 'pxm-hud' },
      h(
        'div',
        { className: 'pxm-id' },
        h('input', {
          type: 'text',
          className: 'pxm-name',
          'aria-label': t('name'),
          title: t('rename'),
          maxLength: 24,
          spellCheck: false,
          value: own.name,
          placeholder: pack.name,
          onChange: e => {
            const v = e.target.value;
            s.edit(() => {
              own.name = v;
            });
          },
          onKeyDown: e => e.key === 'Enter' && e.target.blur(),
        }),
        h(Bar, { part: progress(own.xp) }),
        h(
          'span',
          { title: level >= MAX_LEVEL ? t('topLevel', { n: level }) : t('levelLine', { n: level, pct }) },
          t('atLevel', { n: level }),
        ),
      ),
      !s.settings.unlocked &&
        h(
          'span',
          { className: 'pxm-purse', title: t('coinsHelp'), role: 'img', 'aria-label': t('coins', { n: s.coins }) },
          h(Coins, { n: s.coins }),
        ),
      h(
        'button',
        {
          type: 'button',
          className: 'pxm-key',
          disabled: !s.writable,
          'aria-pressed': quiet !== 'off',
          'aria-label': t('hush'),
          title: t(quiet === 'off' ? 'hush' : 'unhush'),
          onClick: () => s.set({ quiet: quiet === 'off' ? 'peek' : 'off' }),
        },
        h(
          'svg',
          { viewBox: '0 0 12 13', width: 15, height: 16.25, shapeRendering: 'crispEdges', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: MOON }),
        ),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'pxm-key',
          disabled: !s.writable,
          'aria-pressed': through,
          'aria-label': t('through'),
          title: `${t('through')}\n${t('throughHelp')}`,
          onClick: () => s.set({ through: !through }),
        },
        h(
          'svg',
          { viewBox: '0 0 8 13', width: 10, height: 16.25, shapeRendering: 'crispEdges', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: THROUGH }),
        ),
      ),
      h(Loud),
      close &&
        h(
          'button',
          { type: 'button', className: 'pxm-key', 'aria-label': t('close'), title: t('close'), onClick: close },
          h(
            'svg',
            { viewBox: '0 0 7 7', width: 14, height: 14, shapeRendering: 'crispEdges', 'aria-hidden': true },
            h('path', {
              fill: 'currentColor',
              d: CROSS,
            }),
          ),
        ),
    );
  }

  /* everything about one mascot: itself on the stage, the others, the tabs, and the page. The window and the sidebar both
     show it. */
  function Inside({ id, choose, close }) {
    const s = useStore(),
      tab = s.tab,
      ref = React.useRef(null),
      pack = s.pack(id);
    const keys = e => {
      if (!e.target.dataset.tab || !/^(Arrow(Left|Right)|Home|End)$/.test(e.key)) return;
      e.preventDefault();
      const i = TABS.indexOf(tab),
        at = n => TABS[(n + TABS.length) % TABS.length],
        next = { ArrowRight: at(i + 1), ArrowLeft: at(i - 1), Home: at(0), End: at(-1) }[e.key];
      turn(next);
      ref.current.querySelector(`[data-tab=${next}]`).focus();
    };
    /* all of them are out: the settings are where they come back in */
    if (!pack) return h('div', { className: 'pxm-inside' }, h('div', { className: 'pxm-body' }, h(Settings)));
    const own = s.save.pets[id],
      now = trying.now?.pet === id && tab === 'looks' ? trying.now : null,
      wear = now?.type === 'wear' ? putOn(pack, s.wears(pack), now.x.id) : s.wears(pack),
      colour = now?.type === 'colours' ? now.x.id : coloured(pack, own, s.settings),
      off = !s.settings.on,
      View = off
        ? Settings
        : { care: Care, finds: Finds, looks: Looks, settings: Settings, [kit.page?.id]: kit.page?.View }[tab] || Care;
    return h(
      'div',
      { ref, className: 'pxm-inside', onKeyDown: keys },
      h(
        Stage,
        { pack, wear, colour, name: s.nameOf(id), onPoke: () => (act(pack, 'tickle'), s.tell()) },
        h(Hud, { pack, close }),
      ),
      h(News),
      h(
        'div',
        { className: 'pxm-crew', role: 'group', 'aria-label': t('sWho') },
        s.settings.pets.map(x => {
          const p = s.pack(x);
          return h(
            'button',
            {
              key: x,
              type: 'button',
              className: 'pxm-face',
              'aria-pressed': x === id,
              'aria-label': s.nameOf(x),
              title: s.nameOf(x),
              onClick: () => {
                trying.now = null;
                if (x !== id) {
                  act(p, 'hello');
                  s.hello(x);
                }
                choose(x);
              },
            },
            h(Portrait, {
              pack: p,
              wear: s.wears(p),
              colour: coloured(p, s.save.pets[x], s.settings),
              pad: 6,
              k: Math.min(1, Math.floor((40 / Math.max(p.body.w, p.body.h)) * 4) / 4) || 0.25,
            }),
          );
        }),
        !off &&
          (s.roomPrice !== null || s.settings.pets.length < s.packs.length) &&
          h(
            'button',
            {
              type: 'button',
              className: `pxm-face pxm-new${s.room ? ' pxm-room' : ''}`,
              'aria-label': t(s.room ? 'more' : 'sooner'),
              title: t(s.room ? 'more' : 'sooner'),
              onClick: invite,
            },
            '+',
          ),
      ),
      !off &&
        h(
          'div',
          { role: 'tablist', className: 'pxm-tabs' },
          TABS.map(x =>
            h(
              'button',
              {
                key: x,
                type: 'button',
                role: 'tab',
                'data-tab': x,
                tabIndex: x === tab ? 0 : -1,
                'aria-selected': x === tab,
                onClick: () => turn(x),
              },
              t(x),
            ),
          ),
        ),
      /* another page begins at its top */
      h(
        'div',
        {
          key: tab + (['settings', kit.page?.id].includes(tab) ? '' : id),
          className: 'pxm-body',
          role: 'tabpanel',
          'aria-label': t(tab),
        },
        h(View, { pack }),
      ),
      !off && tab === 'looks' && h(Till, { pack }),
    );
  }

  /* Another plugin has a mascot in the same spot. Asked once, and it takes nothing away from what you are doing */
  function Rival() {
    const s = useStore(),
      ref = React.useRef(null);
    /* above the message box, and above who stands on it */
    React.useEffect(() => {
      const put = () => {
        const box = document.querySelector('[data-composer-card]')?.getBoundingClientRect(),
          e = ref.current.style;
        e.bottom =
          box && box.top > innerHeight / 2
            ? `${Math.round(innerHeight - box.top + 12 + Math.max(0, ...s.world.pets.map(p => p.high)))}px`
            : '';
        e.right = box ? `${Math.round(Math.max(16, innerWidth - box.right))}px` : '';
      };
      put();
      const timer = setInterval(put, 500);
      return () => clearInterval(timer);
    }, []);
    return h(
      'div',
      { ref, className: 'pxm-panel pxm-ui pxm-ask', role: 'region', 'aria-label': t('rivalAsk') },
      h('h3', null, t('rivalAsk')),
      h('p', null, t('rivalWhy')),
      h(
        'div',
        { className: 'pxm-row' },
        h('button', { type: 'button', onClick: () => s.set({ rival: 'keep' }) }, t('rivalKeep')),
        h('button', { type: 'button', className: 'pxm-go', onClick: () => s.rival.turn(false) }, t('rivalOff')),
      ),
    );
  }

  /* the small window */
  function Panel() {
    const s = useStore(),
      ref = React.useRef(null),
      id = s.open;
    React.useEffect(() => {
      if (!id) return undefined;
      const back = document.activeElement;
      ref.current?.querySelector('.pxm-tabs [aria-selected=true]')?.focus();
      return () => {
        trying.now = null;
        if (back?.isConnected) back.focus?.();
      };
    }, [id !== null]);
    const pack = s.pack(id),
      escape = fn => e => {
        if (e.key !== 'Escape') return;
        e.stopPropagation();
        fn();
      };
    /* nobody lives here yet */
    const later = () => {
      s.later = true;
      s.tell();
    };
    if (s.known && !s.docks && !s.met.length && !s.later && s.shelf?.ready !== false && s.room)
      return h(
        'div',
        { className: 'pxm-panel pxm-ui pxm-first', role: 'dialog', 'aria-label': t('first'), onKeyDown: escape(later) },
        h(First, { later }),
      );
    if (!pack) return s.known && s.met.length && s.rival?.ask ? h(Rival) : null;
    return h(
      'div',
      {
        ref,
        className: 'pxm-panel pxm-ui',
        role: 'dialog',
        'aria-label': s.nameOf(id),
        onKeyDown: escape(() => s.show(null)),
      },
      h(Inside, { id, choose: x => s.show(x), close: () => s.show(null) }),
    );
  }

  /* the same as a page of the sidebar */
  function Dock() {
    const s = useStore(),
      list = s.settings.pets,
      choose = x => {
        s.docked = x;
        s.tell();
      };
    /* while this page is open it asks who moves in, and the window doesn't */
    React.useEffect(() => {
      s.docks = (s.docks || 0) + 1;
      s.tell();
      return () => {
        s.docks--;
        s.tell();
      };
    }, []);
    return h(
      'div',
      { className: 'pxm-dock pxm-ui' },
      s.known && !s.met.length ? h(First) : h(Inside, { id: list.includes(s.docked) ? s.docked : list[0], choose }),
    );
  }

  const Card = () => h('div', { className: 'pxm-card pxm-ui' }, h(Settings));
  const Layer = () => {
    const ref = React.useRef(null);
    React.useEffect(() => start(ref.current), []);
    return h('div', { ref, 'data-pixel-mascots': '' });
  };
  const Mark = ({ id }) => {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const m = ref.current;
      marks[id].add(m);
      return () => {
        marks[id].delete(m);
      };
    }, []);
    return h('div', { ref, className: `pxm-mark${id === 'box' ? ' pxm-block' : ''}`, 'aria-hidden': true });
  };
  /* a little face for the sidebar's list of pages */
  const Icon = ({ size = 24 }) =>
    h(
      'svg',
      { width: size, height: size, viewBox: '0 0 12 12', shapeRendering: 'crispEdges', 'aria-hidden': true },
      h('path', { fill: '#7cb85c', d: 'M3 2h6v1h1v1h1v5h-1v1H2V9H1V4h1V3h1z' }),
      h('path', { fill: '#fff', d: 'M3 4h2v3H3zM7 4h2v3H7z' }),
      h('path', { fill: '#23241f', d: 'M4 5h1v2H4zM8 5h1v2H8z' }),
    );
  return { Layer, Mark, Panel, Dock, Icon, Card };
}

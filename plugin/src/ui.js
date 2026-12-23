/* The panel and the settings card. Both read the same store, so they always agree. */
import { paint } from '../../player/animator.js';
import { achievementsOf, secretsOf } from '../../player/book.js';
import {
  CHOICES,
  MAX_HELPERS,
  MAX_LEVEL,
  MAX_THINGS,
  coloured,
  hungry,
  inSeason,
  levelOf,
  progress,
  reached,
} from '../../player/rules.js';
import { say } from './words.js';

const TABS = ['care', 'finds', 'looks', 'settings'];
export function createUi(React, store, marks, start) {
  const h = React.createElement,
    t = say;
  const useStore = () => {
    const [, set] = React.useState(0);
    React.useEffect(() => store.subscribe(() => set(n => n + 1)), []);
    return store;
  };

  function Pic({ data, max }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
      paint(ref.current, data.w, data.h, data.px);
    }, [data]);
    const k = Math.max(1, Math.floor((max / Math.max(data.w, data.h)) * 2) / 2);
    return h('canvas', { ref, className: 'pxm-pic', 'aria-hidden': true, style: { width: data.w * k, height: data.h * k } });
  }

  /* a still of a mascot, cut to its body */
  function Portrait({ pack, anim, wear, colour, size = 64 }) {
    const data = React.useMemo(() => {
      const id = anim || pack.states.idle[0],
        o = pack.dress(wear, colour),
        f = Math.floor(pack.total(id) * 0.55),
        full = pack.draw(id, f, o);
      const w = Math.min(pack.W, pack.body.w + 22),
        tall = Math.min(pack.feet.y + 2, pack.body.h + 22),
        x0 = Math.max(0, Math.min(pack.W - w, Math.round(pack.feet.x - w / 2))),
        y0 = pack.feet.y + 2 - tall,
        px = [];
      for (let y = 0; y < tall; y++) for (let x = 0; x < w; x++) px.push(full[(y + y0) * pack.W + x + x0]);
      return { w, h: tall, px };
    }, [pack, anim, wear, colour]);
    return h(Pic, { data, max: size });
  }

  function Thing({ pack, id }) {
    const data = React.useMemo(() => pack.thing(id, 0), [pack, id]);
    return h(Pic, { data, max: 40 });
  }

  function Care({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      level = levelOf(own.xp),
      pet = s.pet(pack.id),
      hidden = s.world?.mode() === 'hidden',
      free = !!pet && !hidden,
      count = k => own.n[k] || 0;
    return h(
      React.Fragment,
      null,
      h(
        'div',
        { className: 'pxm-who' },
        h(Portrait, { pack, wear: s.wears(pack), colour: coloured(pack, own, s.settings), size: 84 }),
        h(
          'div',
          null,
          h('input', {
            type: 'text',
            'aria-label': t('name'),
            maxLength: 24,
            value: own.name,
            placeholder: pack.name,
            onChange: e => {
              const v = e.target.value;
              s.edit(() => {
                own.name = v;
              });
            },
          }),
          h('div', { className: 'pxm-bar' }, h('i', { style: { width: `${progress(own.xp) * 100}%` } })),
          h(
            'p',
            null,
            level >= MAX_LEVEL
              ? t('topLevel', { n: level })
              : t('levelLine', { n: level, pct: Math.floor(progress(own.xp) * 100) }),
          ),
          h('p', null, t('stats', { fed: count('feed'), played: count('play'), days: own.days || 1 })),
          s.settings.hunger && h('p', null, t(hungry(own, s.settings) ? 'peckish' : 'content')),
        ),
      ),
      hidden && h('p', null, t('hiddenNow')),
      h(
        'section',
        null,
        h('h3', null, t('snacks')),
        h(
          'div',
          { className: 'pxm-grid' },
          pack.foods.map(f => {
            const open = reached(f, own, s.settings),
              n = own.snacks[f.id];
            return h(
              'button',
              {
                key: f.id,
                type: 'button',
                className: `pxm-card${open ? '' : ' pxm-shut'}`,
                disabled: !open || !n || !free,
                onClick: () => {
                  pet.feed(f.id);
                  s.tell();
                },
              },
              h(Thing, { pack, id: f.id }),
              f.name,
              h('small', null, open ? t('left', { n }) : t('atLevel', { n: f.level })),
            );
          }),
        ),
        h('p', { style: { marginTop: 8 } }, t('snacksHelp')),
      ),
      h(
        'section',
        null,
        h('h3', null, t('together')),
        h(
          'div',
          { className: 'pxm-row' },
          h(
            'button',
            {
              type: 'button',
              disabled: !free,
              onClick: () => {
                s.world.ball(pet);
                s.tell();
              },
            },
            t(s.world?.toy ? 'ballAway' : 'playBall'),
          ),
          h('button', { type: 'button', disabled: !free || !s.settings.things, onClick: () => pet.fetch() }, t('bring')),
          h('button', { type: 'button', disabled: !free, onClick: () => pet.trick() }, t('trick')),
          h(
            'button',
            { type: 'button', onClick: () => s.set({ quiet: s.settings.quiet === 'off' ? 'peek' : 'off' }) },
            t(s.settings.quiet === 'off' ? 'hush' : 'unhush'),
          ),
        ),
      ),
    );
  }

  /* what has been found: the secrets, and the achievements with how far along they are */
  function Finds({ pack }) {
    const [part, setPart] = React.useState('secrets'),
      s = useStore(),
      own = s.save.pets[pack.id],
      secrets = secretsOf(pack, own),
      badges = achievementsOf(pack, own),
      pet = s.pet(pack.id),
      free = !!pet && s.world.mode() !== 'hidden',
      count = (l, k) => l.filter(x => x[k]).length;
    const hint = x => (x.locked ? t('atLevel', { n: x.level }) : x.hint);
    const part_ = (id, n, of) =>
      h(
        'button',
        { type: 'button', 'aria-pressed': part === id, onClick: () => setPart(id) },
        t(id),
        h('small', null, t('progressOf', { n, all: of })),
      );
    return h(
      React.Fragment,
      null,
      h(
        'div',
        { className: 'pxm-parts' },
        part_('secrets', count(secrets, 'found'), secrets.length),
        part_('achievements', count(badges, 'got'), badges.length),
      ),
      part === 'secrets'
        ? h(
            'section',
            null,
            h('p', { style: { marginBottom: 10 } }, t('secretsHelp')),
            h(
              'div',
              { className: 'pxm-grid' },
              secrets.map(x =>
                h(
                  'button',
                  {
                    key: x.id,
                    type: 'button',
                    className: `pxm-card${x.found ? '' : ' pxm-shut'}`,
                    disabled: !x.found || !free || !!x.on,
                    'aria-label': x.found ? t('replay', { name: x.name }) : `${t('unknown')} ${hint(x)}`,
                    onClick: () => pet.secret(x.id),
                  },
                  h(Portrait, {
                    pack,
                    anim: x.found && pack.anims[x.id] ? x.id : undefined,
                    wear: x.wear?.[0] || 'plain',
                    size: 60,
                  }),
                  x.found ? x.name : t('unknown'),
                  h('small', null, hint(x)),
                ),
              ),
            ),
          )
        : h(
            'section',
            null,
            h('p', { style: { marginBottom: 10 } }, t('achievementsHelp')),
            h(
              'div',
              { className: 'pxm-list', role: 'list' },
              [...badges]
                .sort((a, b) => b.got - a.got || b.n / b.of - a.n / a.of)
                .map(a =>
                  h(
                    'div',
                    { key: a.id, role: 'listitem', className: `pxm-badge${a.got ? ' pxm-got' : ''}` },
                    h('i', { 'aria-hidden': true }, '\u2713'),
                    h('b', null, a.name),
                    h('span', null, a.got ? t('reached') : t('progressOf', { n: a.n, all: a.of })),
                    h('small', null, a.how),
                    !a.got &&
                      a.of > 1 &&
                      h('div', { className: 'pxm-bar' }, h('i', { style: { width: `${(a.n / a.of) * 100}%` } })),
                  ),
                ),
            ),
          ),
    );
  }

  function Looks({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      worn = s.wears(pack),
      colour = coloured(pack, own, s.settings);
    return h(
      React.Fragment,
      null,
      h(
        'section',
        null,
        h('h3', null, t('wardrobe')),
        h(
          'div',
          { className: 'pxm-grid' },
          pack.wear.map(w => {
            const open = reached(w, own, s.settings) || inSeason(w, s.settings, new Date());
            return h(
              'button',
              {
                key: w.id,
                type: 'button',
                className: `pxm-card${open ? '' : ' pxm-shut'}`,
                disabled: !open,
                'aria-pressed': worn === w.id,
                onClick: () => s.wear(pack.id, w.id),
              },
              h(Portrait, { pack, wear: w.id, colour, size: 60 }),
              w.name,
              !open && h('small', null, t('atLevel', { n: w.level })),
            );
          }),
        ),
      ),
      pack.colours.length > 0 &&
        h(
          'section',
          null,
          h('h3', null, t('colours')),
          h(
            'div',
            { className: 'pxm-row' },
            pack.colours.map(c => {
              const open = reached(c, own, s.settings);
              return h(
                'button',
                {
                  key: c.id,
                  type: 'button',
                  className: 'pxm-dot',
                  disabled: !open,
                  'aria-pressed': colour === c.id,
                  onClick: () => s.colour(pack.id, c.id),
                },
                h('i', { style: { background: c.swatch } }),
                c.name,
                !open && h('small', null, t('atLevel', { n: c.level })),
              );
            }),
          ),
        ),
    );
  }

  const Field = ({ label, help, children }) =>
    h('div', { className: 'pxm-field' }, h('span', null, label, help && h('small', null, help)), children);

  function Settings() {
    const s = useStore(),
      v = s.settings,
      off = !s.writable;
    const pick = (k, label, name = x => t(`${k}_${x}`), help) =>
      h(
        Field,
        { label, help },
        h(
          'select',
          {
            'aria-label': label,
            disabled: off,
            value: String(v[k]),
            onChange: e => s.set({ [k]: CHOICES[k].find(x => String(x) === e.target.value) }),
          },
          CHOICES[k].map(x => h('option', { key: x, value: String(x) }, name(x))),
        ),
      );
    const tick = (k, label, help) =>
      h(
        Field,
        { label, help },
        h('input', {
          type: 'checkbox',
          'aria-label': label,
          disabled: off,
          checked: v[k],
          onChange: e => s.set({ [k]: e.target.checked }),
        }),
      );
    const slide = (k, label, max) =>
      h(
        Field,
        { label },
        h('input', {
          type: 'range',
          'aria-label': label,
          disabled: off,
          min: 0,
          max,
          value: v[k],
          onChange: e => s.set({ [k]: Number(e.target.value) }),
        }),
        h('output', null, v[k]),
      );
    const several = (k, id, on, label, last) =>
      h(
        'label',
        { key: id },
        h('input', {
          type: 'checkbox',
          disabled: off || last,
          checked: on,
          onChange: e => s.set({ [k]: e.target.checked ? [...v[k], id] : v[k].filter(x => x !== id) }),
        }),
        label,
      );
    const minutesOr = x => (x ? t('min', { n: x }) : t('never'));
    const group = (title, ...rows) => h('section', null, h('h3', null, title), h('div', { className: 'pxm-set' }, ...rows));
    return h(
      React.Fragment,
      null,
      group(
        t('sWho'),
        h(
          'div',
          { className: 'pxm-field', style: { justifyContent: 'flex-start', flexWrap: 'wrap' } },
          s.packs.map(p => several('pets', p.id, v.pets.includes(p.id), s.save.pets[p.id].name || p.name)),
        ),
        pick('size', t('size')),
      ),
      group(
        t('sPlace'),
        h('div', null, t('places')),
        h(
          'div',
          { className: 'pxm-field', style: { justifyContent: 'flex-start', flexWrap: 'wrap' } },
          s.places
            .map(p => p.id)
            .map(p => several('places', p, v.places.includes(p), t(`place_${p}`), v.places.length === 1 && v.places[0] === p)),
        ),
        pick('wander', t('wander')),
        pick('side', t('side'), undefined, t('sideHelp')),
        h('div', null, h('button', { type: 'button', onClick: () => s.goHome() }, t('forget'))),
      ),
      group(
        t('sThings'),
        slide('things', t('things'), MAX_THINGS),
        pick('tidy', t('tidy'), minutesOr),
        slide('helpers', t('helpers'), MAX_HELPERS),
        pick('surprises', t('surprisesOften')),
      ),
      group(
        t('sQuiet'),
        pick('quiet', t('quiet')),
        tick('quietTyping', t('quietTyping')),
        h(
          Field,
          { label: t('quietHours'), help: t('quietHoursHelp') },
          ...['quietFrom', 'quietTo'].map(k =>
            h('input', {
              key: k,
              type: 'time',
              disabled: off,
              'aria-label': `${t('quietHours')}: ${t(k === 'quietFrom' ? 'from' : 'to')}`,
              value: v[k],
              onChange: e => s.set({ [k]: e.target.value }),
            }),
          ),
        ),
      ),
      group(
        t('sLook'),
        tick('bubbles', t('bubbles')),
        tick('eyes', t('eyes')),
        tick('through', t('through'), t('throughHelp')),
        tick('season', t('season')),
        tick('snacks', t('earn')),
        tick('hunger', t('hunger')),
        tick('unlocked', t('unlocked')),
        pick('sleep', t('sleep'), minutesOr),
      ),
      h('div', null, h('button', { type: 'button', disabled: off, onClick: () => s.reset() }, t('reset'))),
    );
  }

  function Panel() {
    const s = useStore(),
      tab = s.tab,
      setTab = x => s.show(s.open, x),
      ref = React.useRef(null),
      id = s.open;
    React.useEffect(() => {
      if (!id) return undefined;
      const back = document.activeElement;
      ref.current?.querySelector('[role=tab][aria-selected=true]')?.focus();
      return () => back?.isConnected && back.focus?.();
    }, [id !== null]);
    const pack = s.packs.find(p => p.id === id);
    if (!pack) return null;
    const View = { care: Care, finds: Finds, looks: Looks, settings: Settings }[tab];
    const keys = e => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        s.show(null);
      } else if (e.target.getAttribute('role') === 'tab' && /^Arrow(Left|Right)$/.test(e.key)) {
        const next = TABS[(TABS.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
        setTab(next);
        ref.current.querySelector(`[data-tab=${next}]`).focus();
      }
    };
    return h(
      'div',
      { ref, className: 'pxm-panel pxm-ui', role: 'dialog', 'aria-label': pack.name, onKeyDown: keys },
      h(
        'div',
        { className: 'pxm-head' },
        h(
          'div',
          { role: 'tablist', className: 'pxm-row' },
          TABS.map(x =>
            h(
              'button',
              {
                key: x,
                type: 'button',
                role: 'tab',
                'data-tab': x,
                className: 'pxm-tab',
                tabIndex: x === tab ? 0 : -1,
                'aria-selected': x === tab,
                onClick: () => setTab(x),
              },
              t(x),
            ),
          ),
        ),
        h('button', { type: 'button', className: 'pxm-x', 'aria-label': t('close'), onClick: () => s.show(null) }, '\u00d7'),
      ),
      h(
        'div',
        { className: 'pxm-body', role: 'tabpanel' },
        tab !== 'settings' &&
          s.settings.pets.length > 1 &&
          h(
            'div',
            { className: 'pxm-row' },
            s.settings.pets.map(x =>
              h(
                'button',
                { key: x, type: 'button', 'aria-pressed': x === id, onClick: () => s.show(x) },
                s.save.pets[x].name || s.packs.find(p => p.id === x).name,
              ),
            ),
          ),
        h(View, { pack }),
      ),
    );
  }

  const Card = () =>
    h('div', { className: 'pxm-ui', style: { display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 } }, h(Settings));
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
  return { Layer, Mark, Panel, Card };
}

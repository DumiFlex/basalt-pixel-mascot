/* The settings: what you can see on top, everything else in groups that say how it is set right now. */
import { CHOICES, MAX_HELPERS, MAX_THINGS } from '../../player/rules.js';
import { unitOf } from '../../player/util.js';
import { createOwn } from './own.js';

const CREDITS = 'https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md';
/* as they are on this screen beside each other, only smaller */
const sizeIn = x => (unitOf(x) / unitOf('huge')) * 1.5;
export function createSettings(kit) {
  const { React, h, t, useStore, Portrait, Arrivals, Field, Switch, OneOf, Slide, Level, Extra, groups } = kit,
    Own = createOwn(kit);

  /* The window, small. Each place is where it is in DSH, and somebody who can get there sits on it */
  function Map({ off }) {
    const s = useStore(),
      on = s.settings.places,
      here = s.settings.pets.map(id => s.pack(id)),
      left = [...here];
    const sits = {};
    /* the difficult places choose first */
    for (const id of ['ceiling', 'cards', 'chat', 'windows', 'panel', 'box', 'sidebar', 'floor']) {
      if (!on.includes(id)) continue;
      const i = left.findIndex(p => (id === 'ceiling' ? p.hang : ['chat', 'cards'].includes(id) ? p.moves.fly : true));
      if (i >= 0) sits[id] = left.splice(i, 1)[0];
    }
    return h(
      'div',
      { className: 'pxm-map', role: 'group', 'aria-label': t('places') },
      h('i', { className: 'pxm-map-side' }),
      s.places.map(({ id }) => {
        const p = sits[id],
          last = on.length === 1 && on[0] === id;
        return h(
          'button',
          {
            key: id,
            type: 'button',
            className: `pxm-at-${id}`,
            disabled: off,
            'aria-disabled': last || undefined,
            'aria-label': t(`place_${id}`),
            'aria-pressed': on.includes(id),
            title: last ? t('lastPlace') : t(`place_${id}`),
            onClick: () => !last && s.set({ places: on.includes(id) ? on.filter(x => x !== id) : [...on, id] }),
          },
          p &&
            h(Portrait, {
              pack: p,
              wear: s.wears(p),
              colour: s.save.pets[p.id].colour,
              pad: 10,
              k: 0.75,
              hangs: id === 'ceiling',
            }),
          h('span', null, t(`map_${id}`)),
        );
      }),
    );
  }

  /* progress from the beginning, for one mascot or all of them, after a second click */
  function Again({ off }) {
    const s = useStore(),
      [ask, setAsk] = React.useState(null),
      name = id => (id === 'all' ? t('againAll') : s.nameOf(id));
    return h(
      Field,
      { label: t('sAgain'), help: t('againHelp'), tall: true },
      ask
        ? h(
            'div',
            { className: 'pxm-sure', role: 'alertdialog', 'aria-label': t('sAgain') },
            h('b', null, t(ask === 'all' ? 'againSureAll' : 'againSure', { name: name(ask) })),
            h(
              'div',
              { className: 'pxm-row' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'pxm-risk',
                  onClick: () => {
                    s.restart(ask === 'all' ? undefined : ask);
                    setAsk(null);
                  },
                },
                t('againYes'),
              ),
              h('button', { type: 'button', autoFocus: true, onClick: () => setAsk(null) }, t('againNo')),
            ),
          )
        : h(
            'div',
            { className: 'pxm-row' },
            [...s.packs.filter(p => s.met.includes(p.id)).map(p => p.id), 'all'].map(id =>
              h('button', { key: id, type: 'button', disabled: off, onClick: () => setAsk(id) }, name(id)),
            ),
          ),
    );
  }

  function Group({ id, title, sum, children }) {
    const ref = React.useRef(null);
    useStore();
    /* somebody sent you here */
    React.useEffect(() => {
      if (groups.goto !== id) return;
      groups.goto = null;
      ref.current.scrollIntoView({ block: 'start' });
      ref.current.firstChild.focus({ preventScroll: true });
    });
    return h(
      'details',
      {
        ref,
        className: 'pxm-group',
        open: groups.open.has(id),
        onToggle: e => {
          if (e.target === e.currentTarget) groups.open[e.target.open ? 'add' : 'delete'](id);
        },
      },
      h('summary', null, h('b', null, title), sum && h('small', null, sum)),
      h('div', { className: 'pxm-set' }, children),
    );
  }

  return function Settings({ pack }) {
    const s = useStore(),
      v = s.settings,
      off = !s.writable,
      model = pack || s.pack(v.pets[0]) || s.packs[0],
      own = s.packs.filter(p => p.custom).length;
    const pick = (k, label, name = x => t(`${k}_${x}`), help) =>
      h(OneOf, { label, help, off, now: v[k], list: CHOICES[k].map(x => [x, name(x)]), set: x => s.set({ [k]: x }) });
    const tick = (k, label, help) => h(Switch, { label, help, off, on: v[k], set: x => s.set({ [k]: x }) });
    const slide = (k, label, max, help) => h(Slide, { label, help, off, max, now: v[k], set: x => s.set({ [k]: x }) });
    const minutesOr = x => (x ? t('min', { n: x }) : t('never'));
    return h(
      React.Fragment,
      null,
      h(
        'section',
        null,
        h('h3', null, t('size')),
        h(
          'div',
          { className: 'pxm-sizes', role: 'group', 'aria-label': t('size') },
          CHOICES.size.map(x =>
            h(
              'button',
              {
                key: x,
                type: 'button',
                className: 'pxm-item',
                disabled: off,
                'aria-pressed': v.size === x,
                onClick: () => s.set({ size: x }),
              },
              h(Portrait, { pack: model, wear: s.wears(model), colour: s.save.pets[model.id].colour, pad: 10, k: sizeIn(x) }),
              t(`size_${x}`),
            ),
          ),
        ),
      ),
      h('section', null, h('h3', null, t('places')), h('p', null, t('placesHelp')), h(Map, { off })),
      h(
        'div',
        { className: 'pxm-groups' },
        h(
          Group,
          { id: 'who', title: t('sWho'), sum: t('sumWho', { n: v.pets.length, all: s.packs.length }) },
          h(Arrivals, { off }),
        ),
        Extra && h(Extra, { Group, off }),
        h(Group, { id: 'own', title: t('sOwn'), sum: own ? String(own) : t('sumOwn') }, h(Own, { off })),
        h(
          Group,
          { id: 'move', title: t('sPlace'), sum: t('sumMove', { much: t(`wander_${v.wander}`).toLowerCase() }) },
          pick('wander', t('wander')),
          pick('side', t('side'), undefined, t('sideHelp')),
          h(
            Field,
            { label: t('forget'), help: t('forgetHelp') },
            h('button', { type: 'button', onClick: () => s.goHome() }, t('forgetDo')),
          ),
        ),
        h(
          Group,
          { id: 'does', title: t('sLook'), sum: t('sumLook', { often: t(`surprises_${v.surprises}`).toLowerCase() }) },
          pick('surprises', t('surprisesOften')),
          slide('things', t('things'), MAX_THINGS, t('thingsHelp')),
          pick('tidy', t('tidy'), minutesOr),
          !kit.alone && slide('helpers', t('helpers'), MAX_HELPERS),
          pick('sleep', t('sleep'), minutesOr),
          tick('bubbles', t('bubbles')),
          tick('eyes', t('eyes')),
          tick('through', t('through'), t('throughHelp')),
          tick('shake', t('shake'), t('shakeHelp')),
          s.rival?.here && h(Switch, { label: t('rival'), help: t('rivalHelp'), off, on: s.rival.on, set: x => s.rival.turn(x) }),
        ),
        h(
          Group,
          {
            id: 'calm',
            title: t('sQuiet'),
            sum: t('sumQuiet', {
              quiet: t(`quiet_${v.quiet}`).toLowerCase(),
              sound: v.sound && v.volume ? v.volume : t('quiet_off').toLowerCase(),
            }),
          },
          h(Field, { label: t('sound'), help: t('soundHelp') }, h(Level, { off }), h('output', null, v.sound ? v.volume : 0)),
          pick('ears', t('ears'), undefined, t('earsHelp')),
          pick('quiet', t('quiet')),
          !kit.alone && tick('quietTyping', t('quietTyping')),
          h(
            Field,
            { label: t('quietHours'), help: t('quietHoursHelp'), tall: true },
            h(
              'div',
              { className: 'pxm-row' },
              ['quietFrom', 'quietTo'].map(k =>
                h(
                  'label',
                  { key: k, className: 'pxm-time' },
                  t(k === 'quietFrom' ? 'from' : 'to'),
                  h('input', {
                    type: 'time',
                    disabled: off,
                    'aria-label': `${t('quietHours')}: ${t(k === 'quietFrom' ? 'from' : 'to')}`,
                    value: v[k],
                    onChange: e => s.set({ [k]: e.target.value }),
                  }),
                ),
              ),
            ),
          ),
        ),
        h(
          Group,
          { id: 'game', title: t('sGame'), sum: t(v.unlocked ? 'sumOpen' : 'sumEarn') },
          tick('season', t('season')),
          tick('snacks', t('earn')),
          tick('hunger', t('hunger')),
          tick('unlocked', t('unlocked'), t('unlockedHelp')),
        ),
        h(
          Group,
          { id: 'panel', title: t('sPanel'), sum: !kit.alone && t(`panel_${v.panel}`) },
          !kit.alone && pick('panel', t('panel'), undefined, t('panelHelp')),
          h(
            Field,
            { label: t('reset'), help: t('resetHelp') },
            h('button', { type: 'button', disabled: off, onClick: () => s.reset() }, t('resetDo')),
          ),
          h(Again, { off }),
        ),
        h(
          Group,
          { id: 'credits', title: t('sCredits') },
          ...s.packs.map(
            p =>
              (p.basedOn || p.inspiredBy) &&
              h(
                'p',
                { key: p.id },
                [
                  p.basedOn && t('basedOn', { name: p.name, ...p.basedOn }),
                  p.inspiredBy && t('inspiredBy', { name: p.name, what: p.inspiredBy }),
                ]
                  .filter(Boolean)
                  .join(' '),
              ),
          ),
          h('p', null, t('credits'), ' ', h('a', { href: CREDITS, target: '_blank', rel: 'noreferrer' }, t('creditsAll'))),
        ),
      ),
    );
  };
}

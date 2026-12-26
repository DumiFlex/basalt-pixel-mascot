/* The settings, in six small tabs. */
import { CHOICES, MAX_HELPERS, MAX_THINGS } from '../../player/rules.js';
import { unitOf } from '../../player/util.js';
import { createOwn } from './own.js';
import { TIPS } from './tips.js';

const CREDITS = 'https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md';
/* as they are on this screen beside each other, only smaller */
const sizeIn = x => (unitOf(x) / unitOf('huge')) * 1.5;
export function createSettings(kit) {
  const {
      React,
      h,
      t,
      useStore,
      Portrait,
      From,
      Arrivals,
      Field,
      Kinds,
      Switch,
      OneOf,
      Slide,
      Level,
      picked,
      newer,
      Notes,
      Update,
      extra = {},
    } = kit,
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
      s.places
        .filter(p => !p.from)
        .map(({ id }) => {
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

  /* places of other plugins aren't on the map: they can be anywhere */
  const guests = (s, off) =>
    s.places
      .filter(p => p.from)
      .map(({ id, name, from }) => {
        const on = s.settings.places,
          last = on.length === 1 && on[0] === id;
        return h(Switch, {
          key: id,
          label: h(React.Fragment, null, name, h(From, { x: { from } })),
          name,
          help: last && t('lastPlace'),
          off: off || last,
          on: on.includes(id),
          set: x => s.set({ places: x ? [...on, id] : on.filter(y => y !== id) }),
        });
      });
  /* and a switch for each of them: off, and nothing of it is there */
  const others = (s, off) =>
    s.addons.length > 0 &&
    h(
      Field,
      { label: t('addons'), help: t('addonsHelp'), tall: true },
      h(
        'div',
        { className: 'pxm-addons' },
        s.addons.map(({ id, name, counts }) => {
          const list = Object.keys(counts).map(k => t(`brings_${k}`)),
            { without } = s.settings;
          return h(Switch, {
            key: id,
            label: name,
            help: list.length ? t('ownExtras', { list: list.join(', ') }) : t('addonTells'),
            off,
            on: !without.includes(id),
            set: x => s.set({ without: x ? without.filter(y => y !== id) : [...without, id] }),
          });
        }),
      ),
    );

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

  return function Settings({ pack }) {
    const s = useStore(),
      v = s.settings,
      off = !s.writable,
      model = pack || s.pack(v.pets[0]) || s.packs[0],
      ref = React.useRef(null);
    /* somebody sent you here */
    React.useEffect(() => {
      if (!picked.sent) return;
      picked.sent = false;
      ref.current.querySelector('[aria-selected=true]')?.focus({ preventScroll: true });
    });
    const pick = (k, label, name = x => t(`${k}_${x}`), help) =>
      h(OneOf, { label, help, off, now: v[k], list: CHOICES[k].map(x => [x, name(x)]), set: x => s.set({ [k]: x }) });
    const tick = (k, label, help) => h(Switch, { label, help, off, on: v[k], set: x => s.set({ [k]: x }) });
    const slide = (k, label, max, help) => h(Slide, { label, help, off, max, now: v[k], set: x => s.set({ [k]: x }) });
    const minutesOr = x => (x ? t('min', { n: x }) : t('never'));
    const sizes = () =>
      h(
        Field,
        { label: t('size'), tall: true },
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
      );
    const hours = () =>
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
      );
    const based = () =>
      s.packs
        .filter(p => p.basedOn || p.inspiredBy)
        .map(p =>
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
        );
    /* The same groups in the same order in every version, and what only one of them has comes last in its group, so nothing
       else moves (docs/panel.md) */
    const GROUPS = {
      who: () => [
        tick('on', t('on'), t('onHelp')),
        h(Field, { label: t('sWho'), tall: true }, h(Arrivals, { off })),
        sizes(),
        tick('season', t('season')),
        s.shelf && h(Field, { label: t('sOwn'), tall: true }, h(Own, { off })),
        others(s, off),
      ],
      where: () => [
        h(Field, { label: t('places'), help: t('placesHelp'), tall: true }, h(Map, { off })),
        ...guests(s, off),
        pick('wander', t('wander')),
        pick('side', t('side'), undefined, t('sideHelp')),
        h(
          Field,
          { label: t('forget'), help: t('forgetHelp') },
          h('button', { type: 'button', onClick: () => s.goHome() }, t('forgetDo')),
        ),
      ],
      does: () => [
        pick('surprises', t('surprisesOften')),
        slide('things', t('things'), MAX_THINGS, t('thingsHelp')),
        pick('tidy', t('tidy'), minutesOr),
        pick('sleep', t('sleep'), minutesOr),
        tick('hunger', t('hunger')),
        tick('bubbles', t('bubbles')),
        tick('eyes', t('eyes')),
        tick('shake', t('shake'), t('shakeHelp')),
        !kit.alone && slide('helpers', t('helpers'), MAX_HELPERS),
        s.rival?.here && h(Switch, { label: t('rival'), help: t('rivalHelp'), off, on: s.rival.on, set: x => s.rival.turn(x) }),
      ],
      sound: () => [
        h(Field, { label: t('sound'), help: t('soundHelp') }, h(Level, { off }), h('output', null, v.sound ? v.volume : 0)),
        pick('ears', t('ears'), undefined, t('earsHelp')),
        pick('quiet', t('quiet')),
        hours(),
        !kit.alone && tick('quietTyping', t('quietTyping')),
      ],
      progress: () => [tick('unlocked', t('unlocked'), t('unlockedHelp')), tick('snacks', t('earn'))],
      app: () => [!kit.alone && pick('panel', t('panel'), undefined, t('panelHelp'))],
    };
    const now = picked.settings,
      More = extra[now];
    const turn = id => {
      picked.settings = id;
      s.tell();
      /* another group begins at its top */
      const page = ref.current.closest('.pxm-body');
      if (page) page.scrollTop = 0;
    };
    if (!v.on)
      return h('div', { ref, className: 'pxm-settings' }, h('div', { className: 'pxm-set' }, tick('on', t('on'), t('away'))));
    return h(
      'div',
      { ref, className: 'pxm-settings' },
      h(Kinds, {
        className: 'pxm-top',
        label: t('settings'),
        list: Object.keys(GROUPS).map(id => [id, t(`group_${id}`)]),
        now,
        pick: turn,
      }),
      h(
        'div',
        { key: now, className: 'pxm-set', role: 'tabpanel', 'aria-label': t(`group_${now}`) },
        ...GROUPS[now](),
        More && h(More, { off }),
        /* what can't be undone is always at the end */
        now === 'progress' && h(Again, { off }),
        now === 'app' &&
          h(
            React.Fragment,
            null,
            /* the same switches and buttons as the line under the stage, which may be closed */
            s.version &&
              h(
                Field,
                {
                  label: t('version', { v: s.version }),
                  help: s.newer
                    ? h(React.Fragment, null, newer(s.newer), ' ', h(Notes, { x: s.newer }))
                    : s.newest && t('newest'),
                },
                s.newer && h(Update, { x: s.newer }),
              ),
            s.asks && tick('updates', t('updates'), t('updatesHelp', { who: s.asks })),
            h(
              Field,
              { label: t('reset'), help: t('resetHelp') },
              h('button', { type: 'button', disabled: off, onClick: () => s.reset() }, t('resetDo')),
            ),
            h(
              Field,
              { label: t('sTips'), help: t('tipsHelp'), tall: true },
              h(
                'div',
                { className: 'pxm-tips' },
                TIPS.map(x => h('a', { key: x.id, href: x.url, target: '_blank', rel: 'noreferrer' }, x.name)),
              ),
            ),
            h(
              Field,
              { label: t('sCredits'), tall: true },
              h(
                'div',
                { className: 'pxm-credits' },
                based(),
                h('p', null, t('credits'), ' ', h('a', { href: CREDITS, target: '_blank', rel: 'noreferrer' }, t('creditsAll'))),
              ),
            ),
          ),
      ),
    );
  };
}

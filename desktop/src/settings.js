/* The app's own part of the settings: programs, screens and what they notice */
export const extra =
  ({ own, life, desktop }) =>
  ({ React, h, t, useStore, Field, Switch }) => {
    function Programs({ off }) {
      const [l, set] = React.useState([]);
      React.useEffect(() => {
        let on = true;
        const ask = () => desktop.programs().then(x => on && set(x)),
          again = setInterval(ask, 3000);
        ask();
        return () => {
          on = false;
          clearInterval(again);
        };
      }, []);
      const pick = (id, away) => {
        desktop.say('own', { app: id, off: away });
        set(l.map(x => (x.id === id ? { ...x, off: away } : x)));
      };
      return h(
        React.Fragment,
        null,
        h('p', null, t('appsHelp')),
        h(
          'div',
          { className: 'pxm-programs' },
          l.map(p =>
            h(
              'label',
              { key: p.id },
              p.icon ? h('img', { src: p.icon, alt: '' }) : h('i'),
              h('span', { title: p.id }, p.name, !p.open && h('small', null, ` (${t('appClosed')})`)),
              h(
                'select',
                {
                  disabled: off,
                  'aria-label': t('appOf', { name: p.name }),
                  value: p.off ? 'off' : 'on',
                  onChange: e => pick(p.id, e.target.value === 'off'),
                },
                h('option', { value: 'on' }, t('appOn')),
                h('option', { value: 'off' }, t('appOff')),
              ),
            ),
          ),
        ),
      );
    }
    function ShowMe({ off }) {
      const [no, set] = React.useState(false);
      return h(
        Field,
        { label: t('showMe'), help: t(no ? 'cannot' : 'showMeHelp'), tall: true },
        h(
          'div',
          { className: 'pxm-row' },
          ['catch', 'hide', 'dance'].map(x =>
            h('button', { key: x, type: 'button', disabled: off, onClick: () => set(!life().play(x)) }, t(`play_${x}`)),
          ),
        ),
      );
    }
    function Extra({ Group, off }) {
      useStore();
      const o = own(),
        n = o.monitors.length,
        tick = (k, more = {}) =>
          h(Switch, { label: t(k), help: more.help && t(more.help), off, on: o[k], set: x => desktop.say('own', { [k]: x }) });
      return h(
        React.Fragment,
        null,
        h(
          Group,
          { id: 'apps', title: t('sApps'), sum: o.off.length ? t('sumApps', { n: o.off.length }) : t('sumNoApps') },
          h(Programs, { off }),
        ),
        h(
          Group,
          { id: 'desk', title: t('sDesk'), sum: n === 1 ? t('sumDeskOne') : t('sumDesk', { n }) },
          o.startup !== null && tick('startup'),
          (o.still || o.move) && tick('move', { help: 'moveHelp' }),
          tick('windows', { help: 'windowsHelp' }),
          h(ShowMe, { off }),
          tick('music', { help: 'musicHelp' }),
          life()?.battery && tick('power'),
          tick('night'),
          tick('private', { help: 'privateHelp' }),
          n > 1 &&
            h(
              Field,
              { label: t('screens'), help: t('screensHelp'), tall: true },
              h(
                'div',
                { className: 'pxm-row' },
                o.monitors.map(m => {
                  const on = !o.closed.includes(m.id),
                    last = on && o.monitors.filter(x => !o.closed.includes(x.id)).length === 1;
                  return h(
                    'button',
                    {
                      key: m.id,
                      type: 'button',
                      className: 'pxm-chip',
                      'aria-pressed': on,
                      disabled: off || last,
                      title: last ? t('screenLast') : undefined,
                      onClick: () => desktop.say('own', { closed: on ? [...o.closed, m.id] : o.closed.filter(x => x !== m.id) }),
                    },
                    t('screenN', m),
                  );
                }),
              ),
            ),
          h('p', null, t('version', { v: o.version })),
        ),
      );
    }
    return { Extra };
  };

/* The app's own part of the settings: programs, screens and what they notice */
export const extra =
  ({ own, life, desktop, acted }) =>
  ({ React, h, t, Field, Switch }) => {
    function Programs({ off }) {
      const [l, set] = React.useState([]),
        asked = React.useRef(0);
      /* Everybody keeps the row they have, or it would slip away under the pointer. New programs come at the end */
      const ask = () => {
        const n = ++asked.current;
        desktop.programs().then(x => {
          if (n !== asked.current) return; // you have pressed a switch since
          set(old => {
            const rest = new Map([...x].sort((a, b) => b.open - a.open).map(p => [p.id, p])),
              kept = old.filter(p => rest.has(p.id)).map(p => rest.get(p.id));
            for (const p of kept) rest.delete(p.id);
            return [...kept, ...rest.values()];
          });
        });
      };
      React.useEffect(() => {
        const again = setInterval(ask, 3000);
        ask();
        return () => {
          asked.current = -1;
          clearInterval(again);
        };
      }, []);
      const pick = (id, away) => {
        desktop.say('own', { app: id, off: away });
        asked.current++;
        set(l.map(x => (x.id === id ? { ...x, off: away } : x)));
      };
      return h(
        Field,
        { label: t('sApps'), help: t('appsHelp'), tall: true },
        h(
          'div',
          { className: 'pxm-programs' },
          l.map(p =>
            h(
              'label',
              { key: p.id, className: p.open ? '' : 'pxm-closed' },
              p.icon ? h('img', { src: p.icon, alt: '' }) : h('i', null, p.name[0]),
              h('span', { title: p.id }, p.name),
              h('small', null, t(p.off ? 'appOff' : 'appOn')),
              h('input', {
                type: 'checkbox',
                role: 'switch',
                className: 'pxm-switch',
                'aria-label': t('appOf', { name: p.name }),
                disabled: off,
                checked: !p.off,
                onChange: e => pick(p.id, !e.target.checked),
              }),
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
          ['catch', 'hide', 'dance', ...(life()?.goose ? ['pointer'] : [])].map(x =>
            h(
              'button',
              { key: x, type: 'button', disabled: off, onClick: () => (set(!life().play(x)), acted()) },
              t(`play_${x}`),
            ),
          ),
        ),
      );
    }
    function Desk({ off }) {
      const o = own(),
        n = o.monitors.length,
        tick = (k, more = {}) =>
          h(Switch, { label: t(k), help: more.help && t(more.help), off, on: o[k], set: x => desktop.say('own', { [k]: x }) });
      return h(
        React.Fragment,
        null,
        o.startup !== null && tick('startup'),
        (o.still || o.move) && tick('move', { help: 'moveHelp' }),
        tick('windows', { help: 'windowsHelp' }),
        h(ShowMe, { off }),
        tick('music', { help: 'musicHelp' }),
        life()?.goose && tick('pointer', { help: 'pointerHelp' }),
        life()?.battery && tick('power'),
        tick('night'),
        tick('private', { help: 'privateHelp' }),
        n > 1 &&
          h(
            Field,
            { label: t('screens'), help: t('screensHelp'), tall: true },
            h(
              'div',
              null,
              o.monitors.map(m => {
                const on = !o.closed.includes(m.id),
                  last = on && o.monitors.filter(x => !o.closed.includes(x.id)).length === 1;
                return h(Switch, {
                  key: m.id,
                  label: t('screenN', m),
                  help: last ? t('screenLast') : undefined,
                  off: off || last,
                  on,
                  set: x => desktop.say('own', { closed: x ? o.closed.filter(y => y !== m.id) : [...o.closed, m.id] }),
                });
              }),
            ),
          ),
      );
    }
    return { extra: { where: Programs, app: Desk }, about: () => t('version', { v: own().version }), acted, alone: true };
  };

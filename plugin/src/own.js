/* Mascots people add themselves: what is here, and a place to drop a new one. */
const GUIDE = 'https://dumiflex.github.io/pixel-mascots/make.html';
export function createOwn({ React, h, t, useStore, Portrait, Alive }) {
  /* what is wrong with a file, and where in it */
  const Problems = ({ list }) =>
    h(
      React.Fragment,
      null,
      h(
        'ul',
        { className: 'pxm-problems' },
        list.slice(0, 8).map((p, i) => h('li', { key: i }, p.at && h('code', null, p.at), p.at && ' ', p.text)),
      ),
      list.length > 8 && h('p', null, t('ownMore', { n: list.length - 8 })),
    );
  const SHOW = ['idle', 'walk', 'writing', 'waiting', 'done', 'failed', 'asleep', 'party'];
  /* mascots people add themselves: what is here, and a place to drop a new one */
  function Own({ off }) {
    const s = useStore(),
      shelf = s.shelf,
      [found, setFound] = React.useState(null),
      [busy, setBusy] = React.useState(false),
      [why, setWhy] = React.useState(''),
      [anim, setAnim] = React.useState('idle'),
      [over, setOver] = React.useState(false),
      [ask, setAsk] = React.useState(null),
      input = React.useRef(null),
      add = React.useRef(null),
      alive = React.useRef(true);
    React.useEffect(() => {
      alive.current = true;
      return () => {
        alive.current = false;
      };
    }, []);
    if (!shelf) return null;
    const doing = async fn => {
      setBusy(true);
      setWhy('');
      try {
        const r = await fn();
        if (alive.current) setFound(r || null);
      } catch (e) {
        if (alive.current) setWhy(t('ownFull', { why: e.message }));
      }
      if (alive.current) setBusy(false);
    };
    const look = files => {
      if (!files.length || busy || off) return;
      setAnim('idle');
      doing(() => shelf.look(files));
    };
    const save = id => {
      const a = Object.assign(document.createElement('a'), {
        href: URL.createObjectURL(new Blob([shelf.bytes(id)], { type: 'application/zip' })),
        download: `${id}.mascot`,
      });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    };
    const drag = on => e => {
      if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
      /* DSH takes files dropped anywhere as attachments */
      e.preventDefault();
      e.stopPropagation();
      setOver(on && !off);
    };
    const list = s.packs.filter(p => p.custom && !p.from),
      p = found?.pack,
      errors = found?.problems.filter(x => x.level === 'error') || [],
      tips = found?.problems.filter(x => x.level !== 'error') || [],
      extras =
        p &&
        ['wear', 'things', 'foods', 'secrets', 'scenes', 'acts'].filter(
          k => found.mascot[{ wear: 'outfits', scenes: 'together', acts: 'tricks' }[k] || k]?.length,
        ),
      done = () => {
        setFound(null);
        setWhy('');
        add.current?.focus();
      };
    return h(
      'section',
      { className: 'pxm-own' },
      h('p', null, t('ownHelp'), ' ', h('a', { href: GUIDE, target: '_blank', rel: 'noreferrer' }, t('ownGuide'))),
      list.map(x =>
        h(
          'div',
          { key: x.id, className: 'pxm-mine' },
          h(Portrait, { pack: x, wear: 'plain', colour: 'own', size: 44 }),
          h('span', null, h('b', null, s.nameOf(x.id)), x.by && h('small', null, t('ownBy', { name: x.by }))),
          ask === x.id
            ? h(
                'div',
                { className: 'pxm-sure-row', role: 'alertdialog', 'aria-label': t('ownOutOf', { name: s.nameOf(x.id) }) },
                h('div', null, t('ownSure', { name: s.nameOf(x.id) })),
                h(
                  'div',
                  { className: 'pxm-row' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pxm-risk',
                      onClick: () => {
                        setAsk(null);
                        doing(() => shelf.remove(x.id));
                      },
                    },
                    t('ownYes'),
                  ),
                  h('button', { type: 'button', autoFocus: true, onClick: () => setAsk(null) }, t('ownKeep')),
                ),
              )
            : h(
                'div',
                { className: 'pxm-row' },
                h(
                  'button',
                  { type: 'button', 'aria-label': t('ownSaveOf', { name: s.nameOf(x.id) }), onClick: () => save(x.id) },
                  t('ownSave'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    disabled: off || busy,
                    'aria-label': t('ownOutOf', { name: s.nameOf(x.id) }),
                    onClick: () => setAsk(x.id),
                  },
                  t('ownOut'),
                ),
              ),
        ),
      ),
      list.length > 0 && shelf.ready && !shelf.shared && h('p', null, t('ownHere')),
      shelf.broken.map(x =>
        h(
          'div',
          { key: x.file, className: 'pxm-found' },
          h('b', null, t('ownBroken', { file: x.file })),
          h(Problems, { list: x.problems }),
          h(
            'div',
            { className: 'pxm-row' },
            h('button', { type: 'button', disabled: off, onClick: () => shelf.drop(x.file) }, t('ownOut')),
          ),
        ),
      ),
      h(
        'div',
        {
          className: `pxm-drop${over ? ' pxm-over' : ''}`,
          onDragEnter: drag(true),
          onDragOver: drag(true),
          onDragLeave: e => !e.currentTarget.contains(e.relatedTarget) && setOver(false),
          onDrop: e => {
            drag(false)(e);
            look([...e.dataTransfer.files]);
          },
        },
        found
          ? h(
              'div',
              { className: 'pxm-found', role: 'group', 'aria-label': p ? p.name : t('ownBad') },
              p
                ? h(
                    React.Fragment,
                    null,
                    h(
                      'div',
                      { className: 'pxm-meet' },
                      h('div', { className: 'pxm-meet-pic' }, h(Alive, { pack: p, anim, size: 150 })),
                      h(
                        'div',
                        null,
                        h('b', null, p.name),
                        p.by && h('small', null, t('ownBy', { name: p.by })),
                        found.from !== 'mascot' && h('small', null, t(`ownFrom_${found.from}`)),
                        p.about && h('p', null, p.about),
                        h('p', null, t(p.drawn.length === 1 ? 'ownHasOne' : 'ownHas', { n: p.drawn.length })),
                        extras.length > 0 && h('p', null, t('ownExtras', { list: extras.map(k => t(`ownN_${k}`)).join(', ') })),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'pxm-row', role: 'group', 'aria-label': t('ownShow') },
                      SHOW.map(k =>
                        h(
                          'button',
                          { key: k, type: 'button', 'aria-pressed': anim === k, onClick: () => setAnim(k) },
                          t(`ownShow_${k}`),
                        ),
                      ),
                    ),
                    tips.length > 0 && h('div', null, t('ownTips'), h(Problems, { list: tips })),
                    found.old && h('p', null, t('ownInsteadHelp', { name: s.nameOf(p.id) })),
                    h(
                      'div',
                      { className: 'pxm-row' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'pxm-go',
                          autoFocus: true,
                          disabled: busy,
                          onClick: () => doing(() => shelf.keep(found)),
                        },
                        found.old ? t('ownInstead', { name: s.nameOf(p.id) }) : t('ownIn', { name: p.name }),
                      ),
                      h('button', { type: 'button', onClick: done }, t('ownNo')),
                    ),
                  )
                : h(
                    React.Fragment,
                    null,
                    h('b', null, t('ownBad')),
                    h('p', null, t('ownBadHelp')),
                    h(Problems, { list: errors }),
                    h(
                      'div',
                      { className: 'pxm-row' },
                      h('button', { type: 'button', onClick: () => input.current.click() }, t('ownAdd')),
                      h('button', { type: 'button', autoFocus: true, onClick: done }, t('close')),
                    ),
                  ),
            )
          : h(
              React.Fragment,
              null,
              h('button', { ref: add, type: 'button', disabled: off || busy, onClick: () => input.current.click() }, t('ownAdd')),
              h('small', { className: 'pxm-tip' }, t(busy ? 'ownLooking' : 'ownDrop')),
            ),
        why && h('p', { role: 'alert' }, why),
        h('input', {
          ref: input,
          type: 'file',
          hidden: true,
          multiple: true,
          accept: '.mascot,.zip,.json,.png,.webp',
          onChange: e => {
            const l = [...e.target.files];
            e.target.value = '';
            look(l);
          },
        }),
      ),
    );
  }
  return Own;
}

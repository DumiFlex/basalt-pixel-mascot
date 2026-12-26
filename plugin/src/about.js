/* The page About: a letter from everybody, with the ways to leave a tip as its stamps, whose they are, which version runs,
   and where to read more. */
import { LINKS, TIPS, partsOf, signed } from './tips.js';

export function createAbout(kit) {
  const { React, h, t, useStore, Portrait, Field, newer, Notes, Update } = kit;
  const away = { target: '_blank', rel: 'noreferrer' };

  const Letter = ({ packs }) =>
    h(
      'section',
      { className: 'pxm-letter' },
      h('h3', null, t('letterTo')),
      h('p', null, t('letter')),
      h(
        'ul',
        { 'aria-label': t('letterFrom') },
        packs.map(p =>
          h(
            'li',
            { key: p.id },
            h(Portrait, { pack: p, wear: p.wear[0].id, colour: p.colours[0]?.id, pad: 8, k: 1 }),
            h('b', null, p.name),
          ),
        ),
      ),
      h(
        'div',
        { className: 'pxm-stamps', role: 'group', 'aria-label': t('sTips') },
        TIPS.map(x =>
          h(
            'a',
            { key: x.id, href: x.url, title: x.name, 'aria-label': `${t('sTips')}: ${x.name}`, ...away },
            h(
              'svg',
              { viewBox: '0 0 12 11', width: 36, height: 33, shapeRendering: 'crispEdges', 'aria-hidden': true },
              partsOf(x.id).map(([a, b, w, fill]) => h('path', { key: `${a} ${b}`, fill, d: `M${a} ${b}h${w}v1h-${w}z` })),
            ),
            x.short,
          ),
        ),
      ),
    );

  return function About() {
    const s = useStore(),
      based = s.packs.filter(p => p.basedOn || p.inspiredBy);
    return h(
      'div',
      { className: 'pxm-about' },
      h(Letter, { packs: signed(s.packs) }),
      s.version &&
        h(
          Field,
          {
            label: t('version', { v: s.version }),
            help: s.newer ? h(React.Fragment, null, newer(s.newer), ' ', h(Notes, { x: s.newer })) : s.newest && t('newest'),
          },
          s.newer && h(Update, { x: s.newer }),
        ),
      h(
        'section',
        { className: 'pxm-credits' },
        h('h3', null, t('sCredits')),
        based.map(p =>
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
        h('p', null, t('credits')),
      ),
      h(
        'nav',
        { className: 'pxm-links', 'aria-label': t('about') },
        LINKS.map(([k, href]) => h('a', { key: k, href, ...away }, t(k))),
      ),
    );
  };
}

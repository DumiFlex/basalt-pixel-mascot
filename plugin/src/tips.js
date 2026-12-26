/* What the page About is made of, the same in every version and on the website: where somebody can leave a tip for the person
   who makes the mascots, a small picture for each, and the other addresses. The names are names, so nobody translates them. */
export const TIPS = [
  { id: 'github', name: 'GitHub Sponsors', short: 'Sponsors', url: 'https://github.com/sponsors/DumiFlex' },
  { id: 'kofi', name: 'Ko-fi', short: 'Ko-fi', url: 'https://ko-fi.com/dumiflex' },
  { id: 'paypal', name: 'PayPal', short: 'PayPal', url: 'https://paypal.me/DumiFlex' },
];
/* [what it is called in words.js, address] */
export const LINKS = [
  ['website', 'https://dumiflex.github.io/pixel-mascots/'],
  ['problem', 'https://github.com/DumiFlex/pixel-mascots/issues'],
  ['creditsAll', 'https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md'],
  ['impressum', 'https://wp.dumiflex.dev/impressum'],
];
/* who signs the letter: everybody who comes with the project, and nobody somebody added */
export const signed = packs => packs.filter(p => !p.custom && !p.from);
/* and as much of them as their picture under it needs */
export const crewOf = packs =>
  signed(packs).map(p => ({ id: p.id, name: p.name, looks: [p.wear[0].id, p.colours[0]?.id || ''] }));

/* a heart, a cup and a coin: 12 by 11, a letter for each colour */
export const INKS = {
  k: '#33202c',
  r: '#e8435a',
  p: '#ff9aa8',
  d: '#b02840',
  c: '#fff2dc',
  s: '#d9c3a4',
  b: '#6b3f24',
  g: '#f7c234',
  y: '#fff0a8',
  o: '#c98a1b',
  v: '#c9d3e6',
};
export const STAMPS = {
  github: [
    '..kkk..kkk..',
    '.krrrkkrrrk.',
    'krpprrrrrrrk',
    'krprrrrrrrrk',
    'krrrrrrrrrdk',
    '.krrrrrrrdk.',
    '..krrrrrdk..',
    '...krrrdk...',
    '....krdk....',
    '.....kk.....',
    '............',
  ],
  kofi: [
    '...v..v.....',
    '..v..v......',
    '...v..v.....',
    'kkkkkkkkk...',
    'kbbbbbbbkkk.',
    'kccccccck.k.',
    'kccrcrcck.k.',
    'kccrrrcckkk.',
    'kcccrcssk...',
    '.kcccssk....',
    '..kkkkk.....',
  ],
  paypal: [
    '...kkkkkk...',
    '..kyygggok..',
    '.kyyggggook.',
    'kyggggggggok',
    'kygoggggogok',
    'kygoggggogok',
    'kyggggggggok',
    'kygoooooogok',
    '.kggggggook.',
    '..kggggook..',
    '...kkkkkk...',
  ],
};
/* the parts of one, as [x, y, how wide, colour] */
export const partsOf = id =>
  STAMPS[id].flatMap((row, y) => [...row.matchAll(/(\w)\1*/g)].map(m => [m.index, y, m[0].length, INKS[m[1]]]));
export const stampOf = (id, k) =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='${12 * k}' height='${11 * k}' viewBox='0 0 12 11' shape-rendering='crispEdges'>${partsOf(
    id,
  )
    .map(([x, y, w, c]) => `<path fill='${c}' d='M${x} ${y}h${w}v1h-${w}z'/>`)
    .join('')}</svg>`;

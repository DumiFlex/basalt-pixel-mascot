/* The letter from everybody, with the ways to leave a tip as its stamps */
import { packs, paint } from '../dist/pixel-mascots.mjs';

const TIPS = [
    [
      'GitHub Sponsors',
      'https://github.com/sponsors/DumiFlex',
      '..kkk..kkk..|.krrrkkrrrk.|krpprrrrrrrk|krprrrrrrrrk|krrrrrrrrrdk|.krrrrrrrdk.|..krrrrrdk..|...krrrdk...|....krdk....|.....kk.....|............',
    ],
    [
      'Ko-fi',
      'https://ko-fi.com/dumiflex',
      '...v..v.....|..v..v......|...v..v.....|kkkkkkkkk...|kbbbbbbbkkk.|kccccccck.k.|kccrcrcck.k.|kccrrrcckkk.|kcccrcssk...|.kcccssk....|..kkkkk.....',
    ],
    [
      'PayPal',
      'https://paypal.me/DumiFlex',
      '...kkkkkk...|..kyygggok..|.kyyggggook.|kyggggggggok|kygoggggogok|kygoggggogok|kyggggggggok|kygoooooogok|.kggggggook.|..kggggook..|...kkkkkk...',
    ],
  ],
  INKS = {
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
  },
  stamp = s =>
    `<svg width="60" height="55" viewBox="0 0 12 11" shape-rendering="crispEdges" aria-hidden="true">${s
      .split('|')
      .map((r, y) =>
        [...r.matchAll(/(\w)\1*/g)]
          .map(m => `<path fill="${INKS[m[1]]}" d="M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z"/>`)
          .join(''),
      )
      .join('')}</svg>`;

const letter = document.getElementById('letter');
letter.innerHTML = `<h2>Dear you,</h2><p>we live here for free, and that stays so. DumiFlex draws us, builds our toys and cleans up after Gus. If you like having us around, a tip makes all of us very proud.</p><ul aria-label="Signed by"></ul><div class="stamps">${TIPS.map(([name, url, s]) => `<a href="${url}">${stamp(s)}${name}</a>`).join('')}</div>`;
/* each of them as he stands there, cut to what is drawn */
for (const p of packs) {
  const px = p.draw(p.states.idle[0], 0, p.dress(p.wear[0].id, p.colours[0]?.id)),
    on = px.reduce((l, c, i) => (c && l.push([i % p.W, Math.floor(i / p.W)]), l), []),
    [x0, y0, x1, y1] = [0, 1]
      .flatMap(k => Math.min(...on.map(q => q[k])))
      .concat([0, 1].map(k => Math.max(...on.map(q => q[k])))),
    w = x1 - x0 + 1,
    h = y1 - y0 + 1,
    c = document.createElement('canvas'),
    li = document.createElement('li');
  paint(
    c,
    w,
    h,
    Array.from({ length: w * h }, (_, i) => px[(y0 + Math.floor(i / w)) * p.W + x0 + (i % w)]),
  );
  Object.assign(c.style, { width: `${w}px`, height: `${h}px` });
  li.append(c, p.name);
  letter.querySelector('ul').append(li);
}

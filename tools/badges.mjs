/* The achievement icons, drawn with a few strokes each. `node tools/badges.mjs player/icon-data.js` writes the file player/icons.js reads.
   One stroke per ';'. Coordinates are pixels in a 24 by 24 tile, colours are one letter (PAL).
     e cx cy rx ry C     ellipse           r x0 y0 x1 y1 C   box           l x0 y0 x1 y1 … C   line through points
     p x0 y0 x1 y1 … C   filled shape      d x y x y … C     single pixels s x y rows/of/letters   a stamp, '.' is empty
     o                   put a dark outline round everything since the last o
   A capital E R L P D S only paints where the current piece already is, for shading and stripes. */
import { writeFileSync } from 'node:fs';
const PAL = {
  k: '#17131f',
  w: '#ffffff',
  W: '#c9d1e8',
  h: '#8f97b5',
  H: '#5d6385',
  j: '#3a3d58',
  r: '#e8494f',
  R: '#a82a42',
  q: '#ff9db0',
  Q: '#d9668a',
  o: '#ff9238',
  O: '#c65a24',
  y: '#ffd34d',
  Y: '#d99526',
  c: '#fff1c2',
  n: '#56c06a',
  N: '#2c8050',
  l: '#b0e86f',
  b: '#4a9df0',
  B: '#2a60b8',
  a: '#a6e2ff',
  v: '#9b74f0',
  V: '#5f3fae',
  u: '#d3bfff',
  m: '#a9683a',
  M: '#6d3f28',
  t: '#e3b277',
};
/* tile: middle, light edge, dark edge */
const TILES = {
  shared: ['#46568c', '#6b7db8', '#303c66'],
  cobble: ['#6a4f96', '#9174c4', '#49346c'],
  rollo: ['#33784f', '#56a673', '#215338'],
  bruno: ['#9a6540', '#c78e5f', '#6d4328'],
  gus: ['#a04a60', '#cf7487', '#713043'],
  moby: ['#23749a', '#4aa3c8', '#17506d'],
  brick: ['#8a6a4a', '#b8946c', '#5f4630'],
  nimbo: ['#3f4a8a', '#6b78c0', '#2a3262'],
  nook: ['#5c5a63', '#8a8792', '#403e47'],
};
const GOLD = ['#ffd34d', '#ffe48a', '#d99526'];

const SHARED = {
  'first-secret':
    'e 11.5 12 5.6 7.5 q; P 5 9 8 11 11 9 14 11 18 9 18 12 14 14 11 12 8 14 5 12 w; R 5 16 18 17 b; E 9 7 1.2 1.6 w; o',
  'half-secrets':
    'e 11.5 12 5.6 7.5 W; R 0 0 11 23 n; P 5 9 8 11 11 9 11 12 8 14 5 12 y; R 5 16 11 17 r; E 9 7 1.2 1.6 w; L 12 3 12 21 k; D 15 9 15 13 14 16 h; o',
  'all-secrets':
    '*e 11.5 13 5.2 7 y; E 14 15 3.6 5.6 Y; E 11 12.6 4.4 6.2 y; E 9.4 9.4 1.3 2 c; P 6 12 9 14 12 12 15 14 18 12 18 14 15 16 12 14 9 16 6 14 o; o; s 7 2 r...r...r/yy.yyy.yy/yyyyyyyyy/YYYYYYYYY; o; d 3 6 3 8 2 7 4 7 20 15 20 17 19 16 21 16 c; d 3 7 20 16 w',
  'fed-1':
    'e 11.5 12.5 8 8 t; E 13 14 7.4 7.4 m; E 10.6 11.6 7.4 7.4 t; E 8 8 2 1.6 c; #e 18.6 5.4 4.4 4; r 9 11 10 12 M; r 6 15 7 15 M; r 13 9 13 10 M; r 14 14 15 15 M; r 9 17 11 17 M; r 17 12 17 12 M; r 6 10 6 11 M; o; d 18 5 20 8 21 4 t',
  'fed-50':
    'e 7 9 3.6 3.6 w; e 12 6.8 4.6 4 w; e 17 9 3.6 3.6 w; r 7 9 17 19 w; R 7 15 17 15 W; R 7 16 17 19 w; R 15 9 17 19 W; L 10 10 10 13 W; L 13 10 13 13 W; R 7 18 17 19 r; o',
  menu: 'e 11.5 15 7.6 8 h; #r 0 16 23 23; E 10.5 15 6.4 7.6 W; E 8.4 11.6 2 3.4 w; r 11 5 12 6 y; o; r 2 17 21 18 y; R 14 17 21 18 Y; R 3 17 9 17 c; o',
  things:
    'l 7 7 7 13 W; e 7 5.5 3.4 3.4 r; r 6 4 6 5 q; o; s 11 3 ...yy.../...yy.../yyyyyyyy/.yyyyyy./..yyyy../.yyYYyy./.yY..Yy.; o; r 4 12 19 20 t; R 14 12 19 20 m; R 4 12 19 13 M; r 8 16 11 17 M; o; p 2 12 4 12 5 14 1 15 c; p 19 12 21 12 22 15 18 14 c; o',
  'tap-100':
    's 7 6 ..ww......./..ww......./..ww......./..wwww...../..wwwwww.../ww.wwwwwww./wwwwwwwwwww/.wwwwwwwwww/..wwwwwwwWW/..wwwwwwwW./...wwwwwWW./...wwwwwW..; L 11 10 11 13 W; L 13 11 13 13 W; L 15 12 15 13 W; o; l 10 1 10 2 y; l 5 3 6 4 y; l 14 3 15 2 y; l 3 8 5 8 y; l 15 8 17 8 y',
  'play-10':
    'e 14 10.5 6.4 6.4 r; E 15.6 12.4 6 5.6 R; E 13 9.6 5.8 5.8 r; L 8 13 12 11 16 8 18 5 w; L 8 14 12 12 16 9 19 5 w; L 9 15 13 12 17 9 20 6 W; E 11.4 7 1.4 1.1 q; o; l 2 13 5 12 c; l 3 17 7 15 c; l 7 20 11 18 c',
  'wake-10':
    'l 7 18 5 20 h; l 16 18 18 20 h; o; e 7 6 3 2.6 y; e 16 6 3 2.6 y; o; e 11.5 12.5 7 7 r; e 11.5 12.5 5.2 5.2 w; E 13 14 5 5 w; L 11 9 11 13 k; L 12 13 14 13 k; R 11 8 12 8 h; R 11 17 12 17 h; R 7 12 7 13 h; R 16 12 16 13 h; o; r 11 3 12 3 y; o',
  'crew-5':
    'e 7 8.5 3 3.6 y; R 0 11 23 12 y; r 5 8 5 9 k; r 8 8 8 9 k; o; e 16.4 8.5 3 3.6 b; r 15 8 15 9 k; r 18 8 18 9 k; o; e 5.4 16 3 4 n; r 4 15 4 16 k; r 7 15 7 16 k; o; e 18 16 3 4 v; r 17 15 17 16 k; r 20 15 20 16 k; o; e 11.6 15.4 3.4 4.8 r; r 10 14 10 15 k; r 13 14 13 15 k; o',
  'answers-100':
    'r 3 5 20 15 w; r 4 4 19 16 w; p 6 16 11 16 6 20 w; R 4 16 19 16 W; o; s 5 7 nn..nnn.nnn/.n..n.n.n.n/.n..n.n.n.n/.n..n.n.n.n/.n..n.n.n.n/nnn.nnn.nnn; l 17 11 18 12 N; d 18 8 18 9 18 10 18 7 N',
  'party-5':
    'p 11 4 12 4 18 19 5 19 v; P 9 8 14 11 15 14 8 11 y; P 6 15 7 13 17 17 18 20 14 20 r; o; e 11.5 4 2.2 1.9 y; o; r 4 6 5 7 q; r 18 5 19 6 l; r 3 12 4 12 a; r 19 11 20 12 o; r 16 9 16 9 w; r 7 3 7 3 a',
  friend:
    's 10 3 ..qq...qq../.qqqq.qqqq./qqwqqqqqqqq/qqqqqqqqqqq/qqqqqqqqqqQ/.qqqqqqqqQ./..qqqqqqQ../...qqqqQ.../....qqQ..../.....Q.....; o; s 3 9 ..rr...rr../.rrrr.rrrr./rrwrrrrrrrr/rwrrrrrrrrr/rrrrrrrrrrR/rrrrrrrrrrR/.rrrrrrrrR./..rrrrrrR../...rrrrR.../....rrR..../.....R.....; o',
  stage:
    'r 3 4 20 19 j; p 11 5 12 5 18 19 5 19 H; r 5 18 18 19 y; s 8 9 ...yy.../...yy.../yyyyyyyy/.yyyyyy./..yyyy../.yyYYyy./.yY..Yy.; r 3 5 6 15 r; r 3 16 4 18 r; r 17 5 20 15 r; r 19 16 20 18 r; r 3 3 20 5 r; l 5 6 5 14 R; l 18 6 18 14 R; d 6 6 8 6 11 6 12 6 15 6 17 6 y; l 3 5 20 5 R; o',
  photo:
    'r 8 5 15 8 h; o; r 3 8 20 18 H; R 3 8 20 9 h; R 3 17 20 18 j; o; e 11.5 13 4.4 4.4 W; e 11.5 13 3 3 B; e 11.5 13 1.6 1.6 k; r 10 11 11 12 a; o; r 17 10 18 11 y; r 5 10 6 10 r; d 18 3 18 5 17 4 19 4 c; d 18 4 w',
  hidden:
    'e 6 15 4 4.4 N; e 17 15 4 4.4 N; e 7.4 9.6 4 4 n; e 15.8 9.6 4 4 n; e 11.6 6.6 4 3.6 n; e 5.6 14.4 3.4 3.6 n; e 17.6 14.4 3.4 3.6 n; r 6 9 17 18 n; r 4 18 19 19 N; D 9 5 10 4 11 4 5 8 6 7 14 7 15 7 4 13 5 12 19 12 18 11 l; D 7 17 8 16 9 17 14 17 15 16 16 17 11 18 12 18 4 17 19 17 N; r 7 10 16 14 k; o; r 8 11 10 13 w; r 13 11 15 13 w; r 9 12 10 13 k; r 14 12 15 13 k; e 19.4 5 1.4 1.4 q; d 19 5 y',
  goals:
    'e 11.5 12 8.6 8.6 w; E 14 15 6.4 6.4 W; E 10.4 10.8 7.4 7.4 w; P 11 8 12 8 15 11 14 14 9 14 8 11 k; R 10 3 13 4 k; P 3 9 5 9 5 12 3 13 k; P 20 9 18 9 18 12 20 13 k; P 5 17 7 16 9 18 8 20 k; P 18 17 16 16 14 18 15 20 k; L 11 5 11 8 h; L 12 5 12 8 h; L 6 10 8 11 h; L 17 10 15 11 h; L 8 16 9 14 h; L 15 16 14 14 h; o',
  bowled:
    'p 15 3 18 4 18 8 20 12 18 18 14 17 13 12 15 8 w; L 14 7 19 8 r; P 18 9 21 12 19 19 17 18 W; o; e 8 15 5.4 5.4 B; E 7 14 4 4 b; r 7 11 7 12 k; r 9 12 9 13 k; r 6 14 6 14 k; o; l 10 3 11 6 y; l 5 5 8 8 y; l 3 9 4 9 y',
  'days-7':
    'r 4 5 19 19 w; R 4 5 19 8 r; R 4 18 19 19 W; o; r 7 3 8 6 h; r 15 3 16 6 h; o; s 8 10 BBBBBBB/BBBBBBB/....BBB/...BBB./..BBB../..BBB../..BBB..',
  wardrobe:
    'l 11 7 11 5 13 4 13 2 11 2 10 3 w; o; p 8 7 15 7 21 11 18 15 17 14 17 20 6 20 6 14 5 15 2 11 b; P 9 7 14 7 12 10 11 10 a; L 9 7 11 10 12 10 14 7 B; R 6 14 17 15 w; R 15 11 17 13 B; R 15 16 17 20 B; o',
  coins:
    'e 11.5 7.5 5.4 5.4 y; E 13 9 4.6 4.6 Y; E 10.6 6.6 4.6 4.6 y; E 9.4 5 1.6 1.2 c; R 11 5 12 10 Y; R 10 5 12 5 Y; o; r 3 16 11 19 y; R 3 18 11 19 Y; R 3 16 5 17 c; o; r 4 13 12 15 y; R 4 15 12 15 Y; R 4 13 6 13 c; o; r 13 15 20 19 y; R 13 16 20 16 Y; R 13 18 20 19 Y; R 13 15 15 15 c; o; d 18 4 18 6 17 5 19 5 c; d 18 5 w; d 5 7 c',
  grown:
    '*r 4 5 19 6 y; r 4 5 5 9 y; r 18 5 19 9 y; r 5 10 6 11 y; r 17 10 18 11 y; r 7 3 16 11 y; r 8 12 15 13 y; r 10 14 13 17 y; r 7 18 16 20 Y; R 14 3 16 17 Y; R 8 4 9 9 c; R 7 18 16 18 y; o; s 11 5 .ww./wwww/wwww/.ww.',
};
const OWN = {
  cobble: {
    movies:
      'r 3 10 20 19 j; R 3 18 20 19 k; r 6 13 13 13 h; r 6 15 10 15 h; r 14 13 17 16 y; o; p 3 6 20 3 20 6 3 9 w; P 5 5 8 4 6 9 3 9 j; P 11 4 14 3 12 8 9 8 j; P 17 3 20 2 18 7 15 7 j; o',
    'lava-10':
      'r 16 11 20 17 h; o; r 17 13 18 15 V; r 4 10 16 20 h; R 14 10 16 20 H; R 4 10 16 12 o; R 5 10 12 10 y; R 6 13 7 15 o; R 11 13 12 13 o; R 9 17 10 18 o; o; e 7 6 1.4 1.8 r; d 7 4 y; e 12 5 1.6 2.2 o; d 12 5 12 6 y',
    'marsh-5':
      'l 21 1 5 11 m; o; p 8 5 13 2 17 8 12 11 w; P 13 2 17 8 15 9 11 3 W; P 9 7 12 11 17 8 16 6 12 9 t; D 11 10 12 10 13 10 14 9 m; o; p 11 13 14 16 16 14 18 17 16 20 7 20 5 17 6 14 9 17 o; E 11.5 18.7 3 2 y; o',
    'pebble-5':
      'e 11 15 8 5.4 h; E 9.6 13.4 6 3.6 W; E 11 16.6 8 3.8 h; L 5 18 9 20 14 20 18 17 H; l 6 14 7 15 8 14 k; l 12 14 13 15 14 14 k; d 5 16 15 16 q; o; s 16 2 wwww/..w./.w../wwww; s 12 6 www/.w./www',
    'cairn-3':
      'e 11.5 18.4 8 2.8 h; L 5 20 18 20 H; o; e 11.5 13.4 6 2.8 W; E 11.5 15 6 1.4 h; o; e 12 9 4.4 2.4 h; L 9 11 15 11 H; o; e 11.5 5.4 2.8 2 W; L 10 7 13 7 h; o',
    thrown:
      'p 21 2 18 11 14 17 6 10 12 5 r; P 20 3 16 10 13 14 8 10 13 6 o; P 18 5 14 10 11 12 9 9 y; o; e 8 15 5.6 5.6 h; E 7 14 4 4 W; E 9.6 16.6 4 3.8 h; D 6 17 7 17 10 13 11 14 6 13 H; L 5 19 8 20 11 19 13 17 H; o; d 3 4 20 18 w; d 6 6 18 20 u',
  },
  rollo: {
    hats: 'e 11.5 14 7.6 7.4 r; #r 0 17 23 23; P 9 6 14 6 15 17 8 17 y; R 16 7 19 16 b; L 6 11 8 8 q; r 3 17 20 18 B; o; r 11 5 12 6 H; r 3 3 10 4 a; r 13 3 20 4 q; o; r 11 3 12 4 y',
    hat: 'p 7 3 9 3 10 11 7 11 w; P 8 5 8 5 9 10 8 10 q; p 13 3 15 2 15 11 12 11 w; P 14 4 14 4 14 10 13 10 q; o; r 3 10 20 11 H; R 6 10 17 10 k; o; r 6 12 17 20 j; R 6 13 17 15 r; R 7 16 8 20 H; o; l 18 8 19 6 18 4 20 3 v; d 19 7 v; o',
    'coffee-10':
      'r 16 10 19 16 w; o; r 17 12 17 14 N; r 4 9 16 18 w; r 5 19 15 19 w; R 14 9 16 19 W; R 5 9 15 9 M; r 8 13 12 15 n; r 9 12 11 16 n; o; l 7 6 8 5 7 3 w; l 12 6 13 5 12 3 w',
    'fish-1':
      'e 12 13 6 4.8 b; p 16 13 21 8 21 18 b; E 11 16 6 2.4 a; E 11 10.4 3 1.2 a; P 18 11 21 8 21 18 18 15 B; r 8 11 9 12 w; r 8 12 8 12 k; L 13 9 14 13 13 17 B; p 10 7 14 6 14 8 b; o; l 4 1 4 13 w; l 4 14 5 15 6 14 6 13 h',
    'fish-huff-5':
      'l 12 1 12 9 W; p 3 12 6 9 9 10 9 17 6 18 3 16 w; R 3 16 9 18 W; r 5 12 6 13 k; r 9 13 19 14 w; r 11 10 12 17 w; r 14 10 15 17 w; r 17 11 17 16 w; p 18 13 21 10 21 17 w; R 10 15 23 18 W; o; l 12 1 12 6 h; d 4 5 6 7 6 5 4 7 5 6 r; d 18 5 20 7 20 5 18 7 19 6 r',
    colours:
      'e 11.5 12 8.6 7.6 m; E 11 11.2 8 6.8 t; #r 14 15 16 16; e 6.6 9.4 1.5 1.5 n; e 12 7 1.5 1.5 b; e 17 10 1.5 1.5 v; e 6 14 1.5 1.5 r; e 11 16 1.5 1.5 y; d 6 9 12 7 17 10 6 14 11 16 w; o',
  },
  bruno: {
    'baths-10':
      'r 3 11 20 19 t; R 3 11 20 11 m; L 7 12 7 19 m; L 11 12 11 19 m; L 15 12 15 19 m; R 3 14 20 14 h; R 3 17 20 17 h; o; e 7 9.4 3 2.4 w; e 12 8.4 3.6 3 w; e 17 9.6 2.6 2.2 w; E 13 10.4 5 1 a; o; e 6 4.5 1.6 1.6 a; e 17.5 4 1.4 1.4 a; d 6 4 17 3 w',
    'tea-10':
      'e 11.5 11 8.4 8.6 b; R 0 0 23 9 k; #r 0 0 23 9; r 3 10 20 11 w; R 5 10 18 10 l; D 6 14 7 15 8 14 11 14 12 15 13 14 16 14 17 15 w; R 16 12 20 19 B; r 8 19 15 20 B; o; l 8 7 9 6 8 4 9 3 w; l 14 7 15 6 14 4 15 3 w',
    'pups-5':
      'e 11.5 12 8.4 8.6 M; #e 11.5 13 6.6 7.2; #r 0 12 23 23; o; r 6 9 11 14 t; r 6 8 6 8 m; r 5 11 6 13 m; r 8 10 8 10 k; r 11 8 11 8 m; o; r 12 9 17 14 m; r 13 8 13 8 M; r 17 11 18 13 M; r 15 10 15 10 k; o; r 3 13 20 14 t; r 4 15 19 20 t; D 6 16 10 16 14 16 18 16 8 18 12 18 16 18 4 18 7 16 11 16 15 16 9 18 13 18 17 18 5 18 m; R 3 13 20 13 c; o',
    'sit-5':
      's 2 5 .............MM.../............MMqM../...mmmmmmmmmMMMM../..mttttttttmmmmmm./.mmmmmmmmmmmmmmmm./MMMmmmmmmmmmmmmmmm/MMMMmmmmmmmmmmmmmm/MkMMMmmkkkkkmmmmmm/MkMMMmmmwkkmmmmmmM/MMMMMmmmwkkmmmmmmM/MMMMMmmmmmmmmmmmmM/MMMMMMmmmmmmqqmmmM/MkkkkkkmmmmmqqmmMM/MMMMMMmmmmmmmmmMMM/.MMMMmmmmmmmMMMMM./..MMMmmmMMMMMMMM..; o',
    thrown:
      'e 11.5 11 8.8 8.6 W; e 11.5 11 7.6 7.4 B; s 5 5 .......MM..../.......MM..../..mmmmmmmmm../.mmmtttttmmm./MMmmmmmmmmmm./MjMmmmmmmmmmm/MjMmmkkkmmmmm/MMMmmwkkmmmmM/MMMmmmmmmmmmM/MMMMmmmmqqmmM/kkkkkmmmqqmMM/MMMMmmmmmmMM./.MMMmmmmMMM..; D 5 9 6 7 7 6 8 5 5 8 w; o; r 6 19 17 21 h; R 6 19 17 19 W; r 9 20 10 20 r; r 12 20 14 20 n; o',
    movies:
      's 3 2 ........yy......../........yy......../.......yyyy......./.......yyyy......./......yyyyyy....../yyyyyyyyyyyyyyyyyy/.yyyyyyyyyyyyyyyy./..yyyyyyyyyyyyyy../...yyyyyyyyyyyy.../....yyyyyyyyyy..../....yyyyyyyyyy..../...yyyyyyyyyyyy.../...yyyyyyyyyyyy.../..yyyyyy..yyyyyy../..yyyy......yyyy../..yy..........yy..; L 5 17 7 16 11 13 12 13 16 16 18 17 Y; D 11 3 10 5 10 6 c; o; r 4 8 19 8 k; r 5 8 10 11 k; r 13 8 18 11 k; r 6 9 7 9 a; r 14 9 15 9 a; d 6 10 14 10 a; r 10 13 13 13 k',
    furs: 'l 5 9 6 5 9 3 13 3 16 5 17 9 h; r 4 9 17 20 W; R 13 9 17 20 h; R 4 18 17 20 h; R 13 18 17 20 H; r 3 8 18 10 q; R 5 8 16 8 w; R 5 11 6 16 q; R 9 11 10 13 q; R 13 11 15 17 Q; R 13 11 14 17 q; o; p 13 9 16 6 18 8 15 11 q; p 16 6 18 4 20 6 18 8 h; l 19 5 21 2 t; l 20 5 21 3 t; o',
    hats: 'e 13 9.6 5 5.6 y; R 0 11 23 23 y; #r 0 13 23 23; R 7 10 19 11 r; r 4 12 21 13 y; R 4 13 21 13 Y; R 16 5 18 9 Y; o; e 7.5 17.6 2.8 2.8 y; #r 0 19 23 23; R 4 17 11 17 r; r 3 18 12 19 y; R 3 19 12 19 Y; o',
  },
  gus: {
    'honk-25':
      'p 6 21 6 14 5 9 7 5 11 4 14 6 14 10 11 13 11 21 w; R 10 10 12 21 W; r 5 17 12 18 r; o; p 13 6 19 3 19 5 14 8 o; p 13 9 19 12 18 13 12 11 O; o; r 10 7 10 8 k; l 17 7 18 7 y; l 20 7 21 7 y; l 21 2 22 1 y; l 21 14 22 15 y',
    'shoes-5':
      'p 4 8 9 8 11 12 18 14 20 16 20 18 4 18 r; P 4 15 9 15 9 19 4 19 R; L 10 11 12 9 w; L 12 13 14 11 w; L 11 12 12 11 w; r 3 18 20 19 w; r 4 8 9 9 w; E 18.6 16.6 2.4 2.4 w; r 3 20 20 20 W; o',
    'eggs-5':
      'e 11.5 9.5 4.6 4.6 y; r 9 9 9 10 k; r 14 9 14 10 k; r 11 11 12 11 o; d 11 5 12 4 y; d 7 11 16 11 o; o; e 11.5 14 6.6 6.8 w; #r 0 0 23 12; #p 5 12 7 15 9 12 8 11 5 11; #p 10 12 12 15 14 12 14 11 10 11; #p 15 12 17 15 19 12 19 11 15 11; E 14 18 4.6 3 W; E 10.6 15.6 4.6 4 w; D 8 17 14 16 11 19 q; o',
    'keys-5':
      'e 11.5 7 4.6 4.6 y; E 13 8.6 4 3.6 Y; E 10.4 6 4 4 y; r 11 11 12 18 y; r 13 12 15 13 y; r 13 15 14 15 Y; #e 11.5 7 1.9 1.9; o; p 2 21 5 18 9 17 14 17 18 18 21 21 M; L 5 18 9 17 14 17 18 18 m; D 7 20 12 19 16 20 10 21 t; o; d 5 4 18 5 18 14 5 13 c',
    thrown:
      'l 11 1 9 5 11 8 8 11 h; r 2 2 21 21 h; R 2 7 21 7 H; R 2 13 21 13 H; R 2 19 21 19 H; L 9 2 9 7 H; L 16 2 16 7 H; L 5 7 5 13 H; L 12 7 12 13 H; L 19 7 19 13 H; L 9 13 9 19 H; L 16 13 16 19 H; o; p 11 3 13 8 19 5 17 10 21 13 16 14 17 20 12 17 7 20 8 14 3 12 8 10 5 5 10 8 y; o; p 9 9 14 8 15 12 13 15 9 15 8 12 w; R 13 9 15 15 W; p 6 12 9 11 9 13 o; l 10 11 12 11 k; l 11 10 11 12 k; o',
    trouble:
      'p 11 21 11 13 9 10 9 6 12 3 16 3 19 6 19 10 17 13 17 21 w; R 16 11 18 21 W; R 0 6 23 9 k; o; d 20 6 21 5 20 8 21 9 20 7 k; r 11 7 12 8 w; r 11 7 11 8 b; p 10 10 10 12 6 12 6 11 o; o; p 4 2 5 2 6 5 6 10 3 10 3 4 W; L 3 4 3 10 w; o; r 3 11 5 15 m; R 4 12 4 12 t; o',
    feathers:
      'p 4 4 7 5 9 11 8 15 4 11 w; L 4 4 8 15 W; o; l 9 15 10 20 W; p 11 2 14 5 14 12 11 15 9 11 9 5 v; L 11 3 11 15 u; o; p 20 4 19 11 15 15 14 11 17 5 o; L 20 4 14 15 y; o; l 11 16 11 21 u; l 13 16 12 21 y; l 8 16 10 20 W; o',
    hats: 'e 11.5 10 8.6 5.4 w; #r 0 13 23 23; r 5 12 18 17 w; R 5 14 18 17 B; R 5 16 18 16 y; R 15 5 20 12 W; o; s 9 6 ..y../.yyy./..y../y.y.y/.yyy.; l 18 17 20 20 B; l 17 18 18 21 B; o',
  },
  moby: {
    'spout-25':
      'e 10 16 7.6 4.6 b; p 16 15 18 10 21 9 21 13 18 18 b; E 9 18.6 7 2.4 W; r 6 15 6 16 k; l 3 18 6 18 k; E 11 12.6 4 1 a; o; r 9 6 10 10 a; l 9 5 6 3 a; l 10 5 13 3 a; l 5 4 4 7 a; l 14 4 15 7 a; r 9 3 10 5 w; d 5 3 14 3 9 7 w; o',
    'krill-10':
      'e 12 8.5 7 6 q; #e 10.5 10.5 3.4 3.2; #r 0 11 11 23; #r 0 9 7 23; E 13.5 6.5 5 3.4 q; L 11 2 11 6 r; L 15 3 14 7 r; L 18 6 15 9 r; L 19 10 15 10 r; r 5 6 8 8 q; r 7 5 7 6 k; l 5 5 3 3 r; l 4 7 2 6 r; d 8 9 10 8 r; o; e 11.5 12.4 8.4 8 y; #r 0 0 23 12; R 3 13 20 14 c; R 16 15 20 20 Y; R 0 16 15 16 r; r 8 20 15 20 Y; o',
    'bottles-5':
      'p 14 6 17 3 20 6 17 9 n; p 12 7 16 11 10 20 6 20 3 17 3 13 n; P 12 8 14 10 9 18 7 18 5 16 5 14 c; L 8 14 10 16 m; L 9 12 12 15 m; L 6 15 8 17 m; P 14 9 16 11 10 20 6 20 5 19 9 18 N; L 4 14 11 8 l; o; p 17 3 19 1 22 4 20 6 m; o',
    'clams-5':
      'e 11.5 10 9 7.6 u; #r 0 11 23 23; L 11 3 11 11 v; L 12 3 12 11 v; L 6 4 10 11 v; L 17 4 13 11 v; L 3 8 7 11 v; L 20 8 16 11 v; #d 9 3 14 3 4 6 19 6; o; r 4 11 19 14 j; r 5 13 18 14 Q; o; e 11.5 15 8.8 5 u; #r 0 0 23 14; L 11 15 11 20 v; L 12 15 12 20 v; L 6 15 8 19 v; L 17 15 15 19 v; o; e 11.5 12 2.6 2.6 w; E 12.6 13.2 1.6 1.4 W; o; d 11 11 w',
    hats: 'p 3 14 5 8 9 9 11 4 12 4 14 9 18 8 20 14 21 17 2 17 j; L 3 14 5 8 9 9 11 4 12 4 14 9 18 8 20 14 y; R 2 16 21 17 y; o; s 9 8 .www./wwwww/wkwkw/wwwww/.www./.w.w.',
    bath: 'e 12 16 8 4.6 y; p 16 14 21 10 20 17 y; E 13 18.6 7 2 Y; E 14.6 15 3 1.8 Y; e 8.6 8.6 4.2 4.2 y; r 8 11 11 14 y; o; r 8 7 8 8 k; r 2 9 5 10 o; r 3 11 5 11 O; o; d 7 6 8 6 c',
    thrown:
      'e 12 11 9 9 y; #e 7 8 8 8; E 15 16 5 4 Y; E 13 13.6 6 5 y; #e 7 8 8 8; o; e 9 10 5.4 3.6 b; p 13 9 15 5 18 5 17 9 14 12 b; E 8.6 12.4 5 1.6 W; r 6 9 6 10 k; o; d 4 4 19 3 3 18 w; d 11 3 20 20 u',
    inside:
      'r 2 2 21 21 R; r 3 14 20 20 Q; e 11.5 18 8 3 q; o; r 11 6 11 14 M; p 12 5 17 11 12 11 w; p 10 7 10 11 6 11 W; p 5 13 18 13 16 17 7 17 m; R 5 13 18 13 t; o; p 3 2 7 2 5 6 w; p 8 2 11 2 9 4 w; p 13 2 16 2 14 4 w; p 17 2 21 2 19 6 w; p 3 21 6 21 4 18 w; p 17 21 21 21 19 18 w; o',
    kinds:
      'e 11.5 15 9 9.6 r; e 11.5 15 7.6 8 o; e 11.5 15 6.2 6.4 y; e 11.5 15 4.8 4.8 n; e 11.5 15 3.4 3.2 v; #e 11.5 15 2 1.8; #r 0 15 23 23; o; e 5 16 3 2.6 w; e 9 17 3 2.6 w; e 14.4 17 3 2.6 w; e 18.4 16 3 2.6 w; #r 0 17 23 23; r 2 16 21 20 b; R 2 19 21 20 B; D 4 15 5 15 9 16 14 16 18 15 w; L 3 18 5 17 7 18 9 17 11 18 13 17 15 18 17 17 20 18 a; o',
  },
  brick: {
    'click-25':
      'p 4 20 4 12 7 6 11 4 10 8 8 11 11 13 14 9 15 5 19 9 19 15 16 20 o; L 5 12 8 7 t; R 0 18 23 23 O; o; l 12 1 12 3 w; l 8 1 9 2 w; l 16 1 15 3 w',
    'lump-5':
      'e 11.5 14 8.6 6.4 o; e 8 11 4 4 o; E 14 17.6 7 3 O; E 8 9.6 2.4 1.6 t; #e 17.6 8 4 4; L 14 11 15 13 O; L 17 12 18 14 O; o; d 19 7 21 5 20 10 o',
    'bricks-10':
      'r 2 15 10 19 r; R 2 18 10 19 R; R 2 15 10 15 q; o; r 12 15 20 19 r; R 12 18 20 19 R; R 12 15 20 15 q; o; r 7 9 15 13 r; R 7 12 15 13 R; R 7 9 15 9 q; o; r 8 3 14 7 y; R 8 6 14 7 Y; r 6 7 16 7 y; o',
    'cactus-5':
      'r 9 4 13 17 n; r 4 8 6 12 n; r 6 11 9 13 n; r 16 6 18 10 n; r 13 9 16 11 n; R 12 4 13 17 N; o; p 6 16 16 16 15 21 7 21 O; R 6 16 16 17 o; o; s 15 14 r.r/rrr/.r.; d 10 6 10 9 11 12 5 9 17 7 c',
    hats: 'e 11.5 12 7 7 y; #r 0 14 23 23; r 10 4 13 13 y; E 9 9 2 3 c; o; r 2 14 21 17 y; R 2 16 21 17 Y; o; d 11 6 11 9 w',
    thrown:
      'r 14 2 21 21 r; L 14 7 21 7 R; L 14 12 21 12 R; L 14 17 21 17 R; L 17 2 17 7 R; L 19 7 19 12 R; L 17 12 17 17 R; L 19 17 19 21 R; o; r 4 8 11 14 o; R 4 13 11 14 O; r 6 10 6 11 k; r 9 10 9 11 k; o; l 1 7 2 7 w; l 1 11 2 11 w; l 1 15 2 15 w',
    museum:
      'p 2 8 11 2 12 2 21 8 c; R 2 7 21 8 t; o; r 4 10 6 17 c; r 10 10 13 17 c; r 17 10 19 17 c; R 6 10 6 17 t; R 12 10 13 17 t; R 19 10 19 17 t; o; r 2 19 21 21 c; R 2 20 21 21 t; o',
    glazes:
      'p 7 4 16 4 15 8 18 12 17 18 14 21 9 21 6 18 5 12 8 8 w; R 5 10 18 11 b; L 7 14 9 16 11 14 13 16 15 14 17 16 b; E 9 7 1 2 a; R 7 19 16 19 B; R 16 4 18 21 W; o',
  },
  nimbo: {
    'drizzle-25':
      'e 7 9 4 3.6 W; e 12 6.6 5 4.6 W; e 17 9 3.6 3.6 W; r 6 9 17 12 W; E 11 4.6 3 2 w; R 4 11 20 12 h; o; l 6 15 5 18 a; l 11 15 10 18 a; l 16 15 15 18 a; l 9 18 8 21 b; l 14 18 13 21 b',
    'cookies-10':
      'e 9 10 7 7 t; E 10.6 11.6 6 6 m; E 8.4 9.4 6 6 t; r 6 7 7 8 M; r 10 6 11 7 M; r 9 11 10 12 M; r 5 12 6 13 M; o; e 16.6 16 5 5 n; E 15.6 15 3 3 l; o; l 14 16 16 18 w; l 16 18 19 14 w',
    'plant-5':
      'l 11 8 11 15 N; l 12 8 12 15 n; e 7.6 11 3 1.8 n; e 15.6 12 3 1.8 n; o; e 11.5 6 4.4 4.4 y; E 11.5 6 1.8 1.8 m; o; p 6 15 17 15 15 21 8 21 O; R 6 15 17 16 o; o',
    'pad-5':
      'p 3 18 4 9 7 7 16 7 19 9 20 18 17 19 14 15 9 15 6 19 v; R 4 7 19 8 u; o; r 6 11 10 12 w; r 7 10 8 13 w; r 14 10 15 11 r; r 17 12 17 13 y; o; s 9 2 y.y.y/yyyyy',
    hats: 'e 6 15 3.6 3.6 b; e 11.5 14 5 4.6 b; e 17 15 3.6 3.6 b; r 6 14 17 19 b; E 10 11.6 2.6 1.4 a; o; r 7 13 16 17 k; r 9 14 10 16 a; r 13 14 14 16 a; o; r 8 2 15 8 j; R 8 7 15 8 r; r 5 9 18 9 j; o',
    thrown:
      'e 6 8 4 3.6 W; e 11 6 5 4.6 W; e 17 8 4 3.6 W; r 6 8 17 11 W; E 10 4 3 2 w; o; p 9 11 14 11 14 15 18 15 11.5 21 5 15 9 15 n; R 12 11 13 19 N; o',
    retro:
      'p 3 2 18 2 21 5 21 21 3 21 b; R 19 5 21 21 B; r 7 2 15 8 W; r 12 3 13 7 j; r 6 12 18 21 w; L 8 15 16 15 h; L 8 18 14 18 h; o',
    skies:
      'e 7 8 5 5 y; E 6 7 3 3 c; o; e 9 14 3.6 3.4 W; e 14 12 4.6 4.4 W; e 18 14.6 3 3 W; r 9 13 18 17 W; E 13 10 2.4 1.6 w; R 6 16 21 17 h; o; l 9 19 8 21 a; l 17 19 16 21 a; p 13 18 11 21 13 21 12 23 15 20 13 20 14 18 y',
  },
  nook: {
    'pies-10':
      'p 3 12 20 12 17 19 6 19 h; R 3 12 20 13 W; o; e 11.5 10.6 8 3.4 t; r 4 10 19 12 t; E 10 9 5 1.4 c; R 7 9 8 11 R; R 11 8 12 10 R; R 15 9 16 11 R; o; l 8 5 7 3 w; l 12 4 13 2 w; l 16 5 15 3 w',
    'rings-25':
      'r 5 2 17 21 m; R 5 2 6 21 t; R 16 2 17 21 M; o; e 11.5 12 4.4 4.4 y; E 12.6 13 3.4 3.4 Y; E 11.2 11.6 3 3 y; e 11.5 12 1.8 1.8 r; d 11 11 q; o; l 2 9 2 14 w; l 20 9 20 14 w; d 7 4 15 4 7 19 15 19 y',
    'mats-5':
      'p 4 10 19 10 22 19 1 19 m; L 4 10 19 10 t; L 2 18 21 18 M; p 6 12 17 12 19 17 4 17 q; p 7 13 16 13 17 16 6 16 t; o; r 7 5 10 13 r; R 7 5 10 6 o; e 9.4 13.4 3 1.6 r; R 7 14 11 14 w; o; r 13 5 16 13 r; R 13 5 16 6 o; e 15.4 13.4 3 1.6 r; R 13 14 17 14 w; o',
    'garden-5':
      'r 3 15 20 20 O; R 3 15 20 16 o; R 3 20 20 20 R; o; l 6 14 6 9 N; l 12 14 12 6 N; l 17 14 17 9 N; e 6 7.4 2.4 2.4 q; E 6 7.4 .8 .8 w; e 12 4.6 2.6 2.6 y; E 12 4.6 .8 .8 w; e 17 7.4 2.4 2.4 b; E 17 7.4 .8 .8 w; o',
    hats: 'p 11.5 9 2 15 21 15 h; R 2 14 21 15 H; r 4 15 19 20 w; R 4 20 19 20 W; r 10 16 13 20 k; o; r 8 2 15 8 j; R 8 6 15 7 r; r 6 8 17 9 j; o',
    thrown:
      'r 7 5 17 13 w; R 15 5 17 13 h; R 10 7 13 13 k; R 11 9 12 10 h; r 8 14 9 16 H; r 14 14 15 16 H; o; l 2 6 5 6 a; l 1 9 5 9 a; l 2 12 5 12 a; r 4 19 19 21 n; R 4 20 19 21 N; o',
    shell:
      'r 2 4 21 19 j; R 2 4 21 6 h; o; d 4 5 r; d 6 5 y; d 8 5 n; l 5 9 7 11 l; l 7 11 5 13 l; l 9 14 13 14 l; r 15 10 18 16 w; R 16 12 17 16 k',
    painted:
      'r 4 9 15 20 h; R 4 9 6 20 W; R 14 9 15 20 H; o; r 3 7 16 9 W; R 5 7 9 12 q; R 11 7 13 15 v; R 3 7 16 7 y; o; l 13 6 18 1 m; l 14 6 19 1 t; r 17 11 21 13 o; r 17 14 21 16 n; r 17 17 21 19 b; o',
  },
};
OWN.unknown = { unknown: 's 8 6 .wwwwww./wwwwwwww/www..www/.....www/....www./...www../...ww.../......../...ww.../...ww...; o' };

const N = 24;
function draw(src) {
  const gold = src[0] === '*',
    out = Array(N * N).fill('.');
  let cur = Array(N * N).fill('.');
  const flush = () => cur.forEach((c, i) => c !== '.' && (out[i] = c));
  for (const st of (gold ? src.slice(1) : src)
    .split(';')
    .map(s => s.trim())
    .filter(Boolean)) {
    let [op, ...a] = st.split(/\s+/),
      hole = op[0] === '#';
    if (hole) op = op.slice(1);
    if (op === 'o') {
      const add = [];
      for (let y = 1; y < N - 1; y++)
        for (let x = 1; x < N - 1; x++)
          if (cur[y * N + x] === '.' && [1, -1, N, -N].some(d => cur[y * N + x + d] !== '.')) add.push(y * N + x);
      add.forEach(i => (cur[i] = 'k'));
      flush();
      cur = Array(N * N).fill('.');
      continue;
    }
    const inside = op !== op.toLowerCase(),
      C = hole ? '.' : a.at(-1),
      n = a.map(Number);
    const put = (x, y, c = C) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x < 0 || y < 0 || x >= N || y >= N) return;
      const i = y * N + x;
      if (!inside || cur[i] !== '.') cur[i] = c;
    };
    const all = f => {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (f(x, y)) put(x, y);
    };
    const pts = [];
    if (!hole) n.pop();
    switch (op.toLowerCase()) {
      case 'e':
        for (const i of [0, 1]) if (Number.isInteger(n[i] + n[i + 2])) n[i + 2] += 0.35; /* no lone pixel at the ends */
        all((x, y) => ((x - n[0]) / n[2]) ** 2 + ((y - n[1]) / n[3]) ** 2 <= 1);
        break;
      case 'r':
        all((x, y) => x >= n[0] && y >= n[1] && x <= n[2] && y <= n[3]);
        break;
      case 'd':
        for (let i = 0; i + 1 < n.length; i += 2) put(n[i], n[i + 1]);
        break;
      case 's':
        a[2].split('/').forEach((r, y) => [...r].forEach((c, x) => c !== '.' && put(+a[0] + x, +a[1] + y, c)));
        break;
      case 'p':
      case 'l': {
        for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]);
        const seg = op.toLowerCase() === 'p' ? [...pts, pts[0]] : pts;
        for (let i = 0; i + 1 < seg.length; i++) {
          const [[x0, y0], [x1, y1]] = [seg[i], seg[i + 1]],
            k = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
          for (let j = 0; j <= k; j++) put(x0 + ((x1 - x0) * j) / k, y0 + ((y1 - y0) * j) / k);
        }
        if (op.toLowerCase() === 'p')
          all((x, y) => {
            let q = false;
            pts.forEach(([ax, ay], i) => {
              const [bx, by] = pts[(i + 1) % pts.length];
              if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) q = !q;
            });
            return q;
          });
        break;
      }
      default:
        throw Error('? ' + st);
    }
    for (const c of op.toLowerCase() === 's' ? '' : C) if (c !== '.' && !PAL[c]) throw Error('colour ' + st);
  }
  flush();
  return { px: out.join(''), gold };
}
const ICONS = { shared: {}, ...Object.fromEntries(Object.keys(OWN).map(k => [k, {}])) };
for (const [g, l] of Object.entries({ shared: SHARED, ...OWN }))
  for (const [id, s] of Object.entries(l))
    try {
      ICONS[g][id] = draw(s);
    } catch (e) {
      throw Error(g + ' ' + id + ': ' + e.message);
    }

/* what the page gets: the runs of one colour, as a number and a letter ("12.3k" is twelve empty and three dark) */
const pack = ({ px, gold }) =>
  (gold ? '*' : '') + px.replace(/(.)\1*/g, (r, c) => (r.length > 1 ? r.length : '') + c).replace(/\d*\.$/, '');
if (process.argv[2] === 'json') writeFileSync('/tmp/icons.json', JSON.stringify({ ICONS, PAL, TILES, GOLD }));
else if (process.argv[2]) {
  const q = v => `'${v}'`,
    key = k => (/^\w+$/.test(k) ? k : q(k));
  const obj = (o, f, pad) =>
    `{\n${Object.entries(o)
      .map(([k, v]) => `${pad}  ${key(k)}: ${f(v, pad + '  ')},`)
      .join('\n')}\n${pad}}`;
  writeFileSync(
    process.argv[2],
    `/* Made by tools/badges.mjs from the drawings there; don't edit by hand. icons.js turns it into pictures. */
export const COLOURS = ${obj(PAL, q, '')};
/* middle, light edge, dark edge */
export const TILES = ${obj(TILES, v => `[${v.map(q).join(', ')}]`, '')};
export const GOLD = [${GOLD.map(q).join(', ')}];
/* runs of one colour, from the top left, row by row: '12.3k' is twelve empty pixels and three dark ones; '*' is a golden frame */
export const ICONS = ${obj(ICONS, (g, p) => obj(g, v => q(pack(v)), p), '')};

`,
  );
}

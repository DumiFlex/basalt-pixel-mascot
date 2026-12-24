/* Draws the starter mascot: node tools/morel.mjs writes starter/morel.png, bee.png and bits.png.
   It is kept plain on purpose, a few flat colours and dots for eyes, so that it shows what the format can do and not how
   well somebody draws. You don't need this to make your own: any drawing program will do. */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crc32, deflateSync } from 'node:zlib';

const CELL = 40,
  COLUMNS = 8,
  LINE = '#33202a';
const LOOKS = {
  morel: { cap: '#e24848', brim: '#aa2c3e', dots: '#fff7e8', body: '#fbe3bd', shade: '#dfb98c' },
  bee: { cap: '#ffc83d', brim: '#d98a1f', dots: '#33202a', body: '#fff0d2', shade: '#e2c08f', wing: '#d8efff' },
};

/* ---- a small canvas: every shape gets its dark line by itself ---- */
class Grid {
  constructor(w, h) {
    Object.assign(this, { w, h, px: new Array(w * h).fill(null) });
  }
  set(x, y, c) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c;
  }
  get(x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.px[y * this.w + x] : null;
  }
  box(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
    return this;
  }
  rows(x, y, l, colours) {
    l.forEach((r, j) => [...r].forEach((k, i) => colours[k] && this.set(x + i, y + j, colours[k])));
    return this;
  }
  put(o, x = 0, y = 0) {
    o.px.forEach((c, i) => c && this.set(x + (i % o.w), y + ((i / o.w) | 0), c));
    return this;
  }
  /* a shape on top, with a line round it */
  shape(fn) {
    const s = new Grid(this.w, this.h);
    fn(s);
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++)
        if (!s.get(x, y) && (s.get(x - 1, y) || s.get(x + 1, y) || s.get(x, y - 1) || s.get(x, y + 1))) this.set(x, y, LINE);
    return this.put(s);
  }
}

/* ---- Morel, one picture. It looks to the right ----
   up      feet off the ground            sink    the body goes down by so much, the feet stay
   wide    the cap is wider and flatter   lean    the cap goes to the side
   eyes    open shut happy wide sad       mouth   none smile open sad
   arms    [left, right]: where the hand is, seen from the shoulder
   feet    [left, right]: how far [forward, up]                                   */
const STAND = {
  up: 0,
  sink: 0,
  wide: 0,
  lean: 0,
  eyes: 'open',
  mouth: 'smile',
  arms: [
    [-2, 4],
    [2, 4],
  ],
  feet: [
    [0, 0],
    [0, 0],
  ],
};
function morel(pose, look) {
  const p = { ...STAND, ...pose },
    c = LOOKS[look],
    g = new Grid(CELL, CELL),
    ground = 37 - p.up,
    down = p.sink,
    neck = 21 - p.up + down,
    x = 20 + Math.round(p.lean / 2);
  if (c.wing) g.shape(s => s.box(x - 14, neck + 3, 7, 3, c.wing).box(x - 13, neck + 6, 5, 2, c.wing));
  for (const [i, at] of [13, 21].entries()) {
    const [f, u] = p.feet[i];
    g.shape(s => s.box(at + f, ground - 5 - u, 5, 5, i ? c.body : c.shade));
  }
  /* the body, a block with the corners off */
  const tall = Math.max(5, ground - 3 - neck);
  g.shape(s => {
    s.box(x - 7, neck, 14, tall - 1, c.body).box(x - 6, neck + tall - 1, 12, 1, c.body);
    s.box(x - 7, neck, 3, tall - 1, c.shade);
    if (c.wing) s.box(x - 7, neck + tall - 4, 14, 2, c.cap);
  });
  /* the cap: half a circle, a darker brim and three dots */
  const w = 15 + p.wide,
    h = 14 - p.wide,
    cx = 20 + p.lean,
    top = neck - h;
  g.shape(s => {
    for (let y = 0; y < h; y++) {
      const half = Math.round(w * Math.sqrt(1 - ((h - y - 0.5) / h) ** 2)),
        slip = Math.round((p.lean * (h - y)) / h / 2);
      s.box(cx - half + slip, top + y, half * 2, 1, c.cap);
    }
    s.box(cx - w, neck, w * 2, 2, c.brim);
    const dot = (a, b, n) => {
      const q = new Grid(CELL, CELL);
      q.box(cx + a + 1, top + b, n - 2, n, c.dots).box(cx + a, top + b + 1, n, n - 2, c.dots);
      q.px.forEach((v, i) => v && s.px[i] === c.cap && (s.px[i] = v));
    };
    if (c.wing)
      for (const a of [-9, -1, 7])
        for (let y = 0; y < h; y++) for (let i = 0; i < 3; i++) s.get(cx + a + i, top + y) && s.set(cx + a + i, top + y, c.dots);
    else {
      dot(-10, h - 7, 5);
      dot(-2, 2, 5);
      dot(6, h - 6, 4);
    }
  });
  if (c.wing && top > 4)
    g.shape(s =>
      s
        .box(cx - 5, top - 3, 1, 3, LINE)
        .box(cx + 4, top - 3, 1, 3, LINE)
        .box(cx - 6, top - 3, 2, 1, c.dots)
        .box(cx + 4, top - 3, 2, 1, c.dots),
    );
  /* the face, a little to the right: that is where it looks */
  const fy = neck + Math.min(4, Math.max(2, tall - 8)),
    face = [x - 1, x + 4];
  for (const e of face) {
    if (p.eyes === 'open') g.box(e, fy, 2, 3, LINE);
    if (p.eyes === 'wide') g.box(e, fy - 1, 2, 4, LINE);
    if (p.eyes === 'shut') g.box(e - 1, fy + 2, 3, 1, LINE);
    if (p.eyes === 'happy')
      g.box(e - 1, fy + 1, 1, 1, LINE)
        .box(e, fy, 1, 1, LINE)
        .box(e + 1, fy + 1, 1, 1, LINE);
    if (p.eyes === 'sad') g.box(e, fy + 1, 2, 2, LINE);
  }
  const mx = x + 2,
    my = fy + 4;
  if (p.mouth === 'smile') g.box(mx, my, 2, 1, LINE);
  if (p.mouth === 'open') g.box(mx - 1, my - 1, 3, 3, LINE).box(mx, my + 1, 1, 1, '#e8737f');
  if (p.mouth === 'sad') g.box(mx - 1, my + 1, 4, 1, LINE);
  /* arms, two pixels thick */
  p.arms.forEach((a, i) => {
    if (!a) return;
    const sx = i ? x + 7 : x - 8,
      sy = neck + 8 - Math.min(3, Math.max(0, 11 - tall)),
      n = Math.max(Math.abs(a[0]), Math.abs(a[1]), 1);
    g.shape(s => {
      for (let k = 0; k <= n; k++)
        s.box(sx + Math.round((a[0] * k) / n) - (i ? 0 : 1), sy + Math.round((a[1] * k) / n) - 1, 2, 2, i ? c.body : c.shade);
    });
    /* no line where the arm joins the body */
    g.box(i ? sx - 1 : sx, sy - 1, 1, 2, i ? c.body : c.shade);
  });
  if (p.book) {
    /* a notebook in front of it, and a pencil in the right hand */
    const [bx, by] = [x + 5, neck + 10];
    g.shape(s =>
      s
        .box(bx, by, 9, 6, '#fffdf4')
        .box(bx, by, 2, 6, '#5a8fd8')
        .box(bx + 3, by + 2, p.book, 1, '#9aa3b8'),
    );
    if (p.pen !== undefined)
      g.shape(s => s.box(bx + 3 + p.pen, by - 1, 1, 3, '#ffc83d').box(bx + 4 + p.pen, by - 2, 3, 2, c.body));
  }
  /* where the scarf and what it holds go in this picture, for `neck` and `hand` in mascot.json */
  const arm = p.arms[1] || [2, 4];
  g.at = {
    neck: [x, neck + Math.min(10, tall - 3)],
    hand: [x + 8 + arm[0], Math.min(31, neck + 8 - Math.min(3, Math.max(0, 11 - tall)) + arm[1])],
  };
  return g;
}

const UP = [
    [-4, -5],
    [4, -5],
  ],
  OUT = [
    [-5, 0],
    [5, 0],
  ];
/* ---- the sheet, a row each ---- */
const ROWS = [
  /* 0 idle: stand, breathe in, breathe out, blink */
  [{}, { sink: 1 }, {}, { eyes: 'shut' }],
  /* 1 walk */
  [
    {
      feet: [
        [-2, 0],
        [3, 0],
      ],
      arms: [
        [-1, 4],
        [3, 3],
      ],
    },
    {
      feet: [
        [0, 1],
        [2, 0],
      ],
      up: 0,
      sink: -1,
    },
    {
      feet: [
        [2, 2],
        [0, 0],
      ],
      sink: -1,
    },
    {
      feet: [
        [4, 0],
        [-3, 0],
      ],
      arms: [
        [-3, 3],
        [1, 4],
      ],
    },
    {
      feet: [
        [2, 0],
        [-1, 1],
      ],
      sink: -1,
    },
    {
      feet: [
        [0, 0],
        [1, 2],
      ],
      sink: -1,
    },
  ],
  /* 2 run: leans forward, arms behind it */
  [
    {
      feet: [
        [-4, 1],
        [4, 0],
      ],
      lean: 2,
      arms: [
        [-5, 1],
        [2, 3],
      ],
    },
    {
      feet: [
        [-1, 2],
        [1, 0],
      ],
      lean: 2,
      arms: [
        [-5, 1],
        [2, 3],
      ],
      sink: 1,
    },
    {
      feet: [
        [3, 1],
        [-3, 2],
      ],
      lean: 2,
      up: 2,
      arms: [
        [-5, 0],
        [2, 3],
      ],
    },
    {
      feet: [
        [4, 0],
        [-4, 1],
      ],
      lean: 2,
      arms: [
        [-5, 1],
        [2, 3],
      ],
    },
    {
      feet: [
        [1, 0],
        [-1, 2],
      ],
      lean: 2,
      arms: [
        [-5, 1],
        [2, 3],
      ],
      sink: 1,
    },
    {
      feet: [
        [-3, 2],
        [3, 1],
      ],
      lean: 2,
      up: 2,
      arms: [
        [-5, 0],
        [2, 3],
      ],
    },
  ],
  /* 3 work: takes a notebook out (2), writes (4), puts it away (2) */
  [
    {
      arms: [
        [-2, 4],
        [-1, 5],
      ],
      eyes: 'shut',
    },
    { arms: [[-2, 4], null], book: 1 },
    { arms: [[-2, 4], null], book: 1, pen: 0 },
    { arms: [[-2, 4], null], book: 3, pen: 2, sink: 1 },
    { arms: [[-2, 4], null], book: 4, pen: 3 },
    { arms: [[-2, 4], null], book: 5, pen: 1, sink: 1 },
    { arms: [[-2, 4], null], book: 5, eyes: 'happy' },
    {
      arms: [
        [-2, 4],
        [-1, 5],
      ],
      eyes: 'happy',
    },
  ],
  /* 4 happy: hops with both arms up */
  [
    { sink: 2, arms: OUT, eyes: 'happy', mouth: 'open' },
    { up: 2, arms: UP, eyes: 'happy', mouth: 'open' },
    { up: 5, arms: UP, eyes: 'happy', mouth: 'open' },
    { up: 5, arms: UP, eyes: 'happy', mouth: 'open' },
    { up: 2, arms: UP, eyes: 'happy', mouth: 'open' },
    { sink: 2, arms: OUT, eyes: 'happy', mouth: 'open' },
  ],
  /* 5 sad */
  [
    {
      sink: 1,
      eyes: 'sad',
      mouth: 'sad',
      arms: [
        [-1, 5],
        [1, 5],
      ],
    },
    {
      sink: 2,
      eyes: 'sad',
      mouth: 'sad',
      arms: [
        [-1, 4],
        [1, 4],
      ],
    },
    {
      sink: 2,
      eyes: 'shut',
      mouth: 'sad',
      arms: [
        [-1, 4],
        [1, 4],
      ],
    },
    {
      sink: 1,
      eyes: 'sad',
      mouth: 'sad',
      arms: [
        [-1, 5],
        [1, 5],
      ],
    },
  ],
  /* 6 sleep: the cap comes down like a blanket */
  [2, 3, 4, 3].map(n => ({ sink: n, wide: 1, eyes: 'shut', mouth: 'none', arms: [null, null] })),
  /* 7 wave */
  [
    {
      arms: [
        [-2, 4],
        [5, -2],
      ],
    },
    {
      arms: [
        [-2, 4],
        [5, -5],
      ],
      eyes: 'happy',
      mouth: 'open',
    },
    {
      arms: [
        [-2, 4],
        [7, -4],
      ],
      eyes: 'happy',
      mouth: 'open',
    },
    {
      arms: [
        [-2, 4],
        [5, -5],
      ],
      eyes: 'happy',
      mouth: 'open',
    },
  ],
  /* 8 eat */
  [
    {
      mouth: 'open',
      arms: [
        [-2, 4],
        [4, -1],
      ],
    },
    {
      mouth: 'open',
      arms: [
        [-2, 4],
        [4, -1],
      ],
      sink: 1,
    },
    {
      mouth: 'smile',
      eyes: 'shut',
      arms: [
        [-2, 4],
        [4, 0],
      ],
    },
    {
      mouth: 'none',
      eyes: 'shut',
      arms: [
        [-2, 4],
        [4, 0],
      ],
      sink: 1,
    },
  ],
  /* 9 fall (2), and from column 2 on carry (6) */
  [
    {
      up: 2,
      arms: UP,
      eyes: 'wide',
      mouth: 'open',
      feet: [
        [-2, 0],
        [2, 1],
      ],
    },
    {
      up: 2,
      arms: [
        [-6, -3],
        [6, -3],
      ],
      eyes: 'wide',
      mouth: 'open',
      feet: [
        [-1, 1],
        [3, 0],
      ],
    },
    ...[
      {
        feet: [
          [-2, 0],
          [3, 0],
        ],
      },
      {
        feet: [
          [0, 1],
          [2, 0],
        ],
        sink: -1,
      },
      {
        feet: [
          [2, 2],
          [0, 0],
        ],
        sink: -1,
      },
      {
        feet: [
          [4, 0],
          [-3, 0],
        ],
      },
      {
        feet: [
          [2, 0],
          [-1, 1],
        ],
        sink: -1,
      },
      {
        feet: [
          [0, 0],
          [1, 2],
        ],
        sink: -1,
      },
    ].map(x => ({
      ...x,
      arms: [
        [-2, 4],
        [6, 0],
      ],
    })),
  ],
  /* 10 puff, the one thing only a mushroom does: squash, and up */
  [
    { sink: 2 },
    {
      sink: 5,
      wide: 3,
      eyes: 'shut',
      arms: [
        [-4, 2],
        [4, 2],
      ],
    },
    { sink: 7, wide: 4, eyes: 'shut', arms: [null, null] },
    { sink: -3, wide: -3, eyes: 'happy', mouth: 'open', arms: OUT },
    { sink: -4, wide: -3, eyes: 'happy', mouth: 'open', arms: UP },
    { sink: -1, wide: -1, eyes: 'happy', mouth: 'open' },
    { sink: 1, wide: 1 },
    {},
  ],
];

/* ---- small pictures, side by side in bits.png ---- */
const INK = {
  k: LINE,
  g: '#6fbf5a',
  G: '#3f8a48',
  b: '#60b0e8',
  B: '#2f78b8',
  w: '#fff7e8',
  o: '#c98a4a',
  O: '#8a5630',
  y: '#ffd45e',
  r: '#e24848',
  R: '#aa2c3e',
};
export const BITS = {
  leaf: [
    '......kk........',
    '.....kggkkkk....',
    '....kgggggggkk..',
    '...kggGGGGGgggk.',
    '..kgGgggggggggk.',
    '.kggggggggggkk..',
    'kGkkkkkkkkkk....',
    '.k..............',
  ],
  can: [
    '....kkkk........',
    '...k....k.......',
    '..kkkkkkkk...kk.',
    '..kbbbbbBkk.kbbk',
    '..kbwbbbBkbkkbk.',
    '..kbwbbbBkbbbk..',
    '..kbbbbbBkkkk...',
    '..kbbbbBBk......',
    '..kkkkkkkk......',
  ],
  acorn: [
    '....k....',
    '..kkkkk..',
    '.kOOOOOk.',
    'kOOOOOOOk',
    'kkkkkkkkk',
    'kowooooOk',
    'kowooooOk',
    '.kooooOk.',
    '..koOOk..',
    '...kkk...',
  ],
  scarf: ['.kkkkkkkkkkkkkk.', 'kgggggggggggggGk', '.kkkkkkkkkggGkk.', '.........kggGk..', '.........kkkkk..'],
  lantern: ['...kk...', '..k..k..', '.kkkkkk.', '.kywwyk.', '.kwwwyk.', '.kywwyk.', '.kkkkkk.', '..kkkk..'],
  cape: [
    '..kkkkkkkkkkkkkkkkkkkkkkkkkk..',
    '.kBBBBBBBBBBBBBBBBBBBBBBBBBBk.',
    '.kBbbbbbbbbbbbbbbbbbbbbbbbbBk.',
    'kBBbbbbbbbbbbbbbbbbbbbbbbbbBBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBbbbbbbbbbbbbbbbbbbbbbbbbbbBk',
    'kBBBBBkBBBBBBkkkkBBBBBBkBBBBBk',
    '.kkkkk.kkkkkk....kkkkkk.kkkkk.',
  ],
};

/* ---- to disk ---- */
function png({ w, h, px }) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  px.forEach((c, i) => {
    if (!c) return;
    const at = ((i / w) | 0) * (w * 4 + 1) + 1 + (i % w) * 4;
    raw.writeUInt32BE(((parseInt(c.slice(1), 16) << 8) | 255) >>> 0, at);
  });
  const part = (t, d) => {
    const b = Buffer.concat([Buffer.alloc(4), Buffer.from(t, 'latin1'), d, Buffer.alloc(4)]);
    b.writeUInt32BE(d.length, 0);
    b.writeUInt32BE(crc32(b.subarray(4, 8 + d.length)), 8 + d.length);
    return b;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(w, 0);
  head.writeUInt32BE(h, 4);
  head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    part('IHDR', head),
    part('IDAT', deflateSync(raw, { level: 9 })),
    part('IEND', Buffer.alloc(0)),
  ]);
}
const save = (name, g) => writeFileSync(fileURLToPath(new URL(`../starter/${name}`, import.meta.url)), png(g));
for (const look of Object.keys(LOOKS)) {
  const sheet = new Grid(CELL * COLUMNS, CELL * ROWS.length);
  ROWS.forEach((l, y) => l.forEach((pose, x) => sheet.put(morel(pose, look), x * CELL, y * CELL)));
  save(`${look}.png`, sheet);
}
const bits = Object.entries(BITS),
  wide = l => Math.max(...l.map(r => r.length)),
  strip = new Grid(
    bits.reduce((s, [, l]) => s + wide(l), 0),
    Math.max(...bits.map(([, l]) => l.length)),
  );
let at = 0;
for (const [name, l] of bits) {
  strip.rows(at, 0, l, INK);
  console.log(`"${name}": { "file": "bits.png", "at": [${at}, 0, ${wide(l)}, ${l.length}] }`);
  at += wide(l);
}
save('bits.png', strip);
if (process.argv.includes('--points')) console.log(JSON.stringify(ROWS.map(l => l.map(pose => morel(pose, 'morel').at))));

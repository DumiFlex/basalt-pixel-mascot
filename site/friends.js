/* What each mascot's page says and shows behind him. The page itself is friend.js and works the same for all of them. */
import { scene as columns, setup as knock } from './columns.js?v=129';
const hash = n => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
/* p: { w, h, base, box(colour, x, y, width, height) }, in drawn pixels; base is the ground he stands on */
const sky = (p, colours) => colours.forEach((c, i, l) => p.box(c, 0, p.base * (i / l.length) ** 1.1, p.w, p.h));
const stars = (p, dim, lit) => {
  for (let i = 0; i < p.w / 6; i++) p.box(i % 5 ? dim : lit, hash(i) * p.w, 8 + hash(i + 300) * p.base * 0.5, 1, 1);
};
const disc = (p, c, cx, cy, r) => {
  for (let j = -r; j <= r; j++) {
    const half = Math.round(Math.sqrt(r * r - j * j));
    p.box(c, cx - half, cy + j, half * 2 + 1, 1);
  }
};
/* a row of round tops: leaves, bushes or far hills */
const tops = (p, c, top, r, seed, rough = 22) => {
  for (let i = -1; i * r * 0.8 < p.w + r; i++) {
    const cx = i * r * 0.8,
      cy = p.base * top + (hash(i + seed) - 0.5) * rough + 6 * Math.sin(i / 2.3 + seed);
    for (let j = -r; j < p.h; j++) {
      const half = j < 0 ? Math.sqrt(r * r - j * j) : r;
      p.box(c, cx - half, cy + j, Math.round(half * 2), 1);
    }
  }
};
const peaks = (p, c, snow, top, wide, seed) => {
  for (let x = 0; x < p.w; x++) {
    const at = x / wide + seed,
      i = Math.floor(at),
      to = Math.abs(at - i - 0.5) * 2,
      high = p.base * (top + to * 0.24 * (0.7 + hash(i + seed) * 0.6)) + hash(x >> 1) * 2;
    p.box(c, x, high, 1, p.h);
    if (to < 0.3) p.box(snow, x, high, 1, Math.round((0.3 - to) * 34 + hash(x) * 3));
  }
};
const water = (p, top, colours) => {
  const y = Math.round(p.base * top);
  p.box(colours[0], 0, y, p.w, p.h);
  p.box(colours[2], 0, y, p.w, 1);
  for (let i = 0; i < p.w / 5; i++) {
    const down = hash(i + 40);
    p.box(colours[down > 0.6 ? 1 : 2], hash(i + 20) * p.w, y + 3 + down * (p.base - y), 3 + Math.round(down * 9), 1);
  }
};

const rollo = p => {
  sky(p, ['#101a20', '#12222a', '#153031', '#1a3d37', '#22503f']);
  stars(p, '#5f8580', '#e6f0c8');
  tops(p, '#1b4438', 0.6, 9, 5);
  tops(p, '#163a30', 0.74, 13, 40);
  tops(p, '#112d27', 0.87, 17, 90);
  for (let i = 0; i < p.w / 26; i++) {
    const a = hash(i + 70) * p.w,
      b = p.base * (0.72 + hash(i + 71) * 0.24);
    p.box('#f2ffb0', a, b, 1, 1);
    p.box('#8fc45e', a - 1, b, 1, 1);
    p.box('#8fc45e', a + 1, b, 1, 1);
  }
  /* the branch he can hang from */
  for (let i = 0; i < p.w; i++) {
    const low = 5 + Math.round(hash(i >> 4) * 1.4);
    p.box('#5a3c2c', i, 0, 1, low);
    p.box('#7a5439', i, low - 3, 1, 1);
    p.box('#38241c', i, low, 1, 1);
  }
  for (let i = 0; i < p.w / 22; i++) {
    const a = 8 + i * 22 + hash(i + 9) * 12,
      long = 4 + Math.floor(hash(i + 12) * 4);
    for (let j = 0; j < long; j++) {
      const half = Math.round(Math.sin(((j + 0.8) / (long + 0.6)) * Math.PI) * 2);
      p.box(i % 3 ? '#3f8a48' : '#63b552', a - half, 6 + j, half * 2 + 1, 1);
    }
  }
};
/* a hot spring in the mountains, late in the evening */
const bruno = p => {
  sky(p, ['#1b1a35', '#2a2348', '#43305a', '#663f66', '#8f5568']);
  stars(p, '#7d6f9c', '#ffe9c9');
  disc(p, '#ffe2b0', p.w * 0.66, p.base * 0.24, 11);
  disc(p, '#fff3d6', p.w * 0.66 - 1, p.base * 0.24 - 1, 9);
  peaks(p, '#352a50', '#cfc3dd', 0.36, 74, 3);
  tops(p, '#2b2440', 0.68, 12, 21, 12);
  water(p, 0.78, ['#2c5a6e', '#3b7486', '#7fb9bd']);
  for (let i = 0; i < p.w / 17; i++) {
    const x = i * 17 + hash(i + 5) * 6,
      r = 4 + Math.round(hash(i + 6) * 4);
    disc(p, '#3a3547', x, p.base * 0.79, r);
    disc(p, '#575066', x - 1, p.base * 0.79 - 2, r - 2);
  }
  for (let i = 0; i < p.w / 34; i++) {
    const x = hash(i + 60) * p.w;
    for (let j = 0; j < 16; j++)
      p.box(j < 8 ? '#a48ea8' : '#6d5f80', x + Math.round(2 * Math.sin(j / 2.6 + i)), p.base * 0.76 - j * 2, 1, 2);
  }
  for (let i = 0; i < 7; i++) {
    const x = hash(i + 80) * p.w,
      y = p.base * (0.86 + hash(i + 81) * 0.1);
    disc(p, '#e08a1e', x, y, 2);
    p.box('#ffd45e', x - 1, y - 1, 1, 1);
  }
};
/* the village pond before anybody is up */
const gus = p => {
  sky(p, ['#1c2f4d', '#2b4a6b', '#46708a', '#7da0a0', '#c7bf9f']);
  disc(p, '#ffe7a6', p.w * 0.22, p.base * 0.5, 12);
  for (let i = 0; i < p.w / 40; i++) {
    const x = hash(i + 7) * p.w,
      y = 14 + hash(i + 8) * p.base * 0.3,
      long = 14 + Math.round(hash(i + 9) * 18);
    p.box('#8fb0b8', x, y, long, 2);
    p.box('#8fb0b8', x + 4, y - 2, long - 9, 2);
  }
  tops(p, '#47706a', 0.6, 14, 12, 10);
  tops(p, '#365a52', 0.7, 9, 33, 8);
  /* a fence he does not respect */
  p.box('#8a6a4c', 0, p.base * 0.68, p.w, 1);
  p.box('#8a6a4c', 0, p.base * 0.68 + 4, p.w, 1);
  for (let x = 4; x < p.w; x += 13) {
    p.box('#a27f5c', x, p.base * 0.68 - 3, 2, 12);
    p.box('#6a4f39', x + 2, p.base * 0.68 - 3, 1, 12);
  }
  water(p, 0.76, ['#2d5f7c', '#3d7893', '#8fc3c9']);
  for (let i = 0; i < p.w / 9; i++) {
    const x = hash(i + 90) * p.w,
      high = 9 + Math.round(hash(i + 91) * 13),
      y = p.base * 0.78 - high;
    p.box(i % 2 ? '#2f5d3b' : '#417a47', x, y, 1, high + 3);
    if (i % 3 === 0) p.box('#7b4b2a', x - 1, y - 1, 3, 5);
  }
};

/* the harbour at low tide, when everything he once swallowed comes to light */
const moby = p => {
  sky(p, ['#12203f', '#1c3560', '#315a86', '#5b8fae', '#a5c4c4']);
  stars(p, '#5d7fae', '#e8f3ff');
  disc(p, '#fdf3cf', p.w * 0.72, p.base * 0.2, 10);
  tops(p, '#2a4a6b', 0.58, 15, 52, 9);
  /* a lighthouse on the far shore */
  const lx = Math.round(p.w * 0.17),
    ly = Math.round(p.base * 0.56);
  for (let j = 0; j < 34; j++) {
    const half = 3 + Math.round(j / 14);
    p.box(j % 12 < 6 ? '#e9e4e0' : '#c74b50', lx - half, ly - 34 + j, half * 2 + 1, 1);
  }
  p.box('#20304a', lx - 4, ly - 36, 9, 2);
  p.box('#ffe08a', lx - 2, ly - 41, 5, 5);
  p.box('#c74b50', lx - 3, ly - 43, 7, 2);
  for (let i = 0; i < 26; i++)
    p.box(i % 2 ? '#d9d2a055' : '#fff3c055', lx + 4 + i * 2, ly - 40 - Math.round(i / 5), 2, 3 + Math.round(i / 3));
  water(p, 0.6, ['#24557c', '#2f6b94', '#8cc7dd']);
  /* wet sand, and what the sea gave back */
  p.box('#8d7a6b', 0, p.base * 0.86, p.w, p.h);
  p.box('#cfe6ea', 0, p.base * 0.86, p.w, 1);
  p.box('#a18d7a', 0, p.base * 0.86 + 3, p.w, 1);
  /* a jetty */
  const jx = Math.round(p.w * 0.84);
  p.box('#5b4334', jx, p.base * 0.68, p.w, 3);
  p.box('#7d5f49', jx, p.base * 0.68, p.w, 1);
  for (let x = jx + 3; x < p.w; x += 13) p.box('#48352a', x, p.base * 0.68 + 3, 3, p.base * 0.22);
  /* a mast that sticks out of the water */
  const mx = Math.round(p.w * 0.45);
  p.box('#5b4334', mx, p.base * 0.44, 2, p.base * 0.2);
  p.box('#5b4334', mx - 7, p.base * 0.5, 16, 1);
  p.box('#d8d2c4', mx - 6, p.base * 0.5 + 1, 5, 6);
  for (let i = 0; i < p.w / 22; i++) {
    const x = hash(i + 33) * p.w,
      y = p.base * (0.9 + hash(i + 34) * 0.07);
    p.box(i % 3 ? '#e8d9c0' : '#e8848c', x, y, 2, 1);
    p.box('#6c5b4f', x, y + 1, 3, 1);
  }
};
/* the yard of a brickworks at dusk: a kiln, a chimney, and a wall that nobody has finished */
const brick = p => {
  sky(p, ['#1b2038', '#263257', '#34507a', '#4a7391', '#7ba0a0']);
  stars(p, '#6b83ad', '#f4ecd8');
  disc(p, '#fdf3cf', p.w * 0.3, p.base * 0.2, 9);
  tops(p, '#2f4a63', 0.6, 17, 8, 12);
  const rows = (x, y, w, h, c, dark) => {
    p.box(c, x, y, w, h);
    for (let j = 0; j < h; j += 4) {
      p.box(dark, x, y + j + 3, w, 1);
      for (let i = (j / 4) % 2 ? 3 : 7; i < w; i += 8) p.box(dark, x + i, y + j, 1, 3);
    }
  };
  /* the chimney, with what is left of today's smoke */
  const cx = Math.round(p.w * 0.79),
    top = Math.round(p.base * 0.26);
  for (let i = 0; i < 9; i++) p.box(i % 2 ? '#5d7f98' : '#6c8ea4', cx + 2 + i * 4 + hash(i) * 3, top - 5 - i * 2.4, 6 + i, 3);
  rows(cx, top, 10, Math.round(p.base * 0.57), '#5a4a5c', '#473a4c');
  p.box('#746076', cx - 1, top, 12, 2);
  /* the kiln */
  const kx = Math.round(p.w * 0.7),
    ky = Math.round(p.base * 0.82);
  for (let j = 0; j < 24; j++) {
    const half = Math.round(20 * Math.sqrt(1 - ((24 - j) / 25) ** 2));
    p.box(j % 4 === 3 ? '#4f3c4a' : '#66505c', kx - half, ky - 24 + j, half * 2, 1);
  }
  for (let j = 0; j < 11; j++) {
    const half = Math.round(6 * Math.sqrt(1 - ((11 - j) / 12) ** 2));
    p.box(j < 5 ? '#ffb347' : '#ffe08a', kx - half, ky - 11 + j, half * 2, 1);
  }
  /* sand, and light from the oven on it */
  p.box('#8f7a68', 0, p.base * 0.82, p.w, p.h);
  p.box('#b39c84', 0, p.base * 0.82, p.w, 1);
  p.box('#c79a63', kx - 11, p.base * 0.82 + 1, 22, 1);
  p.box('#a98a66', kx - 15, p.base * 0.82 + 3, 30, 1);
  /* the wall goes up in steps, and stops */
  for (let i = 0; i < 6; i++) rows(0, Math.round(p.base * 0.9) - 4 - i * 4, Math.round(p.w * 0.2) - i * 9 + (i % 2) * 4, 4, '#4d6076', '#3b4b60');
  p.box('#d9d2c4', Math.round(p.w * 0.2) + 6, p.base * 0.9 - 2, 9, 2);
  for (let i = 0; i < p.w / 16; i++) p.box(i % 3 ? '#7a6656' : '#c0aa90', hash(i + 61) * p.w, p.base * (0.86 + hash(i + 62) * 0.12), 2, 1);
};
/* over the roofs, when the lights go on */
const nimbo = p => {
  sky(p, ['#3a2850', '#6b3a62', '#a85068', '#dd7d68', '#f3b27c']);
  stars(p, '#8a6590', '#ffe9c9');
  disc(p, '#ffe3a6', p.w * 0.26, p.base * 0.56, 13);
  const houses = (c, lit, top, wide, seed, some) => {
    for (let x = -4, i = 0; x < p.w; i++) {
      const w = wide + Math.round(hash(i + seed) * wide),
        y = Math.round(p.base * (top + hash(i + seed + 50) * 0.16));
      p.box(c, x, y, w, p.h);
      if (hash(i + seed + 9) > 0.6) p.box(c, x + Math.round(w / 2), y - 9, 1, 9);
      for (let a = 3; a < w - 3; a += 4) for (let b = 4; y + b < p.base; b += 6) if (hash(i * 31 + a * 7 + b + seed) < some) p.box(lit, x + a, y + b, 2, 3);
      x += w + (hash(i + seed + 3) > 0.7 ? 3 : 0);
    }
  };
  houses('#8d4a66', '#f0a070', 0.5, 13, 3, 0.18);
  houses('#54345a', '#ffc978', 0.62, 17, 40, 0.3);
  /* the roof he stands on: gravel, a mast full of dishes, and somebody's washing */
  p.box('#33294a', 0, p.base * 0.88, p.w, p.h);
  p.box('#5a4770', 0, p.base * 0.88, p.w, 2);
  const mx = Math.round(p.w * 0.8),
    my = Math.round(p.base * 0.88);
  p.box('#241c38', mx, my - 42, 2, 42);
  for (const [y, w] of [[40, 15], [35, 11], [30, 7]]) p.box('#241c38', mx + 1 - Math.floor(w / 2), my - y, w, 1);
  disc(p, '#241c38', mx - 5, my - 20, 4);
  disc(p, '#cdbfd8', mx - 6, my - 20, 3);
  p.box('#ff5d73', mx, my - 44, 2, 2);
  const lx = Math.round(p.w * 0.06);
  p.box('#241c38', lx, my - 20, 1, 20);
  p.box('#241c38', lx + 42, my - 20, 1, 20);
  p.box('#cdbfd8', lx, my - 19, 43, 1);
  for (const [i, c] of ['#f4efe6', '#e88a8a', '#8fd0c8', '#f4d58a'].entries()) p.box(c, lx + 4 + i * 10, my - 18, 6, 6 + (i % 2) * 3);
};
/* early in the morning, in the street he comes from. There is a gap in it, exactly as wide as he is */
const nook = p => {
  sky(p, ['#24405a', '#346274', '#4f8c88', '#90b893', '#ecd9a0']);
  stars(p, '#5a8593', '#fdf6dc');
  disc(p, '#fff1bd', p.w * 0.72, p.base * 0.36, 11);
  tops(p, '#4b7f78', 0.6, 22, 5, 14);
  tops(p, '#3a6766', 0.71, 14, 33, 8);
  const g = Math.round(p.base * 0.86),
    walls = ['#c9b79a', '#a9685c', '#7f93a0', '#d3a062', '#8d7b98'];
  /* a front with a gable, a door and two windows; one or the other is up already */
  const house = (x, w, h, c, i) => {
    p.box(c, x, g - h, w, h);
    for (let j = 0; j < w / 2 + 2; j += 2) p.box('#4a3b45', x - 2 + j, g - h - j / 1.4, w + 4 - 2 * j, 2);
    p.box('#4a3b45', x - 2, g - h, w + 4, 2);
    for (const a of [4, w - 9]) p.box(hash(i * 7 + a) > 0.45 ? '#ffd98a' : '#3c4a57', x + a, g - h + 6, 5, 6);
    p.box('#4a3b45', x + Math.round(w / 2) - 3, g - 11, 6, 11);
    p.box('#ffd98a', x + Math.round(w / 2) + 1, g - 6, 1, 1);
  };
  for (let x = -6, i = 0; x < p.w; i++) {
    const w = 24 + Math.round(hash(i + 4) * 8),
      gone = x < p.w * 0.2 && x + w + 4 >= p.w * 0.2;
    if (!gone) house(x, w, 22 + Math.round(hash(i + 60) * 10), walls[i % 5], i);
    else {
      /* what he left behind: bare ground and a note */
      p.box('#5c5a4c', x, g - 1, w, 1);
      p.box('#6e5238', x + 11, g - 14, 2, 14);
      p.box('#f3ead2', x + 4, g - 20, 16, 8);
      p.box('#6e5238', x + 6, g - 18, 5, 1);
      p.box('#6e5238', x + 12, g - 18, 6, 1);
      p.box('#6e5238', x + 6, g - 16, 9, 1);
    }
    x += w + 4;
  }
  /* the pavement, a lamp and somebody's letter box */
  p.box('#8f9a86', 0, g, p.w, p.h);
  p.box('#c3c9ad', 0, g, p.w, 1);
  for (let x = 0; x < p.w; x += 16) p.box('#7b8675', x, g + 1, 1, p.base - g);
  const lx = Math.round(p.w * 0.88),
    bx = Math.round(p.w * 0.1);
  p.box('#2b333b', lx, g - 36, 2, 38);
  p.box('#2b333b', lx - 3, g - 42, 8, 7);
  p.box('#ffe9a8', lx - 2, g - 41, 6, 5);
  p.box('#4a3b45', bx + 3, g - 6, 2, 8);
  p.box('#d5343f', bx, g - 13, 9, 7);
  p.box('#ff7a78', bx, g - 13, 9, 1);
  p.box('#5b1a22', bx + 2, g - 10, 5, 1);
};
/* a hill above the town, on an evening in winter: room for everybody */
const everybody = p => {
  sky(p, ['#141430', '#20204a', '#35305f', '#584374', '#8a5f7f']);
  stars(p, '#7470a6', '#fff2cf');
  disc(p, '#fff0cc', p.w * 0.64, p.base * 0.2, 12);
  peaks(p, '#2c2b52', '#dfe4f7', 0.34, 82, 5);
  tops(p, '#26264a', 0.62, 16, 14, 14);
  tops(p, '#1f2140', 0.76, 12, 61, 10);
  /* lights in the valley */
  for (let i = 0; i < p.w / 7; i++) {
    const x = hash(i + 15) * p.w,
      y = p.base * (0.74 + hash(i + 16) * 0.13);
    p.box(i % 4 ? '#ffc56b' : '#ff9a5c', x, y, 1, 1);
  }
  /* bunting between two poles */
  const colours = ['#ff5f6d', '#ffd45e', '#5fd0c0', '#c39bff', '#7fd46a', '#6cc4ec'],
    [a, b] = [Math.round(p.w * 0.06), Math.round(p.w * 0.94)],
    top = p.base * 0.42;
  for (const x of [a, b]) p.box('#6d5140', x, top - 3, 2, p.base);
  for (let x = a; x < b; x++) {
    const t = (((x - a) / (b - a)) * 3) % 1,
      y = top + 26 * t * (1 - t) * 2;
    p.box('#a58a7a', x, y, 1, 1);
    if ((x - a) % 9 === 4)
      for (let j = 0; j < 3; j++) p.box(colours[Math.round((x - a) / 9) % 6], x - 2 + j, Math.round(y) + 1 + j, 5 - j * 2, 1);
  }
};
export const TOGETHER = everybody;

export const FRIENDS = {
  cobble: {
    scene: columns,
    setup: knock,
    part: { moonride: 'moon', 'fish-bite': 'fishing', 'fish-show': 'fishing', 'fish-robbed': 'fishing' },
    after: { stone: 'charge' },
    hello: 'Hello! What are we running today?',
    helpers: 'The pebble crew is on it',
    answers: [
      'Basalt is what lava becomes when it cools down quickly. I am still working on the cooling part.',
      'I looked it up, thought about it twice, and set fire to only one scroll.',
      'Here is your answer. The hat helped.',
      'Done! I kept all four sparks in the air this time.',
      'It was under a rock. So was I.',
    ],
    oops: 'Something went wrong. My fire went out.',
  },
  rollo: {
    scene: rollo,
    branch: true,
    /* pieces of something you can ask him for */
    part: { 'fish-catch': 'fish', 'fish-boot': 'fish', 'fish-huff': 'fish', 'fish-show': 'fish', 'fish-robbed': 'fish' },
    hello: 'Hello! What are we rolling today?',
    helpers: 'Asking the little ones',
    answers: [
      'I looked at it with one eye, and at the other half with the other.',
      'Done. I changed colour twice, which is a good sign.',
      'It was hiding in plain sight. I respect that.',
      'Rolled it a few times. This is the best one.',
      'All finished. My tail did most of the work.',
    ],
  },
  bruno: {
    scene: bruno,
    part: { swim: 'flood', float: 'flood' },
    hello: 'Oh, hello. Come in, the water is warm.',
    helpers: 'Giving the little ones a lift',
    answers: [
      'Done. I did not hurry, and it still got done.',
      'The bird typed it. I supervised, lying down.',
      'I sat with the problem until it went away.',
      'It works. Would you like a yuzu?',
      'All finished. Nobody had to get up.',
    ],
  },
  gus: {
    scene: gus,
    part: { fly: 'lap', glide: 'lap', splat: 'pane' },
    hello: 'Honk. State your business.',
    helpers: 'Shouting for the goslings',
    answers: [
      'Honk. (It is done.)',
      'I fixed it. I also took a shoe. The two are not connected.',
      'Found it at the bottom of the pond, where I put it.',
      'Finished. You owe me bread.',
      'It was broken when I got here. Now it is broken differently. Better, I mean.',
    ],
  },
  moby: {
    scene: moby,
    hello: 'Hello. Have you lost something? I may have eaten it.',
    helpers: 'Calling the pod',
    answers: [
      'I looked into it, deeply. It is deep.',
      'Done. I found it next to a shoe and a small boat.',
      'Finished. I held my breath the whole time.',
      'It works. I would celebrate, but the ceiling gets wet.',
      'Solved. If anything is missing, ask me again tomorrow.',
    ],
  },
  brick: {
    scene: brick,
    hello: 'Hello. I am a brick. That is most of it.',
    helpers: 'Calling the small blocks',
    answers: [
      'Done. I put it down where it belongs, and it is straight.',
      'I built it. Then I leaned on it. It holds.',
      'One brick after another. That was the whole trick.',
      'It was crooked. It is not crooked now.',
      'Finished. If it falls over, it was not me. If it stands, it was.',
    ],
  },
  nimbo: {
    scene: nimbo,
    hello: 'Hello. Everything you own is in me. No pressure.',
    helpers: 'Splitting into smaller clouds',
    answers: [
      'Done, with a chance of light bugs towards the evening.',
      'I ran it. On whose computer is a long story.',
      'Uploaded. It is up here with me now.',
      'It works. I turned it off and on again, and then it was scared of me.',
      'All clear. Fifteen degrees, and no errors from the west.',
    ],
  },
  nook: {
    scene: nook,
    hello: 'Hello. Come in, if you fit.',
    helpers: 'Asking the neighbours',
    answers: [
      'Done. It was in the cellar the whole time.',
      'I had it here somewhere. Yes. Here.',
      'Finished. I moved one wall, you will not notice.',
      'It works. Please wipe your feet before you try it.',
      'Solved. The door is open, so you can look for yourself.',
    ],
  },
};

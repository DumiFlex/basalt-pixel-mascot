/* What each mascot's page says and shows behind him. The page itself is friend.js and works the same for all of them. */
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
  disc(p, '#ffe2b0', p.w * 0.8, p.base * 0.24, 11);
  disc(p, '#fff3d6', p.w * 0.8 - 1, p.base * 0.24 - 1, 9);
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

export const FRIENDS = {
  rollo: {
    scene: rollo,
    branch: true,
    /* pieces of something you can ask him for */
    part: { 'fish-catch': 'fish', 'fish-boot': 'fish', 'fish-huff': 'fish' },
    hello: 'Hello! What are we rolling today?',
    helpers: 'Asking the little ones',
    answers: [
      'I looked at it with one eye, and at the other half with the other.',
      'Done. I changed colour twice, which is a good sign.',
      'It was hiding in plain sight. I respect that.',
      'Rolled it a few times. This is the best one.',
      'All finished. My tail did most of the work.',
    ],
    titles: {
      idle: ['Waiting', 'Nothing is running'],
      moment: ['Small moments', 'Now and then, while waiting'],
      think: ['Thinking', 'Reading and reasoning'],
      work: ['Writing the answer', 'Words are coming out'],
      search: ['Looking things up', 'Searching and reading'],
      build: ['Building', 'Making or changing files'],
      long: ['Taking a while', 'It can take as long as it likes'],
      tidy: ['Tidying up', 'Making room in a long chat'],
      wait: ['Needs you', 'A question is waiting'],
      done: ['Done', 'The answer is there'],
      stuck: ['Something went wrong', 'It happens'],
      sleep: ['Asleep', 'After a quiet while'],
      wake: ['Waking up', 'Always instantly'],
      tap: ['Clicked', 'Be nice'],
      tickle: ['Clicked a lot', 'Be less nice'],
      drag: ['Picked up', 'Swimming, in his head'],
      move: ['Getting around', 'One speed: his'],
      roof: ['On the branch', 'Upside down is normal'],
      off: ['Going away', 'He comes back'],
      extra: ['Hobbies', 'When he has time, which is always'],
      eat: ['Eating', 'Things that are not flies'],
      care: ['Care', 'Meals, games and growing'],
      part: ['Pieces of stories', 'They belong to longer scenes'],
      egg: ['Easter eggs', 'Very rare. Some you may know'],
    },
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
    part: { fly: 'lap', glide: 'lap' },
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
};

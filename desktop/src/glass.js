/* The hourglass that stands beside whoever works with you, and on the page of the timer: between two wooden posts, golden sand */
const W = 15,
  H = 21,
  MID = 7,
  TOP = 3, // the first row inside
  BULB = [3, 4, 4, 4, 3, 2, 1], // half as wide as the inside is, from the top down to the neck. Below it is the same upside down
  END = TOP + 2 * BULB.length, // the last row inside
  FILL = 0.75; // so much of a bulb is sand when all of it is there
const INK = '#2a1a24',
  EDGE = '#35506a',
  GLASS = { light: '#f2fbff', plain: '#c4e4f1', dark: '#9ec9de', shine: '#ffffff' },
  SAND = { top: '#ffe9a6', light: '#fbd06a', plain: '#f2b33d', dark: '#d18a26' },
  WOOD = { light: '#d99a5b', plain: '#b0703a', dark: '#84502a' };
const wide = half => 2 * half + 1,
  ALL = Math.round(BULB.reduce((n, b) => n + wide(b), 0) * FILL);

/* left: how much is still on top, 1 to 0. f: which picture, for the sand that falls. As many dots lie below as are gone above */
export function glass(left, f = 0) {
  const px = new Array(W * H).fill(null),
    row = (x, y, n, c) => {
      for (let i = 0; i < n; i++) px[y * W + x + i] = c;
    };
  /* the posts stand behind it */
  for (let y = 3; y < H - 3; y++)
    for (const x of [0, W - 3]) {
      row(x, y, 3, INK);
      row(x + 1, y, 1, y < 5 ? WOOD.dark : y > 8 && y < 12 ? WOOD.light : WOOD.plain);
    }
  /* the glass itself */
  const inside = (b, y) => {
    row(MID - b - 1, y, wide(b) + 2, EDGE);
    row(MID - b, y, wide(b), GLASS.plain);
    if (b > 1) {
      row(MID - b, y, 1, GLASS.light);
      row(MID + b, y, 1, GLASS.dark);
    }
  };
  BULB.forEach((b, i) => {
    inside(b, TOP + i);
    inside(b, END - i);
  });
  inside(0, TOP + BULB.length);

  /* what is still on top, filled from the neck up. It sinks in the middle first */
  const up = Math.round(ALL * left),
    falls = left > 0 && left < 1;
  let rest = up,
    level = BULB.length;
  while (rest > 0 && level > 0) {
    const b = BULB[--level],
      y = TOP + level;
    row(MID - b, y, wide(b), SAND.plain);
    if (b > 1) {
      row(MID - b, y, 1 + (b >> 1), SAND.light);
      row(MID + b, y, 1, SAND.dark);
    }
    rest -= wide(b);
  }
  if (level < BULB.length) {
    const b = BULB[level];
    row(MID - b, TOP + level, wide(b), SAND.top);
    if (falls && level < BULB.length - 1) {
      row(MID - 1, TOP + level, 3, GLASS.plain);
      row(MID - 1, TOP + level + 1, 3, SAND.top);
    }
  }

  /* and the heap below: it gets wider until it reaches the glass, then higher */
  let heap = [];
  for (let high = 1, n = 0; n < ALL - up && high < 3 * BULB.length; high++) {
    heap = [];
    for (let i = 0; i < Math.min(high, BULB.length); i++) heap.push(Math.min(BULB[i], Math.floor((high - i) * 1.5)));
    n = heap.reduce((s, b) => s + wide(b), 0);
  }
  heap.forEach((b, i) => {
    for (let x = -b; x <= b; x++) {
      const open = Math.abs(x) > (heap[i + 1] ?? -1), // nothing lies on it
        c = open && x <= b * 0.4 ? SAND.top : x > b - 1 && b > 1 ? SAND.dark : x < -b / 2 ? SAND.light : SAND.plain;
      row(MID + x, END - i, 1, c);
    }
  });
  if (falls) for (let y = TOP + BULB.length - 1; y <= END - heap.length; y++) row(MID, y, 1, (y - f) % 3 ? SAND.plain : SAND.top);

  /* light on the glass, over the sand too */
  for (const y of [TOP + 1, TOP + 2, END - 2]) row(MID - 3, y, 1, GLASS.shine);
  /* a board above and below */
  for (const y of [0, H - 3]) {
    for (let i = 0; i < 3; i++) row(0, y + i, W, INK);
    row(1, y + 1, W - 2, WOOD.plain);
    row(1, y + 1, 9, WOOD.light);
  }
  return { w: W, h: H, px };
}

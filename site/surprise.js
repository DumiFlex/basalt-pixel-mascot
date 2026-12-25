/* The surprise button on each mascot's page: something alive that is never quite still. Everything is drawn like the
   mascots, one square at a time. A look draws one frame from { up: 0..1 how far it has come out, wig: ticks of fidgeting
   left, pop: ticks since the press or -1, f: ticks, look: where the eyes go }. */
const SURPRISES = (() => {
  const INK = '#1b1420';
  /* a filled round shape with an outline: half(j) gives half its width at row j */
  const blob = (p, cx, y0, rows, half, fill) => {
    for (let j = 0; j < rows; j++) { const a = half(j); if (a < 0) continue; p.box(cx - a - 1, y0 + j, a * 2 + 3, 1, INK); }
    p.box(cx - half(0), y0 - 1, half(0) * 2 + 1, 1, INK); p.box(cx - half(rows - 1), y0 + rows, half(rows - 1) * 2 + 1, 1, INK);
    for (let j = 0; j < rows; j++) { const a = half(j); for (let i = -a; i <= a; i++) p.box(cx + i, y0 + j, 1, 1, fill(i, j, a)); }
  };
  const sparks = (p, cols, cx, cy) => { if (p.pop < 0) return; const q = p.pop; for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9, r = 6 + q * 2.6, d = q < 6 ? 2 : 1; p.box(cx - Math.cos(a) * r * 1.4, cy - Math.sin(a) * r * .7 + q * q * .08, d, d, cols[i % cols.length]); } };

  /* Cobble: a present that cannot wait */
  const cobble = p => {
    const { w, h, box } = p, top = 20, up = Math.round(9 * p.up), s = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.6)) : 0;
    const slab = (x, y, a, d, base, light, dark) => { box(x + 1, y, a - 2, d, INK); box(x, y + 1, a, d - 2, INK); box(x + 1, y + 1, a - 2, d - 2, base); box(x + 1, y + 1, a - 2, 1, light); box(x + 1, y + d - 3, a - 2, 2, dark); };
    if (up) { box(3, top + 1 - up, w - 6, up + 4, '#0f0b14'); if (up > 5) { const k = Math.min(1, (up - 4) / 3); for (const u of [0, 8]) { const x = w / 2 - 6 + u, y = top - 1; box(x, y, 5, 5 * k, '#fff'); if (k > .5) { box(x + 1 + p.look, y + 1, 3, 3, INK); box(x + 2 + p.look, y + 2, 1, 1, '#ff7a33'); } } } }
    slab(2, top + 4, w - 4, h - top - 5, '#d4531f', '#f07a35', '#a83a14');
    const x = s, y = top - up + (p.wig > 0 && !up ? -(p.wig % 2) : 0); slab(x, y, w, 6, '#f07a35', '#ffa15e', '#c4481a'); box(9 + x, y + 1, 5, 4, '#5fd0c0'); box(9, top + 6, 5, h - top - 10, '#3aa79a');
    for (const [u, v, a, d] of [[5, -5, 6, 5], [12, -5, 6, 5]]) { box(u + x - 1, y + v, a + 2, d, INK); box(u + x, y + v - 1, a, d + 2, INK); box(u + x, y + v, a, d, '#5fd0c0'); box(u + x + 2, y + v + 2, a - 4, 1, INK); } box(10 + x, y - 3, 3, 4, '#b7f3ea');
    sparks(p, ['#ffc04d', '#5fd0c0', '#ff7a33'], w / 2, top);
  };

  /* Rollo: a spotted egg in the leaves. The cap lifts, and each eye looks its own way */
  const rollo = p => {
    const { w, h, box } = p, cx = w / 2, lean = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.1) * 2) : 0, up = Math.round(7 * p.up), bottom = h - 1, tall = 30, cut = 12;
    const half = j => Math.round(17 * Math.sqrt(Math.max(0, 1 - ((j - tall * .6) / (tall * (j < tall * .6 ? .62 : .46))) ** 2)));
    const spot = (i, j) => [[-9, 9, 3], [6, 5, 2], [11, 16, 3], [-13, 19, 2], [-2, 13, 2]].some(([a, b, r]) => (i - a) ** 2 + (j - b) ** 2 <= r * r + 1);
    const shell = (i, j, a) => (spot(i, j) ? '#7cb85c' : i < -a + 3 && j < 18 ? '#fffbe8' : i > a - 4 || j > tall - 5 ? '#d9cba0' : '#f3e9c6'), y = bottom - tall;
    const crack = i => cut + [0, 1, 2, 1, 0, -1, 0, 1][((i % 8) + 8) % 8];
    /* inside */
    if (up) {
      for (let j = -up; j < 3; j++) box(cx - half(cut) + 1, y + cut + j, half(cut) * 2 - 1, 1, '#1d2b1c');
      if (up > 3) for (const [u, dx, dy] of [[-9, p.look, 0], [3, -p.look, p.look]]) { const ey = y + cut - up + 3; box(cx + u, ey, 7, 7, '#4f8f45'); box(cx + u + 1, ey - 1, 5, 9, '#4f8f45'); box(cx + u + 1, ey + 1, 5, 5, '#fff'); box(cx + u + 2 + dx, ey + 2 + dy, 3, 3, INK); }
    }
    blob(p, cx, y, tall, j => (j < cut - 1 ? -1 : half(j)), (i, j, a) => (j < crack(i) && up ? '#1d2b1c' : shell(i, j, a)));
    /* the cap */
    for (let j = 0; j < cut + 3; j++) { const a = half(j), sx = lean + (up ? 2 : 0), t = y - up; for (let i = -a - 1; i <= a + 1; i++) { if (j >= crack(i)) continue; box(cx + i + sx, t + j, 1, 1, Math.abs(i) > a ? INK : shell(i, j, a)); } if (!j) box(cx - a + sx, t - 1, a * 2 + 1, 1, INK); }
    if (up) for (let i = -half(cut); i <= half(cut); i++) box(cx + i + lean + 2, y - up + crack(i), 1, 1, INK);
    /* leaves */
    for (let i = 0; i < 11; i++) { const x = 3 + i * 6, q = [5, 8, 6, 9, 7, 6, 8, 6, 9, 7, 5][i]; for (let j = 0; j < q; j++) { const a = Math.round(Math.sin(((j + .6) / q) * Math.PI) * 3); box(x - a - 1, h - q + j, a * 2 + 3, 1, INK); } for (let j = 1; j < q; j++) { const a = Math.round(Math.sin(((j + .6) / q) * Math.PI) * 3); box(x - a, h - q + j, a * 2 + 1, 1, i % 2 ? '#3f8a48' : '#2f6f3c'); } box(x, h - q + 2, 1, q - 2, '#7cc46a'); }
    sparks(p, ['#7cb85c', '#ff8fb0', '#ffd45e'], cx, y + 4);
  };

  /* Bruno: a yuzu floats in the tub. It is on somebody's head */
  const bruno = p => {
    const { w, h, box } = p, cx = w / 2, bob = Math.round(Math.sin(p.f / 9)), up = Math.round(13 * p.up), line = 25, hop = p.pop >= 0 ? -Math.round(Math.sin((p.pop / 11) * Math.PI) * 4) : 0, tip = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.2) * 2) : 0;
    for (const [x, o] of [[10, 0], [52, 7], [58, 3]]) for (let j = 0; j < 12; j++) { const t = (p.f / 5 + o + j) % 14; if (t > 11) continue; box(x + Math.round(1.6 * Math.sin((j + p.f / 7 + o) / 2)), line - 3 - j * 1.5, 2, 1, j < 6 ? '#e8dcea' : '#a899b4'); }
    const top = line + bob - up;
    if (up) {
      for (const s of [-1, 1]) { const e = cx + s * 11 - 2 - (s > 0); box(e - 1, top - 1, 7, 6, INK); box(e, top - 2, 5, 1, INK); box(e, top - 1, 5, 5, '#a56e42'); box(e + 1, top, 3, 3, '#5d3822'); }
      box(cx - 11, top + 2, 22, 20, INK); box(cx - 13, top + 4, 26, 18, INK); box(cx - 12, top + 3, 24, 18, INK); box(cx - 11, top + 3, 22, 19, '#a56e42'); box(cx - 12, top + 4, 24, 18, '#a56e42'); box(cx - 10, top + 3, 20, 1, '#c48c5a');
      const shut = p.f % 40 < 3; for (const s of [-1, 1]) { const ex = cx + s * 8 - 1; box(ex - 1, top + 7, 4, 1, '#6d4429'); if (!shut) { box(ex - 1, top + 8, 4, 3, INK); box(ex + (p.look > 0 ? 1 : 0), top + 8, 1, 1, '#fff'); } }
      box(cx - 6, top + 10, 12, 12, '#7d5233'); box(cx - 4, top + 11, 2, 2, INK); box(cx + 2, top + 11, 2, 2, INK);
    }
    const yy = top - 7 + hop, yx = cx + tip;
    blob(p, yx, yy, 9, j => [2, 4, 5, 5, 5, 5, 5, 4, 2][j], (i, j) => (i < -1 && j < 4 ? '#ffe27a' : i > 2 || j > 6 ? '#e0961e' : '#f7bb35')); box(yx, yy - 2, 1, 2, '#5b3a1e'); box(yx + 1, yy - 3, 4, 2, '#4f8f45');
    /* the water, then the tub in front */
    box(3, line, w - 6, 5, '#4f9fae'); for (let x = 3; x < w - 3; x++) if ((x + (p.f >> 2)) % 9 < 4) box(x, line, 1, 1, '#bfeef0');
    box(1, line + 2, w - 2, h - line - 3, INK); box(2, line + 1, w - 4, h - line - 1, INK); box(2, line + 3, w - 4, h - line - 5, '#b57a45'); box(2, line + 3, w - 4, 1, '#d9a066'); for (let x = 10; x < w - 4; x += 9) box(x, line + 4, 1, h - line - 6, '#8a5730'); box(1, line + 5, w - 2, 1, '#5d5a66'); box(1, h - 5, w - 2, 1, '#5d5a66');
    if (p.pop >= 0) for (let i = 0; i < 10; i++) { const a = (i / 9) * Math.PI, q = p.pop; box(cx - Math.cos(a) * (8 + q * 2.4), line - Math.sin(a) * q * 2.6 + q * q * .24, 2, q < 6 ? 2 : 1, i % 2 ? '#8fdbe4' : '#e6fbff'); }
  };

  /* Gus: a button he guards. He comes up behind it, stares, and pecks it before you can */
  const gus = p => {
    const { w, h, box } = p, up = Math.round(24 * p.up), peck = p.pop >= 0 ? Math.round(Math.sin((Math.min(p.pop, 8) / 8) * Math.PI) * 9) : 0, press = p.pop >= 1 && p.pop < 7 ? 3 : 0, jig = p.wig > 0 ? p.wig % 2 : 0, x = 41, top = 26 - up + peck;
    if (up || jig) {
      const y = jig && !up ? 21 : top;
      box(x, y, 11, 24, INK); box(x - 1, y + 1, 13, 23, INK); box(x, y + 1, 11, 24, '#fbf7ee'); box(x + 8, y + 2, 3, 23, '#d8d3cf');
      box(x - 9, y + 5, 10, 6, INK); box(x - 10, y + 6, 2, 4, INK); const wide = p.pop >= 0 ? 1 : 0; box(x - 9, y + 6, 10, 2, '#ff9d2e'); box(x - 9, y + 8 + wide, 9, 2, '#e07a14'); if (wide) box(x - 8, y + 8, 8, 1, '#8c2038');
      box(x + 2, y + 4, 4, 4, INK); box(x + 3 + (p.look < 0 ? -1 : 0), y + 5, 1, 1, '#fff'); box(x + 1, y + 2, 5, 1, INK); box(x + 5, y + 3, 1, 1, INK);
    }
    const by = 20 + press;
    box(5, h - 9, w - 10, 8, INK); box(4, h - 8, w - 8, 6, INK); box(5, h - 8, w - 10, 6, '#7b8794'); box(5, h - 8, w - 10, 1, '#b9c4cf'); box(5, h - 4, w - 10, 2, '#56606c');
    box(9, by, w - 18, h - 8 - by, INK); box(8, by + 1, w - 16, h - 9 - by, INK); box(9, by + 1, w - 18, h - 10 - by, '#d5343f'); box(10, by + 1, w - 20, 1, '#ff7a78'); box(9, by + 2, 1, 4, '#ff7a78'); box(9, h - 12 + 0, w - 18, 2, '#9c1f33');
    if (p.pop >= 1 && p.pop < 9) for (const [a, b, c, d] of [[-14, 1, 3, 1], [-15, 7, 4, 1], [-14, 13, 3, 1]]) box(x + a - p.pop / 2, 20 - 24 + b + peck, c, d, '#fff');
  };
  /* Moby: a patch of sea with his back in it. He comes up, looks around, and blows the lid off */
  const moby = p => {
    const { w, h, box } = p, up = Math.round(13 * p.up), bob = p.wig > 0 ? Math.round(Math.sin(p.wig * 1.2) * 2) : 0, line = 25, y0 = line - 5 - up + bob, cx = 31, half = j => Math.round(19 * Math.sqrt(Math.max(0, 1 - ((j - 17) / 17.5) ** 2)));
    for (let j = 0; j < line - y0 + 3; j++) { const a = half(j); box(cx - a - 1, y0 + j, a * 2 + 3, 1, INK); if (j) box(cx - a, y0 + j, a * 2 + 1, 1, j < 3 ? '#8fc4ff' : j > 12 ? '#dcefff' : '#4f8fe8'); }
    if (up > 6) { box(cx - 12, y0 + 9, 3, 3, INK); box(cx - 12 + (p.look > 0 ? 2 : 0), y0 + 9, 1, 1, '#fff'); box(cx - 15, y0 + 13, 3, 1, '#f39ab0'); }
    const tail = 53 + (p.wig > 0 ? p.wig % 2 : 0); for (const [i, [a, b]] of [[-5, 0], [-4, 1], [-3, 2], [-1, 3], [-1, 4], [-1, 5]].entries()) { const y = line - 6 - Math.round(up / 3) + i; box(tail + a - 1, y, 3 - 2 * a > 9 ? 4 : 2 - a * 2, 1, INK); if (i < 3) { box(tail - a - 2, y, 4, 1, INK); box(tail + a, y, 2, 1, '#4f8fe8'); box(tail - a - 1, y, 2, 1, '#4f8fe8'); } else box(tail - 1, y, 3, 1, '#4f8fe8'); }
    if (p.pop >= 0) { const q = p.pop, high = Math.min(16, q * 4); for (let j = 0; j < high && y0 - j > 0; j++) box(cx - 1, y0 - j, 2, 1, j % 3 ? '#8cd0f5' : '#e6f7ff'); for (const k of [-1, 1]) for (let i = 1; i < 9; i++) box(cx + k * i * 1.6, y0 - high + i * i * .22 * (q / 6), 2, 2, i % 2 ? '#e6f7ff' : '#8cd0f5'); }
    box(1, line, w - 2, h - line - 1, INK); box(2, line, w - 4, h - line - 2, '#2f6b94'); for (let x = 2; x < w - 2; x++) { const v = Math.round(Math.sin((x + p.f) / 4)); box(x, line - 1 + v, 1, 2 - v, '#8cc7dd'); } box(2, h - 5, w - 4, 3, '#24557c'); for (const [x, y] of [[9, 31], [24, 36], [43, 32], [55, 35]]) box(x, y, 5, 1, '#5fa5c6');
  };
  /* Brick: a low wall, and one of the bricks is him. He pushes up out of it, and a click knocks the dust off */
  const brick = p => {
    const { w, h, box } = p, up = Math.round(12 * p.up) + (p.wig > 0 ? p.wig % 3 : 0), one = (x, y, a, c, light, dark) => { box(x, y, a, 9, INK); box(x + 1, y + 1, a - 2, 7, c); box(x + 1, y + 1, a - 2, 1, light); box(x + 1, y + 7, a - 2, 1, dark); };
    const y = 15 - up, x = 20; box(x + 1, y, 24, 20, INK); box(x, y + 1, 26, 18, INK); box(x + 1, y + 1, 24, 18, '#d97757'); box(x + 2, y + 1, 22, 1, '#f2a283'); box(x + 23, y + 3, 2, 16, '#b4553a');
    for (const a of [x + 6, x + 16]) { if (p.wig > 6) box(a, y + 7, 4, 1, INK); else { box(a + p.look, y + 5, 3, 5, INK); box(a + p.look, y + 5, 1, 2, '#fff'); } }
    if (up > 5) for (const [a, k] of [[x - 5, 1], [x + 26, -1]]) { const b = 17 - Math.round(up / 2); box(a, b, 5, 7, INK); box(a + 1, b + 1, 3, 5, '#d97757'); box(a + 2, b - 2 + (p.f % 8 < 4 ? 1 : 0), 1, 3, INK); box(a + 2 - 2 * k, b - 1, 1, 2, INK); }
    for (const [a, b, d] of [[1, 24, 16], [16, 24, 17], [32, 24, 17], [48, 24, 17], [1, 32, 9], [9, 32, 17], [25, 32, 17], [41, 32, 17], [57, 32, 8]]) one(a, b, d, '#8b6f80', '#ad90a0', '#6a5263');
    if (p.pop >= 0) for (let i = 0; i < 12; i++) box(33 + Math.cos(i * 2.4) * (4 + p.pop * 2.4), 22 - Math.abs(Math.sin(i * 1.7)) * p.pop * 2.2 + p.pop * p.pop * .12, 2, 2, ['#f2a283', '#d97757', '#fff6e6'][i % 3]);
  };
  /* Nimbo: an old computer that he lives in. He looks out of the top, and a click makes it rain */
  const nimbo = p => {
    const { w, h, box } = p, up = Math.round(13 * p.up) + (p.wig > 0 ? p.wig % 3 : 0), y = 14 - up, on = p.pop >= 0;
    for (const [c, g] of [[INK, 1], ['#8196f3', 0]]) for (const [a, b, d, e] of [[20, 6, 27, 14], [23, 2, 12, 8], [32, 0, 12, 10], [17, 9, 33, 8]]) { box(a - g + 1, y + b - g, d + g * 2 - 2, e + g * 2, c); box(a - g, y + b - g + 1, d + g * 2, e + g * 2 - 2, c); }
    box(25, y + 3, 6, 1, '#c3d0ff'); box(34, y + 1, 6, 1, '#c3d0ff'); box(24, y + 7, 19, 10, INK); box(25, y + 8, 17, 8, '#1b2150');
    for (const a of [28, 36]) { if (p.wig > 6 || on) box(a, y + 11, 3, 1, '#8ff0ff'); else box(a + p.look, y + 10, 3, 4, '#8ff0ff'); }
    if (on) for (let i = 0; i < 9; i++) box(5 + i * 7, (p.pop * 4 + i * 11) % 24, 1, 3, '#8fd6ff');
    box(9, 22, 48, 16, INK); box(8, 23, 50, 14, INK); box(9, 23, 48, 14, '#cfc6b8'); box(9, 23, 48, 1, '#f0e8da'); box(9, 35, 48, 2, '#a1978a'); box(50, 26, 4, 2, '#8a8074'); box(50, 32, 2, 2, p.f % 10 < 5 || p.up ? '#5de08a' : '#3a8a5a'); box(12, 26, 1, 8, '#a1978a'); box(14, 26, 1, 8, '#a1978a');
    box(6, 38, 54, 3, INK); box(7, 39, 52, 1, '#a1978a');
  };
  /* Nook: his window, with the blinds down. They go up when you come close, and a click is the doorbell: out comes the post */
  const nook = p => {
    const { w, h, box } = p,
      ring = p.pop >= 0 && p.pop < 8 ? (p.pop % 2 ? 1 : -1) : 0,
      x = 12 + ring,
      slat = p.wig > 0 ? 0.25 : 0,
      open = Math.max(p.up, slat),
      low = Math.round(21 * (1 - open));
    box(x + 1, 0, 42, 32, INK);
    box(x, 1, 44, 31, INK);
    box(x + 1, 1, 34, 31, '#f3efe9');
    box(x + 35, 1, 8, 31, '#8f8a86');
    box(x + 1, 1, 42, 2, '#c9c4bd');
    box(x + 7, 5, 22, 25, INK);
    box(x + 8, 6, 20, 23, '#1f1d26');
    const y = p.up > 0.5 ? 10 : 12;
    box(x + 10, y, 16, 30 - y, INK);
    box(x + 11, y + 1, 14, 28 - y, '#5b5a62');
    box(x + 11, y + 1, 14, 1, '#7d7c86');
    for (const a of [x + 12, x + 19]) {
      box(a, y + 5, 5, p.wig > 7 ? 1 : 6, '#ffffff');
      if (p.wig <= 7) box(a + 1 + p.look, y + 7, 2, 4, INK);
    }
    if (p.pop >= 0) box(x + 16, y + 14, 4, 3, INK);
    for (let i = 0; i < low; i++) box(x + 8, 6 + i, 20, 1, i % 3 === 2 ? '#a8842f' : '#f2c46d');
    if (low < 21) box(x + 8, 6 + low, 20, 1, INK);
    box(x + 5, 28, 26, 3, INK);
    box(x + 6, 28, 24, 2, '#c9c4bd');
    if (p.up > 0.5)
      for (const a of [x + 8, x + 23]) {
        box(a, 26, 6, 4, INK);
        box(a + 1, 27, 4, 2, '#7d7c86');
      }
    if (p.pop >= 0)
      for (let i = 0; i < 5; i++) {
        const a = x + 18 + (i - 2) * p.pop * 2.4,
          b = 16 - Math.sin((p.pop + 2) / 5) * 12 + (i % 2) * 5 + p.pop * p.pop * 0.15;
        box(a - 1, b - 1, 8, 6, INK);
        box(a, b, 6, 4, '#fffdf5');
        box(a + 2, b + 1, 2, 1, '#d62f3f');
      }
    box(8, 31, 50, 3, INK);
    box(3, 34, w - 6, 8, INK);
    box(4, 35, w - 8, 6, '#9a6b3f');
    box(4, 35, w - 8, 1, '#c9965e');
    for (let i = 6; i < w - 5; i += 4) box(i, 37, 2, 2, '#7a5230');
  };
  const draw = { cobble, rollo, bruno, gus, moby, brick, nimbo, nook };
  return { draw };
})();
/* press: what a click does. still: no movement for people who asked for none. who: whose page this is */
const surprise = (press, still, who = 'cobble') => {
  const w = 66, h = 42, b = document.createElement('button'), c = document.createElement('canvas'), t = document.createElement('span'), g = c.getContext('2d');
  b.type = 'button'; b.className = `surprise ${who}`; c.width = w; c.height = h; t.textContent = 'Surprise me'; b.append(c, t);
  const box = (x, y, a, d, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), a, d); };
  let look = 0, k = 0, aim = 0, wig = 0, pop = -1, f = 0, on = false;
  const steams = who === 'bruno' && !still;   // his bath steams all the time
  const draw = () => { g.clearRect(0, 0, w, h); SURPRISES.draw[who]({ w, h, box, up: k, wig, pop, f, look }); };
  const step = () => { f++; k += Math.sign(aim - k) * Math.min(.25, Math.abs(aim - k)); if (wig > 0) wig--; if (pop >= 0 && ++pop > 11) pop = -1; look = aim ? [0, 1, 1, 0, -1, -1][(f >> 3) % 6] : 0; draw(); if (aim || k || wig > 0 || pop >= 0) setTimeout(step, 50); else on = false; };
  const go = () => { if (still) { k = aim; draw(); } else if (!on) { on = true; step(); } };
  b.onpointerenter = b.onfocus = () => { aim = 1; go(); }; b.onpointerleave = b.onblur = () => { aim = 0; go(); };
  b.onclick = () => { pop = still ? -1 : 0; go(); press(); };
  if (!still) setInterval(() => { if (!document.hidden && !aim && !on) { wig = 10; go(); } }, 7000);   // it cannot sit still
  if (steams) setInterval(() => { if (!document.hidden && !on) { f++; draw(); } }, 110);
  draw(); return b;
};

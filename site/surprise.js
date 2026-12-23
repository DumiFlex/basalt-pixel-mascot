/* The surprise button: a present that cannot wait. It is drawn like the mascots, one square at a time. */
const surprise = (press, still) => {
  const w = 66, h = 42, top = 20, b = document.createElement('button'), c = document.createElement('canvas'), t = document.createElement('span'), g = c.getContext('2d');
  b.type = 'button'; b.className = 'surprise'; c.width = w; c.height = h; t.textContent = 'Surprise me'; b.append(c, t);
  const box = (x, y, a, d, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), a, d); }, INK = '#1b1420';
  const slab = (x, y, a, d, base, light, dark) => { box(x + 1, y, a - 2, d, INK); box(x, y + 1, a, d - 2, INK); box(x + 1, y + 1, a - 2, d - 2, base); box(x + 1, y + 1, a - 2, 1, light); box(x + 1, y + d - 3, a - 2, 2, dark); };
  const eyes = (x, y, k) => { for (const u of [0, 8]) { box(x + u, y, 5, 5 * k, '#fff'); if (k > .5) { box(x + u + 1 + look_, y + 1, 3, 3, INK); box(x + u + 2 + look_, y + 2, 1, 1, '#ff7a33'); } } };
  let look_ = 0, k = 0, aim = 0, wig = 0, pop = -1, f = 0, on = false;
  const gift = () => {   // the lid comes up and somebody looks out
    const up = Math.round(9 * k), s = wig > 0 ? Math.round(Math.sin(wig * 1.6)) : 0;
    if (up) { box(3, top + 1 - up, w - 6, up + 4, '#0f0b14'); if (up > 5) eyes(w / 2 - 6, top - 1, Math.min(1, (up - 4) / 3)); }
    slab(2, top + 4, w - 4, h - top - 5, '#d4531f', '#f07a35', '#a83a14');
    const x = s, y = top - up + (wig > 0 && !up ? -(wig % 2) : 0); slab(x, y, w, 6, '#f07a35', '#ffa15e', '#c4481a'); box(9 + x, y + 1, 5, 4, '#5fd0c0'); box(9, top + 6, 5, h - top - 10, '#3aa79a');
    for (const [u, v, a, d] of [[5, -5, 6, 5], [12, -5, 6, 5]]) { box(u + x - 1, y + v, a + 2, d, INK); box(u + x, y + v - 1, a, d + 2, INK); box(u + x, y + v, a, d, '#5fd0c0'); box(u + x + 2, y + v + 2, a - 4, 1, INK); } box(10 + x, y - 3, 3, 4, '#b7f3ea');
  };
  const star = q => { for (let i = 0; i < 7; i++) { const a = Math.PI * (i + .5) / 7, r = 6 + q * 2.4; box(w / 2 - Math.cos(a) * r * 1.5, top - Math.sin(a) * r * .7 + q * q * .08, q < 6 ? 2 : 1, q < 6 ? 2 : 1, ['#ffc04d', '#5fd0c0', '#ff7a33'][i % 3]); } };
  const draw = () => { g.clearRect(0, 0, w, h); gift(); if (pop >= 0 && pop < 11) star(pop); };
  const step = () => { f++; k += Math.sign(aim - k) * Math.min(.25, Math.abs(aim - k)); if (wig > 0) wig--; if (pop >= 0 && ++pop > 11) pop = -1; look_ = aim ? [0, 1, 1, 0, -1, -1][(f >> 3) % 6] : 0; draw(); if (aim || k || wig > 0 || pop >= 0) setTimeout(step, 50); else on = false; };
  const go = () => { if (still) { k = aim; draw(); } else if (!on) { on = true; step(); } };
  b.onpointerenter = b.onfocus = () => { aim = 1; go(); }; b.onpointerleave = b.onblur = () => { aim = 0; go(); };
  b.onclick = () => { pop = 0; go(); press(); };
  if (!still) setInterval(() => { if (!document.hidden && !aim && !on) { wig = 10; go(); } }, 7000);   // it cannot sit still
  draw(); return b;
};

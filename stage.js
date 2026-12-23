/* The page around the mascot: the scene, the pretend chat, and what it does by itself. */
{
const $ = i => document.getElementById(i), stage = $('stage'), el = $('me'), hit = $('hit'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = l => l[Math.random() * l.length | 0], now = () => performance.now();
const wide = () => stage.clientWidth, floor = () => stage.clientHeight - 74, BASE = () => wide() < 600 ? 2 : 3;

/* ---- the scene: sky, stars and basalt columns, drawn small and scaled up ---- */
const winter = () => M.opts.outfit && M.opts.outfit !== 'plain';
const sky = [];                                            // stars it has put up there
function scene() {
  const c = $('scene'), k = 3, w = c.width = Math.ceil(wide() / k), h = c.height = Math.ceil(stage.clientHeight / k), x = c.getContext('2d'), base = Math.floor(floor() / k);
  ['#1a1520', '#211824', '#2b1c28', '#3a2129', '#512a27'].forEach((col, i, a) => { x.fillStyle = col; x.fillRect(0, Math.round(base * (i / a.length) ** 1.15), w, h); });
  for (let i = 0; i < w / 5; i++) { x.fillStyle = i % 4 ? '#7d6a78' : '#e9d3b0'; x.fillRect(Math.floor(hash(i) * w), Math.floor(hash(i + 500) * base * .62), 1, 1); }
  for (const [cw, top, amp, a, b, d, seed] of [[9, .6, .16, '#46303a', '#3b2831', '#563b42', 3], [13, .8, .15, '#2f2530', '#261e28', '#433540', 40]]) for (let i = -1; i * cw < w; i++) {
    const y = Math.round(base * (top + (hash(i + seed) - .5) * amp + .09 * Math.sin(i / 3 + seed))), u = i * cw; x.fillStyle = a; x.fillRect(u, y, cw, h); x.fillStyle = b; x.fillRect(u + Math.round(cw * .62), y + 1, cw - Math.round(cw * .62), h); x.fillStyle = d; x.fillRect(u + 1, y - 1, cw - 2, 2); if (winter()) { x.fillStyle = cw > 10 ? '#dfe9f5' : '#a9b6cc'; x.fillRect(u, y - 2, cw, 2); x.fillRect(u + 1 + hash(i) * 4 | 0, y, cw / 2 | 0, 1); }
    if (hash(i + seed * 7) > .72) { x.fillStyle = '#c23a10'; for (let j = 0; j < 9; j++) x.fillRect(u + 3 + (j >> 1) % 2, y + 5 + j, 1, 1); }
  }
  for (const s of sky) { const u = Math.round(s.x * w), v = Math.round(s.y * base); x.fillStyle = '#ffc04d'; x.fillRect(u - 2, v, 5, 1); x.fillRect(u, v - 2, 1, 5); x.fillStyle = '#fff'; x.fillRect(u, v, 1, 1); }
}
/* a star he threw up there can be clicked: it comes down again */
const pin = s => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pin'; b.ariaLabel = b.title = 'Call the star back'; b.style.left = s.x * 100 + '%'; b.style.top = s.y * floor() + 'px'; b.onclick = async () => { touch = now(); b.remove(); sky.splice(sky.indexOf(s), 1); scene(); const x = inside(s.x * wide()); drop('star', x, true); }; stage.append(b); };
/* snow, while he is dressed for it */
{ let f = 0; const c = $('snow'); setInterval(() => { if (document.hidden) return; const on = winter(); if (!on) { if (c.width > 1) c.width = 1; return; } if (still && f) return; f++; const w = Math.ceil(wide() / 3), h = Math.ceil(floor() / 3), x = c.getContext('2d'); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; c.style.height = h * 3 + 'px'; } x.clearRect(0, 0, w, h); for (let i = 0; i < w / 4; i++) { const big = i % 5 === 0, y = (hash(i) * h + f * (big ? .9 : .5)) % h, u = (hash(i + 99) * w + Math.sin(f / 22 + i) * 4 + w) % w; x.fillStyle = big ? '#ffffff' : '#a9b8d0'; x.fillRect(u | 0, y | 0, big ? 2 : 1, big ? 2 : 1); } }, 1000 / 16); }

/* ---- the wizard on the stage ---- */
const M = new Mascot(el), R = { x: Math.min(wide() * .5, 640), y: 0, S: BASE(), run: 0, busy: false, asleep: false, stone: false, up: false }; R.y = floor();
const place = () => { el.style.width = W * R.S + 'px'; el.style.height = H * R.S + 'px'; el.style.transform = `translate(${Math.round(R.x - (26 + OX) * R.S)}px,${Math.round(R.y - (FLOOR + OY + 2) * R.S)}px)`; hit.style.width = 38 * R.S + 'px'; hit.style.height = 46 * R.S + 'px'; hit.style.transform = `translate(${Math.round(R.x - 19 * R.S)}px,${Math.round(R.y - 48 * R.S)}px)`; };
let move = null; M.onframe = (n, f) => { move?.(Math.min(n, 4)); if (M.id === 'slam' && f >= 23 && f - n < 23) shake(7); };
const shake = z => { kids.forEach(k => { k.hop = 1; }); if (!still) stage.animate([0, z, -z * .6, z * .35, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 260 }); };
class Stop extends Error {}
const check = r => { if (r !== R.run) throw new Stop(); };
const wait = async (ms, r) => { await new Promise(ok => setTimeout(ok, ms)); check(r); };
const play = async (id, r, o) => { await M.play(id, still && !A[id].once ? { ...o, cycles: 1 } : o); check(r); };
/* moves a bit on every frame of the animation, until step says it is there */
const during = (id, o, step, r) => new Promise((ok, no) => { M.play(id, { ...o, cycles: 0 }); const mine = move = n => { if (r !== R.run) { if (move === mine) move = null; return no(new Stop()); } const there = step(n); place(); if (there) { move = null; ok(); } }; });
const walk = async (x, r, id) => { const far = Math.abs(x - R.x); if (far < 4) return; id ??= far > 200 ? 'run' : 'walk'; const dir = x > R.x ? 1 : -1; await during(id, { dir, item: R.item }, n => { R.x += dir * Math.min(A[id].speed * R.S * n, Math.abs(x - R.x)); return still ? (R.x = x, true) : Math.abs(x - R.x) < .5; }, r); };
/* he is a rock: he drops, he hits things, and he only bounces once */
const down = async r => {
  if (floor() - R.y > 24 && !still) {
    M.play('fall', { cycles: 0 }); let vx = R.vx || 0, vy = R.vy || 0, last = 0, bounced = false; R.vx = R.vy = 0;
    await new Promise((ok, no) => { const tick = t => {
      if (r !== R.run) return no(new Stop()); const dt = last ? Math.min(.04, (t - last) / 1000) : .016; last = t; vy += 3000 * dt; R.y += vy * dt; R.x += vx * dt;
      const l = 20 * R.S, w = wide() - l; if (R.x < l || R.x > w) { R.x = Math.max(l, Math.min(w, R.x)); if (Math.abs(vx) > 300) shake(4); vx *= -.45; }
      if (R.y >= floor()) { R.y = floor(); if (vy > 900 && !bounced) { shake(Math.min(12, vy / 160)); bounced = true; vy *= -.2; vx *= .5; } else { if (!bounced) shake(3); place(); return ok(); } } place(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    R.up = false; await play('land', r);
  } else { R.y = floor(); R.vx = R.vy = 0; place(); R.up = false; }
};
const inside = x => Math.max(60, Math.min(wide() - 90, x)), spot = () => inside(60 + Math.random() * (wide() - 150));
const rest = () => { M.play(Math.random() < .3 ? 'sway' : 'idle', { cycles: 0 }); };
let nap = now(), touch = now();
/* everything goes through here: a new wish ends the old one, and it always comes back to the ground first */
const go = async (fn, o = {}) => {
  const r = ++R.run; R.busy = true; R.asleep = false; move = null; el.classList.remove('held'); R.S = BASE(); R.item = null;
  try { if (!o.air) { if (el.classList.contains('behind')) await rise(r); await down(r); if (R.x < 40 || R.x > wide() - 60) await walk(inside(R.x), r); } await fn(r); if (R.x < 40 || R.x > wide() - 40) await walk(spot(), r); rest(); }
  catch (e) { if (!(e instanceof Stop)) throw e; } finally { if (r === R.run) { R.busy = false; nap = now(); } }
};
const rise = async r => { await during('fall', {}, n => { R.y -= n * 4 * R.S; return still || R.y <= floor() - 6 * R.S; }, r); el.classList.remove('behind'); };

/* ---- things it brings, and what they do ---- */
const things = new Set(), small = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.redraw = f => { const l = layer(); ox = 0; oy = 0; draw(l, f); ox = OX; oy = OY; const x = c.getContext('2d'); x.clearRect(0, 0, w, h); for (let i = 0; i < l.length; i++) if (l[i] && i % W < w && i / W < h) { x.fillStyle = l[i]; x.fillRect(i % W, i / W | 0, 1, 1); } }; c.redraw(0); return c; };
const FORTUNES = ['The scroll says: whoever reads this is warm-hearted.', 'The scroll says: water the moss one. It gets grumpy.', 'The scroll says: a smaller model that fits beats a bigger one that swaps.', 'The scroll is a shopping list. Hats, mostly.'];
const DO = {                                              // [what a click does, what he then does with it]
  star: ['Throw the star into the sky', async r => { const s = { x: Math.max(.05, Math.min(.95, R.x / wide() + (Math.random() - .5) * .4)), y: .08 + Math.random() * .4 }; await play('toss', r); sky.push(s); scene(); pin(s); await play('stars', r); }],
  mug: ['Drink the lava', r => play('drink', r, { inHand: true })],
  gift: ['Open the present', async r => { M.play('unwrap', {}); await wait(1500, r); const l = OUTFITS.filter(o => o !== M.opts.outfit && o !== 'plain'); dress(pick(l)); await wait(1900, r); await play('hattoss', r); }],
  shroom: ['Eat the mushroom', async r => { const s = BASE(), size = async k => { for (const v of [s + k, R.S, s + k, R.S, s + k]) { R.S = v; place(); await wait(still ? 1 : 90, r); } }; await play('eat', r); M.play('idle', { cycles: 0 }); await size(1); await size(2); shake(6); await play('slam', r); await play('dance', r); M.play('idle', { cycles: 0 }); await size(1); await size(0); await play('land', r); }],
  scroll: ['Read the scroll', async r => { await play('scribe', r, { inHand: true }); say('it', pick(FORTUNES)); await play('giggle', r); }],
  marsh: ['Toast the marshmallow', r => play('marshmallow', r, { inHand: true })],
  pebble: ['Wake the pebble', async () => {}],
};
/* An item stays clickable for as long as it is on the ground, whatever he is doing. */
const use = b => { touch = now(); return go(async r => { await walk(b.mid - 24 * R.S, r); if (!b.isConnected) return; if (b.name === 'pebble') { b.remove(); things.delete(b); addKid(pick(CREW), b.mid, 'friend'); await play('hello', r); return; } b.remove(); things.delete(b); if (b.name !== 'gift') await play('take', r, { item: b.name }); await DO[b.name][1](r); }); };
const drop = (name, mid = R.x + 24 * R.S, falls) => {
  if (things.size > 2) { const old = [...things][0]; things.delete(old); old.animate([{ transform: 'none' }, { transform: 'translateY(60px)' }], { duration: 400, fill: 'forwards' }).onfinish = () => old.remove(); }
  const b = document.createElement('button'), n = R.S < 3 ? 22 : 18, c = small(n, 18, l => ITEMS[name](l, n >> 1, 15, 0)); c.style.width = n * R.S + 'px'; b.className = 'thing'; b.type = 'button'; b.ariaLabel = b.title = DO[name][0]; b.append(c); b.name = name; b.mid = mid; b.born = now();
  b.style.left = mid - (n >> 1) * R.S + 'px'; b.style.top = floor() - 16 * R.S + 'px'; things.add(b); b.onclick = () => use(b); stage.append(b);
  if (falls && !still) b.animate([{ transform: `translateY(${-floor() * .8}px)` }, { transform: 'none', offset: .75, easing: 'ease-out' }, { transform: 'translateY(-22px)', offset: .87, easing: 'ease-in' }, { transform: 'none' }], { duration: 900, easing: 'ease-in' });
};

/* ---- the pebble crew ---- */
const kids = new Set(); let heap = [];
const addKid = (kind, x, role, o = {}) => {
  let k = null;
  const c = small(26, 26, (l, f) => { ground(l, m => kid(m, 13, 24 + (k ? k.deep : 0), kind, f, k ? { job: k.job, hop: k.up, face: k.face, mood: k.mood } : {}), 24); });
  k = { c, kind, x, role, deep: 14, up: 0, hop: 0, job: 0, face: 0, mood: 0, f: hash(x) * 40 | 0, until: now() + 70000, home: x, ...o }; c.className = 'pet'; c.ariaHidden = 'true'; c.title = 'Say hi'; c.style.width = 26 * R.S + 'px';
  c.onclick = () => { touch = now(); k.hop = 1; k.mood = 'happy'; k.moodUntil = now() + 1200; const h = small(9, 8, l => bigHeart(l, 4, 4, pick([L1, L2, '#ff8f5a']))); h.className = 'puff'; h.style.width = 9 * R.S + 'px'; h.style.left = k.x - 4 * R.S + 'px'; h.style.top = floor() - 30 * R.S + 'px'; stage.append(h); setTimeout(() => h.remove(), 900); };
  stage.append(c); kids.add(k); return k;
};
const leave = k => { k.role = 'leave'; k.job = 0; k.mood = 'happy'; k.hop = 1; k.wait = 10; };
setInterval(() => {
  if (document.hidden) return; let i = 0;
  for (const k of kids) {
    k.f++; const n = k.role === 'friend' ? i++ : 0;
    if (k.role === 'leave') { if (!k.hop && --k.wait < 0) { k.deep += 2; if (k.deep > 16) { k.c.remove(); kids.delete(k); continue; } } } else if (k.deep > 0) k.deep = Math.max(0, k.deep - 3);
    let to = k.x; if (k.role === 'friend') { to = inside(R.x + (n % 2 ? -1 : 1) * (32 + (n >> 1) * 15) * R.S); if (now() > k.until) leave(k); } else if (k.role === 'crew' && k.to !== undefined) to = k.to;
    const far = to - k.x, going = k.role !== 'leave' && Math.abs(far) > (k.role === 'friend' ? 10 * R.S : 3); if (going) { k.x += Math.sign(far) * Math.min((k.role === 'friend' ? 1.6 : 2) * R.S, Math.abs(far)); k.face = Math.sign(far); } else if (k.role === 'friend') k.face = Math.abs(R.x - k.x) > 20 ? Math.sign(R.x - k.x) : 0;
    if (k.hop) { k.up = still ? 0 : Math.round(9 * arc(k.hop / 9)); if (++k.hop > 9) k.hop = k.up = 0; } else k.up = going && !still ? Math.round(4 * arc((k.f % 8) / 8)) : 0;
    if (k.role === 'friend' && !going && !k.hop && Math.random() < .012) k.hop = 1; if (k.moodUntil && now() > k.moodUntil) { k.mood = 0; k.moodUntil = 0; }
    if (!going && k.arrive) { const a = k.arrive; k.arrive = null; a(); }
    k.c.redraw(k.f); k.c.style.width = 26 * R.S + 'px'; k.c.style.transform = `translate(${Math.round(k.x - 13 * R.S)}px,${Math.round(floor() - 25 * R.S)}px)`;
  }
}, 1000 / 16);
const trip = (k, x, r) => new Promise(ok => { k.to = x; k.arrive = ok; });
/* He sends them out, they carry the pieces of the answer back and stack them beside him. */
const clearHeap = () => { const h = heap; heap = []; h.forEach((b, i) => { b.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-26px)' }], { duration: 380, delay: i * 35, fill: 'forwards' }).onfinish = () => b.remove(); }); };
const brick = n => { const c = small(9, 7, l => part(l, t => { rect(t, 1, 1, 7, 5, [L2, L1, PAPER][n % 3]); rect(t, 1, 1, 7, 1, '#ffe9b0'); })), col = n % 4, row = n >> 2; c.className = 'brick'; c.style.width = 9 * R.S + 'px'; c.style.left = R.x + (20 + col * 8) * R.S + 'px'; c.style.top = floor() - (6 + row * 6) * R.S + 'px'; stage.append(c); heap.push(c); };
const crew = async (r, time = 9000) => {
  const n = wide() < 600 ? 3 : 6, mine = []; await walk(Math.max(150, Math.min(wide() - 190, R.x)), r); clearHeap();
  try {
    M.play('tapcall', { cycles: 1 }); await wait(900, r);
    const kinds = [...CREW].sort(() => Math.random() - .5); for (let i = 0; i < n; i++) { const left = i % 2, room = left ? R.x - 40 * R.S : wide() - R.x - 62 * R.S, at = left ? R.x - 34 * R.S - room * (((i >> 1) + .6) / (n / 2)) : R.x + 58 * R.S + room * (((i >> 1) + .4) / (n / 2)); mine.push(addKid(kinds[i], Math.max(24, Math.min(wide() - 24, at)), 'crew')); await wait(130, r); }
    M.play('conduct', { cycles: 0 }); let done = 0; const end = now() + time;
    const jobs = mine.map(async (k, i) => { while (r === R.run) { k.job = ['hammer', 'read', 'think'][(i + done) % 3]; k.face = i % 2 ? 1 : -1; await wait(900 + Math.random() * 1300, r); k.job = 'carry'; await trip(k, R.x + (i % 2 ? -14 : 40) * R.S); check(r); if (done < 16) brick(done++); k.job = 'walk'; k.hop = 1; if (now() > end) { k.job = 0; k.mood = 'happy'; return; } await trip(k, k.home); check(r); } });
    await Promise.all(jobs); check(r); mine.forEach((k, i) => setTimeout(() => { k.hop = 1; }, i * 90)); await play('cheer', r);
  } finally { mine.forEach(leave); clearHeap(); }
};

/* ---- what it can get up to ---- */
let bag = []; const next = () => { if (!bag.length) bag = [...FINDS].sort(() => Math.random() - .5); return bag.pop(); };
const edge = () => R.x > wide() / 2 ? wide() + 50 * R.S : -50 * R.S;
const acts = {
  fetch: async r => { await walk(edge(), r, 'run'); await wait(900, r); R.item = next(); await walk(inside(R.x < 0 ? 100 + Math.random() * wide() * .4 : wide() * .45 + Math.random() * wide() * .4), r, 'carry'); await play('give', r, { item: R.item }); drop(R.item); R.item = null; await wait(300, r); },
  crew: r => crew(r),
  peek: async r => { await walk(edge(), r, 'run'); await wait(600, r); el.classList.add('behind'); const low = floor() + 46 * R.S, top = floor() + 10 * R.S;
    for (let i = 0; i < 2; i++) { R.x = spot(); R.y = low; place(); await during('peek', {}, n => { R.y = still ? top : Math.max(top, R.y - n * 3 * R.S); return R.y <= top; }, r); M.play('peek', { cycles: 0 }); await wait(2600, r); await during('peek', {}, n => { R.y += n * 5 * R.S; return R.y >= low; }, r); await wait(500, r); }
    R.x = Math.random() < .5 ? -50 * R.S : wide() + 50 * R.S; R.y = floor(); el.classList.remove('behind'); place(); await walk(spot(), r); },
  fly: async r => { R.up = true; let dir = R.x < wide() / 2 ? 1 : -1; const high = Math.max(floor() * .62, 60 * R.S); for (let i = 0; i < 2; i++) { const to = dir > 0 ? wide() - 120 : 120; let k = 0; await during('fly', { dir }, n => { k += n; R.x += dir * 3 * R.S * n; const aim = high - Math.sin(k / 9) * 14; R.y += Math.max(-4 * n, Math.min(4 * n, aim - R.y)); if (still) R.x = to; return (to - R.x) * dir <= 0; }, r); dir = -dir; } await down(r); },
  stroll: r => walk(spot(), r, Math.random() < .35 ? 'roll' : undefined), moment: r => play(pick(['hatslip', 'relight', 'chip', 'yawn', 'firefly', 'stars', 'glow', 'sneeze', 'twirl', 'crystals', 'slam', 'knock', ...(winter() ? ['flake', 'flake', 'snowman'] : [])]), r), story: r => play(pick(['fishing', 'marshmallow', 'drink', 'cairn', 'solo', ...(winter() ? ['snowman'] : [])]), r),
  sleep: async r => { R.asleep = true; M.play(pick(['sleep', 'campfire']), { cycles: 0 }); await wait(9e6, r); },
  stone: async r => { R.stone = true; $('off').textContent = 'Wake the stone'; await play('stone', r); await wait(9e6, r); },
};
const wakeUp = () => { const s = R.stone; R.stone = false; $('off').textContent = 'Turn to stone'; return go(async r => { if (s) await play('charge', r); await play(pick(['wake', 'stretch']), r); }); };

/* ---- the pretend chat ---- */
const say = (cls, t) => { const m = document.createElement('div'); m.className = cls; m.textContent = t; $('msgs').append(m); while ($('msgs').children.length > 4) $('msgs').firstChild.remove(); return m; };
const LINES = ['Basalt is what lava becomes when it cools down quickly. I am still working on the cooling part.', 'I looked it up, thought about it twice, and set fire to only one scroll.', 'Here is your answer. The hat helped.', 'Done! I kept all four sparks in the air this time.'];
let status = null, asked = 0; const ask = (t, bad) => { status?.remove(); say('me', t); const s = status = say('st', 'Thinking'); return go(async r => { try {
  await play(pick(['think', 'ponder', 'deep']), r); if (!bad && ++asked % 2) { s.textContent = 'The pebble crew is on it'; await crew(r, 6000); } else { s.textContent = 'Using a tool'; await play(pick(['read', 'search', 'cast']), r); } s.textContent = 'Writing';
  if (bad) { M.play('work', { cycles: 0 }); await wait(1500, r); s.remove(); say('it', 'Something went wrong. My fire went out.'); await play(pick(['cold', 'dizzy', 'grumpy', 'overload']), r); await play('relight', r); return; }
  M.play(pick(['work', 'turbo', 'juggle']), { cycles: 0 }); const m = say('it', ''), line = pick(LINES).split(' '); s.remove(); for (const w of line) { m.textContent += (m.textContent ? ' ' : '') + w; await wait(170, r); } await play(pick(['fireworks', 'hattoss', 'dance']), r);
} finally { s.remove(); } }); };
$('box').onsubmit = e => { e.preventDefault(); const t = $('txt').value.trim(); if (!t) return; $('txt').value = ''; touch = now(); clearStone(); ask(t); };
const clearStone = () => { if (R.stone) { R.stone = false; $('off').textContent = 'Turn to stone'; } };
[['Fetch something', () => go(acts.fetch)], ['Call the pebble crew', () => go(acts.crew)], ['Roll along', () => go(async r => { await walk(R.x < wide() / 2 ? wide() - 160 : 120, r, 'roll'); })], ['Shake the ground', () => go(r => play('slam', r))], ['Ride the staff', () => go(acts.fly)], ['Peek over the edge', () => go(acts.peek)], ['Load a model', () => go(async r => { await play('charge', r); await play('load', r); await play('quantize', r); })], ['Ask something', () => ask('What is basalt?')], ['Make it fail', () => ask('Fit a huge model in very little memory', true)], ['Go fishing', () => go(r => play('fishing', r))], ['Toast a marshmallow', () => go(r => play('marshmallow', r))], ['Go to sleep', () => go(acts.sleep)], ['Turn to stone', () => R.stone ? wakeUp() : go(acts.stone), 'off']]
  .forEach(([n, f, id]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; if (id) b.id = id; b.onclick = () => { touch = now(); if (id !== 'off') clearStone(); f(); }; $('do').append(b); });
const dress = o => { M.opts.outfit = o; document.querySelector(`#wear [value=${o}]`).checked = true; scene(); for (const m of extras) m.opts.outfit = o; if (typeof regrid === 'function') regrid(); }, extras = [];
$('wear').onchange = e => { touch = now(); dress(e.target.value); if (!R.busy || R.asleep) go(r => play('bow', r)); };

/* ---- mouse and touch ---- */
let hold = null, taps = 0, tm;
addEventListener('pointermove', e => { touch = now(); const b = stage.getBoundingClientRect(), x = e.clientX - b.left - R.x, y = e.clientY - b.top - (R.y - 16 * R.S), n = Math.hypot(x, y) || 1; if (e.pointerType === 'mouse') { M.look(n < 30 ? 0 : 1.4 * x / n, n < 30 ? 0 : 1.4 * y / n); clearTimeout(tm.look); tm.look = setTimeout(() => M.look(undefined, undefined), 2500); } }); tm = {};
hit.onpointerdown = e => { hold = { x: e.clientX, y: e.clientY, ox: R.x, oy: R.y }; hit.setPointerCapture(e.pointerId); };
hit.onpointermove = e => { if (!hold) return; const x = e.clientX - hold.x, y = e.clientY - hold.y; if (!hold.go && Math.hypot(x, y) > 6) { hold.go = true; R.run++; R.busy = true; R.asleep = false; clearStone(); R.S = BASE(); move = null; status?.remove(); el.classList.remove('behind'); el.classList.add('held'); M.play('drag', { cycles: 0 }); } if (hold.go) { const dt = Math.max(8, e.timeStamp - (hold.t || e.timeStamp - 16)), v = (a, b) => (b || 0) * .4 + .6 * a / dt * 1000; R.vx = v(e.clientX - (hold.px ?? e.clientX), R.vx); R.vy = v(e.clientY - (hold.py ?? e.clientY), R.vy); hold.t = e.timeStamp; hold.px = e.clientX; hold.py = e.clientY; R.x = Math.max(30, Math.min(wide() - 30, hold.ox + x)); R.y = Math.max(46 * R.S, Math.min(floor(), hold.oy + y)); place(); } };
hit.onpointerup = () => { const h = hold; hold = null; if (!h) return; touch = now(); if (h.go) { const old = performance.now() - h.t > 90, cap = v => old ? 0 : Math.max(-1700, Math.min(1700, v)); R.vx = cap(R.vx); R.vy = cap(R.vy); return go(async () => {}); } if (R.asleep || R.stone) return wakeUp(); if (el.classList.contains('behind')) return go(r => play('hello', r)); taps++; clearTimeout(tm.tap); tm.tap = setTimeout(() => { taps = 0; }, 900); go(r => play(taps > 5 ? (taps = 0, 'pop') : taps > 2 ? 'giggle' : pick(['hearts', 'hearts', 'bow']), r)); };
hit.onpointercancel = () => { if (hold?.go) go(async () => {}); hold = null; };

/* ---- left alone, it finds something to do ---- */
if (!still) setInterval(() => { if (R.busy || hold || document.hidden || now() - nap < 3500) return; if (now() - touch > 90000) return go(acts.sleep); const p = Math.random(); const old = [...things].find(b => now() - b.born > 25000); if (old && p < .5) { const t = touch; use(old); touch = t; return; } go(p < .36 ? acts.moment : p < .5 ? acts.stroll : p < .68 && things.size < 3 ? acts.fetch : p < .77 ? acts.peek : p < .85 ? acts.fly : p < .91 ? acts.crew : acts.story); }, 1000);
new ResizeObserver(() => { scene(); R.S = BASE(); R.x = Math.min(R.x, wide() - 60); if (!R.up && !hold && !el.classList.contains('behind')) R.y = floor(); for (const b of things) { b.mid = Math.min(b.mid, wide() - 40); b.style.left = b.mid - b.firstChild.width / 2 * R.S + 'px'; b.style.top = floor() - 16 * R.S + 'px'; b.firstChild.style.width = b.firstChild.width * R.S + 'px'; } place(); }).observe(stage);
place(); say('it', 'Hello! What are we running today?'); go(r => play('hello', r));

/* ---- every animation, in a grid ---- */
const ABOUT = { Waiting: 'Nothing is running', 'Small moments': 'Now and then, while waiting', 'Loading a model': 'Before the first answer', Thinking: 'Reading and reasoning', 'Writing the answer': 'Tokens are coming out', 'Using tools': 'Looking something up', 'Using subagents': 'Several helpers at once', 'Bringing you things': 'Fetched, and used when you click', 'Being a rock': 'What boulders do best', 'In winter': 'When there is snow about', 'Needs you': 'Waiting for your reply', Done: 'The answer is ready', 'Something failed': 'An error, or no memory left', Asleep: 'Quiet for a while', 'Waking up': 'You are back', 'You click': 'One click', 'You keep clicking': 'Three clicks, then six', 'You pick it up': 'Drag and let go', 'Getting around': 'Moving about the page', 'Little stories': 'Longer ones, for slow moments', 'Switched off': 'When it is turned off' };
const groups = [...new Set(ANIMS.map(k => A[k].group))], cache = new Map(), seen = new Set(), io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)), { rootMargin: '80px' });
$('count').textContent = ANIMS.length;
$('rows').innerHTML = groups.map(g => `<div class="row"><div><h3>${g}</h3><p>${ABOUT[g] || ''}</p></div><div class="g">${ANIMS.filter(k => A[k].group === g).map(k => `<div><button type="button" data-k="${k}"><canvas width="${W}" height="${H}"></canvas>${A[k].name}</button><a href="gifs/${k}.gif">GIF</a></div>`).join('')}</div></div>`).join('');
const look = () => ({ outfit: M.opts.outfit }), regrid = () => { cache.clear(); for (const c of $('rows').querySelectorAll('canvas')) paint(c, draw(c.k, A[c.k].item ? PULL + 20 : 20, look())); };
for (const c of $('rows').querySelectorAll('canvas')) { c.k = c.parentNode.dataset.k; io.observe(c); } regrid();
$('rows').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k) return; touch = now(); clearStone(); stage.scrollIntoView({ block: 'center' }); go(async r => { if (A[k].speed) { await walk(R.x < wide() / 2 ? wide() - 160 : 120, r, k); return; } if (k === 'fly') return acts.fly(r); if (k === 'peek') return acts.peek(r); if (k === 'stone') return acts.stone(r); if (k === 'crew') return crew(r); if (k === 'fall') { R.y = Math.max(46 * R.S, floor() * .4); place(); R.up = true; return down(r); } await play(k, r, { cycles: A[k].once || A[k].len > 60 || A[k].item ? 1 : 3 }); }); };
const grid = t => { requestAnimationFrame(grid); if (still) return; for (const c of seen) { const f = Math.floor(t / 1000 * fpsOf(c.k)); if (f === c.f) continue; c.f = f; const g = f % total(c.k), key = c.k + g; let im = cache.get(key); if (!im) { im = document.createElement('canvas'); im.width = W; im.height = H; paint(im, draw(c.k, g, look())); cache.set(key, im); } const x = c.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(im, 0, 0); } }; requestAnimationFrame(grid);
for (const s of [1, 2, 3]) { const c = document.createElement('canvas'); c.style.width = W * s + 'px'; c.ariaHidden = 'true'; $('sizes').append(c); const m = new Mascot(c); extras.push(m); m.play(['idle', 'think', 'work'][s - 1], { cycles: 0 }); }
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; } catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Press Ctrl+C'; } setTimeout(() => { $('copy').textContent = 'Copy'; }, 1800); };
window.wizard = { M, R, acts, go, drop, things, kids, sky, use, down };
}

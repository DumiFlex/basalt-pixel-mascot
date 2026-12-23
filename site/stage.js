/* The page around the mascot: the scene, the pretend chat, and what it does by itself. */
{
const $ = i => document.getElementById(i), stage = $('stage'), el = $('me'), hit = $('hit'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = l => l[Math.random() * l.length | 0], now = () => performance.now();
const wide = () => stage.clientWidth, floor = () => stage.clientHeight - 74, BASE = () => wide() < 600 ? 2 : 3;

/* ---- the scene: sky, stars and basalt columns, drawn small and scaled up ---- */
const worn = () => (M.opts.outfit || 'plain').split('+'), winter = () => worn().some(x => ['santa', 'frost', 'woolly', 'scarf'].includes(x));
const HAT = [[.5, .06], [.44, .15], [.39, .27], [.3, .33], [.44, .36], [.58, .36], [.7, .32], [.6, .26], [.56, .13], [.62, .12]];
const sky = [];                                            // stars it has put up there
function scene() {
  const c = $('scene'), k = 3, w = c.width = Math.ceil(wide() / k), h = c.height = Math.ceil(stage.clientHeight / k), x = c.getContext('2d'), base = Math.floor(floor() / k);
  ['#1a1520', '#211824', '#2b1c28', '#3a2129', '#512a27'].forEach((col, i, a) => { x.fillStyle = col; x.fillRect(0, Math.round(base * (i / a.length) ** 1.15), w, h); });
  for (let i = 0; i < w / 5; i++) { x.fillStyle = i % 4 ? '#7d6a78' : '#e9d3b0'; x.fillRect(Math.floor(hash(i) * w), Math.floor(hash(i + 500) * base * .62), 1, 1); }
  for (const [cw, top, amp, a, b, d, seed] of [[9, .6, .16, '#46303a', '#3b2831', '#563b42', 3], [13, .8, .15, '#2f2530', '#261e28', '#433540', 40]]) for (let i = -1; i * cw < w; i++) {
    const y = Math.round(base * (top + (hash(i + seed) - .5) * amp + .09 * Math.sin(i / 3 + seed))), u = i * cw; x.fillStyle = a; x.fillRect(u, y, cw, h); x.fillStyle = b; x.fillRect(u + Math.round(cw * .62), y + 1, cw - Math.round(cw * .62), h); x.fillStyle = d; x.fillRect(u + 1, y - 1, cw - 2, 2); if (winter()) { x.fillStyle = cw > 10 ? '#dfe9f5' : '#a9b6cc'; x.fillRect(u, y - 2, cw, 2); x.fillRect(u + 1 + hash(i) * 4 | 0, y, cw / 2 | 0, 1); }
    if (hash(i + seed * 7) > .72) { x.fillStyle = '#c23a10'; for (let j = 0; j < 9; j++) x.fillRect(u + 3 + (j >> 1) % 2, y + 5 + j, 1, 1); }
  }
  const hats = sky.filter(s => s.hat); if (hats.length > 1) hats.forEach((s, i) => { const q = hats[i + 1] || (hats.length === HAT.length ? hats[0] : null); if (!q) return; const a = [s.x * w, s.y * base], b = [q.x * w, q.y * base], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); x.fillStyle = '#9a7a5a'; for (let j = 1; j < n; j++) x.fillRect(Math.round(lerp(a[0], b[0], j / n)), Math.round(lerp(a[1], b[1], j / n)), 1, 1); });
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
    M.play('fall', { cycles: 0 }); let vx = R.vx || 0, vy = R.vy || 0, last = 0, bounced = false, wall = false, space = false; R.vx = R.vy = 0;
    await new Promise((ok, no) => { const tick = t => {
      if (r !== R.run) return no(new Stop()); const dt = last ? Math.min(.04, (t - last) / 1000) : .016; last = t; vy += 3000 * dt; R.y += vy * dt; R.x += vx * dt;
      const l = 20 * R.S, w = wide() - l; if (R.x < l || R.x > w) { R.x = Math.max(l, Math.min(w, R.x)); if (Math.abs(vx) > 300) shake(4); if (Math.abs(vx) > 600) { wall = true; burst(R.x < wide() / 2 ? 4 : wide() - 4, R.y - 20 * R.S, 18, ['#8b8c99', '#6f707c', L1], 70); } vx *= -.45; } if (R.y < -4 * R.S) space = true;
      if (R.y >= floor()) { R.y = floor(); if (vy > 900 && !bounced) { shake(Math.min(12, vy / 160)); bounced = true; vy *= -.2; vx *= .5; } else { if (!bounced) shake(3); place(); return ok(); } } place(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    R.up = false; await play('land', r); if (space) { found('space'); drop('star', inside(R.x + 26 * R.S), true); await play('stars', r); } else if (wall) { found('wall'); await play('dizzy', r); }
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
  gift: ['Open the present', async r => { M.play('unwrap', {}); await wait(1500, r); const l = OUTFITS.filter(o => !worn().includes(o) && o !== 'plain'); dress(pick(l)); await wait(1900, r); await play('hattoss', r); }],
  shroom: ['Eat the mushroom', async r => { const s = BASE(), size = async k => { for (const v of [s + k, R.S, s + k, R.S, s + k]) { R.S = v; place(); await wait(still ? 1 : 90, r); } }; await play('eat', r); M.play('idle', { cycles: 0 }); await size(1); await size(2); shake(6); await play('slam', r); await play('dance', r); M.play('idle', { cycles: 0 }); await size(1); await size(0); await play('land', r); }],
  scroll: ['Read the scroll', async r => { await play('scribe', r, { inHand: true }); say('it', pick(FORTUNES)); await play('giggle', r); }],
  cake: ['Have some cake', r => play('cake', r, { inHand: true })],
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
  c.onclick = () => { touch = now(); k.hop = 1; k.mood = 'happy'; k.moodUntil = now() + 1200; const h = small(9, 8, l => bigHeart(l, 4, 4, pick([L1, L2, '#ff8f5a']))); h.className = 'puff'; h.style.width = 9 * R.S + 'px'; h.style.left = k.x - 4 * R.S + 'px'; h.style.top = floor() - (k.base || 0) - 30 * R.S + 'px'; stage.append(h); setTimeout(() => h.remove(), 900); };
  if (role === 'perch') c.style.zIndex = 0; stage.append(c); kids.add(k); return k;
};
const leave = k => { k.role = 'leave'; k.job = 0; k.mood = 'happy'; k.hop = 1; k.wait = 10; };
setInterval(() => {
  if (document.hidden) return; let i = 0;
  for (const k of kids) {
    k.f++; const n = k.role === 'friend' ? i++ : 0;
    if (k.alt > 0) { k.v = (k.v || 0) + 3.2; k.alt -= k.v * R.S; if (k.alt <= 0) { k.alt = 0; if (k.v > 9) { k.v *= -.35; k.alt = 1; } else k.v = 0; } } if (k.dance !== undefined && !k.hop && (k.f + k.dance * 3) % 12 === 0) k.hop = 1; if ((k.role === 'free' || k.role === 'perch') && now() > k.until) leave(k);
    if (k.role === 'leave') { if (!k.hop && --k.wait < 0) { k.deep += 2; if (k.deep > 16) { k.c.remove(); kids.delete(k); continue; } } } else if (k.deep > 0) k.deep = Math.max(0, k.deep - 3);
    let to = k.x; if (k.role === 'friend') { to = inside(R.x + (n % 2 ? -1 : 1) * (32 + (n >> 1) * 15) * R.S); if (now() > k.until) leave(k); } else if (k.to !== undefined) to = k.to;
    const far = to - k.x, going = k.role !== 'leave' && Math.abs(far) > (k.role === 'friend' ? 10 * R.S : 3); if (going) { k.x += Math.sign(far) * Math.min((k.pace || (k.role === 'friend' ? 1.6 : 2)) * R.S, Math.abs(far)); k.face = Math.sign(far); } else if (k.role === 'friend') k.face = Math.abs(R.x - k.x) > 20 ? Math.sign(R.x - k.x) : 0;
    if (k.hop) { k.up = still ? 0 : Math.round(9 * arc(k.hop / 9)); if (++k.hop > 9) k.hop = k.up = 0; } else k.up = going && !still ? Math.round(4 * arc((k.f % 8) / 8)) : 0;
    if (k.role === 'friend' && !going && !k.hop && Math.random() < .012) k.hop = 1; if (k.moodUntil && now() > k.moodUntil) { k.mood = 0; k.moodUntil = 0; }
    if (!going && k.arrive) { const a = k.arrive; k.arrive = null; a(); }
    k.c.redraw(k.f); k.c.style.width = 26 * R.S + 'px'; k.c.style.transform = `translate(${Math.round(k.x - 13 * R.S)}px,${Math.round(floor() - (k.base || 0) - (k.alt || 0) - 25 * R.S)}px)`;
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
  stroll: r => walk(spot(), r, Math.random() < .35 ? 'roll' : winter() && Math.random() < .5 ? 'slide' : undefined), moment: r => play(pick(['hatslip', 'relight', 'chip', 'yawn', 'firefly', 'stars', 'glow', 'sneeze', 'twirl', 'crystals', 'slam', 'knock', 'bubble', 'melt', 'dragon', 'scarves', 'pushups', 'rumble', 'crave', 'lowfire', 'plate', 'tempted', 'stuffed', ...(winter() ? ['flake', 'snowball', 'lights', 'snowman'] : [])]), r), story: r => play(pick(['fishing', 'marshmallow', 'drink', 'cairn', 'solo', ...(winter() ? ['snowman', 'lights', 'carols'] : [])]), r, { cycles: 1 }),
  chase: r => chase(r),
  sleep: async r => { R.asleep = true; M.play(pick(['sleep', 'campfire']), { cycles: 0 }); await wait(9e6, r); },
  stone: async r => { R.stone = true; $('off').textContent = 'Wake the stone'; await play('stone', r); await wait(9e6, r); },
};
const wakeUp = () => { const s = R.stone; R.stone = false; $('off').textContent = 'Turn to stone'; return go(async r => { if (s) await play('charge', r); await play(pick(['wake', 'stretch']), r); }); };

/* ---- the pretend chat ---- */
const say = (cls, t) => { const m = document.createElement('div'); m.className = cls; m.textContent = t; $('msgs').append(m); while ($('msgs').children.length > 4) $('msgs').firstChild.remove(); return m; };
const LINES = ['Basalt is what lava becomes when it cools down quickly. I am still working on the cooling part.', 'I looked it up, thought about it twice, and set fire to only one scroll.', 'Here is your answer. The hat helped.', 'Done! I kept all four sparks in the air this time.'];
let status = null, asked = 0; const ask = (t, bad) => { status?.remove(); say('me', t); const s = status = say('st', 'Thinking'); return go(async r => { try {
  await play(pick(['think', 'ponder', 'deep', 'guess']), r); if (!bad && ++asked % 2) { s.textContent = 'The pebble crew is on it'; await crew(r, 6000); } else { s.textContent = 'Using a tool'; await play(pick(['read', 'search', 'cast']), r); } s.textContent = 'Writing';
  if (bad) { M.play('work', { cycles: 0 }); await wait(1500, r); s.remove(); say('it', 'Something went wrong. My fire went out.'); await play(pick(['cold', 'dizzy', 'grumpy', 'overload']), r); await play('relight', r); return; }
  M.play(pick(['work', 'turbo', 'juggle', 'gauge']), { cycles: 0 }); const m = say('it', ''), line = pick(LINES).split(' '); s.remove(); for (const w of line) { m.textContent += (m.textContent ? ' ' : '') + w; await wait(170, r); } await play(pick(['fireworks', 'hattoss', 'dance']), r);
} finally { s.remove(); } }); };
$('box').onsubmit = e => { e.preventDefault(); const t = $('txt').value.trim(); if (!t) return; $('txt').value = ''; touch = now(); clearStone(); const w = WORDS.find(([re]) => re.test(t)); if (w) { status?.remove(); say('me', t); go(w[1]); } else ask(t); };
const clearStone = () => { if (R.stone) { R.stone = false; $('off').textContent = 'Turn to stone'; } };
[['Fetch something', () => go(acts.fetch)], ['Call the pebble crew', () => go(acts.crew)], ['Roll along', () => go(async r => { await walk(R.x < wide() / 2 ? wide() - 160 : 120, r, 'roll'); })], ['Shake the ground', () => go(r => play('slam', r))], ['Ride the staff', () => go(acts.fly)], ['Peek over the edge', () => go(acts.peek)], ['Load a model', () => go(async r => { await play('charge', r); await play('load', r); await play('quantize', r); })], ['Ask something', () => ask('What is basalt?')], ['Make it fail', () => ask('Fit a huge model in very little memory', true)], ['Go fishing', () => go(r => play('fishing', r))], ['Toast a marshmallow', () => go(r => play('marshmallow', r))], ['Go to sleep', () => go(acts.sleep)], ['Turn to stone', () => R.stone ? wakeUp() : go(acts.stone), 'off']]
  .forEach(([n, f, id]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; if (id) b.id = id; b.onclick = () => { touch = now(); if (id !== 'off') clearStone(); f(); }; $('do').append(b); });
$('do').before(surprise(() => { touch = now(); clearStone(); go(egg); }, still));
const dress = o => { M.opts.outfit = o; marked?.(); scene(); for (const m of extras) m.opts.outfit = o; if (typeof regrid === 'function') regrid(); }, extras = [];
/* what he can put on comes with the player: a hat, something round the neck and something to hold go together */
let marked = null;
Promise.all([import('../dist/pixel-mascots.mjs'), import('./wardrobe.js?v=46'), import('./sounds.js?v=46')]).then(([{ packs, isOn, putOn }, { wardrobe }, { soundsFor }]) => {
  const pack = packs.find(p => p.id === 'cobble'), button = (text, onclick) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = onclick; return b; };
  marked = wardrobe($('wear'), pack, { button, isOn: x => isOn(pack, M.opts.outfit || 'plain', x), putOn: x => { touch = now(); dress(putOn(pack, M.opts.outfit || 'plain', x)); if (!R.busy || R.asleep) go(r => play('bow', r)); } });
  soundsFor(stage, pack, M, () => R.x);
});

/* ---- mouse and touch ---- */
let hold = null, taps = 0, tm;
addEventListener('pointermove', e => { touch = now(); const b = stage.getBoundingClientRect(), x = e.clientX - b.left - R.x, y = e.clientY - b.top - (R.y - 16 * R.S), n = Math.hypot(x, y) || 1; if (e.pointerType === 'mouse') { M.look(n < 30 ? 0 : 1.4 * x / n, n < 30 ? 0 : 1.4 * y / n); clearTimeout(tm.look); tm.look = setTimeout(() => M.look(undefined, undefined), 2500); } }); tm = {};
hit.onpointerdown = e => { hold = { x: e.clientX, y: e.clientY, ox: R.x, oy: R.y }; hit.setPointerCapture(e.pointerId); };
hit.onpointermove = e => { if (!hold) return; const x = e.clientX - hold.x, y = e.clientY - hold.y; if (!hold.go && Math.hypot(x, y) > 6) { hold.go = true; R.run++; R.busy = true; R.asleep = false; clearStone(); R.S = BASE(); move = null; status?.remove(); el.classList.remove('behind'); el.classList.add('held'); M.play('drag', { cycles: 0 }); } if (hold.go) { const dt = Math.max(8, e.timeStamp - (hold.t || e.timeStamp - 16)), v = (a, b) => (b || 0) * .4 + .6 * a / dt * 1000; R.vx = v(e.clientX - (hold.px ?? e.clientX), R.vx); R.vy = v(e.clientY - (hold.py ?? e.clientY), R.vy); hold.t = e.timeStamp; hold.px = e.clientX; hold.py = e.clientY; R.x = Math.max(30, Math.min(wide() - 30, hold.ox + x)); R.y = Math.max(46 * R.S, Math.min(floor(), hold.oy + y)); place(); } };
hit.onpointerup = () => { const h = hold; hold = null; if (!h) return; touch = now(); if (h.go) { const old = performance.now() - h.t > 90, cap = v => old ? 0 : Math.max(-1700, Math.min(1700, v)); R.vx = cap(R.vx); R.vy = cap(R.vy); return go(async () => {}); } if (R.asleep || R.stone) return wakeUp(); if (el.classList.contains('behind')) return go(r => play('hello', r)); taps++; clearTimeout(tm.tap); tm.tap = setTimeout(() => { taps = 0; }, 900); go(r => play(taps > 5 ? (taps = 0, 'pop') : taps > 2 ? 'giggle' : pick(['hearts', 'hearts', 'bow']), r)); };
hit.onpointercancel = () => { if (hold?.go) go(async () => {}); hold = null; };

/* ---- secrets: things nobody tells you about ---- */
const SECRETS = { pass: ['You shall not pass', 'Ask to pass'], champ: ['Went the distance', 'Challenge it to a fight'], moai: ['From an island', 'It is, after all, an easter egg'], sword: ['The sword in the stone', 'Ask who is king'], boulder: ['The temple of the boulder', 'Go looking for treasure'], broom: ['The apprentice', 'Ask it to clean up'], saber: ['An elegant staff', 'May the force be with it'], snap: ['All six stones', 'Ask for perfect balance'], uphill: ['One must imagine it happy', 'Complain about Mondays'], moon: ['Flew past the moon', 'Ask it to phone home'],
  wish: ['Made a wish', 'Watch the sky for a minute'], hat: ['Found the Great Hat', 'Click the dark sky until something shows'], tenant: ['Met the tenant', 'Knock on the basalt columns'], erupt: ['Woke the volcano', 'Keep knocking on the columns'], wall: ['Rock meets wall', 'Throw the wizard at a wall, hard'], space: ['Went to space', 'Throw the wizard straight up, out of sight'], chase: ['Saw the chase', 'Leave the wizard alone for a while'], dragon: ['Met the lodger', 'Ask about dragons'], melt: ['Too hot', 'Tell it how hot it is'], snowball: ['Hit by a snowball', 'Start a snowball fight'], cake: ['Birthday', 'Say it is your birthday'], party: ['Threw a party', 'Tell it to party'], giant: ['Really big', 'Call it small'], magic: ['The scarf trick', 'Say the magic word'], joke: ['Heard a rock joke', 'Ask for a joke'], pebbles: ['Raining pebbles', 'Ask for pebbles, or try an old cheat code'] };
let known = []; try { known = JSON.parse(localStorage.getItem('basalt-secrets')) || []; } catch { known = []; }
const list = () => { $('found').textContent = `Secrets found: ${known.length} of ${Object.keys(SECRETS).length}`; $('hints').replaceChildren(...Object.entries(SECRETS).map(([k, [name, hint]]) => { const li = document.createElement('li'); li.textContent = known.includes(k) ? name : hint; li.className = known.includes(k) ? 'got' : ''; return li; })); };
const found = k => { if (known.includes(k)) return; known.push(k); try { localStorage.setItem('basalt-secrets', JSON.stringify(known)); } catch { /* private window: it just forgets */ } list(); const n = say('st', `New secret: ${SECRETS[k][0]} (${known.length} of ${Object.keys(SECRETS).length})`); setTimeout(() => n.remove(), 6000); };

/* sparks over the scenery, in the same big pixels */
let sparks = [], sparking = false;
const spark = l => { if (still) return; sparks.push(...l); if (sparking) return; sparking = true; let last = 0; const tick = t => {
  const c = $('fx'), w = Math.ceil(wide() / 3), h = Math.ceil(floor() / 3), x = c.getContext('2d'), dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; c.style.height = h * 3 + 'px'; } x.clearRect(0, 0, w, h);
  sparks = sparks.filter(s => { s.life -= dt; s.vy += (s.g ?? 220) * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.y > h - 1 && s.vy > 0) { s.y = h - 1; s.vy *= -.35; s.vx *= .6; } if (s.life > .25 || Math.floor(s.life * 24) % 2) { x.fillStyle = s.c; x.fillRect(s.x | 0, s.y | 0, s.z || 1, s.z || 1); } return s.life > 0; });
  if (sparks.length) requestAnimationFrame(tick); else { sparking = false; x.clearRect(0, 0, w, h); } }; requestAnimationFrame(tick); };
const burst = (x, y, n, col, v = 60, up = 0, g) => spark(Array.from({ length: n }, () => { const a = Math.random() * TAU, s = v * (.3 + Math.random() * .7); return { x: x / 3, y: y / 3, vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, g, c: pick(col), z: Math.random() < .3 ? 2 : 1, life: .5 + Math.random() * .8 }; }));
const FIRE = [L0, L1, L2, '#ffe9b0'], PARTY = [L1, L2, '#5fd0c0', '#c39bff', '#ff8fa3'];

/* knock on a column: somebody is home. Three knocks: so is the lava */
const colTop = x => { const i = Math.floor(x / 39), base = Math.floor(floor() / 3); return Math.round(base * (.8 + (hash(i + 40) - .5) * .15 + .09 * Math.sin(i / 3 + 40))) * 3; };
let knocks = 0, dots = 0, quiet = 0;
const erupt = mid => { found('erupt'); let n = 0; const t = setInterval(() => { burst(mid, colTop(mid), 16, FIRE, 34, 105 + Math.random() * 40); if (n % 4 === 0) shake(5); if (++n > 16 || still) clearInterval(t); }, 90); kids.forEach(k => { if (k.role === 'perch') k.until = 0; }); if (!R.stone) go(async r => { await play('stretch', r); }); };
$('scene').onclick = e => {
  touch = now(); const b = stage.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (y > floor()) return; if (now() - quiet > 6000) knocks = dots = 0; quiet = now();
  if (y > colTop(x)) { const mid = (Math.floor(x / 39) + .5) * 39; burst(x, y, 8, ['#8b8c99', '#6f707c', L1], 40, 20); if (++knocks > 2) { knocks = 0; erupt(mid); return; } if (![...kids].some(k => k.role === 'perch')) { addKid(pick(CREW), mid, 'perch', { base: floor() - colTop(mid) + 2, until: now() + 3600, mood: 'happy' }); found('tenant'); } return; }
  burst(x, y, 10, ['#fff', L2, '#e9d3b0'], 26, 0, 0); if (++dots > 5) { dots = 0; found('hat'); for (const s of sky.filter(s => s.hat)) sky.splice(sky.indexOf(s), 1); const at = Math.max(.25, Math.min(.75, x / wide())), k = Math.min(1, 520 / wide()); HAT.forEach(([u, v], i) => setTimeout(() => { sky.push({ x: at + (u - .5) * k * 1.4, y: v + .14, hat: 1 }); scene(); }, still ? 0 : i * 110)); setTimeout(() => { for (const s of sky.filter(s => s.hat)) sky.splice(sky.indexOf(s), 1); scene(); }, 14000); if (!R.stone) go(r => play('stars', r)); }
};

/* a falling star now and then: catch it and it is yours */
const wish = () => {
  if (document.hidden || document.querySelector('.wish')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'wish'; b.ariaLabel = b.title = 'Make a wish'; const c = small(11, 11, l => ITEMS.star(l, 5, 9, 0)); c.style.width = '33px'; b.append(c); const dir = Math.random() < .5 ? 1 : -1, x0 = dir > 0 ? wide() * .08 : wide() * .92, len = Math.min(wide() * .75, 800); b.style.left = x0 + 'px'; b.style.top = '30px'; stage.append(b);
  const an = still ? null : b.animate([{ transform: 'none' }, { transform: `translate(${dir * len}px,${floor() * .5}px)` }], { duration: 5200, fill: 'forwards' }), tail = still ? 0 : setInterval(() => { const q = b.getBoundingClientRect(), s = stage.getBoundingClientRect(); spark([0, 1, 2].map(() => ({ x: (q.left - s.left + q.width / 2) / 3, y: (q.top - s.top + q.height / 2) / 3, vx: -dir * (6 + Math.random() * 14), vy: -4 - Math.random() * 6, g: 0, c: pick(['#fff', L2, L1]), life: .4 + Math.random() * .6 }))); }, 50);
  const end = () => { clearInterval(tail); b.remove(); }; if (an) an.onfinish = end; else setTimeout(end, 7000);
  b.onclick = () => { touch = now(); const q = b.getBoundingClientRect(), s = stage.getBoundingClientRect(), x = q.left - s.left + 28, y = q.top - s.top + 28; burst(x, y, 40, ['#fff', L2, L1], 80); end(); found('wish'); clearStone(); drop('star', inside(x), true); go(async r => { await play('stars', r); say('it', pick(['Wish received. I put it at the top of the queue.', 'Granted. Allow three to five eruptions for delivery.', 'You wished for more memory, right? Everyone does.'])); }); };
};
if (!still) setInterval(() => { if (Math.random() < .4) wish(); }, 20000);

const rain = async r => { found('pebbles'); M.play('call', { cycles: 1 }); const n = wide() < 600 ? 8 : 18; for (let i = 0; i < n; i++) { addKid(CREW[i % CREW.length], inside(30 + Math.random() * (wide() - 60)), 'free', { deep: 0, alt: still ? 0 : floor() * .95, until: now() + 6500 + i * 60 }); await wait(still ? 0 : 110, r); } await wait(600, r); await play('giggle', r); };
const party = async r => { found('party'); const n = wide() < 600 ? 4 : 8, mine = []; for (let i = 0; i < n; i++) mine.push(addKid(CREW[i % CREW.length], R.x + (i % 2 ? -1 : 1) * (40 + (i >> 1) * 22) * R.S, 'free', { until: now() + 9000, dance: i, mood: 'happy' })); const t = setInterval(() => burst(wide() * Math.random(), floor() * (.1 + Math.random() * .4), 26, PARTY, 60), 420); try { await play('dance', r, { cycles: 2 }); await play('fireworks', r); } finally { clearInterval(t); } };
const giant = async r => { found('giant'); const s = BASE(), top = Math.min(s * 2.4, (floor() - 20) / 62); await play('grumpy', r); M.play('charge', { cycles: 0 }); for (let i = 1; i <= 8; i++) { R.S = lerp(s, top, i / 8) - (i % 2 ? 0 : .25); place(); await wait(still ? 0 : 110, r); } R.S = top; place(); shake(12); say('it', 'WHO is small?'); await play('slam', r); await play('giggle', r); for (let i = 1; i <= 6; i++) { R.S = lerp(top, s, i / 6); place(); await wait(still ? 0 : 60, r); } R.S = s; place(); await play('land', r); };
/* one of the crew takes his star and he wants it back */
const chase = async r => { const dir = R.x < wide() / 2 ? 1 : -1, a = dir > 0 ? -30 : wide() + 30, k = addKid(pick(CREW), a, 'free', { deep: 0, job: 'star', pace: 4.6, until: now() + 14000, mood: 'happy' }); try { k.to = R.x + dir * 40 * R.S; M.play('idle', { cycles: 0 }); await wait(1100, r); await play('grumpy', r); k.to = dir > 0 ? wide() - 50 : 50; await wait(250, r); await walk(k.to - dir * 34 * R.S, r, 'run'); k.to = dir > 0 ? 50 : wide() - 50; await wait(450, r); await walk(k.to + dir * 34 * R.S, r, 'run'); k.job = 0; k.hop = 1; drop('star', inside(k.x + dir * 16 * R.S)); found('chase'); await play('giggle', r); } finally { leave(k); } };
const JOKES = ['Why did the magma leave the volcano? It needed to vent.', 'I would tell you a joke about sediment, but it takes ages to settle.', 'What does a rock call its best friend? A boulder brother.', 'My favourite music? Rock. My second favourite? Slower rock.', 'I am not lazy. I am igneously resting.'];
const once = (id, k, line) => async r => { found(k); await play(id, r); if (line) say('it', pick(line)); };
const cross = async r => { await walk(edge(), r, 'run'); await wait(500, r); found('boulder'); const dir = R.x < 0 ? 1 : -1; await walk(dir > 0 ? wide() + 60 * R.S : -60 * R.S, r, 'boulder'); await wait(500, r); await walk(spot(), r); await play('giggle', r); };
/* a big moon comes up, and he goes past it with somebody on the front */
const moon = async r => {
  const c = $('moon'), n = 90, S = BASE(), x = c.getContext('2d'), cx = wide() / 2, cy = Math.max(48 * S, floor() * .43); c.width = c.height = n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = Math.hypot(i - 44.5, j - 44.5); if (q > 44) continue; x.fillStyle = q > 42 ? '#d9c48a' : [[28, 30, 8], [58, 24, 5], [62, 56, 10], [34, 62, 6], [20, 48, 4]].some(([u, v, z]) => Math.hypot(i - u, j - v) < z) ? '#e2cf98' : '#f7ebc0'; x.fillRect(i, j, 1, 1); }
  c.style.width = n * S + 'px'; c.style.left = cx - 45 * S + 'px'; c.style.top = cy - 45 * S + 'px'; c.classList.add('up'); found('moon');
  try { const dir = R.x < wide() / 2 ? 1 : -1; await walk(dir > 0 ? -60 * S : wide() + 60 * S, r, 'run'); await wait(500, r); R.up = true; const to = dir > 0 ? wide() + 70 * S : -70 * S; let k = 0; await during('moonride', { dir }, m => { k += m; R.x += dir * 3 * S * m; R.y = cy + 27 * S - Math.sin(k / 12) * 4 * S; M.opts.dark = Math.abs(R.x - cx) < 34 * S; if (still) R.x = to; return (to - R.x) * dir <= 0; }, r); }
  finally { M.opts.dark = false; c.classList.remove('up'); if (r === R.run) { R.y = floor(); R.up = false; } }
  await walk(spot(), r);
};
const EGGS = { ...Object.fromEntries(['pass', 'champ', 'moai', 'sword', 'broom', 'saber', 'snap', 'uphill'].map(k => [k, async r => { found(k); await play(k, r); }])), boulder: cross, moon };
let basket = []; const egg = r => { if (!basket.length) basket = Object.keys(EGGS).sort(() => Math.random() - .5); return EGGS[basket.pop()](r); };
const WORDS = [
  [/\bpass(age)?\b|\bgandalf\b|\bbalrog\b/i, EGGS.pass], [/\b(rocky|fight|box(ing)?|champ\w*|stairs)\b/i, EGGS.champ], [/\b(easter|egg|eggs|moai|island)\b/i, EGGS.moai], [/\b(sword|king|queen|arthur|excalibur)\b/i, EGGS.sword], [/\b(treasure|boulder|temple|indiana|museum)\b/i, cross], [/\b(clean|broom|brooms|tidy|water|apprentice)\b/i, EGGS.broom], [/\b(force|jedi|saber|lightsaber)\b/i, EGGS.saber], [/\b(snap|balanced?|thanos|infinity|gauntlet)\b/i, EGGS.snap], [/\b(mondays?|uphill|hill|sisyphus|push)\b/i, EGGS.uphill], [/\b(moon|phone|home|alien|et)\b/i, moon],
  [/\bdragons?\b/i, once('dragon', 'dragon', ['He pays rent in sparks.', 'Please do not feed him after midnight.'])], [/\b(hot|heat|melt\w*|warm|summer)\b/i, once('melt', 'melt', ['I am fine. I was lava before it was cool.'])],
  [/\bsnow\w*|\bwinter\b/i, async r => { if (!winter()) dress('frost'); await once('snowball', 'snowball', ['Your turn.', 'You had it coming.'])(r); }], [/\bbirthday\b|\bcake\b/i, once('cake', 'cake', ['Happy birthday! I left you the plate.'])],
  [/\b(christmas|xmas|santa|carols?|holidays?)\b/i, async r => { dress('santa'); await play('lights', r); await play('carols', r, { cycles: 3 }); say('it', 'Happy holidays from all the pebbles.'); }], [/\b(party|dance|disco)\b/i, party], [/\b(small|tiny|little|short|cute)\b/i, giant],
  [/\b(please|abracadabra|magic|hocus)\b/i, once('scarves', 'magic', ['They are all one scarf. Do not ask how long it is.'])], [/\bjokes?\b|\bfunny\b/i, async r => { found('joke'); await play('think', r); say('it', pick(JOKES)); await play('giggle', r); }], [/\bpebbles?\b/i, rain],
  [/\b(good ?night|sleep|tired)\b/i, r => acts.sleep(r)], [/\b(thanks?|thank you|love|good (boy|rock|wizard))\b/i, async r => { await play('hearts', r); say('it', 'Now I am warm all the way through.'); }], [/\b(hi|hello|hey|hallo|hola)\b/i, async r => { await play('hello', r); say('it', 'Hello! Pull up a rock.'); }],
];
let keys = []; const CODE = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'; addEventListener('keydown', e => { keys = [...keys, e.key].slice(-10); if (keys.join(' ').toLowerCase() === CODE.toLowerCase()) { touch = now(); clearStone(); go(rain); } });
$('txt').oninput = () => { touch = now(); M.look(0, 1.4); clearTimeout(tm.look); tm.look = setTimeout(() => M.look(undefined, undefined), 1200); };
list();

/* ---- left alone, it finds something to do ---- */
if (!still) setInterval(() => { if (R.busy || hold || document.hidden || now() - nap < 3500) return; if (now() - touch > 90000) return go(acts.sleep); const p = Math.random(); const old = [...things].find(b => now() - b.born > 25000); if (old && p < .5) { const t = touch; use(old); touch = t; return; } go(p < .36 ? acts.moment : p < .5 ? acts.stroll : p < .68 && things.size < 3 ? acts.fetch : p < .77 ? acts.peek : p < .85 ? acts.fly : p < .89 ? acts.crew : p < .91 ? acts.chase : p < .96 ? egg : acts.story); }, 1000);
new ResizeObserver(() => { scene(); R.S = BASE(); R.x = Math.min(R.x, wide() - 60); if (!R.up && !hold && !el.classList.contains('behind')) R.y = floor(); for (const b of things) { b.mid = Math.min(b.mid, wide() - 40); b.style.left = b.mid - b.firstChild.width / 2 * R.S + 'px'; b.style.top = floor() - 16 * R.S + 'px'; b.firstChild.style.width = b.firstChild.width * R.S + 'px'; } place(); }).observe(stage);
place(); say('it', 'Hello! What are we running today?'); go(r => play('hello', r));

/* ---- every animation, in a grid ---- */
const ABOUT = { 'With the others': 'What he does when there are more of them: run, fall over, celebrate', Waiting: 'Nothing is running', Peckish: 'When he has not eaten for a while', 'Small moments': 'Now and then, while waiting', 'Loading a model': 'Before the first answer', Thinking: 'Reading and reasoning', 'Writing the answer': 'Tokens are coming out', 'Using tools': 'Looking something up', 'Using subagents': 'Several helpers at once', 'Bringing you things': 'Fetched, and used when you click', 'Being a rock': 'What boulders do best', 'Easter eggs': 'Very rare. You may have seen the film', Surprises: 'Rare ones, and answers to certain words', 'In winter': 'When there is snow about', 'Needs you': 'Waiting for your reply', Done: 'The answer is ready', 'Something failed': 'An error, or no memory left', Asleep: 'Quiet for a while', 'Waking up': 'You are back', 'You click': 'One click', 'You keep clicking': 'Three clicks, then six', 'You pick it up': 'Drag and let go', 'Getting around': 'Moving about the page', 'Little stories': 'Longer ones, for slow moments', 'Pieces of stories': 'They belong to longer scenes', 'Switched off': 'When it is turned off' };
const groups = [...new Set(ANIMS.map(k => A[k].group))], cache = new Map(), seen = new Set(), io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)), { rootMargin: '80px' });
$('count').textContent = ANIMS.length;
$('rows').innerHTML = groups.map(g => `<div class="row"><div><h3>${g}</h3><p>${ABOUT[g] || ''}</p></div><div class="g">${ANIMS.filter(k => A[k].group === g).map(k => `<div><button type="button" data-k="${k}"><canvas width="${W}" height="${H}"></canvas>${A[k].name}</button><a href="mascots/cobble/gifs/${k}.gif">GIF</a></div>`).join('')}</div></div>`).join('');
const look = () => ({ outfit: M.opts.outfit }), regrid = () => { cache.clear(); for (const c of $('rows').querySelectorAll('canvas')) paint(c, draw(c.k, A[c.k].item ? PULL + 20 : 20, look())); };
for (const c of $('rows').querySelectorAll('canvas')) { c.k = c.parentNode.dataset.k; io.observe(c); } regrid();
import('./gallery.js?v=46').then(({ gallery }) => gallery($('rows')));
$('rows').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k) return; touch = now(); clearStone(); stage.scrollIntoView({ block: 'center' }); go(async r => { if (k === 'boulder') return cross(r); if (k === 'moonride') return moon(r); if (EGGS[k]) return EGGS[k](r); if (A[k].speed) { await walk(R.x < wide() / 2 ? wide() - 160 : 120, r, k); return; } if (k === 'fly') return acts.fly(r); if (k === 'peek') return acts.peek(r); if (k === 'stone') return acts.stone(r); if (k === 'crew') return crew(r); if (k === 'fall') { R.y = Math.max(46 * R.S, floor() * .4); place(); R.up = true; return down(r); } await play(k, r, { cycles: A[k].once || A[k].len > 60 || A[k].item ? 1 : 3 }); }); };
const grid = t => { requestAnimationFrame(grid); if (still) return; for (const c of seen) { const f = Math.floor(t / 1000 * fpsOf(c.k)); if (f === c.f) continue; c.f = f; const g = f % total(c.k), key = c.k + g; let im = cache.get(key); if (!im) { im = document.createElement('canvas'); im.width = W; im.height = H; paint(im, draw(c.k, g, { ...look(), alone: 1, steady: !A[c.k].once })); cache.set(key, im); } const x = c.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(im, 0, 0); } }; requestAnimationFrame(grid);
for (const s of [1, 2, 3]) { const c = document.createElement('canvas'); c.style.width = W * s + 'px'; c.ariaHidden = 'true'; $('sizes').append(c); const m = new Mascot(c); extras.push(m); m.play(['idle', 'think', 'work'][s - 1], { cycles: 0 }); }
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; } catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Press Ctrl+C'; } setTimeout(() => { $('copy').textContent = 'Copy'; }, 1800); };
window.wizard = { M, R, acts, go, drop, things, kids, sky, use, down, wish, found, chase, EGGS };
}

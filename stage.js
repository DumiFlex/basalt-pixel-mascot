/* The page around the mascot: the scene, the pretend chat, and what it does by itself. */
{
const $ = i => document.getElementById(i), stage = $('stage'), el = $('me'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = l => l[Math.random() * l.length | 0], now = () => performance.now();
const wide = () => stage.clientWidth, floor = () => stage.clientHeight - 74, BASE = () => wide() < 600 ? 2 : 3;

/* ---- the scene: sky, stars and basalt columns, drawn small and scaled up ---- */
const sky = [];                                            // stars it has put up there
function scene() {
  const c = $('scene'), k = 3, w = c.width = Math.ceil(wide() / k), h = c.height = Math.ceil(stage.clientHeight / k), x = c.getContext('2d'), base = Math.floor(floor() / k);
  ['#1a1520', '#211824', '#2b1c28', '#3a2129', '#512a27'].forEach((col, i, a) => { x.fillStyle = col; x.fillRect(0, Math.round(base * (i / a.length) ** 1.15), w, h); });
  for (let i = 0; i < w / 5; i++) { x.fillStyle = i % 4 ? '#7d6a78' : '#e9d3b0'; x.fillRect(Math.floor(hash(i) * w), Math.floor(hash(i + 500) * base * .62), 1, 1); }
  for (const [cw, top, amp, a, b, d, seed] of [[9, .6, .16, '#46303a', '#3b2831', '#563b42', 3], [13, .8, .15, '#2f2530', '#261e28', '#433540', 40]]) for (let i = -1; i * cw < w; i++) {
    const y = Math.round(base * (top + (hash(i + seed) - .5) * amp + .09 * Math.sin(i / 3 + seed))), u = i * cw; x.fillStyle = a; x.fillRect(u, y, cw, h); x.fillStyle = b; x.fillRect(u + Math.round(cw * .62), y + 1, cw - Math.round(cw * .62), h); x.fillStyle = d; x.fillRect(u + 1, y - 1, cw - 2, 2);
    if (hash(i + seed * 7) > .72) { x.fillStyle = '#c23a10'; for (let j = 0; j < 9; j++) x.fillRect(u + 3 + (j >> 1) % 2, y + 5 + j, 1, 1); }
  }
  for (const s of sky) { const u = Math.round(s.x * w), v = Math.round(s.y * base); x.fillStyle = '#ffc04d'; x.fillRect(u - 2, v, 5, 1); x.fillRect(u, v - 2, 1, 5); x.fillStyle = '#fff'; x.fillRect(u, v, 1, 1); }
}

/* ---- the wizard on the stage ---- */
const M = new Mascot(el), R = { x: Math.min(wide() * .5, 640), y: 0, S: BASE(), run: 0, busy: false, asleep: false, stone: false, up: false }; R.y = floor();
const place = () => { el.style.width = W * R.S + 'px'; el.style.height = H * R.S + 'px'; el.style.transform = `translate(${Math.round(R.x - (26 + OX) * R.S)}px,${Math.round(R.y - (FLOOR + OY + 2) * R.S)}px)`; };
let move = null; M.onframe = n => { move?.(Math.min(n, 4)); };
class Stop extends Error {}
const check = r => { if (r !== R.run) throw new Stop(); };
const wait = async (ms, r) => { await new Promise(ok => setTimeout(ok, ms)); check(r); };
const play = async (id, r, o) => { await M.play(id, still && !A[id].once ? { ...o, cycles: 1 } : o); check(r); };
/* moves a bit on every frame of the animation, until step says it is there */
const during = (id, o, step, r) => new Promise((ok, no) => { M.play(id, { ...o, cycles: 0 }); const mine = move = n => { if (r !== R.run) { if (move === mine) move = null; return no(new Stop()); } const there = step(n); place(); if (there) { move = null; ok(); } }; });
const walk = async (x, r, id) => { const far = Math.abs(x - R.x); if (far < 4) return; id ??= far > 200 ? 'run' : 'walk'; const dir = x > R.x ? 1 : -1; await during(id, { dir, item: R.item }, n => { R.x += dir * Math.min(A[id].speed * R.S * n, Math.abs(x - R.x)); return still ? (R.x = x, true) : Math.abs(x - R.x) < .5; }, r); };
const down = async r => { if (R.y < floor() - 2) { const high = floor() - R.y > 24; if (high) await during('fall', {}, n => { R.y = Math.min(floor(), R.y + n * 2 * R.S); return still ? (R.y = floor(), true) : R.y >= floor(); }, r); R.y = floor(); place(); if (high) await play('land', r); } else { R.y = floor(); place(); } R.up = false; };
const inside = x => Math.max(60, Math.min(wide() - 90, x)), spot = () => inside(60 + Math.random() * (wide() - 150));
const rest = () => { M.play(Math.random() < .3 ? 'sway' : 'idle', { cycles: 0 }); };
let nap = now(), touch = now();
/* everything goes through here: a new wish ends the old one, and it always comes back to the ground first */
const go = async (fn, o = {}) => {
  const r = ++R.run; R.busy = true; R.asleep = false; move = null; el.classList.remove('held');
  try { if (!o.air) { if (el.classList.contains('behind')) await rise(r); await down(r); if (R.x < 40 || R.x > wide() - 60) await walk(inside(R.x), r); } await fn(r); if (R.x < 40 || R.x > wide() - 40) await walk(spot(), r); rest(); }
  catch (e) { if (!(e instanceof Stop)) throw e; } finally { if (r === R.run) { R.busy = false; nap = now(); } }
};
const rise = async r => { await during('fall', {}, n => { R.y -= n * 4 * R.S; return still || R.y <= floor() - 6 * R.S; }, r); el.classList.remove('behind'); };

/* ---- things it brings, and what they do ---- */
let thing = null; const small = (name, w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.redraw = f => { const l = layer(); ox = 0; oy = 0; draw(l, f); ox = OX; oy = OY; const x = c.getContext('2d'); x.clearRect(0, 0, w, h); for (let i = 0; i < l.length; i++) if (l[i] && i % W < w && i / W < h) { x.fillStyle = l[i]; x.fillRect(i % W, i / W | 0, 1, 1); } }; c.redraw(0); c.style.width = w * R.S + 'px'; return c; };
const DO = {
  star: ['Put the star in the sky', async (r, t) => { const s = { x: .06 + Math.random() * .88, y: .08 + Math.random() * .4 }, x0 = R.x + 24 * R.S, y0 = floor() - 14; t.style.transition = 'none';
    const a = t.animate([{ transform: 'none' }, { transform: `translate(${s.x * wide() - x0}px,${s.y * floor() - y0}px) scale(.5)` }], { duration: still ? 1 : 1300, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'forwards' }); M.play('stars', { cycles: 0 }); await a.finished; t.remove(); sky.push(s); scene(); await wait(1500, r); await play('hearts', r); }],
  mug: ['Drink the lava', async (r, t) => { t.remove(); await play('drink', r, { inHand: true }); }],
  gift: ['Open the gift', async (r, t) => { t.remove(); await play('hattoss', r, {}); $('hat').checked = !$('hat').checked; M.opts.santa = $('hat').checked; await play('fireworks', r); }],
  shroom: ['Eat the mushroom', async (r, t) => { t.remove(); const s = BASE(); await play('giggle', r); for (const k of [1, 2]) { R.S = s + k; place(); await play('land', r); } await play('hearts', r); await play('dance', r); for (const k of [1, 0]) { R.S = s + k; place(); await play('land', r); } }],
  pebble: ['Wake the pebble', async (r, t) => { const x = R.x + 24 * R.S; t.remove(); friend(x); await play('hello', r); await walk(inside(x > wide() / 2 ? 90 : wide() - 160), r, 'walk'); await play('hearts', r); }],
};
const drop = name => {
  thing?.remove(); const b = document.createElement('button'), c = small(name, 24, 24, l => ITEMS[name](l, 12, 21, 0)); b.className = 'thing'; b.type = 'button'; b.ariaLabel = b.title = DO[name][0]; b.append(c); b.name = name;
  const mid = R.x + 24 * R.S; b.style.left = mid - 12 * R.S + 'px'; b.style.top = floor() - 22 * R.S + 'px'; thing = b;
  b.onclick = () => { if (b.used) return; b.used = true; if (thing === b) thing = null; touch = now(); go(async r => { try { await walk(mid - 24 * R.S, r); await DO[name][1](r, b); } finally { R.S = BASE(); place(); b.remove(); } }); };
  stage.append(b);
};
let pet = null; const friend = x => {                       // a small rock that hops along for a while
  pet?.c.remove(); const c = small('pebble', 16, 14, (l, f) => ITEMS.pebble(l, 7, 12, f, f % 40 > 2)); c.className = 'pet'; stage.append(c); pet = { c, x, k: 0, until: now() + 30000 };
};
setInterval(() => {
  if (!pet || document.hidden) return; const p = pet, leave = now() > p.until, to = leave ? wide() + 60 : R.x + 30 * R.S; p.k++; const j = p.k % 10, going = Math.abs(to - p.x) > 12 || j; if (going && j < 6) p.x += Math.sign(to - p.x) * Math.min(2 * R.S, Math.abs(to - p.x));
  p.c.redraw(p.k); p.c.style.transform = `translate(${Math.round(p.x - 7 * R.S)}px,${Math.round(floor() - 13 * R.S - (going && j < 6 && !still ? Math.round(5 * arc(j / 6)) * R.S : 0))}px)`; if (leave && p.x > wide() + 40) { p.c.remove(); pet = null; }
}, 1000 / FPS);

/* ---- what it can get up to ---- */
let bag = []; const next = () => { if (!bag.length) bag = [...FINDS].sort(() => Math.random() - .5); return bag.pop(); };
const edge = () => R.x > wide() / 2 ? wide() + 50 * R.S : -50 * R.S;
const acts = {
  fetch: async r => { await walk(edge(), r, 'run'); await wait(900, r); R.item = next(); await walk(inside(R.x < 0 ? 100 + Math.random() * wide() * .4 : wide() * .45 + Math.random() * wide() * .4), r, 'carry'); await play('give', r, { item: R.item }); drop(R.item); R.item = null; await wait(300, r); },
  peek: async r => { await walk(edge(), r, 'run'); await wait(600, r); el.classList.add('behind'); const low = floor() + 46 * R.S, top = floor() + 10 * R.S;
    for (let i = 0; i < 2; i++) { R.x = spot(); R.y = low; place(); await during('peek', {}, n => { R.y = still ? top : Math.max(top, R.y - n * 3 * R.S); return R.y <= top; }, r); M.play('peek', { cycles: 0 }); await wait(2600, r); await during('peek', {}, n => { R.y += n * 5 * R.S; return R.y >= low; }, r); await wait(500, r); }
    R.x = Math.random() < .5 ? -50 * R.S : wide() + 50 * R.S; R.y = floor(); el.classList.remove('behind'); place(); await walk(spot(), r); },
  fly: async r => { R.up = true; let dir = R.x < wide() / 2 ? 1 : -1; const high = Math.max(floor() * .62, 60 * R.S); for (let i = 0; i < 2; i++) { const to = dir > 0 ? wide() - 120 : 120; let k = 0; await during('fly', { dir }, n => { k += n; R.x += dir * 3 * R.S * n; const aim = high - Math.sin(k / 9) * 14; R.y += Math.max(-4 * n, Math.min(4 * n, aim - R.y)); if (still) R.x = to; return (to - R.x) * dir <= 0; }, r); dir = -dir; } await down(r); },
  stroll: r => walk(spot(), r), moment: r => play(pick(['hatslip', 'relight', 'chip', 'yawn', 'firefly', 'stars', 'glow']), r), story: r => play(pick(['fishing', 'marshmallow', 'drink']), r),
  sleep: async r => { R.asleep = true; M.play(pick(['sleep', 'campfire']), { cycles: 0 }); await wait(9e6, r); },
  stone: async r => { R.stone = true; $('off').textContent = 'Wake the stone'; await play('stone', r); await wait(9e6, r); },
};
const wakeUp = () => { const s = R.stone; R.stone = false; $('off').textContent = 'Turn to stone'; return go(async r => { if (s) await play('charge', r); await play(pick(['wake', 'stretch']), r); }); };

/* ---- the pretend chat ---- */
const say = (cls, t) => { const m = document.createElement('div'); m.className = cls; m.textContent = t; $('msgs').append(m); while ($('msgs').children.length > 4) $('msgs').firstChild.remove(); return m; };
const LINES = ['Basalt is what lava becomes when it cools down quickly. I am still working on the cooling part.', 'I looked it up, thought about it twice, and set fire to only one scroll.', 'Here is your answer. The hat helped.', 'Done! I kept all four sparks in the air this time.'];
let status = null; const ask = (t, bad) => { status?.remove(); say('me', t); const s = status = say('st', 'Thinking'); return go(async r => { try {
  await play(pick(['think', 'ponder', 'deep']), r); s.textContent = 'Using a tool'; await play(pick(['read', 'search', 'cast']), r); s.textContent = 'Writing';
  if (bad) { M.play('work', { cycles: 0 }); await wait(1500, r); s.remove(); say('it', 'Something went wrong. My fire went out.'); await play(pick(['cold', 'dizzy', 'grumpy']), r, { cycles: 2 }); await play('relight', r); return; }
  M.play(pick(['work', 'turbo', 'juggle']), { cycles: 0 }); const m = say('it', ''), line = pick(LINES).split(' '); s.remove(); for (const w of line) { m.textContent += (m.textContent ? ' ' : '') + w; await wait(170, r); } await play(pick(['fireworks', 'hattoss', 'dance']), r);
} finally { s.remove(); } }); };
$('box').onsubmit = e => { e.preventDefault(); const t = $('txt').value.trim(); if (!t) return; $('txt').value = ''; touch = now(); clearStone(); ask(t); };
const clearStone = () => { if (R.stone) { R.stone = false; $('off').textContent = 'Turn to stone'; } };
[['Fetch something', () => go(acts.fetch)], ['Ride the staff', () => go(acts.fly)], ['Peek over the edge', () => go(acts.peek)], ['Load a model', () => go(async r => { await play('charge', r); await play('load', r, { cycles: 2 }); })], ['Ask something', () => ask('What is basalt?')], ['Make it fail', () => ask('Fit a huge model in very little memory', true)], ['Go fishing', () => go(r => play('fishing', r))], ['Toast a marshmallow', () => go(r => play('marshmallow', r))], ['Go to sleep', () => go(acts.sleep)], ['Turn to stone', () => R.stone ? wakeUp() : go(acts.stone), 'off']]
  .forEach(([n, f, id]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; if (id) b.id = id; b.onclick = () => { touch = now(); if (id !== 'off') clearStone(); f(); }; $('do').append(b); });
{ const l = document.createElement('label'); l.innerHTML = '<input type="checkbox" id="hat">Winter hat'; $('do').append(l); $('hat').onchange = () => { M.opts.santa = $('hat').checked; }; }

/* ---- mouse and touch ---- */
let hold = null, taps = 0, tm;
addEventListener('pointermove', e => { touch = now(); const b = stage.getBoundingClientRect(), x = e.clientX - b.left - R.x, y = e.clientY - b.top - (R.y - 16 * R.S), n = Math.hypot(x, y) || 1; if (e.pointerType === 'mouse') { M.look(n < 30 ? 0 : 1.4 * x / n, n < 30 ? 0 : 1.4 * y / n); clearTimeout(tm.look); tm.look = setTimeout(() => M.look(undefined, undefined), 2500); } }); tm = {};
el.onpointerdown = e => { hold = { x: e.clientX, y: e.clientY, ox: R.x, oy: R.y }; el.setPointerCapture(e.pointerId); };
el.onpointermove = e => { if (!hold) return; const x = e.clientX - hold.x, y = e.clientY - hold.y; if (!hold.go && Math.hypot(x, y) > 6) { hold.go = true; R.run++; R.busy = true; R.asleep = false; clearStone(); R.S = BASE(); move = null; status?.remove(); el.classList.remove('behind'); el.classList.add('held'); M.play('drag', { cycles: 0 }); } if (hold.go) { R.x = Math.max(30, Math.min(wide() - 30, hold.ox + x)); R.y = Math.max(46 * R.S, Math.min(floor(), hold.oy + y)); place(); } };
el.onpointerup = () => { const h = hold; hold = null; if (!h) return; touch = now(); if (h.go) return go(async () => {}); if (R.asleep || R.stone) return wakeUp(); if (el.classList.contains('behind')) return go(r => play('hello', r)); taps++; clearTimeout(tm.tap); tm.tap = setTimeout(() => { taps = 0; }, 900); go(r => play(taps > 5 ? (taps = 0, 'pop') : taps > 2 ? 'giggle' : pick(['hearts', 'hearts', 'bow']), r)); };
el.onpointercancel = () => { if (hold?.go) go(async () => {}); hold = null; };

/* ---- left alone, it finds something to do ---- */
if (!still) setInterval(() => { if (R.busy || hold || document.hidden || now() - nap < 3500) return; if (now() - touch > 90000) return go(acts.sleep); const p = Math.random(); go(p < .4 ? acts.moment : p < .6 ? acts.stroll : p < .74 && !thing ? acts.fetch : p < .84 ? acts.peek : p < .93 ? acts.fly : acts.story); }, 1000);
new ResizeObserver(() => { scene(); R.S = BASE(); R.x = Math.min(R.x, wide() - 60); if (!R.up && !hold && !el.classList.contains('behind')) R.y = floor(); place(); }).observe(stage);
place(); say('it', 'Hello! What are we running today?'); go(r => play('hello', r));

/* ---- every animation, in a grid ---- */
const ABOUT = { Waiting: 'Nothing is running', 'Small moments': 'Now and then, while waiting', 'Loading a model': 'Before the first answer', Thinking: 'Reading and reasoning', 'Writing the answer': 'Tokens are coming out', 'Using tools': 'Looking something up', 'Needs you': 'Waiting for your reply', Done: 'The answer is ready', 'Something failed': 'An error, or no memory left', Asleep: 'Quiet for a while', 'Waking up': 'You are back', 'You click': 'One click', 'You keep clicking': 'Three clicks, then six', 'You pick it up': 'Drag and let go', 'Getting around': 'Moving about the page', 'Little stories': 'Longer ones, for slow moments', 'Switched off': 'When it is turned off' };
const groups = [...new Set(ANIMS.map(k => A[k].group))], cache = new Map(), seen = new Set(), io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)), { rootMargin: '80px' });
$('count').textContent = ANIMS.length;
$('rows').innerHTML = groups.map(g => `<div class="row"><div><h3>${g}</h3><p>${ABOUT[g] || ''}</p></div><div class="g">${ANIMS.filter(k => A[k].group === g).map(k => `<div><button type="button" data-k="${k}"><canvas width="${W}" height="${H}"></canvas>${A[k].name}</button><a href="gifs/${k}.gif">GIF</a></div>`).join('')}</div></div>`).join('');
for (const c of $('rows').querySelectorAll('canvas')) { c.k = c.parentNode.dataset.k; paint(c, draw(c.k, A[c.k].item ? PULL + 20 : 20)); io.observe(c); }
$('rows').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k) return; touch = now(); clearStone(); stage.scrollIntoView({ block: 'center' }); go(async r => { if (A[k].speed) { await walk(R.x < wide() / 2 ? wide() - 160 : 120, r, k); return; } if (k === 'fly') return acts.fly(r); if (k === 'peek') return acts.peek(r); if (k === 'stone') return acts.stone(r); await play(k, r, { cycles: A[k].once || A[k].len > 60 || A[k].item ? 1 : 3 }); }); };
let shown = -1; const grid = t => { requestAnimationFrame(grid); const f = Math.floor(t / 1000 * FPS); if (f === shown || still) return; shown = f; for (const c of seen) { const g = f % total(c.k), key = c.k + g; let im = cache.get(key); if (!im) { im = document.createElement('canvas'); im.width = W; im.height = H; paint(im, draw(c.k, g)); cache.set(key, im); } const x = c.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(im, 0, 0); } }; requestAnimationFrame(grid);
for (const s of [1, 2, 3]) { const c = document.createElement('canvas'); c.style.width = W * s + 'px'; c.ariaHidden = 'true'; $('sizes').append(c); new Mascot(c).play(['idle', 'think', 'work'][s - 1], { cycles: 0 }); }
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; } catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Press Ctrl+C'; } setTimeout(() => { $('copy').textContent = 'Copy'; }, 1800); };
window.wizard = { M, R, acts, go, drop };
}

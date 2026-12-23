/* The page around any mascot from the player: which one is in <body data-mascot>. Nothing here knows about Rollo himself,
   apart from the sentences he answers with. */
import { achievementsOf, createMascots, css, packs, paint, secretsOf } from '../dist/pixel-mascots.mjs';

const $ = id => document.getElementById(id);
const id = document.body.dataset.mascot;
const pack = packs.find(p => p.id === id);
const stage = $('stage'), layer = $('layer');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = l => l[Math.floor(Math.random() * l.length)];
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const wait = ms => new Promise(ok => setTimeout(ok, ms));
document.head.append(make('style', { textContent: css }));

/* ---- a night in the leaves, drawn small and scaled up ---- */
const hash = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
function scene() {
  const c = $('scene'), k = 3, w = (c.width = Math.ceil(stage.clientWidth / k)), h = (c.height = Math.ceil(stage.clientHeight / k));
  const x = c.getContext('2d'), base = Math.floor((stage.clientHeight - 74) / k), box = (col, a, b, cw, ch) => { x.fillStyle = col; x.fillRect(Math.round(a), Math.round(b), cw, ch); };
  ['#101a20', '#12222a', '#153031', '#1a3d37', '#22503f'].forEach((col, i, l) => box(col, 0, base * (i / l.length) ** 1.1, w, h));
  for (let i = 0; i < w / 6; i++) box(i % 5 ? '#5f8580' : '#e6f0c8', hash(i) * w, 8 + hash(i + 300) * base * 0.5, 1, 1);
  /* hills of leaves, the nearer the darker */
  [['#1b4438', 0.6, 9, 5], ['#163a30', 0.74, 13, 40], ['#112d27', 0.87, 17, 90]].forEach(([col, top, r, seed]) => {
    for (let i = -1; i * r * 0.8 < w + r; i++) {
      const cx = i * r * 0.8, cy = base * top + (hash(i + seed) - 0.5) * 22 + 6 * Math.sin(i / 2.3 + seed);
      for (let j = -r; j < h; j++) { const half = j < 0 ? Math.sqrt(r * r - j * j) : r; box(col, cx - half, cy + j, Math.round(half * 2), 1); }
    }
  });
  for (let i = 0; i < w / 26; i++) { const a = hash(i + 70) * w, b = base * (0.72 + hash(i + 71) * 0.24); box('#f2ffb0', a, b, 1, 1); box('#8fc45e', a - 1, b, 1, 1); box('#8fc45e', a + 1, b, 1, 1); }
  /* the branch he can hang from */
  for (let i = 0; i < w; i++) { const low = 5 + Math.round(hash(i >> 4) * 1.4); box('#5a3c2c', i, 0, 1, low); box('#7a5439', i, low - 3, 1, 1); box('#38241c', i, low, 1, 1); }
  for (let i = 0; i < w / 22; i++) {
    const a = 8 + i * 22 + hash(i + 9) * 12, long = 4 + Math.floor(hash(i + 12) * 4);
    for (let j = 0; j < long; j++) { const half = Math.round(Math.sin(((j + 0.8) / (long + 0.6)) * Math.PI) * 2); box(i % 3 ? '#3f8a48' : '#63b552', a - half, 6 + j, half * 2 + 1, 1); }
  }
}

/* ---- the mascot ---- */
const mascots = createMascots({
  packs: [pack], key: `pixel-mascots-page-${id}`,
  defaults: { pets: [id], places: ['box', 'ceiling'], size: 'huge', side: 'middle', wander: 'lots', surprises: 'sometimes', season: false, snacks: false, unlocked: true },
  places: [{ id: 'box', elements: () => [$('box')] }, { id: 'ceiling', hang: true, elements: () => [$('branch')] }],
  t: (key, v = {}) => ({ found: `You found a secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', needsYou: 'Say something?', open: v.name })[key] || '',
});
mascots.edit(v => { const own = v.pets[id]; for (const f of pack.foods) own.snacks[f.id] = 99; });
if (mascots.settings.size !== (stage.clientWidth < 600 ? 'large' : 'huge')) mascots.set({ size: stage.clientWidth < 600 ? 'large' : 'huge' });
const own = () => mascots.save.pets[id];
mascots.mount(layer);
const world = mascots.world, me = () => mascots.pet(id);
scene();
new ResizeObserver(scene).observe(stage);
const show = () => stage.scrollIntoView({ block: 'center' });

/* ---- the pretend chat ---- */
const ANSWERS = ['I looked at it with one eye, and at the other half with the other.', 'Done. I changed colour twice, which is a good sign.', 'It was hiding in plain sight. I respect that.', 'Rolled it a few times. This is the best one.', 'All finished. My tail did most of the work.'];
const say = (cls, text) => { const m = make('div', { className: cls, textContent: text }), l = $('msgs'); l.append(m); while (l.children.length > (stage.clientHeight < 520 ? 3 : 4)) l.firstChild.remove(); return m; };
let turn = 0;
async function ask(text) {
  const mine = ++turn, on = (state, helpers = []) => world.onState({ state, helpers, waiting: null }), crew = /\b(all|every|team|many|help)\b/i.test(text) || Math.random() < 0.3;
  say('me', text);
  const note = say('st', 'Thinking'), steps = [['thinking', 'Thinking', 3400], [crew ? 'subagents' : 'tool', crew ? 'Asking the little ones' : 'Looking something up', crew ? 7000 : 3600], ['writing', 'Writing', 3600]];
  for (const [state, words, ms] of steps) { note.textContent = words; on(state, state === 'subagents' ? ['a', 'b', 'c', 'd'] : []); await wait(ms); if (mine !== turn) { note.remove(); return; } }
  note.remove(); say('it', pick(ANSWERS)); on('idle'); world.onMoment('done');
}
$('box').onsubmit = e => { e.preventDefault(); const t = $('txt').value.trim(); $('txt').value = ''; if (t) ask(t); };

/* ---- buttons ---- */
const button = (text, onclick, ...before) => { const b = make('button', { type: 'button' }, ...before, text); b.onclick = () => { world.touched = performance.now(); onclick(b); }; return b; };
let deck = [];
const surprise = () => { if (!deck.length) deck = pack.secrets.filter(s => !s.on && !s.byHand).sort(() => Math.random() - 0.5); const s = deck.pop(); if (s.wear && !s.wear.includes(me().wears)) mascots.wear(id, s.wear[0]); me().secret(s.id); };
$('do').append(
  button('Surprise me', surprise), button('Bring me something', () => me().fetch()), button('Play ball', () => world.ball(me())), button('Up to the branch', () => { const p = me(); p.go(async () => { const s = world.surfaces().find(q => q.place === 'ceiling'); if (!p.roof) await p.jump(s, p.x); }); }),
  button('Little helpers', () => ask('Can you all help me with this?')), button('Sleep', () => me().sleep()));
const icon = pic => { const c = make('canvas'); paint(c, pic.w, pic.h, pic.px); return c; };
$('food').append(...pack.foods.map(f => button(f.name, () => { own().snacks[f.id] = 99; me().feed(f.id); }, icon(pack.thing(f.id)))));
const choice = (box, list, now, set) => { for (const x of list) { const b = button(x.name, () => { set(x.id); mark(); }, ...(x.swatch ? [make('span', { className: 'dot', style: `background:${x.swatch}` })] : [])); b.dataset.id = x.id; box.append(b); } const mark = () => box.querySelectorAll('button').forEach(b => { b.ariaPressed = String(b.dataset.id === now()); }); mark(); return mark; };
const marks = [choice($('wear'), pack.wear, () => me().wears, x => mascots.wear(id, x)), choice($('colour'), pack.colours, () => me().colour, x => mascots.colour(id, x))];

/* ---- what has been found ---- */
function finds() {
  const s = secretsOf(pack, own()), a = achievementsOf(pack, own()).filter(x => x.id !== 'grown' && x.id !== 'days-7'), row = (got, name, more) => make('li', { className: got ? 'got' : '' }, ...(name ? [make('b', { textContent: name }), ' '] : []), more);
  $('found').textContent = `Secrets: ${s.filter(x => x.found).length} of ${s.length} found`;
  $('hints').replaceChildren(...s.map(x => row(x.found, x.found ? x.name : '', x.hint)));
  $('earned').textContent = `Achievements: ${a.filter(x => x.got).length} of ${a.length}`;
  $('badges').replaceChildren(...a.map(x => row(x.got, x.name, x.how + (x.got || x.of === 1 ? '' : ` (${x.n} of ${x.of})`))));
}
let drawn = '';
const refresh = () => { marks.forEach(f => f()); const key = JSON.stringify([own().secrets, own().badges, own().n]); if (key !== drawn) { drawn = key; finds(); } };
mascots.subscribe(refresh); refresh();

/* ---- every animation, in a grid ---- */
const TITLES = { idle: ['Waiting', 'Nothing is running'], moment: ['Small moments', 'Now and then, while waiting'], think: ['Thinking', 'Reading and reasoning'], work: ['Writing the answer', 'Words are coming out'], search: ['Looking things up', 'Searching and reading'], build: ['Building', 'Making or changing files'], long: ['Taking a while', 'It can take as long as it likes'], tidy: ['Tidying up', 'Making room in a long chat'], wait: ['Needs you', 'A question is waiting'], done: ['Done', 'The answer is there'], stuck: ['Something went wrong', 'It happens'], sleep: ['Asleep', 'After a quiet while'], wake: ['Waking up', 'Always instantly'], tap: ['Clicked', 'Be nice'], tickle: ['Clicked a lot', 'Be less nice'], drag: ['Picked up', 'Swimming, in his head'], move: ['Getting around', 'One speed: his'], roof: ['On the branch', 'Upside down is normal'], off: ['Going away', 'He comes back'], extra: ['Hobbies', 'When he has time, which is always'], eat: ['Eating', 'Things that are not flies'], care: ['Care', 'Meals, games and growing'], part: ['Pieces of stories', 'They belong to longer scenes'], egg: ['Easter eggs', 'Very rare. Some you may know'] };
const ids = Object.keys(pack.anims), groups = [...new Set(ids.map(k => pack.anims[k].group))], cache = new Map(), seen = new Set();
const io = new IntersectionObserver(l => l.forEach(e => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))), { rootMargin: '80px' });
const picture = (k, f) => { const key = `${k} ${f} ${me().wears} ${me().colour}`; let c = cache.get(key); if (!c) { c = make('canvas'); paint(c, pack.W, pack.H, pack.draw(k, f, pack.dress(me().wears, me().colour))); if (cache.size > 6000) cache.clear(); cache.set(key, c); } return c; };
const put = (c, f) => { const x = c.getContext('2d'); x.clearRect(0, 0, pack.W, pack.H); x.drawImage(picture(c.k, f), 0, 0); };
document.body.style.setProperty('--shape', `${pack.W}/${pack.H}`);
$('count').textContent = ids.length;
$('rows').append(...groups.map(g => { const [title, about] = TITLES[g] || [g, '']; return make('div', { className: 'row' }, make('div', {}, make('h3', { textContent: title }), make('p', { textContent: about })), make('div', { className: 'g' }, ...ids.filter(k => pack.anims[k].group === g).map(k => { const c = make('canvas', { width: pack.W, height: pack.H }); c.k = k; io.observe(c); put(c, Math.min(20, pack.total(k) - 1)); return make('div', {}, button(pack.anims[k].name, () => { show(); perform(k); }, c), make('a', { href: `mascots/${id}/gifs/${k}.gif`, textContent: 'GIF' })); }))); }));
/* a move moves, what belongs on the branch goes there, everything else plays where he is */
function perform(k) {
  const p = me(), up = Object.values(pack.hang?.states || {}).flat().includes(k) || pack.anims[k].group === 'roof', s = pack.secrets.find(x => (x.play || x.id) === k && !x.on), move = Object.keys(pack.moves).find(m => pack.moves[m].id === k);
  if (s) { p.secret(s.id); return; }
  p.go(async () => {
    if (up && !p.roof) await p.jump(world.surfaces().find(q => q.place === 'ceiling'), p.x); else if (!up) await p.down();
    if (move) { const [a, b] = p.range(); await p.walk(p.x < (a + b) / 2 ? b : a, move); } else await p.play(k, { cycles: pack.anims[k].once ? 1 : 2 });
  });
}
if (!still) { const tick = t => { requestAnimationFrame(tick); for (const c of seen) { const f = Math.floor((t / 1000) * pack.fps(c.k)) % pack.total(c.k); if (f !== c.f) put(c, (c.f = f)); } }; requestAnimationFrame(tick); }

$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; } catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Press Ctrl+C'; } setTimeout(() => { $('copy').textContent = 'Copy'; }, 1800); };
say('it', 'Hello! What are we rolling today?');
window.friend = { mascots, me };

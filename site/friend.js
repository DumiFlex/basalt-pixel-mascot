/* The page around any mascot from the player: which one is in <body data-mascot>. What is different
   about each of them (what he says, what is behind him) is in friends.js. */
import { achievementsOf, createMascots, css, icon as badge, packs, paint, secretsOf } from '../dist/pixel-mascots.mjs';
import { FRIENDS } from './friends.js?v=128';
import { chatgpt } from './chatgpt.js?v=128';
import { emojis } from './emojis.js?v=128';
import { gallery } from './gallery.js?v=128';
import { sameLevel, sounds } from './sounds.js?v=128';
import { tabs } from './tabs.js?v=128';
import { wardrobe } from './wardrobe.js?v=128';

const $ = id => document.getElementById(id);
const id = document.body.dataset.mascot;
const pack = packs.find(p => p.id === id);
const about = FRIENDS[id];
const stage = $('stage'), layer = $('layer');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = l => l[Math.floor(Math.random() * l.length)];
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const wait = ms => new Promise(ok => setTimeout(ok, ms));
document.head.append(make('style', { textContent: css }));

/* ---- what is behind him, drawn small and scaled up ---- */
function scene() {
  const c = $('scene'), k = 3, w = (c.width = Math.ceil(stage.clientWidth / k)), h = (c.height = Math.ceil(stage.clientHeight / k)), x = c.getContext('2d');
  about.scene({ w, h, base: Math.floor((stage.clientHeight - 74) / k), box: (col, a, b, cw, ch) => { x.fillStyle = col; x.fillRect(Math.round(a), Math.round(b), cw, ch); } });
}

/* ---- the mascot ---- */
const mascots = createMascots({
  packs: [pack], cast: packs, key: sameLevel(`pixel-mascots-page-${id}`),
  defaults: { pets: [id], places: about.branch ? ['box', 'ceiling'] : ['box'], size: 'huge', side: 'middle', wander: 'lots', surprises: 'sometimes', season: false, snacks: false, unlocked: true },
  places: [{ id: 'box', elements: () => [$('box')] }, ...(about.branch ? [{ id: 'ceiling', hang: true, elements: () => [$('branch')] }] : [])],
  t: (key, v = {}) => ({ found: `You found a secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', thingTip: `Brought by ${v.name}\nClick to use, right-click to remove`, needsYou: 'Say something?', open: v.name })[key] || '',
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
const say = (cls, text) => { const m = make('div', { className: cls, textContent: text }), l = $('msgs'); l.append(m); while (l.children.length > (stage.clientHeight < 520 ? 3 : 4)) l.firstChild.remove(); return m; };
let turn = 0;
async function ask(text, bad) {
  const mine = ++turn, on = (state, helpers = []) => world.onState({ state, helpers, waiting: null }), crew = /\b(all|every|team|many|help)\b/i.test(text) || Math.random() < 0.3;
  say('me', text);
  const note = say('st', 'Thinking'), steps = [['thinking', 'Thinking', 3400], [crew ? 'subagents' : 'tool', crew ? about.helpers : 'Looking something up', crew ? 7000 : 3600], ['writing', 'Writing', 3600]];
  for (const [state, words, ms] of steps) { note.textContent = words; on(state, state === 'subagents' ? ['a', 'b', 'c', 'd'] : []); await wait(ms); if (mine !== turn) { note.remove(); return; } }
  note.remove(); say('it', bad ? about.oops || 'Something went wrong. It was not me.' : pick(about.answers)); on('idle'); world.onMoment(bad ? 'failed' : 'done');
}
$('box').onsubmit = e => { e.preventDefault(); const t = $('txt').value.trim(); $('txt').value = ''; if (!t) return; const word = page.words?.find(([re]) => re.test(t)); if (!word) return void ask(t); turn++; world.touched = performance.now(); say('me', t); world.onState({ state: 'idle', helpers: [], waiting: null }); word[1](); };

/* ---- buttons ---- */
const button = (text, onclick, ...before) => { const b = make('button', { type: 'button' }, ...before, text); b.onclick = () => { world.touched = performance.now(); onclick(b); }; return b; };
let deck = [];
const secret = key => { const s = pack.secrets.find(x => x.id === key); if (s.wear && !s.wear.some(x => me().wears.split('+').includes(x))) mascots.wear(id, s.wear[0]); me().secret(s.id); };
const reveal = () => { if (!deck.length) deck = pack.secrets.filter(s => !s.on && !s.byHand).sort(() => Math.random() - 0.5); secret(deck.pop().id); };
$('play').prepend(surprise(() => { world.touched = performance.now(); reveal(); }, still, id));
$('do').append(
  button('Bring me something', () => me().fetch()), button('Play ball', () => world.ball(me())), ...(pack.acts || []).map(a => button(a.name, () => me().special(a.id))), button('Little helpers', () => ask('Can you all help me with this?')), button('Make it go wrong', () => ask('Can you do the impossible?', true)), button('Sleep', () => me().sleep()));
sounds(stage, mascots);
const icon = pic => { const c = make('canvas'); paint(c, pic.w, pic.h, pic.px); return c; };
$('food').append(...pack.foods.map(f => button(f.name, () => { own().snacks[f.id] = 99; me().feed(f.id); }, icon(pack.thing(f.id)))));
const marks = [wardrobe($('wear'), pack, { button, isOn: x => mascots.isOn(id, x), putOn: x => mascots.putOn(id, x), colour: () => me().colour, paintIt: x => mascots.colour(id, x) })];

/* ---- the tabs under the stage ---- */
const pets = make('div', { id: 'pets' });
const panels = tabs($('deck'), [{ name: 'Play', body: $('play') }, { name: 'Outfits', body: $('wear') }, { name: 'For ChatGPT', body: pets }, { name: 'Secrets', body: $('hints') }, { name: 'Achievements', body: $('badges') }]);
chatgpt(pets, pack, { look: () => ({ wear: me().wears, colour: me().colour }), still, change: () => panels.open('Outfits') });

/* ---- what has been found ---- */
function finds() {
  const s = secretsOf(pack, own()), a = achievementsOf(pack, own()).filter(x => x.id !== 'grown' && x.id !== 'days-7'), row = (got, name, more) => make('li', { className: got ? 'got' : '' }, ...(name ? [make('b', { textContent: name }), ' '] : []), more);
  panels.count('Secrets', `${s.filter(x => x.found).length}/${s.length}`);
  $('hints').replaceChildren(...s.map(x => row(x.found, x.found ? x.name : '', x.hint)));
  panels.count('Achievements', `${a.filter(x => x.got).length}/${a.length}`);
  $('badges').replaceChildren(...a.map(x => { const li = row(x.got, x.name, x.how + (x.got || x.of === 1 ? '' : ` (${x.n} of ${x.of})`)); li.prepend(Object.assign(make('img'), { src: badge(id, x.id, x.got), alt: '', width: 48, height: 48 })); return li; }));
}
let drawn = '';
const refresh = () => { marks.forEach(f => f()); const key = JSON.stringify([own().secrets, own().badges, own().n]); if (key !== drawn) { drawn = key; finds(); } };
mascots.subscribe(refresh); refresh();

/* ---- every animation, in a grid ---- */
const TITLES = about.titles || {};
const ids = Object.keys(pack.anims), groups = [...new Set(ids.map(k => pack.anims[k].group))], cache = new Map(), seen = new Set();
const io = new IntersectionObserver(l => l.forEach(e => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))), { rootMargin: '80px' });
const picture = (k, f) => { const key = `${k} ${f} ${me().wears} ${me().colour}`; let c = cache.get(key); if (!c) { c = make('canvas'); paint(c, pack.W, pack.H, pack.draw(k, f, pack.dress(me().wears, me().colour))); if (cache.size > 6000) cache.clear(); cache.set(key, c); } return c; };
const gif = (k, textContent, folder = '') => make('a', { href: `mascots/${id}/gifs/${folder}${k}.gif`, download: `${id}_${k.replaceAll('-', '_')}.gif`, textContent });
const put = (c, f) => { const x = c.getContext('2d'); x.clearRect(0, 0, pack.W, pack.H); x.drawImage(picture(c.k, f), 0, 0); };
document.body.style.setProperty('--shape', `${pack.W}/${pack.H}`);
$('count').textContent = ids.length;
$('rows').append(...groups.map(g => { const [title, what] = TITLES[g] || [g, about.says?.[g] || '']; return make('div', { className: 'row' }, make('div', {}, make('h3', { textContent: title }), make('p', { textContent: what })), make('div', { className: 'g' }, ...ids.filter(k => pack.anims[k].group === g).map(k => { const c = make('canvas', { width: pack.W, height: pack.H }); c.k = k; io.observe(c); put(c, Math.min(20, pack.total(k) - 1)); return make('div', {}, button(pack.anims[k].name, b => { show(); perform(k); wayBack(b); }, c), make('p', {}, gif(k, 'GIF'), gif(k, 'Emoji', 'emoji/'))); }))); }));
gallery($('rows'));
/* after a click down there you are up at the stage: this leads back to where you were */
let back = null;
function wayBack(from) {
  back?.remove();
  back = button('Back to the list', () => { back.remove(); from.scrollIntoView({ block: 'center' }); from.focus({ preventScroll: true }); });
  back.className = 'back';
  stage.append(back);
}
new IntersectionObserver(l => { if (l.at(-1).isIntersecting) back?.remove(); }).observe($('rows'));
emojis($('faces'), id);
/* The real thing, not just its picture: a part of a secret plays the secret it is from, a snack gets eaten, a move moves,
   what belongs on the branch goes there, and everything else plays where he is. */
const lists = k => new RegExp(`["'\`]${k}["'\`]`), scenes = l => l.filter(x => typeof x.play === 'function');
const PART = /^(part|egg|Easter eggs)$/;
function whole(k) {
  const known = pack.secrets.find(x => ((x.play || x.id) === k && !x.on) || x.id === about.part?.[k]) || (PART.test(pack.anims[k].group) && scenes(pack.secrets).filter(x => !x.on).find(x => lists(k).test(x.play)));
  if (known) return p => p.secret(known.id);
  const act = (pack.acts || []).find(x => x.play === k || x.id === k || about.part?.[k] === x.id);
  if (act) return p => p.special(act.id);
  const food = pack.foods.find(f => (f.after || f.eat) === k);
  if (food) return p => { own().snacks[food.id] = 99; p.feed(food.id); };
  return null;
}
const HANG = new Set(Object.values(pack.hang?.states || {}).flat()), AIR = new Set([...(pack.states.air || []), ...(pack.states.land || []), ...(pack.states.drag || [])]);
const AWAY = new Set(['peek', ...(pack.states.leap || [])]);
function perform(k) {
  const p = me(), it = whole(k), move = Object.keys(pack.moves).find(m => pack.moves[m].id === k);
  if (it) return void it(p);
  if (k === 'crew') return void ask('Can you all help me with this?');
  p.go(async () => {
    const up = HANG.has(k) || pack.anims[k].group === 'roof';
    if (up && !p.roof) await p.jump(world.surfaces().find(q => q.place === 'ceiling'), p.x); else if (!up) await p.down();
    if (AWAY.has(k)) { await p.duck(); await p.wait(700); await p.rise(); }
    else if (k === 'float' && about.branch) await p.jump(world.surfaces().find(q => q.place === 'ceiling'), p.x, { anim: k });
    else if (k === 'jump') { const [a, b] = p.range(); await p.jump(p.ground, p.x + (p.x > (a + b) / 2 ? -1 : 1) * Math.min(220, (b - a) / 3), { high: 90 }); }
    else if (AIR.has(k)) { p.on = ''; p.air = true; p.y = Math.max((p.pack.moves.fly ? p.crest : p.high) + 8, p.y - stage.clientHeight * 0.45); p.loop(k); await p.wait(500); await p.drop(); }
    else if (move || k === pack.hang?.walk?.id) { const [a, b] = p.range(); await p.walk(p.x < (a + b) / 2 ? b : a, move); }
    else await p.play(k, { cycles: pack.anims[k].once ? 1 : 2 });
    if (about.after?.[k]) await p.play(about.after[k]);
  });
}
if (!still) { const tick = t => { requestAnimationFrame(tick); for (const c of seen) { const f = Math.floor((t / 1000) * pack.fps(c.k)) % pack.total(c.k); if (f !== c.f) put(c, (c.f = f)); } }; requestAnimationFrame(tick); }

$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; } catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Press Ctrl+C'; } setTimeout(() => { $('copy').textContent = 'Copy'; }, 1800); };
const page = { stage, mascots, me, scene, say, secret, paint: (c, pic) => paint(c, pic.w, pic.h, pic.px) };
about.setup?.(page);
say('it', about.hello);
window.friend = { mascots, me };

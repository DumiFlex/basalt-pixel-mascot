/* What the player needs to know about Rollo. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const R = PIXEL_MASCOTS.rollo, OWN = { ...R }, GREEN_ONE = '#7ed957', KINDS = ['#a78bfa', '#22d3ee', '#34d399', '#fbbf24', '#f472b6'], one = l => l[Math.random() * l.length | 0], lerp = (a, b, t) => a + (b - a) * t, clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const COLOURS = { teal: '#33d6c6', amber: '#fbbf24', pink: '#f472b6', violet: '#a78bfa', coral: '#fb7a5b', blue: '#5b9dff', gold: '#ffd24a' };
const tinted = (c, fn) => { OWN.setColour(c || GREEN_ONE); try { return fn(); } finally { OWN.setColour(GREEN_ONE); } };
/* only the drawn part of a picture */
const crop = px => { let x0 = R.W, y0 = R.H, x1 = 0, y1 = 0; px.forEach((c, i) => { if (!c) return; const x = i % R.W, y = i / R.W | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); const out = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push(px[y * R.W + x]); return { w: x1 - x0 + 1, h: y1 - y0 + 1, px: out }; };
/* where a frame of several rounds is in one round */
const once = (id, f, n = 1) => { const a = OWN.intro(id), b = OWN.outro(id), m = OWN.loop(id), end = a + m * n; return f < a ? f : f < end ? a + (f - a) % m : a + m + Math.min(b - 1, f - end); };
const frame = (id, f, o = {}) => { const from = o.from; return tinted(COLOURS[o.colour], () => OWN.draw(id, once(id, f, o.cycles), { ...o, from: from?.P, src: from?.src })); };

/* what goes together: something on his head and something round his neck, or a costume alone */
const SLOTS = { head: ['beanie', 'party', 'santa', 'straw', 'prop', 'top', 'crown'], neck: ['bow', 'scarf', 'bandana', 'medal'], full: ['bee', 'ninja', 'spider'] };
const TINT_OF = R.little.tints, STATES = { resting: 'idle-calm', walking: 'walk', jumping: 'jump', done: 'hold', happy: 'done-cheer', working: ['work-laptop', 'search-glass', 'work-pencil', 'think-slots', 'search-book'] };
const stateOf = (i, state) => { const s = STATES[state] || state; return Array.isArray(s) ? s[i % s.length] : s; };
Object.assign(R, {
  about: 'The Wildcard Pipeline chameleon', body: { w: 40, h: 32, over: 6, lays: 23 }, turn: 'flip', faces: -1, draw: frame, total: (id, n = 1) => OWN.intro(id) + OWN.outro(id) + OWN.loop(id) * n,
  states: {
    idle: ['idle-calm', 'idle-sway', 'idle-front'], quiet: ['quiet'], moment: ['look', 'snack', 'yawn', 'sneeze', 'tailchase', 'gum', 'dice', 'art', 'long-music'], thinking: ['think-slots', 'think-colours', 'think-eyes'], writing: ['work-pencil', 'work-laptop', 'work-catch'], tool: ['build-hammer', 'build-blocks', 'search-glass', 'search-book'],
    subagents: ['long-music', 'search-book'], calling: ['wait-wave'], thanks: ['done-cheer'], compacting: ['tidy-sweep', 'tidy-eat'], waiting: ['wait-sign', 'wait-hop', 'wait-wave'], done: ['done-party', 'done-flip', 'done-cheer', 'done-card'], failed: ['stuck-dizzy', 'stuck-dizzy', 'stuck-faint', 'stuck-faint', 'egg-worry', 'egg-worry', 'stuck-shrug'], asleep: ['sleep-cap', 'sleep-flat'], waking: ['wake-stretch', 'wake-jump'],
    tap: ['tap-hearts', 'tap-nuzzle', 'tap-blep'], tickle: ['tickle-giggle', 'tickle-roll'], hungry: ['hungry'], full: ['full'], kick: ['wake-jump'], growing: ['grow'], hello: ['hello'], meet: ['wait-wave', 'tap-hearts', 'done-cheer'], give: ['give'], take: ['take'], drag: ['drag-paddle'], air: ['jump'], land: ['landing'],
    music: ['groove'], scared: ['egg-worry'], faint: ['faint'], revive: ['revive'], flat: ['flattened'], party: ['party'], edge: ['edge'], leap: ['leap'], hero: ['hero'], slip: ['slip'], hide: ['hide'], catch: ['fish-show'], robbed: ['fish-robbed'], // for scenes with the others
  },
  /* upside down under things */
  hang: { feet: { x: 34, y: 6 }, up: 'ball', walk: { id: 'hang-walk', speed: 1.75, rate: 2 }, states: { idle: ['hang', 'hang-front', 'hang-dangle'], quiet: ['hang'], moment: ['hang-read', 'hang-music', 'hang-gum', 'hang-snack', 'hang-yawn', 'hang-sneeze', 'hang-wave'], tap: ['hang-tap'], tickle: ['hang-tap'], waking: ['hang-tap'], asleep: ['hang-sleep'], thinking: ['hang-dangle'], tool: ['hang-read'], waiting: ['hang-wave'] } },
  fishes: { first: ['fishing', 'fish-catch'], item: 'fish', at: 28 },
  chains: { fishing: ['fish-catch', 'fish-boot', 'fish-huff'], 'fish-catch': ['fish-show'], 'fish-show': ['fish-robbed'] }, // the rod stays in his hand from one to the next
  moves: { walk: { id: 'walk', speed: 1.75, rate: 2 }, carry: { id: 'carry', speed: 1.75, rate: 2 }, sneak: { id: 'sneak', speed: .875 }, flee: { id: 'egg-run', speed: 1.75, rate: 2.7, hidden: true }, slide: { id: 'slide', speed: 3, wear: ['beanie', 'santa', 'scarf'], ice: true } },
  foods: [{ id: 'apple', name: 'Apple', eat: 'eat' }, { id: 'cookie', name: 'Cookie', eat: 'eat-cookie' }, { id: 'berry', name: 'Strawberry', eat: 'eat-berry' }, { id: 'chilli', name: 'Chilli', eat: 'eat', after: 'chilli', price: 1 }],
  things: [
    { id: 'mug', name: 'Mug of coffee', use: 'sip' }, { id: 'paint', name: 'Pot of paint', use: 'art' }, { id: 'radio', name: 'Radio', use: SCENES.radio }, { id: 'dice', name: 'Dice', use: SCENES.dice }, { id: 'card', name: 'Wildcard', use: SCENES.card }, { id: 'gift', name: 'Present', use: 'done-party', gives: 'snack' }, { id: 'globe', name: 'Snow globe', use: SCENES.globe }, { id: 'star', name: 'Star', use: SCENES.star },
    { id: 'balloon', name: 'Balloon', use: SCENES.balloon }, { id: 'shroom', name: 'Mushroom', use: SCENES.shroom }, { id: 'leaf', name: 'Leaf', use: SCENES.leaf },
  ],
  thing: id => R.item(id, 0),
  costume: 'spider', // what it wears among the heroes
  wear: [{ id: 'plain', name: 'Just scales' }, { id: 'beanie', name: 'Woolly hat', price: 1, season: 'winter', auto: false }, { id: 'bow', name: 'Bow tie', price: 1 }, { id: 'party', name: 'Party hat', price: 1 }, { id: 'santa', name: 'Santa hat', price: 2, season: 'christmas' }, { id: 'scarf', name: 'Striped scarf', price: 1, season: 'winter' }, { id: 'bandana', name: 'Bandana', price: 2 }, { id: 'straw', name: 'Straw hat', price: 2 }, { id: 'bee', name: 'Bumblebee', price: 2 }, { id: 'prop', name: 'Propeller cap', price: 3 }, { id: 'medal', name: 'Gold medal', price: 3 }, { id: 'top', name: 'Top hat', price: 3 }, { id: 'ninja', name: 'Ninja', price: 3 }, { id: 'crown', name: 'Crown', price: 5 }, { id: 'spider', name: 'Spider suit', price: 5 }],
  mouth: [15, 12], tongue: { open: 'egg-lick', at: [15, 12], colour: '#ff6f91' }, pranks: { tongue: 3 },
  swim: { id: 'drag-paddle', deep: 7 },                                                              // when the page is under water (player/water.js)
  crowd: { ghost: 'scared', shark: 'scared', giant: 'scared', 'hat-tentacle': 'scared', 'hat-snake': 'scared', disco: 'dance', yarn: 'laugh', snowballs: 'laugh', lick: 'laugh', pipe: 'laugh', eyes: 'scared' }, // how the others take his easter eggs
  slots: SLOTS,
  colours: [{ id: 'green', name: 'Green', swatch: GREEN_ONE }, { id: 'teal', name: 'Teal', price: 1 }, { id: 'amber', name: 'Amber', price: 1 }, { id: 'pink', name: 'Pink', price: 2 }, { id: 'violet', name: 'Violet', price: 2 }, { id: 'coral', name: 'Coral', price: 3 }, { id: 'blue', name: 'Blue', price: 3 }].map(c => ({ swatch: COLOURS[c.id], ...c })),
  dress: (wear, colour) => { const on = l => String(wear).split('+').find(x => l.includes(x)) || ''; return { hat: on(SLOTS.head), neck: on(SLOTS.neck), suit: on(SLOTS.full), colour }; },
  secrets: [
    { id: 'spider', name: 'Swings by', hint: 'Someone has been practising on his tail' }, { id: 'rocket', name: 'Late for something', hint: 'He was in a hurry' }, { id: 'ufo', name: 'Taken for a ride', hint: 'They only wanted to say hello' }, { id: 'little', name: 'A family outing', hint: 'The last one is always late' }, { id: 'tower', name: 'Built on his back', hint: 'It was never going to hold' },
    { id: 'ghost', name: 'Boo', hint: 'Something creeps up behind him' }, { id: 'lick', name: 'Not a fly', hint: 'Keep your pointer close to him' }, { id: 'egg', name: 'A strange egg', hint: 'Who is in there?' }, { id: 'yarn', name: 'Runaway yarn', hint: 'It is much bigger than he is' }, { id: 'snowballs', name: 'Snowed under', hint: 'Give him the Santa hat first', wear: ['santa'] },
    { id: 'shark', name: 'Shark?', hint: 'Look closer' }, { id: 'magic', name: 'Out of the hat', hint: 'He does not know how either' }, { id: 'disco', name: 'Lights out', hint: 'Something shiny comes down' }, { id: 'plane', name: 'Paper plane', hint: 'Two of them found your notes' }, { id: 'bubble', name: 'In a soap bubble', hint: 'Up he goes', needs: 'ceiling' },
    { id: 'sleigh', name: 'Rollo Claus', hint: 'Give him the Santa hat first', wear: ['santa'] }, { id: 'eyes', name: 'Eyes in the dark', hint: 'Someone is watching you' }, { id: 'gold', name: 'Solid gold', hint: 'He is worth more today' }, { id: 'firefly', name: 'That was not a fly', hint: 'He should look before he eats', play: 'egg-firefly' },
    { id: 'hat-rabbit', name: 'That was not a rabbit', hint: 'Never trust the hat (1 of 3)', play: s => s.play('egg-hat', { who: 'rabbit' }) }, { id: 'hat-tentacle', name: 'It has arms', hint: 'Never trust the hat (2 of 3)', play: s => s.play('egg-hat', { who: 'tentacle' }) }, { id: 'hat-snake', name: 'On a spring', hint: 'Never trust the hat (3 of 3)', play: s => s.play('egg-hat', { who: 'snake' }) },
    { id: 'dodge', name: 'Takes his time', hint: 'Everything gets very slow' }, { id: 'giant', name: 'Something enormous', hint: 'The ground shakes' }, { id: 'pipe', name: 'Through the pipe', hint: 'It comes out somewhere else' }, { id: 'chomp', name: 'Eats all the dots', hint: 'Round and hungry' }, { id: 'runner', name: 'No internet', hint: 'What he does when the connection is gone' }, { id: 'wire', name: 'Secret agent', hint: 'Nobody touches the floor', needs: 'ceiling' },
  ].map(s => ({ play: SCENES[s.id], ...s })),
  achievements: [
    { id: 'hats', name: 'Well dressed', how: 'Try on every hat', when: { each: SLOTS.head.map(x => 'wear:' + x) } },
    { id: 'hat', name: 'Never trust the hat', how: 'See all three things that live in it', when: { secretsOf: ['hat-rabbit', 'hat-tentacle', 'hat-snake'] } }, { id: 'coffee-10', name: 'Coffee break', how: 'Give him 10 coffees', when: { count: 'item:mug', of: 10 } }, { id: 'fish-1', name: 'Something bit', how: 'See him catch a fish', when: { count: 'anim:fish-catch', of: 1 } },
    { id: 'fish-huff-5', name: 'Not his day', how: 'See him catch nothing 5 times', when: { count: 'anim:fish-huff', of: 5 } }, { id: 'colours', name: 'Every colour', how: 'Try on all of his colours', when: { each: ['green', 'teal', 'amber', 'pink', 'violet', 'coral', 'blue'].map(c => 'colour:' + c) } },
  ],
  copies:    { 'gus:mirror': 'steal-mirror', 'bruno:fine': 'steal-fine', 'cobble:saber': 'steal-saber', 'cobble:snap': 'steal-snap' }, // whose easter egg : what he does in it
  moments: { fishing: SCENES.fishing },
  sayings: ['Every wildcard is a small surprise.', 'If in doubt, change colour.', 'Patience catches the fly.'],
  little: { names: TINT_OF, w: R.W, h: R.H, feet: { x: 34, y: 48 }, gap: 46, scale: .5, speed: 1.75 * 12 * 2.5, fps: 12, total: (i, state) => R.total(stateOf(i, state)), draw: (i, state, f, { dir, ...o }) => { const id = stateOf(i, state), n = R.total(id); return { w: R.W, h: R.H, px: tinted(null, () => OWN.draw(id, f % n, { shadow: false, tint: TINT_OF[i % TINT_OF.length], ...o })), flip: dir > 0 }; } },
});

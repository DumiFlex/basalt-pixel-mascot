/* What the player needs to know about Bruno the capybara and his bird. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.bruno, { kit, COLOURS: FURS, OX: LEFT, OY: TOP, FLOOR: GROUND, FPS: RATE, A: ANIM } = own;
const { lerp } = kit, SNOWY = ['winter', 'santa'], LOOKS = own.SLOTS, WOODEN = ['#5b3a29', '#8a5a3b', '#b98154'];
Object.assign(kit.ITEMS, {
  bucket: (d, x, y) => { kit.part(d, l => kit.poly(l, [[x - 6, y - 8], [x + 7, y - 8], [x + 5, y + .9], [x - 4, y + .9]]), WOODEN, { tidy: false }); kit.rect(d, x - 5, y - 8, 11, 2, '#a9e0ea'); kit.rect(d, x - 5, y - 3, 11, 1, '#c9a24a'); },
  song: (d, x, y) => { kit.ITEMS.note(d, x, y); kit.rect(d, x - 2, y - 7, 5, 6, kit.PAPER); kit.rect(d, x + 1, y - 7, 1, 5, kit.INK); kit.rect(d, x - 1, y - 3, 2, 2, kit.INK); kit.rect(d, x + 2, y - 6, 1, 1, kit.INK); },
  book: (d, x, y) => { kit.part(d, l => kit.rect(l, x - 5, y - 6, 11, 7), ['#5a3fa8', '#8b62e0', '#b496f5'], { tidy: false }); kit.rect(d, x - 4, y, 10, 1, kit.PAPER); kit.rect(d, x - 2, y - 4, 5, 1, '#ffd166'); },
  lily: (d, x, y) => { kit.part(d, l => kit.ell(l, x, y - 1, 7, 2.2), ['#2c7a4b', '#46b06a', '#8fdc95'], { tidy: false }); kit.part(d, l => kit.ell(l, x + 2, y - 4, 2.4, 2), ['#e77fa4', '#ffb9d1', '#fff2f7'], { tidy: false }); },
  basket: (d, x, y) => { kit.pup(d, x, y - 3, 0, { kind: 1, lie: 1 }); kit.part(d, l => kit.poly(l, [[x - 9, y - 5], [x + 10, y - 5], [x + 8, y + .9], [x - 7, y + .9]]), ['#a8742f', '#d8a868', '#f2d29a'], { tidy: false }); },
});
/* pictures of their own, for the secrets: another bird, a little one, a yuzu, a little one that swims */
const middle = fn => { const l = kit.layer(); fn(l); return l; };
const SOLO = {
  bird: (f, o = {}) => middle(l => kit.birdie(l, 36, 25, FURS[o.colour || 'sand'][3], { flap: o.fly ? .55 + .5 * Math.sin(f * Math.PI / 3) : 0, air: !!o.fly, eye: o.fly || f % 60 > 3 ? 'open' : 'shut' })), pup: (f, o = {}) => middle(l => kit.pup(l, 36, 27, f, { kind: o.look || 0, walk: true })),
  swim: (f, o = {}) => middle(l => { kit.pup(l, 36, 27, f, { kind: o.look || 0, lie: true }); for (let i = (26 + own.OY) * own.W; i < l.length; i++) l[i] = null; }),
  yuzu: (f, o = {}) => middle(l => (o.gold ? kit.part(l, q => kit.ell(q, 36, 20, 4.4, 4.2), ['#c98a1b', '#ffe066', '#ffffff']) : kit.ITEMS.yuzu(l, 36, 23))),
};
Object.assign(own, {
  about: 'A capybara, and the bird that lives on him', feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { w: 50, h: 38, over: 12, reach: 34 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => (SOLO[id] ? SOLO[id](f, o) : kit.frame(id, f, o)), intro: kit.introOf, outro: kit.outroOf, fps: id => ANIM[id]?.fps || RATE,
  states: {
    idle: ['idle', 'idle', 'sway', 'roof', 'stare'], quiet: ['quiet', 'roof'], moment: ['preen', 'yawn', 'scratch', 'chirp', 'butterfly', 'stalk', 'bath', 'soak', 'sneeze', 'ball', 'warmup', 'spa', 'hiccup', 'leaf'],
    thinking: ['think', 'ponder', 'chew'], writing: ['work', 'rush', 'scribe'], tool: ['read', 'sniff', 'dig'], subagents: ['scribe', 'sniff', 'work'], calling: ['hey'], thanks: ['proud'], compacting: ['load', 'warmup'],
    waiting: ['hey', 'wave', 'ask', 'knock'], done: ['party', 'dance', 'proud'], failed: ['faint', 'dizzy', 'sulk', 'oops'], asleep: ['sleep', 'bathnap'], waking: ['wake', 'stretch'], tap: ['hearts', 'nuzzle', 'peck'], tickle: ['giggle', 'sit'],
    hungry: ['hungry', 'tummy', 'wilt', 'tempted', 'bowl'], full: ['full'], kick: ['stretch'], growing: ['grow'], hello: ['wave'], coin: ['coin'], meet: ['nuzzle', 'wave', 'hearts', 'dance'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['chirp'], scared: ['scared'], slip: ['slip'], unmoved: ['stare'], sing: ['sing'], faint: ['ko'], revive: ['getup'], leap: ['leap'], party: ['cheer'], hero: ['hero'],
  },
  moves: Object.fromEntries([['walk'], ['run'], ['flee', { hidden: true }], ['carry'], ['sneak'], ['crew', { level: 2 }], ['float', { hidden: true }], ['sled', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  pranks: { tower: 3, bath: 3, ride: 3 }, loves: ['rain'],                                                             // what he starts with the others
  foods: [{ id: 'melon', name: 'Slice of melon', eat: 'eat' }, { id: 'corn', name: 'Corn cob', eat: 'eat-corn' }, { id: 'grass', name: 'Grass', eat: 'eat-grass' }, { id: 'yuzu', name: 'Yuzu', eat: 'eat-yuzu', rarity: 'common' }].map(f => ({ ...f, skip: true })),
  things: [
    { id: 'tea', name: 'Bowl of tea', use: 'drink', quick: true }, { id: 'bucket', name: 'Bucket for a bath', use: 'bath' }, { id: 'song', name: 'Sheet of music', use: 'chirp', says: true }, { id: 'ball', name: 'Ball', use: 'ball', quick: true }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' },
    { id: 'book', name: 'Book', use: 'read', quick: true }, { id: 'lily', name: 'Water lily', use: 'ride' }, { id: 'basket', name: 'Basket', gives: 'friend' },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  costume: 'iron', // what it wears among the heroes
  wear: [{ id: 'plain', name: 'Just the bird' }, { id: 'yuzu', name: 'Yuzu on top', rarity: 'common' }, { id: 'bow', name: 'Bow tie', rarity: 'common' }, { id: 'winter', name: 'Woolly hats', rarity: 'common', season: 'winter', auto: false }, { id: 'scarf', name: 'Scarf', rarity: 'common', season: 'winter', auto: false }, { id: 'santa', name: 'Santa hats', rarity: 'uncommon', season: 'christmas' }, { id: 'straw', name: 'Straw hats', rarity: 'uncommon' }, { id: 'towel', name: 'Bath towels', rarity: 'uncommon' }, { id: 'lei', name: 'Garland of flowers', rarity: 'uncommon' }, { id: 'flowers', name: 'Flower crowns', rarity: 'rare' }, { id: 'bandana', name: 'Bandana', rarity: 'uncommon' }, { id: 'tophat', name: 'Top hats', rarity: 'common' }, { id: 'bell', name: 'Little bell', rarity: 'uncommon' }, { id: 'party', name: 'Party hats', rarity: 'common' }, { id: 'cowboy', name: 'Cowboy hats', rarity: 'rare' }, { id: 'crown', name: 'Crowns', rarity: 'rare' }, { id: 'goldbow', name: 'Golden bow tie', rarity: 'uncommon', season: 'newyear' }, { id: 'rose', name: 'A rose for two', rarity: 'common', season: 'valentine' }, { id: 'nest', name: "Bird's nest", rarity: 'uncommon', season: 'spring' }, { id: 'basket', name: 'Easter basket', rarity: 'rare', season: 'easter' }, { id: 'ring', name: 'Swimming ring', rarity: 'rare', season: 'summer' }, { id: 'leaves', name: 'Cape of leaves', rarity: 'rare', season: 'autumn' }, { id: 'mummy', name: 'Mummy and ghost', rarity: 'epic', season: 'halloween' }, { id: 'frog', name: 'Frog suits', rarity: 'epic' }, { id: 'iron', name: 'Iron suits', rarity: 'legendary' },
    { id: 'horns', name: 'Little horns', rarity: 'uncommon', season: 'halloween' }, { id: 'pig', name: 'Lucky pig', rarity: 'epic', season: 'newyear' }, { id: 'gift', name: 'A present for you', rarity: 'epic', season: 'valentine' }, { id: 'butterfly', name: 'Butterfly', rarity: 'legendary', season: 'spring' }, { id: 'bunny', name: 'Bunny', rarity: 'epic', season: 'easter' }, { id: 'melon', name: 'Watermelon', rarity: 'epic', season: 'summer' }, { id: 'hedgehog', name: 'Hedgehog', rarity: 'legendary', season: 'autumn' }, { id: 'sheep', name: 'Sheep', rarity: 'epic', season: 'winter' }, { id: 'deer', name: 'Reindeer', rarity: 'legendary', season: 'christmas' }, { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
  ],
  colours: [{ id: 'brown', name: 'Brown' }, { id: 'sand', name: 'Sand', rarity: 'common' }, { id: 'cocoa', name: 'Cocoa', rarity: 'common' }, { id: 'slate', name: 'Slate', rarity: 'uncommon' }, { id: 'mint', name: 'Mint', rarity: 'rare' }, { id: 'rose', name: 'Rose', rarity: 'rare' }, { id: 'snow', name: 'Snow', rarity: 'epic' }].map(c => ({ swatch: FURS[c.id][0][1], ...c })),
  mouth: [22, 19],
  swim: { id: 'float', deep: 9 },                                                                    // when the page is under water (player/water.js)
  crowd: { ripple: 'scared', boom: 'scared', fine: 'scared', duel: 'scared', flood: 'scared', wig: 'laugh', cub: 'laugh', space: 'scared' }, // how the others take his easter eggs
  slots: LOOKS,
  dress: (outfit, colour) => ({ outfit, colour }),
  copies:    { 'cobble:boulder': 'steal-boulder', 'rollo:spider': 'steal-spider', 'gus:ballet': 'steal-ballet', 'moby:caught': 'steal-caught' },   // whose easter egg he has a version of his own of, after he has watched it
  secrets: [
    { id: 'stop', name: 'The bus is late', hint: 'Two of them wait in the rain' }, { id: 'bench', name: 'A box of chocolates', hint: 'You never know what you are going to get' }, { id: 'surf', name: 'The big one', hint: 'He has waited for this wave all his life' }, { id: 'mona', name: 'What is he thinking', hint: 'Everybody comes to Paris to see him' },
    { id: 'balloons', name: 'Adventure is up there', hint: 'The bird bought a few balloons' }, { id: 'blocks', name: 'Two lines at once', hint: 'Somebody drops things on him, in the right order' }, { id: 'slab', name: 'A visitor from far away', hint: 'It is black, it is tall and it says nothing' }, { id: 'pullup', name: 'Pulls up', hint: 'He has a car now', play: SCENES.cruise },
    { id: 'noodle', name: 'One noodle, two ends', hint: 'A beautiful night for a plate of spaghetti' }, { id: 'ripple', name: 'Something is coming', hint: 'Watch the water in the glass', play: SCENES.ripple }, { id: 'trojan', name: 'A present for the city', hint: 'Do not look inside' }, { id: 'sphinx', name: 'An ancient wonder', hint: 'He has been lying there for a very long time' },
    { id: 'boom', name: 'Never looks back', hint: 'Cool capybaras do not' }, { id: 'fine', name: 'Everything is fine', hint: 'It is a bit warm in here' }, { id: 'bow', name: 'King of the pond', hint: 'On the front of a very big ship' }, { id: 'cub', name: 'Everything the light touches', hint: 'One day all this will belong to the bird' },
    { id: 'zen', name: 'Enlightened', hint: 'He has let go of everything' }, { id: 'wig', name: 'Slow motion at the beach', hint: 'He is on duty today' }, { id: 'duel', name: 'High noon', hint: 'This pond is not big enough for both' }, { id: 'sub', name: 'Dive, dive, dive', hint: 'He goes below' },
    { id: 'yuzus', name: 'The tower of yuzus', hint: 'The bird has a plan and he holds still' }, { id: 'flock', name: 'Popular', hint: 'The bird told its friends', play: SCENES.flock }, { id: 'flood', name: 'High water', hint: 'He does not mind at all', play: SCENES.flood }, { id: 'rain', name: 'One in a hundred', hint: 'It rains fruit. Catch the golden one', play: SCENES.rain, byHand: true },
    { id: 'wall', name: 'Made friends with the wall', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Did not come back alone', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'flake', name: 'A snowflake on his nose', hint: 'He needs something warm to wear', wear: SNOWY }, { id: 'snowcap', name: 'Snowed in', hint: 'He needs something warm to wear', wear: SNOWY },
  ],
  achievements: [
    { id: 'baths-10', name: 'Squeaky clean', how: 'Run him 10 baths', when: { count: 'item:bucket', of: 10 } }, { id: 'tea-10', name: 'Tea time', how: 'Give him 10 bowls of tea', when: { count: 'item:tea', of: 10 } }, { id: 'pups-5', name: 'Room for one more', how: 'Open 5 baskets', when: { count: 'item:basket', of: 5 } }, { id: 'sit-5', name: 'End of discussion', how: 'Make him sit down 5 times', when: { count: 'anim:sit', of: 5 } },
    { id: 'thrown', name: 'Did not mind', how: 'Throw him into a wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'movies', name: 'Star of the show', how: 'See five of his famous scenes', when: { secretsOf: ['boom', 'bow', 'cub', 'wig', 'duel'] } }, { id: 'furs', name: 'Every coat', how: 'Try on all of his colours', when: { each: ['brown', 'sand', 'cocoa', 'slate', 'mint', 'rose', 'snow'].map(c => 'colour:' + c) } },
    { id: 'hats', name: 'Hats for two', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } },
  ],
  sayings: ['It will compile when it compiles.', 'Have you tried sitting in warm water?', 'The bird says hi.', 'No rush.', 'Everyone is welcome here.', 'He is not asleep. He is reviewing.'],
  /* the little ones */
  little: {
    names: ['brown', 'sand', 'slate', 'cocoa', 'rose'], w: 34, h: 22, feet: { x: 17, y: 21 }, gap: 26, scale: 1, speed: 22, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(34, 22, l => { const up = state === 'happy' || state === 'done'; kit.pup(l, 4, up ? -Math.round(2 * Math.abs(Math.sin(f / 4))) : 0, f, { kind: i % 5, walk: state === 'walking' || state === 'jumping', shut: up || (state === 'resting' && f % 48 > 44), open: state === 'done' && f % 16 < 8 }); if (state === 'working') kit.task(l, i, -8, 0, f); }), flip: dir > 0 }),
  },
});

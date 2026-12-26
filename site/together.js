/* The page where all of them are at once: the scenes they play with each other, on a button each. */
import { createMascots, css, packs, paint, putOn } from '../dist/pixel-mascots.mjs';
import { portrait } from './wardrobe.js?v=131';
import { tabs } from './tabs.js?v=131';
import { sameLevel, sounds } from './sounds.js?v=131';
import { TOGETHER } from './friends.js?v=131';

const $ = id => document.getElementById(id),
  stage = $('stage'),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  one = l => l[Math.floor(Math.random() * l.length)],
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
document.head.append(make('style', { textContent: css }));

function scene() {
  const c = $('scene'),
    k = 3,
    w = (c.width = Math.ceil(stage.clientWidth / k)),
    h = (c.height = Math.ceil(stage.clientHeight / k)),
    x = c.getContext('2d');
  TOGETHER({
    w,
    h,
    base: Math.floor((stage.clientHeight - $('box').offsetHeight) / k),
    box: (col, a, b, cw, ch) => {
      x.fillStyle = col;
      x.fillRect(Math.round(a), Math.round(b), cw, ch);
    },
  });
}
scene();
new ResizeObserver(scene).observe(stage);

const ids = packs.map(p => p.id),
  small = stage.clientWidth < 700,
  size = small ? 'small' : stage.clientWidth < 1200 ? 'medium' : 'large';
const mascots = createMascots({
  packs,
  key: sameLevel('pixel-mascots-page-together'),
  defaults: {
    pets: small ? ids.slice(0, 3) : ids,
    places: ['box', 'ceiling'],
    side: 'middle',
    wander: 'lots',
    surprises: 'sometimes',
    snacks: false,
    unlocked: true,
    things: 4,
  },
  places: [
    { id: 'box', elements: () => [$('box')] },
    { id: 'ceiling', hang: true, elements: () => [$('branch')] },
  ],
  quakes: () => stage,
  t: (key, v = {}) =>
    ({ found: `You found a secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', thingTip: `Brought by ${v.name}\nClick to use, right-click to remove`, open: v.name })[key] ||
    '',
});
if (mascots.settings.size !== size) mascots.set({ size });
/* spread out over the whole ground, until somebody is put somewhere else */
mascots.settings.pets.forEach((id, i, l) => {
  const own = mascots.save.pets[id];
  if (own && own.at === null) Object.assign(own, { at: (i + 0.5) / l.length, place: 'box' });
});
mascots.mount($('layer'));
const world = mascots.world;

/* what is on the buttons: a scene from the player, or a secret of one of them that gets everybody running */
const here = () => world.pets.filter(p => !p.gone),
  scenes = [
    [
      'Be nice',
      [
        ['Party', 'party'],
        ['Group photo', 'photo'],
        ['Start a band', 'band'],
        ['Sing a carol', 'carol'],
        ['Light a campfire', 'campfire'],
        ['Tell a scary story', 'story'],
        ['Share a hot bath', 'bath'],
        ['Ride the fountain', 'fountain'],
        ['Build a tower', 'tower'],
        ['Give a ride', 'ride'],
        ['Share something', 'share'],
        ['Sing a lullaby', 'lullaby'],
        ['Pass on a yawn', 'yawn'],
        ['Let the fish go', 'setfree'],
        ['Bring something', () => here().forEach((p, i) => setTimeout(() => p.fetch(), i * 400))],
      ],
    ],
    [
      'Play a game',
      [
        ['Throw them a ball', () => world.ball(one(here()))],
        ['Assemble', 'heroes'],
        ['Race', 'race'],
        ['Snowball fight', 'snow'],
        ['Hide and seek', 'hide'],
        ['Football', 'goal'],
        ['Copycat', 'copy'],
        ['Slide on the ice', 'ice'],
      ],
    ],
    [
      'Make trouble',
      [
        ['Steal the show', 'steal'],
        ['Chase somebody', 'chase'],
        ['Wake a sleeper', 'wake'],
        ['Steal a fish', 'fish'],
        ['Swap a hat', 'hat'],
        ['Snatch a snack', 'tongue'],
        ['Get even', 'revenge'],
        ['Set the bird on somebody', 'peck'],
        ['Move into a hat', 'nest'],
        ['Take over a nest', 'squatter'],
        ['Enchant a snack', 'spell'],
        ['Juggle a hat', 'hatjet'],
        ['Say good morning', 'morning'],
        ['Stand in the way', 'block'],
        ['Drop in on Nook', 'housecall'],
        ['Pull the plug', 'unplug'],
        ['Rain on somebody', 'soak'],
        ['Give a small shock', 'shock'],
        ['Tap and hide', 'behind'],
        ['Shove somebody along', 'shove'],
        ['Roll the boulder', 'boulder', true],
        ['Let the yarn loose', 'yarn', true],
        ['Flood the place', 'flood', true],
        ['Settle who was first', 'rival', true],
      ],
    ],
  ];
/* whoever the scene cannot do without comes along first */
const LEADS = {
  chase: 'gus',
  wake: 'gus',
  fish: 'gus',
  lullaby: 'moby',
  tower: 'bruno',
  campfire: 'cobble',
  boulder: 'cobble',
  yarn: 'rollo',
  flood: 'bruno',
  rival: 'brick',
  hat: 'gus',
  peck: 'bruno',
  nest: 'bruno',
  squatter: 'gus',
  spell: 'cobble',
  setfree: 'moby',
  morning: 'moby',
  hatjet: 'moby',
  fountain: 'moby',
  bath: 'bruno',
  ride: 'bruno',
  story: 'cobble',
  tongue: 'rollo',
  block: 'brick',
  unplug: 'brick',
  soak: 'nimbo',
  shock: 'nimbo',
  housecall: 'nook',
};
async function start(id, secret) {
  const lead = LEADS[id],
    l = mascots.settings.pets;
  if (lead && !l.includes(lead)) mascots.set({ pets: ids.filter(x => l.includes(x) || x === lead) });
  for (let i = 0; lead && i < 20 && !(mascots.pet(lead) && !mascots.pet(lead).gone && !mascots.pet(lead).busy); i++)
    await new Promise(ok => setTimeout(ok, 250));
  if (['rival', 'unplug'].includes(id) && !mascots.settings.pets.includes('nimbo'))
    mascots.set({ pets: ids.filter(x => mascots.settings.pets.includes(x) || x === 'nimbo') });
  if (secret) mascots.pet(lead)?.secret(id);
  else world.together.play(id, ['party', 'heroes', 'race', 'snow'].includes(id) ? one(here().filter(p => !p.held)) : null, true);
}
const button = (text, onclick) => {
  const b = make('button', { type: 'button', textContent: text });
  b.onclick = () => {
    world.touched = performance.now();
    onclick(b);
  };
  return b;
};
const year = make('div', { className: 'year' });
tabs($('deck'), [
  ...scenes.map(([name, l]) => ({
    name,
    body: make(
      'div',
      { className: 'do' },
      ...l.map(([text, id, secret]) => button(text, id.call ? id : () => start(id, secret))),
    ),
  })),
  { name: 'Dress up', body: year },
]);

sounds(stage, mascots);

/* who is on the stage */
const faces = packs.map(p => {
  const b = button(p.name, () => {
    const l = mascots.settings.pets,
      next = l.includes(p.id) ? l.filter(x => x !== p.id) : ids.filter(x => l.includes(x) || x === p.id);
    if (next.length) mascots.set({ pets: next });
    if (!l.includes(p.id)) mascots.hello(p.id);
  });
  b.prepend(portrait(p, p.wear[0].id));
  b.pet = p.id;
  return b;
});
$('who').append(...faces);

/* who they are, and what they do to each other */
const WHO = {
    cobble: ['./', 'A small boulder with a big hat. So heavy that everybody jumps when he lands.'],
    rollo: ['rollo.html', 'A chameleon with a long tongue. Turns invisible when somebody is after him.'],
    bruno: ['bruno.html', 'A capybara, and the bird that lives on him. Nothing upsets either of them.'],
    gus: ['gus.html', 'A goose. Most of the trouble below is his.'],
    moby: ['moby.html', 'Our take on DeepSeek: a small whale who has swallowed most of what you lost. He sings.'],
    brick: ['brick.html', 'Our take on Claude: a block of clay. He was here first.'],
    nimbo: ['nimbo.html', 'Our take on ChatGPT: a cloud with a face on a screen. He was here first, too.'],
    nook: ['nook.html', 'Our take on OpenCode: a small house, and somebody is home. The others keep dropping in.'],
  },
  TIES = [
    ['Gus chases people', 'Rollo turns invisible, Salty stomps, and Bruno does not move at all.', 'chase'],
    ['Gus cannot stand sleepers', 'One honk, right next to the ear.', 'wake'],
    ['Gus steals fish', 'He swallows them whole. Salty fishes in lava, which Gus finds out too late.', 'fish'],
    ['Somebody left ice behind', 'One of them slides, and the next one slips on it.', 'ice'],
    ['Moby sings', 'The others lie down one by one.', 'lullaby'],
    ['Bruno is a good place to sit', 'They climb up on him until it is a tower.', 'tower'],
    ['Salty makes a fire', 'Everybody comes to sit around it.', 'campfire'],
    ['Nobody has a secret to themselves', 'Halfway through one, somebody else walks in and takes the bow.', 'steal'],
    [
      'They remember',
      'Who shares becomes a friend. Whoever played the last trick gets a bucket of water, sooner or later.',
      'revenge',
    ],
    ['Moby gives lifts', 'Up on his fountain, all but the one made of rock.', 'fountain'],
    ['Bruno runs the bath', 'Room for everybody, and it gets warmer when Salty sits in it.', 'bath'],
    ['Gus likes your hat', 'It is his hat now.', 'hat'],
    ['Salty tells stories', 'He falls asleep before the scary part. His shadow does not.', 'story'],
    ['Brick and Nimbo were both here first', 'They argue, they sulk, and then they dance. It changes nothing.', 'rival', true],
    ['Brick pulls the plug', 'Nimbo is charging. Then he is not.', 'unplug'],
    ['Brick stands in the way', 'There is no way round him, and no way over him either. Salty does not ask.', 'block'],
    ['Nimbo rains on people', 'Most of them run. Brick goes soft, and the ones who love water spoil it.', 'soak'],
    ['Nimbo shakes hands', 'It is a shock, unless you are made of stone or clay.', 'shock'],
    [
      'The bird is not as patient as Bruno',
      'It chases somebody ten times its size. Bruno finds out last, and says sorry.',
      'peck',
    ],
    ['A hat is a good nest', 'The bird moves in, and Bruno has to talk it out of there.', 'nest'],
    ['Somebody sits in his nest', 'Gus built it himself, and he has a broom. Bruno and Brick stay where they are.', 'squatter'],
    ['Salty helps with the snacks', 'One wave of the staff. What comes out is never what anybody ordered.', 'spell'],
    ['Moby lets the fish go', 'Somebody sat there all day for it. They get a shell instead.', 'setfree'],
    ['Moby is up early', 'He has a foghorn, and he wishes everybody a good morning.', 'morning'],
    ['Moby juggles hats', 'Up it goes on his fountain, with everybody watching but its owner.', 'hatjet'],
    [
      'Nook is always open',
      'Somebody hops in through the window. It gets loud in there, and then they come out again.',
      'housecall',
    ],
    ['The boulder is loose', 'They run, jump over it, or get knocked flat.', 'boulder', true],
  ];
const movers = [];
$('faces').append(
  ...packs
    .filter(p => WHO[p.id])
    .map(p => {
      const c = make('canvas', { ariaHidden: 'true' });
      movers.push({ c, p });
      return make('a', { href: WHO[p.id][0] }, c, make('h3', { textContent: p.name }), make('p', { textContent: WHO[p.id][1] }));
    }),
  make(
    'a',
    { href: 'make.html' },
    make('img', { src: 'site/morel.svg?v=131', alt: '' }),
    make('h3', { textContent: 'Yours' }),
    make('p', { textContent: 'Draw a few pictures, and it lives here with the others.' }),
  ),
);
/* they breathe, and look alive when you point at them */
const pose = (m, t) => {
  const anim = m.c.parentNode.matches(':hover, :focus-visible')
    ? m.p.states.hello?.[0] || m.p.states.idle[0]
    : m.p.states.idle[0];
  if (m.anim !== anim) Object.assign(m, { anim, from: t });
  const f = Math.floor(((t - m.from) / 1000) * m.p.fps(anim)) % m.p.total(anim);
  if (f !== m.f || anim !== m.drawn) paint(m.c, m.p.W, m.p.H, m.p.draw(anim, f, m.p.dress(m.p.wear[0].id, m.p.colours[0]?.id)));
  Object.assign(m, { f, drawn: anim });
};
movers.forEach(m => pose(m, 0));
if (!still) {
  let on = false;
  const tick = t => {
    if (!on) return;
    movers.forEach(m => pose(m, t));
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(l => {
    const was = on;
    on = l.at(-1).isIntersecting;
    if (on && !was) requestAnimationFrame(tick);
  }).observe($('faces'));
}
$('ties').append(
  ...TIES.map(([title, text, id, secret]) => {
    const b = button('Watch', () => {
      stage.scrollIntoView({ block: 'center' });
      setTimeout(() => start(id, secret), still ? 0 : 500);
    });
    b.ariaLabel = `Watch: ${title}`;
    return make('div', {}, make('dt', { textContent: title }), make('dd', { textContent: text }), b);
  }),
);
/* the normal look, a random one, and a card for each season with everybody in what it brings */
const YEAR = [
    ['newyear', 'New Year'],
    ['winter', 'Winter'],
    ['valentine', "Valentine's"],
    ['spring', 'Spring'],
    ['easter', 'Easter'],
    ['summer', 'Summer'],
    ['autumn', 'Autumn'],
    ['halloween', 'Halloween'],
    ['christmas', 'Christmas'],
  ],
  bring = (p, k) => p.wear.find(w => w.season === k && w.auto !== false) || p.wear.find(w => w.season === k),
  /* the first outfit is no outfit. Asked for by name, or a festive day would dress them again */
  bare = p => p.wear[0].id,
  any = l => l[Math.floor(Math.random() * l.length)];
/* something else than now, and nobody the same as somebody before. Sometimes a second piece goes with it */
const lucky = () => {
  const taken = new Set();
  return new Map(
    packs.map(p => {
      const now = mascots.wears(p).split('+'),
        free = p.wear
          .slice(1)
          .filter(w => !w.reward && !now.includes(w.id) && !taken.has(w.id)) // a reward can't be had here
          .map(w => w.id),
        one = any(free),
        two = Math.random() < 0.4 ? putOn(p, one, any(free)) : one,
        look = two.split('+').includes(one) ? two : one;
      look.split('+').forEach(x => taken.add(x));
      return [p, look];
    }),
  );
};
const dressAll = look => {
  for (const p of packs) mascots.wear(p.id, look(p));
  /* on a small screen the stage is out of sight from down here */
  if (stage.getBoundingClientRect().bottom < 260) stage.scrollIntoView({ block: 'center' });
};
const normal = button('Normal look', () => dressAll(bare)),
  random = button('Random outfits', () => {
    const l = lucky();
    dressAll(p => l.get(p));
  });
const seasons = YEAR.map(([k, name]) => {
  const b = make('button', { type: 'button' }),
    row = make('span', { ariaHidden: 'true' }),
    look = p => bring(p, k)?.id || bare(p);
  row.append(...packs.filter(p => bring(p, k)).map(p => portrait(p, bring(p, k).id)));
  b.append(row, name);
  b.look = look;
  /* a second click takes it off again */
  b.onclick = () => dressAll(b.ariaPressed === 'true' ? bare : look);
  return b;
});
normal.look = bare;
year.append(
  make('div', { className: 'do' }, normal, random),
  make('p', {
    textContent:
      'When a season comes round it brings everybody something new, and on the festive days they put it on by themselves.',
  }),
  ...seasons,
);
const refresh = () => {
  const l = mascots.settings.pets;
  for (const b of faces) b.ariaPressed = String(l.includes(b.pet));
  for (const b of [normal, ...seasons]) b.ariaPressed = String(packs.every(p => mascots.wears(p) === b.look(p)));
};
mascots.subscribe(refresh);
refresh();
if (still)
  $('deck').after(make('p', { className: 'note', textContent: 'Your system asks for less motion, so they keep still here.' }));

$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('code').textContent);
    $('copy').textContent = 'Copied';
  } catch {
    getSelection().selectAllChildren($('code'));
    $('copy').textContent = 'Press Ctrl+C';
  }
  setTimeout(() => ($('copy').textContent = 'Copy'), 1800);
};
window.friend = { mascots };

/* The page where all of them are at once: the scenes they play with each other, on a button each. */
import { createMascots, css, packs, paint } from '../dist/pixel-mascots.mjs';
import { TOGETHER } from './friends.js?v=22';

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
    base: Math.floor((stage.clientHeight - 74) / k),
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
  key: 'pixel-mascots-page-together',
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
    ({ found: `You found a secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', open: v.name })[key] ||
    '',
});
if (mascots.settings.size !== size) mascots.set({ size });
mascots.mount($('layer'));
const world = mascots.world;

/* what is on the buttons: a scene from the player, or a secret of one of them that gets everybody running */
const here = () => world.pets.filter(p => !p.gone),
  scenes = [
    ['Party', 'party'],
    ['Assemble', 'heroes'],
    ['Race', 'race'],
    ['Snowball fight', 'snow'],
  ],
  /* what one of them does to the others because that is what it is like; whoever can starts it */
  pranks = [
    ['Chase somebody', 'chase'],
    ['Wake a sleeper', 'wake'],
    ['Steal a fish', 'fish'],
    ['Slide on the ice', 'ice'],
    ['Sing a lullaby', 'lullaby'],
    ['Build a tower', 'tower'],
    ['Light a campfire', 'campfire'],
  ],
  runs = [
    ['Roll the boulder', 'cobble', 'boulder'],
    ['Let the yarn loose', 'rollo', 'yarn'],
  ];
const button = (text, onclick) => {
  const b = make('button', { type: 'button', textContent: text });
  b.onclick = () => {
    world.touched = performance.now();
    onclick(b);
  };
  return b;
};
$('do').append(
  ...scenes.map(([name, id]) => button(name, () => world.together.play(id, one(here().filter(p => !p.held)), true))),
  ...pranks.map(([name, id]) => {
    const b = button(name, () => world.together.play(id, null, true));
    b.prank = id;
    return b;
  }),
  ...runs.map(([name, id, secret]) => {
    const b = button(name, () => mascots.pet(id)?.secret(secret));
    b.needs = id;
    return b;
  }),
  button('Throw them a ball', () => world.ball(one(here()))),
  button('Everybody bring something', () => here().forEach((p, i) => setTimeout(() => p.fetch(), i * 400))),
);

/* who is on the stage */
const faces = packs.map(p => {
  /* only the part of the picture he is in */
  const px = p.draw(p.states.idle[0], 0, p.dress(p.wear[0].id, p.colours[0]?.id)),
    on = px.flatMap((c, i) => (c ? [[i % p.W, Math.floor(i / p.W)]] : [])),
    [x0, x1, y0, y1] = [0, 1].flatMap(k => [Math.min(...on.map(q => q[k])), Math.max(...on.map(q => q[k])) + 1]),
    c = make('canvas');
  paint(
    c,
    x1 - x0,
    y1 - y0,
    Array.from({ length: (x1 - x0) * (y1 - y0) }, (_, i) => px[(y0 + Math.floor(i / (x1 - x0))) * p.W + x0 + (i % (x1 - x0))]),
  );
  const b = button(p.name, () => {
    const l = mascots.settings.pets,
      next = l.includes(p.id) ? l.filter(x => x !== p.id) : ids.filter(x => l.includes(x) || x === p.id);
    if (next.length) mascots.set({ pets: next });
  });
  b.prepend(c);
  b.pet = p.id;
  return b;
});
$('who').append(...faces);
const refresh = () => {
  const l = mascots.settings.pets;
  for (const b of faces) b.ariaPressed = String(l.includes(b.pet));
  for (const b of $('do').children)
    b.disabled = b.needs ? !l.includes(b.needs) : b.prank ? !world.together.possible(b.prank, l) : false;
};
mascots.subscribe(refresh);
refresh();
if (still)
  $('do').after(make('p', { className: 'note', textContent: 'Your system asks for less motion, so they keep still here.' }));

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

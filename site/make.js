/* The page for making a mascot of your own: it opens a file the way the plugin does, says what is wrong, and lets you try it. */
import { tabs } from './tabs.js?v=58';
import { sounds } from './sounds.js?v=58';
import { STATES, createMascots, css, open, packs, tables } from '../dist/pixel-mascots.mjs';
import { portrait } from './wardrobe.js?v=58';
import { TOGETHER } from './friends.js?v=58';

const $ = id => document.getElementById(id),
  stage = $('stage'),
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  },
  /* `words` as code */
  text = s => s.split('`').map((x, i) => (i % 2 ? make('code', { textContent: x }) : x));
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

const built = packs.map(p => p.id),
  small = stage.clientWidth < 700;
const mascots = createMascots({
  packs,
  key: 'pixel-mascots-page-make',
  defaults: {
    pets: small ? ['rollo'] : ['rollo', 'bruno'],
    places: ['box'],
    side: 'middle',
    wander: 'little',
    surprises: 'never',
    snacks: false,
    unlocked: true,
    things: 4,
    size: small ? 'medium' : 'large',
  },
  places: [{ id: 'box', elements: () => [$('box')] }],
  quakes: () => stage,
  t: (key, v = {}) =>
    ({ found: `Easter egg: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', open: v.name })[key] || '',
});
mascots.mount($('layer'));
sounds($('stage'), mascots);
const world = mascots.world;
let panels = null;
let now = null; // what open() gave for the one on the stage

const button = (label, onclick, more = {}) => {
  const b = make('button', { type: 'button', textContent: label, ...more });
  b.onclick = () => {
    world.touched = performance.now();
    onclick(b);
    /* further down the page you wouldn't see what it does */
    if (stage.getBoundingClientRect().bottom < 180) stage.scrollIntoView({ block: 'start' });
  };
  return b;
};
const own = () => mascots.pet(now.pack.id);
const group = (title, about, ...l) =>
  l.length
    ? [
        {
          name: title,
          body: make(
            'div',
            {},
            make('div', { className: 'do' }, ...l),
            ...(about ? [make('p', { className: 'note' }, ...text(about))] : []),
          ),
        },
      ]
    : [];
const shown = state => {
  const p = own();
  if (!p || p.gone) return;
  p.go(async () => {
    await p.play(p.pick(state), { cycles: p.pack.total(p.pick(state)) / p.pack.fps(p.pick(state)) < 1.5 ? 2 : 1 });
    if (state === 'faint' || state === 'slip') await p.play(p.pick('revive'));
  });
};
function buttons() {
  const { pack } = now,
    with_ = k => () => {
      const lead = pack.scenes.find(x => x.id === k).starts === 'them' ? null : own();
      world.together.play(`${pack.id}:${k}`, lead, true);
    };
  const last = panels?.now(),
    list = [
      ...group(
        'Moments',
        'Full buttons play a drawing of yours, the others are stood in for.',
        ...Object.keys(STATES)
          .filter(s => pack.states[s])
          .map(s => button(s, () => shown(s), { title: STATES[s], className: pack.missing.includes(s) ? 'rest' : '' })),
      ),
      ...group('Special moves', '', ...pack.acts.map(x => button(x.name, () => own()?.special(x.id)))),
      ...group('Easter eggs', '', ...pack.secrets.map(x => button(x.name, () => own()?.secret(x.id)))),
      ...group(
        'With the others',
        '',
        ...pack.scenes.map(x => button(x.name, with_(x.id))),
        button('Party', () => world.together.play('party', own(), true)),
        button('Race', () => world.together.play('race', own(), true)),
      ),
      ...group(
        'Things and food',
        '',
        ...pack.things.map(x => button(x.name, () => own()?.fetch(x.id))),
        ...pack.foods.map(x => button(x.name, () => feed(x.id))),
      ),
      ...group(
        'Looks',
        '',
        ...pack.wear.map(x =>
          button(x.name, () => (x.id === 'plain' ? mascots.wear(pack.id, 'plain') : mascots.putOn(pack.id, x.id))),
        ),
        ...(pack.colours.length > 1 ? pack.colours.map(x => button(x.name, () => mascots.colour(pack.id, x.id))) : []),
      ),
    ];
  panels = tabs($('try'), list, last);
}
const feed = id => {
  mascots.save.pets[now.pack.id].snacks[id] = 5;
  own()?.feed(id);
};
const problems = (title, l) => [
  make('h3', { textContent: title }),
  make('ul', {}, ...l.map(p => make('li', {}, ...(p.at ? [make('code', { textContent: p.at }), ' '] : []), p.text))),
];
async function look(files, first) {
  if (!files.length) return;
  const l = await Promise.all(
      [...files].slice(0, 60).map(async f => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) })),
    ),
    r = await open(l, { taken: built, known: built }),
    errors = r.problems.filter(p => p.level === 'error'),
    tips = r.problems.filter(p => p.level !== 'error');
  if (r.pack) {
    for (const p of mascots.packs.filter(x => x.custom && x.id !== r.pack.id)) mascots.remove(p.id);
    now = r;
    mascots.add(r.pack, true);
    buttons();
    faces();
    $('save').hidden = !!first;
  }
  $('report').replaceChildren(
    ...(errors.length
      ? problems('Not yet. This is in the way:', errors)
      : first
        ? []
        : [make('h3', { textContent: `${r.pack.name} works` })]),
    ...(tips.length ? problems(errors.length ? 'And this could be better:' : 'This could be better:', tips) : []),
  );
  if (!first) (r.pack ? stage : $('report')).scrollIntoView({ block: 'center' });
}

/* who else is there */
const faces = () => {
  const l = mascots.settings.pets;
  $('who').replaceChildren(
    $('who').firstElementChild,
    ...packs.map(p => {
      const b = button(p.name, () => {
        const on = mascots.settings.pets;
        mascots.set({ pets: on.includes(p.id) ? on.filter(x => x !== p.id) : [...on, p.id] });
        faces();
      });
      b.prepend(portrait(p, p.wear[0].id));
      b.ariaPressed = String(l.includes(p.id));
      return b;
    }),
  );
};

$('open').onclick = () => $('file').click();
$('file').onchange = e => {
  const l = [...e.target.files];
  e.target.value = '';
  look(l);
};
let over = 0;
for (const [k, n] of [
  ['dragenter', 1],
  ['dragleave', -1],
])
  addEventListener(k, e => {
    if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
    over = Math.max(0, over + n);
    $('drop').hidden = !over;
  });
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', e => {
  e.preventDefault();
  over = 0;
  $('drop').hidden = true;
  look([...e.dataTransfer.files]);
});
$('save').onclick = () => {
  const a = make('a', {
    href: URL.createObjectURL(new Blob([now.file], { type: 'application/zip' })),
    download: `${now.pack.id}.mascot`,
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
$('copy').onclick = async () => {
  await navigator.clipboard.writeText($('ask').textContent);
  $('copy').textContent = 'Copied';
  setTimeout(() => ($('copy').textContent = 'Copy'), 1600);
};

/* the reference, from the same table the check uses */
$('tables').append(
  ...tables().map(t => {
    const two = !t.rows.some(r => r.says);
    return make(
      'details',
      { open: t.id === '', id: `f-${t.id || 'file'}` },
      make('summary', {}, ...text(t.title)),
      ...(t.about ? [make('p', {}, ...text(t.about))] : []),
      make(
        'div',
        { className: 'table' },
        make(
          'table',
          {},
          make(
            'thead',
            {},
            make(
              'tr',
              {},
              ...(two ? ['Name', 'What it is'] : ['Field', 'What it holds', 'What it is for']).map(x =>
                make('th', { textContent: x }),
              ),
            ),
          ),
          make(
            'tbody',
            {},
            ...t.rows.map(r =>
              make(
                'tr',
                {},
                make('td', {}, make('code', { textContent: r.name }), ...(r.need ? [make('i', { textContent: ' needed' })] : [])),
                ...(two ? [] : [make('td', {}, ...text(r.says))]),
                make('td', {}, ...text(r.about)),
              ),
            ),
          ),
        ),
      ),
    );
  }),
);

const sheet = new Image();
sheet.onload = () => {
  const c = $('sheet');
  c.width = sheet.width;
  c.height = sheet.height;
  c.getContext('2d').drawImage(sheet, 0, 0);
};
sheet.src = 'starter/morel.png';
faces();
const starter = await fetch('site/morel.mascot');
if (starter.ok) await look([new File([await starter.arrayBuffer()], 'morel.mascot')], true);

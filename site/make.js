/* The page for making a mascot of your own: it opens a file the way the plugin does, says what is wrong, and lets you try it. */
import { tabs } from './tabs.js?v=131';
import { sameLevel, sounds } from './sounds.js?v=131';
import { STATES, createMascots, css, edit, open, packs, tables, written } from '../dist/pixel-mascots.mjs';
import { soundLab } from './sound-lab.js?v=131';
import { lookLab } from './look-lab.js?v=131';
import { portrait } from './wardrobe.js?v=131';
import { TOGETHER } from './friends.js?v=131';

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
    base: Math.floor((stage.clientHeight - $('box').offsetHeight) / k),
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
  key: sameLevel('pixel-mascots-page-make'),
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
    ({ found: `Easter egg: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', thingTip: `Brought by ${v.name}\nClick to use, right-click to remove`, open: v.name })[key] || '',
});
mascots.mount($('layer'));
sounds($('stage'), mascots);
const world = mascots.world;
let panels = null;
const who = make('fieldset', { className: 'cast', id: 'who' }, make('legend', { textContent: 'Who is there' }));
let now = null; // what open() gave for the one on the stage

/* further down the page you wouldn't see what it does */
const see = () => stage.getBoundingClientRect().bottom < 180 && stage.scrollIntoView({ block: 'start' });
const button = (label, onclick, more = {}) => {
  const b = make('button', { type: 'button', textContent: label, ...more });
  b.onclick = () => {
    world.touched = performance.now();
    onclick(b);
    see();
  };
  return b;
};
const own = () => mascots.pet(now.pack.id);

/* One tab: buttons on the left, and on the right how the one you pressed is made.
   items: [{ label, go, how: [words, field, value], rest }]; `field` is where in mascot.json it stands */
const picked = {};
const group = (title, about, items, extra = []) => {
  if (!items.length) return [];
  const words = make('p'),
    code = make('pre', { tabIndex: 0 }),
    l = items.map(x => {
      const b = button(
        x.label,
        () => {
          tell(x, b);
          x.go();
        },
        { className: x.rest ? 'rest' : '', title: x.title || '' },
      );
      return b;
    });
  const tell = ({ label, how: [say, field, value] }, b) => {
    picked[title] = label;
    for (const x of l) x.ariaPressed = String(x === b);
    words.replaceChildren(...text(say));
    code.hidden = !field;
    if (field) code.textContent = `"${field}": ${written(value)}`;
  };
  /* before you press one it already shows the first that has something to show */
  const at = items.findIndex(x => x.label === picked[title]);
  if (at < 0) {
    tell(items.find(x => x.how[1]) || items[0]);
    delete picked[title];
  } else tell(items[at], l[at]);
  return [
    {
      name: title,
      body: make(
        'div',
        { className: 'lab' },
        make('div', {}, ...extra, make('div', { className: 'do' }, ...l), make('p', { className: 'note' }, ...text(about))),
        make('aside', {}, make('h3', { textContent: 'How it is made' }), words, code),
      ),
    },
  ];
};
const LABELS = { quiet: 'Quiet mode', moment: 'Now and then', compacting: 'A chat tidies up' };
const short = s => s.split(/\. |, only/)[0];
const play = (id, more) => {
  const p = own();
  if (!p || p.gone) return;
  p.go(async () => {
    const n = p.pack.total(id) / p.pack.fps(id) < 1.5 ? 3 : 1;
    await p.play(id, { cycles: p.pack.anims[id]?.once ? 1 : n });
    if (more) await p.play(p.pick(more));
  });
};
const shown = state => play(own().pick(state), ['faint', 'slip'].includes(state) && 'revive');
function buttons() {
  const { pack, mascot } = now,
    from = (field, id) => (mascot[field] || []).find(x => x.id === id),
    /* what isn't in the file is something every mascot gets */
    how = (field, id, words, given) => (from(field, id) ? [words, field, [from(field, id)]] : [given]),
    animation = n => mascot.animations?.[n],
    drawn = Object.keys(pack.anims).filter(n => pack.anims[n].group === 'Drawn' && n !== 'auto-eat'),
    moment = s => {
      const n = pack.states[s][0];
      if (pack.missing.includes(s))
        return [
          'There is no drawing for this, so the player moves the standing one. Draw a row for it, say which, and that is used:',
          'animations',
          { [s]: { row: 11 } },
        ];
      return [
        n === s ? 'It has a drawing of its own.' : `It uses \`${n}\`. An animation can be for several moments, see \`for\`.`,
        animation(n) && 'animations',
        { [n]: animation(n) },
      ];
    },
    with_ = k => () => {
      const scene = pack.scenes.find(x => x.id === k),
        lead = scene.starts === 'them' ? null : own();
      /* one that is only for friends or rivals: here they are that at once, so you can see it */
      if (scene.only)
        for (const q of world.pets) if (q.id !== pack.id) mascots.save.bonds[[pack.id, q.id].sort().join('|')] = TIES[scene.only];
      world.together.play(`${pack.id}:${k}`, lead, true);
    };
  const WHERE = {
    head: 'Goes on the head and follows it.',
    neck: 'Goes round the neck. `behind` puts it behind the body, such as a cape.',
    hand: 'Is held in the hand. `pin` is the spot of the picture that sits there.',
    full: 'The whole sheet once more in other clothes, laid out the same.',
  };
  const last = panels?.now(),
    list = [
      ...group(
        'Drawings',
        'What is on its sheet. Only standing and walking are needed.',
        drawn.map(n => ({
          label: pack.anims[n].name,
          go: () => play(n),
          how: [
            animation(n)?.intro
              ? 'A row of the sheet. `intro` and `outro` are the pictures that play only once, such as taking something out and putting it away.'
              : animation(n)?.times
                ? 'A row of the sheet. `times` says how long each picture stays, so a blink can be short.'
                : animation(n)?.from
                  ? 'Two animations can share a row: `from` is the first column.'
                  : animation(n)?.hand
                    ? 'A row of the sheet. `hand` and `neck` say where they are in each picture, so clothes move along.'
                    : animation(n)
                      ? 'A row of the sheet, and how many pictures a second.'
                      : 'Comes from the tag of that name in Aseprite.',
            animation(n) && 'animations',
            { [n]: animation(n) },
          ],
        })),
      ),
      ...group(
        'Moments',
        'When something happens in a chat or on the page. Outlined ones have no drawing and still work.',
        Object.keys(STATES)
          .filter(s => pack.states[s])
          .map(s => ({
            label: LABELS[s] || short(STATES[s]),
            title: s,
            go: () => shown(s),
            how: moment(s),
            rest: pack.missing.includes(s),
          })),
      ),
      ...group(
        'Moves',
        'What you can ask it for.',
        pack.acts.map(x => ({
          label: x.name,
          go: () => own()?.special(x.id),
          how: how('tricks', x.id, 'One animation with `play`, or a list of `steps` that happen one after another.'),
        })),
      ),
      ...group(
        'Secrets',
        'Easter eggs happen by themselves now and then. In the plugin people have to find them.',
        pack.secrets.map(x => ({
          label: x.name,
          go: () => {
            if (x.wear && !mascots.isOn(pack.id, x.wear[0])) mascots.putOn(pack.id, x.wear[0]);
            own()?.secret(x.id);
          },
          how: how(
            'secrets',
            x.id,
            {
              wall: 'Happens when you throw it against the side of the window.',
              space: 'Happens when you throw it out at the top.',
            }[x.on] ||
              (from('secrets', x.id)?.stolen &&
                'A list of steps, and in `stolen` another ending for when somebody steals the show.') ||
              (x.wear
                ? 'Only happens while it wears the right thing: `wear`.'
                : x.level
                  ? 'Only from a certain level on: `level`. It also asks something with `if`.'
                  : 'A list of steps. `hint` is all people read before they find it.'),
            'A mascot without easter eggs gets three simple ones.',
          ),
        })),
      ),
      ...group(
        'Together',
        'The others know nothing about yours and still play with it.',
        [
          ...pack.scenes.map(x => ({
            label: x.name,
            go: with_(x.id),
            how: how(
              'together',
              x.id,
              x.starts === 'them'
                ? 'The other one starts this. `who` says whose step it is.'
                : x.only
                  ? 'Only happens between `friends` or `rivals`, whichever you say.'
                  : '`"who": "them"` is a step for the other one. `mood` makes them friends or rivals.',
            ),
          })),
          ...[
            ['Party', 'party'],
            ['Race', 'race'],
          ].map(([label, id]) => ({
            label,
            go: () => world.together.play(id, own(), true),
            how: ['Every mascot can do this. There is nothing to write.'],
          })),
        ],
        [who],
      ),
      ...group('Things', 'What it brings you, and what it eats.', [
        ...pack.things.map(x => ({
          label: x.name,
          go: () => own()?.fetch(x.id),
          how: how(
            'things',
            x.id,
            x.says
              ? 'Says one of its `sayings` when you click it.'
              : x.gives === 'friend'
                ? 'Click it, and a little one comes out.'
                : 'It puts this down. The rest happens when you click it.',
            'A mascot without things of its own brings these.',
          ),
        })),
        ...pack.foods.map(x => ({
          label: x.name,
          go: () => feed(x.id),
          how: how(
            'foods',
            x.id,
            'A picture is enough. With a `rarity` it costs coins.',
            'A mascot without foods of its own eats these.',
          ),
        })),
      ]),
      ...group('Looks', 'One for the head, the neck and the hand can be on at once.', [
        ...pack.wear.map(x => ({
          label: x.name,
          go: () => (x.id === 'plain' ? mascots.wear(pack.id, 'plain') : mascots.putOn(pack.id, x.id)),
          how: x.id === 'plain' ? ['Takes everything off.'] : how('outfits', x.id, WHERE[from('outfits', x.id)?.on]),
        })),
        ...(pack.colours.length > 1 ? pack.colours : []).map(x => ({
          label: x.id === 'own' ? 'Its own colours' : x.name,
          go: () => mascots.colour(pack.id, x.id),
          how:
            x.id === 'own'
              ? ['The colours it is drawn in.']
              : how('colours', x.id, 'No new drawings: `swap` says which colour turns into which.'),
        })),
      ]),
      ...group(
        'Reactions',
        'Its answer to something, instead of the usual one.',
        (mascot.when || []).map((x, i) => ({
          label: { arrives: 'Somebody arrives' }[x.on] || short(STATES[x.on] || x.on),
          go: () => {
            const p = own(),
              q = world.pets.find(y => y !== p && !y.gone);
            p?.go(() => p.respond(pack.reacts[i], q));
          },
          how: ['`on` is what happens, `often` how likely it is to do this.', 'when', [x]],
        })),
      ),
    ];
  list.push({ name: 'Looking', body: looking.build(now) }, { name: 'Sounds', body: lab.build(now) });
  panels = tabs($('try'), list, last);
}
/* Writes something in its file, and the one on the stage changes on the spot */
let queue = Promise.resolve();
const change = fn =>
  (queue = queue.then(async () => {
    const bytes = await edit(now.file, fn),
      r = await open([{ name: `${now.pack.id}.mascot`, bytes }], { taken: built, known: built });
    if (!r.pack) return console.warn(r.problems);
    now = { ...r, pack: Object.assign(now.pack, r.pack) };
    $('save').hidden = false;
    return now;
  }));
const looking = lookLab({ make, text, change, own });
const lab = soundLab({ mascots, make, text, change, see, shown: s => shown(s) });
/* how much they like each other, see tie() in player/rules.js */
const TIES = { friends: 6, rivals: -6 };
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
  who.replaceChildren(
    who.firstElementChild,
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
      { id: `f-${t.id || 'file'}` },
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

faces();
const starter = await fetch('site/morel.mascot');
if (starter.ok) await look([new File([await starter.arrayBuffer()], 'morel.mascot')], true);

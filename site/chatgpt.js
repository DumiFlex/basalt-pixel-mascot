/* The tab that turns the mascot on the stage, as it is dressed, into a floating pet for the ChatGPT app: how it looks there, what
   it plays when, and the file. What a pet is, is in pet.mjs; the file is made in pet-worker.mjs. */
import { paint } from '../dist/pixel-mascots.mjs';
import { PLAYS, ROUNDS, ROWS, TRICKS, checked, installer, named, offers, petOf, rowOf } from './pet.mjs?v=129';

const make = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
const button = (textContent, onclick, className = '') => make('button', { type: 'button', textContent, onclick, className });
const NOW = {
  idle: ['Nothing going on', 'now and then, while nothing is going on'],
  running: ['A chat works', 'when a chat starts to work'],
  waiting: ['It needs you', 'when a chat needs you'],
  review: ['An answer is there', 'when an answer is there'],
  failed: ['Something failed', 'when something failed'],
  jumping: ['Pointer on it', 'when your pointer is on it'],
  waving: ['Saying hello', 'to say hello'],
};
const FEW = 12,
  FPS = 16;

/* which line for the terminal fits. '' on a phone or tablet; an iPad says that it is a Mac */
const systemOf = ({ userAgentData, userAgent, platform, maxTouchPoints }) => {
  const name = userAgentData?.platform || platform || '';
  if (/android|iphone|ipad|ipod/i.test(userAgent) || (/mac/i.test(name) && maxTouchPoints > 1)) return '';
  return /mac/i.test(name) ? 'mac' : /linux|bsd|cros|chrome os/i.test(name) ? 'linux' : 'windows';
};

/* look(): { wear, colour } of the one on the stage. change(): shows the outfits */
export function chatgpt(box, pack, { look, still, change }) {
  const key = `pixel-mascots-chatgpt-${pack.id}`,
    system = systemOf(navigator),
    mac = system === 'mac',
    windows = system === 'windows',
    folder = windows ? '%USERPROFILE%\\.codex\\pets' : '~/.codex/pets';
  let choice = {},
    state = 'idle',
    since = 0,
    pet = null,
    dressed = '',
    fitting = null,
    all = false,
    busy = false;
  try {
    choice = checked(pack, JSON.parse(localStorage.getItem(key)));
  } catch {}

  /* ---- how it looks there ---- */
  const screen = make('canvas', { className: 'cg-pet', role: 'img', ariaLabel: `${pack.name} over the ChatGPT app` }),
    states = make('div', { className: 'chips', role: 'group', ariaLabel: 'What is going on' }),
    show = (c, p) => {
      if (c.shown === p.key) return;
      c.shown = p.key;
      const px = Array.from({ length: p.w * p.h }, (_, i) => {
        const [x, y] = [p.x + (i % p.w), p.y + Math.floor(i / p.w)];
        return x >= 0 && y >= 0 && x < p.W && y < p.H ? p.px[y * p.W + x] : null;
      });
      paint(c, p.w, p.h, px);
    };
  for (const [id, [name]] of Object.entries(NOW))
    states.append(
      Object.assign(
        button(name, () => go(id)),
        { id: `cg-${id}` },
      ),
    );
  function go(id) {
    if (id !== state) all = false;
    state = id;
    since = performance.now();
    draw();
  }

  /* ---- what it plays ---- */
  const says = make('p', { className: 'cg-what' }),
    tiles = make('div', { className: 'cg-moves', role: 'group' }),
    more = button('', () => {
      all = true;
      draw();
    }),
    signs = make('input', { type: 'checkbox', onchange: () => pick({ ...choice, signs: signs.checked ? undefined : false }) }),
    ours = button('Back to our picks', () => pick({}), 'mix'),
    now = () => ({ ...PLAYS[pack.id], ...choice });
  function pick(next) {
    choice = checked(pack, next);
    try {
      localStorage.setItem(key, JSON.stringify(choice));
    } catch {}
    dressed = '';
    since = performance.now();
    draw();
  }
  function press(a) {
    if (state !== 'idle') return pick({ ...choice, [state]: a });
    const { tricks } = now();
    pick({ ...choice, tricks: tricks.includes(a) ? tricks.filter(x => x !== a) : [...tricks, a].slice(-TRICKS) });
  }
  /* a tile shows the middle of the animation, and all of it while you point at it */
  function tile(a) {
    const c = make('canvas', { ariaHidden: 'true' }),
      b = make('button', { type: 'button' }, c, pack.anims[a].name);
    b.move = a;
    b.canvas = c;
    b.onclick = () => press(a);
    b.onpointerenter = b.onfocus = () => {
      b.from = performance.now();
      live = b;
    };
    b.onpointerleave = b.onblur = () => {
      if (live === b) live = null;
      frame(b, 0.45);
    };
    return b;
  }
  let live = null,
    laid = '';
  const frame = (b, k) => show(b.canvas, pet.move(b.move, k));

  /* ---- the file ---- */
  const title = make('h3'),
    get = button('Download for ChatGPT', download, 'main'),
    note = make('p', { className: 'cg-note', role: 'status' }),
    small = make('canvas'),
    mine = make('b'),
    address = make('code', { textContent: folder }),
    command = make('code', { className: 'cg-line', tabIndex: 0 }),
    copier = (name, from) => {
      const b = button(name, async () => {
        try {
          await navigator.clipboard.writeText(from.textContent);
          b.textContent = 'Copied';
        } catch {
          getSelection().selectAllChildren(from);
          b.textContent = mac ? 'Press Cmd+C' : 'Press Ctrl+C';
        }
        setTimeout(() => (b.textContent = name), 1800);
      });
      return b;
    },
    worker = () => new Worker(new URL('./pet-worker.mjs?v=129', import.meta.url), { type: 'module' });
  function download() {
    if (busy) return;
    busy = true;
    const w = worker(),
      done = text => {
        w.terminate();
        busy = false;
        get.textContent = 'Download for ChatGPT';
        note.textContent = text;
      };
    get.textContent = 'Drawing, 0 %';
    note.textContent = '';
    w.onerror = () => done('That didn’t work in this browser. Try a current Firefox, Chrome or Edge.');
    w.onmessage = ({ data }) => {
      if (data.done !== undefined) return void (get.textContent = `Drawing, ${Math.floor(data.done * 100)} %`);
      const a = make('a', {
        href: URL.createObjectURL(new Blob([data.bytes], { type: 'application/zip' })),
        download: data.name,
      });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      done(`${data.name} is in your downloads.`);
    };
    w.postMessage({ id: pack.id, look: look(), choice });
  }

  /* ---- all of it ---- */
  function draw() {
    const l = look(),
      worn = JSON.stringify(l);
    if (worn !== dressed) {
      dressed = worn;
      pet = petOf(pack, l, choice);
      screen.shown = '';
      laid = '';
      const made = named(pack, l, choice);
      title.textContent = made.name;
      mine.textContent = made.name;
      show(small, pet.at(0, 0));
      if (system) command.textContent = installer(made, system);
    }
    for (const b of states.children) b.ariaPressed = String(b.id === `cg-${state}`);
    says.textContent = `What ${pack.name} does ${NOW[state][1]}${state === 'idle' ? `. Pick up to ${TRICKS}.` : '.'}`;
    tiles.ariaLabel = says.textContent;
    const list = fitting ? offers(pack, state, fitting) : [],
      on = [now()[state === 'idle' ? 'tricks' : state]].flat(),
      seen = list.filter((a, i) => all || i < FEW || on.includes(a)),
      lay = `${worn} ${seen}`;
    if (lay !== laid) {
      laid = lay;
      /* the button that was just pressed keeps the focus */
      const had = tiles.contains(document.activeElement) && document.activeElement.move;
      live = null;
      tiles.replaceChildren(...seen.map(tile));
      for (const b of tiles.children) {
        frame(b, 0.45);
        if (b.move === had) b.focus({ preventScroll: true });
      }
    }
    for (const b of tiles.children) b.ariaPressed = String(on.includes(b.move));
    more.hidden = seen.length >= list.length;
    more.textContent = `Show all ${list.length}`;
    signs.checked = choice.signs !== false;
    ours.hidden = !Object.keys(choice).length;
  }
  function tick(t) {
    requestAnimationFrame(tick);
    if (box.hidden || document.hidden) return;
    if (JSON.stringify(look()) !== dressed) draw();
    if (!fitting) return void ask();
    /* the app shows a state for three rounds of its row and then lets the pet idle, even when the chat goes on */
    const row = rowOf(state);
    if (row && t - since > ROWS[row].times.reduce((a, b) => a + b) * ROUNDS + 1500) since = t;
    const over = row && t - since > ROWS[row].times.reduce((a, b) => a + b) * ROUNDS;
    show(screen, pet.at(over ? 0 : row, still ? 0 : Math.floor(((t - since) / 1000) * FPS) / FPS));
    if (live && !still) frame(live, ((t - live.from) / 1000 / pet.seconds(live.move)) % 1);
  }
  let asked = false;
  function ask() {
    if (asked) return;
    asked = true;
    const w = worker();
    w.onmessage = ({ data }) => {
      fitting = data.fitting;
      w.terminate();
      draw();
    };
    w.onerror = () => {
      fitting = [];
      draw();
    };
    w.postMessage({ id: pack.id });
  }

  const mark = n => make('i', { textContent: n }),
    spot = (name, n) => make('span', { className: n ? 'on' : '' }, name, ...(n ? [mark(n)] : [])),
    todo = (what, rest, verb) => make('li', {}, `${verb} `, make('b', { textContent: what }), ` ${rest}`);
  const step = (name, ...text) => make('li', {}, make('b', { textContent: name }), ' ', ...text);
  box.append(
    make(
      'div',
      { className: 'cg' },
      make(
        'div',
        {},
        make(
          'div',
          { className: 'cg-app' },
          screen,
          make('div', { className: 'cg-bar', ariaHidden: 'true' }, make('span', { textContent: 'Ask anything' }), make('i')),
        ),
        states,
      ),
      make(
        'div',
        { className: 'cg-side' },
        title,
        make('p', {
          textContent: `Take ${pack.name} to the ChatGPT app, dressed as on the stage above. As a floating pet ${pack.name} stays over your windows and reacts to your chats.`,
        }),
        make('div', { className: 'cg-go' }, system ? get : '', button('Change the outfit', change, 'mix')),
        note,
        !system
          ? make(
              'p',
              {},
              make('b', { textContent: 'Open this page on a computer.' }),
              ' Floating pets need the ChatGPT app for Windows, Mac or Linux, not the one for phones.',
            )
          : make(
              'ol',
              {},
              step('Download it', 'with the button above.'),
              step(
                'Put it in the pets folder.',
                `${windows ? 'Press Start, type PowerShell, open it' : mac ? 'Open Terminal' : 'Open a terminal'}, paste this line and press Enter. It unpacks the download there, says what comes next and opens the settings of ChatGPT.`,
                command,
                copier('Copy the command', command),
                make(
                  'p',
                  { className: 'cg-why' },
                  make('b', { textContent: 'Why a command?' }),
                  ' The ChatGPT app has no button to import a finished pet. It looks for pets in a folder on your computer, and this line puts yours there. It downloads nothing and changes nothing else.',
                ),
                make(
                  'details',
                  {},
                  make('summary', { textContent: 'Or by hand' }),
                  'Open Mini & Pets in the settings of ChatGPT once, then open the download and drag the folder in it to ',
                  address,
                  mac
                    ? '. In Finder, Go to Folder takes you there.'
                    : windows
                      ? '. Paste that into the address bar of a folder window.'
                      : '. Press Ctrl+L in a folder window to type that.',
                  copier('Copy the address', address),
                ),
              ),
              step(
                'Pick it in ChatGPT.',
                'The settings open on another page, and ChatGPT looks for new pets only when you tell it to:',
                make(
                  'div',
                  {
                    className: 'cg-where',
                    role: 'img',
                    ariaLabel:
                      '1: Mini & Pets in the list on the left. 2: the round arrow next to My pets. 3: your pet. 4: Show mini at the top.',
                  },
                  make('div', { className: 'cg-menu' }, spot('General'), spot('Personalization'), spot('Mini & Pets', 1)),
                  make(
                    'div',
                    { className: 'cg-page' },
                    make('div', {}, make('strong', { textContent: 'Mini & Pets' }), spot('Show mini', 4)),
                    make('div', {}, make('strong', { textContent: 'My pets' }), spot('↻', 2), spot('Create pet')),
                    make('div', { className: 'cg-card' }, small, mine, mark(3)),
                  ),
                ),
                make(
                  'ol',
                  { className: 'cg-press' },
                  todo('Mini & Pets', 'on the left.', 'Click'),
                  todo('the round arrow', 'next to My pets. It is called Refresh.', 'Press'),
                  todo('your pet.', '', 'Click'),
                  todo('Show mini', 'at the top, if nothing floats on your screen.', 'Press'),
                ),
              ),
            ),
        system
          ? make(
              'p',
              { className: 'cg-note' },
              'You need ',
              make('a', { href: 'https://chatgpt.com/download', textContent: 'the ChatGPT app' }),
              ' for Windows, Mac or Linux, where it is still a preview. If it is closed, the line starts it. The pet stays on your computer and makes no sound. For another outfit or other moves, download it again: each one is a pet of its own.',
            )
          : '',
      ),
    ),
    make(
      'div',
      { className: 'cg-plays' },
      make(
        'div',
        { className: 'pick' },
        says,
        make('div', { className: 'cg-opts' }, make('label', {}, signs, 'Signs beside the head'), ours),
      ),
      tiles,
      more,
    ),
  );
  more.className = 'main';
  requestAnimationFrame(tick);
}

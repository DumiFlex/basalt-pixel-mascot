/* The Sounds tab of make.html: a ready-made voice, an instrument, and which picture of a drawing makes which sound.
   Everything you press is heard at once and written into the file. */
import { INSTRUMENTS, NOISES, TUNES, VOICES, WORDS, paint, written } from '../dist/pixel-mascots.mjs';

const SAYS = {
    hello: 'Hello',
    happy: 'Happy',
    sad: 'Sad',
    scared: 'Scared',
    yawn: 'Yawns',
    hm: 'Thinks',
    laugh: 'Laughs',
    angry: 'Angry',
    effort: 'Pushes hard',
    call: 'Calls out',
  },
  PLAYS = {
    trumpet: 'Trumpet',
    guitar: 'Guitar',
    keys: 'Keyboard',
    marimba: 'Marimba',
    accordion: 'Accordion',
    tuba: 'Tuba',
    drums: 'Drums',
    microphone: 'Sings lead',
    voice: 'Hums along',
  },
  big = s => s[0].toUpperCase() + s.slice(1),
  wait = ms => new Promise(r => setTimeout(r, ms));

export function soundLab({ mascots, make, text, change, see, shown }) {
  const { sounds } = mascots.world;
  let now = null, // what open() gave
    anim = '', // the drawing on the timeline
    at = 0, // the picture chosen there
    run = 0, // the preview that is playing
    ui = {};
  const pack = () => now.pack,
    voice = () => pack().sounds.voice,
    /* pressing something here is asking for a sound */
    loud = () => {
      if (!mascots.settings.sound) {
        mascots.set({ sound: true });
        clearTimeout(sounds.soon);
      }
      sounds.touch();
    },
    hear = what => {
      loud();
      return what ? sounds.play(pack(), what) : 0;
    },
    press = (label, onclick, props = {}) => make('button', { type: 'button', onclick, ...props }, label);
  /* a few words one after another; the next press cuts it short */
  let line = 0;
  const speak = async l => {
    const mine = ++line;
    sounds.hush();
    for (const w of l) {
      const long = hear(w);
      await wait(long * 1000 + 90);
      if (mine !== line) return;
    }
  };
  const label = w => (voice() && SAYS[w]) || (WORDS.includes(w) ? `${SAYS[w]} (no voice)` : big(w));

  /* what is in the file about it. Empty things don't stay behind */
  const sound = async more => {
    now = (await change(raw => (raw.sound = { voice: voice() || 'none', ...raw.sound, ...more }))) || now;
    show();
  };
  const place = async l => {
    const n = anim;
    now =
      (await change(raw => {
        const a = ((raw.animations ||= {})[n] ||= {});
        if (l) a.sounds = Object.keys(l).length ? l : false;
        else delete a.sounds;
      })) || now;
    show();
  };

  /* ---- the timeline ---- */
  const placed = () => pack().placed[anim],
    tick = i => Math.max(0, placed().seq.indexOf(i));
  const crop = () => {
    const p = pack(),
      all = Array.from({ length: placed().pictures }, (_, i) => p.draw(anim, tick(i), { shadow: false }));
    let [x0, x1, y0, y1] = [p.W, 0, p.H, 0];
    for (const px of all)
      px.forEach((on, i) => {
        if (!on) return;
        const x = i % p.W,
          y = (i / p.W) | 0;
        [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x + 1), Math.min(y0, y), Math.max(y1, y + 1)];
      });
    return px => {
      const c = make('canvas', { ariaHidden: 'true' }),
        w = x1 - x0,
        h = y1 - y0;
      paint(
        c,
        w,
        h,
        Array.from({ length: w * h }, (_, i) => px[(y0 + ((i / w) | 0)) * p.W + x0 + (i % w)]),
      );
      return c;
    };
  };
  const pictures = () => {
    const cut = crop(),
      l = placed().sounds;
    ui.strip.replaceChildren(
      ...Array.from({ length: placed().pictures }, (_, i) => {
        const what = l[i],
          pic = press(
            cut(pack().draw(anim, tick(i), { shadow: false })),
            () => {
              at = i;
              hear(l[i]);
              choose();
            },
            { className: 'pic', ariaLabel: `Picture ${i + 1}${what ? `, ${label(what)}` : ''}` },
          ),
          cell = make('li', {}, pic);
        if (what) cell.append(chip(i, what));
        return cell;
      }),
    );
    choose();
  };
  const shift = async (from, to) => {
    if (to < 0 || to >= placed().pictures || to === from) return;
    const l = { ...placed().sounds },
      { [from]: what, [to]: other } = l;
    l[to] = what;
    if (other) l[from] = other;
    else delete l[from];
    at = to;
    await place(l);
    ui.strip.children[to]?.querySelector('.chip')?.focus({ preventScroll: true });
    hear(what);
  };
  /* a sound under its picture: drag it, or move it with the arrow keys */
  const chip = (i, what) => {
    const b = press(
      label(what),
      () => {
        at = i;
        hear(what);
        choose();
      },
      { className: 'chip', title: 'Drag it to another picture, or use the arrow keys' },
    );
    b.setAttribute('aria-label', `${label(what)}, on picture ${i + 1}. Arrow keys move it`);
    b.onkeydown = e => {
      const to = { ArrowLeft: i - 1, ArrowRight: i + 1 }[e.key];
      if (to !== undefined) shift(i, to);
      else if (e.key === 'Delete' || e.key === 'Backspace') put('');
      else return;
      e.preventDefault();
    };
    b.onpointerdown = e => {
      if (e.button) return;
      b.setPointerCapture(e.pointerId);
      let to = i,
        moved = false;
      const cells = [...ui.strip.children],
        over = x => {
          const d = cells.map(c => {
            const r = c.getBoundingClientRect();
            return Math.abs(x - (r.left + r.right) / 2);
          });
          return d.indexOf(Math.min(...d));
        };
      b.onpointermove = m => {
        if (!moved && Math.abs(m.clientX - e.clientX) < 5) return;
        moved = true;
        b.style.transform = `translateX(${m.clientX - e.clientX}px)`;
        b.classList.add('held');
        to = over(m.clientX);
        cells.forEach((c, j) => c.classList.toggle('over', j === to));
      };
      b.onpointerup = b.onpointercancel = u => {
        b.onpointermove = b.onpointerup = b.onpointercancel = null;
        b.style.transform = '';
        b.classList.remove('held');
        for (const c of cells) c.classList.remove('over');
        if (!moved) return;
        /* letting go of it is no press */
        b.addEventListener('click', x => x.stopImmediatePropagation(), { capture: true, once: true });
        setTimeout(() => (u.type === 'pointerup' && to !== i ? shift(i, to) : pictures()));
      };
    };
    return b;
  };
  const put = what => {
    const l = { ...placed().sounds };
    if (what) l[at] = what;
    else delete l[at];
    hear(what);
    return place(l);
  };
  const choose = () => {
    at = Math.min(at, placed().pictures - 1);
    [...ui.strip.children].forEach((c, i) => (c.firstElementChild.ariaPressed = String(i === at)));
    ui.which.textContent = `On picture ${at + 1}`;
    ui.what.value = placed().sounds[at] || '';
    ui.auto.disabled = placed().auto;
  };
  /* The drawing with its sounds, twice when it goes round. A picture and its sound come from the same clock */
  const roll = async () => {
    const mine = ++run,
      p = pack(),
      { seq, sounds: l } = placed(),
      fps = p.fps(anim),
      cut = crop(),
      rounds = p.anims[anim].once ? 1 : Math.max(2, Math.ceil(2 / (seq.length / fps)));
    loud();
    line++;
    sounds.hush();
    /* all sounds ready before it starts, or the first ones come late */
    for (const w of new Set(Object.values(l))) sounds.samples(p, w);
    const began = performance.now();
    let last = -1;
    const step = () => {
      if (mine !== run || !ui.view.isConnected) return;
      const f = Math.floor(((performance.now() - began) / 1000) * fps),
        done = f >= seq.length * rounds;
      if (f !== last && !done) {
        const i = seq[f % seq.length];
        if (last < 0 || i !== seq[last % seq.length] || f % seq.length === 0) {
          if (l[i]) sounds.play(p, l[i]);
          ui.view.replaceChildren(cut(p.draw(anim, f % seq.length, { shadow: false })));
          [...ui.strip.children].forEach((c, j) => c.classList.toggle('now', j === i));
        }
        last = f;
      }
      if (done) for (const c of ui.strip.children) c.classList.remove('now');
      else requestAnimationFrame(step);
    };
    step();
  };

  /* everything the way the file has it */
  const show = () => {
    const { mascot } = now,
      s = pack().sounds,
      { pitch = 0, speed = 1 } = mascot.sound || {};
    for (const b of ui.voices.children) b.ariaPressed = String(b.value === (voice() || 'none'));
    for (const b of ui.plays.children) b.ariaPressed = String(b.value === s.plays);
    for (const b of ui.words.children) b.disabled = !voice();
    ui.pitch.value = pitch;
    ui.speed.value = speed;
    ui.pitch.disabled = ui.speed.disabled = !voice();
    ui.pitchSays.textContent = pitch ? `${Math.abs(pitch)} ${pitch > 0 ? 'higher' : 'lower'}` : 'as it is';
    ui.speedSays.textContent = speed === 1 ? 'as it is' : `${speed} times`;
    pictures();
    const a = mascot.animations?.[anim],
      l = { sound: mascot.sound || { voice: voice() || 'none' } };
    ui.code.textContent =
      `"sound": ${written(l.sound)}` +
      (a?.sounds === undefined ? '' : `\n\n"${anim}": {\n  …\n  "sounds": ${written(a.sounds, '  ')}\n}`);
    ui.said.replaceChildren(
      ...text(
        placed().auto
          ? `The sounds of \`${anim}\` are where the player puts them by itself: where the mouth opens, a foot comes down or it lands. Move one, and \`sounds\` is written down.`
          : `\`sounds\` says which picture of \`${anim}\` makes which sound. The first picture is 0.`,
      ),
    );
  };
  const open = () => {
    run++;
    at = Number(Object.keys(placed().sounds)[0] || 0);
    ui.view.replaceChildren(crop()(pack().draw(anim, tick(at), { shadow: false })));
    show();
  };

  const slider = (name, id, min, max, step) => {
    const says = make('output'),
      input = make('input', { type: 'range', id, min, max, step });
    says.htmlFor = id;
    input.oninput = () => {
      const v = Number(input.value);
      says.textContent =
        id === 'pitch' ? (v ? `${Math.abs(v)} ${v > 0 ? 'higher' : 'lower'}` : 'as it is') : v === 1 ? 'as it is' : `${v} times`;
    };
    input.onchange = async () => {
      await sound({ [id]: Number(input.value) });
      speak(['hello', 'happy']);
    };
    ui[id] = input;
    ui[`${id}Says`] = says;
    return make('label', { className: 'slide', htmlFor: id }, make('span', { textContent: name }), input, says);
  };
  const options = (title, l) =>
    make('optgroup', { label: title }, ...l.map(([value, name]) => make('option', { value, textContent: name })));

  const build = given => {
    now = given;
    ui = {};
    const p = pack(),
      drawn = Object.keys(p.placed);
    if (!drawn.includes(anim)) {
      /* the one with the most to hear */
      const many = n => Object.keys(p.placed[n].sounds).length;
      anim = drawn.reduce((a, b) => (many(b) > many(a) ? b : a));
    }
    ui.voices = make(
      'div',
      { className: 'voices', role: 'group', ariaLabel: 'Voice' },
      ...[...Object.entries(VOICES), ['none', { name: 'No voice', about: 'Only steps and other noises' }]].map(([id, v]) => {
        const b = press(
          make('b', { textContent: v.name }),
          async () => {
            await sound({ voice: id });
            if (id !== 'none') speak(['hello', 'laugh', 'call']);
          },
          { value: id },
        );
        b.append(make('small', { textContent: v.about }));
        return b;
      }),
    );
    ui.words = make('div', { className: 'do' }, ...WORDS.map(w => press(SAYS[w], () => speak([w]))));
    ui.plays = make(
      'div',
      { className: 'do' },
      ...[...INSTRUMENTS, 'voice'].map(id =>
        press(
          PLAYS[id] || big(id),
          async () => {
            loud();
            await sound({ plays: id });
            see();
            shown('music');
          },
          { value: id },
        ),
      ),
    );
    ui.pick = make(
      'select',
      {
        id: 'drawing',
        onchange: () => {
          anim = ui.pick.value;
          open();
        },
      },
      ...drawn.map(n => make('option', { value: n, textContent: p.anims[n]?.name || n })),
    );
    ui.pick.value = anim;
    ui.what = make(
      'select',
      { id: 'what', onchange: () => put(ui.what.value) },
      make('option', { value: '', textContent: 'Nothing' }),
      options(
        'Its voice',
        WORDS.map(w => [w, SAYS[w]]),
      ),
      options(
        'Noises',
        Object.entries(NOISES).map(([n, about]) => [n, `${big(n)}: ${about[0].toLowerCase()}${about.slice(1)}`]),
      ),
      options(
        'Tunes',
        TUNES.map(n => [n, big(n)]),
      ),
    );
    ui.which = make('label', { htmlFor: 'what' });
    ui.auto = press('Place them for me', () => place(null));
    ui.view = make('div', { className: 'view' });
    ui.strip = make('ol', { className: 'strip' });
    ui.said = make('p');
    ui.code = make('pre', { tabIndex: 0 });
    const body = make(
      'div',
      { className: 'lab sounds' },
      make(
        'div',
        {},
        make('h3', { textContent: 'Voice' }),
        ui.voices,
        make('div', { className: 'slides' }, slider('Pitch', 'pitch', -12, 12, 1), slider('Speed', 'speed', 0.6, 1.7, 0.1)),
        ui.words,
        make('h3', { textContent: 'In the band' }),
        ui.plays,
        make('p', { className: 'note', textContent: 'No drawing needed: it gets the instrument when the others start to play.' }),
      ),
      make('aside', {}, make('h3', { textContent: 'How it is made' }), ui.said, ui.code),
      make(
        'section',
        { className: 'timeline' },
        make('h3', { textContent: 'Sounds on the pictures' }),
        make(
          'div',
          { className: 'bar' },
          make('label', { htmlFor: 'drawing', textContent: 'Drawing' }),
          ui.pick,
          press('Play it', roll, { className: 'main' }),
          ui.auto,
        ),
        make('div', { className: 'reel' }, ui.view, ui.strip),
        make('div', { className: 'bar' }, ui.which, ui.what),
        make('p', {
          className: 'note',
          textContent:
            'Press a picture to choose its sound. Drag a sound to another picture, or move it with the arrow keys. In the plugin your mascot can be heard from version 1.2.0 on.',
        }),
      ),
    );
    open();
    return body;
  };
  return { build };
}

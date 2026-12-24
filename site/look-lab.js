/* The Looking tab of make.html: click where its eyes are, choose drawings for where the pointer can be, and try it with the
   real one. Everything is written into the file at once. */
import { eyeAt } from './eyes.mjs?v=121';
import { Gaze, paint, written } from '../dist/pixel-mascots.mjs';

const WAYS = { ahead: 'In front of it', up: 'Above it', down: 'Below it', behind: 'Behind it' },
  MOST = 6, // eyes
  clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function lookLab({ make, text, change, own }) {
  let now = null,
    ui = {},
    boxes = [], // in points of the drawing, [left, top, width, height]
    gaze = null,
    dir = 1,
    mouse = null;
  addEventListener('pointermove', e => (mouse = [e.clientX, e.clientY]));
  document.documentElement.addEventListener('pointerleave', () => (mouse = null));

  const press = (label, onclick, props = {}) => make('button', { type: 'button', onclick, ...props }, label),
    looks = () => now.mascot.looks || {};
  const set = async more => {
    now =
      (await change(raw => {
        const l = { ...raw.looks, ...more };
        for (const k of Object.keys(l)) if (l[k] === undefined || l[k] === '' || l[k] === false) delete l[k];
        if (Object.keys(l).length) raw.looks = l;
        else delete raw.looks;
      })) || now;
    const p = own();
    if (p) p.gaze = null; // it may be quicker now
    show();
  };
  /* the file counts in the pixels of the sheet, which can be larger than those of the drawing */
  const save = (at = -1) => {
    const { by } = now.pack.standing,
      [cw, ch] = now.mascot.sheet.cell || [Infinity, Infinity];
    place(at);
    return set({
      eyes: boxes.length
        ? boxes.map(([x, y, w, h]) => {
            const [l, t] = [x * by, y * by];
            return [l, t, Math.min(cw - l, w * by), Math.min(ch - t, h * by)];
          })
        : undefined,
    });
  };

  /* ---- the picture with its eyes ---- */
  const view = () => {
    const { w, h, px } = now.pack.standing,
      on = px.flatMap((c, i) => (c ? [i] : [])),
      xs = on.map(i => i % w),
      ys = on.map(i => (i / w) | 0),
      l = Math.max(0, Math.min(...xs) - 1),
      t = Math.max(0, Math.min(...ys) - 1);
    return { l, t, w: Math.min(w, Math.max(...xs) + 2) - l, h: Math.min(h, Math.max(...ys) + 2) - t };
  };
  /* the point of the drawing under the pointer */
  const under = e => {
    const r = ui.face.getBoundingClientRect(),
      v = view();
    return [v.l + ((e.clientX - r.left) / r.width) * v.w, v.t + ((e.clientY - r.top) / r.height) * v.h];
  };
  const put = (b, [x, y, w, h]) => {
    const v = view();
    Object.assign(b.style, {
      left: `${((x - v.l) / v.w) * 100}%`,
      top: `${((y - v.t) / v.h) * 100}%`,
      width: `${(w / v.w) * 100}%`,
      height: `${(h / v.h) * 100}%`,
    });
  };
  const fit = ([x, y, w, h]) => {
    const { w: W, h: H } = now.pack.standing;
    [w, h] = [clamp(w, 2, W), clamp(h, 2, H)];
    return [clamp(x, 0, W - w), clamp(y, 0, H - h), w, h];
  };
  const place = (focus = -1) => {
    ui.eyes.replaceChildren(
      ...boxes.map((box, i) => {
        const corner = make('i', { ariaHidden: 'true' }),
          b = press(corner, null, { className: 'eye', title: 'Drag to move it, the corner to make it larger' });
        b.setAttribute('aria-label', `Eye ${i + 1}. Arrow keys move it, with Shift they change its size, Delete takes it away`);
        put(b, box);
        b.onkeydown = e => {
          const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
          if (by) {
            const [x, y, w, h] = boxes[i];
            boxes[i] = fit(e.shiftKey ? [x, y, w + by[0], h + by[1]] : [x + by[0], y + by[1], w, h]);
            save(i);
          } else if (e.key === 'Delete' || e.key === 'Backspace') {
            boxes.splice(i, 1);
            save(Math.min(i, boxes.length - 1));
          } else return;
          e.preventDefault();
        };
        b.onpointerdown = e => {
          if (e.button) return;
          e.stopPropagation();
          b.setPointerCapture(e.pointerId);
          const from = under(e),
            was = boxes[i],
            sizing = e.target === corner;
          b.onpointermove = m => {
            const to = under(m),
              [dx, dy] = [Math.round(to[0] - from[0]), Math.round(to[1] - from[1])],
              [x, y, w, h] = was;
            boxes[i] = fit(sizing ? [x, y, w + dx, h + dy] : [x + dx, y + dy, w, h]);
            put(b, boxes[i]);
          };
          b.onpointerup = b.onpointercancel = () => {
            b.onpointermove = b.onpointerup = b.onpointercancel = null;
            if (String(boxes[i]) !== String(was)) save(i);
          };
        };
        return b;
      }),
    );
    if (focus >= 0) ui.eyes.children[focus]?.focus({ preventScroll: true });
    ui.none.disabled = !boxes.length;
    ui.more.disabled = boxes.length >= MOST;
  };
  const add = box => {
    if (boxes.length >= MOST) return;
    boxes.push(fit(box));
    save(boxes.length - 1);
  };

  /* ---- trying it ---- */
  let running = 0;
  const live = () => {
    const mine = ++running;
    let last = performance.now(),
      drawn = '';
    const step = t => {
      if (mine !== running || !ui.live.isConnected) return;
      requestAnimationFrame(step);
      if (t - last < 40 || !ui.live.offsetParent) return;
      const dt = Math.min(0.1, (t - last) / 1000),
        p = now.pack,
        r = ui.live.getBoundingClientRect(),
        id = p.states.idle[0],
        off = p.gaze === false;
      last = t;
      const at = mouse && !off ? { dx: mouse[0] - (r.left + r.right) / 2, dy: mouse[1] - (r.top + r.height * 0.4) } : null,
        side = gaze.step(dt, at, 1, dir);
      if (side) dir = side;
      const flip = dir * p.faces < 0,
        look = gaze.view(flip),
        f = Math.floor((t / 1000) * p.fps(id)),
        px = p.draw(id, f, { cycles: 1e6, shadow: false, flip, dir, ...(look && { gaze: look }) }),
        key = flip + px.join();
      if (key === drawn) return;
      drawn = key;
      paint(ui.live, p.W, p.H, px);
      ui.live.style.transform = flip ? 'scaleX(-1)' : '';
    };
    requestAnimationFrame(step);
  };

  const show = () => {
    const l = looks(),
      quick = l.quick || 3;
    gaze = new Gaze({ ...(now.pack.gaze || {}), patience: Infinity });
    for (const [way, s] of Object.entries(ui.ways)) s.value = l[way] || '';
    ui.quick.value = quick;
    ui.says.textContent = ['', 'slow', 'calm', 'as it is', 'quick', 'at once'][quick];
    ui.off.checked = !!l.off;
    ui.code.hidden = !now.mascot.looks;
    ui.code.textContent = `"looks": ${written(l)}`;
    ui.said.replaceChildren(
      ...text(
        l.off
          ? '`off` keeps it from caring.'
          : now.mascot.looks
            ? '`eyes` are places on the first standing picture: left, top, width, height. What is inside moves about in them.'
            : 'There is nothing to write: without `looks` it leans over a little and turns round.',
      ),
    );
  };

  const build = given => {
    now = given;
    const p = now.pack,
      v = view(),
      { w, px, by } = p.standing,
      cut = Array.from({ length: v.w * v.h }, (_, i) => px[(v.t + ((i / v.w) | 0)) * w + v.l + (i % v.w)]);
    boxes = (looks().eyes || []).map(e => fit(e.map(n => Math.round(n / by))));
    dir = 1;
    ui = { ways: {}, live: make('canvas', { ariaHidden: 'true' }), eyes: make('div'), face: make('div', { className: 'face' }) };
    const pic = make('canvas', { ariaHidden: 'true' });
    paint(pic, v.w, v.h, cut);
    ui.face.style.aspectRatio = `${v.w} / ${v.h}`;
    ui.face.style.width = `min(100%, calc(var(--high) * ${v.w / v.h}))`;
    ui.face.append(pic, ui.eyes);
    ui.face.onclick = e => {
      if (e.target.closest('.eye')) return;
      const [x, y] = under(e).map(Math.floor);
      if (x < 0 || y < 0 || x >= w || y >= p.standing.h) return;
      add(eyeAt(p.standing, x, y));
    };
    ui.more = press('Add an eye', () => add([v.l + (v.w >> 1) - 2, v.t + (v.h >> 1) - 2, 5, 5]));
    ui.none = press('Take them all away', () => {
      boxes = [];
      save();
    });
    const drawings = Object.keys(p.placed).filter(n => !p.states.idle.includes(n)),
      ways = Object.entries(WAYS).map(([way, name]) => {
        const s = (ui.ways[way] = make(
          'select',
          { id: `look-${way}`, onchange: () => set({ [way]: s.value }) },
          make('option', { value: '', textContent: 'By itself' }),
          ...drawings.map(n => make('option', { value: n, textContent: p.anims[n]?.name || n })),
        ));
        return make('label', { htmlFor: s.id }, make('span', { textContent: name }), s);
      });
    ui.says = make('output', { htmlFor: 'quick' });
    ui.quick = make('input', { type: 'range', id: 'quick', min: 1, max: 5, step: 1 });
    ui.quick.onchange = () => set({ quick: Number(ui.quick.value) === 3 ? undefined : Number(ui.quick.value) });
    ui.off = make('input', { type: 'checkbox', onchange: () => set({ off: ui.off.checked }) });
    ui.said = make('p');
    ui.code = make('pre', { tabIndex: 0 });
    const body = make(
      'div',
      { className: 'looking' },
      make(
        'section',
        {},
        make('h3', { textContent: 'Click its eyes' }),
        make('div', { className: 'frame' }, ui.face),
        make('div', { className: 'do' }, ui.more, ui.none),
        make('p', {
          className: 'note',
          textContent:
            'Each box is where an eye can move. Drag it to move it, and its corner to change the size. It should be a little larger than what moves. Eyes of a single pixel or two need none: it leans over instead.',
        }),
      ),
      make(
        'section',
        {},
        make('h3', { textContent: 'Try it' }),
        make('div', { className: 'frame' }, ui.live),
        make('p', {
          className: 'note',
          textContent: 'Move the pointer round it. The one up there on the stage looks as well, until it has seen enough.',
        }),
      ),
      make(
        'section',
        {},
        make('h3', { textContent: 'A drawing of its own for it' }),
        make('div', { className: 'ways' }, ...ways),
        make('p', {
          className: 'note',
          textContent:
            'Instead of moving the eyes. It turns round to the pointer after a moment, so in front and behind are left and right.',
        }),
        make('label', { className: 'slide', htmlFor: 'quick' }, make('span', { textContent: 'How quick' }), ui.quick, ui.says),
        make('div', { className: 'do' }, make('label', {}, ui.off, 'It doesn’t care about the pointer')),
      ),
      make('aside', {}, make('h3', { textContent: 'How it is made' }), ui.said, ui.code),
    );
    place();
    show();
    live();
    return body;
  };
  return { build };
}

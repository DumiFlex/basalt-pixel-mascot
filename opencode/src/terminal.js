/* The mascots in OpenCode's terminal. The whole player runs here, in the terminal's own process, and is drawn as real pictures (pixels.js), or in
   blocks where the terminal can't show any (blocks.js).

   They live on the message box. A plugin can put something next to it (a slot), and from there the drawing finds out where
   the box is. It is drawn where that something stands in the row of things, so lists and windows that open lie over it. */
import { BoxRenderable } from '@opentui/core';
import { Plugin } from '@opencode/plugin/tui';
import { createSheet } from './blocks.js';
import { player as load } from './load.js';
import { createSignals } from './signals.js';
import { painter } from './paint.js';
import { createPixels } from './pixels.js';
import { createPanel } from './terminal-panel.js';

const TALL = { small: 16, large: 28 }, // rows over the message box
  BEAT = 40, // ms from one look at them to the next
  REST = 120, // and while nothing moves
  FINE = /kitty|ghostty|foot/i; // these draw all eight parts of a cell themselves, whatever the font

export default Plugin.define({
  id: 'pixel-mascots',
  setup(ctx) {
    const player = load(),
      { renderer } = ctx,
      sheet = createSheet(player),
      pixels = createPixels(ctx),
      [stored, store] = ctx.storage.store('mascots', {
        initial: { save: null, settings: null, greeted: false, large: false, blocks: 'auto' },
      }),
      copy = v => (v ? JSON.parse(JSON.stringify(v)) : undefined);
    let hosts = [], // what stands next to the message box, the newest last
      saved = null,
      keptAt = 0,
      focused = true,
      last = '',
      place = null, // where the message box is: x, y, w in cells
      pieces = [], // the pictures over it
      timer = null,
      gone = false;

    /* 'pictures', or blocks: 'fine' ones for eight pixels in a cell, 'plain' ones for four quarters */
    const look = () => {
      if (stored.blocks === 'fine' || stored.blocks === 'plain') return stored.blocks;
      if (pixels.ready) return 'pictures';
      return FINE.test(`${renderer.capabilities?.terminal?.name} ${process.env.TERM} ${process.env.TERM_PROGRAM}`)
        ? 'fine'
        : 'plain';
    };
    /* how large a drawn pixel is on the screen, in a picture */
    const scale = () => Math.max(1, Math.round(pixels.cell()[1] / (stored.large ? 2.5 : 5)));
    /* drawn pixels in a cell, across and down, and how high the world is */
    const grain = () => (look() === 'pictures' ? pixels.cell().map(x => x / scale()) : stored.large ? [1, 2] : [2, 4]),
      rows = () => TALL[stored.large ? 'large' : 'small'],
      letters = () => ({ w: grain()[0], h: grain()[1], most: 30 });
    const stage = player.createStage({
      packs: player.packs,
      key: 'opencode-pixel-mascots',
      kept: { save: copy(stored.save), settings: copy(stored.settings) },
      letters: letters(),
      density: 1,
      still: () => false,
      places: [{ id: 'box' }],
      defaults: { sound: false, size: 'small' },
      onKeep(kind, v) {
        saved = { ...saved, [kind]: JSON.parse(v) };
      },
      onOpen() {},
      onPanel(id, tab) {
        panel.show(tab || 'care', id);
        return true;
      },
    });
    const panel = createPanel({
      ctx,
      player,
      stage,
      pixels,
      look,
      own: () => ({ large: !!stored.large, blocks: stored.blocks || 'auto' }),
      setOwn: change => store(d => void Object.assign(d, change)),
    });

    /* ---- what OpenCode is doing ---- */
    const { session } = ctx.data;
    const current = () => {
      const r = ctx.ui.router.current();
      return r.type === 'session' ? r.sessionID : null;
    };
    const signals = createSignals({
      current,
      parentOf: id => session.get(id)?.parentID || null,
      waiting: () => {
        const here = current();
        return (here ? session.family(here) : []).filter(
          id => session.permission.list(id)?.length || session.form.list(id)?.length,
        );
      },
      onMoment: kind => stage.moment(kind),
    });
    const ends = [ctx.data.listen(({ details }) => signals.hear(details.type, details.data))];
    const on = (name, fn) => {
      renderer.on(name, fn);
      ends.push(() => renderer.off(name, fn));
    };
    on('focus', () => (focused = true));
    on('blur', () => (focused = false));

    const behind = () => {
      const [r, g, b] = ctx.theme.background.base.toInts();
      return ((b << 16) | (g << 8) | r | 0xff000000) >>> 0;
    };

    /* ---- next to the message box ---- */
    const host = (id, find) => () => {
      const box = new BoxRenderable(renderer, {
        id: `pixel-mascots-${id}`,
        position: 'absolute',
        left: 0,
        top: 0,
        width: id === 'top' ? '100%' : 1,
        height: 1,
        renderAfter(buf) {
          if (box !== hosts.at(-1)) return;
          place = find(box);
          if (!place) return;
          const [cell, text] = painter(buf, place.x, place.y - rows());
          if (look() === 'pictures') {
            pixels.show(buf, pieces, place.x, place.y - rows());
            if (!covered()) sheet.words(text);
          } else sheet.show(cell, text, behind(), look() === 'fine');
        },
      });
      box.grips = [];
      hosts.push(box);
      if (id !== 'top') return box;
      /* takes no room itself; OpenCode leaves out what has no height, but not what lies in it */
      const flat = new BoxRenderable(renderer, { width: '100%', height: 0 });
      flat.add(box);
      return flat;
    };
    ends.push(
      ctx.ui.slot({ prepend: 'session.composer.top', render: host('top', b => ({ x: b.x, y: b.y, w: b.width })) }),
      ctx.ui.slot({
        prepend: 'prompt.footer',
        render: input => {
          if (input.sessionID) return null;
          return host('home', b => {
            /* the row under the box is part of the same thing as the box itself */
            let up = b.parent;
            while (up && up.y >= b.y - 1) up = up.parent;
            return up && { x: up.x, y: up.y, w: up.width };
          })();
        },
      }),
    );

    /* ---- the pointer: something clear lies over each mascot and moves along ---- */
    let held = null;
    const point = (type, e, button = 0) =>
      place && stage.point(type, (e.x - place.x + 0.5) * grain()[0], (e.y - place.y + rows() + 0.5) * grain()[1], button);
    const grip = box => {
      const g = new BoxRenderable(renderer, {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1,
        height: 1,
        onMouse(e) {
          if (e.type === 'scroll') return;
          if (e.type === 'down') {
            held = g;
            point('down', e, e.button);
          } else if (e.type === 'up' || e.type === 'drag-end') {
            if (held) point('up', e, e.button);
            held = null;
          } else if (e.type === 'out') held || stage.point('out');
          else if (e.type !== 'drop') point('move', e);
          e.preventDefault();
          e.stopPropagation();
        },
      });
      box.add(g);
      box.grips.push(g);
      return g;
    };
    const lay = box => {
      const l = player.hits(),
        [w, h] = grain();
      l.forEach((q, i) => {
        const g = box.grips[i] || grip(box),
          [x, y] = q.dots ? sheet.dots({ x: q.x + 4, y: q.y + 4, size: q.w - 8 }) : [Math.floor(q.x / w), Math.floor(q.y / h)];
        g.visible = true;
        g.left = place.x - box.x + x;
        g.top = place.y - box.y - rows() + y;
        g.width = q.dots ? 3 : Math.max(1, Math.ceil((q.x + q.w) / w) - x);
        g.height = q.dots ? 1 : Math.max(1, Math.ceil((q.y + q.h) / h) - y);
      });
      box.grips.slice(l.length).forEach(g => (g.visible = false));
    };

    /* A window of OpenCode's own darkens everything behind it, but not a picture, which leaves a hole. So they wait */
    const covered = () => ctx.keymap.mode.current() === 'modal';
    /* they stand on the lower edge, so what is left over is at the top */
    const cut = () =>
      pixels.cut(
        sheet.painted,
        scale(),
        Math.round(rows() * pixels.cell()[1] - sheet.painted.h * scale()),
        pixels.under(place.x, place.y - rows(), place.w, rows(), behind()),
      );
    const beat = () => {
      const t0 = performance.now();
      hosts = hosts.filter(b => !b.isDestroyed);
      const box = hosts.at(-1);
      let moves = false;
      if (box && !place) box.requestRender();
      if (box && place?.w > 10) {
        stage.state(signals.read());
        const size = grain();
        stage.letters(letters());
        const list = stage.beat({ width: Math.floor(place.w * size[0]), height: Math.floor(rows() * size[1]), focused });
        sheet.clear(place.w, rows(), size);
        sheet.scene(list);
        pieces = look() === 'pictures' && !covered() ? cut() : [];
        const looks = `${sheet.sum()} ${place.x} ${place.y} ${look()} ${pieces.map(q => [q.x, q.y, q.key])}`;
        moves = looks !== last;
        last = looks;
        lay(box);
        if (moves) box.requestRender();
        if (!stored.greeted && stage.store && !stored.settings?.pets?.length) {
          /* new here: the panel asks who moves in. Only once, and after that there is /mascots */
          store(d => (d.greeted = true));
          panel.show('care');
        }
      }
      moves = panel.beat() || moves;
      if (saved && t0 - keptAt > 1000) keep();
      if (!gone) timer = setTimeout(turn, Math.max(5, (moves ? BEAT : REST) - (performance.now() - t0)));
    };
    const turn = () => {
      try {
        beat();
      } catch (e) {
        /* they must never take OpenCode down with them */
        gone = true;
        ctx.ui.toast.show({ title: 'Pixel mascots', message: `They stopped: ${e?.message || e}`, variant: 'warning' });
      }
    };
    const keep = () => {
      const now = saved;
      saved = null;
      keptAt = performance.now();
      return store(d => void Object.assign(d, now));
    };
    timer = setTimeout(turn, BEAT);

    ctx.keymap.layer(() => ({
      mode: 'global',
      commands: [
        {
          id: 'pixel-mascots.panel',
          title: 'Pixel mascots',
          description: 'Feed them, dress them up, and their settings',
          group: 'Pixel mascots',
          palette: true,
          slash: { name: 'mascots' },
          run: () => panel.show(),
        },
      ],
    }));
    return () => {
      gone = true;
      clearTimeout(timer);
      if (saved) keep();
      for (const end of ends) end?.();
      for (const b of hosts) b.isDestroyed || b.destroy();
      stage.stop();
      pixels.stop();
    };
  },
});

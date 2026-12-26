/* The mascots in OpenCode's terminal. The whole player runs here, in the terminal's own process, and is drawn as real pictures (pixels.js), or in
   blocks where the terminal can't show any (blocks.js).

   The whole screen under the tabs is their page. A plugin can put something next to the message box and into the sidebar (a
   slot), and from there it finds out where the box, the messages and the sidebar are (ground.js). They are drawn where that
   something stands in the row of things, so lists and windows that open lie over them. */
import { BoxRenderable } from '@opentui/core';
import { Plugin } from '@opencode/plugin/tui';
import { createSheet } from './blocks.js';
import { createGround, depths, messagesOf, pageOf, sidebarOf, under } from './ground.js';
import { player as load } from './load.js';
import { createSignals } from './signals.js';
import { NOTES, hearNews, ownEntry } from './news.js';
import { openPage } from './open.js';
import { painter } from './paint.js';
import { createPixels } from './pixels.js';
import { createCare } from './terminal-care.js';
import { createPanel } from './terminal-panel.js';

const BEAT = 20, // ms from one look at them to the next
  REST = 120, // and once nothing has moved for a while:
  AWAY = 500, // and while they are switched off
  CALM = 600,
  LOOKS = 1800000, // from one look whether there is a newer version to the next
  LOOK = 120, // what is behind them is looked at so often, also while they stand still
  FIND = 300, // and from one look for messages to the next
  LITTLE = 28, // rows a window has to have for more than tiny ones
  EDGE = 5, // cells at the edges of the window nobody stands on
  LEAST = 60, // drawn pixels nobody can stand on less than
  ROOM = 6, // how many rows of the list have to be over a message, for somebody on it
  FINE = /kitty|ghostty|foot/i; // these draw all eight parts of a cell themselves, whatever the font

export default Plugin.define({
  id: 'pixel-mascots',
  setup(ctx) {
    const player = load(),
      { renderer } = ctx,
      sheet = createSheet(player),
      pixels = createPixels(ctx),
      [stored, store] = ctx.storage.store('mascots', {
        initial: { save: null, settings: null, greeted: false, large: false, size: '', blocks: 'auto', quick: true },
      }),
      copy = v => (v ? JSON.parse(JSON.stringify(v)) : undefined);
    let hosts = [], // what stands next to the message box, the newest last
      saved = null,
      keptAt = 0,
      focused = true,
      last = '',
      page = null, // the part of the screen they live on: x, y, w, h in cells
      place = null, // where the message box is: x, y, w in cells
      side = null, // what stands in the sidebar
      list = { list: null, cards: [] }, // the messages
      foundAt = 0,
      movedAt = 0,
      paintedAt = 0,
      seen = '',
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
    /* tiny, small or large, as it was picked. It once was only whether they are large */
    const size = () =>
      (stored.size === 'tiny' && look() !== 'pictures' ? 'small' : stored.size) || (stored.large ? 'large' : 'small');
    /* how large a drawn pixel is on the screen, in a picture. In a low window small ones are tiny, or they would fill it */
    const scale = () =>
      Math.max(
        1,
        Math.round(pixels.cell()[1] / (size() === 'large' ? 2.5 : size() === 'tiny' || renderer.height < LITTLE ? 7.5 : 5)),
      );
    /* drawn pixels in a cell, across and down, and how high the world is */
    const grain = () => (look() === 'pictures' ? pixels.cell().map(x => x / scale()) : size() === 'large' ? [1, 2] : [2, 4]),
      letters = () => ({ w: grain()[0], h: grain()[1], most: 30 });
    /* and in how many steps it moves on, so that they glide: one for each pixel of the screen, or for two or three of them */
    const steps = () => (look() === 'pictures' ? [5, 4, 3, 2, 1].find(n => scale() % n === 0) : 1);
    const ground = createGround({ size: grain, page: () => page, edge: EDGE }),
      box = ground.element(() => place && { ...place, h: 3 }),
      /* the sidebar is as high as the screen: they stand on what is at its lower end */
      low = () => {
        const b = bar();
        return b && { x: b.x, y: under(side), w: b.width, h: 1 };
      },
      foot = ground.element(low),
      deep = () => (page && place ? depths(page, place, low(), Math.ceil(LEAST / grain()[0])) : []),
      floors = [0, 1, 2, 3].map(i => ground.element(() => deep()[i] && { ...deep()[i], h: 1 })),
      bar = () => (side && !side.isDestroyed ? sidebarOf(side) : null),
      /* those you can see */
      messages = () => {
        const { list: l, cards } = list;
        return l && !l.isDestroyed
          ? cards.filter(b => !b.isDestroyed && b.y >= l.y + ROOM && b.y < l.y + l.height - 1).map(ground.of)
          : [];
      };
    const stage = player.createStage({
      packs: player.packs,
      key: 'opencode-pixel-mascots',
      kept: { save: copy(stored.save), settings: copy(stored.settings) },
      letters: letters(),
      density: 1,
      still: () => false,
      screens: () =>
        deep().map(q => {
          const [w, h] = grain();
          return { x0: (q.x - page.x) * w, y0: 0, x1: (q.x - page.x + q.w) * w, y1: (q.y - page.y) * h };
        }),
      places: [
        { id: 'box', elements: () => (place ? [box] : []) },
        { id: 'sidebar', fresh: true, elements: () => (bar() ? [foot] : []), shut: () => [true, false] },
        { id: 'chat', fresh: true, high: true, elements: messages },
        { id: 'ceiling', fresh: true, hang: true },
        /* whoever falls lands there: the bottom of the screen is behind the message box */
        { id: 'floor', elements: () => floors.slice(0, deep().length) },
      ],
      defaults: { sound: false, size: 'small', places: ['box', 'sidebar', 'chat', 'ceiling'] },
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
      own: () => ({ size: size(), blocks: stored.blocks || 'auto', quick: stored.quick !== false }),
      setOwn: change => store(d => void Object.assign(d, change)),
      update: () => update(),
      notes() {
        openPage(NOTES);
        ctx.ui.toast.show({ title: 'Pixel mascots', message: `Opened in your browser: ${NOTES}`, variant: 'info' });
      },
    });

    const care = createCare({
      ctx,
      player,
      stage,
      shown: () => stored.quick !== false,
      hide: () => store(d => void (d.quick = false)),
      open: id => panel.show('care', id),
    });

    /* ---- a newer version, which OpenCode finds by itself and can install from here ---- */
    let news = null, // what is still to be told: at first nobody is there to hear it
      newsTimer = null,
      installed = '';
    const where = () => ctx.location ?? ctx.data.location.default(),
      toast = (message, variant) => ctx.ui.toast.show({ title: 'Pixel mascots', message, variant });
    const lookNews = async () => {
      clearTimeout(newsTimer);
      try {
        const x = ownEntry((await ctx.client.plugin.list({ location: where() })).data);
        /* what was installed meanwhile runs after the next start, so here nothing is new anymore */
        if (x) news = installed ? { ...x, version: installed, outdated: false } : x;
      } catch {
        /* an older OpenCode, or it is just going */
      }
      if (!gone) newsTimer = setTimeout(lookNews, LOOKS);
    };
    newsTimer = setTimeout(lookNews, 15000);
    const update = async () => {
      if (panel.updating) return;
      panel.updating = true;
      panel.told = '';
      try {
        const location = where(),
          x = ownEntry((await ctx.client.plugin.list({ location })).data);
        if (x?.outdated) await ctx.client.plugin.update({ location, targets: [x.target] });
        installed = x?.version || 'done';
        panel.told = 'The new version is installed. Start OpenCode again to see it.';
        toast(panel.told, 'success');
        await lookNews();
      } catch (e) {
        panel.told = `The update did not work: ${e?.message || e}`;
        toast(panel.told, 'error');
      }
      panel.updating = false;
    };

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
    /* that a key was pressed. Which one isn't looked at */
    const key = k => {
      if (k.eventType !== 'release' && !panel.open) stage.typing();
    };
    renderer.keyInput.on('keypress', key);
    ends.push(() => renderer.keyInput.off('keypress', key));

    const behind = () => {
      const [r, g, b] = ctx.theme.background.base.toInts();
      return ((b << 16) | (g << 8) | r | 0xff000000) >>> 0;
    };

    /* ---- on the screen. from: only from this column on, for what lies in the sidebar, which is drawn later ---- */
    const draw = (buf, from = 0) => {
      const { x, y } = page,
        pictures = look() === 'pictures',
        wall = bar()?.x || 0,
        [cell, text] = painter(buf, x, y, from);
      if (pictures) {
        pixels.show(
          buf,
          pieces.filter(q => (from ? q.x >= from : !wall || q.x < wall)),
          x,
          y,
        );
        if (!covered()) sheet.words(text);
      } else sheet.show(cell, text, behind(), look() === 'fine');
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
          page = pageOf(box, renderer.width, renderer.height);
          draw(buf);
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
      ctx.ui.slot({
        prepend: 'sidebar.footer',
        render() {
          const box = (side = new BoxRenderable(renderer, {
            id: 'pixel-mascots-sidebar',
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: 1,
            renderAfter(buf) {
              if (box === side && page && place && bar()) draw(buf, bar().x);
            },
          }));
          box.grips = [];
          const flat = new BoxRenderable(renderer, { width: '100%', height: 0 });
          flat.add(box);
          return flat;
        },
      }),
      ctx.ui.slot({ append: 'sidebar.content', render: () => care.render() }),
    );

    /* ---- the pointer: something clear lies over each mascot and moves along ---- */
    let held = null;
    const point = (type, e, button = 0) =>
      place && stage.point(type, (e.x - page.x + 0.5) * grain()[0], (e.y - page.y + 0.5) * grain()[1], button);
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
    const lay = (box, from = 0) => {
      const l = player.hits().filter(q => (q.x + q.w) / grain()[0] > from),
        [w, h] = grain();
      /* moving them makes OpenCode draw everything again, even to where they are */
      const now = `${l.map(q => [q.x, q.y, q.w, q.h, q.dots].map(v => (v > 0 ? Math.round(v) : v)))} ${page.x} ${page.y} ${box.x} ${box.y} ${[w, h]} ${look()}`;
      if (box.laid === now) return;
      box.laid = now;
      l.forEach((q, i) => {
        const g = box.grips[i] || grip(box),
          written = q.dots && look() !== 'pictures',
          [x, y] = written ? sheet.dots({ x: q.x + 4, y: q.y + 4, size: q.w - 8 }) : [Math.floor(q.x / w), Math.floor(q.y / h)];
        g.visible = true;
        g.left = page.x - box.x + x;
        g.top = page.y - box.y + y;
        g.width = written ? 5 : Math.max(1, Math.ceil((q.x + q.w) / w) - x);
        g.height = written ? 1 : Math.max(1, Math.ceil((q.y + q.h) / h) - y);
      });
      box.grips.slice(l.length).forEach(g => (g.visible = false));
    };

    /* A window of OpenCode's own darkens everything behind it, but not a picture, which leaves a hole. So they wait */
    const covered = () => ctx.keymap.mode.current() === 'modal';
    const cut = () => {
      const back = pixels.under(
        page.x,
        page.y,
        page.w,
        page.h,
        behind(),
        `${page.w} ${page.y} ${place.y} ${list.list?.scrollTop}`,
      );
      return pixels.cut(sheet.painted, scale() / steps(), 0, back, bar()?.x);
    };
    const beat = () => {
      const t0 = performance.now();
      hosts = hosts.filter(b => !b.isDestroyed);
      const box = hosts.at(-1);
      let moves = false;
      if (!box) place = null;
      if (side?.isDestroyed) side = null;
      if (box && !place) box.requestRender();
      if (box && t0 - foundAt > FIND) {
        foundAt = t0;
        list = messagesOf(box);
      }
      if (box && page && place?.w > 10) {
        stage.state(signals.read());
        const cells = grain();
        stage.letters(letters());
        stage.density(steps());
        const list = stage.beat({ width: Math.floor(page.w * cells[0]), height: Math.floor(page.h * cells[1]), focused });
        const now = `${player.sign(list, steps())} ${Object.values(page)} ${place.x} ${place.y} ${look()} ${covered()} ${cells}`;
        if (now !== seen || t0 - paintedAt > LOOK) {
          seen = now;
          paintedAt = t0;
          sheet.clear(page.w, page.h, cells, steps());
          sheet.scene(list, look() === 'pictures');
          pieces = look() === 'pictures' && !covered() ? cut() : [];
          const looks = `${sheet.sum()} ${page.y} ${place.x} ${place.y} ${look()} ${pieces.map(q => [q.x, q.y, q.key])}`;
          moves = looks !== last;
          last = looks;
        }
        lay(box);
        if (side) lay(side, bar()?.x || 0);
        if (moves) box.requestRender();
        if (!stored.greeted && stage.store && !stored.settings?.pets?.length) {
          /* new here: the panel asks who moves in. Only once, and after that there is /mascots */
          store(d => (d.greeted = true));
          panel.show('care');
        }
      }
      if (news && stage.store?.world) {
        hearNews(stage.store, news);
        news = null;
      }
      moves = panel.beat() || moves;
      care.beat();
      if (saved && t0 - keptAt > 1000) keep();
      if (moves) movedAt = t0;
      /* a picture of theirs lasts longer than a beat, so one without a change is no rest yet. And OpenCode gets its share */
      const took = performance.now() - t0;
      if (!gone)
        timer = setTimeout(
          turn,
          Math.max(5, took, (t0 - movedAt < CALM ? BEAT : stage.store?.settings.on === false ? AWAY : REST) - took),
        );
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
        {
          id: 'pixel-mascots.feed',
          title: 'Feed the mascots',
          description: 'Everybody who is here gets a snack',
          group: 'Pixel mascots',
          palette: true,
          slash: { name: 'feed' },
          run() {
            if (!care.feed())
              ctx.ui.toast.show({
                title: 'Pixel mascots',
                message:
                  stage.store?.settings.on === false
                    ? 'All of them are away. /mascots brings them back.'
                    : 'No snacks left. Finished answers earn more.',
                variant: 'info',
              });
          },
        },
      ],
    }));
    return () => {
      gone = true;
      clearTimeout(timer);
      clearTimeout(newsTimer);
      if (saved) keep();
      for (const end of ends) end?.();
      for (const b of hosts) b.isDestroyed || b.destroy();
      stage.stop();
      pixels.stop();
    };
  },
});

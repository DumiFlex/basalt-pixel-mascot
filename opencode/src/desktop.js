/* The mascots in OpenCode's desktop app. A plugin there has no page: it says what is to be drawn, and the app draws it. They
   live in the server's part of this plugin (server.js); here the pointer goes over, and what is to be seen comes back.

   While there is a message box they live on it, in the slot right above it, so they move along with it. In a session they
   also have the room beside it, down to the bottom of the window, also in the side panel, and the title above. Everywhere else they walk along the
   bottom of the window. */
import { createSignals } from './signals.js';
import { createGlide } from './glide.js';
import { AT_ONCE, createShelf, nameOf } from './shelf.js';
import { createSlide, ride } from './slide.js';
import { createSidebar } from './sidebar.js';
import { createSlots } from './slots.js';
import { createPanel } from './panel.js';
import { NOTES, ownEntry } from './news.js';

const plugin = require('@opencode/plugin'),
  ui = require('@opencode/ui');
const ID = 'pixel-mascots',
  HEAD = 92, // how high the title bar and the title of a session are
  RIM = 8, // around the page of a session, and between it and the side panel
  SOLE = 3, // so far over the bottom of the page they stand, for the strip over the message box ends that far over it
  BOX = 724, // how wide the message box of a session gets
  EDGE = 12, // the app keeps this much free around the message box
  ROWS = [90, 21, 240], // how high the message box is with one line in it, each further line, and at most
  LETTER = 7.4, // how wide a letter is in it, about
  HINT = 309, // how wide "Ask anything…" is, which an empty box says. In a small one that takes two lines
  TURN = 700, // so many ms after the page got another width the pictures of before are gone
  BRINK = 60, // so near the line to the side panel nobody is drawn on the page while that slides
  NEAR = 40, // so far a thing may still be from where it is said to be: on the way, or a word as wide as it is
  LEAST = 70, // a place beside the message box narrower than this is none
  DPR = 2, // so many pixels for each point, so pictures are sharp on every screen
  BEAT = 0.028, // seconds from one look at them to the next
  FRAME = 0.016, // and from one picture to the next while they move
  READS = 20, // minutes somebody reads without doing anything else
  LOOK = 500, // ms after which all is drawn again though nothing is new, to see what places there are
  REST = 0.07, // and while nothing moves
  IDLE = 0.5; // and while nobody can see the app, or they are switched off

module.exports = plugin.defineWindow(ctx => {
  const service = n => ctx.GetService(n),
    Composer = service('Composer'),
    Server = service('Server'),
    Sessions = service('Sessions'),
    Audio = service('Audio'),
    App = service('App'),
    Layout = service('Layout'),
    Store = service('Store'),
    Popover = service('Popover'),
    System = service('System');
  const changed = ctx.CreateSignal(),
    slots = createSlots(),
    shelf = createShelf(service('Images')),
    glide = createGlide(),
    slide = createSlide(), // the side panel
    dock = createSlide(), // and the sidebar
    sidebar = createSidebar(),
    kept = { save: Store.Value('save', null), settings: Store.Value('settings', null) },
    greeted = Store.Value('greeted', false),
    quick = Store.Value('quick', true), // the button in the title bar
    me = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  let gone = false,
    focused = true,
    things = [],
    hits = [],
    box = { w: 0, h: 300, low: 0, page: 0 }, // where they are: low is how far down under the top of the message box, page how far the page goes
    window = { w: 1200, h: 800 },
    turned = 0, // when the page got another width
    drawnAt = 0, // when there was something new to draw
    shown = true, // not while the window is put away, or covered where the system says so
    wide = {}, // how wide it is, as the pointer found it
    draft = false,
    held = null, // what the pointer has hold of
    hand = [0, 0], // where the pointer is, or let go
    carry = null, // which of the things it carries, and where it was when they were there
    dark = true;

  /* With the tabs in the sidebar the app keeps the title bar it built, often before we were here, and doesn't look whether our
     button changed since. It builds a new one when its height changes, so for a moment there is a line of one pixel under it */
  const barAnew = () => {
    const line = ctx.AddSlot({ id: 'line', at: 'window.top', render: () => ui.box({ w: 'full', h: 1 }) });
    task.delay(0.2, () => line.Withdraw());
  };

  const draw = () => {
    slots.news();
    drawnAt = Date.now();
    changed.Fire();
  };

  /* ---- what OpenCode is doing ---- */
  let moments = [];
  const signals = createSignals({
    current: () => Sessions.Routed()?.id || null,
    parentOf: id => Sessions.Get(id)?.parentId || null,
    waiting: () =>
      Sessions.List()
        .filter(s => /^waiting/.test(s.status || ''))
        .map(s => s.id),
    onMoment: kind => moments.push(kind),
  });
  Server.OnEvent('session.').Connect(e => signals.hear(e.type, e.data));
  ctx.FocusChanged?.Connect(on => {
    focused = on;
    if (on) here();
    if (!on) Popover.Close();
  });

  App.VisibilityChanged?.Connect(on => {
    shown = on;
    if (on) draw();
  });

  /* ---- sounds, one at a time ---- */
  const clips = new Map();
  const play = ({ k, volume, wav, stop }) => {
    if (stop) return Audio.Stop();
    if (wav) clips.set(k, Uint8Array.fromBase64(wav));
    const x = clips.get(k);
    if (x) Audio.PlayBytesAsync(x, 'audio/wav', { volume }).catch(() => {});
  };

  /* ---- the panel ---- */
  /* The buttons behind the one in the title bar are a menu of the app, which closes it on a click outside and on Escape */
  const tray = {
    /* in the corner under the button: the app doesn't find anything of a plugin in the title bar by its key */
    toggle: () => Popover.Toggle({ id: 'care', x: window.w - 12, y: 38, side: 'bottom', align: 'end', gap: 6 }),
    close: () => Popover.Close(),
    isOpen: () => Popover.IsOpen('care'),
  };
  ctx.AddPopover({
    id: 'care',
    width: 288,
    render: view => {
      changed.Version();
      const inside = panel.quick({ dark: view.dark });
      return (
        inside &&
        ui.col(
          {
            role: 'dialog',
            label: 'Snacks and tricks',
            w: 288,
            px: 4,
            py: 2,
            fill: 'bg-base',
            border: 'border-base',
            radius: 6,
            shadow: 'overlay',
          },
          [inside],
        )
      );
    },
  });
  const asks = [],
    panel = createPanel({
      ui,
      shelf,
      ask: (...a) => asks.push(a),
      onChange: draw,
      quick: { get: () => quick.Get() !== false, set: v => (quick.Set(v), barAnew()) },
      menu: tray,
      /* only the app itself can install one, in its settings */
      update: () => Layout.OpenSettings(),
      notes: () => System.OpenExternal(NOTES),
    });

  /* ---- a beat: what the pointer did goes over, and what is to be seen comes back ---- */
  let events = [],
    fresh = true,
    lively = 0, // looks until it may go slower
    told = '',
    news = null, // whether there is a newer version (news.js)
    newsTold = '';
  const onBox = () => slots.has('box');
  /* In a narrow window the page is all there is, from one end to the other. The app says that the side panel is open all the same,
     and shows it as soon as the window is wider */
  const narrow = () => !!Layout.Narrow?.();
  /* Beside an open side panel the message box takes the whole chat but its edges, unless it is as wide as it ever gets. So once
     the pointer has told how wide it is, what is left of the window is the sidebar. And where even the widest box leaves no
     room for one, there is none */
  let heard = null;
  const found = () => {
    const bar = heard;
    heard = null;
    return bar;
  };
  /* where the page begins. Without a message box they walk along the bottom of the window, but not over the buttons in the
     sidebar */
  const aside = () => {
    if (narrow()) return 0;
    const wide = sidebar({
      window: window.w,
      side: Layout.SideWidth(),
      drawn: slots.has('side'),
      like: Sessions.Routed()?.id,
      bar: found(),
    });
    return wide || onBox() ? wide + RIM : 0;
  };
  /* how high the message box is. Nobody says, but it grows with what is in it */
  const deep = across => {
    const text = Composer.Text() || '',
      row = Math.max(20, Math.floor((across - 32) / LETTER)),
      lines = text
        ? text.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / row)), 0)
        : Math.ceil(HINT / Math.max(1, across - 32));
    return Math.min(ROWS[0] + ROWS[1] * (lines - 1), ROWS[2]);
  };
  /* how much of the window the side panel takes, once it is there or gone */
  const panelled = () => (Layout.RegionOpen() && !narrow() ? Layout.SideWidth() + RIM : 0);
  /* how the width of the window is shared out: the page, and the message box in the middle of it */
  const across = (side = panelled(), start = aside()) => {
    const room = window.w - start,
      small = narrow(),
      /* never wider than there is room beside the sidebar, for the pointer may have found it in a larger window */
      w = Math.max(240, Math.min(small ? room : wide[draft] || (draft ? 880 : BOX), room - side - 2 * EDGE)),
      page = Math.max(w, room - side - (small ? 0 : RIM));
    return { room, w, page, left: (page - w) / 2, start };
  };
  const size = () => {
    /* always as high over what they stand on, or they would fall down with a yelp whenever another page opens */
    const h = Math.max(120, window.h - HEAD - ROWS[0] - EDGE - RIM),
      { room, w, page, left } = across();
    if (!onBox()) return { w: room, h, low: 0, page: room };
    /* before the first message the box is in the middle of the page, and what is too much down there the page cuts off */
    const low = draft ? Math.round(window.h * 0.6) : deep(w) + EDGE,
      /* the side panel stands on the same ground as the page, so they walk on into it. Before the first message nobody knows
         how high over that ground the message box is */
      all = draft ? page : Math.max(page, room - RIM),
      sides = [
        [0, left, h + low],
        [left + w, all, h + low],
      ],
      roomy = q => !draft && q[1] - q[0] >= LEAST;
    return {
      w: all,
      h: h + low,
      low,
      page,
      land: {
        box: [left, left + w, h],
        beside: sides.filter(roomy),
        gaps: sides.filter(q => !roomy(q)),
        ...(draft ? {} : { top: [0, page, Math.max(0, low - EDGE - ROWS[0])] }),
      },
    };
  };
  /* another window kept something: these mascots hear of it */
  const mine = {};
  for (const k of ['save', 'settings'])
    kept[k].Changed.Connect(v => {
      if (JSON.stringify(v) !== mine[k]) asks.push(['receive', k, v]);
    });
  /* The pointer is only heard over the mascots, and keys not at all. So this is what tells that somebody is there: writing,
     sending, another page, and for a while also that the app is in front */
  let used = Date.now(),
    called = true;
  const here = () => {
    used = Date.now();
    called = true;
  };
  /* what is in there is nobody's business: only that something in it changed */
  let typed = false;
  Composer.TextChanged?.Connect(() => (typed = true));
  for (const s of [Composer.TextChanged, Composer.Submitted, Composer.FocusChanged, App.RouteChanged]) s?.Connect(here);
  const typing = () => {
    const is = typed;
    typed = false;
    return is;
  };
  const awake = () => {
    const is = called || (focused && Date.now() - used < READS * 60000);
    called = false;
    return is;
  };
  /* Whoever is carried goes along with the pointer at once, and doesn't wait until the server has heard of it */
  const along = i => (carry && i >= carry.from && i < carry.to ? [hand[0] - carry.at[0], hand[1] - carry.at[1]] : null);
  const beat = async () => {
    const { low, land, page, ...to } = size(),
      state = signals.read(),
      s = JSON.stringify(state),
      wants = panel.wants(),
      isNews = JSON.stringify(news);
    const input = {
      window: me,
      ...to,
      ...(land ? { land } : {}),
      ...(awake() ? { awake: true } : {}),
      ...(typing() ? { typed: true } : {}),
      dpr: DPR,
      still: App.ReducedMotion(),
      focused,
      events: events.splice(0),
      asks: asks.splice(0),
      moments: moments.splice(0),
      ...(s === told ? {} : { state }),
      ...(news && (fresh || isNews !== newsTold) ? { news } : {}),
      ...(panel.open
        ? { panel: panel.actor(), wants }
        : quick.Get() !== false
          ? { panel: { pet: panel.who, quick: true }, wants }
          : {}),
      ...(fresh
        ? { forget: true, state, kept: { save: kept.save.Get() || undefined, settings: kept.settings.Get() || undefined } }
        : {}),
    };
    const at = hand;
    const r = await Server.RpcAsync(ID, 'beat', input, { server: 'local', timeout: 10 });
    if (gone) return;
    const x = r?.ok ? (r.json?.data ?? r.json?.output ?? r.json) : null;
    if (!x || x.lost) {
      fresh = true;
      if (!x) {
        things = hits = [];
        draw();
        await task.wait(3); // the server's part isn't there, or not yet
      }
      return;
    }
    if (fresh && !greeted.Get() && !kept.settings.Get()?.pets?.length) {
      /* new here: the panel asks who moves in. Only once, and after that there is /mascots */
      greeted.Set(true);
      panel.toggle('care');
    }
    fresh = false;
    told = s;
    newsTold = isNews;
    if (x.error) console.error(x.error);
    if (x.fresh) shelf.forget();
    if (x.pictures) shelf.take(x.pictures);
    if (x.gone) shelf.lose(x.gone);
    if (x.sound) play(x.sound);
    for (const k in x.kept || {}) {
      mine[k] = JSON.stringify(x.kept[k]);
      kept[k].Set(x.kept[k]);
    }
    lively = x.things || input.events.length ? 12 : lively - 1;
    if (x.things) things = x.things;
    const dropped = carry && !x.carry;
    if (box.page !== page) glide.stay(); // the same spot has another number now, nobody walked there
    glide.news(things.flatMap((q, i) => (q[0] === 'p' && !(i >= x.carry?.[0] && i < x.carry[1]) ? [[q[1], q[3], q[4]]] : [])));
    carry = x.carry ? { from: x.carry[0], to: x.carry[1], at } : null;
    if (x.hits) hits = x.hits;
    const moved = box.w !== to.w || box.h !== to.h || box.low !== low || box.page !== page;
    if (box.page !== page) turned = Date.now();
    box = { ...to, low, page, left: land ? land.box[0] : null, right: land?.box[1] };
    panel.hear(x);
    if (
      x.things ||
      x.hits ||
      dropped ||
      moved ||
      x.menu ||
      x.named ||
      x.actor ||
      x.open ||
      shelf.waits() ||
      Date.now() - drawnAt > LOOK
    )
      draw();
    shelf.tidy();
  };
  /* switched off, and the last one has walked out */
  const away = () => kept.settings.Get()?.on === false && !panel.open && !things.length;
  task.spawn(async () => {
    while (!gone) {
      const t0 = Date.now();
      try {
        await beat();
      } catch (e) {
        console.error(e?.stack || String(e));
        await task.wait(2);
      }
      await task.wait(Math.max(0.004, (!shown || away() ? IDLE : lively > 0 ? BEAT : REST) - (Date.now() - t0) / 1000));
    }
  });
  /* while somebody is on the way there is something to see between two beats */
  task.spawn(async () => {
    while (!gone) {
      await task.wait(FRAME);
      if (shown && (glide.moving || slides()) && Date.now() - drawnAt >= FRAME * 700) draw();
    }
  });
  ctx.Disposing?.Connect(() => {
    gone = true;
    Server.RpcAsync(ID, 'leave', { window: me }, { server: 'local' }).catch(() => {});
    shelf.clear();
  });

  /* ---- drawing them ---- */
  const half = n => Math.round(n * DPR) / DPR;
  /* Where things are now that the server put on a page of another width, or on one that is still on its way there. `on` is the
     same for what is drawn over the message box, as a share of its width and so many points from there: the app keeps the
     share right while it slides */
  const slides = () => slide.on || dock.on;
  const apart = () => slides() || !sidebar.sure();
  const now = () => {
    const rest = { page: box.page, start: aside(), by: () => 0, on: x => [0.5, x - box.page / 2] };
    if (!onBox() || box.left == null) return rest;
    const like = `${window.w} ${narrow()} ${draft} ${Sessions.Routed()?.id}`,
      still = App.ReducedMotion(),
      { page, w, left, start } = across(slide.to(panelled(), like, still), dock.to(aside(), like, still));
    if (!slides() && page === box.page && left === box.left) return rest;
    const on = (x, wide) => ride(box, { left, right: left + w, w: Math.max(page, window.w - start - RIM) }, x, wide);
    return {
      page,
      start,
      by(x, wide) {
        const [share, off] = on(x, wide);
        return left + share * w + off - x;
      },
      on,
    };
  };
  /* `to` is where it goes, when that isn't a number of points from the left: a share of the width, and points from there */
  const put = (q, i, far = 0, to = null) => {
    const [kind, ...v] = q,
      by = along(i),
      lag = kind === 'p' && !by ? glide.behind(v[0]) : [0, 0];
    /* the place is always the same two numbers, only a picture has its own two before them */
    const n = kind === 'p' ? 2 : 0;
    v[n] += far;
    const shift = to ? to[1] - v[n] : 0;
    if (by) {
      v[n] += by[0];
      v[n + 1] += by[1];
    } else if (kind === 'p') {
      v[2] = half(v[2] + lag[0]);
      v[3] = half(v[3] + lag[1]);
    }
    if (kind === 'p') {
      const [n, id, ...place] = v,
        l = shelf
          .show(n, id, place, !!by || !!far || slides() || Date.now() - turned < TURN)
          .map(([image, [left, top, w, h, opacity, cut], seen]) => {
            const look = { image, w, h, fit: 'fill', opacity: opacity * seen, ...AT_ONCE },
              key = nameOf(image, seen);
            return cut
              ? ui.box(
                  {
                    key,
                    ...AT_ONCE,
                    pin: { left: left + shift + cut[0], top: top + cut[1] },
                    w: cut[2] - cut[0],
                    h: cut[3] - cut[1],
                    clip: true,
                  },
                  [ui.image({ ...look, pin: { left: -cut[0], top: -cut[1] } })],
                )
              : ui.image({ ...look, key, pin: { left: left + shift, top } });
          });
      /* each has a place of its own, or everybody after a thing that comes or goes would be painted anew */
      const key = `who${n}`;
      return to
        ? from(key, to[0], l)
        : ui.box({ key: `${key} ${Math.round(far)}`, ...AT_ONCE, w: 0, h: 0, pin: { left: 0, top: 0 } }, l);
    }
    if (kind === 'b') return ui.box({ ...AT_ONCE, pin: { left: v[0], top: v[1] }, w: v[2], h: v[3], fill: v[4], opacity: v[5] });
    if (kind === 's')
      return ui.box(
        {
          ...AT_ONCE,
          pin: { left: v[0], top: v[1] - 3 },
          w: v[2],
          h: v[3] + 6,
          fill: '#fffaf0',
          border: '#2a2145',
          radius: 4,
          opacity: v[6],
        },
        [
          ui.col(
            { w: 'full', h: 'full', align: 'center', justify: 'center' },
            v[4].map(l =>
              ui.text(l, { size: 12, lineHeight: 17, color: '#2a2145', weight: v[5] ? 'semibold' : 'medium', noWrap: true }),
            ),
          ),
        ],
      );
    if (kind === 'w')
      return ui.text(v[2], {
        ...AT_ONCE,
        pin: { left: v[0], top: v[1] },
        size: 13,
        weight: 'semibold',
        color: v[3],
        opacity: v[4],
        noWrap: true,
      });
    if (kind === 'd') {
      /* an even size and dots of two, so the middle one is in the middle, whatever the border takes */
      const n = 2 * Math.round(v[2] / 2),
        at = [Math.round(v[0]), Math.round(v[1])],
        dot = i =>
          ui.box({
            key: `dot${i}`,
            pin: { left: at[0] + n / 2 - 1 + 5 * (i - 1), top: at[1] + n / 2 - 1 },
            w: 2,
            h: 2,
            fill: '#2a2145',
          });
      return ui.box({ ...AT_ONCE, w: 0, h: 0, pin: { left: 0, top: 0 } }, [
        ui.box({ key: 'round', pin: { left: at[0], top: at[1] }, w: n, h: n, fill: '#fffaf0', border: '#2a2145', radius: n / 2 }),
        ...[0, 1, 2].map(dot),
      ]);
    }
    return null;
  };
  /* What is placed from a share of the width of what it lies in. After a click the app lets everything glide to its new place,
     but not a picture that is new inside of it, which would start from the old one. So another share is another thing, and
     that is there at once. The same goes for all that moves along with a side panel */
  const from = (key, share, l) =>
    share > 0 && share < 1
      ? ui.row({ key: `${key} ${share}`, ...AT_ONCE, h: 0, pin: { left: 0, right: 0, top: 0 } }, [
          ui.box({ ...AT_ONCE, w: `${share * 100}%`, h: 0 }),
          ui.box({ ...AT_ONCE, w: 0, h: 0 }, l),
        ])
      : ui.box({ key: `${key} ${share}`, ...AT_ONCE, w: 0, h: 0, pin: { top: 0, ...(share ? { right: 0 } : { left: 0 }) } }, l);
  /* What can be taken hold of. It stays where it was while it is held, so that the pointer keeps its bearings */
  const grips = (is, now, shift = 0) => {
    const l = held && !hits.some(q => q[0] === held[0]) ? [...hits, held] : hits;
    return l.flatMap(q => {
      const r = held?.[0] === q[0] ? held : q,
        [n, at, y, w, h] = r,
        x = at + now.by(at, w);
      if (!is(x, x + w)) return [];
      const to = type => e => {
        if (type === 'down') held = r;
        if (held) hand = [x + e.x, y + e.y];
        const last = events[events.length - 1],
          it = [type, x + e.x, y + e.y, e.button === 'right' ? 2 : e.button === 'middle' ? 1 : 0];
        if (type === 'move' && last?.[0] === 'move') events[events.length - 1] = it;
        else events.push(it);
        if (type === 'up') held = null;
        if (carry && type === 'move') draw();
      };
      const out = e => {
        if (e.entered === false && !held) events.push(['out']);
      };
      return ui.box({ key: `grip ${n}`, pin: { left: x - shift, top: y }, w, h, onHover: out }, [
        ui.surface({ w, h, cursor: 'pointer', onPointerDown: to('down'), onPointerMove: to('move'), onPointerUp: to('up') }),
      ]);
    });
  };
  /* whether there is something to walk on in the side panel */
  const beyond = at => onBox() && !draft && window.w - RIM - at.start > at.page;
  /* What is to be seen from there to there. The page cuts off what goes past its end, so what is in the side panel is drawn
     a second time, over the window. While the panel slides the two don't meet to the point, and neither do they while the
     width of the sidebar is a guess. So whoever is near the line is drawn over the window only, and whole then. onto: over the message box, which is as wide as what they lie in */
  const all = (now, start = -Infinity, end = Infinity, onto = false) => {
    const is = (a, b) => b > start && a < end,
      line = apart() && beyond(now) ? now.page - BRINK : null,
      middle = now.page / 2,
      seen = [];
    let loose = null; // what is no picture is drawn from the middle, as many together as follow each other
    things.forEach((q, i) => {
      const [x, , w = 0] = q.slice(q[0] === 'p' ? 3 : 1),
        wide = w > 0 ? w : 0,
        far = now.by(x, wide),
        at = x + far + (along(i)?.[0] || 0);
      if (line == null ? !is(at - NEAR, at + wide + NEAR) : at + wide > line === onto) return;
      if (!onto) return seen.push(put(q, i, far));
      if (q[0] === 'p') {
        loose = null;
        return seen.push(put(q, i, far, now.on(x, wide)));
      }
      if (!loose) seen.push((loose = []));
      loose.push(put(q, i, far - middle));
    });
    if (!onto) return [...seen, ...grips(is, now)];
    return [
      ...seen.map((q, i) => (Array.isArray(q) ? from(`loose${i} ${now.page}`, 0.5, q) : q)),
      from('grips', 0.5, grips(is, now, middle)),
    ];
  };

  ctx.AddSlot({
    id: 'over',
    at: 'window.overlay',
    render: (view, p) => {
      changed.Version();
      dark = view.dark;
      slots.all();
      window = { w: p.width || window.w, h: p.height || window.h };
      const l = [];
      if (!onBox() && !box.low && box.w === window.w - aside())
        l.push(ui.box({ key: 'stage', pin: { left: aside(), bottom: 0 }, w: box.w, h: box.h, clip: true }, all(now())));
      const at = now();
      if (beyond(at)) {
        const cut = apart() ? 0 : at.page;
        l.push(
          ui.box(
            {
              key: `aside ${at.start + at.page} ${cut}`,
              ...AT_ONCE,
              pin: { left: at.start + cut, bottom: RIM },
              w: window.w - RIM - at.start - cut,
              h: box.h + SOLE,
              clip: true,
            },
            [ui.box({ ...AT_ONCE, pin: { left: -cut, top: 0 }, w: box.w, h: box.h }, all(at, at.page))],
          ),
        );
      }
      if (panel.open) l.push(panel.render({ dark, window }));
      /* also when it is empty: the app fades in and out whatever a slot begins or stops to draw */
      return ui.box({ ...AT_ONCE, w: 'full', h: 'full' }, l);
    },
  });
  ctx.AddSlot({
    id: 'box',
    at: 'composer.before',
    render: (view, p) => {
      changed.Version();
      draft = !!p.draft;
      slots.drew('box');
      /* the slot keeps a little distance to the box */
      const gap = draft ? 12 : 4,
        at = now();
      return ui.row({ w: 'full', h: 0, mb: -8, justify: 'center' }, [
        /* nobody says how wide the box is, but this strip over it hears it from the pointer */
        ui.surface({
          key: 'ruler',
          pin: { left: 0, right: 0, bottom: -gap },
          h: 10,
          onPointerMove: e => {
            if (e.width <= 200) return;
            wide[draft] = e.width;
            if (draft || !Layout.RegionOpen() || narrow() || slides()) return;
            const rest = window.w - 3 * RIM - Layout.SideWidth() - e.width - 2 * EDGE;
            /* at its widest the strip is 720, a little less than the box */
            if (e.width < BOX - 6) heard = rest;
            else if (rest < (aside() - RIM || 240)) heard = 0;
          },
        }),
        ui.box(
          { key: 'them', ...AT_ONCE, pin: { left: 0, right: 0, bottom: -gap - box.low }, h: box.h },
          onBox() && (box.low || box.w < window.w - aside()) ? all(at, -Infinity, at.page, true) : [],
        ),
      ]);
    },
  });

  /* nothing of ours lies in the sidebar. This only tells that there is one */
  ctx.AddSlot({
    id: 'side',
    at: 'sidebar.footer',
    render: () => {
      changed.Version();
      slots.drew('side');
      return null;
    },
  });

  ctx.AddSlot({
    id: 'button',
    at: 'titlebar.end',
    render: view => {
      changed.Version();
      return (quick.Get() !== false && panel.button({ dark: view.dark })) || null;
    },
  });

  task.delay(1, barAnew);
  task.spawn(async () => {
    await task.wait(15);
    while (!gone) {
      news = ownEntry(await service('Plugins').ListAsync());
      await task.wait(news ? 1800 : 60);
    }
  });

  /* ---- ways into the panel ---- */
  ctx.AddCommand({
    id: 'feed',
    title: 'Feed the mascots',
    description: 'Everybody who is here gets a snack',
    keywords: 'mascot pet snack',
    slash: { name: 'feed' },
    run: () => asks.push(['feedAll']),
  });
  ctx.AddCommand({
    id: 'panel',
    title: 'Pixel mascots',
    description: 'Feed them, dress them up, and their settings',
    keywords: 'mascot pet cobble rollo bruno gus moby brick nimbo nook',
    slash: { name: 'mascots' },
    run: () => panel.toggle(),
  });
});

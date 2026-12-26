/* The desktop app. One see-through window lies over all screens and lets every click pass, except on a mascot. This file
   keeps it in place and tells its page (../page) where the windows and the screens are, what the pointer does, and what
   else is going on. Places are worked out in places.js, Windows is asked in win.js. */
import {
  app,
  BrowserWindow,
  Menu,
  Notification,
  Tray,
  ipcMain,
  nativeImage,
  net,
  powerMonitor,
  screen,
  shell,
  systemPreferences,
  utilityProcess,
} from 'electron';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { choose, cleanOwn, files, staysOff } from './files.js';
import { newest } from './newest.js';
import { around, name, survey } from './places.js';
import { shaker } from './shaker.js';
import { thief } from './thief.js';
import * as clocks from './timer.js';
import * as win from './win.js';

const here = path.dirname(fileURLToPath(import.meta.url)),
  FAST = 16, // ms between two looks while a window moves
  SLOW = 60, // and while nothing does
  ALL = 250; // ms between two looks at everything
const icon = f => path.join(here, '../icons', f);

app.setAppUserModelId('io.github.dumiflex.pixel-mascots'); // Windows shows no notes of a program without a name
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
if (process.env.PIXEL_MASCOTS_DATA) app.setPath('userData', process.env.PIXEL_MASCOTS_DATA); // for tests
const store = files(path.join(app.getPath('userData'), 'mascots'));
/* With animations turned off in Windows they hold still. Whoever wants them to move all the same says so in the settings */
if (cleanOwn(store.read('app')).move) app.commandLine.appendSwitch('force-prefers-no-reduced-motion');
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(start);

function start() {
  let own = cleanOwn(store.read('app')),
    overlay = null,
    hwnd = 0,
    ready = false,
    panel = false,
    solid = false, // the pointer is on something of ours
    out = store.read('settings')?.on !== false, // the first switch in the settings, and the one in the tray
    rest = false, // they were switched off and the last one has left: nothing runs until you open the panel
    timer = 0,
    locked = false,
    riding = [],
    cached = [],
    monitors = win.screens(),
    edges = [],
    floors = [],
    ceilings = [],
    count = 0,
    said = '',
    shown = null,
    music = false,
    listener = null,
    time = clocks.clean(store.read('time'), Date.now()), // the focus timer and the reminders
    tray = null;
  /* what the page is told while it is still being read waits for it: that you opened the panel, or want them back */
  const waiting = new Map();
  const send = (kind, value) => {
    if (ready && overlay && !overlay.isDestroyed()) overlay.webContents.send(kind, value);
    else if (['panel', 'out'].includes(kind)) waiting.set(kind, value);
  };

  /* ---- the window ---- */
  /* everything is counted from the top left corner of all screens together, at the scale of the main one */
  const scale = () => screen.getPrimaryDisplay().scaleFactor,
    all = () => around(monitors);
  function open() {
    overlay = new BrowserWindow({
      show: false,
      x: 0,
      y: 0,
      width: 400,
      height: 300,
      frame: false,
      transparent: true,
      resizable: false,
      thickFrame: false,
      hasShadow: false,
      roundedCorners: false,
      skipTaskbar: true,
      focusable: false,
      title: 'Pixel Mascots',
      icon: icon('app.ico'),
      webPreferences: { preload: path.join(here, 'preload.cjs'), sandbox: true, contextIsolation: true, spellcheck: false },
    });
    hwnd = win.handleOf(overlay);
    win.modest(hwnd);
    overlay.setAlwaysOnTop(true, 'screen-saver');
    overlay.setIgnoreMouseEvents(true);
    overlay.setContentProtection(own.private);
    const { webContents: page } = overlay;
    page.setWindowOpenHandler(({ url }) => {
      if (/^https:\/\/(dumiflex\.github\.io|github\.com)\//.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    page.on('will-navigate', e => e.preventDefault());
    page.session.setPermissionRequestHandler((_, what, ok) => ok(false));
    page.on('render-process-gone', () => {
      ready = false;
      setTimeout(() => app.quitting || page.isDestroyed() || page.reload(), 1000);
    });
    if (process.env.PIXEL_MASCOTS_LOG) page.on('console-message', e => console.log('page:', e.message));
    overlay.on('close', e => {
      if (!app.quitting) e.preventDefault(); // Alt+F4 in the panel closes nothing but the panel
      send('panel', false);
    });
    overlay.on('blur', () => panel && !app.quitting && typing(false));
    overlay.loadFile(path.join(here, '../page/index.html'));
  }
  /* Nobody is out: the page goes too, and gives back what it took. It is read again when you open the panel or call them */
  function shut() {
    ready = solid = false;
    panel = false;
    shown = null;
    sized = '';
    riding = [];
    overlay?.destroy();
    overlay = null;
    hwnd = 0;
  }
  /* Over the screens they can be on, or away when there is none. While the panel is open it stays the way it is, whatever
     fills a screen meanwhile (a program for screenshots does, for as long as you choose): the panel would jump with it */
  let sized = '';
  function place(free) {
    if (!overlay) return;
    const now = JSON.stringify(all()),
      rect = rest || locked ? null : panel && shown && sized === now ? shown : around(free);
    sized = now;
    if (!rect) {
      if (overlay.isVisible()) overlay.hide();
      shown = null;
      return;
    }
    win.put(hwnd, rect);
    const zoom = scale() / win.scaleOf(hwnd);
    if (Math.abs(overlay.webContents.getZoomFactor() - zoom) > 0.001) overlay.webContents.setZoomFactor(zoom);
    if (!overlay.isVisible()) {
      overlay.showInactive();
      win.put(hwnd, rect);
    }
    shown = rect;
  }

  /* The window somebody heavy came down on, or for the floor the one you have in front on that screen */
  const shakes = shaker({ at: win.loose, move: win.nudge, busy: () => /^(held|menu)$/.test(win.pointerBusy()) });
  function shake(id, force) {
    const floor = floors.find(f => f.key === id)?.screen,
      m = floor && monitors.find(s => s.id === floor),
      front = m && win.front(),
      w = cached.find(c => c.id === (floor ? front : id)),
      x = w && (w.x0 + w.x1) / 2;
    if (!w || w.maximised || w.glass || staysOff(own, w.app) || (m && (x < m.x0 || x > m.x1))) return;
    shakes.shake(w, force);
  }

  /* ---- what the page has to know ---- */
  function look(fresh) {
    if (!ready) return false;
    if (fresh) {
      cached = win.windows([hwnd]).map(shakes.still);
      if (shown) win.above(hwnd);
    } else {
      /* only the ones that matter right now: what they stand on, and what you may be dragging */
      const front = win.front();
      cached = cached.map(w => (riding.includes(w.id) || w.id === front ? shakes.still({ ...w, ...win.rectOf(w.id) }) : w));
    }
    const s = scale(),
      o = all(),
      map = survey({ windows: cached, screens: monitors, stayOff: x => staysOff(own, x), closed: own.closed, scale: s });
    edges = name(map.edges, edges, () => `w${++count}`);
    /* a floor belongs to its screen and keeps its name while other screens come and go, so nobody is moved along with it */
    const named = (l, was) =>
      name(
        l.map(f => ({ ...f, win: f.screen, all: [0, 0] })),
        was,
        () => `f${++count}`,
      );
    floors = named(map.floors, floors);
    ceilings = named(map.ceilings, ceilings);
    place(map.free);
    if (shown && !map.free.length) return false; // only while the panel is open: they wait until there is room again
    const x = v => (v - o.x0) / s,
      y = v => (v - o.y0) / s,
      rect = r => ({ x0: x(r.x0), y0: y(r.y0), x1: x(r.x1), y1: y(r.y1) }),
      line = l => ({ key: l.key, x0: x(l.x0), x1: x(l.x1), y: y(l.y) });
    const desk = {
      w: (o.x1 - o.x0) / s,
      h: (o.y1 - o.y0) / s,
      at: shown ? [x(shown.x0), y(shown.y0)] : null,
      full: map.full,
      screens: map.free.map(m => ({ id: m.id, ...rect(m), work: rect(m.work) })),
      floors: floors.map(line),
      ceilings: ceilings.map(line),
      edges: edges.map(e => ({ win: e.win, ...line(e), all: e.all.map(x) })),
    };
    const now = JSON.stringify(desk);
    if (now === said) return false;
    said = now;
    if (shown) send('desk', desk); // while nobody can see them, time stands still
    return true;
  }
  let lastAll = 0,
    lastMove = 0,
    lastScreens = 0;
  function turn() {
    clearTimeout(timer);
    if (rest || overlay.isDestroyed()) return; // gone: the app is about to quit
    const t = Date.now();
    try {
      if (t - lastScreens > 2000) {
        monitors = win.screens();
        lastScreens = t;
      }
      const fresh = t - lastAll >= ALL;
      if (fresh) lastAll = t;
      if (look(fresh)) lastMove = t;
    } catch (e) {
      console.error('pixel mascots:', e);
    }
    timer = setTimeout(turn, t - lastMove < 1500 ? FAST : locked ? ALL : SLOW);
  }
  /* The pointer, while clicks pass through and the page hears nothing of it */
  let point = '';
  setInterval(() => {
    if (!shown || solid) return;
    const p = win.cursor(),
      s = scale();
    if (!p || point === `${p.x},${p.y}`) return;
    point = `${p.x},${p.y}`;
    send('pointer', { x: (p.x - shown.x0) / s, y: (p.y - shown.y0) / s });
  }, 33);

  const pointerBusy = () => {
    const why = win.pointerBusy();
    if (why && process.env.PIXEL_MASCOTS_LOG) console.log('pointer in use:', why);
    return why;
  };
  const beak = thief({
    at: win.cursor,
    put: win.point,
    busy: pointerBusy,
    freed: () => send('freed'),
    tug: (x, y) => send('tug', { x: x / scale(), y: y / scale() }),
  });
  ipcMain.handle('take', e => e.sender === overlay?.webContents && !!shown && !locked && beak.take());
  ipcMain.on('carry', (e, x, y) => {
    if (e.sender === overlay?.webContents && shown) beak.carry(shown.x0 + x * scale(), shown.y0 + y * scale());
  });
  ipcMain.on('shake', (e, id, force) => {
    if (e.sender === overlay?.webContents && shown && !locked) shake(id, force);
  });
  ipcMain.on('drop', e => e.sender === overlay?.webContents && beak.drop());

  /* ---- what else is going on ---- */
  setInterval(() => shown && send('idle', powerMonitor.getSystemIdleTime()), 1000);
  const lock = on => () => {
    locked = on;
    send('locked', on);
  };
  powerMonitor.on('lock-screen', lock(true));
  powerMonitor.on('unlock-screen', lock(false));
  powerMonitor.on('suspend', lock(true));
  powerMonitor.on('resume', lock(false));
  function listen() {
    if (own.music && !rest && !listener) {
      const p = (listener = utilityProcess.fork(path.join(here, 'media.js'), [], { serviceName: 'Pixel Mascots music' }));
      p.on('message', on => send('music', (music = on)));
      p.on('exit', () => {
        if (listener === p) listener = null; // an older Windows: then nobody dances
        send('music', (music = false));
      });
    } else if ((!own.music || rest) && listener) {
      const p = listener;
      listener = null;
      p.kill();
    }
  }

  /* ---- the focus timer and the reminders ---- */
  const minutes = () => Math.ceil(clocks.leftOf(time.run, Date.now()) / 60000);
  let tip = '';
  const tell = () => {
    const { run } = time,
      now = !run
        ? 'Pixel Mascots'
        : `Pixel Mascots: ${run.part === 'rest' ? 'break' : 'focus'}, ${minutes()} min left${run.left ? ', paused' : ''}`;
    if (tip !== now) tray.setToolTip((tip = now));
  };
  const timed = next => {
    if (next === time) return;
    time = next;
    store.write('time', time);
    send('time', time);
    menu();
  };
  /* Nobody is out to bring it, so Windows says it. A mascot has it too as soon as they are back, until you answer */
  let note = null;
  const announce = ({ text, clock }) => {
    const n = new Notification({ title: text, body: clock, icon: icon('app.ico') });
    n.on('click', () => settings());
    note = n; // or it is tidied away before you click it
    n.show();
  };
  setInterval(() => {
    const [next, news] = clocks.step(time, Date.now());
    timed(next);
    for (const x of news) {
      if (x.kind === 'due' && !out) announce(next.reminders.find(q => q.id === x.id));
      send('news', x.kind);
    }
    tell();
  }, 1000);
  const asked = (what, value) => {
    /* they are out, but nobody can see them: in full screen or in quiet hours */
    if (what === 'note') {
      const r = time.reminders.find(x => x.id === value && x.due);
      if (r && out) announce(r);
      return;
    }
    timed(clocks.ask(time, what, value, Date.now()));
    tell();
  };

  /* ---- what the page asks for ---- */
  const mine =
    fn =>
    (e, ...a) =>
      e.sender === overlay?.webContents && fn(...a);
  const about = () => ({
    ...own,
    startup: app.isPackaged ? app.getLoginItemSettings().openAtLogin : null,
    still: systemPreferences.getAnimationSettings().prefersReducedMotion,
    version: app.getVersion(),
    monitors: monitors.map((m, i) => ({ id: m.id, n: i + 1, main: m.main, w: m.x1 - m.x0, h: m.y1 - m.y0 })),
  });
  ipcMain.handle('begin', e =>
    e.sender === overlay?.webContents ? { settings: store.read('settings'), save: store.read('save'), own: about() } : null,
  );
  ipcMain.on(
    'ready',
    mine(() => {
      ready = true;
      said = '';
      send('music', music);
      send('time', time);
      look(true); // where everything is comes first
      for (const [kind, value] of waiting) send(kind, value);
      waiting.clear();
    }),
  );
  ipcMain.on(
    'keep',
    mine((kind, value) => {
      if (!['settings', 'save'].includes(kind) || !value || typeof value !== 'object') return;
      store.write(kind, value);
      if (kind !== 'settings' || out === (value.on !== false)) return;
      out = !out;
      if (out) sleep(false);
      menu();
    }),
  );
  /* The page says when nobody is out anymore. The window goes with its page, and with it every look at windows, pointer and music */
  const sleep = on => {
    if (rest === on) return;
    rest = on;
    said = '';
    listen();
    if (rest) return shut();
    lastAll = lastScreens = 0;
    open();
    turn();
  };
  ipcMain.on(
    'rest',
    mine(() => !out && !panel && sleep(true)),
  );
  ipcMain.on(
    'solid',
    mine(on => {
      solid = !!on;
      overlay.setIgnoreMouseEvents(!solid);
    }),
  );
  ipcMain.on(
    'riding',
    mine(l => {
      riding = Array.isArray(l) ? l.filter(Number.isFinite) : [];
    }),
  );
  /* The panel has a name to type in, so it takes the keyboard when it opens and when you click into it, and leaves it again
     as soon as you go on in another window */
  const typing = on => {
    overlay.setFocusable(on);
    overlay.setSkipTaskbar(true);
    if (on) overlay.focus();
  };
  ipcMain.on(
    'panel',
    mine(on => {
      if (panel === !!on) return;
      panel = !!on;
      if (panel) sleep(false);
      typing(panel);
      if (!panel) overlay.blur();
    }),
  );
  ipcMain.on(
    'type',
    mine(() => panel && !overlay.isFocused() && typing(true)),
  );
  const set = change => {
    const { move } = own;
    own = cleanOwn({ ...own, ...change });
    store.write('app', own);
    if (own.move !== move) {
      app.relaunch(); // only known when it starts
      app.quit();
      return;
    }
    overlay.setContentProtection(own.private);
    listen();
    said = '';
    send('own', about());
  };
  ipcMain.on(
    'own',
    mine(({ startup, app: program, off, ...change }) => {
      if (typeof startup === 'boolean') app.setLoginItemSettings({ openAtLogin: startup });
      set(typeof program === 'string' ? choose(own, program, !!off) : change);
    }),
  );
  ipcMain.on(
    'time',
    mine((what, value) => asked(what, value)),
  );
  /* asked once a day by the page, unless you don't want to know */
  ipcMain.handle('newest', e =>
    e.sender === overlay?.webContents
      ? newest((...a) => net.fetch(...a), existsSync(path.join(path.dirname(process.execPath), 'Uninstall Pixel Mascots.exe')))
      : null,
  );
  /* the programs that are open, and the ones you have chosen something for */
  const icons = new Map();
  ipcMain.handle('programs', async e => {
    if (e.sender !== overlay?.webContents) return [];
    const open = new Map();
    for (const w of cached) if (w.file && !open.has(w.app)) open.set(w.app, w.file);
    for (const [, file] of open)
      if (!icons.has(file))
        icons.set(
          file,
          await app.getFileIcon(file, { size: 'normal' }).then(
            i => i.toDataURL(),
            () => '',
          ),
        );
    return [
      ...[...open].map(([id, file]) => ({
        id,
        name: win.nameOf(file),
        icon: icons.get(file),
        off: staysOff(own, id),
        open: true,
      })),
      ...[...new Set([...own.off, ...own.on])]
        .filter(id => !open.has(id))
        .map(id => ({ id, name: id.replace(/\.exe$/, ''), icon: '', off: staysOff(own, id), open: false })),
    ].sort((a, b) => a.name.localeCompare(b.name));
  });

  /* ---- the tray ---- */
  const show = on => {
    sleep(false);
    send('out', on);
  };
  const settings = tab => {
    sleep(false);
    if (!ready) return send('panel', tab || true);
    setTimeout(() => send('panel', tab || true), 120);
  };
  function menu() {
    tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: 'Open the panel', click: () => settings() },
        { label: 'Settings', click: () => settings('settings') },
        { type: 'separator' },
        { label: out ? 'Send them away' : 'Bring them back', click: () => show(!out) },
        { label: 'Everybody back home', enabled: out, click: () => send('home') },
        { type: 'separator' },
        time.run
          ? { label: time.run.part === 'rest' ? 'Stop the break' : 'Stop focusing', click: () => asked('stop') }
          : { label: `Focus for ${time.focus.minutes} minutes`, enabled: out, click: () => asked('start') },
        { type: 'separator' },
        { label: 'Quit', click: () => app.quit() },
      ]),
    );
  }
  tray = new Tray(nativeImage.createFromPath(icon('tray.ico')));
  tray.setToolTip('Pixel Mascots');
  tray.on('click', () => settings());
  menu();
  app.on('second-instance', () => settings());
  app.on('before-quit', () => {
    app.quitting = true;
    shakes.stop();
  });
  app.on('window-all-closed', () => rest || app.quit());
  open();
  listen();
  turn();
}

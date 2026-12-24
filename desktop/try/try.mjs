/* Tries the built app on a real Windows with real windows, a real pointer and pictures of the screen:
     node desktop/try/try.mjs "desktop/dist/win-unpacked/Pixel Mascots.exe" desktop/dist/try
   Runs in GitHub Actions (desktop.yml). Don't use the mouse meanwhile. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [exe, out] = process.argv.slice(2).map(p => path.resolve(p)),
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-')),
  data = path.join(dir, 'data'),
  PORT = 9333,
  wait = ms => new Promise(ok => setTimeout(ok, ms));
fs.mkdirSync(out, { recursive: true });
const failed = [];
const check = (what, ok, more = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${more === '' ? '' : `  ${JSON.stringify(more)}`}`);
  if (!ok) failed.push(what);
};
const until = async (fn, ms = 15000) => {
  for (const t = Date.now(); Date.now() - t < ms; await wait(100)) {
    const x = await fn().catch(() => null);
    if (x) return x;
  }
  return null;
};
/* the windows */
const ps = spawn(
  'powershell',
  ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', fileURLToPath(new URL('windows.ps1', import.meta.url)), '-Dir', dir],
  { stdio: 'inherit' },
);
const tell = async line => {
  fs.writeFileSync(path.join(dir, 'do.tmp'), line);
  fs.renameSync(path.join(dir, 'do.tmp'), path.join(dir, 'do.txt'));
  const f = path.join(dir, 'done.txt');
  if (!(await until(async () => fs.existsSync(f), 30000))) throw new Error(`no answer to: ${line}`);
  const x = fs.readFileSync(f, 'utf8');
  fs.rmSync(f);
  if (x.startsWith('failed')) throw new Error(`${line}: ${x}`);
  return x;
};
const ask = async () => JSON.parse(await tell('ask'));
const shot = n => tell(`shot ${path.join(out, `${n}.png`)}`);
/* the app */
const launch = () =>
  spawn(exe, [`--remote-debugging-port=${PORT}`], {
    env: { ...process.env, PIXEL_MASCOTS_DATA: data, PIXEL_MASCOTS_LOG: '1', ELECTRON_ENABLE_LOGGING: '1' },
    stdio: 'inherit',
  });
/* the machine has animations turned off, as servers do: this also tries the switch for that */
fs.mkdirSync(path.join(data, 'mascots'), { recursive: true });
fs.writeFileSync(path.join(data, 'mascots/app.json'), JSON.stringify({ move: true }));
let app = null,
  page = null;
async function connect() {
  const target = await until(
    async () => (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find(t => t.type === 'page'),
    60000,
  );
  if (!target) throw new Error('the app has no page');
  const ws = new WebSocket(target.webSocketDebuggerUrl),
    waits = new Map();
  let n = 0;
  await new Promise((ok, no) => ((ws.onopen = ok), (ws.onerror = no)));
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    waits.get(m.id)?.(m);
    waits.delete(m.id);
  };
  return {
    close: () => ws.close(),
    run: (fn, ...args) =>
      new Promise((ok, no) => {
        waits.set(++n, m =>
          m.result?.exceptionDetails ? no(new Error(JSON.stringify(m.result.exceptionDetails))) : ok(m.result?.result?.value),
        );
        ws.send(
          JSON.stringify({
            id: n,
            method: 'Runtime.evaluate',
            params: { expression: `(${fn})(...${JSON.stringify(args)})`, awaitPromise: true, returnByValue: true },
          }),
        );
      }),
  };
}
const where = () =>
  page.run(() =>
    pixelMascots.store.world.pets.map(p => ({
      id: p.id,
      x: p.x,
      y: p.y,
      high: p.high,
      busy: p.busy,
      air: p.air,
      win: pixelMascots.desk.under(p)?.win ?? 0,
    })),
  );
/* onto one of the windows, whatever they are doing */
const climb = (id, win) =>
  page.run(
    async (id, win) => {
      const { store, desk } = pixelMascots,
        p = store.pet(id),
        s = store.world.surfaces().find(q => desk.lineOf(q.el)?.win === win);
      if (!s) return false;
      p.go(() => p.jump(s, (s.x0 + s.x1) / 2));
      for (let i = 0; i < 80 && p.key !== s.key; i++) await new Promise(ok => setTimeout(ok, 50));
      await new Promise(ok => setTimeout(ok, 1300));
      return desk.under(p)?.win === win;
    },
    id,
    win,
  );
const calm = () => page.run(() => pixelMascots.store.set({ wander: 'none', surprises: 'never', things: 0 }));

try {
  await until(async () => (await ask()).forms.length === 2, 60000);
  app = launch();
  page = await connect();
  check('it starts and knows the screen', !!(await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000)));
  check('they move, although animations are off in Windows', await page.run(() => !pixelMascots.store.world.still));
  await wait(1500);
  await shot('1-first-start');
  check('nobody lives here yet, so it asks', await page.run(() => !!document.querySelector('.pxm-first')));
  await page.run(() => {
    const { store } = pixelMascots;
    store.choose('cobble');
    store.set({ unlocked: true });
    store.set({ pets: ['cobble', 'rollo', 'bruno', 'gus'] });
    store.show(null);
  });
  await wait(6000);
  await calm();
  let { forms } = await ask();
  const one = forms.find(f => f.name === 'one'),
    two = forms.find(f => f.name === 'two'),
    desk = await page.run(() => pixelMascots.desk.now);
  console.log(JSON.stringify(desk));
  const e1 = desk.edges.find(e => e.win === one.id);
  check('it found both windows', !!e1 && desk.edges.some(e => e.win === two.id));
  check('and their edges are where they are', !!e1 && Math.abs(e1.y - one.y) <= 2 && Math.abs(e1.x0 - one.x) <= 12, [e1, one]);
  check('the floor is above the taskbar', desk.floors.length === 1 && desk.floors[0].y < desk.h, desk.floors);
  await shot('2-on-the-taskbar');
  check('Cobble climbs onto window one', await climb('cobble', one.id));
  check('Rollo climbs onto window two', await climb('rollo', two.id));
  await shot('3-on-the-windows');

  /* a ride */
  const before = (await where()).find(p => p.id === 'cobble');
  await tell('slide one 60 90 60');
  await wait(400);
  const during = (await where()).find(p => p.id === 'cobble');
  await shot('4-riding');
  await wait(1800);
  const after = (await where()).find(p => p.id === 'cobble');
  check('he rides along', during.win === one.id && after.win === one.id && Math.abs(after.y - before.y - 90) < 4, [
    before,
    during,
    after,
  ]);
  await page.run(
    () =>
      (window.throwns = 0) ||
      (window.watching = setInterval(() => (window.throwns += pixelMascots.store.pet('cobble').busy === 'thrown'), 20)),
  );
  await tell('slide one 420 0 6');
  await wait(250);
  await shot('5-pulled-away');
  await wait(2500);
  check('and falls off when it is pulled away', (await page.run(() => (clearInterval(watching), throwns))) > 0, await where());
  await tell('slide one -420 0 20');
  await wait(700);

  /* the pointer */
  await climb('cobble', one.id);
  const px = await page.run(() => {
    const p = pixelMascots.store.pet('cobble'),
      [x, y] = pixelMascots.desk.now.at;
    return { x: p.x, y: p.y - p.high * 0.4, at: [x, y], dpr: devicePixelRatio, taps: p.own.n.tap || 0 };
  });
  const was = await ask();
  await tell('front two');
  await tell(`mouse ${Math.round(px.x * px.dpr)} ${Math.round(px.y * px.dpr)}`);
  await wait(500);
  const front = (await ask()).front;
  await tell('down');
  await tell('up');
  await wait(600);
  const now = await ask(),
    taps = await page.run(() => pixelMascots.store.pet('cobble').own.n.tap || 0);
  check('a click on him tickles him', taps === px.taps + 1, [px, taps]);
  check('and doesn’t take the keyboard away from your window', now.front === front && front !== 0, [front, now.front]);
  await tell(`mouse ${one.x + 120} ${one.y + 90 + 200}`);
  await wait(500);
  await tell('down');
  await tell('up');
  await wait(400);
  check('a click beside him goes to the window', (await ask()).clicks === was.clicks + 1, [was.clicks, (await ask()).clicks]);
  /* carried over to the other window */
  await tell(`mouse ${Math.round(px.x * px.dpr)} ${Math.round(px.y * px.dpr)}`);
  await wait(500);
  await tell('down');
  for (let i = 1; i <= 12; i++)
    await tell(
      `mouse ${Math.round(px.x + ((two.x + 150 - px.x) * i) / 12)} ${Math.round(px.y + ((two.y - 90 - px.y) * i) / 12)}`,
    );
  await shot('6-in-your-hand');
  await wait(300);
  await tell('up');
  await wait(2500);
  check('you can carry him to another window', (await where()).find(p => p.id === 'cobble').win === two.id, await where());
  await tell('mouse 5 5');

  /* games */
  await climb('cobble', one.id);
  await climb('rollo', two.id);
  check('they play catch', !!(await until(() => page.run(() => pixelMascots.life.play('catch')), 8000)));
  await wait(4300);
  await shot('7-catch');
  await wait(8000);
  check('one of them hides', !!(await until(() => page.run(() => pixelMascots.life.play('hide')), 15000)));
  await until(
    () =>
      page.run(() => {
        const l = pixelMascots.store.world.pets.map(p => p.sink),
          still = window.sinks && l.some((x, i) => x > 0 && x < 1 && x === window.sinks[i]);
        window.sinks = l;
        return still;
      }),
    6000,
  );
  await shot('8-hiding');
  await wait(6000);

  /* windows that go away */
  await climb('rollo', two.id);
  await tell('min two');
  await wait(3000);
  const down = (await where()).find(p => p.id === 'rollo');
  check('a minimised window drops who stood on it', down.win !== two.id && !down.air, down);
  await tell('normal two');
  await wait(700);
  await tell('full two');
  check('full screen: they are gone', !!(await until(() => page.run(() => document.visibilityState === 'hidden'), 5000)));
  await wait(500);
  await shot('9-full-screen');
  await tell('normal two');
  check('and back afterwards', !!(await until(() => page.run(() => document.visibilityState === 'visible'), 5000)));
  await wait(1500);
  await shot('10-back');

  /* a program that is to be left alone */
  const programs = await page.run(() => window.desktop.programs());
  console.log(JSON.stringify(programs.map(p => ({ ...p, icon: p.icon.length }))));
  const shell = programs.find(p => /powershell/.test(p.id));
  check('programs have names and icons', !!shell && !/\.exe/.test(shell.name) && shell.icon.length > 100, shell?.name);
  await page.run(id => window.desktop.say('own', { app: id, off: true }), shell.id);
  await wait(3000);
  check(
    'nobody stays on a program that is to be left alone',
    (await where()).every(p => !p.win) &&
      (await page.run(l => !pixelMascots.desk.now.edges.some(e => l.includes(e.win)), [one.id, two.id])),
    await where(),
  );
  await shot('11-left-alone');
  await page.run(id => window.desktop.say('own', { app: id, off: false }), shell.id);
  await wait(500);

  /* the panel */
  await page.run(() => pixelMascots.store.show('cobble', 'settings'));
  await wait(1200);
  await page.run(() =>
    document.querySelectorAll('.pxm-group').forEach(g => /^(Programs|Desktop)/.test(g.textContent) && (g.open = true)),
  );
  await page.run(() => document.querySelector('.pxm-groups').scrollIntoView());
  await wait(600);
  await shot('12-panel');
  /* the real pointer in it: the wheel scrolls it without a jump, and a switch goes over where it is */
  const spot = q =>
    page.run(q => {
      const l = [...document.querySelectorAll(q)],
        b = document.querySelector('.pxm-body').getBoundingClientRect(),
        r = l.map(e => e.getBoundingClientRect()).find(r => r.top > b.top + 40 && r.bottom < b.bottom - 40) || b;
      return [(r.left + r.width / 2) * devicePixelRatio, (r.top + r.height / 2) * devicePixelRatio].map(Math.round);
    }, q);
  await page.run(() => {
    document.querySelector('.pxm-body').scrollTop = 0;
    window.wheel = [];
    let last = performance.now();
    window.wheeling = true;
    const look = t => {
      wheel.push([t - last, document.querySelector('.pxm-body').scrollTop]);
      last = t;
      if (wheeling) requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  await tell(`mouse ${(await spot('.pxm-none')).join(' ')}`);
  await wait(300);
  for (let i = 0; i < 6; i++) await tell('wheel -120');
  await wait(700);
  const rolled = await page.run(() => {
    wheeling = false;
    const l = wheel.slice(1),
      ms = l.map(x => x[0]).sort((a, b) => a - b);
    return {
      to: l.at(-1)[1],
      back: l.filter((x, i) => i && x[1] < l[i - 1][1]).length,
      half: Math.round(ms[ms.length >> 1]),
      most: Math.round(ms.at(-1)),
    };
  });
  console.log('scrolling, ms between two pictures:', JSON.stringify(rolled));
  check('the wheel scrolls the panel, and never back', rolled.to > 300 && rolled.back === 0, rolled);
  await page.run(() => document.querySelector('.pxm-programs').scrollIntoView({ block: 'center' }));
  await wait(200);
  await tell(`mouse ${(await spot('.pxm-programs .pxm-switch')).join(' ')}`);
  await wait(300);
  const state = () =>
      page.run(() => {
        const e = document.querySelector('.pxm-switch:hover');
        return (
          e && { on: e.checked, y: Math.round(e.getBoundingClientRect().y), top: document.querySelector('.pxm-body').scrollTop }
        );
      }),
    lit = await state();
  await tell('down');
  await tell('up');
  await wait(400);
  const flipped = await state();
  check(
    'a switch goes over where it is, and nothing moves',
    lit && flipped?.on === !lit.on && flipped.y === lit.y && flipped.top === lit.top,
    [lit, flipped],
  );
  await tell('down');
  await tell('up');
  await wait(300);
  await page.run(() => pixelMascots.store.show('cobble', 'looks'));
  await wait(900);
  await shot('12b-outfits');
  await page.run(() => pixelMascots.store.show('cobble', 'care'));
  await wait(500);
  await page.run(() => (document.querySelector('.pxm-name').focus(), document.querySelector('.pxm-name').select()));
  await tell('keys Pebble');
  await wait(500);
  check(
    'you can type a name',
    (await page.run(() => pixelMascots.store.nameOf('cobble'))) === 'Pebble',
    await page.run(() => pixelMascots.store.nameOf('cobble')),
  );
  await page.run(() => pixelMascots.store.show(null));
  await wait(900);
  const last = await ask();
  check('closed, the keyboard is yours again', last.front !== 0 && last.forms.some(f => f.id === last.front), last.front);

  /* what it costs */
  await tell('mouse 5 5');
  const cost = () =>
    new Promise(ok => {
      let s = '';
      const p = spawn('powershell', [
        '-NoProfile',
        '-Command',
        `Get-Process 'Pixel Mascots' | ForEach-Object { "$($_.CPU) $($_.WorkingSet64)" }`,
      ]);
      p.stdout.on('data', d => (s += d));
      p.on('close', () =>
        ok(
          s
            .trim()
            .split(/\r?\n/)
            .map(l => l.split(' ').map(x => Number(x.replace(',', '.'))))
            .reduce((a, [c, m]) => [a[0] + c, a[1] + m], [0, 0]),
        ),
      );
    });
  const [c0] = await cost(),
    t0 = Date.now();
  await wait(12000);
  const [c1, mem] = await cost();
  console.log(
    `processor: ${(((c1 - c0) / ((Date.now() - t0) / 1000)) * 100).toFixed(0)}% of one core (no graphics card here), memory: ${Math.round(mem / 1048576)} MB`,
  );

  /* it remembers */
  page.close();
  app.kill();
  await wait(2500);
  check('it wrote down what it knows', fs.existsSync(path.join(data, 'mascots/settings.json')));
  app = launch();
  page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await wait(3000);
  check('and knows it the next time', (await page.run(() => pixelMascots.store.settings.pets.length)) === 4);
  await shot('13-next-time');
} catch (e) {
  console.error(e);
  failed.push(String(e));
  await shot('failed').catch(() => {});
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);

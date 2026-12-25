/* What the try-outs share: windows of their own to move about (windows.ps1), the app with an empty memory, and its page */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const wait = ms => new Promise(ok => setTimeout(ok, ms));
export const until = async (fn, ms = 15000) => {
  for (const t = Date.now(); Date.now() - t < ms; await wait(100)) {
    const x = await fn().catch(() => null);
    if (x) return x;
  }
  return null;
};
export const failed = [];
export const check = (what, ok, more = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${more === '' ? '' : `  ${JSON.stringify(more)}`}`);
  if (!ok) failed.push(what);
};
/* own: what the app is to know when it starts */
export function begin({ exe, port, own, more = [] }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mascots-')),
    data = path.join(dir, 'data');
  fs.mkdirSync(path.join(data, 'mascots'), { recursive: true });
  fs.writeFileSync(path.join(data, 'mascots/app.json'), JSON.stringify(own));
  const ps = spawn(
    'powershell',
    [
      '-NoProfile',
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      fileURLToPath(new URL('windows.ps1', import.meta.url)),
      '-Dir',
      dir,
      ...more,
    ],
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
  const launch = () =>
    spawn(exe, [`--remote-debugging-port=${port}`, '--mute-audio'], {
      env: {
        ...process.env,
        PIXEL_MASCOTS_DATA: data,
        PIXEL_MASCOTS_LOG: '1',
        PIXEL_MASCOTS_NO_MOUSE: '1',
        ELECTRON_ENABLE_LOGGING: '1',
      },
      stdio: 'inherit',
    });
  async function connect() {
    const target = await until(
      async () => (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'),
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
    const send = (method, params) =>
      new Promise(ok => {
        waits.set(++n, ok);
        ws.send(JSON.stringify({ id: n, method, params }));
      });
    return {
      close: () => ws.close(),
      send,
      run: async (fn, ...args) => {
        const m = await send('Runtime.evaluate', {
          expression: `(${fn})(...${JSON.stringify(args)})`,
          awaitPromise: true,
          returnByValue: true,
        });
        if (m.result?.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails));
        return m.result?.result?.value;
      },
    };
  }
  return { dir, data, ps, tell, launch, connect };
}
/* onto one of the windows, whatever they are doing */
export const climb = (page, id, win) =>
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
/* How steady the panel scrolls while `roll` turns the wheel */
export async function scrolling(page, roll) {
  await page.run(() => {
    document.querySelector('.pxm-body').scrollTop = 0;
    window.wheel = [];
    window.wheeling = true;
    let last = performance.now();
    const look = t => {
      wheel.push([t - last, document.querySelector('.pxm-body').scrollTop]);
      last = t;
      if (wheeling) requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  await roll();
  await wait(700);
  return page.run(() => {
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
}
/* processor in % of one core, memory in MB */
export async function cost(seconds) {
  const ask = () =>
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
  const [c0] = await ask(),
    t = Date.now();
  await wait(seconds * 1000);
  const [c1, m] = await ask();
  return { processor: Math.round(((c1 - c0) / ((Date.now() - t) / 1000)) * 100), memory: Math.round(m / 1048576) };
}

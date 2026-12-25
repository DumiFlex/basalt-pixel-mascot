/* Looks at the built app on the computer somebody works on, on every screen it has:
     node desktop/try/look.mjs "…/Pixel Mascots.exe" pictures [--now | --gentle]
   It never touches the real pointer, plain windows of its own lie over yours meanwhile, and it only takes pictures of those.
   It waits for you to be away for a minute (not with --now) and stops as soon as you are back. Takes about a minute.
   --gentle: goes on while you work. Its windows are small strips, and the pictures show the app's own page and nothing
   of your screen. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, climb, cost, failed, scrolling, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p)),
  gentle = process.argv.includes('--gentle'),
  now = gentle || process.argv.includes('--now');
fs.mkdirSync(out, { recursive: true });
const { ps, tell, launch, connect } = begin({ exe, port: 9334, own: { music: false, move: now }, more: ['-Quiet'] });
let app = null,
  code = 0;
const here = async least => {
  if (!now && Number(await tell('idle')) < least) throw Object.assign(new Error('somebody is at the computer'), { back: true });
};
try {
  await here(60);
  app = launch();
  const page = await connect();
  await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('cobble');
    store.set({ unlocked: true });
    store.set({ pets: ['cobble', 'rollo', 'bruno', 'gus'], wander: 'none', surprises: 'never', things: 0 });
    store.show(null);
  });
  await wait(1500);
  /* a program that fills a screen meanwhile takes it away from them, so a check that fails may be no fault of theirs */
  await page.run(() => {
    window.taken = [];
    let was = '';
    setInterval(() => {
      const { screens, full } = pixelMascots.desk.now,
        is = `${screens.map(s => s.id).join(' + ')}${full ? ', something fills the other' : ''}`;
      if (is !== was) taken.push([Math.round(performance.now()), (was = is)]);
    }, 50);
  });
  /* from pixels of the page's layer to real ones: they count from the corner of all screens, at the scale of the main one */
  const desk = await page.run(() => ({ ...pixelMascots.desk.now, dpr: devicePixelRatio })),
    corner = (await tell('corner')).split(' ').map(Number),
    k = desk.dpr,
    real = (x, y) => [Math.round(corner[0] + x * k), Math.round(corner[1] + y * k)];
  console.log('screens:', JSON.stringify(desk.screens), 'scale:', k, 'corner:', JSON.stringify(corner));
  const wins = [];
  /* where the page itself has a real pixel */
  const inPage = (x, y) => [(x - corner[0]) / k - desk.at[0], (y - corner[1]) / k - desk.at[1]];
  for (const [i, { work }] of desk.screens.entries()) {
    const [x, y] = real(work.x0, work.y0),
      [x1, y1] = real(work.x1, work.y1),
      w = Math.round((gentle ? 300 : 420) * k),
      h = Math.round((gentle ? 80 : 260) * k),
      at = [x + Math.round((x1 - x) * 0.2), y + Math.round((y1 - y) * 0.4)];
    if (!gentle) await tell(`still back${i} ${x + 6} ${y + 6} ${x1 - x - 12} ${y1 - y - 12} DimGray`);
    wins.push({ id: Number(await tell(`still one${i} ${at.join(' ')} ${w} ${h} LightSteelBlue frame`)), at, w, h });
  }
  await wait(900);
  const picture = async (n, x, y, w, h) => {
    if (gentle) {
      const [cx, cy] = inPage(x, y),
        clip = { x: Math.max(0, cx), y: Math.max(0, cy), width: w / k, height: h / k, scale: 1 },
        shot = await page.send('Page.captureScreenshot', { format: 'png', clip });
      return fs.writeFileSync(path.join(out, `${n}.png`), shot.result.data, 'base64');
    }
    await here(3);
    await tell(`crop ${[x, y, w, h].map(Math.round).join(' ')} ${path.join(out, `${n}.png`)}`);
  };
  const pad = Math.round(150 * k);
  for (const [i, { id, at, w, h }] of wins.entries()) {
    const n = i + 1,
      edge = await page.run(id => pixelMascots.desk.now.edges.find(e => e.win === id), id),
      e = edge && real(edge.x0, edge.y);
    check(`screen ${n}: the edge is where the window is`, !!e && Math.abs(e[1] - at[1]) <= 2 && Math.abs(e[0] - at[0]) <= 14, [
      e,
      at,
    ]);
    check(`screen ${n}: Cobble gets onto it`, await climb(page, 'cobble', id));
    await picture(`${n}-standing`, at[0] - 20, at[1] - pad, w + 40, h / 2 + pad);

    /* the panel */
    await page.run(() => pixelMascots.store.show('cobble', 'looks'));
    await wait(1200);
    const { work } = desk.screens[i],
      box = await page.run(() => {
        const r = document.querySelector('.pxm-panel').getBoundingClientRect(),
          [x, y] = pixelMascots.desk.now.at;
        return { x0: r.left + x, y0: r.top + y, x1: r.right + x, y1: r.bottom + y };
      });
    check(
      `screen ${n}: the panel is on it, and all of it`,
      box.x0 >= work.x0 && box.y0 >= work.y0 && box.x1 <= work.x1 && box.y1 <= work.y1,
      [box, work],
    );
    const [px, py] = real(box.x0, box.y0),
      panel = m => picture(`${n}-${m}`, px - 180 * k, py - 6 * k, (box.x1 - box.x0 + 186) * k, (box.y1 - box.y0 + 12) * k);
    await panel('outfits');
    await page.run(() => pixelMascots.store.show('cobble', 'settings'));
    await wait(500);
    await page.run(() => document.querySelector('.pxm-top button:nth-child(3)').click());
    await wait(300);
    const mid = await page.run(() => {
      const r = document.querySelector('.pxm-body').getBoundingClientRect();
      return { x: r.left + 8, y: r.top + r.height / 2 };
    });
    const rolled = await scrolling(page, async () => {
      for (let j = 0; j < 8; j++) {
        await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', ...mid, deltaX: 0, deltaY: 120 });
        await wait(40);
      }
    });
    check(
      `screen ${n}: it scrolls, and never back (ms between two pictures: ${rolled.half}, at most ${rolled.most})`,
      rolled.to > 300 && !rolled.back,
      rolled,
    );
    await panel('settings');
    await page.run(() => pixelMascots.store.show(null));
    await wait(400);
  }

  /* quiet hours: everybody goes down behind the edge and looks over it, each in its own way */
  {
    const all = await page.run(() => {
        const { store } = pixelMascots,
          ids = store.packs.map(p => p.id);
        store.set({ pets: ids });
        return ids;
      }),
      [x0, y0, x1, y1] = await page.run(() => {
        const { x0, y0, x1, y1 } = pixelMascots.desk.now.screens[0].work;
        return [x0, y0, x1, y1];
      });
    await until(() => page.run(n => pixelMascots.store.world.pets.length === n, all.length), 20000);
    await wait(4000);
    /* side by side at the bottom of the screen */
    await page.run(
      (x0, x1) => {
        const { store, desk } = pixelMascots,
          left = x0 - desk.now.at[0],
          w = (x1 - x0) / store.world.pets.length;
        for (const [i, p] of store.world.pets.entries()) {
          const on = store.world
            .surfaces()
            .filter(s => !s.hang && s.x0 <= left + w * i && s.x1 >= left + w * (i + 1) - 60)
            .sort((a, b) => b.y - a.y)[0];
          if (on) p.go(() => p.jump(on, left + w * (i + 0.5)));
        }
      },
      x0,
      x1,
    );
    await wait(4500);
    await page.run(() => pixelMascots.store.set({ quiet: 'peek' }));
    const [x, y] = real(x0, y1),
      high = Math.min(230, y1 - y0) * k;
    for (let i = 0; i < 12; i++) {
      await picture(`quiet-${String(i).padStart(2, '0')}`, x, y - high, (x1 - x0) * k, high);
      await wait(900);
    }
    const down = await page.run(() => pixelMascots.store.world.pets.filter(p => p.busy === 'over').map(p => p.id)),
      able = await page.run(() => pixelMascots.store.packs.filter(p => p.states.over).map(p => p.id));
    check(
      'quiet hours: they look over the edge',
      able.every(id => down.includes(id)),
      [down, able],
    );
    await page.run(() => pixelMascots.store.set({ quiet: 'off', pets: ['cobble', 'rollo', 'bruno', 'gus'] }));
    await wait(3000);
  }

  /* from the first screen to the last one, on a window that is pulled over */
  if (wins.length > 1) {
    const a = wins[0],
      b = wins.at(-1);
    await climb(page, 'cobble', a.id);
    const to = [b.at[0] + 60, b.at[1] + 60 + b.h];
    for (let s = 1; s <= 60; s++) {
      await tell(`at one0 ${a.at.map((v, j) => Math.round(v + ((to[j] - v) * s) / 60)).join(' ')}`);
    }
    await wait(900);
    const p = await page.run(() => {
      const p = pixelMascots.store.pet('cobble');
      return { x: p.x, y: p.y, win: pixelMascots.desk.under(p)?.win };
    });
    console.log('pulled over to the last screen, he is on', p.win === a.id ? 'it' : 'something else', JSON.stringify(p));
    await picture('pulled-over', to[0] - 20, to[1] - pad, a.w + 40, a.h / 2 + pad);
  }
  console.log('screens they could be on:', JSON.stringify(await page.run(() => taken)));
  console.log('cost:', JSON.stringify(await cost(6)));
} catch (e) {
  code = e.back ? 3 : 1;
  console.error(e.back ? `stopped: ${e.message}` : e);
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
if (!code && failed.length) code = 1;
console.log(code === 3 ? 'try again later' : code ? `${failed.length} failed` : 'all good');
process.exit(code);

/* Tries the built app on a real Windows with real windows, a real pointer and pictures of the screen:
     node desktop/try/try.mjs "desktop/dist/win-unpacked/Pixel Mascots.exe" desktop/dist/try
   Runs in GitHub Actions (desktop.yml). Don't use the mouse meanwhile. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, climb as climbOn, cost, failed, scrolling, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
/* the machine has animations turned off, as servers do: this also tries the switch for that */
const { data, ps, tell, launch, connect } = begin({ exe, port: 9333, own: { move: true } }),
  ask = async () => JSON.parse(await tell('ask')),
  shot = n => tell(`shot ${path.join(out, `${n}.png`)}`),
  climb = (id, win) => climbOn(page, id, win);
let app = null,
  page = null;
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
  check('Salty climbs onto window one', await climb('cobble', one.id));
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
  /* something lying beside him says what it is, with the pointer resting on it */
  const coin = await page.run(() => {
    const p = pixelMascots.store.pet('cobble'),
      t = (window.coin = p.world.things.coin(p, p.x + 90)),
      r = t.el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2].map(v => Math.round(v * devicePixelRatio));
  });
  await tell(`mouse ${coin.join(' ')}`);
  await wait(1200);
  const tag = await page.run(() => document.querySelector('.pxm-tag')?.textContent);
  await shot('6a-coin');
  await page.run(() => window.coin.live && pixelMascots.store.world.things.lift(window.coin));
  check('a coin says what it is when the pointer rests on it', /coin/i.test(tag || ''), [coin, tag]);
  await wait(500);
  const rests = await page.run(() => pixelMascots.store.world.pointer);
  check('it is gone, and they still know where the pointer rests', !!rests && Math.abs(rests.x - coin[0] / px.dpr) < 3, rests);
  /* Gus flies off with the real pointer, and pulls back when you pull */
  const spotted = () => page.run(() => ({ ...pixelMascots.store.world.pointer, busy: pixelMascots.store.pet('gus').busy })),
    steal = async pull => {
      await until(async () => !(await spotted()).busy, 15000);
      await tell(`mouse ${Math.round(desk.w * px.dpr * 0.6)} ${Math.round(desk.h * px.dpr * 0.45)}`);
      await wait(400);
      const from = await until(async () => (p => p.x !== undefined && p)(await spotted()), 5000);
      if (!from) return { plays: false, took: false };
      const plays = await page.run(() => pixelMascots.life.play('pointer'));
      const took = await until(async () => Math.abs((await spotted()).x - from.x) > 60, 16000);
      /* how far he is pulled off his way, and how long until he lets go */
      await page.run(() => {
        const { life } = pixelMascots,
          { freed, tugged } = life;
        window.fight = { far: 0, freed: 0 };
        life.tugged = p => ((fight.far = Math.max(fight.far, Math.hypot(p.x, p.y))), tugged(p));
        life.freed = () => ((fight.freed = performance.now() - fight.since), freed());
        fight.since = performance.now();
        fight.end = () => Object.assign(life, { freed, tugged });
      });
      if (pull) {
        await tell(`pull ${pull.join(' ')}`);
        await wait(250);
        await shot(`6c-tug-${pull[2]}`);
        await wait(3200);
      } else {
        await shot('6b-gus-has-the-pointer');
        await wait(3500);
      }
      const fought = await page.run(() => (fight.end(), { far: Math.round(fight.far), freed: Math.round(fight.freed) }));
      const to = await spotted();
      return { plays, took: !!took, from, to, off: Math.abs(to.x - from.x), ...fought };
    };
  const stolen = await steal();
  check('Gus flies off with the pointer', stolen.took && stolen.off > 200, stolen);
  const eased = await steal([-9, 0, 14]);
  check('pull a little, and he pulls back and keeps it', eased.took && eased.far > 24 && !eased.freed, eased);
  const back = await steal([-30, 0, 200]);
  check('a firm pull always has it back', back.took && back.freed > 0 && back.freed < 2800, back);
  await until(async () => !(await spotted()).busy, 15000);
  /* carried over to the other window */
  await climb('cobble', one.id);
  Object.assign(
    px,
    await page.run(() => {
      const p = pixelMascots.store.pet('cobble');
      return { x: p.x, y: p.y - p.high * 0.4 };
    }),
  );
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

  /* somebody heavy comes down on a window: it shakes, only when you want it, and ends where it was */
  const drop = async on => {
    await climb('cobble', one.id);
    await wait(800);
    await page.run(on => pixelMascots.store.set({ shake: on }), on);
    const at = async () => (await ask()).forms.find(f => f.name === 'one'),
      a = await at();
    await tell('watch one');
    await page.run(() => {
      const p = pixelMascots.store.pet('cobble');
      p.world.quake(p, 1);
    });
    if (on) {
      await wait(60);
      await shot('6d-shaken');
    }
    await wait(900);
    const b = await at();
    return {
      way: Number(await tell('watched')),
      same: a.x === b.x && a.y === b.y,
      on: (await where()).find(p => p.id === 'cobble').win === one.id,
    };
  };
  const off = await drop(false),
    on = await drop(true);
  await page.run(() => pixelMascots.store.set({ shake: false }));
  check('no window shakes unless you want it', off.way === 0 && off.same, off);
  check('a heavy landing shakes the window, and it ends where it was', on.way >= 6 && on.same && on.on, on);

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
  const group = name =>
    page.run(name => [...document.querySelectorAll('.pxm-top button')].find(b => b.textContent === name).click(), name);
  await group('Behaviour');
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
  await tell(`mouse ${(await spot('.pxm-none')).join(' ')}`);
  await wait(300);
  const rolled = await scrolling(page, async () => {
    for (let i = 0; i < 6; i++) await tell('wheel -120');
  });
  console.log('scrolling, ms between two pictures:', JSON.stringify(rolled));
  check('the wheel scrolls the panel, and never back', rolled.to > 300 && rolled.back === 0, rolled);
  await group('Places');
  await wait(300);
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
  /* it stays where it opened, whatever goes on around it: looked at in every picture the page draws */
  await page.run(() => {
    window.stood = new Set();
    window.standing = true;
    const look = () => {
      const r = document.querySelector('.pxm-panel')?.getBoundingClientRect();
      stood.add(r ? [screenX + r.left, screenY + r.top, document.visibilityState].map(String).join() : 'gone');
      if (standing) requestAnimationFrame(look);
    };
    look();
  });
  await tell('slide one 120 40 20');
  await wait(600);
  await tell('slide one -120 -40 20');
  await wait(600);
  await tell('full two');
  await wait(900);
  await shot('12c-panel-over-full-screen');
  await tell('normal two');
  await wait(900);
  await page.run(() => pixelMascots.store.show('rollo', 'care'));
  await wait(400);
  await page.run(() => pixelMascots.store.show('cobble', 'care'));
  await wait(400);
  const stood = await page.run(() => ((standing = false), [...stood]));
  check('the panel stays where it opened', stood.length === 1 && stood[0] !== 'gone', stood);
  /* you go on in another window while the panel is open, and come back to it */
  await tell('front two');
  await wait(500);
  check('screenshot programs pass it over, with the panel open too', (await tell('picked')) === 'no');
  const field = await page.run(() => {
    const r = document.querySelector('.pxm-name').getBoundingClientRect(),
      [x, y] = pixelMascots.desk.now.at;
    return { x: (r.left + x + r.width / 2) * devicePixelRatio, y: (r.top + y + r.height / 2) * devicePixelRatio };
  });
  await tell(`mouse ${Math.round(field.x)} ${Math.round(field.y)}`);
  await wait(500);
  await tell('down');
  await tell('up');
  await wait(500);
  await page.run(() => document.querySelector('.pxm-name').select());
  await tell('keys Boulder');
  await wait(500);
  check('a click into it, and you can type again', (await page.run(() => pixelMascots.store.nameOf('cobble'))) === 'Boulder');
  await page.run(() => pixelMascots.store.show(null));
  await wait(900);
  const last = await ask();
  check('closed, the keyboard is yours again', last.front !== 0 && last.forms.some(f => f.id === last.front), last.front);

  check('and screenshot programs pass it over', (await tell('picked')) === 'no');

  /* one switch for all of them: they leave, and nothing runs. Starting the app again only opens the panel, as the icon does */
  const seen = () => page.run(() => document.visibilityState === 'visible'),
    outs = () => page.run(() => pixelMascots.store.world.pets.length);
  await page.run(() => pixelMascots.store.set({ on: false }));
  /* the whole page goes, so there is nobody left to ask */
  const pages = async () => (await (await fetch('http://127.0.0.1:9333/json')).json()).filter(t => t.type === 'page').length;
  check('switched off, they leave and the window goes', !!(await until(async () => !(await pages()), 30000)), await pages());
  page.close();
  await wait(1000);
  const nothing = await cost(6);
  check('and nothing runs meanwhile', nothing.processor < 3, nothing);
  launch();
  page = await connect();
  check('the panel still opens', !!(await until(() => page.run(() => !!document.querySelector('.pxm-panel')), 8000)));
  await wait(1200);
  await shot('12d-switched-off');
  check('with everything they had', (await page.run(() => pixelMascots.store.nameOf('cobble'))) === 'Boulder');
  check('without bringing them back', (await outs()) === 0 && (await page.run(() => !pixelMascots.store.settings.on)));
  await page.run(() => document.querySelector('.pxm-panel .pxm-switch').click());
  check('the switch there does', !!(await until(async () => (await outs()) === 4, 8000)), await outs());
  await page.run(() => pixelMascots.store.show(null));
  await wait(4000);
  check('and they stay', (await seen()) && (await outs()) === 4);

  /* what it costs */
  await tell('mouse 5 5');
  const used = await cost(12);
  console.log(`processor: ${used.processor}% of one core (no graphics card here), memory: ${used.memory} MB`);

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

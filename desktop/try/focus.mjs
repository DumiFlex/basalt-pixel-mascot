/* Tries the focus timer and a reminder in the built app, on a computer somebody may be working on:
     node desktop/try/focus.mjs "…/Pixel Mascots.exe" pictures
   It opens no windows of its own, makes no sound and never touches the pointer, and the pictures show the app's own page and
   nothing of your screen. Takes about two minutes: the 25 minutes are nearly over when it starts. */
import fs from 'node:fs';
import path from 'node:path';
import { begin, check, failed, until, wait } from './kit.mjs';

const [exe, out] = process.argv.slice(2, 4).map(p => path.resolve(p));
fs.mkdirSync(out, { recursive: true });
const { data, ps, tell, launch, connect } = begin({ exe, port: 9335, own: { music: false, move: true }, more: ['-Quiet'] }),
  file = path.join(data, 'mascots/time.json'),
  MINUTE = 60000;
let app = null,
  page = null;
const time = () => JSON.parse(fs.readFileSync(file, 'utf8')),
  look = () =>
    page.run(() => {
      const w = pixelMascots.store.world;
      return {
        pets: w.pets.map(p => ({ id: p.id, status: p.status, asleep: p.asleep, words: p.bubble?.textContent || '' })),
        things: [...w.things.kept].map(t => t.thing.id),
      };
    }),
  /* the lower end of the main screen, where they walk */
  shot = async n => {
    const clip = await page.run(() => {
      const { desk, store } = pixelMascots,
        p = store.world.pets[0],
        s = desk.screenAt(p.x, p.y - 1) || desk.screens()[0],
        b = document.getElementById('mascots').getBoundingClientRect();
      return { x: s.x0 + b.left, y: s.y1 + b.top - 340, width: s.x1 - s.x0, height: 340, scale: 1 };
    });
    const x = await page.send('Page.captureScreenshot', { format: 'png', clip });
    fs.writeFileSync(path.join(out, `focus-${n}.png`), x.result.data, 'base64');
  },
  start = async () => {
    app = launch();
    page = await connect();
    await until(() => page.run(() => !!window.pixelMascots?.store.world), 30000);
  };
try {
  await start();
  await page.run(() => {
    const { store } = pixelMascots;
    store.set({ sound: false });
    store.choose('cobble');
    store.set({ unlocked: true });
    store.set({ pets: ['cobble', 'rollo', 'bruno', 'gus'], surprises: 'never', things: 0 });
    store.show(null);
  });
  await wait(9000);
  await page.run(() => pixelMascots.store.show('cobble', 'time'));
  await wait(1200);
  check('the page is there', await page.run(() => !!document.querySelector('.pxm-go')));
  await shot('1-panel');
  await page.run(() => document.querySelector('.pxm-go').click());
  await wait(800);
  check('Start starts it', time().run?.part === 'focus', time().run);
  await page.run(() => pixelMascots.store.show(null));
  const brought = await until(async () => {
    const s = await look();
    return (
      s.things.includes('hourglass') && s.pets.some(p => p.status !== 'idle') && s.pets.filter(p => p.asleep).length === 3 && s
    );
  }, 40000);
  check('somebody works beside the hourglass, and the others sleep', !!brought, brought || (await look()));
  await wait(700); // the words fade in
  await shot('2-focus');

  /* again, with a little more than a minute left and a reminder that is due */
  page.close();
  app.kill();
  await wait(2500);
  const t = Date.now(),
    s = time(),
    at = new Date(t + 10000);
  fs.writeFileSync(
    file,
    JSON.stringify({
      ...s,
      run: { ...s.run, ends: t + 80000 },
      reminders: [
        {
          id: 1,
          text: 'Water the plants',
          clock: [at.getHours(), at.getMinutes()].map(n => String(n).padStart(2, '0')).join(':'),
          repeat: 'once',
          next: +at,
          due: false,
        },
      ],
    }),
  );
  await start();
  const letter = await until(async () => {
    const x = await look();
    return x.things.includes('letter') && x.pets.some(p => p.words.includes('Water the plants')) && x;
  }, 75000);
  check('after a restart it goes on, and somebody brings the letter', !!letter, letter || (await look()));
  await wait(700);
  await shot('3-letter');
  await page.run(() => document.querySelector('.pxm-answers button').click());
  await wait(1500);
  check('Done, and it is off the list', time().reminders.length === 0, time().reminders);
  check('the break comes by itself', !!(await until(async () => time().run?.part === 'rest', 80000)), time().run);
  await wait(6000);
  const up = await look();
  check(
    'and everybody is up',
    up.pets.every(p => !p.asleep && p.status === 'idle'),
    up,
  );
  check('for five minutes', Math.abs(time().run.ends - Date.now() - 5 * MINUTE) < 30000, time().run);
  await shot('4-break');
  await page.run(() => desktop.say('time', 'stop'));
  check(
    'stopped, and the hourglass is carried away',
    !!(await until(async () => !(await look()).things.length, 45000)),
    await look(),
  );
} catch (e) {
  console.error(e);
  failed.push(String(e));
}
app?.kill();
await tell('quit').catch(() => {});
ps.kill();
console.log(failed.length ? `\n${failed.length} failed` : '\nall good');
process.exit(failed.length ? 1 : 0);

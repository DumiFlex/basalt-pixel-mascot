/* A new version: who hears of it and when, and the parcel a mascot brings for it. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { packs, createMascots } from '../dist/pixel-mascots.mjs';
import { Post, later, lookout } from '../player/post.js';
import { newestOf } from '../plugin/src/updates.js';
import { pick } from '../desktop/main/newest.js';
import { NOTES, hearNews, ownEntry } from '../opencode/src/news.js';

const DAY = 86400000,
  tick = () => new Promise(r => setImmediate(r));
const browser = t => {
  const kept = new Map(),
    was = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: k => kept.get(k) ?? null,
    setItem: (k, v) => kept.set(k, String(v)),
    removeItem: k => kept.delete(k),
  };
  t.after(() => {
    globalThis.localStorage = was;
  });
  return kept;
};
const mascots = () => createMascots({ packs, key: 't', places: [{ id: 'floor' }], t: k => k });

test('later goes by the numbers, and a beta is no news', () => {
  for (const [a, b] of [
    ['1.4.0', '1.3.9'],
    ['1.10.0', '1.9.0'],
    ['v2.0.0', '1.99.99'],
    ['1.4.0', '1.4.0-beta.2'],
  ]) {
    assert.ok(later(a, b), `${a} after ${b}`);
    assert.ok(!later(b, a), `${b} after ${a}`);
  }
  for (const [a, b] of [
    ['1.4.0', '1.4.0'],
    ['1.5.0-beta.1', '1.4.0'],
    ['', '1.0.0'],
    [undefined, '1.0.0'],
    ['1.0.0', undefined],
    ['newest', '1.0.0'],
  ])
    assert.ok(!later(a, b), `${a} after ${b}`);
});

test('it asks once a day, remembers the answer, and not at all when it is switched off', async t => {
  browser(t);
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval', 'Date'], now: 5 * DAY });
  let asked = 0,
    wanted = true,
    answer = { version: '1.1.0' };
  const heard = [],
    start = () =>
      lookout({
        key: 'k',
        version: '1.0.0',
        wanted: () => wanted,
        tell: x => heard.push(x?.version || null),
        async ask() {
          asked++;
          if (answer instanceof Error) throw answer;
          return answer;
        },
      });
  let l = start();
  await tick();
  assert.equal(asked, 0, 'not while the page is still loading');
  t.mock.timers.tick(15000);
  await tick();
  assert.deepEqual([asked, heard], [1, ['1.1.0']]);
  l.stop();
  /* the page is opened again the same day: the answer is still known */
  l = start();
  t.mock.timers.tick(15000);
  await tick();
  assert.deepEqual([asked, heard], [1, ['1.1.0', '1.1.0']]);
  /* no connection the day after: what was known before stays, and an hour later it tries again */
  answer = new Error('no connection');
  t.mock.timers.tick(DAY);
  await tick();
  const before = asked;
  assert.ok(before > 1);
  assert.equal(heard.at(-1), '1.1.0');
  answer = { version: '1.0.0' };
  t.mock.timers.tick(2 * 3600000);
  await tick();
  assert.ok(asked > before);
  assert.equal(heard.at(-1), null, 'the one that runs is no news');
  wanted = false;
  const last = asked;
  t.mock.timers.tick(3 * DAY);
  await tick();
  assert.equal(asked, last);
  l.stop();
});

test('the line about a version is closed for that version only, and the switch hides all of it', t => {
  browser(t);
  const s = mascots();
  assert.equal(s.newer, null);
  s.offer({ version: '1.1.0' });
  assert.deepEqual([s.newer.version, s.newer.hid], ['1.1.0', false]);
  s.dismiss();
  assert.equal(s.newer.hid, true);
  s.reset();
  assert.equal(s.newer.hid, true, 'the settings from the start bring no old news back');
  s.offer({ version: '1.2.0' });
  assert.equal(s.newer.hid, false);
  s.set({ updates: false });
  assert.equal(s.newer, null);
  s.set({ updates: true });
  s.offer(null);
  assert.deepEqual([s.newer, s.newest], [null, true]);
});

/* one mascot, its things and what the store says, with nothing drawn */
const place = o => {
  const p = { id: 'gus', x: 100, key: 'box', run: 1, pack: packs.find(q => q.id === 'gus'), sent: 0 },
    said = [],
    w = {
      born: 0,
      touched: 0,
      still: false,
      settings: { things: 5 },
      pets: [p],
      t: (k, v) => [k, v?.v].filter(Boolean).join(' '),
      calm: () => false,
      free: q => q === p && !p.held,
      onPanel: (...a) => said.push(a),
      things: {
        mail: null,
        lift(t) {
          if (this.mail === t) this.mail = null;
        },
        drop(q, thing) {
          this.mail = { thing, pet: q, x: q.x, surface: q.key };
        },
      },
      ...o,
    },
    mail = {
      news: { version: '1.1.0' },
      came: 0,
      due: () => mail.news,
      brought: () => mail.came++,
      opened: () => (mail.news = null),
    };
  p.deliver = thing => {
    p.sent++;
    p.brings = thing;
  };
  p.unwrap = () => (p.unwraps = true);
  return { w, p, mail, said, post: new Post(w, mail) };
};

test('somebody brings it, but not at once, not to an empty room and not when it should be quiet', () => {
  const { w, p, mail, post } = place();
  post.step(10000);
  assert.equal(p.sent, 0, 'the page has only just been opened');
  post.step(70000);
  assert.equal(p.sent, 0, 'nobody is there');
  w.touched = 69000;
  w.calm = () => true;
  post.step(70000);
  assert.equal(p.sent, 0, 'quiet');
  w.calm = () => false;
  w.settings.things = 0;
  post.step(70000);
  assert.equal(p.sent, 0, 'they may leave nothing lying about');
  w.settings.things = 5;
  p.held = true;
  post.step(70000);
  assert.equal(p.sent, 0, 'nobody is free');
  p.held = false;
  post.step(70000);
  assert.deepEqual([p.sent, mail.came, p.brings.name], [1, 1, 'version 1.1.0']);
  post.step(70016);
  assert.equal(p.sent, 1, 'on the way already');
});

test('anybody with hands may be the one who brings it', () => {
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const { w, p, post } = place({ touched: 30000 });
    const others = ['cobble', 'brick'].map(id => ({ ...p, id, pack: packs.find(q => q.id === id) }));
    const mole = { ...p, id: 'mole', pack: {} };
    w.pets.unshift(mole);
    w.pets.push(...others);
    w.free = () => true;
    seen.add(post.bring().id);
  }
  assert.deepEqual([...seen].sort(), ['brick', 'cobble', 'gus']);
});

test('while it lies there somebody points at it now and then, less and less, and nobody opens it for you', () => {
  const { w, p, mail, said, post } = place({ touched: -1e9 }),
    brick = { ...p, id: 'brick' };
  w.pets.push(brick);
  w.free = () => true;
  const by = [];
  for (const q of w.pets) q.present = () => by.push([q.id, Math.round(now / 1000)]);
  let now = 0;
  w.things.drop(p, post.thing);
  const until = s => {
    for (; now <= s * 1000; now += 1000) post.step(now);
  };
  until(300);
  assert.deepEqual(by, [], 'not while you are away');
  w.calm = () => true;
  w.touched = 1e12;
  until(400);
  assert.deepEqual(by, [], 'not when it should be quiet');
  w.calm = () => false;
  until(20000);
  assert.deepEqual(by, [
    ['brick', 401],
    ['gus', 581],
    ['brick', 1181],
    ['gus', 2981],
  ]);
  assert.ok(w.things.mail);
  assert.ok(mail.news);
  assert.deepEqual(said, []);
});

test('called away with it, somebody tries again a little later', () => {
  const { w, p, post } = place({ touched: 30000 });
  post.step(30000);
  p.run++;
  post.step(30100);
  assert.equal(p.sent, 1);
  w.touched = 60000;
  post.step(60000);
  assert.equal(p.sent, 2);
});

test('a click has it unpacked, and then the panel opens. A second click doesn’t wait', () => {
  const lying = () => {
    const x = place({ touched: 30000 });
    x.w.things.drop(x.p, x.post.thing);
    x.t = x.w.things.mail;
    x.post.open(x.t);
    return x;
  };
  const a = lying();
  assert.ok(a.p.unwraps);
  assert.deepEqual(a.said, []);
  a.post.show(a.p);
  assert.deepEqual([a.said, a.mail.news], [[['gus', 'care']], null]);

  const b = lying();
  b.post.open(b.t);
  assert.deepEqual([b.said, b.w.things.mail], [[['gus', 'care']], null]);

  /* taken by the collar while the paper flies: open is open */
  const c = lying();
  c.w.things.mail = null;
  c.p.run++;
  c.post.step(31000);
  assert.deepEqual(c.said, [['gus', 'care']]);
});

test('without movement it simply lies there, and a click shows the news at once', () => {
  const { w, p, said, post } = place({ still: true, touched: 30000 });
  post.step(30000);
  assert.ok(w.things.mail);
  assert.equal(p.sent, 0);
  post.open(w.things.mail);
  assert.deepEqual(said, [['gus', 'care']]);
});

test('thrown away, or unpacked in another window, it is gone', () => {
  const a = place({ still: true, touched: 30000 });
  a.post.step(30000);
  a.post.toss(a.w.things.mail);
  assert.deepEqual([a.w.things.mail, a.said, a.mail.news], [null, [], null]);
  const b = place({ still: true, touched: 30000 });
  b.post.step(30000);
  b.mail.news = null;
  b.post.step(30100);
  assert.equal(b.w.things.mail, null);
});

test('DeepSeek Harness: the newest one that can be installed', () => {
  const v = (version, o) => ({ version, bundle: true, ...o });
  assert.equal(
    newestOf([
      v('2.0.0-beta.1', { prerelease: true }),
      v('1.9.0', { incompatible: true }),
      v('1.8.0', { deprecated: 'x' }),
      v('1.7.0'),
    ]).version,
    '1.7.0',
  );
  assert.equal(newestOf([]), undefined);
});

test('Windows: its own releases among those of the plugins, and the file for the way it was put there', () => {
  const file = name => ({ name, browser_download_url: `https://x/${name}` }),
    r = (tag_name, o) => ({ tag_name, html_url: `https://x/${tag_name}`, assets: [], ...o }),
    list = [
      r('v1.4.0'),
      r('desktop-v0.9.0', { assets: [file('Pixel-Mascots-Setup-0.9.0.exe')] }),
      r('desktop-v0.10.0', { assets: [file('Pixel-Mascots-Setup-0.10.0.exe'), file('Pixel-Mascots-0.10.0-x64.zip')] }),
      r('desktop-v0.11.0', { draft: true }),
      r('desktop-v0.12.0', { prerelease: true }),
    ];
  assert.deepEqual(pick(list, true), {
    version: '0.10.0',
    notes: 'https://x/desktop-v0.10.0',
    file: 'https://x/Pixel-Mascots-Setup-0.10.0.exe',
  });
  assert.equal(pick(list, false).file, 'https://x/Pixel-Mascots-0.10.0-x64.zip');
  assert.equal(pick([r('desktop-v1.0.0')], true).file, 'https://x/desktop-v1.0.0', 'no file yet: its page');
  assert.equal(pick([r('v1.4.0')], true), null);
});
test('Windows: the files are called what a release calls them', () => {
  const yml = readFileSync(new URL('../.github/workflows/desktop-release.yml', import.meta.url), 'utf8');
  for (const name of ['Pixel-Mascots-Setup-$VERSION.exe', 'Pixel-Mascots-$VERSION-x64.zip']) assert.ok(yml.includes(name), name);
});

test('OpenCode: it says that there is a newer one, not which', t => {
  browser(t);
  const app = { source: 'package', target: 'opencode-pixel-mascots@latest', version: '0.1.0', outdated: true },
    terminal = { source: { type: 'package', target: 'opencode-pixel-mascots', version: '0.1.0', outdated: true } };
  assert.deepEqual(ownEntry([{ source: 'package', target: 'other' }, app]), {
    version: '0.1.0',
    outdated: true,
    target: 'opencode-pixel-mascots@latest',
  });
  assert.deepEqual(ownEntry([terminal]), { version: '0.1.0', outdated: true, target: 'opencode-pixel-mascots' });
  assert.equal(ownEntry([{ ...app, updating: true }]).outdated, false);
  assert.equal(ownEntry([{ source: 'file', target: '/home/me/opencode-pixel-mascots' }]), null);
  assert.equal(ownEntry(undefined), null);
  const s = mascots();
  hearNews(s, ownEntry([app]));
  assert.deepEqual([s.version, s.asks, s.newer.key, s.newer.notes], ['0.1.0', 'OpenCode', 'after-0.1.0', NOTES]);
  hearNews(s, { ...ownEntry([app]), outdated: false });
  assert.equal(s.newer, null);
});

test('Claude: what is built says its own version, and asks for that number', () => {
  const read = f => readFileSync(new URL(`../claude/${f}`, import.meta.url), 'utf8'),
    { version } = JSON.parse(read('package.json')),
    built = read('hooks/register.js');
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.ok(built.includes(`'${version}'`) || built.includes(`"${version}"`));
  assert.ok(!built.includes('0.0.0'));
  assert.ok(built.includes('DumiFlex/pixel-mascots/main/claude/package.json'));
});

/* Films scenes of the real player, frame by frame, with their sound, so that nothing is ever dropped or blurred.
   node tools/film/film.mjs out-folder [take ...] [--fps 30] [--width 780] [--height 240] [--scale 4] [--seed 1]
   Gives a folder of pictures and a .wav for every take in takes.mjs. Needs playwright with chromium. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TAKES } from './takes.mjs';

const { chromium } = createRequire(import.meta.url)('playwright'),
  root = fileURLToPath(new URL('../..', import.meta.url)),
  args = process.argv.slice(2),
  opt = (name, or) => {
    const i = args.indexOf(`--${name}`);
    return i < 0 ? or : +args.splice(i, 2)[1];
  };
const fps = opt('fps', 30),
  width = opt('width', 780),
  height = opt('height', 240),
  deviceScaleFactor = opt('scale', 4),
  seed = opt('seed', 1),
  [out, ...names] = args;
if (!out) throw new Error('Where to? node tools/film/film.mjs out-folder [take ...]');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2' };
const server = createServer((q, a) => {
  try {
    const { pathname } = new URL(q.url, 'http://x'),
      body = readFileSync(join(root, normalize(pathname)));
    a.writeHead(200, { 'content-type': TYPES[extname(pathname)] || 'application/octet-stream' }).end(body);
  } catch {
    a.writeHead(404).end();
  }
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));

/* 16 bit, two channels */
const wav = (data, rate = 44100) => {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + data.length, 4);
  h.write('WAVEfmt ', 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(2, 22);
  h.writeUInt32LE(rate, 24);
  h.writeUInt32LE(rate * 4, 28);
  h.writeUInt16LE(4, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
};

const browser = await chromium.launch();
async function film(name) {
  const take = TAKES[name];
  if (!take) throw new Error(`There is no take called ${name}`);
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor }),
    dir = join(out, name);
  mkdirSync(dir, { recursive: true });
  page.on('pageerror', e => console.error(name, e.stack));
  await page.addInitScript({ content: `window.SEED = ${seed}; window.TAKE = ${JSON.stringify(take)};` });
  await page.addInitScript({ path: join(root, 'tools/film/clock.js') });
  await page.goto(`http://127.0.0.1:${server.address().port}/tools/film/${take.page || 'stage.html'}`);
  for (let i = 0; !(await page.evaluate(() => !!window.film)); i++) {
    if (i > 100) throw new Error(`${name} does not start`);
    await new Promise(ok => setTimeout(ok, 50));
  }
  const on = ms => page.evaluate(n => window.advance(n), ms),
    began = Math.round((take.before || 0) * fps),
    frames = began + Math.round(take.seconds * fps);
  await on(8000); // until everybody has come in and stands still
  const from = await page.evaluate(() => performance.now());
  for (let i = 0; i < frames; i++) {
    if (i === began) await page.evaluate(take.start);
    await on(1000 / fps);
    await page.screenshot({ path: join(dir, String(i).padStart(5, '0') + '.png'), omitBackground: !!take.clear });
  }
  const sound = await page.evaluate(([a, b]) => window.tape(a, b), [from, from + (frames / fps) * 1000]);
  writeFileSync(join(out, `${name}.wav`), wav(Buffer.from(sound, 'base64')));
  await page.close();
}
try {
  await Promise.all((names.length ? names : Object.keys(TAKES)).map(film));
} finally {
  await browser.close();
  server.close();
}

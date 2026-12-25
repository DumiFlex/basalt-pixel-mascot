/* Draws the emojis: twenty moods for every mascot and two of their own, as smooth stickers of 128 x 128.

     node tools/emojis.js gus                   all of his, into mascots/gus/emojis/, with a zip
     node tools/emojis.js gus --out some/place  somewhere else
     node tools/emojis.js gus pog rage --sheet a.png   only a picture to look at, big and at the sizes a chat shows
*/
const fs = require('fs'),
  path = require('path'),
  zlib = require('zlib');
const { Resvg } = require('@resvg/resvg-js');
const { MOODS } = require('./emojis/moods');
const { sticker } = require('./emojis/kit');

const SIZE = 128,
  args = process.argv.slice(2);
const flag = name => {
  const i = args.indexOf(name);
  return i < 0 ? null : args.splice(i, 2)[1];
};
const out = flag('--out'),
  sheet = flag('--sheet'),
  from = flag('--from'),
  [id, ...only] = args;
const m = require(from ? path.resolve(from) : `./emojis/${id}`);

const svg = (body, x, y, side, size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${side} ${side}" width="${size}" height="${size}">${body}</svg>`;
/* cut to what is drawn, so it is always as big as it can be */
function fitted(body) {
  const from = -80,
    side = 288,
    shot = new Resvg(svg(body, from, from, side, side * 2)).render(),
    px = shot.pixels,
    w = shot.width;
  let a = w,
    b = w,
    c = 0,
    d = 0;
  for (let i = 3; i < px.length; i += 4)
    if (px[i] > 8) {
      const x = (i >> 2) % w,
        y = ((i >> 2) - x) / w;
      a = Math.min(a, x);
      c = Math.max(c, x + 1);
      b = Math.min(b, y);
      d = Math.max(d, y + 1);
    }
  const wide = Math.max(c - a, d - b) / 2 + 1;
  return [from + (a + c) / 4 - wide / 2, from + (b + d) / 4 - wide / 2, wide];
}
const all = { ...MOODS, ...m.own };
const pictures = Object.entries(all)
  .filter(([k]) => !only.length || only.includes(k))
  .map(([k, draw]) => {
    const body = draw.raw ? draw.raw(m) : sticker(() => draw(m));
    return [k, body, fitted(body)];
  });

const crc = b => zlib.crc32(b) >>> 0;
/* a zip that only holds the files as they are, always with the same date */
function zip(files) {
  const parts = [],
    list = [];
  let at = 0;
  for (const [name, data] of files) {
    const n = Buffer.from(name),
      h = Buffer.alloc(26);
    h.writeUInt16LE(20, 0);
    h.writeUInt16LE(0x21, 8);
    h.writeUInt32LE(crc(data), 10);
    h.writeUInt32LE(data.length, 14);
    h.writeUInt32LE(data.length, 18);
    h.writeUInt16LE(n.length, 22);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(at, 10);
    parts.push(Buffer.from('PK\x03\x04'), h, n, data);
    list.push(Buffer.concat([Buffer.from('PK\x01\x02'), Buffer.from([20, 0]), h, tail, n]));
    at += 30 + n.length + data.length;
  }
  const dir = Buffer.concat(list),
    end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1');
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, dir, end]);
}

if (sheet) {
  const columns = 11,
    W = 136,
    H = 192,
    rows = Math.ceil(pictures.length / columns);
  const put = (body, [x, y, side], px, py, size) => {
    const own = `n${Math.random().toString(36).slice(2)}`;
    return `<svg x="${px}" y="${py}" width="${size}" height="${size}" viewBox="${x} ${y} ${side} ${side}">${body.replace(/(id="|url\(#)/g, `$1${own}`)}</svg>`;
  };
  const cells = pictures.map(([, body, box], i) => {
    const x = (i % columns) * W,
      y = Math.floor(i / columns) * H;
    return (
      put(body, box, x + 4, y + 4, 128) +
      `<rect x="${x + 82}" y="${y + 138}" width="50" height="50" fill="#fff"/>` +
      put(body, box, x + 2, y + 139, 48) +
      put(body, box, x + 54, y + 152, 22) +
      put(body, box, x + 83, y + 139, 48)
    );
  });
  fs.writeFileSync(
    sheet,
    new Resvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${columns * W}" height="${rows * H}"><rect width="100%" height="100%" fill="#313338"/>${cells.join('')}</svg>`,
    )
      .render()
      .asPng(),
  );
} else {
  const to = out || path.join(__dirname, '../mascots', id, 'emojis');
  fs.mkdirSync(to, { recursive: true });
  const files = pictures.map(([k, body, [x, y, side]]) => [
    `${id}_${k}.png`,
    new Resvg(svg(body, x, y, side, SIZE)).render().asPng(),
  ]);
  for (const [name, data] of files) fs.writeFileSync(path.join(to, name), data);
  if (!only.length) fs.writeFileSync(path.join(to, `${id}-emojis.zip`), zip(files.sort((a, b) => (a[0] < b[0] ? -1 : 1))));
}

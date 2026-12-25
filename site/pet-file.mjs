/* The file of a pet (pet.mjs) for the ChatGPT app: a zip with its folder, made in the browser.
   The app only pushes a sheet along behind a window. But the sheet may itself be a moving picture, an animated PNG on which
   all pictures of a row show the same moment, so it doesn't matter which one the app is at and the mascot really moves. */
import { CELL, ROWS, SCALE, manifest, petOf } from './pet.mjs?v=128';

const FPS = 16,
  W = CELL.w * CELL.columns,
  H = CELL.h * ROWS.length;

/* ---- bytes ---- */
const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n;
});
function crc(bytes) {
  let c = ~0;
  for (const b of bytes) c = TABLE[(c ^ b) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}
const join = list => {
  const out = new Uint8Array(list.reduce((n, x) => n + x.length, 0));
  let at = 0;
  for (const x of list) {
    out.set(x, at);
    at += x.length;
  }
  return out;
};
/* numbers as bytes: [how many bytes, value] each */
const numbers = (list, little) => {
  const out = new Uint8Array(list.reduce((n, [size]) => n + size, 0)),
    view = new DataView(out.buffer);
  let at = 0;
  for (const [size, v] of list) {
    if (size === 1) view.setUint8(at, v);
    else if (size === 2) view.setUint16(at, v, little);
    else view.setUint32(at, v, little);
    at += size;
  }
  return out;
};
const text = s => new TextEncoder().encode(s),
  deflate = async bytes =>
    new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());

/* ---- the picture ---- */
const chunk = (type, data) => {
  const body = join([text(type), data]);
  return join([numbers([[4, data.length]]), body, numbers([[4, crc(body)]])]);
};
const rgba = c => {
  const s = c.length < 6 ? [...c.slice(1)].map(x => x + x).join('') : c.slice(1);
  return [0, 2, 4, 6].map(i => parseInt(s.slice(i, i + 2) || 'ff', 16));
};
/* the left part of the sheet as the lines of a PNG. One that repeats the line above is written as nothing but zeros, and
   drawn pixels are SCALE high, so most of them weigh next to nothing */
function lines(ink, w) {
  const out = new Uint8Array((w + 1) * H);
  for (let y = 0; y < H; y++) {
    const from = y * W,
      at = y * (w + 1);
    let same = y > 0;
    for (let i = from; same && i < from + w; i++) same = ink[i] === ink[i - W];
    if (same) out[at] = 2;
    else out.set(ink.subarray(from, from + w), at + 1);
  }
  return out;
}

/* progress: told how far it is, 0 to 1 */
export async function movingSheet(pack, look, choice, progress) {
  const pet = petOf(pack, look, choice),
    ink = new Uint8Array(W * H), // the sheet, in numbers of the palette
    palette = [[0, 0, 0, 0]],
    known = new Map();
  const number = c => {
    if (!c) return 0;
    if (!known.has(c)) {
      const q = rgba(c),
        far = l => l.reduce((d, v, k) => d + (v - q[k]) ** 2, 0);
      /* a palette holds 256: from there on the one that comes closest */
      const i =
        palette.length < 256
          ? palette.push(q) - 1
          : palette.reduce((best, l, k) => (k && (!best || far(l) < far(palette[best])) ? k : best), 0);
      known.set(c, i);
    }
    return known.get(c);
  };
  /* the same picture in this many windows of a row, from a column on */
  const paint = (row, column, p, times = 1) => {
    const left = column * CELL.w + Math.floor((CELL.w - p.w * SCALE) / 2),
      top = (row + 1) * CELL.h - p.h * SCALE;
    for (let y = 0; y < p.h; y++) {
      const at = (top + y * SCALE) * W + left;
      for (let x = 0; x < p.w; x++) {
        const a = p.x + x,
          b = p.y + y,
          v = a >= 0 && b >= 0 && a < p.W && b < p.H ? number(p.px[b * p.W + a]) : 0;
        ink.fill(v, at + x * SCALE, at + (x + 1) * SCALE);
      }
      for (let c = 1; c < times; c++) ink.copyWithin(at + c * CELL.w, at, at + p.w * SCALE);
      const wide = CELL.w * times;
      for (let k = 1; k < SCALE; k++) ink.copyWithin(at + k * W, at, at + wide);
    }
  };

  /* first the one that stands still, for whatever can't play the others */
  ROWS.forEach(({ times }, row) => {
    for (let c = 0; c < (times?.length || CELL.columns); c++) paint(row, c, pet.still(row, c));
  });
  const first = chunk('IDAT', await deflate(lines(ink, W)));

  /* then one round of idling. In that time every other row goes round a whole number of times, so nothing jumps where the
     picture starts over */
  const long = pet.time(0),
    n = Math.round(long * FPS),
    shown = [],
    frames = [];
  let count = 0;
  for (let i = 0; i < n; i++) {
    ROWS.forEach(({ id, times }, row) => {
      if (id === 'look') return;
      const once = pet.time(row),
        rounds = Math.max(1, Math.round(long / once)),
        p = pet.at(row, ((i * rounds) / n) * once);
      if (p.key === shown[row]) return;
      shown[row] = p.key;
      paint(row, 0, p, times.length);
    });
    /* after the first one only the half with everything that moves */
    const w = i ? CELL.w * 4 : W;
    frames.push(
      chunk('fcTL', numbers([[4, count++], [4, w], [4, H], [4, 0], [4, 0], [2, 1], [2, FPS], [1, 0], [1, 0]])), // prettier-ignore
      chunk('fdAT', join([numbers([[4, count++]]), await deflate(lines(ink, w))])),
    );
    progress?.((i + 1) / n);
  }
  return join([
    Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10),
    chunk('IHDR', numbers([[4, W], [4, H], [1, 8], [1, 3], [1, 0], [1, 0], [1, 0]])), // prettier-ignore
    chunk('acTL', numbers([[4, n], [4, 0]])), // prettier-ignore
    chunk('PLTE', Uint8Array.from(palette.flatMap(c => c.slice(0, 3)))),
    chunk('tRNS', Uint8Array.from(palette.map(c => c[3]))),
    first,
    ...frames,
    chunk('IEND', new Uint8Array(0)),
  ]);
}

/* ---- the zip ---- */
/* files: [name, bytes] each. Nothing is squeezed, the picture already is */
export function zip(files, when = new Date()) {
  const date = ((when.getFullYear() - 1980) << 9) | ((when.getMonth() + 1) << 5) | when.getDate(),
    time = (when.getHours() << 11) | (when.getMinutes() << 5) | (when.getSeconds() >> 1),
    parts = [],
    list = [];
  let at = 0;
  for (const [file, bytes] of files) {
    const name = text(file),
      about = [[2, 20], [2, 0x800], [2, 0], [2, time], [2, date], [4, crc(bytes)], [4, bytes.length], [4, bytes.length], [2, name.length], [2, 0]]; // prettier-ignore
    list.push(numbers([[4, 0x02014b50], [2, 20], ...about, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]], true), name); // prettier-ignore
    const head = numbers([[4, 0x04034b50], ...about], true);
    parts.push(head, name, bytes);
    at += head.length + name.length + bytes.length;
  }
  const index = join(list);
  return join([
    ...parts,
    index,
    numbers([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, index.length], [4, at], [2, 0]], true), // prettier-ignore
  ]);
}

/* { name, bytes } of the download */
export async function petFile(pack, look, choice, progress) {
  const info = manifest(pack, look, choice),
    sheet = await movingSheet(pack, look, choice, progress);
  return {
    name: `${info.id}.zip`,
    bytes: zip([
      [`${info.id}/pet.json`, text(JSON.stringify(info, null, 2) + '\n')],
      [`${info.id}/${info.spritesheetPath}`, sheet],
    ]),
  };
}

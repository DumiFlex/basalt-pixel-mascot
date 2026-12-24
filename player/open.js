/* Opens what people drop on the page: a .mascot (a zip with mascot.json and its pictures), the same files one by one, a Codex
   pet, or a sheet with the JSON that Aseprite exports. Whatever it was, a .mascot comes out.

   open([{ name, bytes }], { taken, known, decode })
     gives { pack, mascot, file, problems, from }: the finished pack, the clean manifest, and the bytes of a tidy .mascot to
     keep or to give back. pack is null when an error is among the problems. */
import { FORMAT, LIMITS, check, goodId } from './format.js';
import { custom } from './custom.js';

const MB = n => `${Math.round((n / 1048576) * 10) / 10} MB`;
const oops = (at, text) => ({ at, text, level: 'error' });
class Unreadable extends Error {}
/* named: the text says itself what it is about */
const no = (text, named) => {
  throw new Unreadable(named ? text : `The file ${text}`);
};
const u16 = (b, i) => b[i] | (b[i + 1] << 8),
  u32 = (b, i) => (u16(b, i) | (u16(b, i + 2) << 16)) >>> 0;

/* ---- zip ---- */
export const isZip = b => u32(b, 0) === 0x04034b50;
async function inflate(bytes, most) {
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),
    parts = [];
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    /* it says how large it is, and may lie about that */
    if ((n += value.length) > most) {
      reader.cancel().catch(() => {});
      no(`unpacks to more than ${MB(LIMITS.unpacked)}`);
    }
    parts.push(value);
  }
  const out = new Uint8Array(n);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}
export async function unzip(b) {
  let end = b.length - 22;
  while (end >= 0 && end > b.length - 65600 && u32(b, end) !== 0x06054b50) end--;
  if (end < 0 || u32(b, end) !== 0x06054b50) no('is cut off or damaged: the end of the zip is missing');
  const count = u16(b, end + 10),
    out = [];
  let at = u32(b, end + 16),
    left = LIMITS.unpacked;
  if (count > 500) no(`holds ${count} files, that is no mascot`);
  for (let i = 0; i < count; i++) {
    if (at + 46 > b.length || u32(b, at) !== 0x02014b50) no('is damaged');
    const flags = u16(b, at + 8),
      how = u16(b, at + 10),
      size = u32(b, at + 20),
      named = u16(b, at + 28),
      name = new TextDecoder().decode(b.subarray(at + 46, at + 46 + named)),
      head = u32(b, at + 42);
    at += 46 + named + u16(b, at + 30) + u16(b, at + 32);
    const base = name.split(/[\\/]/).pop();
    /* folders, and what systems put in beside the files */
    if (!base || base.startsWith('.') || name.startsWith('__MACOSX') || !/\.(json|png|webp)$/i.test(base)) continue;
    if (out.length >= LIMITS.files) no(`holds more than ${LIMITS.files} files`);
    if (flags & 1) no('has a password');
    if (head + 30 > b.length || u32(b, head) !== 0x04034b50) no('is damaged');
    const from = head + 30 + u16(b, head + 26) + u16(b, head + 28),
      raw = b.subarray(from, from + size);
    if (how && how !== 8) no('is packed in a way that can’t be read here. Make a normal zip');
    if (!how && raw.length > left) no(`unpacks to more than ${MB(LIMITS.unpacked)}`);
    let bytes = raw;
    if (how)
      try {
        bytes = await inflate(raw, left);
      } catch (e) {
        if (e instanceof Unreadable) throw e;
        no(`is damaged: ${base} can’t be unpacked`);
      }
    left -= bytes.length;
    out.push({ name: base, bytes });
  }
  return out;
}
let table;
const crc = b => {
  table ||= Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  let c = ~0;
  for (let i = 0; i < b.length; i++) c = table[(c ^ b[i]) & 255] ^ (c >>> 8);
  return ~c >>> 0;
};
/* pictures are packed already, so the files go in as they are */
export function zip(files) {
  const heads = [],
    parts = [];
  let at = 0;
  for (const { name, bytes } of files) {
    const n = new TextEncoder().encode(name),
      h = new DataView(new ArrayBuffer(46));
    /* one header is enough for both places: the one at the front is a part of the one at the end */
    h.setUint32(0, 0x02014b50, true);
    h.setUint16(4, 20, true);
    h.setUint16(6, 20, true);
    h.setUint16(8, 0x800, true);
    h.setUint16(14, 0x21, true);
    h.setUint32(16, crc(bytes), true);
    h.setUint32(20, bytes.length, true);
    h.setUint32(24, bytes.length, true);
    h.setUint16(28, n.length, true);
    h.setUint32(42, at, true);
    const front = new Uint8Array(30);
    front.set(new Uint8Array(h.buffer, 6, 26), 4);
    new DataView(front.buffer).setUint32(0, 0x04034b50, true);
    parts.push(front, n, bytes);
    heads.push(new Uint8Array(h.buffer), n);
    at += 30 + n.length + bytes.length;
  }
  const size = heads.reduce((s, x) => s + x.length, 0),
    end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, at, true);
  const out = new Uint8Array(at + size + 22);
  let to = 0;
  for (const p of [...parts, ...heads, new Uint8Array(end.buffer)]) {
    out.set(p, to);
    to += p.length;
  }
  return out;
}

/* ---- pictures ---- */
/* what it really is and how large, from its first bytes: a small file can unfold to a picture that fills the memory */
export function sizeOf(b) {
  const be = i => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0,
    word = i => String.fromCharCode(...b.subarray(i, i + 4));
  if (b.length > 24 && be(0) === 0x89504e47 && be(4) === 0x0d0a1a0a && word(12) === 'IHDR')
    return { type: 'image/png', w: be(16), h: be(20) };
  if (b.length > 30 && word(0) === 'RIFF' && word(8) === 'WEBP') {
    const u24 = i => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16),
      kind = word(12);
    if (kind === 'VP8X') return { type: 'image/webp', w: u24(24) + 1, h: u24(27) + 1 };
    if (kind === 'VP8 ') return { type: 'image/webp', w: u16(b, 26) & 0x3fff, h: u16(b, 28) & 0x3fff };
    if (kind === 'VP8L') {
      const n = u32(b, 21);
      return { type: 'image/webp', w: (n & 0x3fff) + 1, h: ((n >>> 14) & 0x3fff) + 1 };
    }
  }
  return null;
}
/* the pixels, by the browser */
export async function pixels(bytes, type) {
  const img = await createImageBitmap(new Blob([bytes], { type }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }),
    c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height }),
    g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  img.close();
  return { width: c.width, height: c.height, data: g.getImageData(0, 0, c.width, c.height).data };
}

/* ---- Aseprite ---- */
const NAMES = {
  stand: 'idle',
  standing: 'idle',
  walking: 'walk',
  move: 'walk',
  running: 'run',
  sleeping: 'sleep',
  jumping: 'jump',
  falling: 'fall',
  flying: 'fly',
  waving: 'wave',
  eating: 'eat',
  working: 'work',
  reading: 'read',
  swimming: 'swim',
};
const slug = s =>
  s
    .normalize('NFKD')
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^[-0-9]+|-+$/g, '')
    .slice(0, 30)
    .replace(/-+$/, '');
/* { size, anims: { name: [{ at, ms }] } }, or a text that says what is wrong */
export function tagsOf(json) {
  const list = Array.isArray(json?.frames)
    ? json.frames
    : json?.frames && typeof json.frames === 'object'
      ? Object.values(json.frames)
      : [];
  if (!list.length || list.length > LIMITS.frames) return `has ${list.length} frames`;
  const frames = [];
  for (const f of list) {
    const r = f?.frame,
      s = f?.spriteSourceSize || {},
      n = v => (Number.isInteger(v) && v >= 0 && v <= LIMITS.side ? v : null);
    if (!r || [r.x, r.y, r.w, r.h].some(v => n(v) === null)) return 'has a frame without a place on the sheet';
    if (f.rotated) return 'has turned frames. Export it again without "Rotated"';
    frames.push({
      ms: Math.min(5000, Math.max(20, Number(f.duration) || 100)),
      at: { x: r.x, y: r.y, w: r.w, h: r.h, dx: n(s.x) || 0, dy: n(s.y) || 0 },
      size: [n(f.sourceSize?.w) || r.w, n(f.sourceSize?.h) || r.h],
    });
  }
  const anims = Object.create(null),
    tags = Array.isArray(json.meta?.frameTags) ? json.meta.frameTags : [];
  for (const t of tags.slice(0, 80)) {
    const name = typeof t?.name === 'string' && slug(t.name),
      id = NAMES[name] || name;
    if (!id || !Number.isInteger(t.from) || !Number.isInteger(t.to) || t.from < 0 || t.to >= frames.length || t.to < t.from)
      continue;
    let l = frames.slice(t.from, t.to + 1);
    if (/reverse/.test(t.direction)) l.reverse();
    if (/^pingpong/.test(t.direction) && l.length > 2) l = [...l, ...l.slice(1, -1).reverse()];
    anims[id] ||= l;
  }
  if (!tags.length) anims.idle = frames;
  return { size: frames[0].size, anims };
}

/* ---- Codex pets ---- */
const CODEX = { w: 192, h: 208, columns: 8 },
  ROWS = {
    idle: { row: 0, frames: 6, times: [280, 110, 110, 140, 140, 320] },
    walk: { row: 1, frames: 8, fps: 9 },
    run: { row: 1, frames: 8, fps: 14 },
    wave: { row: 3, frames: 4, times: [140, 140, 140, 280] },
    jump: { row: 4, frames: 5, times: [140, 140, 140, 140, 280] },
    sad: { row: 5, frames: 8, times: [140, 140, 140, 140, 140, 140, 140, 240] },
    waiting: { row: 6, frames: 6, times: [150, 150, 150, 150, 150, 260] },
    work: { row: 7, frames: 6, times: [120, 120, 120, 120, 120, 220] },
    read: { row: 8, frames: 6, times: [150, 150, 150, 150, 150, 280] },
  };
const isCodex = s => s && s.w === CODEX.w * CODEX.columns && s.h % CODEX.h === 0 && s.h >= CODEX.h * 9;
const free = (id, taken) => {
  const s = goodId(id) ? id : 'my-mascot';
  return taken.includes(s) ? `${s.slice(0, 26)}-pet` : s;
};
const line = (v, n) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '');

/* ---- all of it ---- */
export async function open(files, opts = {}) {
  try {
    return await read(files, opts);
  } catch (e) {
    if (e instanceof Unreadable) return { pack: null, mascot: null, file: null, from: '', problems: [oops('', e.message)] };
    throw e;
  }
}
async function read(files, { taken = [], known = [], decode = pixels }) {
  const total = files.reduce((n, f) => n + f.bytes.length, 0);
  if (!files.length || !total) no('is empty');
  if (total > LIMITS.file) no(`is ${MB(total)}, the most is ${MB(LIMITS.file)}`);
  const packed = files.find(f => f.bytes.length > 22 && isZip(f.bytes));
  if (packed) files = await unzip(packed.bytes);
  const at = new Map();
  for (const f of files) at.set(f.name.toLowerCase(), f);
  const get = n => at.get(n?.toLowerCase()),
    json = f => {
      try {
        return JSON.parse(new TextDecoder().decode(f.bytes));
      } catch (e) {
        /* where it is, in words people can use */
        const n = +/position (\d+)/.exec(e.message)?.[1],
          row = Number.isFinite(n)
            ? new TextDecoder().decode(f.bytes).slice(0, n).split('\n').length
            : +/line (\d+)/.exec(e.message)?.[1];
        no(
          `${f.name} can’t be read${row ? `, look at line ${row}` : ''}. Often a comma is missing or there is one too many`,
          true,
        );
      }
    },
    pictures = files.filter(f => /\.(png|webp)$/i.test(f.name)),
    jsons = files.filter(f => /\.json$/i.test(f.name));
  let raw,
    from = 'mascot',
    tags = null;
  const own =
      get('mascot.json') ||
      jsons.find(f => /"format"\s*:/.test(new TextDecoder().decode(f.bytes.subarray(0, 4000))) && json(f)?.sheet),
    pet = get('pet.json'),
    codex = pictures.find(p => isCodex(sizeOf(p.bytes)));
  if (own) raw = json(own);
  else if (codex && (pet || pictures.length === 1)) {
    const p = pet ? json(pet) : {},
      sheet = get(typeof p.spritesheetPath === 'string' ? p.spritesheetPath.split(/[\\/]/).pop() : '') || codex,
      plain = codex.name.replace(/\.\w+$/, ''),
      name = line(p.displayName, 24) || (/^(sprite)?sheet$/i.test(plain) ? 'My pet' : line(plain, 24));
    from = 'codex';
    raw = {
      format: FORMAT,
      id: free(slug(line(p.id, 60) || name), taken),
      name,
      ...(line(p.description, 120) && { about: line(p.description, 120) }),
      sheet: { file: sheet.name, cell: [CODEX.w, CODEX.h], shrink: 3 },
      animations: ROWS,
    };
  } else {
    const ase = jsons.find(f => json(f)?.frames);
    if (ase) {
      const j = json(ase),
        sheet =
          get(typeof j.meta?.image === 'string' ? j.meta.image.split(/[\\/]/).pop() : '') ||
          (pictures.length === 1 && pictures[0]),
        plain = ase.name.replace(/\.\w+$/, '');
      if (!sheet) no(`${ase.name} is from Aseprite, but its picture isn’t here. Choose both files together`, true);
      from = 'aseprite';
      raw = {
        format: FORMAT,
        id: free(slug(plain), taken),
        name: line(plain, 24) || 'My mascot',
        sheet: { file: sheet.name, aseprite: ase.name },
        animations: {},
      };
      const s = tagsOf(j).size,
        big = s && Math.ceil(Math.max(...s) / LIMITS.cell);
      if (big > 1) raw.sheet.shrink = big;
    } else if (pet) no('has a pet.json, but no sheet of 1536 by 1872 beside it');
    else if (jsons.length) no('holds no mascot.json');
    else if (pictures.length)
      no(
        'is only a picture. It needs a mascot.json beside it that says where the animations are, or the JSON that Aseprite exports. Choose both files together',
      );
    else no('is no mascot. It should be a .mascot file, or a zip with a mascot.json in it');
  }
  if (raw?.sheet?.aseprite) {
    const f = get(raw.sheet.aseprite),
      t = f ? tagsOf(json(f)) : `isn’t here`;
    if (typeof t === 'string')
      return { pack: null, mascot: null, file: null, from, problems: [oops('sheet.aseprite', `${raw.sheet.aseprite} ${t}`)] };
    tags = t;
  }
  const { mascot, files: need = [], problems } = check(raw, { taken, known, aseprite: !!tags }),
    done = more => ({ pack: null, mascot, file: null, from, problems: [...problems, ...(more || [])] });
  if (!mascot) return done();
  const images = {},
    keep = [];
  for (const n of need) {
    const f = get(n),
      s = f && sizeOf(f.bytes);
    /* missing ones are named by custom(), with the place that asks for them */
    if (!f) continue;
    if (!s) return done([oops(n, 'is no PNG or WebP picture')]);
    if (!s.w || !s.h || s.w > LIMITS.side || s.h > LIMITS.side || s.w * s.h > LIMITS.area)
      return done([
        oops(
          n,
          `is ${s.w} by ${s.h}: too large. ${LIMITS.side} on a side is the most, and ${LIMITS.area / 1e6} million pixels in all`,
        ),
      ]);
    try {
      images[n] = await decode(f.bytes, s.type);
    } catch {
      return done([oops(n, 'can’t be opened, the picture is damaged')]);
    }
    keep.push({ name: n, bytes: f.bytes });
  }
  const made = custom(mascot, images, tags);
  problems.push(...made.problems);
  if (!made.pack) return done();
  const text = new TextEncoder().encode(JSON.stringify(raw, null, 2) + '\n');
  if (tags) keep.push({ name: raw.sheet.aseprite, bytes: get(raw.sheet.aseprite).bytes });
  return {
    pack: made.pack,
    mascot,
    file: zip([{ name: 'mascot.json', bytes: own ? own.bytes : text }, ...keep]),
    from,
    problems,
  };
}

/* a piece of a mascot.json the way you would write it: short things on one line */
const flat = v =>
  Array.isArray(v)
    ? `[${v.map(flat).join(', ')}]`
    : v && typeof v === 'object'
      ? `{ ${Object.entries(v)
          .map(([k, x]) => `${JSON.stringify(k)}: ${flat(x)}`)
          .join(', ')} }`
      : JSON.stringify(v);
export const written = (v, pad = '', wide = 62) => {
  const line = flat(v);
  if (!v || typeof v !== 'object' || line.length + pad.length < wide) return line;
  const inner = pad + '  ',
    l = Array.isArray(v)
      ? v.map(x => written(x, inner, wide))
      : Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${written(x, inner, wide)}`),
    [a, b] = Array.isArray(v) ? '[]' : '{}';
  return `${a}\n${l.map(x => inner + x).join(',\n')}\n${pad}${b}`;
};
/* Changes the mascot.json in a .mascot that open() gave, and leaves everything else in it. fn gets what is in it, to change */
export async function edit(file, fn) {
  const l = await unzip(file),
    m = l.find(f => f.name === 'mascot.json'),
    raw = JSON.parse(new TextDecoder().decode(m.bytes));
  fn(raw);
  m.bytes = new TextEncoder().encode(written(raw, '', 110) + '\n');
  return zip(l);
}

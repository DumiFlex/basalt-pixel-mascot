/* The floating pets for the ChatGPT app that the pages make (site/pet.mjs and pet-file.mjs). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inflateSync, crc32 } from 'node:zlib';
import { packs } from '../dist/pixel-mascots.mjs';
import {
  CELL,
  PLAYS,
  ROWS,
  STATES,
  TRICKS,
  checked,
  fitting,
  installer,
  manifest,
  named,
  offers,
  petOf,
  rowOf,
} from '../site/pet.mjs';
import { movingSheet, zip } from '../site/pet-file.mjs';

const gus = packs.find(p => p.id === 'gus');

for (const pack of packs) {
  const plays = PLAYS[pack.id];
  test(`${pack.id}: what the pet plays is there, and can be picked again`, () => {
    const list = fitting(pack);
    for (const a of [plays.rest, ...plays.tricks, ...STATES.map(s => plays[s])]) assert.ok(pack.anims[a], a);
    for (const s of ['idle', ...STATES]) {
      const l = offers(pack, s, list);
      assert.equal(new Set(l).size, l.length, s);
      assert.ok(l.length >= 12, `${s}: only ${l.length}`);
      assert.ok(l.includes(s === 'idle' ? plays.tricks[0] : plays[s]), s);
      for (const a of l) assert.ok(pack.anims[a], a);
    }
  });
  test(`${pack.id}: a sign covers nothing of the mascot and stays in one place`, () => {
    const [on, off] = [petOf(pack), petOf(pack, {}, { signs: false })];
    for (const s of ['running', 'waiting', 'review', 'failed']) {
      const row = rowOf(s),
        spots = new Set();
      for (let i = 0; i < 12; i++) {
        const t = (off.time(row) * i) / 12,
          [a, b] = [on.at(row, t), off.at(row, t)],
          own = a.px.flatMap((c, k) => (c !== b.px[k] ? [k] : []));
        assert.ok(own.length > 100, `${s}: no sign`);
        /* a spark may pass behind it */
        assert.ok(own.filter(k => b.px[k]).length <= 6, `${s} covers ${own.filter(k => b.px[k]).length}`);
        assert.ok(
          own.every(k => k % a.W >= a.x && k % a.W < a.x + a.w && Math.floor(k / a.W) >= a.y),
          `${s} is cut off`,
        );
        if (own.every(k => !b.px[k])) spots.add(own[0]);
      }
      assert.ok(spots.size <= 1, `${s} moves about`);
    }
  });
}

test('an animation with a bubble of its own gets no sign', () => {
  const pet = petOf(gus, {}, { waiting: 'ask' }),
    plain = petOf(gus, {}, { waiting: 'ask', signs: false }),
    row = rowOf('waiting');
  assert.deepEqual(pet.at(row, 1).px, plain.at(row, 1).px);
});

test('a choice from the browser is checked', () => {
  assert.deepEqual(checked(gus, null), {});
  assert.deepEqual(checked(gus, { running: 'nope', waiting: 'toString', tricks: 'x', signs: true, other: 1 }), {});
  assert.deepEqual(checked(gus, { running: PLAYS.gus.running, tricks: PLAYS.gus.tricks }), {}, 'ours is no choice');
  const l = checked(gus, { review: 'party', tricks: ['yawn', 'nope', 'flap', 'gum', 'preen'], signs: false });
  assert.deepEqual(l, { review: 'party', tricks: ['yawn', 'flap', 'gum'], signs: false });
  assert.equal(l.tricks.length, TRICKS);
});

test('every outfit and every choice is a pet of its own', () => {
  const crown = gus.wear.find(w => w.id === 'crown');
  assert.deepEqual(named(gus), { id: 'pixel-gus', name: 'Gus' });
  assert.deepEqual(named(gus, { wear: 'crown' }), { id: 'pixel-gus-crown', name: `Gus (${crown.name})` });
  const [a, b] = ['party', 'dance'].map(review => named(gus, {}, { review }).id);
  assert.notEqual(a, b);
  for (const id of [a, b]) assert.match(id, /^pixel-gus-[a-z0-9]+$/);
  assert.equal(manifest(gus).spriteVersionNumber, 3, 'the app copies older ones into the account');
  for (const pack of packs.filter(p => p.basedOn)) assert.match(manifest(pack).description, /Fan-made.*Not affiliated/);
});

test('the sheet is a moving PNG the app can take', async () => {
  const told = [],
    png = Buffer.from(await movingSheet(gus, {}, { tricks: [] }, k => told.push(k))),
    chunks = [];
  assert.equal(png.subarray(1, 4).toString(), 'PNG');
  for (let at = 8; at < png.length;) {
    const n = png.readUInt32BE(at),
      type = png.toString('latin1', at + 4, at + 8);
    assert.equal(png.readUInt32BE(at + 8 + n), crc32(png.subarray(at + 4, at + 8 + n)), type);
    chunks.push([type, png.subarray(at + 8, at + 8 + n)]);
    at += n + 12;
  }
  const of = t => chunks.filter(([type]) => type === t).map(([, d]) => d),
    [w, h] = [CELL.w * CELL.columns, CELL.h * ROWS.length];
  assert.deepEqual([w, h], [1536, 3536]);
  assert.deepEqual([of('IHDR')[0].readUInt32BE(0), of('IHDR')[0].readUInt32BE(4)], [w, h]);
  assert.equal(of('acTL')[0].readUInt32BE(0), of('fcTL').length);
  assert.equal(of('fdAT').length, of('fcTL').length);
  assert.equal(inflateSync(of('IDAT')[0]).length, (w + 1) * h);
  assert.equal(inflateSync(of('fdAT')[1].subarray(4)).length, (CELL.w * 4 + 1) * h);
  assert.ok(of('PLTE')[0].length <= 768);
  assert.equal(told.at(-1), 1);
});

test('the zip has the files in it as they are', () => {
  const files = [
      ['pet/pet.json', new TextEncoder().encode('{}')],
      ['pet/spritesheet.png', Uint8Array.of(1, 2, 3)],
    ],
    z = Buffer.from(zip(files, new Date(2026, 11, 25, 3, 4, 6))),
    end = z.length - 22;
  assert.equal(z.readUInt32LE(end), 0x06054b50);
  assert.equal(z.readUInt16LE(end + 10), 2);
  let at = z.readUInt32LE(end + 16);
  for (const [name, bytes] of files) {
    assert.equal(z.readUInt32LE(at), 0x02014b50);
    assert.equal(z.readUInt32LE(at + 16), crc32(bytes));
    const head = z.readUInt32LE(at + 42),
      from = head + 30 + name.length;
    assert.equal(z.toString('utf8', head + 30, from), name);
    assert.deepEqual(new Uint8Array(z.subarray(from, from + bytes.length)), bytes);
    at += 46 + name.length;
  }
  assert.equal(at, end);
});

for (const system of ['mac', 'linux'])
  test(
    `the line for the terminal takes the newest download to the pets: ${system}`,
    { skip: process.platform === 'win32' },
    () => {
      const home = mkdtempSync(join(tmpdir(), 'pet-')),
        down = join(home, 'Downloads'),
        pet = join(home, '.codex/pets/pixel-gus/pet.json'),
        bin = join(home, 'bin'),
        run = () =>
          execFileSync('sh', ['-c', installer({ id: 'pixel-gus', name: "Gus's crown" }, system)], {
            env: { PATH: `${bin}:${process.env.PATH}`, HOME: home },
            encoding: 'utf8',
          }),
        fake = (name, text) => writeFileSync(join(bin, name), `#!/bin/sh\n${text}\n`, { mode: 0o755 });
      let clock = 1e9;
      const put = (name, text, folder) => {
        const at = join(down, name);
        if (folder) {
          mkdirSync(at);
          writeFileSync(join(at, 'pet.json'), text);
        } else writeFileSync(at, zip([['pixel-gus/pet.json', Buffer.from(text)]]));
        utimesSync(at, (clock += 60), clock);
      };
      mkdirSync(down);
      mkdirSync(bin);
      fake('open', 'echo opened $1');
      fake('xdg-open', 'echo opened $1');
      fake('xdg-user-dir', 'echo "$HOME/Downloads"');
      put('pixel-gus-crown.zip', 'another pet');
      assert.match(run(), /^Not in your downloads yet: pixel-gus\.zip/);
      assert.ok(!existsSync(join(home, '.codex/pets/pixel-gus')));
      const names = ['pixel-gus.zip', 'pixel-gus(1).zip', 'pixel-gus (2).zip'];
      if (system === 'mac') names.push('pixel-gus', 'pixel-gus 2');
      for (const name of names) {
        put(name, name, !name.endsWith('.zip'));
        put(`pixel-gus-crown${name.slice(9)}`.replace('crown.zip', 'crown(9).zip'), 'another pet', !name.endsWith('.zip'));
        assert.match(run(), /^Gus's crown is in [^]*3\. Click Gus's crown\.[^]*\nopened codex:\/\/settings\n$/);
        assert.equal(readFileSync(pet, 'utf8'), name);
      }
      rmSync(home, { recursive: true });
    },
  );

test('the line for PowerShell looks for this pet only', () => {
  const line = installer({ id: 'pixel-gus', name: "Gus's crown" }, 'windows');
  assert.ok(line.includes("'  3. Click Gus''s crown.'"));
  assert.match(line, /\^pixel-gus\( \?\\\(\\d\+\\\)\)\?\\\.zip\$/);
});

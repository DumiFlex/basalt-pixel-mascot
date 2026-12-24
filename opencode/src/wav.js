/* A sound as a WAV file, at half the rate: these are the sounds of an old handheld */
const RATE = 22050;
export function wav(x) {
  const n = x.length >> 1,
    b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + n * 2, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(RATE, 24);
  b.writeUInt32LE(RATE * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++)
    b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, (x[2 * i] + x[2 * i + 1]) / 2)) * 32767), 44 + i * 2);
  return b;
}

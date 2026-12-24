/* Cuts the takes of film.mjs into the banner. Needs ffmpeg, and takes filmed at --fps 30 --scale 4 (as they are by default).
   node tools/film/edit.mjs takes-folder out-folder [banner|long ...]
   The same film twice. banner: silent and ends where it began, for the README, as .gif and .mp4.
   long: with sound, and the name once more at the end, for sharing. */
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const FPS = 30,
  W = 1560,
  H = 480; // the takes are twice as large, so a close-up of 2 still shows whole pixels

/* from, to: seconds of the take, always at its real speed: to make it shorter, cut. zoom: 1 or 4/3, so that a drawn pixel
   stays 3 or 4 pixels. x: where a close-up looks, 0 left to 1 right, down to the ground, or `up` a little (a multiple of 6).
   title: seconds into this shot when the name leaves, or stay: true. */
const FILM = [
  { take: 'wire', from: 1.2, to: 9.2, title: 1.8 },
  { take: 'wire', from: 11, to: 15.1, zoom: 4 / 3, x: 0, up: 48 },
  { take: 'wire', from: 15.1, to: 22.2 },
  { take: 'wire', from: 23.2, to: 26.7, zoom: 4 / 3, x: 0 },
  { take: 'wire', from: 26.7, to: 29.5 },
  { take: 'boulder', from: 2.6, to: 7.9 },
  { take: 'photo', from: 7.1, to: 11.4 },
];
const CUTS = {
  banner: { shots: FILM, gif: true },
  long: { shots: [...FILM, { take: 'wire', from: 1.2, to: 3, title: 0, stay: true }], sound: true },
};

const [takes, out, ...names] = process.argv.slice(2);
if (!out) throw new Error('node tools/film/edit.mjs takes-folder out-folder [banner|long ...]');
mkdirSync(out, { recursive: true });
const run = a => {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
  if (r.status) throw new Error('ffmpeg failed');
};

for (const name of names.length ? names : Object.keys(CUTS)) {
  const { shots, sound, gif } = CUTS[name],
    inputs = [],
    graph = [],
    input = (...a) => inputs.push(a) - 1;
  shots.forEach((s, i) => {
    const { zoom = 1, x = 0.5, up = 0 } = s,
      n = Math.round((s.to - s.from) * FPS),
      cut = [(W * 2) / zoom, (H * 2) / zoom].map(Math.round),
      v = input('-framerate', FPS, '-start_number', Math.round(s.from * FPS), '-i', join(takes, s.take, '%05d.png'));
    graph.push(
      `[${v}:v]trim=end_frame=${n},crop=${cut[0]}:${cut[1]}:${Math.round((W * 2 - cut[0]) * x)}:${H * 2 - cut[1] - up},scale=${W}:${H}:flags=neighbor,setpts=PTS-STARTPTS[${s.title === undefined ? 'v' : 'w'}${i}]`,
    );
    if (s.title !== undefined) {
      const t = input('-framerate', FPS, '-i', join(takes, 'title', '%05d.png')),
        hold = s.stay ? 'trim=end_frame=1,loop=-1:1' : `tpad=start_duration=${s.title}:start_mode=clone`;
      graph.push(
        `[${t}:v]${hold},scale=${W}:${H}:flags=neighbor[t${i}]`,
        `[w${i}][t${i}]overlay=shortest=${+!!s.stay}:eof_action=pass[v${i}]`,
      );
    }
    if (!sound) return;
    const a = input('-ss', s.from, '-t', s.to - s.from, '-i', join(takes, `${s.take}.wav`)),
      end = s.to - s.from;
    graph.push(`[${a}:a]apad,atrim=0:${end},afade=t=in:d=0.02,afade=t=out:st=${end - 0.06}:d=0.06[a${i}]`);
  });
  graph.push(
    `${shots.map((_, i) => `[v${i}]${sound ? `[a${i}]` : ''}`).join('')}concat=n=${shots.length}:v=1:a=${+!!sound}[v]${sound ? '[l];[l]loudnorm=I=-16:TP=-1.5[a]' : ''}`,
  );
  const mp4 = join(out, `${name}.mp4`);
  run([
    ...inputs.flat().map(String),
    ...[
      '-filter_complex',
      graph.join(';'),
      '-map',
      '[v]',
      ...(sound ? ['-map', '[a]', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100'] : []),
    ],
    ...[
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '14',
      '-tune',
      'animation',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      mp4,
    ],
  ]);
  if (gif)
    run([
      '-i',
      mp4,
      '-vf',
      'fps=15,split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
      join(out, `${name}.gif`),
    ]);
}

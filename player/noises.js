/* The sounds of a mascot somebody made: one of the ready-made voices (voices.js), a bit higher or faster if they like, and
   for every drawing the sound that belongs to it. Where nothing is said, they are put where the drawing shows something:
   on the picture where the mouth opens, where the feet come down, where it lands. */
import { VOICES, WORDS } from './voices.js';

/* What a drawing or a moment sounds like. One of the voice's words, or a noise everybody can make (SHARED in sound.js) */
const SAID = {
  moment: 'hm',
  thinking: 'hm',
  writing: 'scribble',
  tool: 'key',
  subagents: 'hm',
  calling: 'call',
  thanks: 'happy',
  compacting: 'rustle',
  waiting: 'call',
  done: 'happy',
  failed: 'sad',
  asleep: 'snore',
  bedtime: 'yawn',
  waking: 'yawn',
  tap: 'laugh',
  tickle: 'laugh',
  drag: 'effort',
  shaken: 'scared',
  woozy: 'hm',
  kick: 'effort',
  hungry: 'tummy',
  full: 'happy',
  growing: 'levelup',
  hello: 'hello',
  meet: 'hello',
  goodbye: 'hello',
  give: 'pop',
  take: 'effort',
  coin: 'coin',
  party: 'happy',
  scared: 'scared',
  faint: 'sad',
  revive: 'effort',
  leap: 'effort',
  hero: 'call',
  slip: 'slide',
  shout: 'call',
  snubbed: 'angry',
  wet: 'angry',
  robbed: 'sad',
  peek: 'hm',
  pour: 'splash',
  block: 'angry',
  snip: 'clink',
  music: 'part',
  /* names for several moments */
  fly: 'flap',
  swim: 'bubbles',
  work: 'scribble',
  read: 'page',
  sleep: 'snore',
  happy: 'happy',
  sad: 'sad',
  fall: 'scared',
  jump: 'effort',
  wave: 'hello',
  eat: 'gulp',
  chase: 'angry',
  hide: 'scared',
  stomp: 'thump',
};
/* nothing to hear: it only stands there, or there is music already */
const SILENT = ['idle', 'quiet', 'ready', 'sing', 'nod', 'listen', 'mind', 'air', 'land'];
/* what it does all day is softer */
export const SOFT = ['idle', 'quiet', 'thinking', 'writing', 'tool', 'subagents', 'compacting', 'asleep', 'moment'];
const PACES = ['walk', 'run', 'carry', 'sneak', 'flee', 'chase'];
/* what is heard when the player moves the drawing: [how far along, sound] */
const MOVED = {
  hop: [
    [0, 'hop'],
    [0.5, 'step'],
  ],
  spin: [
    [0, 'whoosh'],
    [0.95, 'step'],
  ],
  fall: [[0.45, 'thump']],
  munch: [
    [0.25, 'gulp'],
    [0.75, 'gulp'],
  ],
};

/* Where the sounds of one drawing go, by itself: { picture: sound }.
   shots  for every picture { top, bottom, mouth }: its highest and lowest row, and what is drawn round the mouth
   name   what the animation is called, or `also` one of the moments it is for
   floor  the row the feet stand on, heavy whether the ground shakes */
export function auto(shots, { name, also = [], floor, heavy = false }) {
  const out = {},
    n = shots.length,
    set = (i, what) => (out[((i % n) + n) % n] ??= what);
  const word = SAID[name] ?? SAID[also.find(s => SAID[s])] ?? (PACES.includes(name) || SILENT.includes(name) ? '' : 'hm');
  /* the picture on which the mouth changes most: that is when it says it */
  if (word) {
    const differs = shots.map(s => s.mouth.reduce((sum, c, i) => sum + (c !== shots[0].mouth[i]), 0)),
      most = Math.max(...differs);
    set(most > 2 ? differs.indexOf(most) : 0, word);
  }
  /* nobody wants to hear feet all day: only where they belong to a story, below */
  if (['fly', 'swim', 'walk', 'run', 'carry'].includes(name)) return out;
  /* off the ground and back on it */
  const up = shots.map(s => s.bottom < floor - 2);
  if (up.includes(true) && up.includes(false))
    for (let i = 0; i < n; i++) {
      if (up[i] && !up[(i + n - 1) % n]) set(i, 'hop');
      if (!up[i] && up[(i + n - 1) % n]) set(i, heavy ? 'thump' : 'step');
    }
  else if (PACES.includes(name)) {
    /* the body is lowest when a foot comes down */
    const low = shots.map(s => s.top),
      down = low.flatMap((y, i) => (y > low[(i + n - 1) % n] && y >= low[(i + 1) % n] ? [i] : []));
    for (const i of down.length ? down : n > 1 ? [0, n >> 1] : [0]) set(i, 'step');
  }
  return out;
}
/* the same for a moment without a drawing, in frames */
export function moved(state, move, frames) {
  const out = {};
  if (SAID[state] && state !== 'eat') out[state === 'music' ? 0 : 2] = SAID[state];
  for (const [t, what] of MOVED[move] || []) out[Math.round(t * (frames - 1))] ??= what;
  return out;
}

/* A kit that plays everything higher and faster. The voices go through chip for every sound they make */
const shifted = (k, pitch, speed) => {
  const up = 2 ** (pitch / 12);
  return {
    ...k,
    chip: (at, d, f, o) => k.chip(at / speed, d / speed, Array.isArray(f) ? f.map(([t, x]) => [t, x * up]) : f * up, o),
  };
};
/* one that says nothing about it has a voice as well, always the same one */
export const voiceFor = id => {
  const l = Object.keys(VOICES);
  return l[[...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % l.length];
};
/* the part of `sounds` that comes from the voice: hello, little, tone, sing, make, plays, key */
export function speech(id, { voice = voiceFor(id), pitch = 0, speed = 1, plays = 'voice', enters } = {}) {
  const v = VOICES[voice],
    key = `${v ? voice : 'none'}/${pitch}/${speed}/${plays}`;
  if (!v) return { key, plays, enters, make: {}, words: [] };
  const say =
    (w, p = pitch, s = speed) =>
    k =>
      v.make[w](shifted(k, p, s));
  return {
    key,
    plays,
    enters,
    voice,
    hello: 'hello',
    little: 'little',
    tone: v.tone + pitch,
    sing: v.sing,
    make: { ...Object.fromEntries(WORDS.map(w => [w, say(w)])), little: say('happy', pitch + 7, speed * 1.35) },
  };
}

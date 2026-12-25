/* "Silent Night" (Franz Xaver Gruber and Joseph Mohr, 1818, the English words by John Freeman Young, 1859), free for anybody,
   in an arrangement of our own. Whoever is there gets a part, and it is made so that it sounds right from one singer up. */

/* how long one of the six beats of a bar is, in seconds */
const BEAT = 0.35;
/* note:beats, a bar between two lines; a dash is a rest. C is the home note. */
const PARTS = {
  melody: `G4:1.5 A4:.5 G4 E4:3 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 B4:3 | C5:2 C5 G4:3 | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3
    | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 F5:1.5 D5:.5 B4 | C5:3 E5:3 | C5:1.5 G4:.5 E4 G4:1.5 F4:.5 D4 | C4:6`,
  alto: `E4:1.5 F4:.5 E4 C4:3 | E4:1.5 F4:.5 E4 C4:3 | B4:2 B4 G4:3 | E4:2 E4 E4:3 | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3
    | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3 | B4:2 B4 D5:1.5 B4:.5 G4 | G4:3 G4:3 | E4:1.5 E4:.5 C4 D4:1.5 D4:.5 B3 | C4:3 E4:3`,
  bass: `C3:3 G2:3 | C3:3 G2:3 | G2:3 B2:3 | C3:3 E3:3 | F3:3 F2:3 | C3:3 G2:3
    | F3:3 F2:3 | C3:3 G2:3 | G2:3 B2:3 | C3:3 C3:3 | G2:3 G2:3 | C3:6`,
  tenor: `C4:1.5 C4:.5 C4 G3:3 | C4:1.5 C4:.5 C4 G3:3 | F4:2 F4 D4:3 | G3:2 G3 C4:3 | C4:2 C4 C4:1.5 C4:.5 C4 | C4:1.5 C4:.5 C4 G3:3
    | C4:2 C4 C4:1.5 C4:.5 C4 | C4:1.5 C4:.5 C4 G3:3 | G3:2 G3 B3:1.5 B3:.5 D4 | E4:3 C4:3 | C4:1.5 C4:.5 G3 B3:1.5 B3:.5 G3 | G3:6`,
  bells: `-:3 G5 C6 E6 | -:3 G5 C6 E6 | -:3 G5 B5 D6 | -:3 G5 C6 E6 | -:3 A5 C6 F6 | -:3 G5 C6 E6
    | -:3 A5 C6 F6 | -:3 G5 C6 E6 | -:3 G5 B5 D6 | G5 C6 E6 G6:3 | -:3 G5 B5 D6 | E6 G6 C7:4`,
  high: `-:6 | -:6 | -:6 | -:6 | A5:3 C6:3 | G5:3 E5:3 | A5:3 C6:3 | G5:3 E5:3 | D6:2 D6 F6:1.5 D6:.5 B5 | C6:3 E6:3 | C6:3 B5:3 | G5:6`,
  drone: `C3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 G3:3 | G3:3 G3:3 | C3:6`,
};
const WORDS = [
  [0, 'Silent night,'],
  [1, 'holy night'],
  [2, 'All is calm,'],
  [3, 'all is bright'],
  [4, 'Round yon Virgin'],
  [5, 'Mother and Child'],
  [6, 'Holy Infant so'],
  [7, 'tender and mild'],
  [8, 'Sleep in heavenly peace'],
  [10, 'Sleep in heavenly peace'],
];
/* Parts are given out from the top, one each, and whoever is first in a list gets it. One alone sings the tune, two sing it
   in two voices, and so on. */
const FIRST = {
  melody: ['gus', 'rollo', 'brick', 'nimbo', 'nook', 'bruno', 'cobble', 'moby'],
  alto: ['brick', 'nook', 'rollo', 'nimbo', 'cobble', 'bruno', 'moby', 'gus'],
  bass: ['moby', 'bruno', 'cobble'],
  tenor: ['bruno', 'nook', 'cobble', 'brick', 'moby'],
  bells: ['nimbo', 'rollo', 'brick'],
  high: ['rollo', 'nimbo', 'brick', 'gus'],
  drone: ['cobble', 'moby', 'bruno'],
};
const LOW = ['bass', 'tenor', 'drone'],
  HIGH = ['bells', 'high'];
/* how strong each part is next to the tune */
const LOUD = { melody: 1, alto: 0.62, bass: 0.8, tenor: 0.5, bells: 0.3, high: 0.34, drone: 0.45 };

const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const read = text => {
  let at = 0;
  return text.split(/[\s|]+/).flatMap(w => {
    const [name, beats = 1] = w.split(':'),
      start = at;
    at += beats * BEAT;
    return name === '-' ? [] : [{ at: start, d: beats * BEAT, n: 12 * (+name[1] + 1) + STEP[name[0]] }];
  });
};
const NOTES = Object.fromEntries(Object.entries(PARTS).map(([k, text]) => [k, read(text)]));

/* who sings what: a Map from id to { part, loud, notes: [{ at, d, n }] }, times in seconds and n a half tone (60 is middle C) */
/* heights: how high somebody talks who isn't in those lists: { id: a half tone } */
export function castCarol(ids, heights = {}) {
  const left = [...new Set(ids)],
    out = new Map();
  while (left.length)
    for (const part of Object.keys(FIRST).slice(0, left.length)) {
      const guests = left.filter(x => !FIRST.melody.includes(x)),
        id =
          FIRST[part].find(x => left.includes(x)) ||
          guests.find(x => (LOW.includes(part) ? heights[x] < 56 : HIGH.includes(part) && heights[x] > 68)) ||
          guests[0] ||
          left[0];
      left.splice(left.indexOf(id), 1);
      out.set(id, { part, loud: LOUD[part], notes: NOTES[part] });
    }
  return out;
}
/* for the scene: how long it lasts, what is sung when, and when each of them has the mouth open */
export function carolFor(ids, heights) {
  return {
    length: 12 * 6 * BEAT,
    words: WORDS.map(([bar, text]) => [bar * 6 * BEAT, text]),
    parts: Object.fromEntries([...castCarol(ids, heights)].map(([id, { notes }]) => [id, notes.map(({ at, d }) => [at, d])])),
  };
}
/* a voice for those who bring none */
export const hum = (k, n, d) => k.chip(0, d, k.note(n), { w: k.TRI, vib: [5, 0.12], env: k.sung(d) });

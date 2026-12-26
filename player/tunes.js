/* Little tunes of our own, one for every mood an easter egg has. Not one of them is a tune you know: where an egg winks at a
   film, a game or a song, this is what we would have written for it.
   song(seconds a step, lead, bass, more): notes are name:steps, a dash is a rest; drums has one letter a step, k for the low
   one, s for the snare, h for the hat. */
export const tunesOf = ({ chip, mix, note, TRI, DOWN, FADE, SWELL }) => {
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
    half = s => 12 * (+s.at(-1) + 1) + STEP[s[0]] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0);
  const line = (text, step, o) => {
    let at = 0;
    return text.split(/\s+/).flatMap(w => {
      const [name, n = 1] = w.split(':'),
        d = n * step,
        from = at;
      at += d;
      return name === '-' ? [] : [chip(from, d * (o.short || 0.95), note(half(name)), { env: DOWN, ...o })];
    });
  };
  const HIT = {
    k: at => chip(at, 0.11, [[0, 170], [1, 45]], { w: TRI, env: DOWN, g: 1.5 }), // prettier-ignore
    s: at => chip(at, 0.11, 3400, { w: 'noise', env: DOWN, g: 0.6 }),
    h: at => chip(at, 0.035, 9000, { w: 'noise', env: DOWN, g: 0.3 }),
  };
  const song = (step, lead, bass, { drums = '', lead2, loud = 0.65, echo, low = {}, ...o } = {}) =>
    mix(
      [
        line(lead, step, { duty: 0.25, vib: [6, 0.12], ...o }),
        lead2 ? line(lead2, step, { duty: 0.125, g: 0.45, ...o }) : [],
        bass ? line(bass, step, { w: TRI, g: 1.2, ...low }) : [],
        [...drums].flatMap((c, i) => (HIT[c] ? [HIT[c](i * step)] : [])),
      ],
      { loud, echo },
    );
  return {
    /* what each of them walks in to */
    'enter-cobble': () => song(0.1, 'E3:2 E3 G3:2 A3:3 E3 G3 E4:5', 'E2:5 A2:4 E2:6', { duty: 0.5, drums: 'k.ss.k.ss.k', loud: 0.7 }), // prettier-ignore
    'enter-rollo': () => song(0.09, 'E5 G5 B5 A5:2 F#5 G5 E6:2 - C#6 D6:5', 'E3:3 A3:3 E3:3 D3:6', { duty: 0.25, vib: [8, 0.5], drums: 'h.kh.hk.h', loud: 0.6 }), // prettier-ignore
    'enter-bruno': () => song(0.14, 'C4:2 E4:2 G4:3 - F4 E4:4', 'C3:2 G3:2 C3:4 C3:5', { w: TRI, lead2: '-:9 C7 - C7:2', loud: 0.65 }), // prettier-ignore
    'enter-gus': () => song(0.09, 'G4 G4 - G4 - Bb4:2 A4 - G4 F#4 - C5:5', 'G2:3 D3:3 G2:3 D3:3 C3:5', { duty: 0.125, drums: 'k.sk.sk.sk.k', loud: 0.7 }), // prettier-ignore
    'enter-moby': () => song(0.16, 'C3:2 G3:3 F3 E3:2 C4:5', 'C2:5 G2:3 C2:5', { w: TRI, vib: [4, 0.4], g: 1.3, loud: 0.65, echo: [0.16, 0.3] }), // prettier-ignore
    'enter-brick': () => song(0.11, 'C4 C4 - F4 - C4 - G4 F4 - F4:5', 'F2:3 C2:3 F2:4 F2:5', { duty: 0.5, drums: 'kk.s.k.kk.s', loud: 0.65 }), // prettier-ignore
    'enter-nimbo': () => song(0.08, 'C5 E5 G5 B5 E6 B5 G5 B5 D6 F#6 A6:2 G6:6', 'C3:5 D3:5 G3:7', { duty: 0.125, loud: 0.55, echo: [0.12, 0.35] }), // prettier-ignore
    'enter-nook': () => song(0.1, 'E5 C5 - E5 C5 - G4 C5 E5 G5:2 F5 E5:4', 'C3:3 C3:3 E3:2 G2:4 C3:3', { duty: 0.25, drums: 'k.kk.k.s.s.h', loud: 0.6 }), // prettier-ignore
    /* the piano of a spy who is not very good at it */
    spy: () => song(0.13, 'E4 G4 -:2 Bb4 A4 -:2 E4 G4 -:2 C5:2 B4:2 Bb4 -:3 E5 -:3 E4:4', 'E2:2 E3:2 F2:2 F3:2 F#2:2 F#3:2 F2:2 F3:2 E2:2 E3:2 F2:2 F3:2 E2:4', { duty: 0.125, drums: 'h.hhh.hhh.hhh.hhh.hhh.hh' }), // prettier-ignore
    /* somebody in black walks in */
    march: () => song(0.12, 'D4:3 D4 D4:2 F4:2 E4:3 C#4 D4:4 D4:3 F4 A4:2 G4:2 F4:2 E4:2 D4:6', 'D2:4 D2:4 A2:4 D2:4 Bb2:4 G2:4 A2:4 D2:6', { duty: 0.5, drums: 'k.ssk.k.k.ssk.k.k.ssk.k.k.ssk.k.', loud: 0.7 }), // prettier-ignore
    /* too big for the city */
    monster: () => song(0.15, 'C3:3 -  C3:3 - Eb3:2 D3:2 C#3:4 C3:3 - F#3:3 - F3:2 E3:2 C3:6', 'C2:4 C2:4 Eb2:4 C#2:4 C2:4 F#2:4 F2:4 C2:6', { duty: 0.5, drums: 'k...k...k...k...k...k...k...k', loud: 0.75 }), // prettier-ignore
    /* everybody on deck */
    shanty: () => song(0.11, 'D5:2 A4 D5:2 E5 F5:2 E5 D5:3 C5:2 G4 C5:2 D5 E5:2 D5 C5:3 D5:2 A4 D5:2 E5 F5:2 G5 A5:3 G5:2 E5 C5:2 E5 D5:6', 'D3:3 A2:3 D3:3 A2:3 C3:3 G2:3 C3:3 G2:3 D3:3 A2:3 F3:3 D3:3 C3:3 A2:3 D3:6', { duty: 0.5, loud: 0.6 }), // prettier-ignore
    /* a dance with fruit in it */
    banana: () => song(0.1, 'G4 - C5 - E5 E5 - C5 D5 - B4 - G4:3 - G4 - B4 - D5 D5 - B4 C5 - E5 - G5:3 - G5 G5 - E5 F5 - D5 - C5 - E5 - C5:4', 'C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 G2:3 G2 D3:2 G2:2 C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 C3:3 C3 C3:4', { duty: 0.5, drums: 'k.hsk.shk.hsk.shk.hsk.shk.hsk.shk.hsk.sh', loud: 0.6 }), // prettier-ignore
    disco: () => song(0.12, 'A4 - C5 D5 - E5 - D5 C5 - A4:2 -:4 A4 - C5 D5 - E5 - G5 A5:3 G5 E5:4 A5:4', 'A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2:4', { drums: 'k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.k', loud: 0.7 }), // prettier-ignore
    /* something to nod along to, exactly eight beats of half a second, so it goes round without a gap */
    groove: () => song(0.125, 'E5:2 - D5 C5:2 D5 - C5:2 - A4 C5:2 - - E5:2 - G5 E5:2 D5 - D5:2 - C5 A4:2 - -', 'A2:2 - A2 A3:2 - A2 F2:2 - F2 F3:2 - F2 C3:2 - C3 C3:2 - C3 G2:2 - G2 G3:2 G2:2', { duty: 0.25, vib: [5, 0.08], short: 0.8, g: 0.5, low: { short: 1 }, drums: 'k.h.s.h.k.hks.h.k.h.s.h.k.hks.hh', loud: 0.5 }), // prettier-ignore
    /* rain on the window, headphones on */
    lofi: () => song(0.19, 'E5:3 D5 B4:2 G4:2 A4:3 B4 G4:4 E5:3 D5 B4:2 D5:2 A4:6', 'C3:4 B2:4 A2:4 E2:4 C3:4 G2:4 D3:6', { w: TRI, drums: 'k..hs..hk.khs..hk..hs..hk.khs', loud: 0.5, echo: [0.19, 0.25] }), // prettier-ignore
    /* arms out, wind in the feathers */
    romance: () => song(0.24, 'E5:3 F5 G5:2 C5:2 A5:3 G5 E5:4 D5:3 E5 F5:2 B4:2 C5:5', 'C3:4 E3:4 F3:4 C3:4 G2:4 G2:4 C3:5', { w: TRI, vib: [5, 0.35], loud: 0.6, echo: [0.24, 0.3], low: { duty: 0.5, w: 'pulse', g: 0.35 } }), // prettier-ignore
    /* the sun comes up over the plain */
    savanna: () => song(0.17, 'G4:4 A4:2 C5:6 D5:2 C5:2 A4:4 G4:4 A4:2 C5:2 E5:4 D5:2 C5:6', 'C3:2 G3:2 C3:2 G3:2 F3:2 C4:2 F3:2 C4:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 G3:2 D4:2 C3:8', { duty: 0.5, drums: 'k..k.hk..k.hk..k.hk..k.hk..k.hk..k.h', loud: 0.6, echo: [0.17, 0.2] }), // prettier-ignore
    /* getting stronger, one more time */
    montage: () => song(0.12, 'E4 - E4 G4 - A4:3 E4 - E4 G4 - B4:3 E4 - E4 G4 - A4 - B4 D5:3 B4 A4:2 G4:2 E5:5', 'E2 E2 E2 E2 E2 E2 E2 E2 G2 G2 G2 G2 G2 G2 G2 G2 A2 A2 A2 A2 A2 A2 A2 A2 B2 B2 B2 B2 B2 B2 B2 B2 E2:5', { duty: 0.5, drums: 'k.h.s.hkk.h.s.h.k.h.s.hkk.h.s.ssk', loud: 0.7 }), // prettier-ignore
    /* a hat, a whip and a very old floor */
    temple: () => song(0.12, 'A4:2 A4 C5:3 E5:2 D5:2 D5 F5:3 A5:2 G5:2 E5 C5:3 D5:2 E5:6', 'A2:3 A2:3 A2:2 D3:3 D3:3 D3:2 C3:3 C3:3 G2:2 A2:6', { drums: 'k..k..s.k..k..s.k..k..s.k', loud: 0.7 }), // prettier-ignore
    /* you are number 48 in the queue */
    bossa: () => song(0.14, 'E5:2 G5 - E5:3 D5 - C5:2 A4 C5:4 D5:2 F5 - D5:3 C5 - B4:2 G4 B4:4 C5:5', 'C3:3 G2 G2:2 C3:2 A2:3 E2 E2:2 A2:2 D3:3 A2 A2:2 D3:2 G2:3 D3 D3:2 G2:2 C3:5', { w: TRI, drums: 'h.kh.hkhh.kh.hkhh.kh.hkhh.kh.hkh', loud: 0.5 }), // prettier-ignore
    news: () => song(0.1, 'G5 G5 G5 - C6:2 G5:2 A5 A5 A5 - D6:2 A5:2 B5 B5 C6 - D6 - E6:6', 'C3:4 C3:4 D3:4 D3:4 G2:3 G2:3 C3:6', { duty: 0.5, drums: 'k.hhk.hhk.hhk.hhk.hk.k', loud: 0.6 }), // prettier-ignore
    /* a small box with a key in its back */
    musicbox: () => song(0.2, 'E6:2 G6 C6:2 G5 A5 B5 C6 D6:3 F6:2 D6 B5:2 G5 A5 B5 D6 C6:4', 'C4:3 E4:3 F4:3 G4:3 D4:3 G4:3 G4:3 C4:4', { w: TRI, env: FADE, vib: [0, 0], loud: 0.5, echo: [0.2, 0.3], low: { g: 0.6, env: FADE } }), // prettier-ignore
    /* a castle, at night, and somebody practises */
    toccata: () => song(0.11, 'E5 D5 E5:5 - B4 C5 D5 C5 B4 A4:4 - G#4 A4 B4 C5 D5 E5 F5 E5:3 D5 C5 B4 A4:7', 'A2:8 E3:6 A2:6 E2:4 A2:4 E2:3 A2:7', { duty: 0.5, loud: 0.65, echo: [0.11, 0.35], low: { duty: 0.25, w: 'pulse', g: 0.6 } }), // prettier-ignore
    /* he does have a voice */
    opera: () => song(0.2, 'C5:2 E5 G5:4 F5 E5 F5:2 A5:5 G5:2 F5 E5:2 D5:2 G5:2 C6:7', 'C3 E3 G3 C3 E3 G3 C3 E3 G3 F3 A3 C4 F3 A3 C4 F3 G2 B2 D3 C3 E3 G2 B2 D3 G2 C3:7', { duty: 0.125, vib: [6, 0.8], loud: 0.65, echo: [0.2, 0.25] }), // prettier-ignore
    /* sand, and quite a lot of it */
    desert: () => song(0.15, 'E4:3 F4 G#4:2 A4:2 G#4:2 F4:2 E4:4 B4:2 C5 B4 A4 G#4 F4:2 G#4 F4 E4:6', 'E2:3 E3 E2:2 E3:2 E2:3 E3 E2:4 A2:3 A3 F2:2 F3:2 F2:2 E2:6', { drums: 'k..hk.h.k..hk.h.k..hk.h.k', loud: 0.6, vib: [6, 0.5] }), // prettier-ignore
    /* and now, without a net */
    magicshow: () => song(0.12, 'C5 - G4 - C5 - E5 - Eb5 - C5 - Eb5:3 - D5 - B4 - D5 - F5 - E5:2 G5:2 C6:5', 'C3:2 G2:2 C3:2 G2:2 Ab2:2 Eb3:2 Ab2:2 Eb3:2 G2:2 D3:2 G2:2 D3:2 C3:2 G2:2 C3:5', { duty: 0.5, drums: 'k.s.k.s.k.s.k.s.k.s.k.s.ssssk', loud: 0.6 }), // prettier-ignore
    /* run */
    chase: () => song(0.075, 'E5 D#5 E5 B4 E5 D#5 E5 B4 G5 F#5 E5 D#5 E5:3 - A5 G#5 A5 E5 A5 G#5 A5 E5 C6 B5 A5 G5 F#5 - B5 - E6:5', 'E3 - B2 - E3 - B2 - E3 - B2 - E3 - B2 - A2 - E3 - A2 - E3 - B2 - F#3 - B2 - B2 - E3:5', { duty: 0.125, drums: 'k.s.k.s.k.s.k.s.k.s.k.s.k.s.ssssk', loud: 0.6 }), // prettier-ignore
    /* insert coin */
    arcade: () => song(0.09, 'C5 E5 G5 E5 A5:2 G5:2 F5 A5 C6 A5 G5:4 D5 F5 A5 F5 B5:2 A5:2 G5 B5 D6 B5 C6:4 E6 C6 G5 E5 C6:5', 'C3:2 C4:2 C3:2 C4:2 F3:2 F4:2 C3:2 C4:2 D3:2 D4:2 G3:2 G4:2 G3:2 G4:2 C3:2 C4:2 C3:2 G3:2 C3:5', { duty: 0.5, loud: 0.55 }), // prettier-ignore
    /* a table for two */
    accordion: () => song(0.17, 'E5:2 D#5 E5:3 C5:2 A4 E4:3 F4 A4 D5 C5:3 B4:2 G#4 A4:5', 'A2 E3 E3 A2 E3 E3 A2 E3 E3 A2 E3 E3 D3 A3 A3 D3 A3 A3 E3 B3 B3 A2:5', { duty: 0.5, vib: [7, 0.5], lead2: 'C5:2 C5 C5:3 A4:2 E4 C4:3 D4 F4 F4 F4:3 E4:2 E4 E4:5', loud: 0.55 }), // prettier-ignore
    /* one leg up, eyes shut */
    dojo: () => song(0.17, 'A4:2 C5 D5:3 E5:2 G5 E5:3 D5:2 C5 A4 G4 A4:8', 'A2:6 A2:6 D3:3 G2:2 A2:8', { duty: 0.125, vib: [5, 0.6], drums: 'k.....k.....k..k.k', loud: 0.6, echo: [0.17, 0.3] }), // prettier-ignore
    /* something is up there */
    space: () => song(0.22, 'B4:2 F#5:4 E5 D5 C#5:4 G#5:3 F#5 E5:6', 'B2:6 A2:6 E2:4 F#2:6', { w: TRI, vib: [7, 0.9], loud: 0.6, echo: [0.22, 0.45] }), // prettier-ignore
    /* do not breathe */
    tiptoe: () => song(0.14, 'C5 - Eb5 - D5 - B4 - C5 - G4 - Ab4 - G4 - C5 - Eb5 - F#5 - G5 - Ab5 - B4 - C5:3', 'C3 -:3 G2 -:3 C3 -:3 F2 - G2 - C3 -:3 Eb3 - D3 - Ab2 - G2 - C3:3', { duty: 0.125, short: 0.55, loud: 0.5 }), // prettier-ignore
    /* clouds part */
    choir: () => song(0.3, 'G4:2 C5:2 E5:4 D5:2 F5:2 E5:5', 'C3:4 C3:4 G2:4 C3:5', { duty: 0.5, vib: [5, 0.25], env: SWELL, lead2: 'E4:2 G4:2 C5:4 B4:2 D5:2 C5:5', loud: 0.55, echo: [0.15, 0.4] }), // prettier-ignore
    /* one palm tree, one friend */
    island: () => song(0.16, 'G4 B4 D5 G5:2 F#5 E5:2 D5:4 - C5 E5 A5:2 G5 E5:2 D5:5', 'G2:2 D3 D3 G2:2 D3 D3 G2:2 D3 D3 C3:2 G3 G3 C3:2 G3 G3 G2:5', { w: TRI, loud: 0.55 }), // prettier-ignore
    /* a film without sound, and a man at the piano */
    ragtime: () => song(0.1, 'E5 F5 F#5 G5:2 C6 - G5 A5 G5 E5 C5:3 -:2 D5 E5 F5 A5:2 D6 - C6 B5 G5 A5 B5 C6:4', 'C3 G3 C3 G3 E3 G3 C3 G3 A2 E3 A2 E3 A2 E3 A2 E3 D3 A3 D3 A3 F3 A3 D3 A3 G2 G3 G2 G3 C3:4', { duty: 0.25, short: 0.8, loud: 0.6 }), // prettier-ignore
    /* cold nose, warm scarf */
    snowtune: () => song(0.15, 'G5 E5 C5 E5 G5:2 A5 G5 F5 D5:3 F5 D5 B4 D5 F5:2 G5 F5 E5 C5:3 C6:4', 'C3:3 G2:3 F2:3 G2:3 G2:3 D3:3 C3:3 G2:3 C3:4', { w: TRI, env: FADE, loud: 0.5, echo: [0.15, 0.25], drums: 'h.hh.hh.hh.hh.hh.hh.hh.hh' }), // prettier-ignore
    /* he only turns round once */
    showdown: () => song(0.16, 'A4 -  E5:3 D5 C5 B4:5 G4 - D5:3 C5 B4 A4:7', 'A2:2 A2 A2 A2:2 A2 A2 E2:2 E2:2 G2:2 G2 G2 G2:2 G2 A2:7', { w: TRI, vib: [5, 0.5], loud: 0.65, echo: [0.24, 0.45], drums: 'k.hhk.hhk.hhk.hhk.hhk' }), // prettier-ignore
  };
};

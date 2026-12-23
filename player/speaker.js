/* The little loudspeaker on every sound switch: one path for an <svg viewBox="0 0 14 11">, with waves when it is on and a
   cross when it is off. */
const BODY = [
    '......#',
    '.....##',
    '....###',
    '#######',
    '#######',
    '#######',
    '#######',
    '#######',
    '....###',
    '.....##',
    '......#',
  ],
  WAVES = ['..', '..#..', '...#.', '.#..#', '..#.#', '..#.#', '..#.#', '.#..#', '...#.', '..#..', '..'],
  CROSS = ['', '', '', '#...#', '.#.#.', '..#..', '.#.#.', '#...#'];
const dots = (rows, x) => rows.flatMap((r, j) => [...r].map((c, i) => (c === '#' ? `M${x + i} ${j}h1v1h-1z` : ''))).join('');
export const speaker = on => dots(BODY, 0) + (on ? dots(WAVES, 8) : dots(CROSS, 9));

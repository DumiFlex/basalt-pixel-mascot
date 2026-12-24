/* The words of the carol and who sings when. ids: who is there. Seconds, from the start of the song */
export const carolFor = ids => ({
  length: 18,
  words: [
    [0, 'Silent night, holy night'],
    [6, 'All is calm, all is bright'],
    [12, 'Sleep in heavenly peace'],
  ],
  parts: Object.fromEntries(
    ids.map(id => [
      id,
      [
        [0, 5.4],
        [6, 5.4],
        [12, 5.6],
      ],
    ]),
  ),
});

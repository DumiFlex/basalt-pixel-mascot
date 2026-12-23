/* What you can ask Bruno for: { id, name, play }. */
PIXEL_MASCOTS.bruno.acts = [
  { id: 'bath', name: 'Run a bath', play: 'bath' },
  { id: 'bird', name: 'Let the bird sing', play: 'chirp' },
  { id: 'yuzu', name: 'Balance oranges', play: 'yuzus' },
  { id: 'stare', name: 'Do nothing', play: 'stare' },
  /* with one of the others; on its own it does something else */
  { id: 'tower', name: 'Build a tower', play: async s => { await s.prank('tower') || await s.play('yuzus'); } },
];

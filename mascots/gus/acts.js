/* What you can ask Gus for: { id, name, play }. */
PIXEL_MASCOTS.gus.acts = [
  { id: 'lap', name: 'Fly a round', play: async s => {
    const p = s.pet, on = s.ground, x = p.x, high = Math.max(p.crest, on.y - 150 * s.u);
    if (!p.flies) { await s.play('flap'); return; }
    p.dir = x > s.w / 2 ? 1 : -1; await s.fly(p.dir > 0 ? s.w + 70 * s.u : -70 * s.u, high); const from = p.dir > 0 ? -70 * s.u : s.w + 70 * s.u; s.show(from, high); await s.fly(x, on.y); s.land(on, x); await s.play('land');
  } },
  /* a very clean window */
  { id: 'pane', name: 'Fly into the window', play: async s => { if (s.pet.flies) await s.pane(); else await s.play('flap'); } },
  { id: 'honk', name: 'HONK', play: async s => { const h = s.play('honk'); await s.wait(520); s.quake(.4); await h; } },
  { id: 'dance', name: 'Dance', play: 'dance' },
  { id: 'puddle', name: 'Jump in a puddle', play: 'puddle' },
  /* with one of the others; on its own it does something else */
  { id: 'chase', name: 'Chase somebody', play: async s => { await s.prank('chase') || await s.play('tantrum'); } },
  { id: 'wake', name: 'Honk somebody awake', play: async s => { await s.prank('wake') || await s.play('honk'); } },
  { id: 'fish', name: 'Steal a fish', play: async s => { await s.prank('fish') || await s.play('eat-fish'); } },
];

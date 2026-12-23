/* What Brick does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.brick.acts = [
  { id: 'drop', name: 'Drop like a brick', play: async s => {
    const p = s.pet, on = s.ground, y = p.y, x = p.x, high = Math.min(100 * s.u, y - p.high - 8); s.show(x, y); s.set('fall');
    await s.carry(480, t => { p.y = y - high * (1 - (1 - t) ** 2); }); await s.carry(220, t => { p.y = y - high * (1 - t * t); });
    s.land(on, x); s.quake(1.2); s.burst(x, y - 3 * s.u, DUST, 20, 80, s.u * 2); await s.play('land');
  } },
  { id: 'dance', name: 'Dance sideways', play: 'dance' },
  { id: 'kiln', name: 'Go and get glazed', play: 'kiln' },
  { id: 'argue', name: 'Argue with Nimbo', play: SCENES.rival },
];

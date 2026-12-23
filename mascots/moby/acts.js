/* What Moby does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.moby.acts = [
  { id: 'spout', name: 'There he blows', play: 'spout' },
  { id: 'dive', name: 'Belly flop', play: async s => {
    const p = s.pet, on = s.ground, y = p.y, x = p.x, high = Math.min(80 * s.u, y - p.high - 8); s.show(x, y); s.set('fall');
    await s.carry(480, t => { p.y = y - high * (1 - (1 - t) ** 2); }); await s.carry(280, t => { p.y = y - high * (1 - t * t); });
    s.land(on, x); s.quake(.8); s.burst(x, y - 3 * s.u, ['#c9ecff', '#8fd0f5', '#ffffff'], 26, 90, s.u * 2); await s.play('land');
  } },
  { id: 'dance', name: 'Dance', play: 'dance' },
  { id: 'song', name: 'Sing something', play: async s => { await s.prank('lullaby') || await s.play('song'); } },
];

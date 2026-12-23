/* What you can ask Cobble for: { id, name, play }. play is an animation or a scene like the ones in secrets.js. */
PIXEL_MASCOTS.cobble.acts = [
  { id: 'quake', name: 'Shake the ground', play: async s => {
    const p = s.pet, on = s.ground, y = p.y, x = p.x, high = Math.min(110 * s.u, y - p.high - 8); s.show(x, y); s.set('fall');
    await s.carry(460, t => { p.y = y - high * (1 - (1 - t) ** 2); }); await s.carry(240, t => { p.y = y - high * (1 - t * t); });
    s.land(on, x); s.quake(1.4); s.burst(x, y - 3 * s.u, ['#8b8c99', '#6f707c', L1], 18, 80, s.u * 2); await s.play('land'); await s.play('slam');
  } },
  { id: 'roll', name: 'Roll along', play: async s => { const g = s.ground, x = s.pet.x; const off = s.danger(() => s.pet.x, 14 * s.u); await s.walk(x < (g.x0 + g.x1) / 2 ? g.x1 : g.x0, 'roll'); off(); await s.play('dizzy'); } },
  { id: 'boulder', name: 'Be the boulder', play: SCENES.boulder },
  { id: 'load', name: 'Load a model', play: async s => { await s.play('charge'); await s.play('load'); await s.play('quantize'); } },
  { id: 'magic', name: 'Juggle sparks', play: 'juggle' },
  /* with one of the others; on its own it does something else */
  { id: 'campfire', name: 'Light a campfire', play: async s => { await s.prank('campfire') || await s.play('marshmallow'); } },
];

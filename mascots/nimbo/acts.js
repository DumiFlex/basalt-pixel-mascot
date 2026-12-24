/* What Nimbo does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.nimbo.acts = [
  { id: 'rain', name: 'Make it rain', play: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.play('takeoff'); const x0 = p.x, y0 = p.y, y1 = Math.max(Math.min(p.crest, y0), y0 - 46 * u); s.show(x0, y0); s.set('fly'); await s.carry(900, t => { p.y = lerp(y0, y1, smooth(t)); });
    await s.carry(3600, t => { p.x = s.inside(x0 + 60 * u * Math.sin(t * Math.PI * 2), p.half); if (Math.random() < .6) s.bit(p.x + (rnd(2) - 1) * 20 * u, p.y - 4 * u, { color: DROPS[Math.floor(rnd(3))], size: 2 * u, to: [[0, on.y - p.y, .7]], ms: 460, easing: 'ease-in' }); });
    const x = p.x; await s.carry(900, t => { p.y = lerp(y1, on.y, smooth(t)); }); s.land(on, x); await s.play('touchdown');
  } },
  { id: 'thunder', name: 'One thunderclap', play: async s => { const b = s.play('thunder'); await s.wait(900); s.quake(.5); await b; } },
  { id: 'fireworks', name: 'Fireworks', play: 'proud' },
  { id: 'argue', name: 'Argue with Brick', play: SCENES.rival },
];

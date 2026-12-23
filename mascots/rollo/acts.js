/* What you can ask Rollo for: { id, name, play }. */
PIXEL_MASCOTS.rollo.acts = [
  { id: 'up', name: 'Hang from the top', play: async s => { const roof = s.over(); if (roof) await s.jump(roof, s.pet.x); else await s.play('wait-hop'); } },
  { id: 'yarn', name: 'Lose the yarn', play: SCENES.yarn },
  { id: 'gum', name: 'Blow a bubble', play: 'gum' },
  { id: 'paint', name: 'Paint something', play: 'art' },
  { id: 'fish', name: 'Go fishing', play: 'fishing' },
  { id: 'party', name: 'Party blower', play: async s => { await s.play(s.pet.pick('party'), { cycles: 2 }); } },
];

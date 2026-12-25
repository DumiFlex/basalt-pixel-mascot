/* What Nook does when you ask him for it: the special moves. The format is described in ../README.md. */
PIXEL_MASCOTS.nook.acts = [
  /* somebody who is here, or else somebody from further off */
  { id: 'invite', name: 'Have somebody in', play: async s => {
    if (await s.prank('housecall')) return; const l = ['brick', 'nimbo', 'cobble', 'gus', 'bruno', 'rollo'].sort(() => Math.random() - .5); let v = null; for (const id of l) if ((v = await s.visit(id))) break;
    if (!v) { await s.play('wave'); s.say('Nobody about. More soup for me.', 3000); await s.play('lounge'); return; }
    await s.play('ring'); v.say('Is this a bad time?', null, 1900); await s.play('switch'); s.say('Never. Mind the step.', 2200); await s.all([s.play('rave'), v.do(x => x.act('party'))]); await s.play('wave');
  } },
  { id: 'party', name: 'Throw a house party', play: async s => { await s.play('switch'); await s.everybody('party'); await s.play('rave'); } },
  { id: 'train', name: 'Take the train', play: SCENES.train },
  { id: 'squeeze', name: 'Play the accordion', play: 'squeeze' },
  { id: 'shovel', name: 'Clear the path', play: 'shovel' },
  { id: 'ribbon', name: 'Declare himself open', play: 'ribbon' },
];

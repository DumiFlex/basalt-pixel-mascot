/* What is filmed: real scenes, started the way the buttons on the pages start them.
   cast: who is there, from left to right. before: how long they just stand there first. */
const LINE = ['rollo', 'brick', 'nimbo', 'cobble', 'bruno', 'nook', 'moby', 'gus'],
  together = id => `film.world.together.play('${id}', null, true)`;
export const TAKES = {
  /* somebody cuts Rollo's wire (player/twists.js), and that somebody is Brick */
  wire: {
    cast: LINE,
    before: 3,
    seconds: 27,
    start: `film.pet('rollo').secret('wire', { id: 'wire', egg: film.pet('rollo').pack.secrets.find(x => x.id === 'wire'), by: film.pet('brick') })`,
  },
  /* Salty's easter egg: the boulder is loose */
  boulder: {
    cast: ['moby', 'rollo', 'brick', 'nimbo', 'cobble', 'gus', 'nook', 'bruno'],
    seconds: 10,
    start: `film.pet('cobble').secret('boulder')`,
  },
  /* everybody close together, with Brick on the outside: he sets up the camera, and they gather beside it */
  photo: {
    cast: ['rollo', 'cobble', 'nimbo', 'nook', 'moby', 'bruno', 'gus', 'brick'],
    seconds: 13,
    start: `film.world.together.play('photo', film.pet('brick'), true)`,
  },
  listen: { cast: LINE, seconds: 34, start: together('listen') },
  band: { cast: LINE, seconds: 34, start: together('band') },
  /* only this one was made for the film. It has nothing behind it, to be laid over the others */
  title: { page: 'title.html', clear: true, cast: [], before: 0.1, seconds: 1.2, start: `document.body.className = 'go'` },
};

/* The kinds of animations on a mascot's page: the same ones, by the same name and in the same order for everybody.
   A new mascot uses these names as the `group` in its art.js. least and most: how many of a kind a mascot has, so that no
   page is short of something the others have (test/kinds.test.mjs checks it). */
export const KINDS = [
  { name: 'Waiting', about: 'Nothing is running', least: 3, most: 6 },
  { name: 'Small moments', about: 'Now and then, while waiting', least: 6, most: 14 },
  { name: 'Toys and hobbies', about: 'What he does with his things, or just because', least: 8, most: 14 },
  { name: 'Listening to music', about: 'There is music on. They hear it, they do not have to dance', least: 2, most: 3 },
  {
    name: 'While you type',
    about: 'They keep you company, one types along now and then, and a nod when you are done',
    least: 3,
    most: 3,
  },
  { name: 'Loading a model', about: 'Before the first answer, and making room in a long chat', least: 2, most: 4 },
  { name: 'Thinking', about: 'Reading and reasoning', least: 3, most: 5 },
  { name: 'Using tools', about: 'Looking something up, or changing files', least: 3, most: 5 },
  { name: 'Writing the answer', about: 'Words are coming out', least: 3, most: 6 },
  { name: 'Using subagents', about: 'Several helpers at once', least: 4, most: 6 },
  { name: 'Needs you', about: 'Waiting for your reply', least: 3, most: 6 },
  { name: 'Done', about: 'The answer is ready', least: 3, most: 5 },
  { name: 'Something failed', about: 'An error, or no memory left', least: 4, most: 6 },
  { name: 'Asleep', about: 'Quiet for a while', least: 2, most: 4 },
  { name: 'Waking up', about: 'You are back', least: 2, most: 4 },
  { name: 'You click', about: 'One click', least: 2, most: 4 },
  { name: 'You keep clicking', about: 'Three clicks, then more', least: 2, most: 4 },
  { name: 'You pick it up', about: 'Drag, shake and let go', least: 4, most: 6 },
  { name: 'Getting around', about: 'Moving about the page', least: 4, most: 13 },
  { name: 'Bringing you things', about: 'Fetched, and put down for you', least: 4, most: 6 },
  { name: 'Eating', about: 'What you feed him', least: 3, most: 8 },
  { name: 'Hungry', about: 'When he has not eaten for a while', least: 4, most: 5 },
  { name: 'Looking after him', about: 'Meals, games and growing', least: 3, most: 5 },
  { name: 'With the others', about: 'When there are more of them: run, fall over, celebrate', least: 9, most: 18 },
  { name: 'In winter', about: 'When there is snow about', least: 4, most: 8 },
  { name: 'Easter eggs', about: 'Very rare. You may have seen the film', least: 16, most: 28 },
  { name: 'Switched off', about: 'When he is turned off, or leaves', least: 1, most: 3 },
];

const to = (name, ids) => Object.fromEntries(ids.split(' ').map(id => [id, name]));
/* groups from before there was a list, by the name they have here */
const OLD = {
  Peckish: 'Hungry',
  Playing: 'Toys and hobbies',
  'Little stories': 'Toys and hobbies',
  'Pieces of stories': 'Toys and hobbies',
  'Being a rock': 'Toys and hobbies',
  'Being a capybara': 'Toys and hobbies',
  'Being a goose': 'Toys and hobbies',
  Surprises: 'Toys and hobbies',
  Together: 'With the others',
  /* Rollo's */
  idle: 'Waiting',
  moment: 'Small moments',
  think: 'Thinking',
  work: 'Writing the answer',
  search: 'Using tools',
  build: 'Using tools',
  long: 'Small moments',
  tidy: 'Loading a model',
  wait: 'Needs you',
  done: 'Done',
  stuck: 'Something failed',
  sleep: 'Asleep',
  wake: 'Waking up',
  tap: 'You click',
  tickle: 'You keep clicking',
  drag: 'You pick it up',
  move: 'Getting around',
  roof: 'Small moments',
  off: 'Switched off',
  extra: 'Toys and hobbies',
  eat: 'Eating',
  care: 'Looking after him',
  part: 'Easter eggs',
  egg: 'Easter eggs',
};
/* the same animation is of the same kind for everybody */
const SAME = {
  ...to('In winter', 'slip slide snowman igloo snowcube snowfall angel'),
  ...to('Bringing you things', 'carry give take coin'),
  ...to('Looking after him', 'full grow quiet ball'),
  ...to('Getting around', 'takeoff touchdown'),
  ...to('With the others', 'flee drums keys'),
  ...to('Listening to music', 'tunes nod'),
  ...to('While you type', 'mind types well'),
  ...to('Toys and hobbies', 'story'),
};
const OWN = {
  cobble: {
    ...to('Toys and hobbies', 'toss unwrap'),
    ...to('Eating', 'eat drink cake'),
    ...to('Looking after him', 'stuffed glow crystals'),
    ...to('Small moments', 'hello sneeze'),
    ...to('Easter eggs', 'melt dragon scarves'),
  },
  rollo: {
    ...to('Waiting', 'hang hang-front'),
    ...to('Small moments', 'hello'),
    ...to('Using subagents', 'long-music'),
    ...to('Needs you', 'hang-wave'),
    ...to('Something failed', 'egg-worry'),
    ...to('Asleep', 'hang-sleep'),
    ...to('Waking up', 'cap-off'),
    ...to('You click', 'hang-tap'),
    ...to('You pick it up', 'woozy landing'),
    ...to('Getting around', 'hang-walk hang-dangle ball edge'),
    ...to('Eating', 'chilli'),
    ...to('Hungry', 'hungry'),
    ...to('Toys and hobbies', 'groove hold fish-show fish-robbed'),
    ...to('With the others', 'marimba marimba-wait sing fright hide party faint revive leap flattened hero hang-shiver egg-run'),
    ...to('In winter', 'hat-on egg-snowed'),
  },
  bruno: to('Toys and hobbies', 'recital rinse pond'),
  gus: to('Toys and hobbies', 'letter bucket bury plume'),
  moby: to('Toys and hobbies', 'message'),
  brick: to('Toys and hobbies', 'memo'),
  nimbo: to('Toys and hobbies', 'recall'),
};
export const kindOf = (pack, k) => OWN[pack.id]?.[k] || SAME[k] || OLD[pack.anims[k].group] || pack.anims[k].group;

/* A secret is there once. The other animations it is made of are pieces of it: a click on one plays the whole secret anyway. */
const names = (play, k) => (typeof play === 'function' ? new RegExp(`["'\`]${k}["'\`]`).test(play) : play === k);
export function pieces(pack) {
  const eggs = Object.keys(pack.anims).filter(k => kindOf(pack, k) === 'Easter eggs'),
    shown = new Set(),
    out = new Set(),
    /* what a secret is called after comes first, then what isn't marked as a piece */
    first = k => (pack.secrets.some(s => (s.play || s.id) === k) ? 0 : pack.anims[k].group === 'part' ? 2 : 1);
  for (const k of eggs.sort((a, b) => first(a) - first(b))) {
    const of = pack.secrets.filter(s => (s.play || s.id) === k || (typeof s.play === 'function' && names(s.play, k)));
    if (pack.anims[k].group === 'part' || (of.length && of.every(s => shown.has(s.id)))) out.add(k);
    else for (const s of of) shown.add(s.id);
  }
  return out;
}
/* [{ name, about, ids }] in the order of the list; what has a group of its own comes last */
export function byKind(pack) {
  const left = pieces(pack),
    ids = Object.keys(pack.anims).filter(k => !left.has(k)),
    own = [...new Set(ids.map(k => kindOf(pack, k)))].filter(n => !KINDS.some(x => x.name === n));
  return [...KINDS, ...own.map(name => ({ name, about: '' }))]
    .map(x => ({ ...x, ids: ids.filter(k => kindOf(pack, k) === x.name) }))
    .filter(x => x.ids.length);
}

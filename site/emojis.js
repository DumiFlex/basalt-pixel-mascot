/* The emojis of each mascot, drawn by tools/emojis.js: a picture to click for the file, and all of them in one zip. */
const MOODS = {
  pog: 'Pog',
  lul: 'Laughing',
  love: 'In love',
  cool: 'Deal with it',
  ok: 'Thumbs up',
  think: 'Thinking',
  sus: 'Suspicious',
  stonks: 'Stonks',
  bigbrain: 'Big brain',
  popcorn: 'Popcorn',
  sip: 'Sipping tea',
  comfy: 'Comfy',
  sleep: 'Asleep',
  sad: 'Sad',
  cry: 'Crying',
  salute: 'Salute',
  facepalm: 'Facepalm',
  rage: 'Rage',
  clown: 'Clown',
  fine: 'This is fine',
};
const OWN = {
  cobble: { moai: 'Stone face', nope: 'You shall not pass' },
  rollo: { hide: 'Not here', vibe: 'Vibing' },
  bruno: { yuzu: 'Unbothered', spa: 'Hot spring' },
  gus: { honk: 'Honk', knife: 'Knife' },
  moby: { spout: 'Fountain', gulp: 'Gulp' },
  brick: { snap: 'Snap', wall: 'Talking to a wall' },
  nimbo: { rain: 'Raining', crash: 'Crashed' },
  nook: { home: 'Nobody home', move: 'Moving out' },
};
export const MASCOTS = Object.keys(OWN);
export const emojisOf = id => ({ ...MOODS, ...OWN[id] });

const make = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
export function emojis(box, id) {
  const at = `mascots/${id}/emojis/`;
  box.append(
    make(
      'div',
      { className: 'emojis' },
      ...Object.entries(emojisOf(id)).map(([k, name]) => {
        const file = `${id}_${k}.png`;
        return make(
          'a',
          { href: at + file, download: file },
          make('img', { src: at + file, alt: '', width: 96, height: 96, loading: 'lazy' }),
          name,
        );
      }),
    ),
    make('a', {
      className: 'main',
      href: `${at}${id}-emojis.zip`,
      download: '',
      textContent: `Download all ${Object.keys(emojisOf(id)).length}`,
    }),
  );
}

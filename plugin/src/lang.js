/* The languages of DeepSeek Harness. English is in words.js and in the packs; lang/<id>.json has every other one:
     words   what the panel says, by its key in words.js
     texts   what the packs and the easter eggs say, by the English text. A # stands for a number
   What isn't there stays English, like the texts of a mascot somebody made. */
import de from './lang/de.json';
import es from './lang/es.json';
import fr from './lang/fr.json';
import ja from './lang/ja.json';
import pt from './lang/pt.json';
import ru from './lang/ru.json';
import zh from './lang/zh.json';
import { speak } from './words.js';

const LANGS = { zh, ja, es, fr, de, ru, pt };

/* everything in a pack that people get to read, as [where it is, its key] */
export function* readable(p) {
  yield* [
    [p, 'about'],
    [p, 'inspiredBy'],
    [p.basedOn, 'what'],
    [p.basedOn, 'owner'],
    [p.swim, 'say'],
  ];
  for (const k of ['foods', 'things', 'wear', 'colours', 'acts']) for (const x of p[k] || []) yield [x, 'name'];
  for (const x of p.secrets || []) yield* ['name', 'hint'].map(k => [x, k]);
  for (const x of p.achievements || []) yield* ['name', 'how'].map(k => [x, k]);
  if (p.nest) yield [p.nest, 'name'];
  for (const l of [
    p.slotNames,
    p.sayings,
    p.post,
    p.recalls?.lines,
    p.pane?.lines,
    ...['mine', 'back', 'spite', 'top'].map(k => p.nest?.[k]),
  ])
    if (l) for (const k of Object.keys(l)) yield [l, k];
}

/* Keeps the words of a store in the language of its host. `line` goes to createMascots, for what is said in bubbles; `use`
   switches, and `fresh` takes care of mascots that came in since */
export function createTongue(langs = LANGS) {
  let id = 'en',
    texts = {};
  const english = new WeakMap(); // the English texts of every object that has some, by their key
  const line = s => {
    if (typeof s !== 'string') return s;
    if (Object.hasOwn(texts, s)) return texts[s];
    const n = s.match(/\d+/g),
      found = n && texts[s.replace(/\d+/g, '#')];
    return found ? found.replace(/#/g, () => n.shift()) : s;
  };
  const turn = pack => {
    for (const [at, k] of readable(pack)) {
      if (typeof at?.[k] !== 'string') continue;
      if (!english.has(at)) english.set(at, {});
      at[k] = line((english.get(at)[k] ??= at[k]));
    }
  };
  let done = new WeakSet();
  const fresh = store => {
    for (const p of store.packs)
      if (!done.has(p)) {
        done.add(p);
        turn(p);
      }
  };
  return {
    line,
    fresh,
    use(want, store) {
      const next = langs[want] ? want : langs[want?.split('-')[0]] ? want.split('-')[0] : 'en';
      if (next === id) return;
      id = next;
      texts = langs[id]?.texts || {};
      speak(langs[id]?.words);
      done = new WeakSet();
      fresh(store);
      for (const p of store.world?.pets || []) p.dressUp(); // what a screen reader says of them
      store.tell();
    },
  };
}

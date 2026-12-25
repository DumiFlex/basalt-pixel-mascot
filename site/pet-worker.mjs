/* The slow things about a pet, beside the page, so that the mascots on it go on moving.
   { id } asks which animations fit; { id, look, choice } for the file. */
import { packs } from '../dist/pixel-mascots.mjs';
import { petFile } from './pet-file.mjs?v=131';
import { fitting } from './pet.mjs?v=131';

onmessage = async ({ data: { id, look, choice } }) => {
  const pack = packs.find(p => p.id === id);
  if (!look) return postMessage({ fitting: fitting(pack) });
  const { name, bytes } = await petFile(pack, look, choice, done => postMessage({ done }));
  postMessage({ name, bytes }, [bytes.buffer]);
};

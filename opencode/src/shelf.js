/* The pictures of the app. They come from the server as PNGs, each with a name or a number, and the app decodes them on the
   side. Only so many stay decoded; one that is needed again is decoded again. */
const ROOM = 48e6; // bytes of decoded pictures at most
export function createShelf(Images) {
  const files = new Map(), // name -> [w, h, png as text], w and h in pixels
    there = new Map(), // name -> { id, size, ready }, the one that was shown last at the end
    last = new Map(); // who -> [name, what else] it showed last
  let used = 0;
  const drop = name => {
    const p = there.get(name);
    if (!p) return;
    Images.Release(p.id);
    used -= p.size;
    there.delete(name);
  };
  const get = name => {
    let p = there.get(name);
    if (p) there.delete(name);
    else {
      const file = files.get(name);
      if (!file) return null;
      const id = Images.FromEncoded(Uint8Array.fromBase64(file[2]));
      if (id == null) return null;
      p = { id, size: file[0] * file[1] * 4, ready: false };
      used += p.size;
    }
    there.set(name, p);
    p.ready ||= Images.State(p.id).status === 'loaded';
    return p;
  };
  return {
    take(l) {
      for (const n in l) files.set(n, l[n]);
    },
    has: name => files.has(name) || there.has(name),
    /* the image, or null while it isn't here */
    still(name) {
      const p = get(name);
      return p?.ready ? p.id : null;
    },
    /* who shows picture n now, at that place: gives [image, place]. While n is being decoded, the one before stays where it was */
    show(who, n, place) {
      n = String(n);
      const p = get(n);
      if (p?.ready) {
        last.set(who, [n, place]);
        return [p.id, place];
      }
      const old = last.get(who),
        q = old && get(old[0]);
      return q?.ready ? [q.id, old[1]] : null;
    },
    tidy() {
      for (const name of [...there.keys()]) {
        if (used < ROOM) break;
        drop(name);
      }
    },
    /* the server counts anew. What is decoded stays, so nothing blinks */
    forget: () => files.clear(),
    clear() {
      files.clear();
      last.clear();
      for (const name of [...there.keys()]) drop(name);
    },
  };
}

/* Where the mascots people add are kept, and how they get back into the store.

   createShelf({ store, name, url, taken })
     name   of the database in this browser
     url    where the host keeps files (see plugin/files.js); left out, or not there: this browser keeps them
   gives { start, stop, look, keep, remove, save, list }. `store.shelf` is that object, so the panel finds it. */
import { open } from './open.js';

const HEAD = { 'x-pixel-mascots': '1' },
  fileOf = id => `${/^(con|prn|aux|nul|com\d|lpt\d)$/.test(id) ? '_' : ''}${id}.mascot`,
  same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

/* the browser's own drawer */
function drawer(name) {
  const ask = (mode, fn) =>
    new Promise((ok, no) => {
      const r = indexedDB.open(name, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onerror = () => no(r.error);
      r.onsuccess = () => {
        const db = r.result,
          t = db.transaction('files', mode),
          q = fn(t.objectStore('files'));
        t.oncomplete = () => {
          db.close();
          ok(q.result);
        };
        t.onerror = t.onabort = () => {
          db.close();
          no(t.error);
        };
      };
    });
  return {
    names: () => ask('readonly', s => s.getAllKeys()),
    get: n => ask('readonly', s => s.get(n)),
    put: (n, bytes) => ask('readwrite', s => s.put(bytes, n)),
    del: n => ask('readwrite', s => s.delete(n)),
  };
}
/* the folder of the host */
function folder(url) {
  const call = async (path, o = {}) => {
    const r = await fetch(new URL(url + path, document.baseURI), { ...o, headers: HEAD, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw Object.assign(new Error((await r.json().catch(() => null))?.error || `${r.status}`), { status: r.status });
    return r;
  };
  return {
    names: async () => {
      const l = (await (await call('')).json()).files;
      if (!Array.isArray(l)) throw new Error('no list');
      return l.filter(x => typeof x === 'string');
    },
    get: async n => new Uint8Array(await (await call(`/${encodeURIComponent(n)}`)).arrayBuffer()),
    put: (n, bytes) => call(`/${encodeURIComponent(n)}`, { method: 'PUT', body: bytes }),
    del: n => call(`/${encodeURIComponent(n)}`, { method: 'DELETE' }),
  };
}

export function createShelf({ store, name, url }) {
  const own = drawer(name),
    host = url && folder(url),
    built = store.packs.filter(p => !p.custom).map(p => p.id),
    /* id: { file, bytes, where } */
    here = new Map();
  let place = own,
    talk = null,
    over = false,
    busy = Promise.resolve();
  const known = () => store.packs.map(p => p.id);
  const s = {
    /* files that are kept but can't be used, with what is wrong: [{ file, problems }] */
    broken: [],
    ready: false,
    /* the host has them, so every browser does */
    get shared() {
      return place === host;
    },
    bytes: id => here.get(id)?.bytes,
    /* only looks at what was dropped: { pack, file, problems, from, old } */
    async look(files) {
      const l = await Promise.all(
        [...files]
          .slice(0, 60)
          .map(async f => ({
            name: f.name,
            bytes: f.bytes instanceof Uint8Array ? f.bytes : new Uint8Array(await f.arrayBuffer()),
          })),
      );
      const r = await open(l, { taken: built, known: known() });
      return { ...r, old: r.pack ? store.pack(r.pack.id) || null : null };
    },
    /* what look() gave moves in, and stays. Throws when it can't be kept */
    keep: r =>
      turn(async () => {
        const id = r.pack.id,
          before = here.get(id),
          file = before?.file || fileOf(id);
        await place.put(file, r.file);
        here.set(id, { file, bytes: r.file });
        store.add(r.pack, true);
        talk?.postMessage(id);
      }),
    remove: id =>
      turn(async () => {
        const x = here.get(id);
        if (x) await place.del(x.file);
        here.delete(id);
        store.remove(id);
        talk?.postMessage(id);
      }),
    drop: file =>
      turn(async () => {
        await place.del(file);
        s.broken = s.broken.filter(x => x.file !== file);
        store.tell();
        talk?.postMessage('');
      }),
    start() {
      over = false;
      if (typeof BroadcastChannel === 'function') {
        talk = new BroadcastChannel(name);
        talk.onmessage = () => turn(fresh);
      }
      turn(async () => {
        try {
          if (host) {
            await host.names();
            place = host;
            await move();
          }
        } catch {
          place = own;
        }
        await fresh();
      });
      return () => {
        over = true;
        talk?.close();
        talk = null;
      };
    },
  };
  /* one after the other, so two of them never read what the other is writing */
  const turn = fn => {
    const p = busy.then(fn);
    busy = p.catch(() => {});
    return p;
  };
  /* those this browser kept while there was no host go to where all are */
  const move = async () => {
    const l = await own.names().catch(() => []);
    if (!l.length) return;
    const there = await host.names();
    for (const n of l) {
      if (!there.includes(n)) await host.put(n, await own.get(n));
      await own.del(n);
    }
  };
  /* what is kept and what is on the page become the same */
  const fresh = async () => {
    let l;
    try {
      l = await place.names();
    } catch {
      l = null; // blocked, or the host is restarting: what is here stays
    }
    if (l && !over) {
      const seen = new Set(),
        broken = [];
      for (const file of l) {
        const was = [...here].find(([, x]) => x.file === file);
        let r;
        try {
          const bytes = await place.get(file);
          if (over) return;
          if (was && same(was[1].bytes, bytes)) {
            seen.add(was[0]);
            continue;
          }
          r = await open([{ name: file, bytes }], { taken: built, known: known() });
          if (r.pack && seen.has(r.pack.id))
            r = { problems: [{ at: 'id', text: `"${r.pack.id}" is there twice`, level: 'error' }] };
          else if (r.pack) {
            here.set(r.pack.id, { file, bytes });
            seen.add(r.pack.id);
            store.add(r.pack);
          }
        } catch {
          /* it is there and can't be read right now: the one on the page stays */
          if (was) seen.add(was[0]);
          continue;
        }
        if (!r.pack) broken.push({ file, problems: r.problems.filter(p => p.level === 'error') });
      }
      for (const id of [...here.keys()])
        if (!seen.has(id)) {
          here.delete(id);
          store.remove(id);
        }
      s.broken = broken;
    }
    s.ready = true;
    store.tell();
  };
  store.shelf = s;
  return s;
}

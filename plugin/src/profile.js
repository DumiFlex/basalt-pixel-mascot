/* Settings and progress also go into the DSH profile, when it has room for them. DSH sends everything back after each
   write, and with several on their way that is an older state: nothing is taken over until the last one has landed. */
export function profile(form, store) {
  if (!form) {
    store.known = true;
    return () => {};
  }
  /* One at a time: DSH refuses some when many come at once. Of each kind only the newest waits */
  const next = new Map();
  let busy = false,
    over = false;
  const write = async (kind, value) => {
    next.set(kind, value);
    if (busy) return;
    busy = true;
    for (let tries = 0; next.size;) {
      const [k, v] = next.entries().next().value;
      next.delete(k);
      let ok = false;
      try {
        ok = (await form.set(k, v)) !== false;
      } catch {
        /* this browser still has it */
      }
      /* another window was faster: again, unless there is something newer by now */
      if (ok) tries = 0;
      else if (++tries < 4) next.has(k) || next.set(k, v);
      else tries = 0;
    }
    busy = false;
    if (!over) read();
  };
  const read = () => {
    const f = form.getSnapshot();
    if (f?.status !== 'ready' || busy) return;
    store.known = true;
    store.writable = f.writable !== false;
    store.link(store.writable ? { write } : null);
    for (const k of ['settings', 'save']) if (f.value?.[k]) store.receive(k, f.value[k]);
    store.tell();
  };
  const off = form.subscribe(read);
  read();
  return () => {
    store.push();
    over = true;
    store.link(null);
    off?.();
  };
}

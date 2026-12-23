/* Settings and progress also go into the DSH profile, when it has room for them. DSH sends everything back after each
   write, and with several on their way that is an older state: nothing is taken over until the last one has landed. */
export function profile(form, store) {
  if (!form) {
    store.known = true;
    return () => {};
  }
  let waiting = 0,
    over = false;
  const last = {};
  const write = async (kind, value, again = true) => {
    const mine = (last[kind] = {});
    waiting++;
    let ok = false;
    try {
      ok = (await form.set(kind, value)) !== false;
    } catch {
      /* this browser still has it */
    }
    waiting--;
    if (over) return;
    /* another window was faster: once more, unless there is something newer by now */
    if (!ok && again && last[kind] === mine) await write(kind, value, false);
    else read();
  };
  const read = () => {
    const f = form.getSnapshot();
    if (f?.status !== 'ready' || waiting) return;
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

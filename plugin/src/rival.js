/* The Claude Style plugin has a mascot of its own on the message box. It says on <body> which one is shown, and keeps the
   choice in its own settings, where its settings page changes it too. */
const FORMS = ['dsh-claude-style', 'ui-skin-claude-style'], // by its package, or by its row in the profile
  SHOWN = 'data-dsh-claude-mascot',
  LOOK = 'data-dsh-claude-style';

export function rival(formOf, store, body = document.body) {
  const form = () => {
    for (const id of FORMS)
      try {
        const f = formOf(id),
          x = f?.getSnapshot?.();
        if (x?.status === 'ready' && x.writable !== false && typeof f.set === 'function') return f;
      } catch {
        /* that one isn't there */
      }
    return null;
  };
  const set = async v => {
    try {
      return (await form()?.set('mascot', v)) !== false;
    } catch {
      return false;
    }
  };
  store.rival = {
    /* the plugin is there, its look is on, and its settings can be changed */
    get here() {
      return body.hasAttribute(LOOK) && body.hasAttribute(SHOWN) && !!form();
    },
    get on() {
      return body.getAttribute(SHOWN) !== 'off';
    },
    get ask() {
      return store.writable && !store.settings.rival && this.on && this.here;
    },
    async turn(on) {
      const was = store.settings.rival,
        now = form()?.getSnapshot().value?.mascot;
      /* it gets back the one you had */
      const ok = await set(on ? (was && was !== 'keep' ? was : 'brand') : 'off');
      if (ok) store.set({ rival: on ? 'keep' : typeof now === 'string' && now !== 'off' ? now : 'brand' });
      store.tell();
      return ok;
    },
  };
  /* it is switched on and off while the page is open */
  const eye = new MutationObserver(() => store.tell());
  eye.observe(body, { attributes: true, attributeFilter: [LOOK, SHOWN] });
  store.tell();
  return () => {
    eye.disconnect();
    store.rival = null;
  };
}

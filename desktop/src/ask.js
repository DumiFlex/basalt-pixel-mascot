/* With animations turned off in Windows they hold still, and nobody would guess why. So the app asks, once: a small card in
   the corner of the screen they are on. It stays until you answer, and never comes back */
const ABOVE = 190; // px over the taskbar: they stand there, and may be saying something
export function createAsk({ desk, store, own, desktop, say }) {
  let card = null;
  const make = () => {
    const e = document.createElement('div'),
      add = (tag, text, more = {}) => Object.assign(e.appendChild(document.createElement(tag)), { textContent: text, ...more });
    e.className = 'pxm-ui pxm-asks';
    e.setAttribute('role', 'dialog');
    e.setAttribute('aria-label', say('asks'));
    add('strong', say('asks'));
    add('p', say('asksWhy'));
    const row = e.appendChild(document.createElement('div')),
      button = (text, more, answer) => {
        const b = Object.assign(row.appendChild(document.createElement('button')), { type: 'button', textContent: text });
        if (more) b.className = more;
        b.onclick = () => {
          hide();
          desktop.say('own', answer);
        };
      };
    button(say('asksYes'), 'pxm-go', { asked: true, move: true });
    button(say('asksNo'), '', { asked: true });
    return document.body.appendChild(e);
  };
  function hide() {
    card?.remove();
    card = null;
  }
  /* open: the panel is, and it has the switch itself */
  return open => {
    const o = own(),
      p = store.world?.pets[0],
      d = desk.now;
    if (!o.still || o.move || o.asked || open || !p || !store.world.still || !d?.at) return hide();
    const s = desk.screenAt(p.x, p.y);
    if (!s) return hide();
    card ||= make();
    Object.assign(card.style, {
      left: `${s.work.x1 - d.at[0] - card.offsetWidth - 16}px`,
      top: `${Math.max(s.work.y0 + 16, s.work.y1 - ABOVE - card.offsetHeight) - d.at[1]}px`,
    });
  };
}

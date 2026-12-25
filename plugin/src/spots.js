/* The places DSH itself offers, besides the message box. They are found by the marks DSH puts on its own elements, not by
   how a theme draws them, so they are the same in every look. Where a look moves or hides an edge, `at` measures it. */
const all = q => [...document.querySelectorAll(q)];
const drawn = (e, side) => {
  const s = getComputedStyle(e);
  return parseFloat(s[`border${side}Width`]) > 0 && !/rgba\(.*, 0\)|transparent/.test(s[`border${side}Color`]);
};
/* the part of the conversation you can see: below the title bar, above the message box */
const view = () => {
  const r = document.querySelector('[data-conversation-scroll]')?.getBoundingClientRect();
  if (!r) return null;
  const boxes = all('[data-composer-card]').map(e => e.getBoundingClientRect().top);
  return { top: r.top, bottom: Math.min(r.bottom, ...boxes) };
};
const messages = () => {
  const v = view();
  if (!v) return [];
  return all('[data-message-bubble], [data-question-reply] > :last-child').filter(e => {
    const y = e.getBoundingClientRect().top;
    return y > v.top + 24 && y < v.bottom - 24;
  });
};
/* the first card of the sidebar's start page; the ones below it are in its way */
const guide = () =>
  all('[data-sidebar-right-guide]')
    .map(e => e.querySelector('[data-sidebar-right-guide-entry]'))
    .filter(Boolean);
/* What DSH shows beside the chat: where you work, tasks, and what plugins add. DSH draws it as one panel. A look can make
   each part of it a card (Claude Style does), and then they stand on the cards. It goes back when that look is switched off,
   because this is asked again all the time. Over the chat, in a narrow window, it is only a menu. */
const beside = () => {
  const panel = all('[data-session-panel=docked]').find(e => e.dataset.sessionPanelMotion !== 'exit');
  if (!panel) return [];
  const r = panel.getBoundingClientRect(),
    parts = [...panel.querySelectorAll('[data-session-panel-section]')].filter(e => e.getBoundingClientRect().height > 20),
    cards = parts.filter(e => drawn(e, 'Top'));
  if (!cards.length) return parts.length ? [panel] : [];
  return cards.filter(e => {
    const y = e.getBoundingClientRect().top;
    return y > r.top - 2 && y < r.bottom - 24; // the others are scrolled away
  });
};
const under = e => {
  const r = e.getBoundingClientRect(),
    panel = e.closest('[data-session-panel]');
  return Math.min(r.bottom, panel.getBoundingClientRect().bottom);
};
/* room to hang below the last of them */
const lowest = () =>
  beside()
    .slice(-1)
    .filter(e => innerHeight - under(e) > 120);
const titles = () => all('header[data-window-drag]').filter(e => e.getBoundingClientRect().height > 20);

export const spots = () => [
  { id: 'chat', high: true, fresh: true, elements: messages },
  { id: 'cards', high: true, fresh: true, elements: guide },
  { id: 'panel', apart: true, fresh: true, elements: beside },
  /* under the title bar where there is one to hang from, else from the top of the window */
  {
    id: 'ceiling',
    hang: true,
    elements: () => [...titles(), ...lowest()],
    at: e => (e.closest('[data-session-panel]') ? under(e) : e.getBoundingClientRect()[drawn(e, 'Bottom') ? 'bottom' : 'top']),
  },
];
/* a DSH that marks nothing: the biggest thing on the page you can type in, or what it is framed by */
export const typing = () => {
  const l = all('textarea, [role=textbox][contenteditable=true]').filter(e => e.getBoundingClientRect().width > 240);
  return l.slice(-1).map(e => {
    for (let x = e, n = 0; x && n < 5; x = x.parentElement, n++) if (drawn(x, 'Top')) return x;
    return e;
  });
};

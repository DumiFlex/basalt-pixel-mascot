/* Tabs for what is under the stage, so that it stays in view while you try things.
   list: [{ name, body }]; `body` is an element. Returns now(), open(name), and count(name, text), which puts a number on a tab. */
const make = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
export function tabs(box, list, start = list[0].name) {
  const bar = make('div', { className: 'tabs', role: 'tablist' }),
    all = list.map(({ name, body }, i) => {
      const tab = make('button', { type: 'button', role: 'tab', id: `${box.id}-tab-${i}` }, name),
        note = make('small');
      tab.append(note);
      body.role = 'tabpanel';
      body.id ||= `${box.id}-panel-${i}`;
      tab.setAttribute('aria-controls', body.id);
      body.setAttribute('aria-labelledby', tab.id);
      return { name, body, tab, note };
    });
  const show = (it, focus) => {
    for (const x of all) {
      x.body.hidden = x !== it;
      x.tab.ariaSelected = String(x === it);
      x.tab.tabIndex = x === it ? 0 : -1;
    }
    if (focus) it.tab.focus();
  };
  all.forEach((it, i) => {
    it.tab.onclick = () => {
      show(it);
      it.tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    it.tab.onkeydown = e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: all.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      show(all.at(to % all.length), true);
    };
  });
  bar.append(...all.map(x => x.tab));
  box.replaceChildren(bar, ...all.map(x => x.body));
  show(all.find(x => x.name === start) || all[0]);
  return {
    now: () => all.find(x => !x.body.hidden).name,
    open: name => show(all.find(x => x.name === name), true),
    count: (name, text) => (all.find(x => x.name === name).note.textContent = text),
  };
}

/* Turns the long list of animations, one row per group, into one grid with a search field and a button per group. */
const FIRST = 24,
  make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
export function gallery(box) {
  const grid = make('div', { className: 'g' }),
    groups = [...box.querySelectorAll('.row')].map(row => ({
      name: row.querySelector('h3').textContent,
      about: row.querySelector('p').textContent,
      tiles: [...row.querySelector('.g').children],
    })),
    tiles = groups.flatMap(g =>
      g.tiles.map(el => ({ el, group: g, name: el.querySelector('button').textContent.toLowerCase() })),
    );
  let group = null,
    all = false;
  const find = make('input', {
      type: 'search',
      placeholder: 'Search, e.g. sleep',
      autocomplete: 'off',
      ariaLabel: 'Search the animations',
    }),
    about = make('p', { className: 'say', ariaLive: 'polite' }),
    more = make('button', { type: 'button', className: 'main', textContent: `Show all ${tiles.length}` });
  const chip = (name, g) => {
    const b = make('button', { type: 'button' }, name, make('small', { textContent: g ? g.tiles.length : tiles.length }));
    b.onclick = () => {
      group = g;
      find.value = '';
      show();
    };
    b.group = g;
    return b;
  };
  const chips = make('div', { className: 'chips' }, chip('All', null), ...groups.map(g => chip(g.name, g))),
    /* the same choice on a phone, where that many buttons would be a page of their own */
    list = make(
      'select',
      { ariaLabel: 'Kind of animation' },
      ...['All', ...groups.map(g => g.name)].map((name, i) =>
        make('option', { value: i, textContent: `${name} (${(groups[i - 1] || { tiles }).tiles.length})` }),
      ),
    );
  list.onchange = () => chips.children[list.value].click();
  function show() {
    const word = find.value.trim().toLowerCase(),
      hits = tiles.filter(t =>
        word ? t.name.includes(word) || t.group.name.toLowerCase().includes(word) : !group || t.group === group,
      ),
      cut = !word && !group && !all ? FIRST : Infinity,
      on = new Set(hits.slice(0, cut));
    for (const t of tiles) t.el.hidden = !on.has(t);
    for (const b of chips.children) b.ariaPressed = String(!word && b.group === group);
    list.value = word || !group ? 0 : groups.indexOf(group) + 1;
    about.textContent = word ? (hits.length ? `${hits.length} found` : 'Nothing by that name') : group ? group.about : '';
    about.hidden = !about.textContent;
    more.hidden = hits.length <= cut;
  }
  find.oninput = show;
  more.onclick = () => {
    all = true;
    show();
    tiles[FIRST]?.el.querySelector('button').focus({ preventScroll: true });
  };
  grid.append(...tiles.map(t => t.el));
  box.className = 'gallery';
  box.replaceChildren(make('div', { className: 'tools' }, find, list, chips), make('div', {}, about, grid, more));
  show();
}

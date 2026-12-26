import { expect, test } from 'claude-code/testing';

/* Runs the mod in Claude Code's own test engine: somebody moves in, walks, and is kept */
/* the room Claude Code really gives: 14 rows over the box */
test('they live beside the prompt', async ($, on) => {
  const surface = 'desktop',
    room = { columns: 116, rows: 14 },
    SITE = { maxColumns: 20, floatRows: room.rows, floatColumns: room.columns, isWorking: false, view: 'main' };
  const kept = new Map(),
    said = [];
  on('session.start', () => ({ cwd: '/work' }));
  on('store.get', (_, e) => ({ value: kept.get(e.key) }));
  on('store.set', (_, e) => {
    kept.set(e.key, e.value);
    return { value: undefined };
  });
  on('command.register', () => ({ value: undefined }));
  on('ui.open', () => ({ value: { isPlaced: true } }));
  on('ui.log', (_, e) => {
    said.push(JSON.stringify(e));
    return { value: undefined };
  });
  await $.session.start({ surface, isInteractive: true, cwd: '/work' });
  const ui = await $.ui.mount({ plugin: 'pixel-mascots', surface, component: 'BesidePrompt', props: SITE });
  for (let i = 0; i < 5; i++) await ui.resize({ in: `stage-${i}`, ...room });
  await ui.advance(1500);
  const pane = await $.ui.mount({
    plugin: 'pixel-mascots',
    surface,
    component: 'Pane',
    requestId: 'pixel-mascots',
    props: { bodyColumns: 90, isFocused: false, placement: 'dock', scroll: { offset: 0, bodyRows: 40 } } as never,
  });
  /* the panel finds out how large a letter is, in the code font and in the app's own */
  await pane.resize({ in: 'ruler', columns: 30, rows: 12 });
  await pane.resize({ in: 'ruler-page', columns: 26, rows: 12 });
  await pane.advance(300);
  expect(kept.get('cell')).toEqual({ w: 240 / 30.5, h: 16 });
  expect(kept.get('page')).toEqual({ w: 240 / 26.5, h: 20 });
  await pane.press({ key: 'in-cobble' });
  /* the mascots go by the real clock, and drop in from above */
  const t0 = performance.now();
  while (performance.now() - t0 < 2500) await ui.advance(40);
  for (const tab of ['looks', 'finds', 'settings', 'care']) {
    await pane.press({ key: `tab-${tab}` });
    await ui.advance(200);
    expect((await pane.findAll({ type: 'Svg' })).length).toBeGreaterThan(3);
  }
  await pane.press({ key: 'tab-settings' });
  await pane.press({ key: 'group-app' });
  await ui.advance(200);
  /* the ways to leave a tip */
  expect((await pane.findAll({ type: 'Link' })).length).toBe(3);
  expect(said.filter(s => s.includes('stopped'))).toEqual([]);
  expect((await ui.findAll({ type: 'Box', in: 'stage-0' })).length).toBeGreaterThan(50);
  expect(kept.has('save')).toBe(true);
});

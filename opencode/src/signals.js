/* What OpenCode is doing, from the events of its server. The app and the terminal send the same ones.

   createSignals({ current, parentOf, waiting, onMoment })
     current()     the id of the session on the screen, or null
     parentOf(id)  the session that started this one, if it is a helper
     waiting()     the ids of the sessions that wait for an answer from you
     hear(type, data)   an event
     read()        { state, helpers, waiting, here }, as the player wants it */
export function createSignals({ current, parentOf = () => null, waiting = () => [], onMoment = () => {} }) {
  const busy = new Map(), // session -> what it is at: thinking, writing or tool
    packing = new Set();
  const topOf = id => {
    for (let n = 0, up; n < 8 && (up = parentOf(id)); n++) id = up;
    return id;
  };
  const mine = id => !current() || topOf(id) === topOf(current());
  const over = (id, how) => {
    busy.delete(id);
    packing.delete(id);
    if (mine(id) && !parentOf(id)) onMoment(how);
  };
  const HEARS = {
    'execution.started': id => busy.set(id, 'thinking'),
    'step.started': id => busy.set(id, 'thinking'),
    'reasoning.started': id => busy.set(id, 'thinking'),
    'text.started': id => busy.set(id, 'writing'),
    'tool.input.started': id => busy.set(id, 'tool'),
    'tool.called': id => busy.set(id, 'tool'),
    'tool.success': id => {
      if (mine(id)) onMoment('tool');
    },
    'tool.failed': id => {
      if (mine(id)) onMoment('slip');
    },
    'compaction.started': id => packing.add(id),
    'compaction.ended': id => packing.delete(id),
    'compaction.failed': id => packing.delete(id),
    'execution.succeeded': id => over(id, 'done'),
    'execution.failed': id => over(id, 'failed'),
    'execution.interrupted': id => over(id, 'stopped'),
    deleted: id => {
      busy.delete(id);
      packing.delete(id);
    },
  };
  return {
    hear(type, data) {
      const id = data?.sessionID;
      if (id && type.startsWith('session.')) HEARS[type.slice(8)]?.(id);
    },
    read() {
      const here = current(),
        waits = waiting().filter(mine),
        ids = [...busy.keys()].filter(mine),
        helpers = ids.filter(id => parentOf(id)),
        top = ids.filter(id => !parentOf(id));
      const state = waits.length
        ? 'waiting'
        : [...packing].some(mine)
          ? 'compacting'
          : helpers.length
            ? 'subagents'
            : !top.length
              ? 'idle'
              : here
                ? busy.get(top[0])
                : 'writing';
      return { state, helpers, waiting: waits[0] || null, here: !!waits.length && waits[0] === here };
    },
  };
}

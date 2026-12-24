/* What DSH is doing right now, read from its own services. Everything here is
   optional: a host that lacks a service just gives a calmer mascot. */
const snap = s => (typeof s?.getSnapshot === 'function' ? (s.getSnapshot() ?? null) : null);
const isSide = o => o === 'subagent' || o === 'side';
/* The status of the open chat, or of the others while nothing goes on in it. Pure, so it can be tested. */
export function readStatus({ session, status, list, phase, compacting }) {
  const st = id => status?.get?.(id),
    running = id => (st(id)?.running ?? list?.byId?.[id]?.running) === true,
    waits = id => st(id)?.pendingInteraction !== undefined && st(id)?.pendingInteraction !== null;
  const ids = (list?.ids || []).filter(id => !isSide(list?.byId?.[id]?.origin)),
    helpers = [];
  const kids = id => {
    const c = list?.projectionsBySession?.[id]?.values?.subagentCatalog;
    return Array.isArray(c) ? c : [];
  };
  const waiting = [session, ...ids].find(id => id && (waits(id) || kids(id).some(k => waits(k.id)))) || null;
  /* what goes on in the open chat comes first; while that rests they work for the others, one of them for each */
  const at = !!session && (running(session) || phase !== null || compacting || kids(session).some(k => running(k.id))),
    others = at ? [] : ids.filter(id => id !== session && running(id));
  for (const id of at ? [session] : ids) for (const k of kids(id)) if (running(k.id)) helpers.push(k.id);
  const state = waiting
    ? 'waiting'
    : compacting
      ? 'compacting'
      : helpers.length
        ? 'subagents'
        : at
          ? phase || 'thinking'
          : others.length
            ? 'writing'
            : 'idle';
  return {
    state,
    waiting,
    here: !!waiting && waiting === session,
    helpers,
    ...(!at && !waiting && state !== 'idle' && { crew: Math.max(1, others.length) }),
  };
}
/* thinking, writing or tool, from the newest open turn of the chat; null when nothing is open */
export function phaseOf(chat) {
  const t = chat?.timeline,
    order = t?.turnOrder;
  if (!order?.length) return null;
  const turn = t.turns?.get?.(order[order.length - 1]);
  if (!turn || turn.status !== 'open') return null;
  const step = turn.steps?.[turn.steps.length - 1]?.data?.get?.('assistant-step');
  if (step?.status === 'running') {
    const b = step.blocks || [],
      kind = b[b.length - 1]?.kind;
    return !kind || kind === 'reasoning' ? 'thinking' : /tool|call/.test(kind) ? 'tool' : 'writing';
  }
  return (chat.legacy?.runningCalls || []).some(c => c.turn === undefined || c.turn === turn.turn) ? 'tool' : 'thinking';
}
export function createSignals(ctx, onChange, onMoment) {
  let followed,
    offs = [],
    chat = null,
    last = '',
    statusOff = null,
    statusSource = null,
    listOff = null,
    listSource = null,
    unread = null;
  const packing = new Set();
  let soon = 0;
  const later = () => {
    soon ||= setTimeout(() => {
      soon = 0;
      update();
    }, 90);
  }; // a streaming answer changes many times a second
  const get = n => {
    try {
      return ctx.get(n);
    } catch {
      return undefined;
    }
  };
  const bind = () => {
    const a = get('uiSession.sessionStatus') || get('uiSession')?.sessionStatus;
    if (a !== statusSource) {
      statusOff?.();
      statusSource = a;
      statusOff = a?.subscribe?.(later) || null;
    }
    const b = get('sessions')?.list;
    if (b !== listSource) {
      listOff?.();
      listSource = b;
      listOff = b?.subscribe?.(later) || null;
    }
  };
  const current = () => {
    const k = get('uiSession')?.current?.value?.key;
    return typeof k === 'string' ? k : null;
  };
  const quit = () => {
    for (const f of offs)
      try {
        f();
      } catch {
        /* it is going away anyway */
      }
    offs = [];
    chat = null;
    packing.clear();
  };
  const take = e => {
    const d = e?.data || {};
    if (e.type === 'turn/end') {
      const k = d.reason?.kind;
      onMoment(k === 'completed' || k === 'max-tokens' ? 'done' : k === 'error' || k === 'blocked' ? 'failed' : 'stopped');
    } else if (e.type === 'tool/result') {
      onMoment(d.message?.isError === true && d.error?.name !== 'AbortError' ? 'slip' : 'tool');
    } else if (e.type === 'compaction/start') packing.add(d.compactionId);
    else if (e.type === 'compaction/end') packing.delete(d.compactionId);
  };
  const follow = id => {
    if (id === followed) return;
    quit();
    followed = id;
    if (!id) return;
    const binding = get('sessions')?.binding?.(id),
      feed = binding?.eventSource;
    if (!feed?.subscribe) {
      followed = undefined;
      return;
    }
    try {
      const t = get('uiConversation')?.binding?.(id)?.target?.('chat');
      if (t?.subscribe) {
        chat = t;
        offs.push(t.subscribe(later));
      }
    } catch {
      chat = null;
    }
    const seen = () => {
      packing.clear();
      for (const x of snap(feed)?.entries || [])
        if (x.type === 'event') {
          if (x.event.type === 'compaction/start') packing.add(x.event.data.compactionId);
          else if (x.event.type === 'compaction/end') packing.delete(x.event.data.compactionId);
        }
    };
    seen();
    offs.push(
      feed.subscribe(() => {
        const c = snap(feed)?.change;
        if (!c) return;
        if (c.kind === 'replace') seen();
        else for (const x of c.entries || []) if (x.type === 'event') take(x.event);
        later();
      }),
    );
  };
  const nameOf = id => {
    const s = (id && snap(listSource)?.byId?.[id]?.title) || '';
    return typeof s === 'string' ? (s.length > 32 ? `${s.slice(0, 31).trim()}…` : s) : '';
  };
  function update() {
    bind();
    const session = current();
    follow(session);
    const status = snap(statusSource),
      list = snap(listSource);
    /* work that finished in a chat you are not looking at */
    if (status?.entries) {
      const now = new Set();
      for (const [id, s] of status.entries()) if (s?.completionUnread) now.add(id);
      if (unread)
        for (const id of now)
          if (!unread.has(id) && id !== session) onMoment(status.get(id).completionFailed ? 'failed' : 'done', id);
      unread = now;
    }
    const c = snap(chat),
      r = readStatus({ session, status, list, phase: session ? phaseOf(c) : null, compacting: packing.size > 0 });
    const key = JSON.stringify([r, session]);
    if (key !== last) {
      last = key;
      onChange({ ...r, session, name: nameOf(r.waiting) });
    }
  }
  const slow = setInterval(update, 1000);
  update();
  return {
    update,
    nameOf,
    open: id => {
      try {
        get('uiWorkspace')?.openSession?.(id);
      } catch {
        /* the chat is gone */
      }
    },
    dispose: () => {
      clearInterval(slow);
      clearTimeout(soon);
      quit();
      statusOff?.();
      listOff?.();
    },
  };
}

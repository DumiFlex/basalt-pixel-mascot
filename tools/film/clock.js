/* A clock that only moves when it is told to, so a page can be filmed frame by frame and looks the same every time.
   Goes into the page before anything else. */
(seed => {
  let t = 1000,
    ids = 0,
    r = seed;
  const timers = new Map(),
    pass = new MessageChannel(),
    waits = [],
    start = Date.UTC(2026, 2, 10, 12); // an ordinary day, so nobody dresses up for a season
  pass.port1.onmessage = () => waits.shift()();
  const settle = () =>
    new Promise(ok => {
      waits.push(ok);
      pass.port2.postMessage(0);
    });
  Math.random = () => {
    r = (r + 0x6d2b79f5) | 0;
    let x = Math.imul(r ^ (r >>> 15), 1 | r);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  performance.now = () => t;
  Date.now = () => start + t;
  const add = (fn, at, every) => {
    timers.set(++ids, { fn, at, every });
    return ids;
  };
  window.setTimeout = (fn, ms = 0, ...a) => add(() => fn(...a), t + Math.max(0, ms || 0));
  window.setInterval = (fn, ms = 0, ...a) => add(() => fn(...a), t + ms, Math.max(1, ms));
  window.requestAnimationFrame = fn => add(() => fn(t), t + 0.001);
  window.clearTimeout = window.clearInterval = window.cancelAnimationFrame = id => timers.delete(id);
  /* the speakers: everything is written down on one long tape, which tape() gives at the end */
  const RATE = 44100;
  let tape = null;
  window.AudioContext = function () {
    if (tape) return tape;
    tape = new OfflineAudioContext(2, RATE * 90, RATE);
    const own = { state: () => 'running', currentTime: () => t / 1000 };
    for (const k in own) Object.defineProperty(tape, k, { get: own[k] });
    tape.resume = tape.suspend = tape.close = async () => {};
    const source = tape.createBufferSource.bind(tape);
    tape.createBufferSource = () => {
      const s = source(),
        start = s.start.bind(s);
      s.start = (at = 0) => {
        at = Math.max(at, t / 1000);
        start(at);
        if (!s.loop) add(() => s.onended?.(), at * 1000 + (s.buffer.duration / s.playbackRate.value) * 1000);
      };
      return s;
    };
    return tape;
  };
  /* what was heard from one moment to another, as 16 bit samples, left and right in turn */
  window.tape = async (from, to) => {
    const n = Math.round(((to - from) / 1000) * RATE),
      out = new Int16Array(n * 2);
    if (tape) {
      const b = await OfflineAudioContext.prototype.startRendering.call(tape);
      for (const c of [0, 1]) {
        const x = b.getChannelData(c),
          a = Math.round((from / 1000) * RATE);
        for (let i = 0; i < n; i++) out[i * 2 + c] = Math.max(-1, Math.min(1, x[a + i] || 0)) * 32767;
      }
    }
    let s = '';
    const l = new Uint8Array(out.buffer);
    for (let i = 0; i < l.length; i += 32768) s += String.fromCharCode(...l.subarray(i, i + 32768));
    return btoa(s);
  };
  const seen = new WeakMap(); // when each animation of the browser began
  /* on by so many ms, in small steps: what was due first runs first */
  window.advance = async ms => {
    const end = t + ms;
    while (t < end - 0.01) {
      t = Math.min(end, t + 1000 / 120);
      const due = [...timers].filter(([, x]) => x.at <= t).sort((a, b) => a[1].at - b[1].at);
      for (const [id, x] of due) {
        if (!timers.has(id)) continue;
        if (x.every) x.at += x.every;
        else timers.delete(id);
        x.fn();
        await settle();
      }
      for (const a of document.getAnimations()) {
        if (!seen.has(a)) {
          seen.set(a, t);
          a.pause();
        }
        const at = t - seen.get(a);
        if (at >= a.effect.getComputedTiming().endTime) a.finish();
        else a.currentTime = at;
      }
      await settle();
    }
  };
})(window.SEED);

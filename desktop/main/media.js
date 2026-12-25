/* Is music playing? Runs in a process of its own, because the library waits for Windows and would hold up everything else.
   It says yes or no and nothing more: not what is playing, and not where. */
import { createRequire } from 'node:module';

const PLAYING = 4,
  VIDEO = 2,
  { SMTCMonitor } = createRequire(import.meta.url)('@coooookies/windows-smtc-monitor'),
  monitor = new SMTCMonitor(),
  states = new Map();
let last = null;
const tell = () => {
  const on = [...states.values()].includes(true);
  if (on !== last) process.parentPort.postMessage((last = on));
};
const take = (id, p) => {
  states.set(id, p?.playbackStatus === PLAYING && p?.playbackType !== VIDEO);
  tell();
};
monitor.on('session-playback-changed', take);
monitor.on('session-added', (id, m) => take(id, m?.playback));
monitor.on('session-removed', id => {
  states.delete(id);
  tell();
});
for (const s of monitor.sessions) take(s.sourceAppId, s.playback);
tell();

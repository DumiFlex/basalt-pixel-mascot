/* What is kept: settings, progress and the app's own choices, one JSON file each in the user's app data folder */
import fs from 'node:fs';
import path from 'node:path';

export function files(dir) {
  const at = name => path.join(dir, `${name}.json`);
  fs.mkdirSync(dir, { recursive: true });
  return {
    read(name) {
      for (const f of [at(name), `${at(name)}.old`])
        try {
          return JSON.parse(fs.readFileSync(f, 'utf8'));
        } catch {
          /* not there, or cut off while it was written: the one before */
        }
      return null;
    },
    write(name, value) {
      const f = at(name),
        next = `${f}.new`;
      fs.writeFileSync(next, JSON.stringify(value));
      if (fs.existsSync(f)) fs.renameSync(f, `${f}.old`);
      fs.renameSync(next, f);
    },
  };
}
const list = (l, ok, most) => (Array.isArray(l) ? [...new Set(l.filter(ok))].slice(0, most) : []);
const text = x => typeof x === 'string' && x.length > 0 && x.length < 200;
/* the app's own settings. off: programs they stay away from; closed: screens they stay away from; seen: names of programs */
export const cleanOwn = raw => {
  const s = raw && typeof raw === 'object' ? raw : {},
    yes = (k, usual) => (typeof s[k] === 'boolean' ? s[k] : usual);
  return {
    off: list(s.off, text, 200),
    on: list(s.on, text, 200),
    closed: list(s.closed, text, 20),
    music: yes('music', true),
    windows: yes('windows', true),
    power: yes('power', true),
    night: yes('night', true),
    private: yes('private', false),
    move: yes('move', false), // even when Windows has its animations turned off
    asked: yes('asked', false), // whether they may
    pointer: yes('pointer', false), // Gus may fly off with it
  };
};
/* Some programs are better left alone from the start. DeepSeek Harness has mascots of its own */
const ALONE = /deepseek|dsh/i;
export const staysOff = (own, app) => own.off.includes(app) || (ALONE.test(app) && !own.on.includes(app));
export const choose = (own, app, off) => ({
  ...own,
  off: off ? [...own.off.filter(x => x !== app), app] : own.off.filter(x => x !== app),
  on: off ? own.on.filter(x => x !== app) : [...own.on.filter(x => x !== app), app],
});

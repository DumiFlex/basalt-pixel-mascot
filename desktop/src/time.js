/* The page Time in the panel: the focus timer and the reminders. What is set and what runs is kept by main/timer.js, this
   only shows it and says what you pressed. */
import { LENGTHS, REPEATS, RESTS, ROUNDS, leftOf } from '../main/timer.js';
import { CROSS } from '../../plugin/src/pieces.js';
import { glass } from './glass.js';

const two = n => String(n).padStart(2, '0');
const clockOf = t => `${two(new Date(t).getHours())}:${two(new Date(t).getMinutes())}`;
/* minutes and seconds. The last second is 0:01, not 0:00 */
export const spell = ms => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${two(s % 60)}`;
};
/* what you typed as a time of day, as 09:30, or '' when it is none: 9, 9:30, 9.30, 0930 and 9:30 pm all are */
export const clockIn = text => {
  const m = /^(\d{1,2})(?:[:.h ]?(\d{2}))?\s*(?:([ap])\.?m\.?)?$/i.exec(text.trim());
  if (!m) return '';
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  if (m[3]) h = h < 1 || h > 12 ? 24 : (h % 12) + (m[3].toLowerCase() === 'p' ? 12 : 0);
  return h < 24 && min < 60 ? `${two(h)}:${two(min)}` : '';
};
/* how many minutes all of it takes: no break after the last time */
export const together = f => f.minutes * f.rounds + f.rest * (f.rounds - 1);
/* 0 today, 1 tomorrow, and so on */
export const days = (t, now) => {
  const day = x => Date.UTC(new Date(x).getFullYear(), new Date(x).getMonth(), new Date(x).getDate());
  return Math.round((day(t) - day(now)) / 864e5);
};

/* time() what main/timer.js says   say(what, value) asks it for something */
export const timePage =
  ({ time, say }) =>
  ({ React, h, t, useStore, Pic, OneOf }) => {
    /* the clock on the page goes on while something runs */
    function useNow(on) {
      const [now, set] = React.useState(Date.now);
      React.useEffect(() => {
        set(Date.now());
        if (!on) return undefined;
        const tick = setInterval(() => set(Date.now()), 250);
        return () => clearInterval(tick);
      }, [on]);
      return on ? now : Date.now();
    }
    const button = (word, onClick, more) => h('button', { type: 'button', onClick, ...more }, t(word));

    function Ready({ focus, off }) {
      const minutes = l => l.map(n => [n, t('minutes', { n })]),
        one = (label, key, list) =>
          h(OneOf, { label: t(label), list, now: focus[key], off, set: n => say('focus', { [key]: n }) });
      return h(
        'section',
        null,
        h('h3', null, t('focus')),
        h(
          'div',
          { className: 'pxm-set' },
          one('focusLong', 'minutes', minutes(LENGTHS)),
          one(
            'focusTimes',
            'rounds',
            ROUNDS.map(n => [n, t(n > 1 ? 'times' : 'timesOne', { n })]),
          ),
          focus.rounds > 1 && one('focusRest', 'rest', minutes(RESTS)),
        ),
        h(
          'div',
          { className: 'pxm-start' },
          h('p', null, t('focusUntil', { at: clockOf(Date.now() + together(focus) * 60000) })),
          button('focusStart', () => say('start'), { className: 'pxm-go', disabled: off }),
        ),
      );
    }
    function Running({ run, off }) {
      const now = useNow(!run.left),
        left = leftOf(run, now),
        rest = run.part === 'rest',
        last = run.round === run.rounds;
      /* sixty pictures of it are enough for the longest one */
      const data = React.useMemo(() => glass(left / run.long), [Math.ceil((60 * left) / run.long)]);
      return h(
        'section',
        null,
        h('h3', null, t(rest ? 'rest' : 'focus')),
        h(
          'div',
          { className: 'pxm-run' },
          h(Pic, { data, k: 4 }),
          h(
            'div',
            null,
            h(
              'strong',
              { role: 'timer', 'aria-label': t(rest ? 'restLeft' : 'focusLeft', { n: Math.ceil(left / 60000) }) },
              spell(left),
            ),
            h(
              'small',
              null,
              run.left
                ? t('paused')
                : t(rest ? 'restThen' : last ? 'focusEnds' : 'focusThen', { at: clockOf(now + left), n: run.rest }),
            ),
            run.rounds > 1 && h('small', null, t('roundOf', { n: run.round, all: run.rounds })),
          ),
        ),
        h(
          'div',
          { className: 'pxm-row' },
          button(run.left ? 'goOn' : 'pause', () => say(run.left ? 'go' : 'pause'), { disabled: off }),
          !(last && !rest) && button(rest ? 'skipRest' : 'skipFocus', () => say('skip'), { disabled: off }),
          button('stop', () => say('stop'), { disabled: off }),
        ),
      );
    }

    const when = x => {
      if (x.repeat !== 'once') return t(`repeat_${x.repeat}`);
      const n = days(x.next, Date.now());
      return n < 1 ? t('today') : n < 2 ? t('tomorrow') : new Date(x.next).toLocaleDateString('en-GB');
    };
    /* the next full quarter of an hour, at least five minutes away */
    const soon = () => clockOf(Math.ceil((Date.now() + 3e5) / 9e5) * 9e5);
    function Reminders({ list, off }) {
      const [clock, setClock] = React.useState(soon),
        [text, setText] = React.useState(''),
        [repeat, setRepeat] = React.useState('once');
      const right = clockIn(clock);
      const step = e => {
        const by = { ArrowUp: 5, ArrowDown: -5 }[e.key];
        if (!by || !right) return;
        e.preventDefault();
        const [hour, min] = right.split(':').map(Number),
          at = (hour * 60 + min + by + 1440) % 1440;
        setClock(`${two(Math.floor(at / 60))}:${two(at % 60)}`);
      };
      const add = e => {
        e.preventDefault();
        if (!right || !text.trim()) return;
        say('add', { clock: right, text, repeat });
        setClock(right);
        setText('');
        setRepeat('once');
      };
      return h(
        'section',
        null,
        h('h3', null, t('reminders')),
        list.length > 0 &&
          h(
            'ul',
            { className: 'pxm-reminders' },
            [...list]
              .sort((a, b) => b.due - a.due || a.next - b.next)
              .map(x =>
                h(
                  'li',
                  { key: x.id, className: x.due ? 'pxm-due' : '' },
                  h('b', null, x.due ? x.clock : clockOf(x.next)),
                  h('span', null, x.text, h('small', null, x.due ? t('dueNow') : when(x))),
                  x.due
                    ? h(
                        React.Fragment,
                        null,
                        button('inTen', () => say('later', x.id), { disabled: off }),
                        button('answered', () => say('done', x.id), { className: 'pxm-go', disabled: off }),
                      )
                    : h(
                        'button',
                        {
                          type: 'button',
                          className: 'pxm-x',
                          disabled: off,
                          'aria-label': t('forget', { text: x.text }),
                          title: t('forget', { text: x.text }),
                          onClick: () => say('remove', x.id),
                        },
                        h(
                          'svg',
                          { viewBox: '0 0 7 7', width: 10.5, height: 10.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
                          h('path', { fill: 'currentColor', d: CROSS }),
                        ),
                      ),
                ),
              ),
          ),
        h(
          'form',
          { className: 'pxm-add', onSubmit: add },
          h('input', {
            /* not the browser's own: that one writes 10:15 PM on some computers, next to 22:15 everywhere else here */
            type: 'text',
            className: 'pxm-clock',
            'aria-label': t('remindAt'),
            'aria-invalid': !right,
            maxLength: 8,
            autoComplete: 'off',
            spellCheck: false,
            value: clock,
            disabled: off,
            onChange: e => setClock(e.target.value),
            onKeyDown: step,
            onBlur: () => right && setClock(right),
          }),
          h('input', {
            type: 'text',
            'aria-label': t('remindWhat'),
            placeholder: t('remindWhat'),
            maxLength: 80,
            value: text,
            disabled: off,
            onChange: e => setText(e.target.value),
          }),
          h(
            'div',
            { className: 'pxm-seg', role: 'group', 'aria-label': t('repeat') },
            REPEATS.map(x =>
              h(
                'button',
                { key: x, type: 'button', disabled: off, 'aria-pressed': repeat === x, onClick: () => setRepeat(x) },
                t(`repeat_${x}`),
              ),
            ),
          ),
          h('button', { type: 'submit', disabled: off || !right || !text.trim() }, t('remind')),
        ),
      );
    }
    return function Time() {
      const off = !useStore().writable,
        now = time();
      if (!now) return null;
      return h(
        React.Fragment,
        null,
        now.run ? h(Running, { run: now.run, off }) : h(Ready, { focus: now.focus, off }),
        h(Reminders, { list: now.reminders, off }),
      );
    };
  };

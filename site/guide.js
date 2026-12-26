/* The guides and the page with all the places: the shops, the sky behind them, copying commands, and the newest download */
import { outside, shop } from './outside.js?v=131';

const u = Math.round(2 * (devicePixelRatio || 1)) / (devicePixelRatio || 1),
  put = (canvas, picture) => {
    picture.onto(canvas);
    canvas.style.width = `${picture.w * u}px`;
    canvas.style.height = `${picture.h * u}px`;
  };
for (const c of document.querySelectorAll('.door canvas')) put(c, shop(c.dataset.id, c.dataset.colour));

const view = document.querySelector('.view');
let was = '';
const sky = () => {
  const w = Math.ceil(view.parentElement.clientWidth / u),
    h = Math.ceil(view.parentElement.clientHeight / u);
  if (was === `${w} ${h}`) return;
  was = `${w} ${h}`;
  /* no trees behind the words: they begin where the words end */
  put(view, outside(w, h, w * 0.32, w * 0.36));
};
if (view) new ResizeObserver(sky).observe(view.parentElement);

for (const box of document.querySelectorAll('.code')) {
  const b = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Copy' });
  b.onclick = async () => {
    const code = box.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      b.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(code);
      b.textContent = 'Ctrl+C';
    }
    setTimeout(() => (b.textContent = 'Copy'), 1800);
  };
  box.append(b);
}

/* The app for Windows has releases of its own among those of the plugin, so there is no address for its newest file. GitHub is
   asked once somebody wants it, and when that fails the link leads to the list, as it does without this script. */
for (const a of document.querySelectorAll('[data-newest]'))
  a.onclick = async e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    let to = a.href;
    try {
      const r = await fetch('https://api.github.com/repos/DumiFlex/pixel-mascots/releases?per_page=60', {
          signal: AbortSignal.timeout(5000),
        }),
        file = (await r.json())
          .filter(x => /^desktop-v/.test(x.tag_name) && !x.draft)
          .flatMap(x => x.assets)
          .find(x => (a.dataset.newest === 'exe' ? /Setup.*\.exe$/ : /\.zip$/).test(x.name));
      if (file) to = file.browser_download_url;
    } catch {
      /* the list will do */
    }
    location.href = to;
  };

/* The setup guides as pages of the website: docs/guides/<name>.md becomes site/pages/<name>.html, with the pictures, the
   links and the code blocks as the website needs them. `npm run build` writes them, so change the guide and not the page. */
import { readFileSync } from 'node:fs';
import { Marked } from 'marked';

const GITHUB = 'https://github.com/DumiFlex/pixel-mascots/blob/main/',
  SITE = 'https://dumiflex.github.io/pixel-mascots/',
  WINDOWS = 'https://github.com/DumiFlex/pixel-mascots/releases?q=desktop',
  read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
/* name of the file, what the shop is called in site/outside.js, its colour, its name, what the big buttons do, and its logo in docs/icons */
export const PLACES = [
  [
    'deepseek-harness',
    'dsh',
    '#2f5fb8',
    'DeepSeek Harness',
    [['See it on npm', 'https://www.npmjs.com/package/dsh-pixel-mascots']],
    'deepseek',
  ],
  ['claude', 'claude', '#c4623f', 'Claude', [], 'claude'],
  [
    'opencode',
    'opencode',
    '#4b4a5c',
    'OpenCode',
    [['See it on npm', 'https://www.npmjs.com/package/opencode-pixel-mascots']],
    'opencode-dark',
  ],
  ['chatgpt', 'chatgpt', '#2f7a66', 'ChatGPT', [['Pick a mascot', './#house']], 'openai-dark'],
  [
    'windows',
    'windows',
    '#2676b8',
    'Windows',
    [
      ['Download for Windows', WINDOWS, 'exe'],
      ['As a zip file', WINDOWS, 'zip'],
    ],
    'windows',
  ],
];

const slug = s =>
    s
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_\- ]/gu, '')
      .replaceAll(' ', '-'),
  escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
  names = PLACES.map(p => p[0]);
/* where a link in a guide leads on the website */
export function leads(href) {
  if (href.startsWith(SITE)) return href.slice(SITE.length) || './';
  if (/^(\w+:|#)/.test(href)) return href;
  const [file, hash = ''] = href.split('#'),
    name = file.replace(/\.md$/, ''),
    at = hash && `#${hash}`;
  if (names.includes(name)) return `${name}.html${at}`;
  if (file === 'README.md') return 'get.html';
  return GITHUB + new URL(file, 'http://x/docs/guides/').pathname.slice(1) + at;
}
const marked = new Marked({
  renderer: {
    heading({ tokens, depth, text }) {
      return `<h${depth} id="${slug(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
    link({ href, tokens }) {
      return `<a href="${escape(leads(href))}">${this.parser.parseInline(tokens)}</a>`;
    },
    code({ text }) {
      return `<div class="code"><pre><code>${escape(text)}</code></pre></div>\n`;
    },
    table({ header, rows }) {
      const line = (cells, tag) => `<tr>${cells.map(c => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`;
      return `<div class="wide"><table><thead>${line(header, 'th')}</thead><tbody>${rows.map(r => line(r, 'td')).join('')}</tbody></table></div>\n`;
    },
  },
});

/* what every page of this kind has round it */
export const page = ({ title, about, here, body, script = '' }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${escape(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${escape(about)}">
<link rel="icon" href="site/logo.png?v=131"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(about)}"><meta property="og:site_name" content="Pixel mascots"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="${SITE}site/card-house.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A house with eight rooms and a pixel mascot in each of them">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Jersey+10&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site/top.css?v=131"><link rel="stylesheet" href="site/guide.css?v=131"></head>
<body>
<nav class="top" aria-label="Pages"><div class="in"><b><a href="./">Pixel mascots</a></b>${[
  ['./#house', 'Meet them'],
  ['get.html', 'Get them'],
  ['make.html', 'Make your own'],
  ['support.html', 'Support'],
]
  .map(([to, name]) => `<a href="${to}"${to === here ? ' aria-current="page"' : ''}>${name}</a>`)
  .join('')}</div></nav>
${body}
<footer class="foot"><div class="in"><nav aria-label="More"><a href="https://github.com/DumiFlex/pixel-mascots">GitHub</a><a href="https://github.com/DumiFlex/pixel-mascots/issues">Report a problem</a><a href="${GITHUB}CREDITS.md">Credits</a><a href="https://wp.dumiflex.dev/impressum">Impressum</a></nav><p>Made by <a href="https://github.com/DumiFlex">DumiFlex</a>. The mascots are fan-made and not affiliated with any of the projects they are based on or live in. Salty is based on the mascot of <a href="https://github.com/jesdga95/basalt">Basalt</a>.</p></div></footer>
<script type="module" src="site/guide.js?v=131"></script>${script}</body></html>
`;

const button = ([name, href, kind], i) =>
  `<a class="main${i ? ' quiet' : ''}" href="${href}"${kind ? ` data-newest="${kind}"` : ''}>${name}</a>`;

export const door = (id, colour, icon) =>
  `<span class="door"><canvas data-id="${id}" data-colour="${colour}" aria-hidden="true"></canvas><img src="docs/icons/${icon}.svg" alt=""></span>`;

export function guides() {
  const out = {};
  for (const [name, id, colour, place, buttons, icon] of PLACES) {
    const text = read(`docs/guides/${name}.md`),
      title = /^# (.+)$/m.exec(text)[1],
      bar = /^\*\*English\*\* · (.+)$/m.exec(text),
      rest = text
        .replace(/^# .+\n/m, '')
        .replace(bar[0], '')
        .trim(),
      lead = rest.split('\n\n')[0],
      languages = marked.parseInline(bar[1]),
      html = marked.parse(rest.slice(lead.length)).replace(/<img src="images\//g, '<img loading="lazy" src="docs/guides/images/');
    out[`site/pages/${name}.html`] = page({
      title,
      about: `How to get the pixel mascots in ${place}, step by step: install, first steps, update, remove, and what to do when something is off.`,
      here: 'get.html',
      body: `<!-- Built by tools/guides.mjs from docs/guides/${name}.md -->
<header class="sky"><canvas class="view" aria-hidden="true"></canvas><div class="in"><div><h1>${title}</h1><p>${marked.parseInline(lead)}</p>${buttons.length ? `<div class="do">${buttons.map(button).join('')}</div>` : '<div class="do"><a class="main" href="#install">Install</a></div>'}</div>${door(id, colour, icon)}</div></header>
<div class="in guide"><nav class="doors" aria-label="Other places"><b>All the places</b>${PLACES.map(([n, , , p]) => `<a href="${n}.html"${n === name ? ' aria-current="page"' : ''}>${p}</a>`).join('')}</nav>
<main class="words">
${html}<p class="tongues">In other languages: ${languages}</p>
</main></div>`,
    });
  }
  return out;
}

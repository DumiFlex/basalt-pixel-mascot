/* The ?v= behind every script and style of the website. main is the website, so browsers must notice that its files are new.
     npm run stamp   raises it, on a branch for dev, before dev goes into main
   `node tools/stamp.mjs --check REF` fails when the website changed since REF and browsers would keep the old files. */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url),
  read = f => readFileSync(new URL(f, root), 'utf8'),
  write = (f, text) => writeFileSync(new URL(f, root), text),
  git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();

const PAGE = 'site/pages/gus.html',
  stamp = text => +/\?v=(\d+)/.exec(text)[1];

function restamp() {
  const v = stamp(read(PAGE)) + 1,
    files = [...readdirSync(new URL('site/pages/', root)).map(f => `site/pages/${f}`), ...readdirSync(new URL('site/', root)).filter(f => /\.m?js$/.test(f)).map(f => `site/${f}`)]; // prettier-ignore
  for (const f of files) {
    const was = read(f),
      is = was.replace(/\?v=\d+/g, `?v=${v}`);
    if (is !== was) write(f, is);
  }
  return v;
}
/* The pages were at the top of the repository once */
function before(ref) {
  const there = git('ls-tree', '--name-only', ref, '--', PAGE);
  return git('show', `${ref}:${there || 'gus.html'}`);
}
function check(ref) {
  const changed = git(
    'diff',
    '--name-only',
    ref,
    'HEAD',
    '--',
    'site/pages',
    'site/*.js',
    'site/*.mjs',
    'site/*.css',
    'dist',
    'mascots/*.js',
    'player/*.css',
  );
  if (!changed || stamp(before(ref)) !== stamp(read(PAGE))) return;
  throw new Error(
    'The website changed, but its files still have the ?v= of main. Run `npm run stamp` on a branch for dev first.',
  );
}

const [arg, ref] = process.argv.slice(2);
try {
  if (arg === '--check') check(ref);
  else {
    console.log(`Files ?v=${restamp()}`);
    execFileSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
    console.log('Now a pull request into dev: "chore: stamp the website"');
  }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

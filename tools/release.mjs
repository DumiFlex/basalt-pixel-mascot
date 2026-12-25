/* Gets a release ready, on a branch for dev:
     npm run release            the DSH plugin and the website: the next version, and its part of plugin/CHANGELOG.md
     npm run release -- 1.3.0   the same with a version of your own
     npm run release -- --site  only the website
   Once that is in main, .github/workflows/npm.yml does the rest.
   `node tools/release.mjs --check REF` fails when the website changed since REF and browsers would keep the old files. */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url),
  read = f => readFileSync(new URL(f, root), 'utf8'),
  write = (f, text) => writeFileSync(new URL(f, root), text),
  git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();

/* what the next version is after these commits: `feat` raises the middle number, a `!` the first one */
export function next(version, subjects) {
  const [a, b, c] = version.split('.').map(Number);
  if (subjects.some(s => /^\w+(\(.+\))?!:/.test(s))) return `${a + 1}.0.0`;
  return subjects.some(s => /^feat(\(.+\))?:/.test(s)) ? `${a}.${b + 1}.0` : `${a}.${b}.${c + 1}`;
}
/* "Next" in the changelog gets its number */
export function named(changelog, version) {
  const notes = /^## Next\n([\s\S]*?)(?=^## |$(?![\s\S]))/m.exec(changelog)?.[1].trim();
  if (!notes) throw new Error('plugin/CHANGELOG.md has nothing under "## Next". Write what is new for the people who use it.');
  return changelog.replace(/^## Next$/m, `## ${version}`);
}
/* the ?v= behind every script and style, so browsers fetch the new ones */
const stamp = text => +/\?v=(\d+)/.exec(text)[1];

function restamp() {
  const v = stamp(read('gus.html')) + 1,
    files = [...readdirSync(root).filter(f => /^\w+\.html$/.test(f)), ...readdirSync(new URL('site/', root)).filter(f => /\.m?js$/.test(f)).map(f => `site/${f}`)]; // prettier-ignore
  for (const f of files) {
    const was = read(f),
      is = was.replace(/\?v=\d+/g, `?v=${v}`);
    if (is !== was) write(f, is);
  }
  return v;
}
function check(ref) {
  const changed = git(
    'diff',
    '--name-only',
    ref,
    'HEAD',
    '--',
    '*.html',
    'site/*.js',
    'site/*.mjs',
    'site/*.css',
    'dist',
    'mascots/*.js',
    'player/*.css',
  );
  if (!changed || stamp(git('show', `${ref}:gus.html`)) !== stamp(read('gus.html'))) return;
  throw new Error(
    'The website changed, but its files still have the ?v= of main. Run `npm run release` (or `npm run release -- --site`) first.',
  );
}
function release(wish) {
  const pack = read('plugin/package.json'),
    was = JSON.parse(pack).version;
  git('fetch', '-q', '--tags', 'origin');
  if (!git('tag', '-l', `v${was}`)) throw new Error(`v${was} isn't released yet.`);
  if (wish && !/^\d+\.\d+\.\d+$/.test(wish)) throw new Error(`"${wish}" is no version.`);
  const version =
    wish || next(was, git('log', '--no-merges', '--format=%s', `v${was}..HEAD`, '--', 'plugin', 'player', 'mascots').split('\n'));
  write('plugin/CHANGELOG.md', named(read('plugin/CHANGELOG.md'), version));
  write('plugin/package.json', pack.replace(`"version": "${was}"`, `"version": "${version}"`));
  return version;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [arg, ref] = process.argv.slice(2);
  try {
    if (arg === '--check') check(ref);
    else {
      const version = arg !== '--site' && release(arg);
      console.log(`${version ? `Plugin ${version}` : 'Only the website'}, files ?v=${restamp()}`);
      execFileSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
      console.log(`Now a pull request into dev: "chore: release ${version || 'the website'}"`);
    }
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}

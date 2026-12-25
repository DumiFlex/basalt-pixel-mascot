/* Brings a branch up to date with dev: `npm run sync`. The built files change with nearly every pull request, so two of them
   often disagree there. Those are simply built again, and only a real conflict is left to you. */
import { execFileSync } from 'node:child_process';

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(),
  built = f => /^(dist\/|plugin\/client\.js$|opencode\/(packs\/|gui\/init\.js$|server\.mjs$|tui\.mjs$)|claude\/hooks\/[\w-]+\.js$|player\/icon-data\.js$|starter\/FORMAT\.md$|site\/(mascot\.schema\.json|morel\.mascot|[a-z]+\.svg)$)/.test(f), // prettier-ignore
  merging = () => {
    try {
      return !!git('rev-parse', '-q', '--verify', 'MERGE_HEAD');
    } catch {
      return false;
    }
  };

if (git('status', '--porcelain', '--untracked-files=no')) {
  console.error('Commit your changes first.');
  process.exit(1);
}
git('fetch', '-q', 'origin', 'dev');
try {
  git('merge', '--no-commit', '--no-ff', 'origin/dev');
} catch (e) {
  if (!merging()) throw e;
}
if (!merging()) {
  console.log('Already up to date with dev.');
  process.exit(0);
}
const open = git('diff', '--name-only', '--diff-filter=U').split('\n').filter(Boolean),
  yours = open.filter(f => !built(f));
for (const f of open.filter(built)) {
  git('checkout', '--theirs', '--', f);
  git('add', '--', f);
}
if (yours.length) {
  console.error(
    `Both sides changed these:\n  ${yours.join('\n  ')}\nSettle them, then: npm run build, git add -u, git commit --no-edit`,
  );
  process.exit(1);
}
execFileSync('npm', ['run', 'build'], { stdio: 'inherit', shell: process.platform === 'win32' });
git('add', '-u');
git('commit', '--no-edit');
console.log(git('log', '--oneline', '-1'));

import assert from 'node:assert/strict';
import test from 'node:test';
import { named, next } from '../tools/release.mjs';

test('the next version comes from the commits', () => {
  assert.equal(next('1.2.1', ['fix: a', 'docs: b']), '1.2.2');
  assert.equal(next('1.2.1', ['fix: a', 'feat(gus): b']), '1.3.0');
  assert.equal(next('1.2.1', ['feat!: a', 'fix: b']), '2.0.0');
});

test('"Next" in the changelog gets its number, and may not be empty', () => {
  assert.equal(
    named('# Changes\n\n## Next\n\n- a\n\n## 1.0.0\n\n- b\n', '1.1.0'),
    '# Changes\n\n## 1.1.0\n\n- a\n\n## 1.0.0\n\n- b\n',
  );
  assert.equal(named('## Next\n\n- a\n', '1.1.0'), '## 1.1.0\n\n- a\n');
  assert.throws(() => named('## Next\n\n## 1.0.0\n\n- b\n', '1.1.0'), /nothing under/);
  assert.throws(() => named('## 1.0.0\n\n- b\n', '1.1.0'), /nothing under/);
});

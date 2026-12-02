import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { applyReplacements, ReplacementError } from '../scripts/lib/replacements.mjs';

function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'cw-repl-'));
  mkdirSync(join(root, 'sub'));
  writeFileSync(join(root, 'a.md'), 'seventy million people. seventy million views.\n');
  writeFileSync(join(root, 'sub/b.md'), 'took two years to build\n');
  return root;
}
const read = (root, f) => readFileSync(join(root, f), 'utf8');

test('applies every replacement when all counts match', () => {
  const root = fixture();
  const result = applyReplacements(root, [
    { file: 'a.md', old: 'seventy million', new: 'eighty million', count: 2 },
    { file: 'sub/b.md', old: 'two years', new: 'fourteen months' },
  ]);
  assert.deepEqual(result, { applied: 2, files: 2 });
  assert.equal(read(root, 'a.md'), 'eighty million people. eighty million views.\n');
  assert.equal(read(root, 'sub/b.md'), 'took fourteen months to build\n');
});

test('writes nothing when one replacement does not match', () => {
  const root = fixture();
  assert.throws(
    () =>
      applyReplacements(root, [
        { file: 'sub/b.md', old: 'two years', new: 'fourteen months' },
        { file: 'a.md', old: 'seventy million', new: 'eighty million' },
      ]),
    (err) => {
      assert.ok(err instanceof ReplacementError);
      assert.equal(err.mismatches.length, 1);
      assert.equal(err.mismatches[0].index, 1);
      assert.match(err.mismatches[0].reason, /expected 1, found 2/);
      return true;
    },
  );
  assert.equal(read(root, 'sub/b.md'), 'took two years to build\n');
});

test('a later replacement sees the result of an earlier one in the same file', () => {
  const root = fixture();
  applyReplacements(root, [
    { file: 'sub/b.md', old: 'two years', new: 'fourteen months' },
    { file: 'sub/b.md', old: 'fourteen months to build', new: 'fourteen months to make' },
  ]);
  assert.equal(read(root, 'sub/b.md'), 'took fourteen months to make\n');
});

test('dry mode checks everything and writes nothing', () => {
  const root = fixture();
  const result = applyReplacements(root, [{ file: 'sub/b.md', old: 'two years', new: 'x' }], { dry: true });
  assert.deepEqual(result, { applied: 1, files: 1 });
  assert.equal(read(root, 'sub/b.md'), 'took two years to build\n');
});

test('rejects a file outside the root and a missing file', () => {
  const root = fixture();
  assert.throws(
    () =>
      applyReplacements(root, [
        { file: '../outside.md', old: 'a', new: 'b' },
        { file: 'nope.md', old: 'a', new: 'b' },
      ]),
    (err) => {
      assert.deepEqual(err.mismatches.map((m) => m.reason), ['outside root', 'cannot read file']);
      return true;
    },
  );
});

test('CLI applies a JSON list and exits 1 with no write on a mismatch', () => {
  const root = fixture();
  const good = join(root, 'good.json');
  const bad = join(root, 'bad.json');
  writeFileSync(good, JSON.stringify([{ file: 'sub/b.md', old: 'two years', new: 'fourteen months' }]));
  writeFileSync(bad, JSON.stringify([{ file: 'a.md', old: 'no such text', new: 'x' }]));
  const out = execFileSync('node', ['scripts/apply-replacements.mjs', good, '--root', root], { encoding: 'utf8' });
  assert.match(out, /OK — applied 1 replacement\(s\) across 1 file\(s\)/);
  assert.equal(read(root, 'sub/b.md'), 'took fourteen months to build\n');
  const failed = spawnSync('node', ['scripts/apply-replacements.mjs', bad, '--root', root], { encoding: 'utf8' });
  assert.equal(failed.status, 1);
  assert.match(failed.stderr, /NOT WRITTEN — 1 mismatch/);
});

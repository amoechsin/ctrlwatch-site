// The whole path of a new-look issue: the skeleton, then every injector of
// `npm run ship:issue` in its order, then the gate checks L1 to L10.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { lookProblems } from '../scripts/lib/look89-checks.mjs';
import { ISSUE } from './helpers/look89-fixture.mjs';
import { withRepo, inject, issueFile } from './helpers/look89-repo.mjs';

// The inject steps of scripts/ship-issue.mjs, in their order.
const STEPS = ['og', 'seo', 'top50link', 'reviewlinks', 'vslinks', 'subscribe', 'trust', 'tabhash', 'shell', 'look'];

function ship(root) {
  for (const name of STEPS) {
    const run = inject(root, name);
    assert.equal(run.status, 0, `inject:${name} failed:\n${run.stdout}\n${run.stderr}`);
  }
  return issueFile(root);
}

test('a new-look issue goes through every injector and passes the gate checks', () => withRepo((root) => {
  const html = ship(root);
  assert.deepEqual(lookProblems(ISSUE, html, { exists: (p) => existsSync(join(root, p)) }), []);
  assert.ok(html.includes('"@type": "ItemList"'), 'the Top 50 ItemList of inject:seo');
  assert.equal(ship(root), html, 'a second run changes nothing');
}));

test('the gate fails when the tools did not run', () => withRepo((root) => {
  const problems = lookProblems(ISSUE, issueFile(root), { exists: (p) => existsSync(join(root, p)) });
  assert.ok(problems.some((p) => p.startsWith('L2:')), problems.join(' | '));
  assert.ok(problems.some((p) => p.startsWith('L6:')), problems.join(' | '));
}));

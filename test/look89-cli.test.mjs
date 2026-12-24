// `npm run inject:look` as a program, in a throwaway copy of the tools.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { MARKS } from '../scripts/lib/look89.mjs';
import { REVIEW } from './helpers/look89-fixture.mjs';
import { withRepo, inject, issueFile } from './helpers/look89-repo.mjs';

test('inject:look fills the blocks and copies the cards; a second run changes nothing', () => withRepo((root) => {
  const first = inject(root, 'look');
  assert.equal(first.status, 0, first.stderr);
  const html = issueFile(root);
  assert.ok(html.includes(MARKS.profile[0]) && html.includes(MARKS.fight[0]));
  assert.equal(readFileSync(join(root, 'public/issues/099/cards/test-channel.png'), 'utf8'), 'card 1');
  assert.ok(existsSync(join(root, 'public/issues/099/cards/alpha.png')), "the fighter's card copy");
  assert.ok(!existsSync(join(root, 'public/issues/099/cards/beta.png')), 'Beta has no card');
  assert.equal(inject(root, 'look').status, 0);
  assert.equal(issueFile(root), html);
}));

test('inject:look stops, and writes nothing, when a review file has no cut mark', () => withRepo((root) => {
  writeFileSync(join(root, 'src/content/reviews/test-channel.md'), matter.stringify('No mark here.\n', REVIEW.data));
  const before = issueFile(root);
  const run = inject(root, 'look');
  assert.equal(run.status, 1);
  assert.match(run.stderr, /#099: src\/content\/reviews\/test-channel\.md: no cut mark/);
  assert.equal(issueFile(root), before);
}));

test('a block and its card copy are made once; --refresh makes them again', () => withRepo((root) => {
  assert.equal(inject(root, 'look').status, 0);
  // Next year: a new score and a new card.
  const rescored = { ...REVIEW.data, overall: 12, verdict: 'GAME OVER' };
  writeFileSync(join(root, 'src/content/reviews/test-channel.md'), matter.stringify(REVIEW.body, rescored));
  writeFileSync(join(root, 'public/cards/test-channel.png'), 'card 2');
  const copy = () => readFileSync(join(root, 'public/issues/099/cards/test-channel.png'), 'utf8');

  assert.equal(inject(root, 'look').status, 0);
  assert.ok(issueFile(root).includes('<span class="n">87<i>%</i></span>'), 'a plain run keeps the old block');
  assert.equal(copy(), 'card 1', 'a plain run keeps the old card copy');

  assert.equal(inject(root, 'look', '--refresh=099').status, 0);
  assert.ok(issueFile(root).includes('<span class="n">12<i>%</i></span>'), '--refresh builds the block again');
  assert.equal(copy(), 'card 2');

  const wrong = inject(root, 'look', '--refresh=021');
  assert.equal(wrong.status, 1, 'an issue that is not a new-look issue is refused');
  assert.match(wrong.stderr, /--refresh=021: no published new-look issue has that number/);
}));

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CutMarkError, shortMarkdown, shortParagraphs } from '../scripts/lib/look89-excerpt.mjs';
import { CUT_MARK } from '../scripts/lib/look89.mjs';

const body = (above, below = 'The rest.') => `\n${above}\n\n${CUT_MARK}\n\n${below}\n`;

test('the text above the cut mark is found', () => {
  assert.equal(shortMarkdown(body('One.\n\nTwo.'), 'x.md'), 'One.\n\nTwo.');
});

test('a file with no cut mark is refused, and the message names the file', () => {
  assert.throws(() => shortMarkdown('One.\n\nTwo.\n', 'src/content/reviews/x.md'),
    (e) => e instanceof CutMarkError && e.message.startsWith('src/content/reviews/x.md: no cut mark'));
});

test('two cut marks are refused', () => {
  assert.throws(() => shortMarkdown(`One.\n\n${CUT_MARK}\n\nTwo.\n\n${CUT_MARK}\n`, 'x.md'), /more than one cut mark/);
});

test('an empty short text is refused', () => {
  assert.throws(() => shortMarkdown(`\n${CUT_MARK}\n\nTwo.\n`, 'x.md'), /no text above the cut mark/);
});

for (const [what, block] of [
  ['a heading', '#### What It Does'],
  ['a table', '| a | b |\n|---|---|\n| 1 | 2 |'],
  ['a list', '- one\n- two'],
  ['a quote', '> A pull quote.'],
]) {
  test(`${what} above the cut mark is refused`, () => {
    assert.throws(() => shortMarkdown(body(`One.\n\n${block}`), 'x.md'),
      (e) => e instanceof CutMarkError && e.message.includes(`${what} above the cut mark`));
  });
}

test('the short text becomes html paragraphs, with its links and its emphasis', async () => {
  const paras = await shortParagraphs(body('One [link](/top50/) here.\n\nTwo *words*.'), 'x.md');
  assert.deepEqual(paras, ['<p>One <a href="/top50/">link</a> here.</p>', '<p>Two <em>words</em>.</p>']);
});

test('the text below the cut mark is not in the short text', async () => {
  const paras = await shortParagraphs(body('One.', '#### Head\n\nBelow.'), 'x.md');
  assert.deepEqual(paras, ['<p>One.</p>']);
});

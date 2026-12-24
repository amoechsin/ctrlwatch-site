import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillIssue } from '../scripts/lib/look89-fill.mjs';
import { MARKS } from '../scripts/lib/look89.mjs';
import { ISSUE, REVIEW, FIGHT, io, openIssue } from './helpers/look89-fixture.mjs';

const count = (html, needle) => html.split(needle).length - 1;

test('the review block and the fight block are filled from the content files', async () => {
  const { html, cards, problems } = await fillIssue(openIssue(), ISSUE, io());
  assert.deepEqual(problems, []);
  assert.equal(count(html, MARKS.profile[0]), 1);
  assert.equal(count(html, MARKS.fight[0]), 1);
  assert.ok(html.includes('<h3 class="name" style="--len:7">Test Channel</h3>'));
  assert.ok(html.includes('<span class="n">87<i>%</i></span>'));
  assert.ok(html.includes('src="/issues/099/cards/test-channel.png"'));
  // Alpha has a card. Beta has none: its corner shows no picture, and that is not a fault.
  assert.deepEqual(cards.sort(), ['alpha', 'test-channel']);
  assert.ok(!html.includes('cards/beta.png'));
});

test("the writer's words stay in the article, after the block", async () => {
  const { html } = await fillIssue(openIssue(), ISSUE, io());
  const article = /<article class="profile"[\s\S]*?<\/article>/.exec(html)[0];
  assert.ok(article.indexOf(MARKS.profile[1]) < article.indexOf('<p class="yob-says">'));
  assert.ok(article.includes('data-kicker="NEW ★ TOP 50 #NN"'));
  assert.ok(article.includes('<p class="kicker">NEW ★ TOP 50 #NN</p>'));
});

test('a block that is there is not changed by a second run', async () => {
  const first = await fillIssue(openIssue(), ISSUE, io());
  const changed = { ...REVIEW, data: { ...REVIEW.data, overall: 12, verdict: 'GAME OVER' } };
  const second = await fillIssue(first.html, ISSUE, io({ loadReview: async () => changed }));
  assert.equal(second.html, first.html);
  assert.deepEqual(second.cards, []);
});

test('refresh builds the blocks again, and keeps one block in each article', async () => {
  const first = await fillIssue(openIssue(), ISSUE, io());
  const changed = { ...REVIEW, data: { ...REVIEW.data, overall: 12, verdict: 'GAME OVER' } };
  const again = await fillIssue(first.html, ISSUE, io({ refresh: true, loadReview: async () => changed }));
  assert.ok(again.html.includes('<span class="n">12<i>%</i></span>'));
  assert.ok(again.html.includes('<p class="stamp bad">'));
  assert.equal(count(again.html, MARKS.profile[0]), 1);
  assert.equal(count(again.html, '<p class="yob-says">'), 1);
  const same = await fillIssue(first.html, ISSUE, io({ refresh: true }));
  assert.equal(same.html, first.html);
});

test('a slug with no review file is a problem', async () => {
  const { problems } = await fillIssue(openIssue(), ISSUE, io({ loadReview: async () => null }));
  assert.deepEqual(problems, ['the review block "test-channel" has no file src/content/reviews/test-channel.md']);
});

test('a review with no Player Card is a problem that names the repair', async () => {
  const { problems } = await fillIssue(openIssue(), ISSUE, io({ hasCard: () => false }));
  assert.deepEqual(problems, ['no Player Card public/cards/test-channel.png. Run `npm run cards`.']);
});

test('a file with no cut mark is a problem that names the file', async () => {
  const noMark = { ...FIGHT, body: 'Text with no mark.\n' };
  const { problems } = await fillIssue(openIssue(), ISSUE, io({ loadFight: async () => noMark }));
  assert.equal(problems.length, 1);
  assert.ok(problems[0].startsWith('src/content/vs/alpha-vs-beta.md: no cut mark'));
});

test('the cover follows issues.js: empty with no hero, a picture with a hero', async () => {
  const none = await fillIssue(openIssue(), ISSUE, io());
  assert.ok(none.html.includes(`${MARKS.cover[0]}\n${MARKS.cover[1]}`));
  const withHero = await fillIssue(none.html, { ...ISSUE, hero: 'heroes/099-hero.png' }, io());
  assert.ok(withHero.html.includes('<figure class="cover"><img src="/covers/099-page.jpg"'));
  const back = await fillIssue(withHero.html, ISSUE, io());
  assert.equal(back.html, none.html);
});

test('a hero with no cover marks in the file is a problem', async () => {
  const html = openIssue().replace(MARKS.cover[0], '').replace(MARKS.cover[1], '');
  const { problems } = await fillIssue(html, { ...ISSUE, hero: 'heroes/099-hero.png' }, io());
  assert.equal(problems.length, 1);
  assert.ok(problems[0].startsWith('Press Start has no cover marks'));
});

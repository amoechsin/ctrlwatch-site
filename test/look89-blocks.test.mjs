import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profileBlock, fightBlock, coverBlock, subscribeHtml89, trustHtml89 } from '../scripts/lib/look89-blocks.mjs';
import { REVIEW, FIGHT } from './helpers/look89-fixture.mjs';

const profile = (over = {}) => profileBlock({
  slug: 'test-channel', data: REVIEW.data, paras: ['<p>One.</p>', '<p>Two.</p>'],
  kicker: 'NEW ★ TOP 50 #30', issueSlug: '099', cardSrc: '/issues/099/cards/test-channel.png', ...over,
});
const fight = (over = {}) => fightBlock({
  slug: 'alpha-vs-beta', data: FIGHT.data, paras: ['<p>One.</p>'],
  cardA: '/issues/099/cards/alpha.png', cardB: null, ...over,
});

test('the review block matches the expected html', () => {
  assert.equal(profile(), `<!-- ctrlwatch:profile:start -->
<header class="p-head">
<p class="kicker">NEW ★ TOP 50 #30</p>
<h3 class="name" style="--len:7">Test Channel</h3>
<div class="name-rule" aria-hidden="true"></div>
</header>
<div class="short cols">
<ul class="facts"><li>Reviewed by: the C+W desk · issue #099</li><li>~1.2M subs (third-party tracker, Dec 2026)</li><li>test genre</li><li>active</li></ul>
<p>One.</p>
<blockquote class="pq">A quote about the &quot;test&quot; channel.</blockquote>
<p>Two.</p>
</div>
<aside class="scorebox">
<h4>Scores</h4>
<div class="rows">
<div class="row"><span>Content Quality</span><span class="track"><span class="fill" style="--v:90"></span></span><span class="val">90</span></div>
<div class="row"><span>Consistency</span><span class="track"><span class="fill" style="--v:62"></span></span><span class="val">62</span></div>
<div class="row"><span>Replay Value</span><span class="track"><span class="fill" style="--v:89"></span></span><span class="val">89</span></div>
<div class="row"><span>Community</span><span class="track"><span class="fill" style="--v:89"></span></span><span class="val">89</span></div>
<div class="row"><span>X-Factor</span><span class="track"><span class="fill" style="--v:93"></span></span><span class="val">93</span></div>
</div>
<div class="overall">
<div class="star star-16"><span class="n">87<i>%</i></span><span class="l">OVERALL</span></div>
<p class="stamp"><small>C+W VERDICT</small><span>EXCELLENT</span></p>
</div>
</aside>
<figure class="card"><img src="/issues/099/cards/test-channel.png" width="744" height="1040" loading="lazy" alt="Player Card of Test Channel: overall 87, EXCELLENT"></figure>
<p class="after"><a class="go" href="/reviews/test-channel/"><span>Read the full review</span><small>ctrl-watch.xyz/reviews/test-channel/</small></a></p>
<!-- ctrlwatch:profile:end -->`);
});

test('the scores in the review block are the scores of the file', () => {
  const data = { ...REVIEW.data, axes: { contentQuality: 11, consistency: 22, replayValue: 33, community: 44, xFactor: 55 }, overall: 41, verdict: 'GAME OVER' };
  const block = profile({ data });
  for (const n of [11, 22, 33, 44, 55]) {
    assert.ok(block.includes(`style="--v:${n}"></span></span><span class="val">${n}</span>`), `score ${n}`);
  }
  assert.ok(block.includes('<div class="star star-16 low"><span class="n">41<i>%</i></span>'));
  assert.ok(block.includes('<p class="stamp bad"><small>C+W VERDICT</small><span>GAME OVER</span></p>'));
});

test('the name of a review carries the length of its longest word', () => {
  // The style file reads --len, so that a long name of one word fits a phone.
  const len = (channel) => /<h3 class="name" style="--len:(\d+)">/.exec(profile({ data: { ...REVIEW.data, channel } }))?.[1];
  assert.equal(len('Wintergatan'), '11');
  assert.equal(len('Simone Giertz'), '6');
  assert.equal(len('Tom & Jerry'), '5', 'the length is counted before the escape of "&"');
});

test('one paragraph: the quote goes after it. No kicker: no kicker line', () => {
  const block = profile({ paras: ['<p>One.</p>'], kicker: '' });
  assert.ok(block.includes('<p>One.</p>\n<blockquote class="pq">'));
  assert.ok(!block.includes('class="kicker"'));
});

test('the quote goes between the two paragraphs where it breaks the text best', () => {
  const para = (n, name) => `<p>${name} ${Array.from({ length: n - 1 }, () => 'word').join(' ')}</p>`;
  const order = (paras) => [...profile({ paras }).matchAll(/<p>(\w+) |<blockquote class="pq">/g)].map((m) => m[1] ?? 'QUOTE');
  // 110 + 50 words, then 115: the longest run is 160. After the first paragraph it is 165.
  assert.deepEqual(order([para(110, 'A'), para(50, 'B'), para(115, 'C')]), ['A', 'B', 'QUOTE', 'C']);
  assert.deepEqual(order([para(120, 'A'), para(60, 'B'), para(60, 'C')]), ['A', 'QUOTE', 'B', 'C']);
  // Two places are equal: the first one is used.
  assert.deepEqual(order([para(80, 'A'), para(80, 'B')]), ['A', 'QUOTE', 'B']);
});

test('the fight block: corners, rounds, winner and link', () => {
  const block = fight();
  assert.ok(block.startsWith('<!-- ctrlwatch:fight:start -->\n<header class="ring">'));
  assert.ok(block.endsWith('</div>\n<!-- ctrlwatch:fight:end -->'));
  assert.ok(block.includes('<div class="corner ca"><img src="/issues/099/cards/alpha.png"'));
  assert.ok(block.includes('<div class="corner cb"><div><p class="bname" style="--len:4">Beta</p><span class="nick">THE GARAGE</span><span class="ov">86</span>'));
  assert.ok(block.includes('<tr><td class="v w">96</td><td class="tk l"><i style="--v:96"></i></td><th scope="row" class="ax">Content Quality</th><td class="tk r"><i style="--v:92"></i></td><td class="v">92</td></tr>'));
  // A round with the same score on both sides has no winner mark.
  assert.ok(block.includes('<tr><td class="v">52</td><td class="tk l"><i style="--v:52"></i></td><th scope="row" class="ax">Consistency</th><td class="tk r"><i style="--v:52"></i></td><td class="v">52</td></tr>'));
  assert.ok(block.includes('<p class="w1"><small>THE WINNER</small>ALPHA · 89–86</p>'));
  assert.ok(block.includes('href="/vs/alpha-vs-beta/"'));
});

test('the fight block writes the length of the longest word on each name', () => {
  // The style file reads --len, so that a long name of one word stays whole
  // in the narrow name box of a phone ("AGADMATOR" broke after the O).
  const names = (channelA, channelB) => [...fight({ data: { ...FIGHT.data, channelA, channelB } })
    .matchAll(/<p class="bname" style="--len:(\d+)">([^<]*)<\/p>/g)].map((m) => [m[2], Number(m[1])]);
  assert.deepEqual(names('Girlfriend Reviews', 'Videogamedunkey'), [['Girlfriend Reviews', 10], ['Videogamedunkey', 15]]);
  assert.deepEqual(names('agadmator', 'AI Explained'), [['agadmator', 9], ['AI Explained', 9]]);
});

test('the fight block when B wins, with no nick names and no quote', () => {
  const { nickA, nickB, pullQuote, ...rest } = FIGHT.data;
  const block = fight({ data: { ...rest, winner: 'B' } });
  assert.ok(block.includes('<p class="w1"><small>THE WINNER</small>BETA · 86–89</p>'));
  assert.ok(!block.includes('class="nick"'));
  assert.ok(!block.includes('<blockquote'));
});

test('the cover block', () => {
  assert.equal(coverBlock({ slug: '099', number: '#099', title: 'THE TEST ISSUE' }),
    '<!-- ctrlwatch:cover:start -->\n<!-- ctrlwatch:cover:end -->');
  assert.equal(coverBlock({ slug: '099', number: '#099', title: 'THE TEST ISSUE', hero: 'heroes/099-hero.png' }),
    '<!-- ctrlwatch:cover:start -->\n<figure class="cover"><img src="/covers/099-page.jpg" width="720" height="960" alt="The painted cover of CTRL+WATCH issue #099, THE TEST ISSUE"><figcaption>The cover of issue #099.</figcaption></figure>\n<!-- ctrlwatch:cover:end -->');
});

test('no block has a colour or a font in the markup', () => {
  const all = [profile(), fight(), subscribeHtml89(), trustHtml89('Fiction.'),
    coverBlock({ slug: '099', number: '#099', title: 'T', hero: 'h.png' })].join('\n');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(all.replace(/#0\d\d\b/g, '')), 'a hex colour');
  assert.ok(!/rgba?\(|font-family|color:|background/i.test(all), 'a colour or font rule');
});

test('the subscribe banner and the trust legend keep the words of today', () => {
  const sub = subscribeHtml89();
  assert.ok(sub.includes('NEXT ISSUE, NO ALGORITHM'));
  assert.ok(sub.includes('One email per issue — new reviews, the Top 50 shakeup, and whatever Yob is angry about.'));
  assert.ok(sub.includes('href="/#subscribe"'));
  const legend = trustHtml89('Fiction. The dead did not sit for interviews.');
  for (const line of ["WHAT'S REAL HERE", 'Real channels. Real scores. Real opinions.',
    'Fiction. The dead did not sit for interviews.', 'Dramatized. Yob is a green blob.', 'Satire.',
    'Fictional channels. Real small-channel picks from #017 onward.', 'href="/about#how-this-is-made"']) {
    assert.ok(legend.includes(line), line);
  }
});

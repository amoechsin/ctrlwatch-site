// Each gate check L1 to L10 passes on a good new-look issue and fails on a
// copy with that one fault (design section 10).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkL1, checkL2, checkL3, checkL4, checkL5, checkL6, checkL7, checkL8, checkL9, checkL10, checkLook89, lookProblems,
} from '../scripts/lib/look89-checks.mjs';
import { MARKS, PICTURE_SECTIONS, LOOK89_FIRST, LOOK89_REBUILT, SHORT_MIN_REBUILT, sectionHtml } from '../scripts/lib/look89.mjs';
import { ISSUE, allThere, shippedIssue, openIssue, words } from './helpers/look89-fixture.mjs';

let good;
before(async () => { good = await shippedIssue(); });

const fails = (problems, re) => {
  assert.ok(problems.length > 0, 'the check found no problem');
  assert.ok(problems.some((p) => re.test(p)), `no problem matches ${re}: ${problems.join(' | ')}`);
};

test('a good issue passes all the checks', () => {
  assert.deepEqual(checkLook89(good, allThere), []);
});

test('L1 fails with no data-look, and with a <style> block', () => {
  fails(checkL1(good.replace(' data-look="89"', '')), /^L1: <html> has no data-look/);
  fails(checkL1(good.replace('</head>', '<style>p{color:red}</style></head>')), /^L1: the file has a <style> block/);
});

test('L2 fails with a missing marker, a marker of the old look, and an empty review block', () => {
  fails(checkL2(good.replace('cw-mode-v7', 'cw-mode-v0')), /^L2: expected exactly 1 × "cw-mode-v7", found 0/);
  fails(checkL2(good.replace('<!-- ctrlwatch:trust:start -->', '')), /ctrlwatch:trust:start/);
  fails(checkL2(good.replace('</head>', '<link rel="stylesheet" href="/issues/_shell.css?v=1"></head>')), /belongs to the old look/);
  fails(checkL2(good.replace(MARKS.profile[0], '').replace(MARKS.profile[1], '')), /^L2: 1 review block\(s\), 0 filled/);
});

test('L2 does not count the article that a note for the writer names', () => {
  const note = '<!-- Do not write <article class="profile"> by hand. -->';
  assert.deepEqual(checkL2(good.replace('<main>', `<main>${note}`)), []);
});

test('L3 fails with the tab bar after the first section, a missing section, a missing sticker, a missing tab', () => {
  const tabBar = /<nav class="tabs"[\s\S]*?<\/nav>/.exec(good)[0];
  fails(checkL3(good.replace(tabBar, '').replace('</main>', `</main>${tabBar}`)), /^L3: the masthead and the tab bar must come before/);
  fails(checkL3(good.replace('id="game-over"', 'id="game-ovr"')), /^L3: section "game-over" is missing/);
  fails(checkL3(good.replace('class="sticker st-levels"', 'class="sticker"')), /^L3: section "hidden-levels" has no sticker/);
  fails(checkL3(good.replace('href="#cheat-codes"', 'href="#cheats"')), /^L3: the tab bar has no tab for "cheat-codes"/);
});

test('L3 fails with two sections in the wrong order', () => {
  const sec = (id) => new RegExp(`<section class="sec" id="${id}"[\\s\\S]*?</section>`).exec(good)[0];
  const [a, b] = [sec('game-over'), sec('save-point')];
  const swapped = good.replace(a, '@@A@@').replace(b, a).replace('@@A@@', b);
  fails(checkL3(swapped), /^L3: section "save-point" is out of order/);
});

test('L4 fails with a run of text above 200 words, and names the section', () => {
  const long = good.replace('<p>THE NEXT PARAGRAPH.</p>', `<p>${words(201)}</p>`);
  fails(checkL4(long), /^L4: press-start: 2\d\d words with no break/);
});

test('L4 passes when a pull quote breaks the same text', () => {
  const broken = good.replace('<p>THE NEXT PARAGRAPH.</p>',
    `<p>${words(120)}</p><blockquote class="pq">A quote.</blockquote><p>${words(81)}</p>`);
  assert.deepEqual(checkL4(broken), []);
});

test('L5 fails with a short text that is too long or too short', async () => {
  const para = /<p>First paragraph\.[\s\S]*?<\/p>/.exec(good)[0];
  fails(checkL5(good.replace(para, `<p>${words(230)}</p>`), allThere), /^L5: review "test-channel": the short text is 3\d\d words/);
  fails(checkL5(good.replace(para, '<p>Too short.</p>'), allThere), /^L5: review "test-channel": the short text is 1\d\d words/);
});

test('L5 and L6 say how to repair a short text: the content file, then --refresh', () => {
  const para = /<p>First paragraph\.[\s\S]*?<\/p>/.exec(good)[0];
  const hint = /Change the text above the cut mark in the content file\. Then run `npm run inject:look -- --refresh=<issue number>`\.$/;
  fails(checkL5(good.replace(para, '<p>Too short.</p>'), allThere), hint);
  const fightPara = /<article class="fight"[\s\S]*?(<p>[\s\S]*?<\/p>)/.exec(good)[1];
  fails(checkL6(good.replace(fightPara, '<p>Short.</p>'), allThere), hint);
});

test('L5 fails with a missing card file, a missing review page, a missing "Reviewed by" line', () => {
  fails(checkL5(good, { exists: (p) => !p.endsWith('cards/test-channel.png') }), /the card file public\/issues\/099\/cards\/test-channel\.png is missing/);
  fails(checkL5(good, { exists: (p) => !p.startsWith('src/content/reviews/') }), /no link to a review page that exists/);
  fails(checkL5(good.replace('Reviewed by: the C+W desk', 'Reviewed by: nobody'), allThere), /the line "Reviewed by: the C\+W desk" is missing/);
});

test('L6 fails with an empty fight block, a wrong length, a missing fight page', () => {
  fails(checkL6(openIssue(), allThere), /^L6: the fight block "alpha-vs-beta" is empty/);
  const para = /<p>The fight starts\.[\s\S]*?<\/p>/.exec(good)[0];
  fails(checkL6(good.replace(para, '<p>Short.</p>'), allThere), /^L6: fight "alpha-vs-beta": the short text is \d\d words/);
  fails(checkL6(good, { exists: (p) => !p.startsWith('src/content/vs/') }), /no link to a fight page that exists/);
});

test('L7 fails with no coupon, and with a wrong address', () => {
  fails(checkL7(good.replace('class="coupon"', 'class="box"')), /^L7: #save-point has no coupon/);
  fails(checkL7(good.replaceAll('mailto:yob@ctrl-watch.xyz', 'mailto:yob@example.com')), /^L7:/);
});

test('L8 fails with an ad that has no label, and an interview that has no warning', () => {
  fails(checkL8(good.replace('<p class="par">PARODY AD</p>', '')), /^L8: ad 1 has no "PARODY AD" label/);
  fails(checkL8(good.replace('⚠ SATIRICAL / FICTIONAL — ', '')), /^L8: interview 1 has no fiction warning/);
});

test('L9 fails with a table that does not parse, and with no link to the live Top 50', () => {
  fails(checkL9(good.replace('<td class="rank">7</td>', '<td class="rank">77</td>')), /^L9: the ranking table does not parse/);
  fails(checkL9(good.replace('href="/top50/"', 'href="/top-50/"')), /^L9: #high-scores has no link to \/top50\//);
});

const ITEM_TEXT = '<p>THE TEXT OF THE ITEM, ABOUT 120 WORDS.</p>';
const quoted = (n) => `<p>${words(n)}</p><blockquote class="pq blue">A quote.</blockquote>`;

test('L10 fails with more than 350 words and no picture in a text section, and names the section', () => {
  // Three runs of 120 words with a quote after each: the break rule (L4) is met, the picture rule is not.
  const long = good.replace(ITEM_TEXT, quoted(120) + quoted(120) + quoted(120));
  assert.deepEqual(checkL4(long), []);
  fails(checkL10(long), /^L10: now-loading: 3\d\d words with no picture \(limit 350\)/);
});

test('L10 passes when a drawn sign stands in the same text', () => {
  const sign = '<figure class="spot sign-clock" aria-hidden="true"></figure>';
  assert.deepEqual(checkL10(good.replace(ITEM_TEXT, quoted(120) + quoted(120) + sign + quoted(120))), []);
});

test('L10 is for the eight text sections: an interview is long text too, a review has its card', () => {
  const sign = '<figure class="spot sign-clock" aria-hidden="true"></figure>';
  const question = '<p><span class="who">C+W</span>THE QUESTION.</p>';
  const answer = '<p><span class="who s">NAME</span>THE ANSWER.</p>';
  assert.ok(sectionHtml(good, 'time-capsule').includes(sign), 'the skeleton has a sign in its interview');
  // 240 words above the sign and 240 words below it: two runs. With no sign: one run.
  const long = good.replace(question, quoted(120) + quoted(120)).replace(answer, quoted(120) + quoted(120));
  assert.notEqual(long, good);
  assert.deepEqual(checkL10(long), []);
  fails(checkL10(long.replace(sign, '')), /^L10: time-capsule: \d{3} words with no picture \(limit 350\)/);
  // A review and a fight have their cards. An ad is short: the gate checks each ad, not a word count.
  assert.deepEqual(PICTURE_SECTIONS.filter((id) => ['player-profiles', 'boss-fight', 'retro-ads'].includes(id)), []);
});

test('L10 in Retro Ads: each ad shows a picture', () => {
  // The owner's list of pictures (D-051) names no price star. So each ad shows one drawn sign.
  const sign = '<figure class="spot sign-play" aria-hidden="true"></figure>';
  assert.ok(sectionHtml(good, 'retro-ads').includes(sign), 'the skeleton has a sign in its ad');
  assert.deepEqual(checkL10(good), []);
  fails(checkL10(good.replace(sign, '')), /^L10: retro-ads: ad 1 shows no picture \("THE PRODUCT NAME™"\)$/);
  // A second ad with no sign: the message names that ad. A sign in the first ad does not count for the second.
  const ad = /<article class="ad">[\s\S]*?<\/article>/.exec(good)[0];
  const second = ad.replace(sign, '').replace('THE PRODUCT NAME™', 'A SECOND PRODUCT™');
  fails(checkL10(good.replace(ad, ad + second)), /^L10: retro-ads: ad 2 shows no picture \("A SECOND PRODUCT™"\)$/);
});

test('L10 in High Scores: the notes below the chart need a sign, and the text of the chart is not counted', () => {
  const sign = '<figure class="spot sign-star" aria-hidden="true"></figure>';
  const reason = '<p>THE REASON, IN A SHORT PARAGRAPH.</p>';
  assert.ok(sectionHtml(good, 'high-scores').includes(sign), 'the skeleton has a sign in its first note');
  // The chart of the fixture has more than 350 words in its rows when each row is long: that is no fault.
  const chart = good.replace(/<td class="genre">[^<]*<\/td>/g, `<td class="genre">${words(60)}</td>`);
  assert.notEqual(chart, good);
  assert.deepEqual(checkL10(chart), []);
  // 240 words in the note, below its sign: no fault. 480 words with no sign: a fault.
  const long = good.replace(reason, quoted(120) + quoted(120));
  assert.notEqual(long, good);
  assert.deepEqual(checkL10(long), []);
  const longer = good.replace(sign, '').replace(reason, quoted(120) + quoted(120) + quoted(120) + quoted(120));
  fails(checkL10(longer), /^L10: high-scores: \d{3} words with no picture \(limit 350\)/);
});

test('L10 in Yob\'s Save Point: a reply starts with Yob\'s face, and a long reply needs a sign', () => {
  const sign = '<figure class="spot sign-mail" aria-hidden="true"></figure>';
  const letter = '<p>"THE LETTER."</p>';
  const next = '<p>THE NEXT PART OF THE REPLY.</p>';
  const rest = '<p>THE REST OF THE REPLY. <span class="yob-sign">— Yob</span></p>';
  assert.ok(sectionHtml(good, 'save-point').includes(sign), 'the skeleton has a sign in its reply');
  // 240 words in the letter and 240 words in the first part of the reply: Yob's face stands between them.
  const two = good.replace(letter, quoted(120) + quoted(120)).replace(next, quoted(120) + quoted(120));
  assert.notEqual(two, good);
  assert.deepEqual(checkL10(two), []);
  // 240 words above the sign of the reply and 240 words below it: two runs. With no sign: one run.
  const long = good.replace(next, quoted(120) + quoted(120)).replace(rest, quoted(120) + quoted(120));
  assert.deepEqual(checkL10(long), []);
  fails(checkL10(long.replace(sign, '')), /^L10: save-point: \d{3} words with no picture \(limit 350\)/);
  // A letter of 360 words has no picture in it.
  fails(checkL10(good.replace(letter, quoted(120) + quoted(120) + quoted(120))), /^L10: save-point: 3\d\d words with no picture/);
});

test('the skeleton shows a drawn sign in each of the eight text sections', () => {
  const skeleton = openIssue();
  for (const id of PICTURE_SECTIONS) {
    assert.ok(sectionHtml(skeleton, id).includes('<figure class="spot sign-'), id);
  }
  assert.equal(PICTURE_SECTIONS.length, 8);
  // And one in each ad.
  for (const ad of sectionHtml(skeleton, 'retro-ads').split('<article class="ad">').slice(1)) {
    assert.ok(ad.includes('<figure class="spot sign-'), 'an ad of the skeleton has no sign');
  }
});

test('the skeleton that the writer copies passes the checks that need no tool', () => {
  const skeleton = openIssue();
  assert.deepEqual([...checkL1(skeleton), ...checkL3(skeleton), ...checkL4(skeleton), ...checkL7(skeleton), ...checkL8(skeleton), ...checkL9(skeleton), ...checkL10(skeleton)], []);
});

// The list of rebuilt issues grows with each rebuild. So each test of the list gives its own list.
const onlyOne = { ...allThere, rebuilt: ['021'] };

test('the gate: issues.js and the file must agree on the look', () => {
  const oldIssue = { slug: '020', published: true };
  const oldFile = '<html lang="en"><head></head><body></body></html>';
  assert.deepEqual(lookProblems(oldIssue, oldFile, onlyOne), [], 'an old issue has no new-look check');
  assert.deepEqual(lookProblems(ISSUE, good, allThere), []);
  fails(lookProblems(oldIssue, good, onlyOne), /^L1: issues\.js says the old look, but the file has data-look="89"$/);
  fails(lookProblems(ISSUE, oldFile, allThere), /^L1: issues\.js says look: '89', but the file does not have data-look="89"$/);
});

test('the gate: an issue below #023 cannot be a new-look issue (D-046)', () => {
  assert.equal(LOOK89_FIRST, 23);
  fails(lookProblems({ ...ISSUE, slug: '022' }, good, allThere), /^L1: issue #022 is below #023, the first new-look issue\. #022 and lower keep the old look\.$/);
  assert.deepEqual(lookProblems({ ...ISSUE, slug: '023' }, good, allThere), []);
});

test('the gate: an old issue of the list is rebuilt in the new look, and no other old issue', () => {
  assert.deepEqual(lookProblems({ ...ISSUE, slug: '021' }, good, onlyOne), []);
  fails(lookProblems({ ...ISSUE, slug: '020' }, good, onlyOne), /^L1: issue #020 is below #023, the first new-look issue\. #022 and lower keep the old look\.$/);
  // The other way: the rebuilt issue cannot go back to the old look by a copy of an old page.
  const oldFile = '<html lang="en"><head></head><body></body></html>';
  fails(lookProblems({ slug: '021', published: true }, oldFile, onlyOne), /^L1: issue #021 is rebuilt in the new look\. Give it look: '89' in src\/data\/issues\.js\.$/);
});

// Owner decision D-057 (2026-12-25): a rebuilt old issue prints the words of its old page, so it has two
// exceptions. A new issue (#023 and later) has none of them.
const rebuiltIssue = { ...ISSUE, slug: '021' };
const newIssue = { ...ISSUE, slug: '023' };

test('the gate: a rebuilt old issue can have a short text from 60 words, and a new issue cannot (D-057)', () => {
  assert.equal(SHORT_MIN_REBUILT, 60);
  const first = /<p>First paragraph\.[\s\S]*?<\/p>/.exec(good)[0];
  const second = /<p>Second paragraph\.[\s\S]*?<\/p>/.exec(good)[0];
  const short = good.replace(first, '<p>Too short.</p>'); // 102 words
  assert.deepEqual(lookProblems(rebuiltIssue, short, onlyOne), []);
  fails(lookProblems(newIssue, short, allThere), /^L5: review "test-channel": the short text is 102 words; the gate accepts 120 to 320\./);
  const tooShort = short.replace(second, `<p>${words(40)}</p>`); // 42 words
  fails(lookProblems(rebuiltIssue, tooShort, onlyOne), /^L5: review "test-channel": the short text is 42 words; the gate accepts 60 to 320\./);
  // The fight block has the same two limits.
  const fight = /<p>The fight starts\.[\s\S]*?<\/p>/.exec(good)[0];
  const shortFight = good.replace(fight, '<p>The fight starts.</p>'); // 3 + 59 words
  assert.deepEqual(lookProblems(rebuiltIssue, shortFight, onlyOne), []);
  fails(lookProblems(newIssue, shortFight, allThere), /^L6: fight "alpha-vs-beta": the short text is 6\d words; the gate accepts 120 to 320\./);
});

test('the gate: a rebuilt old issue shows the sections that its old page has, and a new issue has all eleven (D-057)', () => {
  const without = (html, id) => html
    .replace(sectionHtml(html, id), '')
    .replace(new RegExp(`\\s*<a class="t[^"]*" role="tab" id="tab-${id}"[^>]*>[^<]*</a>`), '');
  for (const id of ['game-over', 'retro-ads', 'time-capsule', 'save-point', 'high-scores', 'boss-fight', 'player-profiles']) {
    const page = without(good, id);
    assert.equal(sectionHtml(page, id), null, `the test page has no section ${id}`);
    assert.deepEqual(lookProblems(rebuiltIssue, page, onlyOne), [], `a rebuilt old issue with no section ${id}`);
    fails(lookProblems(newIssue, page, allThere), new RegExp(`^L3: section "${id}" is missing`));
  }
  // A tab with no section is a fault, and a section with no tab is a fault.
  fails(lookProblems(rebuiltIssue, good.replace(sectionHtml(good, 'game-over'), ''), onlyOne), /^L3: the tab bar has a tab for "game-over", and the page has no such section/);
  fails(lookProblems(rebuiltIssue, good.replace('href="#cheat-codes"', 'href="#cheats"'), onlyOne), /^L3: the tab bar has no tab for "cheat-codes"/);
  // A rebuilt old issue keeps each other rule: the order, the labels of the sections that are there.
  fails(lookProblems(rebuiltIssue, good.replace(/>PARODY AD</, '>AD<'), onlyOne), /^L8: ad 1 has no "PARODY AD" label/);
  // A page with no section is no issue.
  let empty = good;
  for (const id of ['press-start', 'now-loading', 'time-capsule', 'player-profiles', 'boss-fight', 'high-scores', 'hidden-levels', 'cheat-codes', 'game-over', 'save-point', 'retro-ads']) empty = without(empty, id);
  fails(lookProblems(rebuiltIssue, empty, onlyOne), /^L3: the page has no section/);
});

test('the list of rebuilt issues: old issues only, each one time, in order, with #021', () => {
  assert.ok(LOOK89_REBUILT.includes('021'), 'issue #021 was the first rebuilt issue');
  for (const slug of LOOK89_REBUILT) {
    assert.match(slug, /^\d{3}$/, `"${slug}" is an issue number of three digits`);
    assert.ok(Number(slug) < LOOK89_FIRST, `#${slug} is below #0${LOOK89_FIRST}: an issue from #0${LOOK89_FIRST} on needs no entry`);
  }
  assert.deepEqual(LOOK89_REBUILT, [...new Set(LOOK89_REBUILT)].sort(), 'each issue one time, the lowest number first');
});

test('the gate: an issue from #023 on cannot be an old-look issue (D-046)', () => {
  const oldFile = '<html lang="en"><head></head><body></body></html>';
  fails(lookProblems({ slug: '023', published: true }, oldFile, allThere), /^L1: issue #023 is a new-look issue \(#023 and later\)\. Give it look: '89' in src\/data\/issues\.js, and build its page from the skeleton, as \.claude\/skill\/ctrlwatch-html-generation\/SKILL\.md says\.$/);
  assert.deepEqual(lookProblems({ slug: '022', published: true }, oldFile, allThere), [], '#022 keeps the old look');
});

// The sample page of the new look (design section 7.7): it passes the gate
// checks, it is not indexed, and its words are the words of issue #021.
// TEMPORARY: delete this file with the sample page after issue #023 is live.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { checkLook89 } from '../scripts/lib/look89-checks.mjs';
import { SECTIONS, SIGNS, PICTURE_SECTIONS, sectionHtml } from '../scripts/lib/look89.mjs';
import { textRuns, pictureRuns, wordCount } from '../scripts/lib/look89-text.mjs';

const sample = readFileSync('public/look89/sample/index.html', 'utf8');
const issue021 = readFileSync('public/issues/021/index.html', 'utf8');
// Text with no tags and no spaces, so that a tag inside a sentence makes no difference.
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, '');

test('the sample page passes the gate checks', () => {
  // A sample page has no og block, no seo block and no visit counter. All other checks apply.
  const notForASample = /^L2: expected exactly 1 × "(<!-- ctrlwatch:(og|seo):start -->|gc\.zgo\.at\/count\.js)", found 0$/;
  const problems = checkLook89(sample, { exists: existsSync });
  assert.deepEqual(problems.filter((p) => !notForASample.test(p)), []);
  assert.equal(problems.length, 3);
});

test('the sample page is not indexed and points at the issue', () => {
  assert.ok(sample.includes('<meta name="robots" content="noindex">'));
  assert.ok(sample.includes('<link rel="canonical" href="https://ctrl-watch.xyz/issues/021/">'));
  assert.ok(!sample.includes('goatcounter'));
});

test('the text of the sample page is text of issue #021', () => {
  const printed = plain(issue021);
  // The review section and the fight section come from the content files; the tool tests cover them.
  for (const s of SECTIONS.filter((x) => !['player-profiles', 'boss-fight'].includes(x.id))) {
    const sec = sectionHtml(sample, s.id);
    const paras = [...sec.matchAll(/<(p|blockquote|h3|h4|li)\b([^>]*)>([\s\S]*?)<\/\1>/g)]
      // Not checked: the fixed labels of the skeleton, and the price burst (its " · " is taken out).
      .filter((m) => !/class="(?:label|intro|par|lbl|send|after|stars|price|k)\b/.test(m[2]))
      .map((m) => plain(m[3].replace(/<span class="who[^"]*">[\s\S]*?<\/span>/, '')));
    assert.ok(paras.length > 0, s.id);
    for (const text of paras) {
      if (!text || /^(WritetoYob|Lettersgototheaddressbelow\.|INTHISISSUE)$/.test(text)) continue;
      assert.ok(printed.includes(text), `${s.id}: not in issue #021: "${text.slice(0, 90)}"`);
    }
  }
});

test('the sample page shows each part of the design one time or more', () => {
  // A part that the page does not show is a part that nobody saw on a phone.
  const parts = {
    'the stand-in cover': '<figure class="cover"><img src="/look89/sample/cover.jpg"',
    'the "In this issue" tiles': '<a class="tile" href="#',
    'a number box': '<aside class="box numbox">',
    'an "On the screen" box': '<aside class="box onscreen">',
    'a pull quote': '<blockquote class="pq',
    'a pull quote in the fight': '<blockquote class="pq blue">Stuff Made Here is the conscience',
    'the coupon': '<aside class="coupon">',
  };
  for (const [name, mark] of Object.entries(parts)) assert.ok(sample.includes(mark), name);
  assert.ok(existsSync('public/look89/sample/cover.jpg'));
  const box = /<aside class="box onscreen"><b>ON THE SCREEN<\/b>([\s\S]*?)<\/aside>/.exec(sample)[1];
  assert.ok(plain(issue021).includes(plain(box)), 'the words in the "On the screen" box are words of issue #021');
  // The box shows its sentence. A pull quote with the same sentence shows it a third time.
  const quotes = [...sample.matchAll(/<blockquote class="pq[^"]*">([\s\S]*?)<\/blockquote>/g)].map((m) => plain(m[1]));
  assert.deepEqual(quotes.filter((q) => plain(box).includes(q)), []);
  assert.equal(new Set(quotes).size, quotes.length, 'a pull quote is on the page two times');
  // A quote that stands right above its own sentence reads as a printing fault.
  const above = [...sample.matchAll(/<blockquote class="pq[^"]*">([\s\S]*?)<\/blockquote>\s*<p[^>]*>(?:<span class="who[^"]*">[\s\S]*?<\/span>)?\s*([\s\S]*?)<\/p>/g)]
    .filter((m) => plain(m[2]).startsWith(plain(m[1]))).map((m) => plain(m[1]));
  assert.deepEqual(above, []);
});

test('the sample page follows the picture rule: a drawn sign in each item, entry and trend, and in a long text', () => {
  // Design section 6. A text section with no card and no table shows a picture about every 250 words.
  for (const [id, kind, count] of [['now-loading', 'item', 6], ['hidden-levels', 'level', 5], ['game-over', 'trend', 5]]) {
    const cards = [...sectionHtml(sample, id).matchAll(new RegExp(`<article class="${kind}[^"]*">([\\s\\S]*?)</article>`, 'g'))].map((m) => m[1]);
    assert.equal(cards.length, count, id);
    // One sign opens each card. A card above 250 words has one more.
    for (const card of cards) assert.ok(/^(?:\s*<(?:span|p) class="(?:num|tag|badge)">[^<]*<\/(?:span|p)>)*\s*<figure class="spot sign-/.test(card), `${id}: a sign opens each ${kind}`);
  }
  // Press Start ends with the sign-off and the tiles, which show no picture: the letter has a sign near its end.
  const letter = sectionHtml(sample, 'press-start').split('<p class="sign">')[0];
  const tail = letter.slice(letter.lastIndexOf('<figure class="spot sign-')).replace(/<blockquote[\s\S]*?<\/blockquote>/g, ' ').replace(/<[^>]+>/g, ' ');
  assert.ok(wordCount(tail) <= 150, `press-start: ${wordCount(tail)} words below the last sign`);
  // High Scores: the first note below the chart has a sign. Yob's Save Point: a long reply has one, a letter has none.
  const notes = [...sectionHtml(sample, 'high-scores').matchAll(/<article class="note">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  assert.ok(notes.length >= 2 && /^\s*<figure class="spot sign-/.test(notes[0]), 'high-scores: a sign opens the first note');
  const mail = sectionHtml(sample, 'save-point');
  for (const paper of [...mail.matchAll(/<div class="paper">([\s\S]*?)<\/div>/g)].map((m) => m[1])) {
    assert.ok(!paper.includes('class="spot'), 'save-point: a letter has no sign');
  }
  for (const reply of mail.split('<div class="reply">').slice(1).map((part) => part.split('<p class="stars">')[0].split('</article>')[0])) {
    const n = wordCount(reply.replace(/<blockquote[\s\S]*?<\/blockquote>/g, ' ').replace(/<[^>]+>/g, ' '));
    const signs = (reply.match(/<figure class="spot sign-/g) ?? []).length;
    if (n > 200) assert.ok(signs >= 1, `save-point: a reply of ${n} words has no sign`);
    if (n <= 120) assert.equal(signs, 0, `save-point: a reply of ${n} words has a sign`);
  }
  // Retro Ads: each ad has one sign, before its text, and no sign two times.
  const ads = sectionHtml(sample, 'retro-ads').split('<article class="ad">').slice(1);
  const adSigns = ads.map((ad) => [...ad.matchAll(/<figure class="spot sign-([a-z]+)" aria-hidden="true"><\/figure><p>/g)].map((m) => m[1]));
  assert.ok(ads.length >= 3, `${ads.length} ads`);
  assert.deepEqual(adSigns.map((names) => names.length), ads.map(() => 1), 'one sign in each ad');
  assert.equal(new Set(adSigns.flat()).size, ads.length, 'retro-ads: one sign two times');
  assert.deepEqual(adSigns.flat().filter((name) => !SIGNS.includes(name)), [], 'retro-ads: a sign with no drawing');
  for (const id of PICTURE_SECTIONS) {
    const sec = sectionHtml(sample, id);
    const long = pictureRuns(sec).filter((r) => r.words > 320).map((r) => `${r.words}: ${r.startsWith}`);
    assert.deepEqual(long, [], id);
    const signs = [...sec.matchAll(/<figure class="spot sign-([a-z]+)" aria-hidden="true"><\/figure>/g)].map((m) => m[1]);
    assert.ok(signs.length >= 2, `${id}: ${signs.length} sign(s)`);
    assert.deepEqual(signs.filter((name) => !SIGNS.includes(name)), [], `${id}: a sign with no drawing`);
    // No sign two times in one section. In Time Capsule: not two times in one interview.
    for (const part of id === 'time-capsule' ? sec.split('<article class="interview">').slice(1) : [sec]) {
      const names = [...part.matchAll(/<figure class="spot sign-([a-z]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(names).size, names.length, `${id}: one sign two times`);
      // An interview shows the gear of its shelf in the frame: no gear below it.
      if (id === 'time-capsule') assert.ok(names.length >= 2 && !names.includes('gear'), `${id}: the signs of an interview`);
    }
  }
});

test('the sample page follows the break rule: no run of text above about 150 words', () => {
  // Design section 6. The reviews and the fight come from content files of #021, written
  // before the rule; the gate checks them (L4, L5, L6).
  for (const s of SECTIONS) {
    const sec = sectionHtml(sample, s.id);
    const limit = 160;
    const long = textRuns(sec).filter((r) => r.words > limit).map((r) => `${r.words}: ${r.startsWith}`);
    assert.deepEqual(long, [], s.id);
    const intro = plain(/<p class="intro">([\s\S]*?)<\/p>/.exec(sec)?.[1] ?? '');
    assert.ok(intro.length < 600, `${s.id}: the intro is long`);
  }
});

test('the sample page links the style file and the script as they are now', () => {
  for (const name of ['_look89.css', '_look89.js']) {
    const hash = createHash('md5').update(readFileSync(`public/issues/${name}`)).digest('hex').slice(0, 8);
    assert.ok(sample.includes(`/issues/${name}?v=${hash}`), `${name} changed. Run \`npm run look:sample\`.`);
  }
});

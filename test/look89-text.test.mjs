import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount, textRuns, longestRun, bodyWords } from '../scripts/lib/look89-text.mjs';
import { SECTIONS, sectionHtml, hasLook89Attr, isLook89 } from '../scripts/lib/look89.mjs';

const words = (n, w = 'word') => Array.from({ length: n }, () => w).join(' ');

test('wordCount counts words and does not count an entity as two', () => {
  assert.equal(wordCount('  one two   three '), 3);
  assert.equal(wordCount('Q&amp;A time'), 3);
  assert.equal(wordCount(''), 0);
});

test('paragraphs with no break between them are one run', () => {
  const runs = textRuns(`<p>${words(120)}</p><p>${words(90)}</p>`);
  assert.equal(runs.length, 1);
  assert.equal(runs[0].words, 210);
});

test('a pull quote ends the run, and its own text is not counted', () => {
  const html = `<p>${words(120)}</p><blockquote class="pq">${words(30)}</blockquote><p>${words(90)}</p>`;
  assert.deepEqual(textRuns(html).map((r) => r.words), [120, 90]);
});

test('each break of the skeleton ends a run', () => {
  const breaks = [
    '<h3>Head</h3>', '<aside class="box numbox"><p>8,000 hours</p></aside>',
    '<figure class="card"><img src="x.png" alt="a card"><figcaption>cap</figcaption></figure>',
    '<ul class="facts"><li>one</li></ul>', '<table><tr><td>1</td></tr></table>',
    '<p class="punch">Big bold line.</p>',
    '<p class="from">FROM: A reader</p>', '<a class="go" href="/top50/"><span>Go</span></a>',
  ];
  for (const b of breaks) {
    const runs = textRuns(`<p>${words(50)}</p>${b}<p>${words(60)}</p>`);
    assert.deepEqual(runs.map((r) => r.words), [50, 60], `no break at ${b}`);
  }
});

test('a speaker tag does not end a run: an interview needs a quote or a box', () => {
  // Design section 6: a break is a pull quote, a box, a picture or a heading.
  const html = `<p><span class="who">C+W</span>${words(40)}</p><p><span class="who s">NAME</span>${words(100)}</p>` +
    `<aside class="box onscreen"><b>ON THE SCREEN</b>${words(20)}</aside><p><span class="who">C+W</span>${words(30)}</p>`;
  assert.deepEqual(textRuns(html).map((r) => r.words), [142, 31]);
});

test('an inline element does not end a run', () => {
  const html = `<p>${words(50)} <em>very</em> <a href="/x/">linked</a> <span class="dir">[he nods]</span> ${words(50)}</p>`;
  assert.deepEqual(textRuns(html).map((r) => r.words), [104]);
});

test('comments, scripts and the text of a section opener are not body text', () => {
  const html = `<!-- ${words(300)} --><script>${words(300)}</script>` +
    `<header class="opener"><p class="intro">${words(40)}</p></header><p>${words(10)}</p>`;
  assert.equal(bodyWords(html), 10);
  assert.equal(longestRun(html), 10);
});

test('a run reports its first words', () => {
  assert.equal(textRuns('<p>Every maker on YouTube is afraid.</p>')[0].startsWith, 'Every maker on YouTube is afraid.');
});

test('the 11 sections have 11 different ids and stickers', () => {
  assert.equal(SECTIONS.length, 11);
  assert.equal(new Set(SECTIONS.map((s) => s.id)).size, 11);
  assert.equal(new Set(SECTIONS.map((s) => s.sticker)).size, 11);
});

test('sectionHtml returns one section, and null for a missing one', () => {
  const html = '<main><section class="sec" id="press-start"><p>a</p></section><section class="sec" id="now-loading"><p>b</p></section></main>';
  assert.equal(sectionHtml(html, 'now-loading'), '<section class="sec" id="now-loading"><p>b</p></section>');
  assert.equal(sectionHtml(html, 'retro-ads'), null);
});

test('the two marks of a new-look issue', () => {
  assert.equal(hasLook89Attr('<!DOCTYPE html>\n<html lang="en" data-look="89">'), true);
  assert.equal(hasLook89Attr('<html lang="en">'), false);
  assert.equal(isLook89({ slug: '023', look: '89' }), true);
  assert.equal(isLook89({ slug: '021' }), false);
});

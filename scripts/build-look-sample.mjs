#!/usr/bin/env node
/**
 * Build the sample page of the new look: public/look89/sample/index.html
 * (design section 7.7). It is the content of issue #021 in the skeleton.
 *
 * - The words come from public/issues/021/index.html. No word is changed.
 *   Issue #021 was written before the break rule (design section 6). So:
 *   where a run of text is above 150 words, this script adds a pull quote, a
 *   sentence of the same text; and an intro above 90 words keeps its first
 *   sentences, and the rest opens the section. In a real issue the writer
 *   picks the quotes and writes a short intro.
 * - One number box, one "On the screen" box and five "In this issue" tiles
 *   show these parts. Their words are words of issue #021 too.
 * - The drawn signs (the picture rule) are picked here, one list for each
 *   text section. In a real issue the writer picks them.
 * - The cover is the painted cover of issue #018: issue #021 has none.
 * - The four reviews and the fight come from test/fixtures/look89/ (copies of
 *   the #021 content files with a cut mark; one paragraph of 165 words is cut
 *   in two at a sentence end). The real files do not change.
 * - The page has `noindex` and a canonical link to /issues/021/.
 *
 * TEMPORARY. After issue #023 is live, delete this script, the folder
 * public/look89/, the folder test/fixtures/look89/, the test
 * test/look89-sample.test.mjs and the npm script `look:sample`.
 *
 * Run: `npm run look:sample`
 */
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import { issues } from '../src/data/issues.js';
import { MARKS, SECTIONS, SIGNS, sectionHtml } from './lib/look89.mjs';
import { wordCount } from './lib/look89-text.mjs';
import { fillIssue } from './lib/look89-fill.mjs';
import { withLook89Head } from './lib/look89-shell.mjs';
import { subscribeHtml89, trustHtml89 } from './lib/look89-blocks.mjs';
import { pageCoverJpeg } from './lib/cover-page.mjs';

const SOURCE = 'public/issues/021/index.html';
const SKELETON = '.claude/skill/ctrlwatch-html-generation/skeleton-89.html';
const FIXTURES = 'test/fixtures/look89';
const OUT = 'public/look89/sample';
const REVIEWS = ['simone-giertz', 'wintergatan', 'grandpa-amu', 'troom-troom'];
const FIGHT = 'mark-rober-vs-stuff-made-here';
const LIMIT = 150; // words in a row before this script adds a pull quote
const SMALLEST = 25; // words: the smallest part of a paragraph that this script leaves before or after a quote
const INTRO = 90; // an intro above this many words is cut: about INTRO_KEEPS words stay
const INTRO_KEEPS = 45;
const PICTURE_STEP = 250; // words in a row before this script adds a drawn sign to a long text
const REPLY_STEP = 150; // the same for a reply of Yob: it is a narrow column, so its text is long on a phone
const CLOSING = 150; // words below the last sign of Press Start before its last paragraph gets a sign
// The drawn signs, in page order. Now Loading, Hidden Levels and Game Over: one for each item, entry and trend,
// and one more in an entry above PICTURE_STEP words. Press Start, Cheat Codes and each interview: one for each
// PICTURE_STEP words. Time Capsule has one line for each interview: no sign two times in one interview.
// Press Start: one more beside the last paragraph when the text below the last sign is above CLOSING words.
// High Scores: the first note below the chart, and then one for each PICTURE_STEP words of the notes.
// Yob's Save Point: one near the middle of a reply above REPLY_STEP words, and one in a long notice.
const SIGNS_OF = {
  'press-start': ['hammer', 'book', 'camera'],
  'now-loading': ['chart', 'warning', 'clock', 'cash', 'robot', 'mail'],
  'time-capsule': [
    'heart', 'book', 'star', 'warning', 'cash', 'hammer',
    'eye', 'clock', 'warning', 'cash', 'hammer', 'star',
    'camera', 'key', 'bolt', 'eye', 'cash',
    'play', 'clock', 'camera', 'chart', 'heart',
    'hammer', 'camera', 'flask', 'chat', 'clock', 'star',
  ],
  'high-scores': ['star', 'clock'],
  'hidden-levels': ['gear', 'clock', 'screen', 'hammer', 'chat', 'bolt'],
  'cheat-codes': ['eye', 'cash', 'camera', 'chart', 'robot', 'key'],
  'game-over': ['bolt', 'clock', 'camera', 'hammer', 'skull'],
  'save-point': ['mail', 'gear', 'star', 'column', 'heart', 'hammer', 'eye', 'chat'],
  'retro-ads': ['clock', 'hammer', 'bolt', 'eye'], // one for each ad, before its text
};
// The number box and the "On the screen" box. Each text is a text of issue #021 (the script checks it).
const NUMBER = { n: '8,000', what: 'qualified public watch hours in the trailing year' };
const ON_SCREEN = 'Two thousand steel marbles, lifted and dropped onto instruments by hand-cranked wooden gears. It plays a song.';
const COVER = '<figure class="cover"><img src="/look89/sample/cover.jpg" width="720" height="960" alt="The painted cover of CTRL+WATCH issue #018"><figcaption>Stand-in: the painted cover of issue #018. Issue #021 has no painted cover.</figcaption></figure>';
const YOB_SAMPLE = "This is a sample page. In a real issue, Yob's second opinion goes here.";

// ---------- small html helpers ----------

/** The elements `<tag class="… cls …">` of `html`, each with its inner html. Nesting is handled. */
function elements(html, tag, cls) {
  const out = [];
  const open = new RegExp(`<${tag}\\b([^>]*)>`, 'g');
  let m;
  while ((m = open.exec(html))) {
    const classes = (/class="([^"]*)"/.exec(m[1])?.[1] ?? '').split(/\s+/);
    if (cls && !classes.includes(cls)) continue;
    const any = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
    any.lastIndex = open.lastIndex;
    let depth = 1;
    let c;
    while (depth && (c = any.exec(html))) depth += c[1] ? -1 : 1;
    const end = c ? c.index : html.length;
    out.push({ classes, inner: html.slice(open.lastIndex, end).trim() });
    open.lastIndex = c ? any.lastIndex : html.length;
  }
  return out;
}
const one = (html, tag, cls) => elements(html, tag, cls)[0]?.inner ?? '';

/** The top-level p, div, h3, h4 and ul elements of `html`, in order. */
function children(html) {
  const out = [];
  const re = /<(p|div|h3|h4|ul)\b([^>]*)>/g;
  let m;
  while ((m = re.exec(html))) {
    const tag = m[1];
    const any = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
    any.lastIndex = re.lastIndex;
    let depth = 1;
    let c;
    while (depth && (c = any.exec(html))) depth += c[1] ? -1 : 1;
    const end = c ? c.index : html.length;
    out.push({ tag, attrs: m[2], classes: (/class="([^"]*)"/.exec(m[2])?.[1] ?? '').split(/\s+/), inner: html.slice(re.lastIndex, end).trim() });
    re.lastIndex = c ? any.lastIndex : html.length;
  }
  return out;
}

/** The next drawn sign of a section. */
function spot(id) {
  const name = SIGNS_OF[id].shift();
  if (!SIGNS.includes(name)) throw new Error(`${id}: no sign is left in SIGNS_OF, or "${name}" has no drawing`);
  return `<figure class="spot sign-${name}" aria-hidden="true"></figure>`;
}

const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const words = (html) => wordCount(text(html));
const noStyle = (html) => html.replace(/ style="[^"]*"/g, '');

/** The places in `inner` where a sentence ends, outside any inline element. */
function sentenceEnds(inner) {
  const ends = [];
  let depth = 0;
  const re = /<(\/?)([a-zA-Z0-9]+)[^>]*>|([^<]+)/g;
  let m;
  while ((m = re.exec(inner))) {
    if (m[3] === undefined) {
      if (m[2].toLowerCase() !== 'br') depth += m[1] ? -1 : 1;
      continue;
    }
    if (depth !== 0) continue;
    const end = /[.!?]["”’)\]]*\s+(?=["“‘[(]?[A-Z0-9])/g;
    let e;
    while ((e = end.exec(m[3]))) ends.push(m.index + e.index + e[0].length);
  }
  return ends;
}

/** `inner` cut into pieces of at most about `limit` words, at sentence ends. */
function pieces(inner, limit = LIMIT) {
  const total = words(inner);
  if (total <= limit) return [inner];
  const target = total / Math.ceil(total / limit);
  const out = [];
  let from = 0;
  let lastEnd = 0;
  for (const end of sentenceEnds(inner)) {
    if (words(inner.slice(from, end)) > target && lastEnd > from) {
      out.push(inner.slice(from, lastEnd).trim());
      from = lastEnd;
    }
    lastEnd = end;
  }
  if (words(inner.slice(from)) > limit && lastEnd > from) {
    out.push(inner.slice(from, lastEnd).trim());
    from = lastEnd;
  }
  out.push(inner.slice(from).trim());
  return out.filter(Boolean);
}

/**
 * The sentences of `inner` that can stand as a pull quote: 8 to 40 words, a
 * whole sentence. A stage direction is not a word of the speaker: the text is
 * cut at each direction, and only a whole sentence of a part is used.
 * `first` and `last` say that the sentence opens or closes the text.
 */
function quotable(inner) {
  const clean = inner.replace(/<span class="(?:who|who s|yob-sign)">[\s\S]*?<\/span>/g, '').trim();
  const all = [];
  for (const part of clean.split(/<span class="dir">[\s\S]*?<\/span>/)) {
    let from = 0;
    for (const end of [...sentenceEnds(part), part.length]) {
      const sentence = text(part.slice(from, end));
      from = end;
      if (!sentence) continue;
      const n = wordCount(sentence);
      // The "On the screen" box shows its own sentence: a quote does not show it one more time.
      const good = n >= 8 && n <= 40 && /^["“‘]?[A-Z0-9]/.test(sentence) && /[.!?]["”’]?$/.test(sentence) && !ON_SCREEN.includes(sentence);
      all.push({ sentence, good, first: all.length === 0, last: false });
    }
  }
  if (all.length) all[all.length - 1].last = true;
  return all.filter((x) => x.good && !quoted.has(x.sentence));
}
const quoted = new Set();

/**
 * The pull quote for a break above the text `next`. A quote must not stand
 * right above or right below its own sentence. So the order is: the second
 * good sentence of `next`; a sentence of `after` (the text that follows
 * `next`); a sentence of `before` (the text above the break) that does not
 * close it. Each quote is used one time.
 */
function quoteFrom(next, after = '', before = '') {
  const here = quotable(next);
  const above = quotable(before);
  const pick = here[1]
    ?? here.find((x) => !x.first)
    ?? quotable(after)[0]
    ?? above.filter((x) => !x.last).pop()
    ?? here[0]
    ?? above.pop();
  if (!pick) throw new Error(`no sentence for a pull quote near: ${text(next).slice(0, 60)}`);
  quoted.add(pick.sentence);
  return pick.sentence;
}

/**
 * A run of blocks with a pull quote wherever the text would go above LIMIT.
 * `blocks` are { inner, open } for a paragraph (`open` is its start tag, and
 * `label` is html that only its first piece gets), or { html } for a break.
 * With `signs` (a section id), a drawn sign goes before the paragraph that
 * would take the text above `step` words with no picture.
 */
function flow(blocks, quoteClass, signs = null, step = PICTURE_STEP) {
  const out = [];
  let run = 0;
  let noPicture = 0; // the words of this flow since its last picture
  let above = ''; // the text of this flow that is on the page so far
  blocks.forEach((b, at) => {
    if (b.html !== undefined) { out.push(b.html); run = 0; return; }
    const after = blocks.slice(at + 1).find((x) => x.inner !== undefined)?.inner ?? '';
    // The quote is html text of the issue with its tags taken out: it needs no escaping.
    const quote = (next) => { out.push(`<blockquote class="${quoteClass}">${quoteFrom(next, after, above)}</blockquote>`); run = 0; };
    let rest = b.inner;
    let first = true;
    const put = (piece) => {
      if (signs && noPicture > 0 && noPicture + words(piece) > step) { out.push(spot(signs)); noPicture = 0; }
      out.push(`${first ? (b.open ?? '<p>') : '<p>'}${first ? (b.label ?? '') : ''}${piece}</p>`);
      first = false;
      run += words(piece);
      noPicture += words(piece);
      above += ` ${piece}`;
    };
    if (run > 0 && run + words(rest) > LIMIT) {
      // The paragraph does not fit in the run. Its first sentences fill the run, then comes the quote.
      let cut = 0;
      for (const end of sentenceEnds(rest)) {
        if (run + words(rest.slice(0, end)) > LIMIT) break;
        cut = end;
      }
      if (cut && words(rest.slice(0, cut)) >= SMALLEST && words(rest.slice(cut)) >= SMALLEST) {
        put(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      quote(rest);
    }
    for (const piece of pieces(rest)) {
      if (run > 0 && run + words(piece) > LIMIT) quote(piece);
      put(piece);
    }
  });
  return out;
}

/**
 * Press Start ends with the sign-off and the tiles, and they show no picture.
 * So the last paragraph of the letter gets a drawn sign when the text below
 * the last sign is above CLOSING words.
 */
function closingSign(parts, id) {
  const last = parts.findLastIndex((p) => p.startsWith('<p'));
  const sign = parts.findLastIndex((p) => p.startsWith('<figure class="spot'));
  const below = parts.slice(sign + 1).filter((p) => p.startsWith('<p')).reduce((n, p) => n + words(p), 0);
  if (last < 0 || sign > last || below <= CLOSING) return parts;
  return [...parts.slice(0, last), spot(id), ...parts.slice(last)];
}

/** A long intro as [its first sentences, the rest]. A short intro as [the intro, '']. */
function splitIntro(inner) {
  if (words(inner) <= INTRO) return [inner, ''];
  let cut = 0;
  for (const end of sentenceEnds(inner)) {
    if (cut && words(inner.slice(0, end)) > INTRO_KEEPS) break;
    cut = end;
  }
  return cut ? [inner.slice(0, cut).trim(), inner.slice(cut).trim()] : [inner, ''];
}

/** Old prose (p, h3, h4, .pull-quote) as new blocks. */
function prose(html, quoteClass, { lead = false, signs = null } = {}) {
  let first = lead;
  const blocks = [];
  for (const c of children(html)) {
    if (c.tag === 'h3' || c.tag === 'h4') blocks.push({ html: `<h3>${c.inner}</h3>` });
    else if (c.classes.includes('pull-quote')) blocks.push({ html: `<blockquote class="${quoteClass}">${c.inner}</blockquote>` });
    else if (c.tag === 'p') {
      blocks.push({ inner: noStyle(c.inner), open: first ? '<p class="lead">' : '<p>' });
      first = false;
    }
  }
  return flow(blocks, quoteClass, signs);
}

// ---------- the sections ----------

const old = (await readFile(SOURCE, 'utf8')).replace(/<!--[\s\S]*?-->/g, '');
const oldSection = (id) => sectionHtml(old, id);
const header = (sec) => one(sec, 'div', 'section-header');
const introOf = (sec) => noStyle(children(header(sec)).find((c) => c.tag === 'p')?.inner ?? '');
const titleOf = (sec) => text(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(header(sec))?.[1] ?? '');

const body = {};
const intro = {};
const headline = {};
const tiles = [];
const tile = (id, name, head, line) =>
  tiles.push(`<a class="tile" href="#${id}"><span class="k">${name}</span><span class="h">${text(head)}</span><span class="d">${text(line)}</span></a>`);
/** The rest of a long intro, as the text that opens the section. */
const opening = (rest, quoteClass) => (rest ? ['<div class="cols">', ...prose(`<p>${rest}</p>`, quoteClass), '</div>'] : []);
const mustBePrinted = (words021) => {
  if (!text(old).includes(words021)) throw new Error(`Not a text of issue #021: "${words021}"`);
};

{ // Press Start
  const sec = oldSection('press-start');
  headline['press-start'] = titleOf(sec);
  const kids = children(one(sec, 'div', 'prose'));
  const sign = kids.find((c) => c.tag === 'p' && text(c.inner).startsWith('— The Editor'));
  const letter = kids.filter((c) => c !== sign && !text(c.inner).includes('PRESS START'));
  const html = letter.map((c) => (c.classes.includes('pull-quote') ? `<div class="pull-quote">${c.inner}</div>` : `<p>${c.inner}</p>`)).join('\n');
  body['press-start'] = [
    '<div class="split">', '<div class="cols">', ...closingSign(prose(html, 'pq yellow', { lead: true, signs: 'press-start' }), 'press-start'), '</div>',
    MARKS.cover[0], MARKS.cover[1], // the tool empties this block (issue #021 has no cover); the stand-in goes in after the tool
    '</div>',
    `<p class="sign">${sign.inner}</p>`,
  ];
}

{ // Now Loading
  const sec = oldSection('now-loading');
  intro['now-loading'] = introOf(sec);
  mustBePrinted(`${NUMBER.n} ${NUMBER.what}`);
  body['now-loading'] = ['<div class="news">', ...elements(sec, 'div', 'news-item').flatMap((item, i) => {
    const words021 = one(item.inner, 'p', 'news-body');
    return [
      `<article class="item"><span class="num">${i + 1}</span><span class="tag">${one(item.inner, 'div', 'news-tag').replace(/^▶\s*/, '')}</span>`,
      spot('now-loading'),
      `<h3>${one(item.inner, 'div', 'news-headline')}</h3>`, ...flow([{ inner: words021 }], 'pq blue'), '</article>',
      ...(text(words021).includes(`${NUMBER.n} ${NUMBER.what}`)
        ? [`<aside class="box numbox"><p class="k">THE NUMBER</p><p class="n">${NUMBER.n}</p><p>${NUMBER.what}</p></aside>`] : []),
    ];
  }), '</div>'];
}

{ // Time Capsule
  const sec = oldSection('time-capsule');
  const [short, rest] = splitIntro(introOf(sec));
  intro['time-capsule'] = short;
  mustBePrinted(ON_SCREEN);
  const talks = elements(sec, 'div', 'tc-interview');
  tile('time-capsule', 'Time Capsule', one(talks[0].inner, 'div', 'tc-subject'), text(one(talks[0].inner, 'div', 'tc-meta')).split(' · ').slice(0, 2).join(' · '));
  body['time-capsule'] = [...opening(rest, 'pq green'), ...talks.flatMap((talk) => {
    // A speaker tag is not a break: the turns of a talk are one run of text.
    const turns = elements(talk.inner, 'div', 'tc-exchange').map((x) => {
      const speaker = elements(x.inner, 'div', 'tc-speaker')[0];
      const line = one(x.inner, 'div', 'tc-line').replace(/<span class="tc-stage">/g, '<span class="dir">');
      const who = `<span class="who${speaker.classes.includes('tc-subj') ? ' s' : ''}">${speaker.inner}</span>`;
      return { inner: line, label: who };
    });
    // The box goes after the answer to the question that has its words.
    const shown = turns.findIndex((t) => text(t.inner).includes(ON_SCREEN));
    if (shown !== -1) turns.splice(shown + 2, 0, { html: `<aside class="box onscreen"><b>ON THE SCREEN</b>${ON_SCREEN}</aside>` });
    return [
      '<article class="interview">',
      `<aside class="warn"><p>${one(talk.inner, 'div', 'tc-disclaimer')}</p></aside>`,
      '<header class="tc-head">',
      '<figure class="portrait"><div class="frame sign-gear" aria-hidden="true"></div><figcaption>The Engineers &amp; Inventors shelf.</figcaption></figure>',
      `<div><h3 class="tc-name">${one(talk.inner, 'div', 'tc-subject')}</h3><p class="tc-meta">${one(talk.inner, 'div', 'tc-meta')}</p></div>`,
      '</header>',
      '<div class="qa cols">', ...flow(turns, 'pq green', 'time-capsule').filter(Boolean), '</div>',
      `<blockquote class="pq green final">${one(talk.inner, 'div', 'tc-final')}</blockquote>`,
      '</article>',
    ];
  })];
}

{ // Player Profiles and Boss Fight: open blocks, as the writer leaves them
  const sec = oldSection('player-profiles');
  intro['player-profiles'] = introOf(sec);
  const kickers = [...sec.matchAll(/<strong style="[^"]*">([^<]+)<\/strong>/g)].map((m) => m[1].toUpperCase());
  body['player-profiles'] = REVIEWS.map((slug, i) =>
    `<article class="profile" data-slug="${slug}" data-kicker="${kickers[i]}">\n<p class="yob-says">${YOB_SAMPLE}</p>\n</article>`);
  const fight = oldSection('boss-fight');
  intro['boss-fight'] = one(fight, 'div', 'bf-subtitle');
  body['boss-fight'] = [`<article class="fight" data-slug="${FIGHT}"></article>`];
  tile('player-profiles', 'Player Profiles', one(sec, 'span', 'channel-name'), kickers[0]);
  const [fighters, category] = text(intro['boss-fight']).split(' · ');
  tile('boss-fight', 'Boss Fight', fighters, category);
}

{ // High Scores
  const sec = oldSection('high-scores');
  intro['high-scores'] = introOf(sec);
  const notes = children(one(sec, 'div', 'prose'));
  let noPicture = Infinity; // the words of the notes since the last drawn sign: the first note has one
  body['high-scores'] = [
    /<table class="top50-table">[\s\S]*?<\/table>/.exec(sec)[0],
    '<p class="after"><a class="go" href="/top50/"><span>See the live Top 50</span><small>ctrl-watch.xyz/top50/</small></a></p>',
    '<div class="notes">',
    `<h3>${notes.find((c) => c.tag === 'h4').inner}</h3>`,
    ...notes.filter((c) => c.tag === 'p').flatMap((c) => {
      const head = /^<strong>([\s\S]*?)<\/strong>\s*/.exec(c.inner);
      const rest = c.inner.slice(head[0].length);
      const sign = noPicture + words(rest) > PICTURE_STEP;
      noPicture = sign ? words(rest) : noPicture + words(rest);
      return ['<article class="note">', ...(sign ? [spot('high-scores')] : []), `<h4>${head[1]}</h4>`, ...flow([{ inner: rest }], 'pq blue'), '</article>'];
    }),
    '</div>',
  ];
}

{ // Hidden Levels
  const sec = oldSection('hidden-levels');
  const [short, rest] = splitIntro(introOf(sec));
  intro['hidden-levels'] = short;
  body['hidden-levels'] = [...opening(rest, 'pq green'), '<div class="levels">', ...elements(sec, 'div', 'hl-card').flatMap((card) => {
    const pick = card.classes.includes('yobs-pick');
    const paras = children(card.inner).filter((c) => c.tag === 'p').map((c) => `<p>${c.inner}</p>`).join('\n');
    return [
      `<article class="level${pick ? ' pick' : ''}">`,
      ...(pick ? [`<p class="badge">${one(card.inner, 'div', 'hl-pick-badge')}</p>`] : []),
      spot('hidden-levels'),
      `<h3>${one(card.inner, 'div', 'hl-name')}</h3>`,
      `<p class="meta">${one(card.inner, 'div', 'hl-meta')}</p>`,
      `<p class="handle">${one(card.inner, 'div', 'hl-handle')}</p>`,
      ...prose(paras, 'pq green', { signs: 'hidden-levels' }),
      '</article>',
    ];
  }), '</div>'];
}

{ // Cheat Codes
  const sec = oldSection('cheat-codes');
  headline['cheat-codes'] = titleOf(sec);
  intro['cheat-codes'] = introOf(sec);
  body['cheat-codes'] = ['<div class="cols">', ...prose(one(sec, 'div', 'prose'), 'pq', { lead: true, signs: 'cheat-codes' }), '</div>'];
  tile('cheat-codes', 'Cheat Codes', headline['cheat-codes'], text(intro['cheat-codes']).split(':')[0]);
}

{ // Game Over
  const sec = oldSection('game-over');
  intro['game-over'] = introOf(sec);
  tile('game-over', 'Game Over', one(elements(sec, 'div', 'go-trend')[0].inner, 'div', 'go-title'), intro['game-over']);
  body['game-over'] = ['<div class="trends">', ...elements(sec, 'div', 'go-trend').flatMap((trend, i) => {
    const paras = children(trend.inner).filter((c) => c.tag === 'p').map((c) => `<p>${c.inner}</p>`).join('\n');
    return [
      '<article class="trend">', `<span class="num">${i + 1}</span>`, spot('game-over'), `<h3>${one(trend.inner, 'div', 'go-title')}</h3>`,
      ...prose(paras, 'pq'),
      `<blockquote class="killshot">${one(trend.inner, 'div', 'go-killshot')}</blockquote>`,
      '</article>',
    ];
  }), '</div>'];
}

{ // Yob's Save Point
  const sec = oldSection('save-point');
  const [short, rest] = splitIntro(one(sec, 'div', 'yob-text').replace(/<span style="[^"]*">([\s\S]*?)<\/span>/g, '$1'));
  intro['save-point'] = short;
  const yobOpens = rest ? ['<article class="letter">', '<div class="reply">', ...flow([{ inner: rest }], 'pq', 'save-point', REPLY_STEP), '</div>', '</article>'] : [];
  const letters = elements(sec, 'div', 'letter').flatMap((letter) => {
    const reply = one(letter.inner, 'div', 'yob-reply').replace(/<span style="[^"]*">([\s\S]*?)<\/span>/g, '$1');
    // The big lines: the first sentences of the reply, up to three, until there are 12 words.
    const ends = sentenceEnds(reply);
    let cut = ends[0] ?? reply.length;
    for (let i = 1; i < 3 && words(reply.slice(0, cut)) < 12 && ends[i]; i++) cut = ends[i];
    const rating = one(letter.inner, 'span', 'star-rating');
    const empty = text(one(rating, 'span', 'star-empty')).length;
    const full = text(rating).length - empty;
    return [
      '<article class="letter">',
      `<p class="from">${one(letter.inner, 'div', 'letter-from')}</p>`,
      '<div class="paper">', ...flow([{ inner: one(letter.inner, 'div', 'letter-body') }], 'pq'), '</div>',
      '<div class="reply">',
      `<p class="punch">${reply.slice(0, cut).trim()}</p>`,
      ...flow([{ inner: reply.slice(cut).trim() }], 'pq', 'save-point', REPLY_STEP),
      `<p class="stars"><span class="s5">${'★'.repeat(full)}<i>${'★'.repeat(empty)}</i></span><span class="tagl">${one(letter.inner, 'span', 'verdict-tag')}</span></p>`,
      '</div>',
      '</article>',
    ];
  });
  const announce = one(sec, 'div', 'yob-announce');
  const announceParas = children(announce).filter((c) => c.tag === 'p').map((c) => `<p>${noStyle(c.inner)}</p>`).join('\n');
  body['save-point'] = [
    '<div class="letters">', '<div class="mail">', ...yobOpens, ...letters,
    '<div class="notice">', `<h3>${text(/<h4>([\s\S]*?)<\/h4>/.exec(announce)[1]).replace(/▌/g, '').trim()}</h3>`, ...prose(announceParas, 'pq', { signs: 'save-point' }), '</div>',
    '</div>',
    '<aside class="coupon">', '<h3>Write to Yob</h3>', '<p>Letters go to the address below.</p>',
    '<a class="addr" href="mailto:yob@ctrl-watch.xyz">yob@ctrl-watch.xyz</a>',
    '<p class="lbl">Dear Yob, you are wrong about</p><div class="line"></div><div class="line"></div>',
    '<p class="lbl">Review this channel next</p><div class="line"></div>',
    '<p class="send"><a class="go" href="mailto:yob@ctrl-watch.xyz"><span>Send it</span></a></p>',
    '</aside>', '</div>',
  ];
}

{ // Retro Ads
  const sec = oldSection('retro-ads');
  intro['retro-ads'] = introOf(sec);
  body['retro-ads'] = ['<div class="ads">', ...elements(sec, 'div', 'ad-box').flatMap((ad) => {
    const cta = one(ad.inner, 'div', 'ad-cta');
    const price = /^(£[\d.,]+)\s*(?:·\s*)?([\s\S]*)$/.exec(cta) ?? [null, cta, ''];
    return [
      '<article class="ad">', '<p class="par">PARODY AD</p>', '<div>',
      `<h3>${one(ad.inner, 'div', 'ad-name')}</h3>`, `<p class="tagline">${one(ad.inner, 'div', 'ad-tagline')}</p>`,
      spot('retro-ads') + `<p>${one(ad.inner, 'p', 'ad-body')}</p>`,
      `<ul>${elements(ad.inner, 'li').map((li) => `<li>${li.inner}</li>`).join('')}</ul>`,
      `<p class="fine">${one(ad.inner, 'p', 'ad-fineprint')}</p>`,
      '</div>',
      `<div class="price-wrap sh"><p class="price star-16"><b>${price[1]}</b><small>${price[2]}</small></p></div>`,
      '</article>',
    ];
  }), '</div>'];
}

for (const [id, left] of Object.entries(SIGNS_OF)) {
  if (left.length) throw new Error(`${id}: ${left.length} sign(s) of SIGNS_OF are not used: ${left.join(', ')}`);
}

// The "In this issue" tiles close Press Start, as in the skeleton.
body['press-start'].push('<nav class="inside" aria-label="In this issue">', '<h3>IN THIS ISSUE</h3>', '<div class="tiles">', ...tiles, '</div>', '</nav>');

// ---------- the page ----------

const issue = issues.find((i) => i.slug === '021');
let page = await readFile(SKELETON, 'utf8');

for (const s of SECTIONS) {
  const sec = sectionHtml(page, s.id);
  const headEnd = sec.indexOf('</header>') + '</header>'.length;
  let opener = sec.slice(0, headEnd);
  if (headline[s.id]) opener = opener.replace(/<h2 class="headline">[\s\S]*?<\/h2>/, `<h2 class="headline">${headline[s.id]}</h2>`);
  opener = opener.replace(/\s*<p class="intro">[\s\S]*?<\/p>/, intro[s.id] ? `\n    <p class="intro">${intro[s.id]}</p>` : '');
  page = page.replace(sec, `${opener}\n${body[s.id].join('\n')}\n</section>`);
}

page = page
  .replace(/<!--(?! ctrlwatch:)[\s\S]*?-->\n?/g, '') // the notes for the writer
  .replace(/<script data-goatcounter[\s\S]*?<\/script>\n/, '') // a sample page is not counted
  .replace(/<title>[\s\S]*?<\/title>/, '<title>CTRL+WATCH — sample of the new look (issue #021)</title>\n<meta name="robots" content="noindex">\n<link rel="canonical" href="https://ctrl-watch.xyz/issues/021/">')
  .replace('Issue #NNN<span class="long"> · £4.99 / $6.25 · MONTH YEAR</span>', `Issue ${issue.number}<span class="long"> · £4.99 / $6.25 · ${issue.date}</span>`)
  .replace('<p class="strap">THE THEME ISSUE</p>', `<p class="strap">${issue.title}</p>`)
  .replace('<p class="copy">© CTRL+WATCH YEAR — Issue #NNN — THE THEME ISSUE</p>',
    `<p class="copy">© CTRL+WATCH 2026 — Issue ${issue.number} — ${issue.title}. This is a sample page of the new look. The issue is at <a href="/issues/021/">/issues/021/</a>.</p>`);

const load = async (dir, slug) => {
  const file = `${FIXTURES}/${dir}/${slug}.md`;
  if (!existsSync(file)) return null;
  const { data, content } = matter(await readFile(file, 'utf8'));
  return { data, body: content };
};
const filled = await fillIssue(page, issue, {
  loadReview: (slug) => load('reviews', slug),
  loadFight: (slug) => load('vs', slug),
  hasCard: (slug) => existsSync(`public/cards/${slug}.png`),
  cardBase: '/look89/sample/cards/',
});
if (filled.problems.length) {
  for (const p of filled.problems) console.error(`✖ ${p}`);
  process.exit(1);
}

const hash = async (name) => createHash('md5').update(await readFile(`public/issues/${name}`)).digest('hex').slice(0, 8);
const emptyCover = `${MARKS.cover[0]}\n${MARKS.cover[1]}`;
if (!filled.html.includes(emptyCover)) throw new Error('The cover block of the sample is not empty after the fill.');
page = withLook89Head(filled.html.replace(emptyCover, `${MARKS.cover[0]}\n${COVER}\n${MARKS.cover[1]}`), await hash('_look89.css'), await hash('_look89.js'))
  .replace('<footer class="foot">', `<!-- ctrlwatch:subscribe:start -->\n${subscribeHtml89()}\n<!-- ctrlwatch:subscribe:end -->\n<footer class="foot">`)
  .replace('</footer>', `<!-- ctrlwatch:trust:start -->\n${trustHtml89('Fiction. The dead did not sit for interviews.')}\n<!-- ctrlwatch:trust:end -->\n</footer>`);

await mkdir(`${OUT}/cards`, { recursive: true });
for (const slug of filled.cards) await copyFile(`public/cards/${slug}.png`, `${OUT}/cards/${slug}.png`);
await writeFile(`${OUT}/cover.jpg`, await pageCoverJpeg(await readFile('public/covers/018-splash.png')));
await writeFile(`${OUT}/index.html`, page);
console.log(`+ ${OUT}/index.html (${Math.round(page.length / 1024)}KB, ${filled.cards.length} cards)`);

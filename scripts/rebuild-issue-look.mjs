#!/usr/bin/env node
/**
 * Rebuild the page of an old issue in the new look ("Loud 1989").
 * It is the tool that rebuilt issue #021, made general for the issues with
 * the page build of #014 to #021. An older page build is turned into that
 * build first (scripts/lib/rebuild-old-builds.mjs: the panel build of #013, the
 * card build of #012, the block build of #007).
 *
 *   node scripts/rebuild-issue-look.mjs 020
 *   node scripts/rebuild-issue-look.mjs 020 --out=/tmp/x     write to another folder
 *
 * - The words come from the old page, read from git: the commit `source` of
 *   scripts/rebuild/NNN.json. No word is changed and no sentence is written.
 *   An old issue was written before the break rule. So: where a run of text is
 *   above 150 words, this tool adds a pull quote, a sentence of the same text;
 *   and an intro above 90 words keeps its first sentences, and the rest opens
 *   the section.
 * - The drawn signs (the picture rule): the tool takes the sign whose words
 *   fit the text below it. A list in the file of the issue wins (`signs`).
 * - The page is written as a writer leaves a new-look page: open review
 *   blocks, an open fight block, an empty cover block. The tools of
 *   `npm run ship:issue` fill the rest.
 * - The file of the issue, scripts/rebuild/NNN.json:
 *     source    the commit that holds the old page (needed)
 *     shelf     { "sign", "name" }: the Time Capsule shelf of the issue, or
 *     shelves   one { "sign", "name" } for each interview, in page order (one of the two is needed)
 *     number    { "n", "what" }: the number box of Now Loading (words of the issue)
 *     onScreen  the "On the screen" box of Time Capsule (a sentence of an interview)
 *     tiles     { "<section id>": { "h", "d" } }: other words for a tile (words of the issue)
 *     signs     { "<section id>": [ … ] }: the drawn signs of a section, in page order
 *     yobSays   { "<review slug>": "…" }: Yob's second opinions. The one new text. Not needed.
 *
 * Then: the inject tools, `npm run verify`, and `node scripts/check-rebuild.mjs NNN`.
 * The recipe: docs/superpowers/plans/2026-12-25-old-issues-new-look.md
 */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { issues } from '../src/data/issues.js';
import { MARKS, SECTIONS, SIGNS, sectionHtml } from './lib/look89.mjs';
import { wordCount } from './lib/look89-text.mjs';
import { signFor, SHELF_SIGNS } from './lib/rebuild-signs.mjs';
import { isBlockBuild, isCardBuild, isPanelBuild, toSectionBuild } from './lib/rebuild-old-builds.mjs';
import { secondReviewsOf } from './lib/rebuild-reviews.mjs';

const slug = process.argv.slice(2).find((a) => /^\d{3}$/.test(a));
if (!slug) { console.error('Give the number of the issue: node scripts/rebuild-issue-look.mjs 020'); process.exit(1); }
const issue = issues.find((i) => i.slug === slug);
if (!issue) { console.error(`No issue ${slug} in src/data/issues.js.`); process.exit(1); }
const CONFIG = `scripts/rebuild/${slug}.json`;
if (!existsSync(CONFIG)) { console.error(`No file ${CONFIG}. It names the commit of the old page and the Time Capsule shelf.`); process.exit(1); }
const cfg = JSON.parse(await readFile(CONFIG, 'utf8'));
if (!cfg.source) throw new Error(`${CONFIG}: no "source" (the commit that holds the old page)`);

const SOURCE = `${cfg.source}:public/issues/${slug}/index.html`; // the old page, in git
const SKELETON = '.claude/skill/ctrlwatch-html-generation/skeleton-89.html';
const OUT = process.argv.find((a) => a.startsWith('--out='))?.split('=')[1] ?? `public/issues/${slug}`;
const LIMIT = 150; // words in a row before this tool adds a pull quote
const SMALLEST = 25; // words: the smallest part of a paragraph that this tool leaves before or after a quote
const INTRO = 90; // an intro above this many words is cut: about INTRO_KEEPS words stay
const INTRO_KEEPS = 45;
const PICTURE_STEP = 250; // words in a row before this tool adds a drawn sign to a long text
const REPLY_STEP = 150; // the same for a reply of Yob: it is a narrow column, so its text is long on a phone
const CLOSING = 150; // words below the last sign of Press Start before its last paragraph gets a sign
// On a phone a pull quote is as tall as about this many words of text, and a subhead as about that many.
// The tool counts them when it picks the place of a sign by itself (owner decision D-050: about one and a
// half screens with no picture). With a list of signs in the file of the issue the count is the old one.
const QUOTE_WORDS = 55;
const SUBHEAD_WORDS = 15;
const TILE_HEAD = 10; // the most words of the big line of a tile
const TILE_LINE = 20; // the most words of the small line of a tile
// The drawn signs. Now Loading, Hidden Levels and Game Over: one for each item, entry and trend, and one more
// in an entry above PICTURE_STEP words. Press Start, Cheat Codes and each interview: one for each PICTURE_STEP
// words. Press Start: one more beside the last paragraph when the text below the last sign is above CLOSING
// words. High Scores: the first note below the chart, and then one for each PICTURE_STEP words of the notes.
// Yob's Save Point: one near the middle of a reply above REPLY_STEP words, and one in a long notice.
// A sign appears one time in a section; in Time Capsule, one time in an interview.
const SIGNS_OF = cfg.signs ?? {};
const NUMBER = cfg.number ?? null;
const ON_SCREEN = cfg.onScreen ?? null;
const YOB_SAYS = cfg.yobSays ?? {};

/** The review files and the fight file of the issue: `originatingIssue: "#NNN"`. With `mine` false: each other file. */
async function contentOf(dir, mine = true) {
  const out = [];
  for (const name of (await readdir(`src/content/${dir}`)).filter((n) => n.endsWith('.md')).sort()) {
    const { data } = matter(await readFile(`src/content/${dir}/${name}`, 'utf8'));
    if ((data.originatingIssue === issue.number) === mine) out.push({ slug: name.replace(/\.md$/, ''), data });
  }
  return out;
}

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

/**
 * The next drawn sign of a section. With a list in the file of the issue, the
 * next sign of the list. With no list, the sign that fits `hint`, the text
 * below the sign, and that this part of the page has not shown yet.
 */
const shown = {}; // section id (for Time Capsule: one entry for each interview) -> the signs on the page so far
let scope = null; // the interview that is written now
function spot(id, hint = '') {
  let name;
  if (SIGNS_OF[id]) {
    name = SIGNS_OF[id].shift();
    if (!SIGNS.includes(name)) throw new Error(`${id}: no sign is left in "signs" of ${CONFIG}, or "${name}" has no drawing`);
  } else {
    const used = (shown[scope ?? id] ??= new Set());
    name = signFor(text(hint), used);
    used.add(name);
  }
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
      const good = n >= 8 && n <= 40 && /^["“‘]?[A-Z0-9]/.test(sentence) && /[.!?]["”’]?$/.test(sentence) && !(ON_SCREEN ?? '').includes(sentence);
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
function flow(blocks, quoteClass, signs = null, step = PICTURE_STEP, start = 0) {
  const out = [];
  const tall = Boolean(signs) && !SIGNS_OF[signs]; // the tool picks the signs: count the height of a quote and a subhead
  let run = 0;
  let noPicture = tall ? start : 0; // the words of this flow since its last picture
  let above = ''; // the text of this flow that is on the page so far
  blocks.forEach((b, at) => {
    if (b.html !== undefined) {
      out.push(b.html);
      run = 0;
      if (tall && noPicture > 0) noPicture += b.html.startsWith('<blockquote') ? QUOTE_WORDS : SUBHEAD_WORDS;
      return;
    }
    const after = blocks.slice(at + 1).find((x) => x.inner !== undefined)?.inner ?? '';
    // The quote is html text of the issue with its tags taken out: it needs no escaping.
    const quote = (next) => {
      out.push(`<blockquote class="${quoteClass}">${quoteFrom(next, after, above)}</blockquote>`);
      run = 0;
      if (tall) noPicture += QUOTE_WORDS;
    };
    let rest = b.inner;
    let first = true;
    const put = (piece) => {
      if (signs && noPicture > 0 && noPicture + words(piece) > step) { out.push(spot(signs, piece)); noPicture = 0; }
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
  return [...parts.slice(0, last), spot(id, parts[last]), ...parts.slice(last)];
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
function prose(html, quoteClass, { lead = false, signs = null, start = 0 } = {}) {
  let first = lead;
  const blocks = [];
  for (const c of children(html)) {
    if (c.tag === 'h3' || c.tag === 'h4') blocks.push({ html: `<h3>${c.inner}</h3>` });
    else if (c.classes.includes('pull-quote')) blocks.push({ html: `<blockquote class="${quoteClass}">${c.inner}</blockquote>` });
    else if (c.classes.includes('cc-tip')) {
      // A tip box of the panel build (issue #013): its label and its text, in a box.
      const paras = children(c.inner).filter((x) => x.tag === 'p').map((x) => `<p>${noStyle(x.inner)}</p>`).join('');
      blocks.push({ html: `<aside class="box tip"><b>${one(c.inner, 'div', 'cc-tip-num')}</b>${paras}</aside>` });
    } else if (c.tag === 'p') {
      blocks.push({ inner: noStyle(c.inner), open: first ? '<p class="lead">' : '<p>' });
      first = false;
    }
  }
  return flow(blocks, quoteClass, signs, PICTURE_STEP, start);
}

// ---------- the sections ----------

const printed = execFileSync('git', ['show', SOURCE], { encoding: 'utf8', maxBuffer: 1e8 });
// The panel build (issue #013): the line under the name of each part is the intro of the new section.
// The card build (issue #012) has the line under the name of a part too, and a headline of its own in each part.
const CARD_BUILD = isCardBuild(printed);
// The block build (issue #007) has the line under the name of a part, and no headline but in the special feature.
const PANEL_BUILD = isPanelBuild(printed) || CARD_BUILD || isBlockBuild(printed);
const old = toSectionBuild(printed).replace(/<!--[\s\S]*?-->/g, '');
// Issues #014 to #016 name the letters section "yobs-save-point".
const oldSection = (id) => {
  const sec = sectionHtml(old, id) ?? (id === 'save-point' ? sectionHtml(old, 'yobs-save-point') : null);
  if (!sec) throw new Error(`the old page of #${slug} has no section "${id}"`);
  return sec;
};
const header = (sec) => one(sec, 'div', 'section-header');
const headerParas = (sec) => children(header(sec)).filter((c) => c.tag === 'p').map((c) => noStyle(c.inner));
const isCorrection = (para) => /^(?:<strong>)?\s*Correction\b/.test(para);
const introOf = (sec) => headerParas(sec).find((para) => !isCorrection(para)) ?? '';
/** The old sections that have no intro paragraph in the header: their opening words come from the body. */
const NO_HEADER_INTRO = new Set(['press-start', 'boss-fight', 'save-point']);
/**
 * The correction notes of a section. A fact-check wrote them into the header of
 * the old section. Each one stays, in a box at the top of the new section.
 * A header paragraph that is no intro and no correction note stops the tool:
 * no text of the old page is left out without a word.
 */
function correctionsOf(id, sec) {
  const paras = headerParas(sec);
  const others = paras.filter((para) => !isCorrection(para));
  if (others.length > (NO_HEADER_INTRO.has(id) && !PANEL_BUILD ? 0 : 1)) {
    throw new Error(`${id}: the header of the old section has a paragraph that is no intro and no correction note: "${text(others.at(-1)).slice(0, 80)}…". Give it a place in the tool.`);
  }
  const notes = paras.filter(isCorrection);
  return notes.length ? ['<aside class="correction">', ...notes.map((note) => `<p>${note}</p>`), '</aside>'] : [];
}
const titleOf = (sec) => text(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(header(sec))?.[1] ?? '');

const body = {};
const intro = {};
const headline = {};
let burst = ''; // the number that the masthead shouts: the count of reviews of the issue
const tiles = [];
/** One "In this issue" tile. The file of the issue can give other words; each text is a text of the issue. */
const tile = (id, name, head, line) => {
  const own = cfg.tiles?.[id] ?? {};
  const h = own.h ?? text(head);
  // A long line keeps its first sentence: a tile has room for one short line.
  const whole = text(line);
  const d = own.d ?? (wordCount(whole) > TILE_LINE ? (/^.*?[.!?](?=\s|$)/.exec(whole)?.[0] ?? whole) : whole);
  for (const [key, issueText] of Object.entries(own)) if (key === 'h' || key === 'd') mustBePrinted(issueText);
  if (wordCount(h) > TILE_HEAD) throw new Error(`the tile of ${id}: the big line is ${wordCount(h)} words ("${h}"). Give "tiles": { "${id}": { "h": "…" } } in ${CONFIG}: up to ${TILE_HEAD} words of the issue.`);
  if (wordCount(d) > TILE_LINE) throw new Error(`the tile of ${id}: the small line is ${wordCount(d)} words ("${d}"). Give "tiles": { "${id}": { "d": "…" } } in ${CONFIG}: up to ${TILE_LINE} words of the issue.`);
  tiles.push(`<a class="tile" href="#${id}"><span class="k">${name}</span><span class="h">${h}</span><span class="d">${d}</span></a>`);
};
/** The rest of a long intro, as the text that opens the section. More than one text: one paragraph each. */
const opening = (rest, quoteClass) => {
  const paras = [rest].flat().filter(Boolean);
  return paras.length ? ['<div class="cols">', ...prose(paras.map((para) => `<p>${para}</p>`).join('\n'), quoteClass), '</div>'] : [];
};
/** The italic paragraph under the head of a part of the panel build: it opens the section. */
const ledeOf = (sec) => noStyle(one(sec, 'p', 'old-lede'));
const oldText = text(old);
function mustBePrinted(issueText) {
  if (!oldText.includes(text(issueText))) throw new Error(`Not a text of issue #${slug}: "${issueText}"`);
}

{ // Press Start
  const sec = oldSection('press-start');
  headline['press-start'] = titleOf(sec);
  if (PANEL_BUILD) intro['press-start'] = introOf(sec);
  const kids = children(one(sec, 'div', 'prose'));
  // The sign-off of the block build (issue #007) is three lines with styles: "Press Start, / The Editor / the month".
  const oldSign = kids.find((c) => c.tag === 'p' && c.classes.includes('old-sign'));
  const sign = kids.find((c) => c.tag === 'p' && text(c.inner).startsWith('— The Editor')) ?? oldSign;
  const letter = kids.filter((c) => c !== sign && !text(c.inner).includes('PRESS START'));
  const html = letter.map((c) => (c.classes.includes('pull-quote') ? `<div class="pull-quote">${c.inner}</div>` : `<p>${c.inner}</p>`)).join('\n');
  body['press-start'] = [
    '<div class="split">', '<div class="cols">', ...closingSign(prose(html, 'pq yellow', { lead: true, signs: 'press-start' }), 'press-start'), '</div>',
    MARKS.cover[0], MARKS.cover[1], // the tool `inject:look` fills this block when the issue has a painted cover
    '</div>',
    `<p class="sign">${sign === oldSign ? noStyle(sign.inner) : sign.inner}</p>`,
  ];
}

{ // Now Loading
  const sec = oldSection('now-loading');
  intro['now-loading'] = introOf(sec);
  if (NUMBER) mustBePrinted(`${NUMBER.n} ${NUMBER.what}`);
  body['now-loading'] = ['<div class="news">', ...elements(sec, 'div', 'news-item').flatMap((item, i) => {
    const issueText = one(item.inner, 'p', 'news-body');
    return [
      // An item of the card build (issue #012) has no tag.
      `<article class="item"><span class="num">${i + 1}</span>${one(item.inner, 'div', 'news-tag') ? `<span class="tag">${one(item.inner, 'div', 'news-tag').replace(/^▶\s*/, '')}</span>` : ''}`,
      spot('now-loading', one(item.inner, 'div', 'news-headline') + ' ' + issueText),
      `<h3>${one(item.inner, 'div', 'news-headline')}</h3>`, ...flow([{ inner: issueText }], 'pq blue'), '</article>',
      ...(NUMBER && text(issueText).includes(`${NUMBER.n} ${NUMBER.what}`)
        ? [`<aside class="box numbox"><p class="k">THE NUMBER</p><p class="n">${NUMBER.n}</p><p>${NUMBER.what}</p></aside>`] : []),
    ];
  }), '</div>'];
}

{ // Time Capsule
  const sec = oldSection('time-capsule');
  const [short, rest] = splitIntro(introOf(sec));
  intro['time-capsule'] = short;
  const capsuleLede = ledeOf(sec);
  if (ON_SCREEN) mustBePrinted(ON_SCREEN);
  const talks = elements(sec, 'div', 'tc-interview');
  const shelves = cfg.shelves ?? talks.map(() => cfg.shelf);
  if (shelves.length !== talks.length || shelves.some((x) => !x?.name || !SHELF_SIGNS.includes(x.sign))) {
    throw new Error(`${CONFIG}: give "shelf": { "sign", "name" }, or "shelves" with one for each of the ${talks.length} interviews. A shelf sign is one of: ${SHELF_SIGNS.join(', ')}.`);
  }
  tile('time-capsule', 'Time Capsule', one(talks[0].inner, 'div', 'tc-subject'), text(one(talks[0].inner, 'div', 'tc-meta')).split(' · ').slice(0, 2).join(' · '));
  body['time-capsule'] = [...opening([rest, capsuleLede], 'pq green'), ...talks.flatMap((talk, at) => {
    scope = `time-capsule ${at}`;
    shown[scope] = new Set([shelves[at].sign]); // the frame shows the sign of the shelf
    // A speaker tag is not a break: the turns of a talk are one run of text.
    const turns = elements(talk.inner, 'div', 'tc-exchange').map((x) => {
      const speaker = elements(x.inner, 'div', 'tc-speaker')[0];
      const line = one(x.inner, 'div', 'tc-line').replace(/<span class="tc-stage">/g, '<span class="dir">');
      const who = `<span class="who${speaker.classes.includes('tc-subj') ? ' s' : ''}">${speaker.inner}</span>`;
      return { inner: line, label: who };
    });
    // The panel build opens an interview with a paragraph that sets the scene: it is no word of a speaker.
    const scene = one(talk.inner, 'div', 'tc-intro');
    if (scene) turns.unshift({ inner: `<span class="dir">${scene}</span>` });
    // The box goes after the answer to the question that has its words.
    const boxAt = ON_SCREEN ? turns.findIndex((t) => text(t.inner).includes(ON_SCREEN)) : -1;
    if (boxAt !== -1) turns.splice(boxAt + 2, 0, { html: `<aside class="box onscreen"><b>ON THE SCREEN</b>${ON_SCREEN}</aside>` });
    const parts = [
      '<article class="interview">',
      `<aside class="warn"><p>${one(talk.inner, 'div', 'tc-disclaimer')}</p></aside>`,
      '<header class="tc-head">',
      `<figure class="portrait"><div class="frame sign-${shelves[at].sign}" aria-hidden="true"></div><figcaption>The ${shelves[at].name} shelf.</figcaption></figure>`,
      // The block build (issue #007) has two lines under a name: the years, and the subject of the talk.
      `<div><h3 class="tc-name">${one(talk.inner, 'div', 'tc-subject')}</h3>${(elements(talk.inner, 'div', 'tc-meta').length ? elements(talk.inner, 'div', 'tc-meta') : [{ inner: '' }]).map((meta) => `<p class="tc-meta">${meta.inner}</p>`).join('')}</div>`,
      '</header>',
      '<div class="qa cols">', ...flow(turns, 'pq green', 'time-capsule').filter(Boolean), '</div>',
      ...(one(talk.inner, 'div', 'tc-final') ? [`<blockquote class="pq green final">${one(talk.inner, 'div', 'tc-final')}</blockquote>`] : []),
      '</article>',
    ];
    scope = null;
    return parts;
  })];
}

{ // Player Profiles and Boss Fight: open blocks, as the writer leaves them
  const sec = oldSection('player-profiles');
  intro['player-profiles'] = introOf(sec);
  // The label over a review. It is words of the old page, or it is not there.
  //  - The old page marks a label in the small line under the channel name ("NEW ★ Top 50 #17"): that label.
  //    A small line with no mark, on a page that marks the others, gives its last part
  //    (issue #016: "does not enter Top 50").
  //  - The old page has no small line: the part of the heading after the dash
  //    (issue #015: "Tasty — The Negative Review"). A heading with no dash gives no label.
  //  - The old page has a small line and marks nothing (issue #014: subscribers, genre, pace): no label.
  //  - The block build (issue #007) prints a line over a second score ("▲ MAJOR RE-SCORE // …"): the first
  //    part of that line. A review with no such line has no label.
  const heads = [...sec.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => text(m[1]));
  const smallLines = [...sec.matchAll(/<h3\b[\s\S]*?<\/h3>\s*<p style="[^"]*">([\s\S]*?)<\/p>/g)].map((m) => m[1]);
  const marked = [...sec.matchAll(/<strong style="[^"]*">([^<]+)<\/strong>/g)].map((m) => m[1].toUpperCase());
  const ownLabels = elements(sec, 'p', 'old-kicker').map((x) => text(x.inner).toUpperCase());
  const kickers = ownLabels.length ? ownLabels : !smallLines.length
    ? heads.map((h) => (h.includes(' — ') ? h.split(' — ').at(-1).toUpperCase() : ''))
    : smallLines.length === marked.length ? marked
      : marked.length ? smallLines.map((line) => (/<strong style="[^"]*">([^<]+)<\/strong>/.exec(line)?.[1] ?? text(line.split(/&middot;|·/).at(-1))).toUpperCase())
        : smallLines.map(() => '');
  // The reviews in the order of the old page: each channel name of the page finds its review file.
  const key = (name) => text(name).toLowerCase().replace(/[^a-z0-9]+/g, '');
  const names = elements(sec, 'span', 'channel-name').map((x) => key(x.inner));
  const fights = await contentOf('vs');
  if (fights.length !== 1) throw new Error(`${fights.length} fight files have originatingIssue "${issue.number}"; the tool needs one`);
  // A fighter of the fight can have a review file that names the issue, with no review on the old page
  // (issue #013: TED-Ed got its scores in the fight). Such a file is no review of the page (owner decision D-058).
  const fighters = [fights[0].data.channelA, fights[0].data.channelB].map((name) => key(String(name)));
  const named = (await contentOf('reviews')).filter((f) =>
    names.includes(key(f.data.channel)) || names.includes(key(f.slug)) || !fighters.includes(key(f.data.channel)));
  // A second review: the file of the channel names an older issue, the issue of its first score (owner decision D-059).
  const files = [...named, ...secondReviewsOf(names, named, await contentOf('reviews', false), issue.number)];
  const REVIEWS = names.map((name) => {
    const hit = files.find((f) => key(f.data.channel) === name) ?? files.find((f) => key(f.slug) === name);
    if (!hit) throw new Error(`no review file with originatingIssue "${issue.number}" for the channel "${name}" of the old page. Files: ${files.map((f) => f.slug).join(', ') || 'none'}`);
    return hit.slug;
  });
  if (new Set(REVIEWS).size !== files.length) throw new Error(`the old page has ${names.length} reviews, and ${files.length} review files have originatingIssue "${issue.number}"`);
  if (kickers.length !== REVIEWS.length) throw new Error(`${REVIEWS.length} reviews, but ${kickers.length} labels over the channel names in the old page`);
  for (const s of Object.keys(YOB_SAYS)) if (!REVIEWS.includes(s)) throw new Error(`${CONFIG}: "yobSays" names "${s}", which is not a review of this issue`);
  body['player-profiles'] = REVIEWS.map((s, i) =>
    `<article class="profile" data-slug="${s}"${kickers[i] ? ` data-kicker="${kickers[i]}"` : ''}>${YOB_SAYS[s] ? `\n<p class="yob-says">${YOB_SAYS[s]}</p>\n` : ''}</article>`);
  // "NEW" is true when each review is a first review. A re-evaluation or a second score is a review, and not a new one.
  const allNew = !kickers.some((k) => /\bRE-?(?:EVALUATION|REVIEW|SCORE)/.test(k));
  burst = `<b>${REVIEWS.length}</b>${allNew ? 'NEW<br>' : ''}REVIEWS`;
  const FIGHT = fights[0].slug;
  const fight = oldSection('boss-fight');
  intro['boss-fight'] = PANEL_BUILD ? introOf(fight) : one(fight, 'div', 'bf-subtitle');
  body['boss-fight'] = [`<article class="fight" data-slug="${FIGHT}"></article>`];
  tile('player-profiles', 'Player Profiles', one(sec, 'span', 'channel-name'), kickers[0]);
  // The panel build prints the two names and the category in two lines of the old section.
  const [pair, category] = PANEL_BUILD
    ? [text(one(fight, 'div', 'bf-fighters')), text(one(fight, 'div', 'bf-category'))]
    : text(intro['boss-fight']).split(text(intro['boss-fight']).includes(' · ') ? ' · ' : ' — '); // #014 joins them with a dash
  tile('boss-fight', 'Boss Fight', pair, category);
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
    // The notes in the order of the old page. A page can have more than one group of notes (issue #015),
    // and a note with no bold opening. A paragraph that is only the old link to the live ranking is left out:
    // the button above the notes is that link.
    ...notes.flatMap((c) => {
      if (c.tag === 'h4') return [`<h3>${c.inner}</h3>`];
      if (c.tag !== 'p' || /^\s*<a\b[^>]*href="\/top50\/"[^>]*>[^<]*<\/a>\s*$/.test(c.inner)) return [];
      const head = /^<strong>([\s\S]*?)<\/strong>\s*/.exec(c.inner);
      const rest = head ? c.inner.slice(head[0].length) : c.inner;
      const sign = noPicture + words(rest) > PICTURE_STEP;
      noPicture = sign ? words(rest) : noPicture + words(rest);
      return ['<article class="note">', ...(sign ? [spot('high-scores', c.inner)] : []), ...(head ? [`<h4>${head[1]}</h4>`] : []), ...flow([{ inner: rest }], 'pq blue'), '</article>'];
    }),
    '</div>',
  ];
}

{ // Hidden Levels
  const sec = oldSection('hidden-levels');
  const [short, rest] = splitIntro(introOf(sec));
  intro['hidden-levels'] = short;
  body['hidden-levels'] = [...opening([rest, ledeOf(sec)], 'pq green'), '<div class="levels">', ...elements(sec, 'div', 'hl-card').flatMap((card) => {
    const pick = card.classes.includes('yobs-pick');
    const paras = children(card.inner).filter((c) => c.tag === 'p').map((c) => `<p>${c.inner}</p>`).join('\n');
    return [
      `<article class="level${pick ? ' pick' : ''}">`,
      ...(pick ? [`<p class="badge">${one(card.inner, 'div', 'hl-pick-badge')}</p>`] : []),
      spot('hidden-levels', one(card.inner, 'div', 'hl-meta') + ' ' + paras),
      `<h3>${one(card.inner, 'div', 'hl-name')}</h3>`,
      `<p class="meta">${one(card.inner, 'div', 'hl-meta')}</p>`,
      ...(one(card.inner, 'div', 'hl-handle') ? [`<p class="handle">${one(card.inner, 'div', 'hl-handle')}</p>`] : []),
      ...prose(paras, 'pq green', { signs: 'hidden-levels' }),
      '</article>',
    ];
  }), '</div>'];
}

{ // Cheat Codes
  const sec = oldSection('cheat-codes');
  headline['cheat-codes'] = titleOf(sec);
  intro['cheat-codes'] = introOf(sec);
  // The big headline and the intro stand above the text: on a phone they are as tall as about this many words.
  const above = 40 + 8 * wordCount(headline['cheat-codes']) + words(intro['cheat-codes']);
  body['cheat-codes'] = ['<div class="cols">', ...prose(one(sec, 'div', 'prose'), 'pq', { lead: true, signs: 'cheat-codes', start: above }), '</div>'];
  tile('cheat-codes', 'Cheat Codes', headline['cheat-codes'], text(intro['cheat-codes']).split(':')[0]);
}

{ // Game Over
  const sec = oldSection('game-over');
  intro['game-over'] = introOf(sec);
  tile('game-over', 'Game Over', one(elements(sec, 'div', 'go-trend')[0].inner, 'div', 'go-title'), intro['game-over']);
  body['game-over'] = ['<div class="trends">', ...elements(sec, 'div', 'go-trend').flatMap((trend, i) => {
    const paras = children(trend.inner).filter((c) => c.tag === 'p').map((c) => `<p>${c.inner}</p>`).join('\n');
    // The number of the old page when it prints one ("01" in #014 to #016); a count when it prints a sign.
    const old = text(elements(trend.inner, 'div', 'go-num')[0]?.inner ?? '');
    const num = /^\d+$/.test(old) ? old : i + 1;
    return [
      '<article class="trend">', `<span class="num">${num}</span>`, spot('game-over', one(trend.inner, 'div', 'go-title') + ' ' + paras), `<h3>${one(trend.inner, 'div', 'go-title')}</h3>`,
      ...prose(paras, 'pq', { signs: 'game-over' }), // a long trend gets one more sign (issue #017 has one trend of 400 words)
      // A trend of the card build (issue #012) has no last line of its own.
      ...(one(trend.inner, 'div', 'go-killshot') ? [`<blockquote class="killshot">${one(trend.inner, 'div', 'go-killshot')}</blockquote>`] : []),
      '</article>',
    ];
  }), '</div>'];
}

{ // Yob's Save Point
  const sec = oldSection('save-point');
  const yobText = one(sec, 'div', 'yob-text').replace(/<span style="[^"]*">([\s\S]*?)<\/span>/g, '$1');
  // The panel build: the line under the name of the part is the intro, and the words of Yob open the letters
  // under their heading ("YOB SPEAKS").
  const [short, rest] = PANEL_BUILD ? [introOf(sec), yobText] : splitIntro(yobText);
  intro['save-point'] = short;
  const speaks = one(sec, 'div', 'yob-speaks');
  const yobOpens = rest ? ['<article class="letter">', '<div class="reply">', ...(speaks ? [`<p class="punch">${speaks}</p>`] : []), ...flow([{ inner: rest }], 'pq', 'save-point', REPLY_STEP), '</div>', '</article>'] : [];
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
  const notice = announce
    // When the tool picks the signs, the notice opens with one: below it come the coupon and the end of the page, with no picture.
    ? ['<div class="notice">', `<h3>${text(/<h4>([\s\S]*?)<\/h4>/.exec(announce)[1]).replace(/▌/g, '').trim()}</h3>`,
      ...(SIGNS_OF['save-point'] ? [] : [spot('save-point', announce)]), ...prose(announceParas, 'pq', { signs: 'save-point' }), '</div>']
    : [];
  body['save-point'] = [
    '<div class="letters">', '<div class="mail">', ...yobOpens, ...letters,
    ...notice,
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
    // "£19.99 · PER BUCKET": the price is the big line. A line of another form is the big line, whole.
    // The panel build (issue #013) has longer lines, "ONLY £299.99 — ORDER NOW ☎": the price is the big
    // line there too, with the words before it above and the words after it below.
    const m = PANEL_BUILD ? /^(?:([^£]*?)\s+)?(£[\d.,]+)\s*(?:[·—]\s*)?([\s\S]*)$/.exec(cta) : null;
    const price = m ? [null, m[2], m[3]] : /^(£[\d.,]+)\s*(?:·\s*)?([\s\S]*)$/.exec(cta) ?? [null, cta, ''];
    const before = m?.[1] ?? '';
    // A line with no price and with words in brackets, "NOT FOR SALE (They're just accents, mate)" (issue #007):
    // the words before the bracket are the big line, and the bracket stands below. A big line of more than
    // eight letters gets smaller letters, so that it stays inside the star.
    const aside = !m && !/^£/.test(cta) ? /^([^(<]+?)\s*(\([^<]*\))$/.exec(cta) : null;
    if (aside) [price[1], price[2]] = [aside[1], aside[2]];
    const big = aside && aside[1].length > 8 ? '<b class="long">' : '<b>';
    const bodies = elements(ad.inner, 'p', 'ad-body').map((x) => x.inner);
    return [
      '<article class="ad">', '<p class="par">PARODY AD</p>', '<div>',
      `<h3>${one(ad.inner, 'div', 'ad-name')}</h3>`, `<p class="tagline">${one(ad.inner, 'div', 'ad-tagline')}</p>`,
      spot('retro-ads', one(ad.inner, 'div', 'ad-name') + ' ' + bodies.join(' ')) + bodies.map((para) => `<p>${para}</p>`).join(''),
      `<ul>${elements(ad.inner, 'li').map((li) => `<li>${li.inner}</li>`).join('')}</ul>`,
      `<p class="fine">${one(ad.inner, 'p', 'ad-fineprint')}</p>`,
      '</div>',
      `<div class="price-wrap sh"><p class="price star-16">${before ? `<small>${before}</small>` : ''}${big}${price[1]}</b><small>${price[2]}</small></p></div>`,
      '</article>',
    ];
  }), '</div>'];
}

// The card build: the headline of each part of the old page is the headline of the new section.
if (CARD_BUILD) for (const s of SECTIONS) headline[s.id] ??= titleOf(oldSection(s.id));

for (const [id, left] of Object.entries(SIGNS_OF)) {
  if (left.length) throw new Error(`${id}: ${left.length} sign(s) of "signs" in the file of the issue are not used: ${left.join(', ')}`);
}

// The "In this issue" tiles close Press Start, as in the skeleton.
body['press-start'].push('<nav class="inside" aria-label="In this issue">', '<h3>IN THIS ISSUE</h3>', '<div class="tiles">', ...tiles, '</div>', '</nav>');

// ---------- the page ----------

let page = await readFile(SKELETON, 'utf8');

for (const s of SECTIONS) {
  body[s.id] = [...correctionsOf(s.id, oldSection(s.id)), ...body[s.id]];
  const sec = sectionHtml(page, s.id);
  const headEnd = sec.indexOf('</header>') + '</header>'.length;
  let opener = sec.slice(0, headEnd);
  // A section of the skeleton with no headline gets one when the old page has a headline for it (the card build, #012).
  if (headline[s.id]) opener = opener.replace(/<h2 class="(?:headline|vh)">[\s\S]*?<\/h2>/, `<h2 class="headline">${headline[s.id]}</h2>`);
  // An old letter with no title (the panel build): the name of the section is its heading, as in each other section.
  else opener = opener.replace(/<h2 class="headline">[\s\S]*?<\/h2>/, `<h2 class="vh">${s.tab}</h2>`);
  if (intro[s.id] && !/<p class="intro">/.test(opener)) opener = opener.replace('</header>', '  <p class="intro"></p>\n  </header>');
  opener = opener.replace(/\s*<p class="intro">[\s\S]*?<\/p>/, intro[s.id] ? `\n    <p class="intro">${intro[s.id]}</p>` : '');
  page = page.replace(sec, `${opener}\n${body[s.id].join('\n')}\n</section>`);
}

page = page
  .replace(/<!--(?! ctrlwatch:| GoatCounter)[\s\S]*?-->\n?/g, '') // the notes for the writer
  .replace(/<title>[\s\S]*?<\/title>/, `<title>CTRL+WATCH — Issue ${issue.number} — ${issue.title}</title>`)
  .replace('Issue #NNN<span class="long"> · £4.99 / $6.25 · MONTH YEAR</span>', `Issue ${issue.number}<span class="long"> · £4.99 / $6.25 · ${issue.date}</span>`)
  .replace('<p class="strap">THE THEME ISSUE</p>', `<p class="strap">${issue.title}</p>`)
  .replace('<p class="burst star-14"><b>4</b>NEW<br>REVIEWS</p>', `<p class="burst star-14">${burst}</p>`)
  .replace('<p class="copy">© CTRL+WATCH YEAR — Issue #NNN — THE THEME ISSUE</p>',
    `<p class="copy">© CTRL+WATCH ${/\d{4}/.exec(issue.date)[0]} — Issue ${issue.number} — ${issue.title}</p>`);

if (/NNN|MONTH YEAR|THE THEME ISSUE/.test(page)) throw new Error('A sample line of the skeleton is left in the page.');
await mkdir(OUT, { recursive: true });
await writeFile(`${OUT}/index.html`, page);
console.log(`+ ${OUT}/index.html`);

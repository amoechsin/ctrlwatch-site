#!/usr/bin/env node
/**
 * Step 1 of the rebuild of an old issue in the new look: put the cut mark
 * `<!-- more -->` into the review files and the fight file of the issue, and
 * give the fight file its pull quote.
 *
 *   node scripts/rebuild-content-marks.mjs 020          write
 *   node scripts/rebuild-content-marks.mjs 020 --dry    say what it would do
 *
 * No sentence changes. The short text of the issue page is the opening of
 * the full text: the paragraphs above the first heading, or the first of them.
 * The mark goes to the paragraph end that gives the most words up to
 * SHORT_GOAL (the phone limit, owner decision D-050); with none, to the first
 * paragraph end inside the limits of the gate. The pull quote of the fight
 * is the pull quote that the old page prints in its Boss Fight section. A
 * long pull quote gives the fight a shorter text (FIGHT_ROOM).
 *
 * A file that has the mark stays as it is. A file where no paragraph end fits
 * is named, and the tool ends with exit code 1: a person (or the robot) breaks
 * a long paragraph in two at a sentence end, and runs the tool again.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { issues } from '../src/data/issues.js';
import { CUT_MARK, SHORT_MIN, SHORT_MIN_REBUILT, SHORT_MAX, RUN_MAX } from './lib/look89.mjs';
import { oldSectionOf } from './lib/rebuild-check.mjs';
import { cardNamesOf, nameKey, secondReviewsOf } from './lib/rebuild-reviews.mjs';
import { bodyWords } from './lib/look89-text.mjs';
import { shortParagraphs } from './lib/look89-excerpt.mjs';

const SHORT_GOAL = 270; // words: the writing rule of the short text (200 to 270)
// The fight block has no picture below its round table: the short text, the pull quote and the button
// stand in one stretch. A word of the quote takes about the room of two words of the text. Measured on
// a phone (390 x 844): 252 words + a quote of 28 = 1.4 screens (#020); 235 + 40 = 1.55 (#016, too long).
const FIGHT_ROOM = 310; // words of the text + 2 x words of the quote
const wordsOf = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) ?? []).length;

const slug = process.argv.slice(2).find((a) => /^\d{3}$/.test(a));
const dry = process.argv.includes('--dry');
const issue = issues.find((i) => i.slug === slug);
if (!issue) { console.error('Give the number of an issue: node scripts/rebuild-content-marks.mjs 020'); process.exit(1); }
const CONFIG = `scripts/rebuild/${slug}.json`;
if (!existsSync(CONFIG)) { console.error(`No file ${CONFIG}. It names the commit of the old page.`); process.exit(1); }
const cfg = JSON.parse(await readFile(CONFIG, 'utf8'));

const NOT_A_PARAGRAPH = /^(?:#{1,6}\s|\||(?:[-*+]|\d+[.)])\s|>|```|~~~|<!--)/;

/**
 * The files of `dir` with `originatingIssue` of this issue. For the reviews, the file of a second review too:
 * a channel of the old page whose file names an older issue (owner decision D-059).
 */
async function filesOf(dir) {
  const out = [];
  const others = [];
  for (const name of (await readdir(`src/content/${dir}`)).filter((n) => n.endsWith('.md')).sort()) {
    const file = `src/content/${dir}/${name}`;
    const raw = await readFile(file, 'utf8');
    const entry = { file, raw, slug: name.replace(/\.md$/, ''), data: matter(raw).data };
    (entry.data.originatingIssue === issue.number ? out : others).push(entry);
  }
  if (dir !== 'reviews') return out;
  const old = execFileSync('git', ['show', `${cfg.source}:public/issues/${slug}/index.html`], { encoding: 'utf8', maxBuffer: 1e8 });
  // A file that names the issue and has no score card on the old page is no review of the page: a fighter
  // of the fight (owner decision D-058). It gets no mark; the rebuild tool and the proof judge it.
  const names = cardNamesOf(old);
  const onPage = out.filter((f) => names.includes(nameKey(f.data.channel)) || names.includes(nameKey(f.slug)));
  for (const f of out.filter((x) => !onPage.includes(x))) console.log(`= ${f.file} — no score card on the old page: no review of the page, no mark`);
  return [...onPage, ...secondReviewsOf(names, onPage, others, issue.number)];
}

/**
 * The place of the cut mark in `raw`: { at, words, paragraphs } or { problem }.
 * `at` is the index in `raw` just after the last paragraph of the short text.
 */
async function placeOf(raw, file, goal = SHORT_GOAL) {
  const bodyStart = raw.indexOf('\n---', 3) + 4; // after the line that closes the frontmatter
  const body = raw.slice(bodyStart);
  const ends = []; // the end index (in raw) of each opening paragraph
  const re = /\S[\s\S]*?(?=\n\s*\n|\s*$)/g;
  let m;
  while ((m = re.exec(body)) && !NOT_A_PARAGRAPH.test(m[0])) ends.push(bodyStart + m.index + m[0].length);
  const options = [];
  for (const [i, at] of ends.entries()) {
    const paras = await shortParagraphs(`${raw.slice(bodyStart, at)}\n\n${CUT_MARK}\n`, file);
    const counts = paras.map((p) => bodyWords(p));
    const words = counts.reduce((a, b) => a + b, 0);
    // The tool puts the pull quote between two paragraphs: the longer side must be inside the break rule.
    let side = words;
    for (let k = 1; k < counts.length; k++) {
      const left = counts.slice(0, k).reduce((a, b) => a + b, 0);
      side = Math.min(side, Math.max(left, words - left));
    }
    options.push({ at, words, paragraphs: i + 1, side });
  }
  // The limits of a new issue first. An old review with a short opening gets the lower limit of a
  // rebuilt old issue (owner decision D-057): the tool adds no word.
  const fits = (min) => options.filter((o) => o.words >= min && o.words <= SHORT_MAX && o.side <= RUN_MAX);
  const good = fits(SHORT_MIN).length ? fits(SHORT_MIN) : fits(SHORT_MIN_REBUILT);
  const pick = good.filter((o) => o.words <= goal).pop() ?? good[0];
  if (pick) return pick;
  return {
    problem: `${file}: no paragraph end gives a short text of ${SHORT_MIN_REBUILT} to ${SHORT_MAX} words with at most ${RUN_MAX} words on a side of the quote. `
      + `The opening paragraphs have ${options.map((o) => o.words).join(', ') || 'no'} words (running total). `
      + 'Break a long paragraph in two at a sentence end, or join the mark by hand. Change no sentence.',
  };
}

/** The pull quotes that the old page prints in its Boss Fight section. */
function oldQuotes() {
  const old = execFileSync('git', ['show', `${cfg.source}:public/issues/${slug}/index.html`], { encoding: 'utf8', maxBuffer: 1e8 });
  return [...(oldSectionOf(old, 'boss-fight') ?? '').matchAll(/<(div|p) class="pull-quote"[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((q) => q[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
}

let failed = false;
const say = (line) => console.log(line);

for (const dir of ['reviews', 'vs']) {
  for (const entry of await filesOf(dir)) {
    let { raw } = entry;
    const { file } = entry;
    const notes = [];
    if (raw.includes(CUT_MARK)) notes.push('has the cut mark');
    else {
      const quote = dir === 'vs' ? matter(raw).data.pullQuote ?? oldQuotes()[0] ?? '' : '';
      const place = await placeOf(raw, file, dir === 'vs' ? Math.min(SHORT_GOAL, FIGHT_ROOM - 2 * wordsOf(quote)) : SHORT_GOAL);
      if (place.problem) { failed = true; console.error(`✖ ${place.problem}`); continue; }
      raw = `${raw.slice(0, place.at)}\n\n${CUT_MARK}${raw.slice(place.at)}`;
      notes.push(`cut mark after paragraph ${place.paragraphs}: ${place.words} words`);
    }
    if (dir === 'vs' && !matter(raw).data.pullQuote) {
      const quotes = oldQuotes();
      if (quotes.length !== 1) {
        failed = true;
        console.error(`✖ ${file}: the Boss Fight section of the old page has ${quotes.length} pull quotes; the tool needs one. Write "pullQuote" by hand: a sentence of the old fight text.`);
        continue;
      }
      const line = `pullQuote: ${JSON.stringify(quotes[0])}\n`;
      const at = raw.indexOf('\noriginatingIssue:') + 1;
      if (at === 0) { failed = true; console.error(`✖ ${file}: no line "originatingIssue:" in the frontmatter`); continue; }
      raw = raw.slice(0, at) + line + raw.slice(at);
      notes.push('pull quote from the old page');
    }
    if (raw !== entry.raw && !dry) await writeFile(file, raw);
    say(`${raw === entry.raw ? '=' : dry ? '~' : '+'} ${file} — ${notes.join('; ')}`);
  }
}
process.exit(failed ? 1 : 0);

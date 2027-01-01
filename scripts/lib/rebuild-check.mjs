/**
 * The proof of a rebuild: an old issue in the new look says what the old
 * page said. Four checks, for scripts/check-rebuild.mjs and for the tests.
 *
 *   1. No new text. Each piece of text of the new page is a text of the old
 *      page, of a review file or the fight file of the issue, of the page
 *      skeleton (a label), or of the file of the issue (the shelf name, a line
 *      of Yob).
 *   2. No lost text. Each word of the old page is on the new page. A word of
 *      an old review or of the old fight can be in its content file in place
 *      of the page: the issue prints the short text, and the full text is at
 *      /reviews/ and /vs/. Each correction note is on the new page, whole.
 *      A section of the old page is on the new page.
 *   3. The scores of each review block are the scores that the old page printed.
 *   4. The ranking table is the table of the old page, letter for letter.
 *
 * Owner decision D-057 (2026-12-25), three things are a note and no fault:
 * words of an old review or of the old fight that are on no page of today
 * (the page of today is the text; the note gives the count and the words), a
 * verdict word that the old page printed against the score table of the
 * magazine (the new page prints the word of the table; the numbers stay), and
 * a section that the old page does not have.
 *
 * Owner decision D-058 (2026-12-26): the proof reads the older page builds too.
 * Each check is as strict as it was. Three things are new:
 *   - a section of an old page can be a `<div id="…" class="section-panel">`
 *     (issue #013), and not only a `<section id="…">`;
 *   - the name of an old score card can have the class `channel-name-big`;
 *   - a review file that names the issue is no review of the page when the old
 *     Player Profiles section has no score card for its channel and the channel
 *     is a fighter of the fight of the issue (#013: TED-Ed). Its numbers must be
 *     the numbers of the fight file, which the old Boss Fight section prints.
 *
 * Owner decision D-059 (2026-12-28): a second review. An old page can print a
 * review of a channel whose review file names an older issue, the issue of its
 * first score (#018: OverSimplified, first reviewed in #012). Such a file is a
 * review of the page too, when the old Player Profiles section has a score card
 * with the name of its channel and no file that names the issue has that name.
 * Check 3 holds for it as for each review: the numbers of the file must be the
 * numbers of the old page.
 *
 * The card build (issue #012; D-058, in a session of 2026-12-28). Each check is
 * as strict as it was. Four things are new:
 *   - two sections have another name in the old page: `special-feature` is
 *     Cheat Codes, and `yob` is Yob's Save Point;
 *   - a score card of that build names its channel in the first `span` of a
 *     `div.score-card-header`, with `span.score-value` for each axis,
 *     `span.score-total-value` for the overall and `span.verdict-tag`;
 *   - the ranking table of that build is a `table.rankings-table` with styles
 *     in its cells. The new page prints it with the cell names of the style
 *     file. The proof compares the two tables row for row and cell for cell:
 *     the text of each cell, letter for letter;
 *   - a fighter of the fight whose review file has the numbers of a later
 *     review (#012: OverSimplified, 79 in the fight, 80 in #018) is still no
 *     review of the page, when the `history` of the file gives this issue the
 *     overall of the fight. The page prints the numbers of the fight file.
 *
 * The block build (issue #007; D-058, in a session of 2026-12-28). Each check is
 * as strict as it was. One thing is new:
 *   - a score card of that build is a `div.scorecard` with `span.score-value`
 *     for each axis, `div.final-score-number` for the overall and
 *     `div.final-score-verdict`; the name of its channel stands above it, in a
 *     `div.review-channel-name`.
 * The sections of that build are `<section>` tags, two of them under an old
 * name that the proof knew (`special-feature`, `yobs-save-point`), and its
 * ranking table is a `table.top50-table`: letter for letter, as before.
 */
import { SECTIONS, sectionHtml } from './look89.mjs';

/**
 * Tags that are part of a sentence. Each other tag ends a piece of text. The
 * new look uses <b>, <i> and <span> for labels, so they end a piece. A piece
 * that is cut short is still a text of its source: a cut gives no false fault.
 */
const INLINE = 'em|strong|a|cite|sup|sub';
const ENTITIES = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', middot: '·', mdash: '—', ndash: '–', rarr: '→', larr: '←', hellip: '…', times: '×', pound: '£', star: '☆', starf: '★' };

const decode = (s) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (whole, name) => ENTITIES[name] ?? whole);
const bare = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
/** Text for a comparison: no tags, one space between words, lower case. A decoration sign is no text. */
export const norm = (html) => decode(bare(html).replace(/<[^>]+>/g, ''))
  .replace(/[▌▶◀☠☆★→▸■□●]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
/** The pieces of text of `html`: the text between two tags that are not part of a sentence. */
export const pieces = (html) => bare(html)
  .replace(new RegExp(`</?(?:${INLINE})\\b[^>]*>`, 'gi'), '')
  .split(/<[^>]+>/).map(norm).filter((piece) => /\p{L}/u.test(piece));
/** The words of `html`: letters and digits. So "£19.99/BUCKET" and "£19.99 /BUCKET" are the same words. */
export const wordsOf = (html) => norm(bare(html).replace(/<[^>]+>/g, ' ')).match(/[\p{L}\p{N}]+/gu) ?? [];
const bag = (list) => list.reduce((m, w) => m.set(w, (m.get(w) ?? 0) + 1), new Map());
const minus = (a, ...others) => [...a].flatMap(([w, n]) => Array(Math.max(0, n - others.reduce((sum, b) => sum + (b.get(w) ?? 0), 0))).fill(w));

/**
 * A section of an older page build: `<div id="…" class="section-panel">` up to the
 * `</div>` that closes it (issue #013). Null if absent.
 */
export function panelHtml(html, id) {
  const open = new RegExp(`<div\\b(?=[^>]*\\bid="${id}")(?=[^>]*\\bclass="[^"]*\\bsection-panel\\b)[^>]*>`).exec(html);
  if (!open) return null;
  const any = /<(\/?)div\b[^>]*>/g;
  any.lastIndex = open.index + open[0].length;
  let depth = 1;
  let m;
  while (depth && (m = any.exec(html))) depth += m[1] ? -1 : 1;
  return html.slice(open.index, m ? any.lastIndex : html.length);
}

/** The names of a section in the old pages: #013 to #016 (`yobs-save-point`) and the card build of #012. */
const OLD_NAMES = { 'save-point': ['yobs-save-point', 'yob'], 'cheat-codes': ['special-feature'] };

/** The old section, under its name of today or under its old name. */
export const oldSectionOf = (oldHtml, id) => {
  const read = (name) => sectionHtml(oldHtml, name) ?? panelHtml(oldHtml, name);
  for (const name of [id, ...(OLD_NAMES[id] ?? [])]) {
    const found = read(name);
    if (found) return found;
  }
  return null;
};

/** The text of the old page that no reader loses: lines of the old tools and labels of the old template. */
function withoutOldFurniture(section) {
  return section
    .replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, ' ')
    .replace(/<div class="(?:section-label|canon-link)"[^>]*>[\s\S]*?<\/div>/g, ' ');
}

/** The labels that the tools of the new look print into a review block and a fight block. */
const TOOL_LABELS = [
  'scores', 'overall', 'c+w verdict', 'read the full review', 'read the full fight', 'reviewed by: the c+w desk',
  'content quality', 'consistency', 'replay value', 'community', 'x-factor', 'vs', 'winner', 'round by round',
  'tale of the tape', 'the fight', 'wins', 'draw', 'boss fight', 'category', 'total', 'the winner',
  'letters go to the address below.',
  // The name of the tile of Cheat Codes, from the rebuild tool (`tile('cheat-codes', 'Cheat Codes', …)`).
  // The old page of #012 names the section "Special Feature", so the name is in no text of that page.
  'cheat codes',
];
/** A line that a tool builds from the number of the issue or from the address of a page. */
const TOOL_LINES = [
  /^reviewed by: the c\+w desk · issue #\d{3}$/,
  /^ctrl-watch\.xyz\/(?:reviews|vs)\/[a-z0-9-]+\/$/,
  /^the cover of issue #\d{3}\.$/,
];
/**
 * The old review and the old fight are not on the new page: the issue prints the
 * short text, and the full text is at /reviews/ and /vs/. Some words of the old
 * page are in neither: the line of labels under a channel name, "/100", a round
 * number, a sentence that a later fact-check changed, and, for some issues, a
 * fight or a review that the page of today tells with other sentences.
 * Owner decision D-057 (2026-12-25): the page of today is the text. The proof
 * counts these words and lists them in a note for the log; they are no fault.
 */

/** The verdict word of the score table of the magazine for an overall score. */
export const verdictOf = (overall) =>
  (overall >= 90 ? 'essential' : overall >= 80 ? 'excellent' : overall >= 70 ? 'good'
    : overall >= 60 ? 'average' : overall >= 50 ? 'mediocre' : 'game over');
const VERDICTS = ['essential', 'excellent', 'good', 'average', 'mediocre', 'game over'];

/** Every string and number in the frontmatter of a content file, as text. */
const valuesOf = (data) => Object.values(data ?? {}).flatMap((v) =>
  (v && typeof v === 'object' ? valuesOf(v) : [String(v)]));

/**
 * @param {object} io
 *   oldHtml, newHtml   the two pages
 *   skeleton           the page skeleton of the new look
 *   reviews            [{ slug, data, html }]: frontmatter and rendered body of each review file
 *   fight              { slug, data, html } of the fight file
 *   cfg                the file of the issue (scripts/rebuild/NNN.json)
 *   issue              the number of the issue, as "#018" (for a second review)
 *   otherReviews       [{ slug, data, html }]: each review file that names another issue
 * @returns {{ problems: string[], notes: string[] }} `problems` fail the rebuild; `notes` are for a reader.
 */
export function checkRebuild({ oldHtml, newHtml, skeleton, reviews, fight, cfg, issue, otherReviews }) {
  reviews = reviews ?? [];
  const problems = [];
  const notes = [];
  const key = (name) => norm(String(name)).replace(/[^a-z0-9]+/g, '');
  const numberOf = (n) => Number(String(n ?? '').replace(/\D/g, '')) || NaN;

  // The score cards of the old page. A card names its channel in a span.channel-name (#014 and later)
  // or in a span.channel-name-big (#013).
  const oldProfiles = oldSectionOf(oldHtml, 'player-profiles') ?? '';
  const cards = [...oldProfiles.matchAll(/<div class="score-card">([\s\S]*?)<div class="verdict-banner[^"]*">([^<]*)<\/div>/g)].map((m) => ({
    name: norm(/class="channel-name(?:-big)?"[^>]*>([\s\S]*?)<\/span>/.exec(m[1])?.[1] ?? ''),
    overall: Number(/class="overall-score[^"]*"[^>]*>\s*(\d+)/.exec(m[1])?.[1]),
    axes: [...m[1].matchAll(/class="cat-score"[^>]*>\s*(\d+)/g)].map((x) => Number(x[1])),
    verdict: VERDICTS.find((v) => norm(m[2]).includes(v)) ?? norm(m[2]),
  }));
  // A score card of the card build (issue #012).
  for (const m of oldProfiles.matchAll(/<div class="score-card">\s*<div class="score-card-header">\s*<span>([^<]*)<\/span>([\s\S]*?)<span class="score-total-value"[^>]*>\s*(\d+)/g)) {
    const word = norm(/<span class="verdict-tag[^"]*">([^<]*)<\/span>/.exec(m[2])?.[1] ?? '');
    cards.push({
      name: norm(m[1]),
      overall: Number(m[3]),
      axes: [...m[2].matchAll(/class="score-value"[^>]*>\s*(\d+)/g)].map((x) => Number(x[1])),
      verdict: VERDICTS.find((v) => word.includes(v)) ?? word,
    });
  }
  // A score card of the block build (issue #007): the name of the channel stands above the card.
  for (const m of oldProfiles.matchAll(/<div class="review-channel-name">([^<]*)<\/div>([\s\S]*?)<div class="final-score-number[^"]*">\s*(\d+)\s*<\/div>\s*<div class="final-score-verdict">([^<]*)<\/div>/g)) {
    const card = /<div class="scorecard">([\s\S]*)$/.exec(m[2]);
    if (!card || /<div class="review-channel-name">/.test(m[2])) continue; // a name with no card of its own
    const word = norm(m[4]);
    cards.push({
      name: norm(m[1]),
      overall: Number(m[3]),
      axes: [...card[1].matchAll(/class="score-value"[^>]*>\s*(\d+)/g)].map((x) => Number(x[1])),
      verdict: VERDICTS.find((v) => word.includes(v)) ?? word,
    });
  }
  const cardOf = (review) => cards.find((c) => key(c.name) === key(review.data.channel)) ?? cards.find((c) => key(c.name) === key(review.slug));

  // A second review (owner decision D-059): the old page has a score card for a channel, no review file
  // that names the issue has its name, and the file of the channel names an older issue. The file is a
  // review of the page. The check of the scores below reads it as each other review.
  const seconds = [];
  for (const card of cards) {
    if (reviews.some((r) => cardOf(r) === card)) continue;
    const hit = (otherReviews ?? []).find((r) => (key(r.data.channel) === key(card.name) || key(r.slug) === key(card.name))
      && numberOf(r.data.originatingIssue) < numberOf(issue));
    if (hit) seconds.push(hit);
  }
  for (const review of seconds) notes.push(`"${review.data.channel}" is a second review: its review file names ${review.data.originatingIssue}, the issue of its first score, and the old page prints a review of it. Its numbers must be the numbers of the old page.`);
  reviews = [...reviews, ...seconds];

  // A fighter of the fight has a review file that names the issue, and the old page printed no review of it
  // (owner decision D-058). Such a file is no review of the page. Its numbers are the numbers of the fight
  // file; the check of the fight below finds them in the old Boss Fight section.
  const sideOf = (review) => (!fight || cardOf(review) ? null
    : ['A', 'B'].find((side) => key(fight.data[`channel${side}`]) === key(review.data.channel)) ?? null);
  const allReviews = reviews;
  reviews = allReviews.filter((review) => !sideOf(review));
  for (const review of allReviews.filter(sideOf)) {
    const side = sideOf(review);
    const inFight = fight.data[`scores${side}`] ?? {};
    const a = review.data.axes ?? {};
    const mine = [a.contentQuality, a.consistency, a.replayValue, a.community, a.xFactor, review.data.overall];
    const theirs = [inFight.contentQuality, inFight.consistency, inFight.replayValue, inFight.community, inFight.xFactor, inFight.overall];
    // A later issue gave the fighter new numbers (a second review), and the review file has them. The page
    // shows no review of the fighter, and the fight block prints the numbers of the fight file. The file
    // must still say what this issue gave: its `history` has the overall of the fight for this issue.
    const then = (review.data.history ?? []).find((h) => numberOf(h.issue) === numberOf(issue));
    if (mine.join() !== theirs.join() && then && Number(then.score) === Number(inFight.overall)) {
      notes.push(`"${review.data.channel}" is a fighter of the fight: the old page printed no review of it, and the new page shows none. Its review file has the numbers of a later review (${review.data.overall}); its history gives ${then.issue} the ${then.score} of the fight.`);
    } else if (mine.join() !== theirs.join()) {
      problems.push(`scores of "${review.data.channel}": a fighter of the fight, with no review on the old page. The review file has ${mine.join(', ')}; the fight file has ${theirs.join(', ')}. The numbers must be the numbers of the fight.`);
    } else {
      notes.push(`"${review.data.channel}" is a fighter of the fight: the old page printed no review of it, and the new page shows none. Its numbers are the numbers of the fight.`);
    }
  }
  const content = [...reviews, fight].filter(Boolean);
  const contentHtml = content.map((c) => `${c.html} ${valuesOf(c.data).join(' \n ')}`).join(' \n ');

  // ---- 1. no new text ----
  const sources = `${norm(oldHtml)} \n ${norm(contentHtml)} \n ${valuesOf(content.map((c) => c.data)).map((v) => norm(v)).join(' \n ')}`;
  const labels = new Set([...pieces(skeleton), ...TOOL_LABELS]);
  const own = new Set([
    ...(cfg.shelves ?? [cfg.shelf]).filter(Boolean).map((s) => norm(`The ${s.name} shelf.`)),
    ...Object.values(cfg.yobSays ?? {}).map(norm),
    // The winner line of the fight block: the name of a fighter and the two totals.
    ...(fight ? [fight.data.channelA, fight.data.channelB].flatMap((name) => [
      norm(`${name} · ${fight.data.scoresA?.overall}–${fight.data.scoresB?.overall}`),
      norm(`${name} · ${fight.data.scoresB?.overall}–${fight.data.scoresA?.overall}`),
    ]) : []),
  ]);
  for (const s of SECTIONS) {
    const section = sectionHtml(newHtml, s.id);
    if (!section) {
      // An old issue can have fewer sections (owner decision D-057): the new page shows the sections of the old page.
      if (oldSectionOf(oldHtml, s.id)) problems.push(`lost text in ${s.id}: the old page has this section, and the new page does not`);
      continue;
    }
    for (const piece of pieces(section)) {
      if (sources.includes(piece) || labels.has(piece) || own.has(piece)) continue;
      if (TOOL_LINES.some((line) => line.test(piece))) continue;
      problems.push(`new text in ${s.id}: "${piece.slice(0, 140)}${piece.length > 140 ? '…' : ''}"`);
    }
  }

  // ---- 2. no lost text ----
  const contentWords = bag(wordsOf(contentHtml));
  for (const s of SECTIONS) {
    const oldSection = oldSectionOf(oldHtml, s.id);
    const newSection = sectionHtml(newHtml, s.id);
    if (!oldSection) { notes.push(`${s.id}: the old page has no such section`); continue; }
    if (!newSection) continue;
    const fromContent = ['player-profiles', 'boss-fight'].includes(s.id);
    const oldWords = wordsOf(withoutOldFurniture(oldSection));
    const lost = minus(bag(oldWords), bag(wordsOf(newSection)), ...(fromContent ? [contentWords] : []));
    if (!lost.length) continue;
    const list = `${lost.slice(0, 80).join(' ')}${lost.length > 80 ? ' …' : ''}`;
    if (fromContent) notes.push(`${s.id}: ${lost.length} of ${oldWords.length} words of the old section are on no page of today (not on the new page, not in a content file): ${list}`);
    else problems.push(`lost text in ${s.id} (${lost.length} words): ${list}`);
  }

  // A correction note is an honest label: each one of the old page is on the new page, whole, in its section.
  // The word count above does not prove this in the two sections that read the content files.
  for (const s of SECTIONS) {
    const now = norm(sectionHtml(newHtml, s.id) ?? '');
    for (const m of (oldSectionOf(oldHtml, s.id) ?? '').matchAll(/<p\b[^>]*>\s*(?:<strong>)?\s*Correction\b[\s\S]*?<\/p>/g)) {
      const note = norm(m[0]);
      if (!now.includes(note)) problems.push(`lost text in ${s.id}: a correction note of the old page is not on the new page: "${note.slice(0, 100)}…"`);
    }
  }

  // ---- 3. the scores ----
  for (const review of reviews) {
    const card = cardOf(review);
    if (!card) { problems.push(`scores: the old page has no score card for "${review.data.channel}"`); continue; }
    const a = review.data.axes ?? {};
    const now = { overall: review.data.overall, axes: [a.contentQuality, a.consistency, a.replayValue, a.community, a.xFactor], verdict: norm(review.data.verdict) };
    // The numbers are the numbers of the old page. The verdict word is the word of the score table:
    // an old page that printed another word (issue #015: "80 GOOD") gets the word of the table, and a note.
    const byTable = verdictOf(now.overall);
    if (now.verdict !== byTable) {
      problems.push(`scores of "${review.data.channel}": the review file says ${now.overall} ${now.verdict.toUpperCase()}; the table of the magazine says ${byTable.toUpperCase()} for ${now.overall}`);
    } else if (card.overall === now.overall && card.axes.join() === now.axes.join() && card.verdict !== now.verdict) {
      notes.push(`scores of "${review.data.channel}": the old page printed ${card.overall} ${card.verdict.toUpperCase()}; the table of the magazine says ${byTable.toUpperCase()} for ${card.overall}, and the new page prints ${byTable.toUpperCase()}. The numbers are as printed.`);
    } else if (card.overall !== now.overall || card.axes.join() !== now.axes.join()) {
      // A later issue corrected the review (a score correction or re-evaluation), and the file has the
      // new numbers. The page still prints the scores of its day (the blocks are snapshots). The file
      // must say what this issue gave: its `history` has the overall that the old page printed.
      const then = (review.data.history ?? []).find((h) => numberOf(h.issue) === numberOf(issue));
      if (then && Number(then.score) === Number(card.overall)) {
        notes.push(`scores of "${review.data.channel}": the review file has the numbers of a later correction (${now.overall}); its history gives ${then.issue} the ${card.overall} that the page prints.`);
      } else {
        problems.push(`scores of "${review.data.channel}": the old page printed ${card.overall} ${card.verdict.toUpperCase()} (${card.axes.join(', ')}); the review file has ${now.overall} ${now.verdict.toUpperCase()} (${now.axes.join(', ')}). The rebuilt issue must print the scores of its day.`);
      }
    }
  }
  if (fight) {
    // The words of the section, with a space for each tag: two table cells side by side are two numbers.
    const oldFight = new Set(wordsOf(oldSectionOf(oldHtml, 'boss-fight') ?? ''));
    for (const side of ['scoresA', 'scoresB']) {
      for (const [axis, value] of Object.entries(fight.data[side] ?? {})) {
        if (!oldFight.has(String(value))) problems.push(`fight scores: ${side}.${axis} is ${value} in the fight file; the old Boss Fight section prints no ${value}`);
      }
    }
  }

  // The burst of the masthead shouts the count of reviews.
  const shouted = /<p class="burst[^"]*"><b>(\d+)<\/b>/.exec(newHtml)?.[1];
  const blocks = (sectionHtml(newHtml, 'player-profiles')?.match(/<article class="profile"/g) ?? []).length;
  if (shouted !== undefined && Number(shouted) !== blocks) problems.push(`the burst of the masthead says ${shouted}; the page has ${blocks} reviews`);
  if (blocks !== reviews.length) problems.push(`the page has ${blocks} review blocks; ${reviews.length} review files ${seconds.length ? 'are reviews of this issue' : 'name this issue'}${allReviews.length > reviews.length ? ' as a review of the page' : ''}`);

  // ---- 4. the ranking table ----
  const table = (html) => /<table class="top50-table">[\s\S]*?<\/table>/.exec(html)?.[0] ?? null;
  // The card build (issue #012): a table.rankings-table with styles in its cells. The new page prints it with
  // the cell names of the style file, so the two tables are compared row for row: the text of each cell.
  const oldRankings = /<table class="rankings-table">[\s\S]*?<\/table>/.exec(oldHtml)?.[0] ?? null;
  const cellsOf = (html) => [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map((row) => [...row[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map((cell) => decode(cell[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()).join(' | '));
  if (table(oldHtml)) {
    if (table(oldHtml) !== table(newHtml)) problems.push('the ranking table of the new page is not the table of the old page');
  } else if (oldRankings) {
    const was = cellsOf(oldRankings);
    const now = cellsOf(table(newHtml) ?? '');
    const at = was.findIndex((row, i) => row !== now[i]);
    if (was.length !== now.length) problems.push(`the ranking table of the new page has ${now.length} rows; the table of the old page has ${was.length}`);
    else if (at !== -1) problems.push(`the ranking table of the new page is not the table of the old page: row ${at} is "${now[at]}", and the old page prints "${was[at]}"`);
  } else notes.push('the old page has no table with class "top50-table"');

  return { problems, notes };
}

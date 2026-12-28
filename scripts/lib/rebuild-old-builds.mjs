/**
 * The older page builds, for the tool that rebuilds an old issue in the new
 * look (scripts/rebuild-issue-look.mjs).
 *
 * The rebuild tool reads the page build of #014 to #021: a `<section>` for
 * each part, with a `div.section-header`. An older page has another build.
 * This file turns the html of an older build into the html of the build that
 * the tool reads. It changes tags and class names only: no word is added,
 * none is changed, none is left out. The proof (scripts/lib/rebuild-check.mjs)
 * reads the real old page, not this html, so a fault of this file is found.
 *
 * The panel build (issue #013): each part is a `<div id="…" class="section-panel">`
 * that opens with a `div.section-title` (the name of the part) and a
 * `div.section-subtitle` ("// …", the line under the name).
 *   - The line under the name is the intro of the new section, with no "// ".
 *     In Cheat Codes the line is "label — headline": the headline is the
 *     headline, and the label is the intro.
 *   - An italic paragraph under that line opens the section (`p.old-lede`).
 */
import { SECTIONS } from './look89.mjs';
import { panelHtml } from './rebuild-check.mjs';

/** True for the html of a page in the panel build. */
export const isPanelBuild = (html) => panelHtml(html, 'press-start') !== null;

/** The elements `<tag class="… cls …">` of `html`: { open, inner, whole, attrs }. Nesting is handled. */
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
    const stop = c ? any.lastIndex : html.length;
    out.push({ attrs: m[1], inner: html.slice(open.lastIndex, end).trim(), whole: html.slice(m.index, stop) });
    open.lastIndex = stop;
  }
  return out;
}
const one = (html, tag, cls) => elements(html, tag, cls)[0] ?? null;
/** `html` with a new class name on each element that has the class `from`. */
const rename = (html, from, to) => html.replace(new RegExp(`class="${from}"`, 'g'), `class="${to}"`);
const DIVIDER = /<div class="pixel-divider-light"><\/div>/g;

/** The parts of the panel build that need more than a new class name. Each gets the html below the subtitle. */
const PANEL = {
  'press-start': (rest) => `<div class="prose">\n${rest}\n</div>`,

  'now-loading': (rest) => rest
    .replace(/<span class="news-tag">([\s\S]*?)<\/span>/g, '<div class="news-tag">$1</div>')
    .replace(/<p>/g, '<p class="news-body">'),

  // One interview runs from the name of its subject to the next divider.
  'time-capsule': (rest) => {
    const lede = /^\s*<p style="[^"]*">([\s\S]*?)<\/p>/.exec(rest);
    const talks = (lede ? rest.slice(lede[0].length) : rest).split(DIVIDER).filter((part) => part.trim());
    const renamed = (talk) => [
      ['tc-subject-header', 'tc-subject'], ['tc-years', 'tc-meta'], ['tc-label', 'tc-speaker tc-cw'],
      ['tc-person-label', 'tc-speaker tc-subj'], ['tc-text', 'tc-line'],
    ].reduce((html, [from, to]) => rename(html, from, to), talk);
    return `${lede ? `<p class="old-lede">${lede[1]}</p>\n` : ''}${talks.map((talk) => `<div class="tc-interview">${renamed(talk)}</div>`).join('\n')}`;
  },

  'player-profiles': (rest) => rename(rest, 'channel-name-big', 'channel-name'),

  // The line of the two names: a div with a style and no class, around the span.bf-vs.
  'boss-fight': (rest) => rest.replace(/<div style="[^"]*">(\s*<span\b[^>]*>[^<]*<\/span>\s*<span class="bf-vs">[^<]*<\/span>\s*<span\b[^>]*>[^<]*<\/span>\s*)<\/div>/, '<div class="bf-fighters">$1</div>'),

  // The box above the table ("ISSUE #013 CHANGES") is the first group of notes; each bold opening is one note.
  // The heading over the notes ("EDITORIAL NOTES") is a group heading as the others.
  'high-scores': (rest) => {
    const table = /<table class="top50-table">[\s\S]*?<\/table>/.exec(rest);
    if (!table) throw new Error('the panel build: High Scores has no table.top50-table');
    const box = one(rest.slice(0, table.index), 'div', 'editorial-note');
    let boxNotes = '';
    if (box) {
      const label = one(box.inner, 'div', 'editorial-note-label');
      const lines = box.inner.replace(label?.whole ?? '', '').split(/\s*(?:&nbsp;)?\|(?:&nbsp;)?\s*(?=<strong>)/).map((line) => line.trim()).filter(Boolean);
      boxNotes = `${label ? `<h4>${label.inner}</h4>\n` : ''}${lines.map((line) => `<p>${line}</p>`).join('\n')}\n`;
    }
    const below = rest.slice(table.index + table[0].length).replace(DIVIDER, '').replace(/<(\/?)h3>/g, '<$1h4>');
    return `${table[0]}\n<div class="prose">\n${boxNotes}${below}\n</div>`;
  },

  // A card: the name, the line of country, language and subject with the count of subscribers, the text.
  'hidden-levels': (rest) => {
    const lede = /^\s*<p style="[^"]*">([\s\S]*?)<\/p>/.exec(rest);
    const cards = elements(rest, 'div', 'hl-card').map((card) => {
      const head = one(card.inner, 'div', 'hl-header');
      if (!head) throw new Error('the panel build: a Hidden Levels card has no div.hl-header');
      const pick = one(head.inner, 'div', 'yob-pick');
      const subs = one(head.inner, 'div', 'hl-subs');
      const meta = /<div style="[^"]*">([\s\S]*?)<\/div>/.exec(head.inner);
      return [
        `<div class="hl-card${pick ? ' yobs-pick' : ''}">`,
        ...(pick ? [`<div class="hl-pick-badge">${pick.inner}</div>`] : []),
        `<div class="hl-name">${one(head.inner, 'div', 'hl-name').inner}</div>`,
        `<div class="hl-meta">${meta ? meta[1].trim() : ''}${subs ? ` <b>${subs.inner}</b>` : ''}</div>`,
        card.inner.replace(head.whole, '').trim(),
        '</div>',
      ].join('\n');
    });
    return `${lede ? `<p class="old-lede">${lede[1]}</p>\n` : ''}${cards.join('\n')}`;
  },

  'cheat-codes': (rest) => `<div class="prose">\n${rest}\n</div>`,

  'game-over': (rest) => [['go-item', 'go-trend'], ['go-trend-name', 'go-title'], ['go-killer-line', 'go-killshot']]
    .reduce((html, [from, to]) => rename(html, from, to), rest),

  // Yob's opening: the drawing goes (the new look has its own Yob); "YOB SPEAKS" and his words stay.
  'save-point': (rest) => {
    const head = one(rest, 'div', 'yob-header');
    let opening = '';
    if (head) {
      const lines = [...head.inner.replace(/<svg\b[\s\S]*?<\/svg>/g, '').matchAll(/<div style="[^"]*">([\s\S]*?)<\/div>/g)].map((m) => m[1].trim());
      if (lines.length !== 2) throw new Error(`the panel build: the opening of Yob has ${lines.length} lines; the tool knows two (a heading and his words)`);
      opening = `<div class="yob-speaks">${lines[0]}</div>\n<div class="yob-text">${lines[1]}</div>\n`;
    }
    const letters = [['letter-card', 'letter'], ['letter-text', 'letter-body'], ['yob-response', 'yob-reply']]
      .reduce((html, [from, to]) => rename(html, from, to), head ? rest.replace(head.whole, '') : rest)
      .replace(/<span class="stars">/g, '<span class="star-rating">')
      .replace(/<div class="yob-sign">([\s\S]*?)<\/div>/g, '<span class="yob-sign">$1</span>');
    return opening + letters;
  },

  'retro-ads': (rest) => {
    let html = rename(rest, 'ad-product', 'ad-name').replace(/<div class="ad-card"/g, '<div class="ad-box"');
    for (const body of elements(html, 'div', 'ad-body')) html = html.replace(body.whole, body.inner.replace(/<p>/g, '<p class="ad-body">'));
    return html.replace(/<div class="ad-fine">([\s\S]*?)<\/div>/g, '<p class="ad-fineprint">$1</p>');
  },
};

// ---------- the card build (issue #012) ----------

/**
 * The card build (issue #012): each part is a `<section id="…" class="tab-content">` that opens with a
 * `div.section-label` (the name of the part), a `div.section-title` (a headline of its own) and, in some
 * parts, one paragraph. The text stands in `div.content-card` boxes. Two parts have another name than
 * today: `special-feature` (Cheat Codes) and `yob` (Yob's Save Point).
 *   - The headline of each part is the headline of the new section.
 *   - The paragraph under it is the intro. In Boss Fight the line of the category is the intro.
 */
export const isCardBuild = (html) => /<section id="press-start" class="tab-content\b/.test(html);
/** The name of a section of today in the card build. */
export const CARD_IDS = { 'cheat-codes': 'special-feature', 'save-point': 'yob' };

const paras = (html) => [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => m[1].trim());
const bare = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const must = (value, what) => { if (!value) throw new Error(`the card build: ${what}`); return value; };

const CARD = {
  'press-start': (rest) => `<div class="prose">\n${must(one(rest, 'div', 'content-card'), 'Press Start has no div.content-card').inner}\n</div>`,

  'now-loading': (rest) => elements(rest, 'div', 'news-bite').map((bite) => {
    const body = paras(bite.inner);
    if (body.length !== 1) throw new Error(`the card build: a news item has ${body.length} paragraphs; the tool knows one`);
    return `<div class="news-item">\n<div class="news-headline">${one(bite.inner, 'div', 'news-headline').inner}</div>\n<p class="news-body">${body[0]}</p>\n</div>`;
  }).join('\n'),

  // A turn is a paragraph that opens with the name of the speaker and a colon. A stage direction is an <em> in brackets.
  'time-capsule': (rest) => elements(rest, 'div', 'content-card').map((card) => {
    const turns = [...card.inner.matchAll(/<p class="interview-([qa])">([\s\S]*?)<\/p>/g)].map((m) => {
      const who = /^([^:<]{1,30}:)\s*/.exec(m[2]);
      if (!who) throw new Error(`the card build: a turn of an interview has no speaker: "${bare(m[2]).slice(0, 60)}"`);
      const line = m[2].slice(who[0].length).replace(/<em>(\[[^<]*\])<\/em>/g, '<span class="tc-stage">$1</span>');
      return `<div class="tc-exchange"><div class="tc-speaker ${m[1] === 'q' ? 'tc-cw' : 'tc-subj'}">${who[1]}</div><div class="tc-line">${line}</div></div>`;
    });
    return [
      '<div class="tc-interview">',
      `<div class="tc-disclaimer">${must(one(card.inner, 'div', 'interview-disclaimer'), 'an interview has no disclaimer').inner}</div>`,
      `<div class="tc-subject">${one(card.inner, 'div', 'interview-subject-header').inner}</div>`,
      `<div class="tc-meta">${one(card.inner, 'div', 'interview-subject-meta').inner}</div>`,
      ...turns,
      '</div>',
    ].join('\n');
  }).join('\n'),

  // The tool reads the name of each review and the line under it. The text and the scores come from the review files.
  'player-profiles': (rest) => elements(rest, 'div', 'content-card').map((card) => {
    const scoreName = /<div class="score-card-header">\s*<span>([^<]*)<\/span>/.exec(card.inner);
    if (!scoreName) throw new Error('the card build: a review has no score card');
    return `<h3>${one(card.inner, 'div', 'interview-subject-header').inner}</h3>\n<p style="">${one(card.inner, 'div', 'interview-subject-meta').inner}</p>\n<span class="channel-name">${scoreName[1]}</span>`;
  }).join('\n'),

  'boss-fight': (rest) => `<div class="bf-fighters">${must(one(rest, 'div', 'boss-fight-fighters'), 'Boss Fight has no div.boss-fight-fighters').inner}</div>`,

  // The table gets the cell names that the style file knows (issue #013). Each cell keeps its text.
  // The boxes of notes above and below the table are the groups of notes; a bold first line is a group heading.
  'high-scores': (rest) => {
    const table = must(/<table class="rankings-table">[\s\S]*?<\/table>/.exec(rest), 'High Scores has no table.rankings-table');
    const head = /<thead>[\s\S]*?<\/thead>/.exec(table[0])?.[0] ?? '';
    const rows = [...table[0].replace(head, '').matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((row) => {
      const cells = [...row[1].matchAll(/<td\b([^>]*)>([\s\S]*?)<\/td>/g)];
      if (cells.length !== 5) throw new Error(`the card build: a row of the ranking table has ${cells.length} cells; the tool knows five`);
      const [rank, channel, score, genre] = cells.map((c) => c[2].replace(/<\/?(?:strong|span)\b[^>]*>/g, '').trim());
      const moveText = cells[4][2].replace(/<\/?span\b[^>]*>/g, '').trim();
      const kind = /rank-new/.test(cells[4][0]) ? 'new' : /rank-down/.test(cells[4][1]) ? 'down' : /rank-up/.test(cells[4][1]) ? 'up' : /rank-same/.test(cells[4][1]) ? 'none' : null;
      if (!kind) throw new Error(`the card build: the tool does not know the move cell of row ${rank}`);
      const cls = Number(rank) <= 3 ? ' class="top3"' : kind === 'new' ? ' class="new-entry"' : '';
      return `<tr${cls}><td class="rank-num">${rank}</td><td class="channel-cell">${channel}</td><td class="score-cell">${score}</td><td class="genre-cell">${genre}</td><td class="move-${kind}">${moveText}</td></tr>`;
    });
    const notes = elements(rest, 'div', 'content-card').map((card) => card.inner
      .replace(/<p style="font-weight:700;[^"]*">([\s\S]*?)<\/p>/g, '<h4>$1</h4>')
      .replace(/<p style="[^"]*">/g, '<p>')).join('\n');
    return `<table class="top50-table">\n${head}\n<tbody>\n${rows.join('\n')}\n</tbody>\n</table>\n<div class="prose">\n${notes}\n</div>`;
  },

  'hidden-levels': (rest) => elements(rest, 'div', 'hidden-level-card').map((card) => {
    const pick = one(card.inner, 'div', 'yob-pick-stamp');
    return [
      `<div class="hl-card${pick ? ' yobs-pick' : ''}">`,
      ...(pick ? [`<div class="hl-pick-badge">${pick.inner}</div>`] : []),
      `<div class="hl-name">${one(card.inner, 'div', 'interview-subject-header').inner}</div>`,
      `<div class="hl-meta">${one(card.inner, 'div', 'interview-subject-meta').inner} <b>${one(card.inner, 'div', 'sub-count').inner}</b></div>`,
      ...paras(card.inner).map((para) => `<p>${para}</p>`),
      '</div>',
    ].join('\n');
  }).join('\n'),

  // The boxes of the feature are one text. A bold first line of a box is a subhead; a paragraph that is one
  // bold line with a style is a smaller subhead. The box of the seven types is a run of paragraphs.
  'cheat-codes': (rest) => `<div class="prose">\n${elements(rest, 'div', 'content-card').map((card) => card.inner
    .replace(/<div style="[^"]*">([\s\S]*?)<\/div>/g, '$1')
    .replace(/<p style="font-weight:700;[^"]*">([\s\S]*?)<\/p>/g, '<h3>$1</h3>')
    .replace(/<p\b[^>]*>\s*<strong style="[^"]*Orbitron[^"]*">([^<]*)<\/strong>\s*<\/p>/g, '<h4>$1</h4>')
    .replace(/<strong style="[^"]*">/g, '<strong>')
    .replace(/<p style="[^"]*">/g, '<p>')).join('\n')}\n</div>`,

  'game-over': (rest) => rename(rename(rest, 'gameover-entry', 'go-trend'), 'gameover-title', 'go-title'),

  // A letter: who wrote it, the letter (one paragraph in italics), and the reply of Yob with the stars and his word.
  'save-point': (rest) => elements(rest, 'div', 'content-card').map((card) => {
    const reply = must(one(card.inner, 'div', 'yob-response'), 'a letter has no reply of Yob');
    const letter = paras(card.inner.replace(reply.whole, ''));
    const answer = paras(reply.inner);
    if (letter.length !== 1 || answer.length !== 1) throw new Error(`the card build: a letter has ${letter.length} paragraphs and a reply of ${answer.length}; the tool knows one and one`);
    return [
      '<div class="letter">',
      `<div class="letter-from">${one(card.inner, 'div', 'letter-from').inner}</div>`,
      `<div class="letter-body">${letter[0].replace(/^<em>([\s\S]*)<\/em>$/, '$1')}</div>`,
      `<div class="yob-reply">${answer[0]}</div>`,
      `<span class="star-rating">${one(reply.inner, 'span', 'yob-rating').inner}<span class="star-empty"></span></span>`,
      `<span class="verdict-tag">${one(reply.inner, 'span', 'yob-verdict').inner}</span>`,
      '</div>',
    ].join('\n');
  }).join('\n'),

  // The list of an ad is a run of lines with "►" and a line break: each line is one point of the list.
  'retro-ads': (rest) => elements(rest, 'div', 'retro-ad').map((ad) => [
    '<div class="ad-box">',
    `<div class="ad-name">${one(ad.inner, 'div', 'retro-ad-title').inner}</div>`,
    `<div class="ad-tagline">${one(ad.inner, 'div', 'retro-ad-tagline').inner}</div>`,
    ...paras(one(ad.inner, 'div', 'retro-ad-body').inner).map((para) => `<p class="ad-body">${para}</p>`),
    `<ul>${one(ad.inner, 'div', 'retro-ad-features').inner.split(/<br\s*\/?>/).map((line) => line.replace(/^\s*►\s*/, '').trim()).filter(Boolean).map((line) => `<li>${line}</li>`).join('')}</ul>`,
    `<div class="ad-cta">${one(ad.inner, 'div', 'retro-ad-price').inner}</div>`,
    `<p class="ad-fineprint">${one(ad.inner, 'div', 'retro-ad-disclaimer').inner}</p>`,
    '</div>',
  ].join('\n')).join('\n'),
};

function cardToSectionBuild(html) {
  let page = html;
  for (const { id } of SECTIONS) {
    const oldId = CARD_IDS[id] ?? id;
    const section = new RegExp(`<section id="${oldId}" class="tab-content[^"]*">([\\s\\S]*?)</section>`).exec(html);
    if (!section) continue; // an old issue can have fewer sections
    const inner = section[1]
      .replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, '') // the lines of the old tools
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/&(?![a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;');
    const label = one(inner, 'div', 'section-label');
    const title = one(inner, 'div', 'section-title');
    if (!label || !title) throw new Error(`the card build: the part "${oldId}" has no div.section-label or no div.section-title`);
    const rest = inner.slice(inner.indexOf(title.whole) + title.whole.length);
    // The paragraph under the headline, before the first box. In Boss Fight: the line of the category.
    const para = /^\s*<p style="[^"]*">([\s\S]*?)<\/p>/.exec(rest);
    const category = id === 'boss-fight' ? /<div class="boss-fight-header">\s*<div style="[^"]*">([^<]*)<\/div>/.exec(rest) : null;
    const intro = para?.[1] ?? category?.[1] ?? '';
    page = page.replace(section[0], () => [
      `<section id="${id}" class="tab-content">`,
      '<div class="section-header">',
      `<div class="section-label">${label.inner}</div>`,
      `<h2 class="section-title">${title.inner}</h2>`,
      ...(intro ? [`<p>${intro}</p>`] : []),
      '</div>',
      CARD[id](para ? rest.slice(para[0].length) : rest),
      '</section>',
    ].join('\n'));
  }
  return page;
}

// ---------- the block build (issue #007) ----------

/**
 * The block build (issue #007): each part is a `<section id="…" class="section-content">` that opens with a
 * `div.section-label` ("◄ SECTION 01 ►"), a `div.section-title` (the name of the part) and a
 * `div.section-divider`. Most parts have one `p.lead` under that: the intro. The text stands in `div.panel`
 * boxes and in blocks of their own (`news-item`, `hidden-channel`, `feature-chapter`, `trend-block`,
 * `letter-block`, `retro-ad`). Two parts have another name than today: `special-feature` (Cheat Codes) and
 * `yobs-save-point` (Yob's Save Point).
 *   - The title of the special feature ("SPECIAL FEATURE: …") is the headline of Cheat Codes, whole.
 *   - In Boss Fight the line of the category is the intro.
 *   - A review with a line "▲ MAJOR RE-SCORE // …" gets the first part of that line as its label.
 */
export const isBlockBuild = (html) => /<section id="press-start" class="section-content\b/.test(html);
/** The name of a section of today in the block build. */
export const BLOCK_IDS = { 'cheat-codes': 'special-feature', 'save-point': 'yobs-save-point' };

const need = (value, what) => { if (!value) throw new Error(`the block build: ${what}`); return value; };

const BLOCK = {
  // The letter: the first paragraph has the class "lead", and the last one is the sign-off of the editor.
  'press-start': (rest) => {
    const panel = need(one(rest, 'div', 'panel'), 'Press Start has no div.panel').inner;
    const last = [...panel.matchAll(/<p style="[^"]*">/g)].at(-1);
    if (!last || !/The Editor/.test(panel.slice(last.index)) || /<p\b/.test(panel.slice(last.index + 2))) {
      throw new Error('the block build: the letter of Press Start does not end with the sign-off of the editor');
    }
    const letter = `${panel.slice(0, last.index)}<p class="old-sign">${panel.slice(last.index + last[0].length)}`;
    return `<div class="prose">\n${letter.replace(/<p class="lead">/g, '<p>')}\n</div>`;
  },

  'now-loading': (rest) => elements(rest, 'div', 'news-item').map((item) => {
    const body = paras(item.inner);
    if (body.length !== 1) throw new Error(`the block build: a news item has ${body.length} paragraphs; the tool knows one`);
    return `<div class="news-item">\n<div class="news-headline">${need(one(item.inner, 'div', 'news-headline'), 'a news item has no headline').inner}</div>\n<p class="news-body">${body[0]}</p>\n</div>`;
  }).join('\n'),

  // An interview: a head (name, years, subject, disclaimer) and a box. The box opens with a paragraph in
  // italics that sets the scene; then come the blocks of one question and one answer.
  'time-capsule': (rest) => {
    const heads = elements(rest, 'div', 'interview-header');
    const boxes = elements(rest, 'div', 'panel');
    if (!heads.length || heads.length !== boxes.length) throw new Error(`the block build: Time Capsule has ${heads.length} interview heads and ${boxes.length} boxes`);
    return heads.map((head, i) => {
      const box = boxes[i].inner;
      const scene = /^\s*<p><em>([\s\S]*?)<\/em><\/p>/.exec(box);
      const blocks = elements(box, 'div', 'qa-block');
      const known = scene && box.slice(scene[0].length).replace(/\s+/g, '') === blocks.map((b) => b.whole).join('').replace(/\s+/g, '');
      if (!known) throw new Error(`the block build: interview ${i + 1} is not a scene paragraph and a run of div.qa-block`);
      const line = (html) => html.replace(/<span class="stage-direction">/g, '<span class="tc-stage">');
      const turns = blocks.flatMap((block) => {
        const parts = elements(block.inner, 'div').map((part) => [/class="([^"]*)"/.exec(part.attrs)?.[1], part.inner]);
        if (parts.map((part) => part[0]).join() !== 'qa-interviewer,qa-text,qa-subject,qa-text') throw new Error(`the block build: a block of interview ${i + 1} is not one question and one answer`);
        return [
          `<div class="tc-exchange"><div class="tc-speaker tc-cw">${parts[0][1]}</div><div class="tc-line">${line(parts[1][1])}</div></div>`,
          `<div class="tc-exchange"><div class="tc-speaker tc-subj">${parts[2][1]}</div><div class="tc-line">${line(parts[3][1])}</div></div>`,
        ];
      });
      return [
        '<div class="tc-interview">',
        `<div class="tc-disclaimer">${need(one(head.inner, 'div', 'interview-disclaimer'), 'an interview has no disclaimer').inner}</div>`,
        `<div class="tc-subject">${need(one(head.inner, 'div', 'interview-name'), 'an interview has no name').inner}</div>`,
        `<div class="tc-meta">${need(one(head.inner, 'div', 'interview-dates'), 'an interview has no years').inner}</div>`,
        `<div class="tc-meta">${need(one(head.inner, 'div', 'interview-topic'), 'an interview has no subject line').inner}</div>`,
        `<div class="tc-intro">${scene[1]}</div>`,
        ...turns,
        '</div>',
      ].join('\n');
    }).join('\n');
  },

  // The tool reads the name of each review and its label. The text and the scores come from the review files.
  'player-profiles': (rest) => elements(rest, 'div', 'panel').map((box) => {
    const name = need(one(box.inner, 'div', 'review-channel-name'), 'a review has no div.review-channel-name').inner;
    need(one(box.inner, 'div', 'scorecard'), `the review of ${name} has no score card`);
    const rescore = /<p style="[^"]*Press Start 2P[^"]*">\s*[▲▼]\s*([^<]*?)\s*\/\/[^<]*<\/p>/.exec(box.inner);
    return `<h3>${name}</h3>\n<p class="old-kicker">${rescore ? rescore[1] : ''}</p>\n<span class="channel-name">${name}</span>`;
  }).join('\n'),

  'boss-fight': (rest) => {
    const head = need(one(rest, 'div', 'boss-fight-header'), 'Boss Fight has no div.boss-fight-header').inner;
    const names = elements(head, 'div', 'fighter-name');
    const vs = one(head, 'div', 'vs-text');
    if (names.length !== 2 || !vs) throw new Error('the block build: the head of Boss Fight is not two names and a "VS"');
    return `<div class="bf-fighters"><span>${names[0].inner}</span> <span class="bf-vs">${vs.inner}</span> <span>${names[1].inner}</span></div>`;
  },

  // The table stays as it is. The box above it and the box below it are the groups of notes; the small
  // line in the game font that opens a box is the heading of its group.
  'high-scores': (rest) => {
    const table = need(/<table class="top50-table">[\s\S]*?<\/table>/.exec(rest), 'High Scores has no table.top50-table');
    const notes = elements(rest.replace(table[0], ''), 'div', 'panel').map((box) => box.inner
      .replace(/<p style="[^"]*Press Start 2P[^"]*">([\s\S]*?)<\/p>/g, '<h4>$1</h4>')
      .replace(/<(p|strong) style="[^"]*">/g, '<$1>')).join('\n');
    return `${table[0]}\n<div class="prose">\n${notes}\n</div>`;
  },

  'hidden-levels': (rest) => elements(rest, 'div', 'hidden-channel').map((card) => {
    const pick = one(card.inner, 'div', 'yob-pick-stamp');
    return [
      `<div class="hl-card${pick ? ' yobs-pick' : ''}">`,
      ...(pick ? [`<div class="hl-pick-badge">${pick.inner}</div>`] : []),
      `<div class="hl-name">${need(one(card.inner, 'div', 'hidden-channel-name'), 'a Hidden Levels card has no name').inner}</div>`,
      `<div class="hl-meta">${need(one(card.inner, 'div', 'hidden-channel-meta'), 'a Hidden Levels card has no line under its name').inner}</div>`,
      ...paras(card.inner).map((para) => `<p>${para}</p>`),
      '</div>',
    ].join('\n');
  }).join('\n'),

  // A chapter: its number ("◄ CHAPTER 01 ►") and its title are one subhead; then its paragraphs and quotes.
  'cheat-codes': (rest) => `<div class="prose">\n${elements(rest, 'div', 'feature-chapter').map((chapter) => {
    const num = need(one(chapter.inner, 'div', 'feature-chapter-num'), 'a chapter has no number');
    const title = need(one(chapter.inner, 'div', 'feature-chapter-title'), 'a chapter has no title');
    const text = chapter.inner.replace(num.whole, '').replace(title.whole, '').replace(/<strong style="[^"]*">/g, '<strong>').trim();
    return `<h3><span>${num.inner.replace(/[◄►]/g, '').trim()}</span> ${title.inner}</h3>\n${text}`;
  }).join('\n')}\n</div>`,

  'game-over': (rest) => [['trend-block', 'go-trend'], ['trend-name', 'go-title'], ['trend-kill-line', 'go-killshot']]
    .reduce((html, [from, to]) => rename(html, from, to), rest),

  // The box that opens the page: its first line is the big line, and its second line is the text under it.
  // A letter: who wrote it, the letter, and the reply of Yob with the stars and his word.
  'save-point': (rest) => {
    const box = one(rest, 'div', 'panel');
    let opening = '';
    if (box) {
      const lines = paras(box.inner);
      if (lines.length !== 2) throw new Error(`the block build: the box that opens Yob's page has ${lines.length} lines; the tool knows two`);
      opening = `<div class="yob-speaks">${lines[0]}</div>\n<div class="yob-text">${lines[1]}</div>\n`;
    }
    return opening + elements(rest, 'div', 'letter-block').map((letter) => {
      const reply = need(one(letter.inner, 'div', 'yob-response'), 'a letter has no reply of Yob');
      const rating = need(one(reply.inner, 'div', 'yob-rating'), 'a reply of Yob has no stars');
      const tag = need(one(rating.inner, 'span', 'yob-tag'), 'a reply of Yob has no word under the stars');
      const stars = rating.inner.replace(tag.whole, '').trim();
      const answer = paras(reply.inner);
      if (answer.length !== 1 || !/^★*☆*$/.test(stars)) throw new Error(`the block build: a reply of Yob has ${answer.length} paragraphs and the stars "${stars}"; the tool knows one paragraph and a row of ★ and ☆`);
      return [
        '<div class="letter">',
        `<div class="letter-from">${need(one(letter.inner, 'div', 'letter-from'), 'a letter has no line of its writer').inner}</div>`,
        `<div class="letter-body">${need(one(letter.inner, 'div', 'letter-text'), 'a letter has no text').inner}</div>`,
        `<div class="yob-reply">${answer[0]}</div>`,
        `<span class="star-rating">${stars.replace(/☆/g, '')}<span class="star-empty">${stars.replace(/★/g, '')}</span></span>`,
        `<span class="verdict-tag">${tag.inner}</span>`,
        '</div>',
      ].join('\n');
    }).join('\n');
  },

  'retro-ads': (rest) => elements(rest, 'div', 'retro-ad').map((ad) => [
    '<div class="ad-box">',
    `<div class="ad-name">${need(one(ad.inner, 'div', 'ad-title'), 'an ad has no name').inner}</div>`,
    `<div class="ad-tagline">${need(one(ad.inner, 'div', 'ad-tagline'), 'an ad has no line under its name').inner}</div>`,
    ...paras(ad.inner).map((para) => `<p class="ad-body">${para}</p>`),
    `<ul>${[...need(one(ad.inner, 'ul', 'ad-features'), 'an ad has no list').inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((li) => `<li>${li[1]}</li>`).join('')}</ul>`,
    `<div class="ad-cta">${need(one(ad.inner, 'div', 'ad-price'), 'an ad has no price line').inner}</div>`,
    `<p class="ad-fineprint">${need(one(ad.inner, 'div', 'ad-fine-print'), 'an ad has no small print').inner}</p>`,
    '</div>',
  ].join('\n')).join('\n'),
};

function blockToSectionBuild(html) {
  let page = html;
  for (const { id } of SECTIONS) {
    const oldId = BLOCK_IDS[id] ?? id;
    const section = new RegExp(`<section id="${oldId}" class="section-content[^"]*">([\\s\\S]*?)</section>`).exec(html);
    if (!section) continue; // an old issue can have fewer sections
    const inner = section[1]
      .replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, '') // the lines of the old tools
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/&(?![a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;');
    const label = one(inner, 'div', 'section-label');
    const title = one(inner, 'div', 'section-title');
    const divider = /<div class="section-divider"><\/div>/.exec(inner);
    if (!label || !title || !divider) throw new Error(`the block build: the part "${oldId}" has no div.section-label, no div.section-title or no div.section-divider`);
    const rest = inner.slice(divider.index + divider[0].length);
    // The paragraph under the name of the part. In Boss Fight: the line of the category.
    const lead = /^\s*<p class="lead"[^>]*>([\s\S]*?)<\/p>/.exec(rest);
    const category = id === 'boss-fight' ? /<div class="boss-fight-header">[\s\S]*?<p style="[^"]*">([^<]*)<\/p>/.exec(rest) : null;
    const intro = lead?.[1] ?? category?.[1] ?? '';
    const name = title.inner.replace(/<\/?span\b[^>]*>/g, '');
    page = page.replace(section[0], () => [
      `<section id="${id}" class="section-content">`,
      '<div class="section-header">',
      `<div class="section-label">${label.inner}</div>`,
      // The special feature has a title of its own: it is the headline. Each other title is the name of the part.
      id === 'cheat-codes' ? `<h2 class="section-title">${name}</h2>` : `<div class="section-name">${name}</div>`,
      ...(intro ? [`<p>${intro}</p>`] : []),
      '</div>',
      BLOCK[id](lead ? rest.slice(lead[0].length) : rest),
      '</section>',
    ].join('\n'));
  }
  return page;
}

/**
 * The first page of the section build (issue #014) writes five things with another tag than #015 to #021:
 * the speaker of an interview is a `span`, a headline of Now Loading and of Game Over is an `h3`, the text
 * of a letter is a `p`, and the line under "BOSS FIGHT" has a `span` with a style around "vs".
 * Each gets the tag of the later pages. No word changes.
 */
export function withLaterTags(html) {
  return html
    .replace(/<span class="(tc-speaker[^"]*)">([^<]*)<\/span>/g, '<div class="$1">$2</div>')
    .replace(/<h3 class="(news-headline|go-title)">([\s\S]*?)<\/h3>/g, '<div class="$1">$2</div>')
    .replace(/<p class="letter-body">([\s\S]*?)<\/p>/g, '<div class="letter-body">$1</div>')
    .replace(/(<div class="bf-subtitle">[^<]*)<span style="[^"]*">([^<]*)<\/span>/g, '$1$2');
}

/**
 * The html of an old page in the build that the rebuild tool reads. A page of
 * the build of #015 to #021 comes back as it is.
 */
export function toSectionBuild(html) {
  if (isCardBuild(html)) return cardToSectionBuild(html);
  if (isBlockBuild(html)) return blockToSectionBuild(html);
  if (!isPanelBuild(html)) return withLaterTags(html);
  let page = html;
  for (const { id } of SECTIONS) {
    const oldId = panelHtml(html, id) ? id : (id === 'save-point' ? 'yobs-save-point' : null);
    const panel = oldId && panelHtml(html, oldId);
    if (!panel) continue; // an old issue can have fewer sections
    let inner = panel.slice(panel.indexOf('>') + 1, panel.lastIndexOf('</div>'))
      .replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, '') // the lines of the old tools
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/&(?![a-zA-Z]+;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;'); // "Q&A" is "Q&amp;A" in right html
    const title = one(inner, 'div', 'section-title');
    const subtitle = one(inner, 'div', 'section-subtitle');
    if (!title || !subtitle) throw new Error(`the panel build: the part "${oldId}" has no div.section-title or no div.section-subtitle`);
    const rest = inner.slice(inner.indexOf(subtitle.whole) + subtitle.whole.length);
    const line = subtitle.inner.replace(/^\s*\/\/\s*/, '');
    const [label, headline] = id === 'cheat-codes' && line.includes(' — ') ? [line.slice(0, line.indexOf(' — ')), line.slice(line.indexOf(' — ') + 3)] : [line, ''];
    inner = [
      '<div class="section-header">',
      `<div class="section-label">${title.inner}</div>`,
      ...(headline ? [`<h2 class="section-title">${headline}</h2>`] : []),
      `<p>${label}</p>`,
      '</div>',
      PANEL[id](rest),
    ].join('\n');
    page = page.replace(panel, () => `<section id="${oldId}" class="section-panel">\n${inner}\n</section>`);
  }
  return page;
}

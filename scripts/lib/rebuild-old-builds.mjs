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

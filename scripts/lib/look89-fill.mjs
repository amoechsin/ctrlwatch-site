/**
 * Fill the open blocks of a new-look issue (design section 7.4): one review
 * block for each `<article class="profile">`, the fight block, and the cover.
 *
 * A review block or a fight block is a copy that is made once. A block that
 * is there stays as it is, unless `refresh` is true.
 */
import { MARKS } from './look89.mjs';
import { CutMarkError, shortParagraphs } from './look89-excerpt.mjs';
import { profileBlock, fightBlock, coverBlock } from './look89-blocks.mjs';
import { replaceFenced } from './fenced-inject.mjs';

const ARTICLE_RE = /<article class="(profile|fight)"([^>]*)>([\s\S]*?)<\/article>/g;

const attr = (attrs, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(attrs)?.[1] ?? '';
const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function withoutFence(inner, [start, end]) {
  const s = inner.indexOf(start);
  const e = inner.indexOf(end);
  return s === -1 || e === -1 ? inner : inner.slice(0, s) + inner.slice(e + end.length);
}

/**
 * @param {string} html   the issue file
 * @param {object} issue  the entry of `src/data/issues.js`
 * @param {object} io     loadReview(slug) and loadFight(slug) give
 *   { data, body } or null; hasCard(slug) says if public/cards/<slug>.png is
 *   there; cardBase is the address of the folder with the issue's card copies.
 * @returns {{ html: string, cards: string[], problems: string[] }}
 *   `cards` are the slugs whose card the caller copies. When `problems` is
 *   not empty the caller writes nothing.
 */
export async function fillIssue(html, issue, io) {
  const { refresh = false, loadReview, loadFight, hasCard } = io;
  const cardBase = io.cardBase ?? `/issues/${issue.slug}/cards/`;
  const problems = [];
  const cards = new Set();
  const cardSrc = (slug) => {
    cards.add(slug);
    return `${cardBase}${slug}.png`;
  };

  async function review(slug, attrs) {
    const file = `src/content/reviews/${slug}.md`;
    const entry = await loadReview(slug);
    if (!entry) return void problems.push(`the review block "${slug}" has no file ${file}`);
    if (!hasCard(slug)) {
      return void problems.push(`no Player Card public/cards/${slug}.png. Run \`npm run cards\`.`);
    }
    return profileBlock({
      slug,
      data: entry.data,
      paras: await shortParagraphs(entry.body, file),
      kicker: decode(attr(attrs, 'data-kicker')),
      issueSlug: issue.slug,
      cardSrc: cardSrc(slug),
    });
  }

  async function fight(slug) {
    const file = `src/content/vs/${slug}.md`;
    const entry = await loadFight(slug);
    if (!entry) return void problems.push(`the fight block "${slug}" has no file ${file}`);
    const card = (s) => (s && hasCard(s) ? cardSrc(s) : null);
    return fightBlock({
      slug,
      data: entry.data,
      paras: await shortParagraphs(entry.body, file),
      cardA: card(entry.data.slugA),
      cardB: card(entry.data.slugB),
    });
  }

  let out = '';
  let last = 0;
  for (const m of html.matchAll(ARTICLE_RE)) {
    const [whole, kind, attrs, inner] = m;
    if (inner.includes(MARKS[kind][0]) && !refresh) continue;
    const slug = attr(attrs, 'data-slug');
    let block;
    try {
      block = kind === 'profile' ? await review(slug, attrs) : await fight(slug);
    } catch (e) {
      if (!(e instanceof CutMarkError)) throw e;
      problems.push(e.message);
    }
    if (!block) continue;
    const rest = withoutFence(inner, MARKS[kind]).trimStart();
    out += html.slice(last, m.index) + `<article class="${kind}"${attrs}>\n${block}\n${rest}</article>`;
    last = m.index + whole.length;
  }
  out += html.slice(last);

  const [coverStart, coverEnd] = MARKS.cover;
  const withCover = replaceFenced(out, coverStart, coverEnd, coverBlock(issue));
  if (withCover !== null) out = withCover;
  else if (issue.hero) {
    problems.push('Press Start has no cover marks. Copy the two `ctrlwatch:cover` lines from the skeleton.');
  }

  return { html: out, cards: [...cards], problems };
}

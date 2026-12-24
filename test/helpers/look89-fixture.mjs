// Test data for the new look: one review, one fight, and a small new-look issue made from the skeleton.
import { readFileSync } from 'node:fs';
import { CUT_MARK } from '../../scripts/lib/look89.mjs';

export const SKELETON = '.claude/skill/ctrlwatch-html-generation/skeleton-89.html';
export const ISSUE = { slug: '099', number: '#099', title: 'THE TEST ISSUE', published: true, look: '89' };

export const words = (n, w = 'word') => Array.from({ length: n }, () => w).join(' ');

export const REVIEW = {
  data: {
    channel: 'Test Channel',
    dateline: '~1.2M subs (third-party tracker, Dec 2026) · test genre · active',
    genre: 'Test Genre',
    axes: { contentQuality: 90, consistency: 62, replayValue: 89, community: 89, xFactor: 93 },
    overall: 87,
    verdict: 'EXCELLENT',
    pullQuote: 'A quote about the "test" channel.',
    originatingIssue: '#099',
  },
  body: `First paragraph. ${words(118)}\n\nSecond paragraph. ${words(98)}\n\n${CUT_MARK}\n\n#### What It Does\n\nThe rest of the review.\n`,
};

export const FIGHT = {
  data: {
    channelA: 'Alpha', channelB: 'Beta', slugA: 'alpha', slugB: 'beta', winner: 'A',
    nickA: 'THE FACTORY', nickB: 'THE GARAGE', pullQuote: 'One wins.',
    scoresA: { contentQuality: 96, consistency: 52, replayValue: 92, community: 79, xFactor: 94, overall: 89 },
    scoresB: { contentQuality: 92, consistency: 52, replayValue: 88, community: 78, xFactor: 91, overall: 86 },
    originatingIssue: '#099',
  },
  body: `The fight starts. ${words(117)}\n\nThe fight goes on. ${words(56)}\n\n${CUT_MARK}\n\n| Tale of the Tape | Alpha | Beta |\n|---|---|---|\n| Subs | 1M | 2M |\n`,
};

/** The io of fillIssue, over the two fixtures above. */
export const io = (over = {}) => ({
  loadReview: async (slug) => (slug === 'test-channel' ? REVIEW : null),
  loadFight: async (slug) => (slug === 'alpha-vs-beta' ? FIGHT : null),
  hasCard: (slug) => slug !== 'beta', // Beta has no Player Card
  ...over,
});

/** The skeleton with real slugs and a ranking table of 50 rows. Nothing is filled. */
export function openIssue() {
  const rows = Array.from({ length: 50 }, (_, i) =>
    `      <tr><td class="rank">${i + 1}</td><td>Channel ${i + 1}</td><td class="score">${96 - i}</td><td class="genre">Genre</td><td class="movement mv-flat">—</td></tr>`).join('\n');
  return readFileSync(SKELETON, 'utf8')
    .replace('data-slug="CHANNEL-SLUG"', 'data-slug="test-channel"')
    .replace('data-slug="CHANNEL-A-VS-CHANNEL-B"', 'data-slug="alpha-vs-beta"')
    .replace(/<tbody>[\s\S]*?<\/tbody>/, `<tbody>\n${rows}\n    </tbody>`);
}

/** A complete issue file, as it is after `npm run ship:issue`. */
export async function shippedIssue() {
  // Loaded here, so that a test of one tool does not need the other tools.
  const { fillIssue } = await import('../../scripts/lib/look89-fill.mjs');
  const { withLook89Head } = await import('../../scripts/lib/look89-shell.mjs');
  const { subscribeHtml89, trustHtml89 } = await import('../../scripts/lib/look89-blocks.mjs');
  const { html, problems } = await fillIssue(openIssue(), ISSUE, io());
  if (problems.length) throw new Error(problems.join('; '));
  const head = '<!-- ctrlwatch:og:start -->\n<!-- ctrlwatch:og:end -->\n<!-- ctrlwatch:seo:start -->\n<!-- ctrlwatch:seo:end -->\n';
  const sub = `<!-- ctrlwatch:subscribe:start -->\n${subscribeHtml89()}\n<!-- ctrlwatch:subscribe:end -->\n`;
  const trust = `<!-- ctrlwatch:trust:start -->\n${trustHtml89('Fiction. The dead did not sit for interviews.')}\n<!-- ctrlwatch:trust:end -->\n`;
  return withLook89Head(html.replace('</head>', `${head}</head>`), 'aaaaaaaa', 'bbbbbbbb')
    .replace('<footer class="foot">', `${sub}<footer class="foot">`)
    .replace('</footer>', `${trust}</footer>`);
}

/** `ctx` for the checks: every file is there. */
export const allThere = { exists: () => true };

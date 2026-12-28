/**
 * A second review (owner decision D-059, 2026-12-28). An old page can print a
 * review of a channel whose review file names an older issue, the issue of its
 * first score (#018: OverSimplified, first reviewed in #012). The file is a
 * review of the page too. The rebuild tool and the cut-mark tool find it here;
 * the proof has the same rule in its own words (scripts/lib/rebuild-check.mjs).
 */
import { toSectionBuild } from './rebuild-old-builds.mjs';
import { sectionHtml } from './look89.mjs';

export const nameKey = (name) => String(name).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').toLowerCase().replace(/[^a-z0-9]+/g, '');
const numberOf = (n) => Number(String(n ?? '').replace(/\D/g, '')) || NaN;

/** The channel names of the score cards of the old Player Profiles section, as keys, in page order. */
export function cardNamesOf(oldHtml) {
  const sec = sectionHtml(toSectionBuild(oldHtml).replace(/<!--[\s\S]*?-->/g, ''), 'player-profiles') ?? '';
  return [...sec.matchAll(/<span class="channel-name"[^>]*>([\s\S]*?)<\/span>/g)].map((m) => nameKey(m[1]));
}

/**
 * @param {string[]} names   the keys of the channel names of the old page
 * @param {{slug: string, data: object}[]} mine    the review files that name the issue
 * @param {{slug: string, data: object}[]} others  each other review file
 * @param {string} issueNumber  "#018"
 * @returns the files of `others` that are a second review of the page
 */
export function secondReviewsOf(names, mine, others, issueNumber) {
  const has = (list, name) => list.find((f) => nameKey(f.data.channel) === name) ?? list.find((f) => nameKey(f.slug) === name);
  return names.filter((name) => !has(mine, name))
    .map((name) => has(others.filter((f) => numberOf(f.data.originatingIssue) < numberOf(issueNumber)), name))
    .filter(Boolean);
}

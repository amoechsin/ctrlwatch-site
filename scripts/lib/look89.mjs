/**
 * The new look ("Loud 1989") for issues #023 and later: the names that the
 * tools, the gate and the tests share.
 * Design: docs/superpowers/specs/2026-12-24-new-look-design.md
 */

/** The 11 sections, in page order. `c` is the colour token of the section. */
export const SECTIONS = [
  { id: 'press-start', tab: 'Press Start', c: 'red', sticker: 'st-press' },
  { id: 'now-loading', tab: 'Now Loading', c: 'blue', sticker: 'st-loading' },
  { id: 'time-capsule', tab: 'Time Capsule', c: 'green', sticker: 'st-capsule' },
  { id: 'player-profiles', tab: 'Player Profiles', c: 'yellow', sticker: 'st-profiles' },
  { id: 'boss-fight', tab: 'Boss Fight', c: 'red', sticker: 'st-boss' },
  { id: 'high-scores', tab: 'High Scores', c: 'blue', sticker: 'st-scores' },
  { id: 'hidden-levels', tab: 'Hidden Levels', c: 'green', sticker: 'st-levels' },
  { id: 'cheat-codes', tab: 'Cheat Codes', c: 'pink', sticker: 'st-cheats' },
  { id: 'game-over', tab: 'Game Over', c: 'ink', sticker: 'st-over' },
  { id: 'save-point', tab: "Yob's Save Point", c: 'pink', sticker: 'st-yob' },
  { id: 'retro-ads', tab: 'Retro Ads', c: 'yellow', sticker: 'st-ads' },
];

/** The fences that `inject:look` fills. */
export const MARKS = {
  profile: ['<!-- ctrlwatch:profile:start -->', '<!-- ctrlwatch:profile:end -->'],
  fight: ['<!-- ctrlwatch:fight:start -->', '<!-- ctrlwatch:fight:end -->'],
  cover: ['<!-- ctrlwatch:cover:start -->', '<!-- ctrlwatch:cover:end -->'],
};

/**
 * The first issue number in the new look. Issue #022 and lower keep the old
 * look (owner decision D-046); the gate fails a new-look issue below this
 * number that is not in LOOK89_REBUILT.
 */
export const LOOK89_FIRST = 23;

/**
 * The old issues that are rebuilt in the new look by an owner decision
 * (2026-12-25: issue #021 first, then the other old issues, the newest
 * first). The gate lets these be new-look issues below LOOK89_FIRST, and
 * fails one of them that has the old look. The tool and the recipe of a
 * rebuild: scripts/rebuild-issue-look.mjs.
 */
export const LOOK89_REBUILT = ['007', '012', '013', '014', '015', '016', '017', '018', '019', '020', '021'];

/** The line that ends the short text in a review file or a fight file. */
export const CUT_MARK = '<!-- more -->';

/** Words of short text the gate accepts (the writing rule is 200 to 300). */
export const SHORT_MIN = 120;
// A rebuilt old issue prints the opening of its old review, and the tool adds no word: some openings
// are shorter than SHORT_MIN (owner decision D-057, 2026-12-25). A new issue has SHORT_MIN.
export const SHORT_MIN_REBUILT = 60;
export const SHORT_MAX = 320;
/** The longest run of text with no break that the gate accepts. */
export const RUN_MAX = 200;

/**
 * The picture rule. A text section shows a drawn sign
 * (`<figure class="spot sign-NAME">`) about every 250 words. The gate
 * accepts PICTURE_MAX words of text with no picture. An interview is long
 * text too: the frame at its head is its first picture. In High Scores the
 * rule is for the notes below the chart: the text of a table is not counted.
 * In Yob's Save Point a reply opens with Yob's face, which the style file
 * draws: the start of a reply is a picture for this count (look89-text.mjs).
 * A review and a fight have their cards. A parody ad is short: each ad shows
 * one drawn sign, and the gate checks each ad (the owner's list of pictures,
 * D-051, names no price star).
 */
export const PICTURE_SECTIONS = [
  'press-start', 'now-loading', 'time-capsule', 'high-scores', 'hidden-levels', 'cheat-codes', 'game-over', 'save-point',
];
export const PICTURE_MAX = 350;
/** The drawn signs of `public/issues/_look89.css`. The first six are the shelves of Time Capsule. */
export const SIGNS = [
  'star', 'gear', 'book', 'column', 'flask', 'note',
  'screen', 'play', 'camera', 'eye', 'robot', 'chat', 'mail', 'heart',
  'cash', 'chart', 'clock', 'bolt', 'hammer', 'key', 'pad', 'warning', 'skull',
];

export const YOB_ADDRESS = 'yob@ctrl-watch.xyz';
export const REVIEWED_BY = 'Reviewed by: the C+W desk';

/** True for an `issues.js` entry in the new look. */
export const isLook89 = (issue) => issue?.look === '89';

/** True for an issue file in the new look. */
export const hasLook89Attr = (html) => /<html\b[^>]*\bdata-look="89"/i.test(html);

/** The html of one section, from its opening tag to its closing tag; null if absent. */
export function sectionHtml(html, id) {
  const open = new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>`).exec(html);
  if (!open) return null;
  const end = html.indexOf('</section>', open.index);
  return html.slice(open.index, end === -1 ? html.length : end + '</section>'.length);
}

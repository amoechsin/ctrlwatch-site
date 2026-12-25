/**
 * The drawn sign for a text, for the tool that rebuilds an old issue in the
 * new look (scripts/rebuild-issue-look.mjs).
 *
 * The page rule: "Take the sign that fits the subject. A sign appears one
 * time in a section." A writer picks by eye. This tool counts words: each
 * sign has a list of words, and the sign with the most hits in the text wins.
 * With no hit, the next free sign of a fixed order is taken. The same text
 * and the same signs before it give the same sign each time.
 */
import { SIGNS } from './look89.mjs';

/** The signs that a Time Capsule frame can show (the six shelves of the skeleton). */
export const SHELF_SIGNS = ['gear', 'book', 'star', 'column', 'flask', 'note'];

/** The words that call for each sign. A word is matched whole, with its common endings. */
const WORDS = {
  star: ['star', 'award', 'prize', 'champion', 'fame', 'famous', 'celebrity', 'winner', 'trophy', 'legend', 'hero'],
  gear: ['machine', 'engine', 'mechanism', 'mechanical', 'system', 'factory', 'workshop', 'gear', 'engineer', 'engineering'],
  book: ['book', 'essay', 'essayist', 'writer', 'author', 'novel', 'library', 'chapter', 'literature', 'prose', 'reader', 'page'],
  column: ['history', 'historian', 'empire', 'ancient', 'rome', 'roman', 'greek', 'century', 'museum', 'archive', 'court', 'institution'],
  flask: ['science', 'scientist', 'experiment', 'laboratory', 'lab', 'chemistry', 'physics', 'research', 'theory', 'study'],
  note: ['music', 'song', 'album', 'band', 'guitar', 'piano', 'melody', 'composer', 'singer', 'musician'],
  screen: ['screen', 'video', 'television', 'tv', 'upload', 'channel', 'stream', 'platform', 'youtube'],
  play: ['play', 'autoplay', 'viewer', 'view', 'episode', 'series', 'premiere', 'watch', 'playlist'],
  camera: ['camera', 'shot', 'film', 'footage', 'lens', 'edit', 'editing', 'documentary', 'photograph', 'cinema'],
  eye: ['eye', 'see', 'look', 'attention', 'thumbnail', 'notice', 'gaze', 'stare', 'visible'],
  robot: ['robot', 'ai', 'algorithm', 'automated', 'automation', 'bot', 'synthetic', 'generated', 'model'],
  chat: ['comment', 'talk', 'conversation', 'podcast', 'interview', 'argument', 'debate', 'reply', 'voice', 'speech'],
  mail: ['mail', 'letter', 'inbox', 'email', 'newsletter', 'post', 'address', 'envelope'],
  heart: ['love', 'heart', 'fan', 'community', 'care', 'kind', 'loyal', 'beloved', 'warm', 'tender'],
  cash: ['money', 'pay', 'paid', 'revenue', 'sponsor', 'advert', 'income', 'fund', 'dollar', 'patreon', 'cost', 'price', 'profit'],
  chart: ['chart', 'rank', 'ranking', 'number', 'data', 'percent', 'growth', 'subscriber', 'statistic', 'metric', 'score', 'count'],
  clock: ['time', 'hour', 'minute', 'year', 'month', 'week', 'schedule', 'late', 'wait', 'deadline', 'decade'],
  bolt: ['fast', 'speed', 'energy', 'power', 'electric', 'shock', 'sudden', 'viral', 'quick', 'lightning'],
  hammer: ['build', 'built', 'make', 'maker', 'craft', 'wood', 'hammer', 'repair', 'construct', 'tool'],
  key: ['key', 'secret', 'unlock', 'access', 'answer', 'solve', 'code', 'password', 'trick', 'method'],
  pad: ['game', 'gaming', 'controller', 'console', 'player', 'level', 'speedrun', 'nintendo', 'arcade'],
  warning: ['warning', 'danger', 'risk', 'lawsuit', 'scandal', 'problem', 'fail', 'wrong', 'mislead', 'controversy', 'beware'],
  skull: ['dead', 'death', 'die', 'dying', 'kill', 'killed', 'grave', 'extinct', 'funeral', 'corpse', 'ghost'],
};

/** With no word hit: a fixed order that does not put two like signs side by side. */
const ORDER = [
  'eye', 'clock', 'chat', 'star', 'key', 'bolt', 'heart', 'camera', 'chart', 'book', 'play', 'warning',
  'screen', 'cash', 'gear', 'mail', 'hammer', 'flask', 'column', 'robot', 'note', 'pad', 'skull',
];

const PATTERNS = Object.fromEntries(Object.entries(WORDS).map(([sign, list]) =>
  [sign, new RegExp(`\\b(?:${list.join('|')})(?:s|es|ed|ing)?\\b`, 'gi')]));

/**
 * The sign for `text` that is not in `used` (a Set of sign names). When each
 * sign is used, the count starts again: `used` is emptied.
 */
export function signFor(text, used = new Set()) {
  if (SIGNS.every((s) => used.has(s))) used.clear();
  const free = ORDER.filter((s) => !used.has(s));
  let best = null;
  let most = 0;
  for (const sign of free) {
    const hits = (String(text).match(PATTERNS[sign]) ?? []).length;
    if (hits > most) { best = sign; most = hits; }
  }
  return best ?? free[0];
}

/**
 * Count runs of body text in new-look issue html (gate check L4, and the word
 * counts of L5 and L6).
 *
 * A run is the body text between two breaks. A break is a pull quote, a box,
 * a picture, a heading or a label: an element whose tag is in BREAK_TAGS or
 * that has a class of BREAK_CLASSES. The text inside a break is not body text.
 *
 * The speaker tag of an interview (.who) is not a break: an interview needs a
 * pull quote or a box as each other section does (design section 6).
 */

const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'col']);

export const BREAK_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'nav', 'figure', 'img', 'svg',
  'table', 'blockquote', 'aside', 'ul', 'ol', 'hr', 'button',
]);

// Labels of the skeleton that are not one of the tags above.
export const BREAK_CLASSES = new Set([
  'tag', 'num', 'from', 'kicker', 'label', 'par', 'punch', 'stars',
  'stamp', 'go', 'tagline', 'price', 'badge', 'meta', 'handle', 'w1',
]);

export function wordCount(text) {
  const t = String(text).replace(/&[a-z#0-9]+;/gi, ' ').trim();
  return t ? t.split(/\s+/).length : 0;
}

/** → [{ words, startsWith }]: each run of body text in `html`, in page order. */
export function textRuns(html) {
  const src = String(html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  const runs = [];
  let cur = { words: 0, startsWith: '' };
  const flush = () => {
    if (cur.words) runs.push(cur);
    cur = { words: 0, startsWith: '' };
  };
  const open = []; // the open elements: { tag, isBreak }
  const inBreak = () => open.some((e) => e.isBreak);
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g;
  let m;
  while ((m = re.exec(src))) {
    if (m[4] !== undefined) {
      if (inBreak()) continue;
      const w = wordCount(m[4]);
      if (!w) continue;
      if (!cur.words) cur.startsWith = m[4].trim().slice(0, 60);
      cur.words += w;
      continue;
    }
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    if (m[1] === '/') {
      for (let i = open.length - 1; i >= 0; i--) {
        if (open[i].tag === tag) { open.length = i; break; }
      }
      continue;
    }
    const classes = (/\bclass="([^"]*)"/.exec(attrs)?.[1] ?? '').split(/\s+/);
    const isBreak = BREAK_TAGS.has(tag) || classes.some((c) => BREAK_CLASSES.has(c));
    if (isBreak && !inBreak()) flush();
    if (!VOID.has(tag) && !attrs.trimEnd().endsWith('/')) open.push({ tag, isBreak });
  }
  flush();
  return runs;
}

/** The longest run of body text in `html`, in words. */
export const longestRun = (html) => Math.max(0, ...textRuns(html).map((r) => r.words));

/** All the body text in `html`, in words. */
export const bodyWords = (html) => textRuns(html).reduce((n, r) => n + r.words, 0);

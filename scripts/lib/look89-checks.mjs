/**
 * The gate checks of a new-look issue, L1 to L10 (design section 7.6).
 * Each check takes the issue html and returns a list of problems. An empty
 * list means the check passed. `npm run verify` runs them.
 */
import {
  SECTIONS, MARKS, SHORT_MIN, SHORT_MIN_REBUILT, SHORT_MAX, RUN_MAX, PICTURE_SECTIONS, PICTURE_MAX, YOB_ADDRESS, REVIEWED_BY,
  LOOK89_FIRST, LOOK89_REBUILT, sectionHtml, hasLook89Attr, isLook89,
} from './look89.mjs';
import { textRuns, pictureRuns, bodyWords, PICTURE_TAGS } from './look89-text.mjs';
import { parseTop50 } from './top50-parse.mjs';

const count = (html, needle) => html.split(needle).length - 1;
// The notes for the writer go; the fence marks stay.
const noNotes = (html) => html.replace(/<!--(?! ctrlwatch:)[\s\S]*?-->/g, '');
const articles = (html, kind) =>
  [...html.matchAll(new RegExp(`<article class="${kind}[^"]*"([^>]*)>([\\s\\S]*?)</article>`, 'g'))]
    .map((m) => ({ attrs: m[1], inner: m[2] }));
const slugOf = (attrs) => /\bdata-slug="([^"]*)"/.exec(attrs)?.[1] ?? '';
const shortWords = (inner) => bodyWords(/<div class="short cols">([\s\S]*?)<\/div>/.exec(inner)?.[1] ?? '');

// A block is a copy, made once: a change to the content file reaches the issue only with --refresh.
const REPAIR_SHORT = 'Change the text above the cut mark in the content file. Then run `npm run inject:look -- --refresh=<issue number>`.';

/**
 * A rebuilt old issue (`ctx.rebuiltIssue`, owner decision D-057) has two exceptions: its short text can
 * start at SHORT_MIN_REBUILT words, and it shows the sections that its old page has. A check of a
 * section that such an issue does not have is left out; each other rule holds.
 */
const shortMin = (ctx) => (ctx?.rebuiltIssue ? SHORT_MIN_REBUILT : SHORT_MIN);
const lacks = (html, id, ctx) => ctx?.rebuiltIssue === true && !sectionHtml(noNotes(html), id);

function shortLength(what, words, ctx) {
  const min = shortMin(ctx);
  return words < min || words > SHORT_MAX
    ? [`${what}: the short text is ${words} words; the gate accepts ${min} to ${SHORT_MAX}. ${REPAIR_SHORT}`]
    : [];
}

/** L1 — the file is marked as new look and has no style code of its own. */
export function checkL1(html) {
  const p = [];
  if (!hasLook89Attr(html)) p.push('L1: <html> has no data-look="89"');
  if (/<style\b/i.test(html)) p.push('L1: the file has a <style> block; a new-look issue has no style code of its own');
  return p;
}

const ONCE = [
  '<!-- ctrlwatch:og:start -->', '<!-- ctrlwatch:seo:start -->',
  '<!-- ctrlwatch:subscribe:start -->', '<!-- ctrlwatch:trust:start -->',
  '/issues/_look89.css?v=', '/issues/_look89.js?v=', 'cw-mode-v7',
  MARKS.fight[0], 'gc.zgo.at/count.js',
];
const NEVER = [
  '/issues/_shell.css', 'cw-mode-v6', '<!-- ctrlwatch:tabhash:start -->',
  '<!-- ctrlwatch:top50link:start -->', '<!-- ctrlwatch:reviewlinks:start -->',
  '<!-- ctrlwatch:vslink:start -->',
];

/** L2 — the fences and the markers. */
export function checkL2(html, ctx) {
  const p = [];
  for (const marker of ONCE) {
    const n = count(html, marker);
    const want = marker === MARKS.fight[0] && lacks(html, 'boss-fight', ctx) ? 0 : 1;
    if (n !== want) p.push(`L2: expected exactly ${want} × "${marker}", found ${n}`);
  }
  for (const marker of NEVER) {
    if (html.includes(marker)) p.push(`L2: "${marker}" belongs to the old look and must not be in a new-look issue`);
  }
  const open = articles(noNotes(html), 'profile').length;
  const filled = count(html, MARKS.profile[0]);
  if (open === 0 && !lacks(html, 'player-profiles', ctx)) p.push('L2: no review block (<article class="profile">)');
  if (filled !== open) p.push(`L2: ${open} review block(s), ${filled} filled; run \`npm run inject:look\``);
  return p;
}

/** L3 — masthead and tabs first; the 11 sections in order, each with its sticker and its tab. */
export function checkL3(html, ctx) {
  const p = [];
  const body = noNotes(html);
  const mast = body.indexOf('<header class="mast"');
  const tabsAt = body.indexOf('<nav class="tabs"');
  const first = body.indexOf('<section');
  if (mast === -1 || tabsAt === -1 || !(mast < tabsAt && tabsAt < first)) {
    p.push('L3: the masthead and the tab bar must come before the first section, in that order');
  }
  const tabBar = tabsAt === -1 ? '' : body.slice(tabsAt, body.indexOf('</nav>', tabsAt));
  let last = -1;
  if (ctx?.rebuiltIssue && !SECTIONS.some((s) => sectionHtml(body, s.id))) p.push('L3: the page has no section');
  for (const s of SECTIONS) {
    const sec = sectionHtml(body, s.id);
    if (!sec && ctx?.rebuiltIssue) {
      if (tabBar.includes(`href="#${s.id}"`)) p.push(`L3: the tab bar has a tab for "${s.id}", and the page has no such section`);
      continue;
    }
    if (!sec) { p.push(`L3: section "${s.id}" is missing`); continue; }
    const at = body.indexOf(sec);
    if (at < last) p.push(`L3: section "${s.id}" is out of order`);
    last = at;
    if (!sec.includes(`class="sticker ${s.sticker}"`)) p.push(`L3: section "${s.id}" has no sticker (${s.sticker})`);
    if (!tabBar.includes(`href="#${s.id}"`)) p.push(`L3: the tab bar has no tab for "${s.id}"`);
  }
  return p;
}

/** L4 — the break rule: no run of text above RUN_MAX words. */
export function checkL4(html) {
  const p = [];
  for (const s of SECTIONS) {
    for (const run of textRuns(sectionHtml(html, s.id) ?? '')) {
      if (run.words > RUN_MAX) {
        p.push(`L4: ${s.id}: ${run.words} words with no break (limit ${RUN_MAX}), from "${run.startsWith}"`);
      }
    }
  }
  return p;
}

/** L5 — each review block: length, card file, review page, the "Reviewed by" line. */
export function checkL5(html, ctx) {
  const { exists } = ctx;
  const p = [];
  for (const { attrs, inner } of articles(noNotes(html), 'profile')) {
    const slug = slugOf(attrs);
    if (!inner.includes(MARKS.profile[0])) continue; // L2 reports an empty block
    const what = `L5: review "${slug}"`;
    p.push(...shortLength(what, shortWords(inner), ctx));
    const card = /<figure class="card"><img src="([^"]+)"/.exec(inner)?.[1];
    if (!card || !exists(`public${card}`)) p.push(`${what}: the card file public${card ?? ''} is missing`);
    if (!inner.includes(`href="/reviews/${slug}/"`) || !exists(`src/content/reviews/${slug}.md`)) {
      p.push(`${what}: no link to a review page that exists (/reviews/${slug}/)`);
    }
    if (!inner.includes(REVIEWED_BY)) p.push(`${what}: the line "${REVIEWED_BY}" is missing`);
  }
  return p;
}

/** L6 — the fight block: length and fight page. */
export function checkL6(html, ctx) {
  const { exists } = ctx;
  const p = [];
  for (const { attrs, inner } of articles(noNotes(html), 'fight')) {
    const slug = slugOf(attrs);
    if (!inner.includes(MARKS.fight[0])) { p.push(`L6: the fight block "${slug}" is empty; run \`npm run inject:look\``); continue; }
    const what = `L6: fight "${slug}"`;
    p.push(...shortLength(what, shortWords(inner), ctx));
    if (!inner.includes(`href="/vs/${slug}/"`) || !exists(`src/content/vs/${slug}.md`)) {
      p.push(`${what}: no link to a fight page that exists (/vs/${slug}/)`);
    }
  }
  return p;
}

/** L7 — the "Write to Yob" coupon. */
export function checkL7(html, ctx) {
  if (lacks(html, 'save-point', ctx)) return [];
  const sec = sectionHtml(html, 'save-point') ?? '';
  return sec.includes('class="coupon"') && sec.includes(`href="mailto:${YOB_ADDRESS}"`)
    ? []
    : [`L7: #save-point has no coupon with mailto:${YOB_ADDRESS}`];
}

/** L8 — the honest labels: "PARODY AD" on each ad, the fiction warning in each interview. */
export function checkL8(html, ctx) {
  const p = [];
  const ads = articles(sectionHtml(html, 'retro-ads') ?? '', 'ad');
  if (!ads.length && !lacks(html, 'retro-ads', ctx)) p.push('L8: #retro-ads has no ad (<article class="ad">)');
  ads.forEach((ad, i) => {
    if (!ad.inner.includes('>PARODY AD<')) p.push(`L8: ad ${i + 1} has no "PARODY AD" label`);
  });
  const talks = articles(sectionHtml(html, 'time-capsule') ?? '', 'interview');
  if (!talks.length && !lacks(html, 'time-capsule', ctx)) p.push('L8: #time-capsule has no interview (<article class="interview">)');
  talks.forEach((talk, i) => {
    if (!/⚠ SATIRICAL \/ FICTIONAL — [^<]+ did not participate in this Q&amp;A\./.test(talk.inner)) {
      p.push(`L8: interview ${i + 1} has no fiction warning`);
    }
  });
  return p;
}

/** L9 — the ranking table parses, and High Scores links to the live Top 50. */
export function checkL9(html, ctx) {
  const p = [];
  if (lacks(html, 'high-scores', ctx)) return p;
  const rows = parseTop50(html).length;
  if (rows < 40) p.push(`L9: the ranking table does not parse to 40 rows or more (got ${rows})`);
  if (!(sectionHtml(html, 'high-scores') ?? '').includes('href="/top50/"')) {
    p.push('L9: #high-scores has no link to /top50/');
  }
  return p;
}

const PICTURE_TAG = new RegExp(`<(?:${[...PICTURE_TAGS].join('|')})\\b`);

/**
 * L10 — the picture rule: in a text section, no run of text above PICTURE_MAX
 * words with no picture. And each parody ad shows a picture: an ad is short,
 * so a word count does not find an ad that has none.
 */
export function checkL10(html) {
  const p = [];
  for (const id of PICTURE_SECTIONS) {
    for (const run of pictureRuns(sectionHtml(html, id) ?? '')) {
      if (run.words > PICTURE_MAX) {
        p.push(`L10: ${id}: ${run.words} words with no picture (limit ${PICTURE_MAX}), from "${run.startsWith}"`);
      }
    }
  }
  const ads = (sectionHtml(html, 'retro-ads') ?? '').split('<article class="ad">').slice(1);
  ads.forEach((part, i) => {
    const ad = part.split('</article>')[0];
    if (PICTURE_TAG.test(ad)) return;
    const name = (/<h3>([\s\S]*?)<\/h3>/.exec(ad)?.[1] ?? '').replace(/<[^>]+>/g, '').trim();
    p.push(`L10: retro-ads: ad ${i + 1} shows no picture ("${name}")`);
  });
  return p;
}

/** All the checks. `ctx.exists(path)` says if a file of the repo is there. */
export function checkLook89(html, ctx) {
  return [
    ...checkL1(html), ...checkL2(html, ctx), ...checkL3(html, ctx), ...checkL4(html),
    ...checkL5(html, ctx), ...checkL6(html, ctx), ...checkL7(html, ctx),
    ...checkL8(html, ctx), ...checkL9(html, ctx), ...checkL10(html),
  ];
}

/**
 * What `npm run verify` runs for each published issue. The mark in the file
 * and the entry in issues.js must agree. A new-look issue has the number
 * LOOK89_FIRST or higher, and an issue with that number or higher is a
 * new-look issue (the robot built #021 from a copy of the page of #020).
 * The one exception both ways is an issue of LOOK89_REBUILT: an old issue
 * that the owner had rebuilt in the new look. `ctx.rebuilt` is that list for
 * a test; the gate gives none and gets LOOK89_REBUILT.
 * An old issue then has no more checks here; a new-look issue gets L1 to L10.
 * A rebuilt old issue gets them with its two exceptions (`ctx.rebuiltIssue`).
 */
export function lookProblems(issue, html, ctx) {
  const rebuilt = ctx?.rebuilt ?? LOOK89_REBUILT;
  const inFile = hasLook89Attr(html);
  const inData = isLook89(issue);
  if (inFile !== inData) {
    return [`L1: issues.js says ${inData ? "look: '89'" : 'the old look'}, but the file ${inFile ? 'has' : 'does not have'} data-look="89"`];
  }
  if (inData && Number(issue.slug) < LOOK89_FIRST && !rebuilt.includes(issue.slug)) {
    const first = String(LOOK89_FIRST).padStart(3, '0');
    return [`L1: issue #${issue.slug} is below #${first}, the first new-look issue. #022 and lower keep the old look.`];
  }
  if (!inData && rebuilt.includes(issue.slug)) {
    return [`L1: issue #${issue.slug} is rebuilt in the new look. Give it look: '89' in src/data/issues.js.`];
  }
  if (!inData && Number(issue.slug) >= LOOK89_FIRST) {
    const first = String(LOOK89_FIRST).padStart(3, '0');
    return [`L1: issue #${issue.slug} is a new-look issue (#${first} and later). Give it look: '89' in src/data/issues.js, and build its page from the skeleton, as .claude/skill/ctrlwatch-html-generation/SKILL.md says.`];
  }
  return inData ? checkLook89(html, { ...ctx, rebuiltIssue: Number(issue.slug) < LOOK89_FIRST }) : [];
}

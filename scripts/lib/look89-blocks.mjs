/**
 * The html that the tools write into a new-look issue: the review block, the
 * fight block, the cover, the subscribe banner and the trust legend.
 * No colour and no font is named here. `public/issues/_look89.css` gives the look.
 */
import { escapeHtml } from './escape.mjs';
import { MARKS, REVIEWED_BY } from './look89.mjs';
import { bodyWords } from './look89-text.mjs';

const HOST = 'ctrl-watch.xyz';

const AXES = [
  ['contentQuality', 'Content Quality'],
  ['consistency', 'Consistency'],
  ['replayValue', 'Replay Value'],
  ['community', 'Community'],
  ['xFactor', 'X-Factor'],
];

const fence = ([start, end], lines) => [start, ...lines, end].join('\n');

const goButton = (label, path) =>
  `<a class="go" href="${path}"><span>${label}</span><small>${HOST}${path}</small></a>`;

// The quote goes between two paragraphs, at the place that leaves the shortest
// longest run of text. With one paragraph it goes after it.
function withQuote(paras, quote, cls) {
  if (!quote) return paras;
  const q = `<blockquote class="${cls}">${escapeHtml(quote)}</blockquote>`;
  const words = paras.map((p) => bodyWords(p));
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  let at = paras.length;
  let longest = Infinity;
  for (let i = 1; i < paras.length; i++) {
    const run = Math.max(sum(words.slice(0, i)), sum(words.slice(i)));
    if (run < longest) { at = i; longest = run; }
  }
  return [...paras.slice(0, at), q, ...paras.slice(at)];
}

/**
 * The number of letters in the longest word of a name. The style file reads
 * it (`--len`) to make a long name of one word fit a narrow page.
 */
const longestWord = (name) => Math.max(1, ...String(name).split(/\s+/).map((word) => [...word].length));

/**
 * The review block of one `<article class="profile">`.
 * `data` is the frontmatter of the review file. `paras` is the short text as
 * html paragraphs. `cardSrc` is the address of the Player Card.
 */
export function profileBlock({ slug, data, paras, kicker, issueSlug, cardSrc }) {
  const low = data.verdict === 'GAME OVER';
  const facts = [
    `${REVIEWED_BY} · issue #${issueSlug}`,
    ...String(data.dateline ?? '').split(' · ').map((s) => s.trim()).filter(Boolean),
  ];
  const channel = escapeHtml(data.channel);
  return fence(MARKS.profile, [
    '<header class="p-head">',
    ...(kicker ? [`<p class="kicker">${escapeHtml(kicker)}</p>`] : []),
    `<h3 class="name" style="--len:${longestWord(data.channel)}">${channel}</h3>`,
    '<div class="name-rule" aria-hidden="true"></div>',
    '</header>',
    '<div class="short cols">',
    `<ul class="facts">${facts.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`,
    ...withQuote(paras, data.pullQuote, 'pq'),
    '</div>',
    '<aside class="scorebox">',
    '<h4>Scores</h4>',
    '<div class="rows">',
    ...AXES.map(([key, label]) =>
      `<div class="row"><span>${label}</span><span class="track"><span class="fill" style="--v:${data.axes[key]}"></span></span><span class="val">${data.axes[key]}</span></div>`),
    '</div>',
    '<div class="overall">',
    `<div class="star star-16${low ? ' low' : ''}"><span class="n">${data.overall}<i>%</i></span><span class="l">OVERALL</span></div>`,
    `<p class="stamp${low ? ' bad' : ''}"><small>C+W VERDICT</small><span>${data.verdict}</span></p>`,
    '</div>',
    '</aside>',
    `<figure class="card"><img src="${cardSrc}" width="744" height="1040" loading="lazy" alt="Player Card of ${channel}: overall ${data.overall}, ${data.verdict}"></figure>`,
    `<p class="after">${goButton('Read the full review', `/reviews/${slug}/`)}</p>`,
  ]);
}

function corner(side, name, nick, overall, cardSrc) {
  const n = escapeHtml(name);
  return `<div class="corner ${side}">` +
    (cardSrc ? `<img src="${cardSrc}" width="744" height="1040" loading="lazy" alt="Player Card of ${n}">` : '') +
    `<div><p class="bname" style="--len:${longestWord(name)}">${n}</p>` +
    (nick ? `<span class="nick">${escapeHtml(nick)}</span>` : '') +
    `<span class="ov">${overall}</span></div></div>`;
}

/**
 * The fight block of `<article class="fight">`. `data` is the frontmatter of
 * the fight file. `cardA` and `cardB` are card addresses, or null for a
 * fighter with no Player Card.
 */
export function fightBlock({ slug, data, paras, cardA, cardB }) {
  const a = data.scoresA;
  const b = data.scoresB;
  const [winName, winScore, loseScore] = data.winner === 'A'
    ? [data.channelA, a.overall, b.overall]
    : [data.channelB, b.overall, a.overall];
  return fence(MARKS.fight, [
    '<header class="ring">',
    corner('ca', data.channelA, data.nickA, a.overall, cardA),
    '<div class="vs-wrap sh" aria-hidden="true"><div class="vs star-12">VS</div></div>',
    corner('cb', data.channelB, data.nickB, b.overall, cardB),
    '</header>',
    '<table class="rounds">',
    '<caption>Round by round</caption>',
    ...AXES.map(([key, label]) =>
      `<tr><td class="v${a[key] > b[key] ? ' w' : ''}">${a[key]}</td>` +
      `<td class="tk l"><i style="--v:${a[key]}"></i></td>` +
      `<th scope="row" class="ax">${label}</th>` +
      `<td class="tk r"><i style="--v:${b[key]}"></i></td>` +
      `<td class="v${b[key] > a[key] ? ' w' : ''}">${b[key]}</td></tr>`),
    '</table>',
    '<div class="short cols">',
    ...withQuote(paras, data.pullQuote, 'pq blue'),
    '</div>',
    '<div class="winner">',
    `<p class="w1"><small>THE WINNER</small>${escapeHtml(winName.toUpperCase())} · ${winScore}–${loseScore}</p>`,
    goButton('Read the full fight', `/vs/${slug}/`),
    '</div>',
  ]);
}

/** The cover fence of Press Start. With no `hero` the fence is empty. */
export function coverBlock(issue) {
  if (!issue.hero) return fence(MARKS.cover, []);
  const title = escapeHtml(issue.title);
  return fence(MARKS.cover, [
    `<figure class="cover"><img src="/covers/${issue.slug}-page.jpg" width="720" height="960" alt="The painted cover of CTRL+WATCH issue ${issue.number}, ${title}"><figcaption>The cover of issue ${issue.number}.</figcaption></figure>`,
  ]);
}

/** The subscribe banner, with the words of today's banner. */
export function subscribeHtml89() {
  return '<aside class="subscribe">' +
    '<h3>NEXT ISSUE, NO ALGORITHM</h3>' +
    '<p>One email per issue — new reviews, the Top 50 shakeup, and whatever Yob is angry about.</p>' +
    '<a class="go" href="/#subscribe"><span>[INSERT COIN ▶] SUBSCRIBE</span></a>' +
    '</aside>';
}

/** The trust legend, with the words of today's legend. */
export function trustHtml89(timeCapsuleLine) {
  const box = (tag, text) => `<div><b>${tag}</b>${text}</div>`;
  return '<div class="legend">' +
    "<h3>WHAT'S REAL HERE</h3>" +
    '<div class="lg">' +
    box('REVIEWS · TOP 50 · BOSS FIGHTS', 'Real channels. Real scores. Real opinions.') +
    box('TIME CAPSULE', timeCapsuleLine) +
    box('LETTERS &amp; STAFF', 'Dramatized. Yob is a green blob.') +
    box('NOW LOADING · RETRO ADS', 'Satire.') +
    box('HIDDEN LEVELS (#001–#016)', 'Fictional channels. Real small-channel picks from #017 onward.') +
    '</div>' +
    '<p class="how"><a href="/about#how-this-is-made">How this magazine is made →</a></p>' +
    '</div>';
}

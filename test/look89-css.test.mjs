// What a test can know about public/issues/_look89.css: the colours of the
// design, and the rules "no small text" and "no animation". The look itself
// is checked on screenshots.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SECTIONS, SIGNS } from '../scripts/lib/look89.mjs';
import { fillIssue } from '../scripts/lib/look89-fill.mjs';
import { subscribeHtml89, trustHtml89 } from '../scripts/lib/look89-blocks.mjs';
import { ISSUE, SKELETON, io, openIssue } from './helpers/look89-fixture.mjs';

// The rules of the file, with the comments taken out.
const css = readFileSync('public/issues/_look89.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (selector) => new RegExp(`(?:^|\\n)${selector.replace(/[.:]/g, '\\$&')} \\{([\\s\\S]*?)\\n\\}`).exec(css)?.[1] ?? '';
const token = (text, name) => new RegExp(`--${name}: (#[0-9A-Fa-f]{6});`).exec(text)?.[1];

// Design section 4.1.
const COLOURS = {
  paper: ['#FBF8EF', '#0A0A12'], ink: ['#131313', '#E6E6EE'], panel: ['#FFFFFF', '#171724'],
  block: ['#131313', '#000000'], red: ['#E5252A', '#FF5A36'], blue: ['#1397DD', '#00D8F0'],
  pink: ['#FF2D8E', '#FF3DB4'], yellow: ['#FFD400', '#FFE600'], green: ['#19B24B', '#39FF14'],
  shadow: ['#131313', '#3D3D5C'],
};

test('the colours are the colours of the design, for paper and for dark', () => {
  const paper = block(':root');
  const dark = block('html.mode-terminal');
  for (const [name, [onPaper, onDark]] of Object.entries(COLOURS)) {
    assert.equal(token(paper, name), onPaper, `--${name} on paper`);
    assert.equal(token(dark, name), onDark, `--${name} in dark`);
  }
});

test('a print uses the paper colours, also from the dark look', () => {
  const print = css.slice(css.indexOf('@media print'));
  for (const [name, [onPaper]] of Object.entries(COLOURS)) assert.equal(token(print, name), onPaper, `--${name}`);
  assert.ok(print.includes('html.tabs-on .sec:not(.on) { display: block; }'), 'all sections show in a print');
});

test('each section has its colour and its sticker', () => {
  for (const s of SECTIONS) {
    assert.ok(css.includes(`#${s.id}`), `no colour rule for #${s.id}`);
    assert.ok(css.includes(`[href="#${s.id}"]`), `no colour rule for the tab of ${s.id}`);
    assert.ok(css.includes(`.${s.sticker} `), `no rule for the sticker .${s.sticker}`);
  }
});

test('with no script all sections show; with the script one section shows', () => {
  assert.ok(css.includes('html.tabs-on .sec:not(.on) { display: none; }'));
  assert.ok(!/(^|\n)\.sec(:not\(\.on\))? \{[^}]*display: none/.test(css), 'a section is hidden with no script');
});

test('the four burst shapes are fixed in the file', () => {
  for (const n of [12, 14, 16, 18]) assert.match(css, new RegExp(`\\.star-${n} \\{ clip-path: polygon\\(`));
});

test('no text is smaller than 11.5px', () => {
  const sizes = [
    ...css.matchAll(/font-size: (?:clamp\()?([\d.]+)px/g),
    ...css.matchAll(/font: (?:italic )?\d00 ([\d.]+)px/g),
  ].map((m) => Number(m[1]));
  assert.ok(sizes.length > 100, `only ${sizes.length} sizes found`);
  assert.deepEqual(sizes.filter((px) => px < 11.5), []);
});

test('the look has no animation, no glow and no rule for an old issue', () => {
  assert.ok(!/animation|transition|@keyframes/.test(css), 'animation');
  // A hard shadow has no blur: "Xpx Ypx 0 colour".
  for (const m of css.matchAll(/(?:text-shadow|box-shadow): ([^;]+);/g)) {
    for (const part of m[1].split(/,\s*/)) assert.match(part, /^-?[\d.]+px -?[\d.]+px 0 /, `a soft shadow: ${m[0]}`);
  }
  assert.ok(!/section-panel|mode-print|tc-interview|hl-card/.test(css), 'a class of the old look');
});

test('the size of a review name follows the length of its longest word', () => {
  // The review block writes --len on the name. A long name of one word gets
  // smaller letters and stays whole; it is never smaller than 26px.
  assert.match(css, /\.name \{[^}]*font-size: clamp\(26px, calc\(var\(--fit-w\) \/ \(var\(--len, 8\) \* \.8\)\), var\(--name-max\)\);/);
  assert.equal([...css.matchAll(/--fit-w: /g)].length, 2, 'one page width for a desktop and one for a phone');
});

test('the name above an interview follows the length of its longest word', () => {
  // The page script writes --len on the name too. "Buckminster" went off a
  // phone screen: a grid column of `1fr` is as wide as its longest word.
  assert.match(css, /\.tc-name \{[^}]*font-size: clamp\(20px, calc\(var\(--tc-w\) \/ \(var\(--len, 8\) \* \.8\)\), clamp\(34px, 6vw, 68px\)\);/);
  assert.match(css, /\.tc-name \{[^}]*overflow-wrap: anywhere;/);
  assert.equal([...css.matchAll(/--tc-w: /g)].length, 2, 'one name width for a desktop and one for a phone');
  const heads = [...css.matchAll(/\.tc-head \{[^}]*grid-template-columns: ([^;]+);/g)].map((m) => m[1]);
  assert.deepEqual(heads, ['150px minmax(0, 1fr)', '96px minmax(0, 1fr)']);
});

test('the size of a fight name follows the length of its longest word', () => {
  // The fight block writes --len on each of the two names. The name box of a
  // phone is narrow: "AGADMATOR" broke after the O. A long word gets smaller
  // letters and stays whole; it is never smaller than 11.5px, the smallest
  // text of the look. A block with no --len has the size that it had before.
  assert.match(css, /\.bname \{[^}]*font-size: clamp\(11\.5px, calc\(var\(--bout-w\) \/ \(var\(--len, 6\) \* \.8\)\), clamp\(20px, 3\.1vw, 36px\)\);/);
  assert.match(css, /\.bname \{[^}]*overflow-wrap: anywhere;/);
  // One name box width beside a card and one with no card, each for a desktop and for a phone.
  assert.equal([...css.matchAll(/--bout-w: calc\(/g)].length, 2);
  assert.equal([...css.matchAll(/--bout-w0: calc\(/g)].length, 2);
  // A corner with no card has the name box as its first part: the name has the whole corner.
  assert.match(css, /\.corner > div:first-child \{ --bout-w: var\(--bout-w0\); \}/);
  // Beside the name the card gets smaller on a narrow page, and the width of the name box knows it.
  assert.match(css, /--bout-card: clamp\(80px, calc\(25vw - 100px\), 128px\);/);
  assert.match(css, /\.corner img \{ flex: none; width: var\(--bout-card\);/);
  assert.match(css, /--bout-w: calc\(min\(100vw, 1180px\) \/ 2 - 147px - var\(--bout-card\)\);/);
  // On a phone the name can use 8px of the corner's padding on each side.
  const phone = css.slice(css.indexOf('@media (max-width: 720px)'), css.indexOf('@media print'));
  assert.match(phone, /\.bname \{ margin: 0 -8px; \}/);
  assert.match(phone, /--bout-w: calc\(50vw - 48px\); --bout-w0: calc\(50vw - 48px\);/);
});

test('the size of a headline follows the length of its longest word', () => {
  // The page script writes --len on a headline. A long word gets smaller
  // letters. With no script the word breaks. No letter leaves the page.
  // The largest size is --head-max. A headline of more than 9 words gets a smaller largest size, down to 55%
  // (the script writes --words; #014 has a headline of 17 words). With no script it is --head-max.
  assert.match(css, /\.headline \{[^}]*font-size: clamp\(22px, calc\(var\(--head-w\) \/ \(var\(--len, 6\) \* \.8\)\), calc\(var\(--head-max\) \* clamp\(\.55, 9 \/ var\(--words, 4\), 1\)\)\);/);
  assert.match(css, /\.headline \{[^}]*overflow-wrap: anywhere;/);
  assert.equal([...css.matchAll(/--head-w: /g)].length, 2, 'one headline width for a desktop and one for a phone');
  // The text column of an opener can get narrower than its longest word.
  assert.equal([...css.matchAll(/\.opener \{[^}]*grid-template-columns: \d+px minmax\(0, 1fr\);/g)].length, 2);
});

test('a part that sticks out of a card does not go above the card', () => {
  // The cards flow in columns. The part of a number or of a badge that is
  // above its card goes to the foot of the column before.
  const top = (selector) => Number(new RegExp(`(?:^|\\n)${selector} \\{[^}]*\\btop: (-?[\\d.]+)px`).exec(css)?.[1]);
  assert.ok(top('\\.trend \\.num') >= -3, 'the number of a trend (the edge of the card is 3px)');
  assert.ok(top('\\.badge') >= -12, "Yob's pick badge (the colour bar of the card is 12px)");
});

test('the letters with a long mark do not come from Jost', () => {
  // Jost draws the mark of ā ē ī ō ū beside the letter. A font of the device draws these ten letters.
  const face = /@font-face \{([^}]*)\}/.exec(css)?.[1] ?? '';
  assert.match(face, /font-family: 'CW Long Marks';/);
  assert.match(face, /unicode-range: U\+0100-0101, U\+0112-0113, U\+012A-012B, U\+014C-014D, U\+016A-016B, U\+02BB-02BF;/);
  assert.ok(/local\(/.test(face) && !/url\(/.test(face), 'no file loads for these letters');
  const uses = [...css.matchAll(/[^;{}]*'Jost'[^;}]*/g)].map((m) => m[0].trim());
  assert.ok(uses.length >= 4, `only ${uses.length} rules name Jost`);
  for (const use of uses) assert.match(use, /'CW Long Marks', 'Jost'/, use);
});

test('a tab or a tile takes the label colour of its own section', () => {
  // A tile inside Press Start links to another section. It took the white
  // label colour of Press Start on its own yellow, green or pink.
  const rules = [...css.matchAll(/^#[a-z-]+,[^{]*\[href="#[a-z-]+"\] \{([^}]*)\}/gm)].map((m) => m[1]);
  assert.equal(rules.length, 6);
  for (const body of rules) assert.match(body, /--c: var\(--[a-z]+\); --on-c: var\(--[a-z-]+\);/);
});

test('a mark before a text keeps its space', () => {
  // In CSS a space after an escape ends the escape: '\25B2 ' is a mark with no space.
  assert.doesNotMatch(css, /content: '\\[0-9A-Fa-f]{1,6} '/);
  assert.match(css, /figcaption::before \{ content: '\\25B2' ' ';/);
  assert.match(css, /\.ad li::before \{ content: '\\2605' ' ';/);
  assert.match(css, /\.yob-sign \{[^}]*margin-left: \.25em;/);
});

test('small letters get a small shadow', () => {
  // A 6px shadow under a 38px name on a phone fills the letters.
  assert.match(css, /\.name \{[^}]*filter: drop-shadow\(min\(6px, \.1em\) min\(6px, \.1em\) 0 var\(--shadow\)\);/);
  // The dots of a name get smaller with the letters, below 50px.
  assert.match(css, /\.name \{[^}]*radial-gradient\(circle, rgba\(0,0,0,\.9\) min\(1\.7px, \.034em\), transparent min\(2\.2px, \.044em\)\) 0 0 \/ min\(10px, \.2em\) min\(10px, \.2em\), var\(--red\);/);
  assert.match(css, /\n  \.ad h3 \{ -webkit-text-stroke-width: 1\.2px; text-shadow: 3px 3px 0 var\(--on-color\); \}/, 'the phone rule of an ad title');
  // A long word in a headline gets letters of about 23px on a phone. A 3px shadow fills them.
  assert.match(css, /\.headline \{[^}]*filter: drop-shadow\(min\(4px, \.07em\) min\(4px, \.07em\) 0 var\(--shadow\)\);/);
  assert.doesNotMatch(css, /\.headline \{[^}]*text-shadow/);
});

test('with an odd number of cards, the last card is as wide as the page', () => {
  // Cards do not split. So five cards in two columns leave a hole as high as one card.
  const from = css.indexOf('@media (min-width: 721px) {');
  assert.ok(from > 0, 'one block of rules for a desktop');
  const wide = css.slice(from, css.indexOf('\n}\n', from));
  assert.match(wide, /\.level:last-child:nth-child\(odd\), \.trend:last-child:nth-child\(odd\) \{ column-span: all; columns: 2; column-gap: 30px; \}/);
  // The title bar of a trend goes across both columns, and the sign stands on the top edge.
  assert.match(wide, /\.trend:last-child:nth-child\(odd\) h3 \{ column-span: all; padding-right: 96px; \}/);
  assert.match(wide, /\.trend:last-child:nth-child\(odd\) \.spot \{ float: none; position: absolute; right: 12px; top: -20px; width: 64px; margin: 0; \}/);
  // A browser drops the bottom margin of the last card of a column. So the gap above the wide card is its own margin.
  assert.match(wide, /\.level:nth-last-child\(2\):nth-child\(even\), \.trend:nth-last-child\(2\):nth-child\(even\) \{ margin-bottom: 0; \}/);
  assert.match(wide, /\.level:nth-last-child\(2\):nth-child\(even\) \+ \.level, \.trend:nth-last-child\(2\):nth-child\(even\) \+ \.trend \{ margin-top: 32px; \}/);
});

test('a sign in an ad is a white box: the ad is yellow, and so is the sign', () => {
  assert.match(css, /\n\.ad \.spot \{ background: #fff; border-color: var\(--on-color\); box-shadow: 5px 5px 0 var\(--red\); \}/);
  assert.match(css, /\n\.ad:nth-of-type\(even\) \.spot \{ transform: rotate\(-4deg\); \}/);
  // The sign stands beside the text of the ad, not beside a short tagline.
  assert.match(css, /\n\.ad \.tagline \{ display: table; \}/);
});

test('a pull quote starts below a drawn sign', () => {
  // The sign floats at the right. A quote that starts beside it gets narrow, and its box covers the foot of the sign.
  assert.match(css, /\n\.pq \{ clear: right; /);
});

test('a wide Now Loading item sets its text in columns', () => {
  // The last item of a row grows to the full row. One column of text across the page is hard to read.
  assert.match(css, /\.item \{[^}]*columns: 300px;/);
  assert.match(css, /\.item h3 \{[^}]*column-span: all;/);
  assert.match(css, /\.news \.numbox \{[^}]*align-self: center;/);
  assert.match(css, /\.sec > \.cols \{ margin-bottom: 24px; \}/);
});

test('the drawn sign of a text section is a small picture that the text flows round', () => {
  // The frame of an interview and the sign of a text section take their drawing from one list.
  assert.match(css, /\.frame::before, \.spot::before \{[^}]*mask: var\(--sign\) center \/ contain no-repeat;/);
  assert.match(css, /\n\.spot \{ float: right;[^}]*background: var\(--yellow\);[^}]*box-shadow: 5px 5px 0 var\(--c\);/);
  // The cards flow in columns: a sign does not go above its card (see the test of the badge).
  assert.match(css, /\n\.spot \{[^}]*margin: 4px /);
  // In a Now Loading item the sign stands on the top edge. The tag keeps clear of it.
  assert.match(css, /\.item \.spot \{[^}]*position: absolute; right: 12px; top: -20px; width: 64px;/);
  assert.match(css, /\.item \.tag \{ max-width: calc\(100% - 120px\); \}/);
  assert.match(css, /\n  \.spot \{ width: 76px; \}/, 'the phone rule');
});

test('a sign in a narrow box is small, and the box holds it', () => {
  // A note below the chart, a reply of Yob and a notice are narrow: the text keeps room beside the sign.
  assert.match(css, /\.note \.spot, \.reply \.spot, \.notice \.spot \{ width: 72px; margin: 2px 2px 10px 14px; \}/);
  // The sign floats. A box that is a block of its own grows to hold it, so the sign does not hang out below.
  assert.match(css, /\.note, \.reply, \.notice \{ display: flow-root; \}/);
  const phone = css.slice(css.indexOf('@media (max-width: 720px) {'));
  assert.match(phone, /\.item \.spot, \.note \.spot, \.reply \.spot, \.notice \.spot \{ width: 60px; \}/);
});

test('each sign has its drawing, and the skeleton names each sign', () => {
  const skeleton = readFileSync(SKELETON, 'utf8');
  assert.equal(new Set(SIGNS).size, SIGNS.length);
  for (const name of SIGNS) {
    assert.ok(skeleton.includes(`sign-${name}`), `the skeleton does not name sign-${name}`);
    // The star is the drawing of a frame or a spot with no other sign.
    if (name !== 'star') assert.ok(css.includes(`.sign-${name}::before { --sign: url("data:image/svg+xml,`), `no drawing for sign-${name}`);
  }
  const drawn = [...css.matchAll(/\.sign-([a-z]+)::before/g)].map((m) => m[1]);
  assert.deepEqual(drawn.filter((name) => !SIGNS.includes(name)), [], 'a drawing that the list does not name');
});

test('the subscribe button has one arrow', () => {
  // The words of the button have an arrow. The arrow that a button adds is off.
  assert.match(css, /\.subscribe \.go span::after \{ content: none; \}/);
});

test('a deep link to a section leaves the page at the top', () => {
  // The browser scrolls to the section that the address names. This margin
  // stops that scroll at the top of the page, so the masthead stays in view.
  assert.match(css, /html\.tabs-on \.sec \{ scroll-margin-top: 100000px; \}/);
});

// ---------- Contrast (design section 4: small text on a colour block is above 4.5:1) ----------
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('small text has a contrast above 4.5:1, on paper and in the dark look', () => {
  // The colour of the text, then the colour behind it.
  const PAIRS = [
    ['on-red', 'red'], ['on-color', 'blue'], ['on-color', 'pink'], ['on-color', 'yellow'], ['on-color', 'green'],
    ['on-block', 'block'], ['yellow', 'block'], ['ink', 'panel'], ['ink', 'paper'], ['muted', 'paper'],
  ];
  for (const [look, text] of [['paper', block(':root')], ['dark', block('html.mode-terminal')]]) {
    for (const [fg, bg] of PAIRS) {
      const r = ratio(token(text, fg), token(text, bg));
      assert.ok(r > 4.5, `${look}: --${fg} on --${bg} is ${r.toFixed(2)}:1`);
    }
  }
  // Three small labels had a pair that is not in the list: green on white, and yellow on red (two times).
  assert.match(css, /\.yob-says::before \{[^}]*background: var\(--green\); color: var\(--on-color\);/);
  assert.ok(!/\.star \.l[^{]*\{[^}]*color:/.test(css), 'the label in the star takes the colour of the star');
  assert.match(css, /\.st-press \.b small \{[^}]*color: var\(--on-red\);/);
});

// ---------- The weight of a rule ----------
// `.ad p` has more weight than `.tagline`. So a `p.tagline` inside `.ad` gets
// the margin of `.ad p`, and its own margin is lost. The file writes such a
// rule as `:where(.ad) p`, which has less weight than a class rule.

const VOID = new Set(['img', 'br', 'hr', 'meta', 'link', 'input']);

/** Each element of `html`: its tag, its classes, and the classes of the elements round it. */
function elements(html) {
  const out = [];
  const stack = [];
  for (const m of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/)?([a-z][a-z0-9]*)\b([^>]*)>/gi)) {
    const tag = m[2].toLowerCase();
    if (m[1]) {
      while (stack.length && stack.pop().tag !== tag);
      continue;
    }
    const classes = (/\bclass="([^"]*)"/.exec(m[3])?.[1] ?? '').split(/\s+/).filter(Boolean);
    out.push({ tag, classes, around: stack.flatMap((s) => s.classes) });
    if (!VOID.has(tag)) stack.push({ tag, classes });
  }
  return out;
}

/** The rules of the file: one entry for each selector, with the names of its properties. */
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(([, selectors, body]) => {
  const props = [...body.matchAll(/(?:^|;)\s*([a-z-]+):/g)].map((p) => p[1]);
  return selectors.split(',').map((s) => ({ selector: s.trim(), props }));
});

test('a rule for a bare tag inside a block does not beat the class rule of an element', async () => {
  // The page a writer makes: the skeleton with its blocks filled, and the two foot blocks.
  const { html: page } = await fillIssue(openIssue(), ISSUE, io());
  const html = `${page}<div class="page">${subscribeHtml89()}${trustHtml89('Fiction.')}</div>`;

  const own = new Map(); // class -> the properties of its rule `.class`
  const inside = []; // the rules `.block tag`
  for (const r of rules) {
    let m;
    if ((m = /^\.([\w-]+)$/.exec(r.selector))) own.set(m[1], [...(own.get(m[1]) ?? []), ...r.props]);
    else if ((m = /^\.([\w-]+) ([a-z][a-z0-9]*)$/.exec(r.selector))) inside.push({ block: m[1], tag: m[2], props: r.props });
  }
  assert.ok(own.size > 100 && elements(html).length > 300, 'the test reads the rules and the page');

  const clashes = new Set();
  for (const el of elements(html)) {
    for (const rule of inside) {
      if (rule.tag !== el.tag || !el.around.includes(rule.block)) continue;
      for (const cls of el.classes) {
        for (const prop of rule.props) {
          if ((own.get(cls) ?? []).includes(prop)) clashes.add(`.${rule.block} ${rule.tag} beats .${cls} (${prop})`);
        }
      }
    }
  }
  assert.deepEqual([...clashes].sort(), []);
});

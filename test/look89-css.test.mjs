// What a test can know about public/issues/_look89.css: the colours of the
// design, and the rules "no small text" and "no animation". The look itself
// is checked on screenshots.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SECTIONS } from '../scripts/lib/look89.mjs';
import { fillIssue } from '../scripts/lib/look89-fill.mjs';
import { subscribeHtml89, trustHtml89 } from '../scripts/lib/look89-blocks.mjs';
import { ISSUE, io, openIssue } from './helpers/look89-fixture.mjs';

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

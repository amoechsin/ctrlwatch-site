// What a test can know about public/issues/_look89.css: the colours of the
// design, and the rules "no small text" and "no animation". The look itself
// is checked on screenshots.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SECTIONS } from '../scripts/lib/look89.mjs';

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

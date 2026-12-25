// The bright cover of a new-look issue (`coverLook: '89'` in src/data/issues.js):
// paper, flat loud colours, hard shadows. The dark neon cover stays the default.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { LOUD, NEON } from '../scripts/lib/cover-palette.mjs';
import { MAX_FLASHES } from '../scripts/lib/cover-furniture.mjs';
import { buildFurnitureSvg89, buildBackgroundSvg89, pictureZone } from '../scripts/lib/cover-furniture89.mjs';
import { composeCover, textWidth, TARGETS } from '../scripts/lib/cover-compositor.mjs';
import { issues } from '../src/data/issues.js';

const SAMPLE = {
  slug: '021', number: '#021', date: 'December 2026', title: 'THE MAKER ISSUE',
  coverColor: '#FF6B00', price: '£4.99', coverLook: '89',
  coverLines: ['▶ BOSS FIGHT: A vs B', 'NO ARROW HERE'],
  flashes: [{ kind: 'tab', text: 'MAKER SPECIAL!', color: LOUD.red }, { kind: 'starburst', text: '4 NEW|REVIEWS', color: LOUD.yellow }],
};
const SIZE = { width: 1080, height: 1440 };

test('the bright furniture has the loud colours and none of the neon effects', () => {
  const { svg, warnings } = buildFurnitureSvg89(SAMPLE, SIZE);
  assert.ok(svg.startsWith('<svg') && svg.trimEnd().endsWith('</svg>'));
  assert.equal(warnings.length, 0);
  for (const colour of [LOUD.red, LOUD.yellow, LOUD.ink, LOUD.blue]) assert.ok(svg.includes(colour), `${colour} is in the furniture`);
  for (const effect of ['url(#glow)', 'url(#scan)', 'url(#scrimTop)', 'feGaussianBlur']) assert.ok(!svg.includes(effect), `no ${effect}`);
  for (const colour of [NEON.cyan, NEON.magenta, NEON.bg0, NEON.bg1]) assert.ok(!svg.includes(colour), `no neon colour ${colour}`);
  assert.ok(/<tspan[^>]*>CTRL<\/tspan><tspan[^>]*>\+<\/tspan><tspan[^>]*>WATCH<\/tspan>/.test(svg), 'the logo');
  assert.ok(svg.includes('ISSUE #021 · DECEMBER 2026 · THE YOUTUBE REVIEW MAGAZINE'), 'the strap line');
  assert.ok(svg.includes('£4.99'), 'the price');
});

test('the bright furniture escapes the title, caps the flashes, and draws the arrow as a triangle', () => {
  const flashes = Array.from({ length: 8 }, (_, i) => ({ kind: 'tab', text: `F${i}`, color: LOUD.yellow }));
  const { svg, warnings } = buildFurnitureSvg89({ ...SAMPLE, title: 'TASTE & TECH', flashes }, SIZE);
  assert.ok(svg.includes('TASTE &amp;'), 'the & of the title is escaped');
  assert.equal(warnings.length, 1);
  assert.equal((svg.match(/data-flash="1"/g) ?? []).length, MAX_FLASHES);
  assert.ok(!svg.includes('▶'), 'no "▶" goes to a font that does not hold it');
  assert.equal((svg.match(/<path data-arrow="1"/g) ?? []).length, 1, 'one triangle for the one line with an arrow');
  assert.ok(svg.includes('>BOSS FIGHT: A vs B</text>') && svg.includes('>NO ARROW HERE</text>'), 'the two cover lines');
});

test('a label on red has white letters, a label on yellow has ink letters', () => {
  const flashOf = (color) => /<g data-flash="1"[\s\S]*?<\/g>/.exec(buildFurnitureSvg89({ ...SAMPLE, flashes: [{ kind: 'tab', text: 'HELLO', color }] }, SIZE).svg)[0];
  assert.ok(/fill="#FFFFFF"[^>]*>HELLO</.test(flashOf(LOUD.red)));
  assert.ok(new RegExp(`fill="${LOUD.ink}"[^>]*>HELLO<`).test(flashOf(LOUD.yellow)));
});

test('the bright background is flat paper', () => {
  const svg = buildBackgroundSvg89({ width: 1080, height: 1440, paper: '#f9f5e4' });
  assert.ok(svg.includes('fill="#f9f5e4"') && !svg.includes('Gradient'));
  assert.ok(buildBackgroundSvg89({ width: 10, height: 10 }).includes(`fill="${LOUD.paper}"`), 'the paper of the look is the default');
});

test('textWidth measures a line in the cover font', () => {
  const one = textWidth('CTRL+WATCH', 100);
  assert.ok(one > 700 && one < 800, `"CTRL+WATCH" at 100px is ${one}px wide`);
  assert.ok(Math.abs(textWidth('CTRL+WATCH', 50) - one / 2) < 2, 'the width follows the size');
  assert.ok(textWidth('CTRL+WATCH', 100, 4) > one + 30, 'letter spacing adds width');
});

// A stand-in bright picture: cream paper with a green block in the lower middle.
async function withBrightHero(run) {
  const dir = await mkdtemp(join(tmpdir(), 'cover89-'));
  const heroPath = join(dir, 'hero.png');
  const block = await sharp({ create: { width: 432, height: 592, channels: 3, background: '#19B24B' } }).png().toBuffer();
  await sharp({ create: { width: 864, height: 1184, channels: 3, background: '#f9f5e4' } }).composite([{ input: block, left: 216, top: 474 }]).png().toFile(heroPath);
  try { await run(heroPath); } finally { await rm(dir, { recursive: true, force: true }); }
}
async function pixel(png, x, y) {
  const { data, info } = await sharp(png).raw().toBuffer({ resolveWithObject: true });
  const i = (y * info.width + x) * info.channels;
  return { r: data[i], g: data[i + 1], b: data[i + 2], width: info.width, height: info.height };
}
const isPaper = (p) => p.r > 230 && p.g > 225 && p.b > 200;
const isGreen = (p) => p.g > 150 && p.r < 80 && p.b < 120;

test('composeCover makes a bright cover at each size, and a dark cover without coverLook', async () => {
  await withBrightHero(async (heroPath) => {
    for (const [name, { w, h }] of Object.entries(TARGETS)) {
      const png = await composeCover({ ...SAMPLE, flashes: [], coverLines: [] }, { width: w, height: h, heroPath });
      const p = await pixel(png, 30, Math.round(h * 0.5));
      assert.equal(`${p.width}x${p.height}`, `${w}x${h}`, `${name}: the size`);
      assert.ok(isPaper(p), `${name}: the left edge is paper, not ${JSON.stringify(p)}`);
    }
    const { coverLook, ...dark } = SAMPLE;
    const darkPng = await composeCover({ ...dark, flashes: [], coverLines: [] }, { width: 1080, height: 1440, heroPath });
    const corner = await pixel(darkPng, 30, 60);
    assert.ok(corner.r < 60 && corner.g < 60 && corner.b < 70, `with no coverLook the top is dark, not ${JSON.stringify(corner)}`);
  });
});

test('the subject of the picture is fitted whole into the free box of each size', async () => {
  await withBrightHero(async (heroPath) => {
    const issue = { ...SAMPLE, flashes: [], coverLines: [], price: undefined };
    for (const [name, { w, h }] of Object.entries(TARGETS)) {
      const zone = pictureZone(issue, { width: w, height: h, measure: textWidth });
      const png = await composeCover(issue, { width: w, height: h, heroPath });
      // The subject of the stand-in picture is its green block (432 x 592).
      const scale = Math.min(zone.w / 432, zone.h / 592);
      const midX = Math.round(zone.x + zone.w / 2);
      const foot = Math.round(zone.y + zone.h);
      const head = Math.round(foot - 592 * scale);
      assert.ok(isGreen(await pixel(png, midX, foot - 8)), `${name}: the block stands on the foot of the box`);
      assert.ok(isGreen(await pixel(png, midX, head + 8)), `${name}: the top of the block is in the box`);
      assert.ok(isPaper(await pixel(png, Math.round(midX - 216 * scale - 12), foot - 8)), `${name}: left of the block is paper`);
    }
  });
});

test('on the wide size the picture is at the right, with no seam to the paper of the cover', async () => {
  await withBrightHero(async (heroPath) => {
    const { w, h } = TARGETS.og;
    const png = await composeCover({ ...SAMPLE, flashes: [], coverLines: [], price: undefined }, { width: w, height: h, heroPath });
    assert.ok(isGreen(await pixel(png, 970, 400)), 'the green block of the picture is at the right');
    const cover = await pixel(png, 500, 480); // the paper of the cover, left of the scaled picture
    const picture = await pixel(png, 640, 480); // the paper of the picture, left of its block
    assert.ok(Math.abs(cover.r - picture.r) + Math.abs(cover.g - picture.g) + Math.abs(cover.b - picture.b) < 6, 'the paper of the cover is the paper of the picture');
  });
});

test('on the wide size the big burst stands with the words, not on the picture', () => {
  // On the wide cover the picture is small: a big burst on it hid the mouth of Yob (cover of #021, 2026-12-25).
  const { w, h } = TARGETS.og;
  const flashes = [...SAMPLE.flashes, { kind: 'sizzler', text: '87%|EXCELLENT', color: LOUD.blue }];
  const { svg } = buildFurnitureSvg89({ ...SAMPLE, flashes }, { width: w, height: h });
  const groups = [...svg.matchAll(/<g data-flash="1" transform="translate\(([\d.]+) ([\d.]+)\)[^>]*>(.*?)<\/g>/g)];
  const burst = groups.find((g) => g[3].includes('87%'));
  assert.ok(burst, 'the burst is on the cover');
  const zone = pictureZone(SAMPLE, { width: w, height: h });
  assert.ok(Number(burst[1]) < zone.x, `the centre of the burst (${burst[1]}) is left of the picture (${zone.x})`);
});

test('in the issue data, coverLook is "89" and comes with a picture', () => {
  for (const issue of issues.filter((i) => i.coverLook !== undefined)) {
    assert.equal(issue.coverLook, '89', `${issue.number}: coverLook`);
    assert.ok(issue.hero, `${issue.number}: a bright cover needs a hero`);
  }
});

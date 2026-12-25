// The letters of a painted cover are drawn with the cover fonts (Archivo Black,
// Share Tech Mono), not with a font of the machine. Found 2026-12-25: with a
// `fontBuffers` key, resvg-js 2.6.2 in Node drops all the font options. So
// `npm run covers` drew the letters in a font of the machine, and wrote the
// covers of #016 to #018 again with other bytes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Resvg } from '@resvg/resvg-js';
import { renderSvg } from '../scripts/lib/cover-compositor.mjs';

const svg = (family) => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="80"><rect width="100%" height="100%" fill="#000"/><text x="8" y="58" font-family="${family}" font-size="48" fill="#fff">CTRL+WATCH</text></svg>`;
// The same picture, drawn with the font file given directly: the known-good way.
const direct = (family, file) => Buffer.from(new Resvg(svg(family), {
  fitTo: { mode: 'width', value: 400 },
  background: 'rgba(0,0,0,0)',
  font: { fontFiles: [file], defaultFontFamily: family, loadSystemFonts: false },
}).render().asPng());

test('renderSvg draws the letters with the cover fonts', () => {
  for (const [family, file] of [['Archivo Black', 'scripts/fonts/ArchivoBlack-Regular.ttf'], ['Share Tech Mono', 'scripts/fonts/ShareTechMono-Regular.ttf']]) {
    assert.ok(renderSvg(svg(family), 400).equals(direct(family, file)), `${family}: the letters are not in the cover font`);
  }
});

// Archivo Black and Share Tech Mono hold no "▶", and resvg draws a whole line in
// one font. So the arrow of a cover line is a drawn triangle, and the words
// start two letters to its right.
test('the arrow of a cover line is a drawn triangle, not an empty box', async () => {
  const { buildFurnitureSvg, MONO_ADVANCE } = await import('../scripts/lib/cover-furniture.mjs');
  const issue = { slug: '016', number: '#016', date: 'July 2026', title: 'THE GAMING ISSUE', coverColor: '#00F0FF', coverLines: ['▶ BOSS FIGHT: A vs B', 'NO ARROW HERE'] };
  const { svg: furniture } = buildFurnitureSvg(issue, { width: 1080, height: 1440 });
  assert.ok(!furniture.includes('▶'), 'no "▶" goes to a font that does not hold it');
  assert.equal((furniture.match(/<path data-arrow="1"/g) ?? []).length, 1, 'one triangle for the one line with an arrow');
  assert.ok(/text-anchor="start"[^>]*>BOSS FIGHT: A vs B<\/text>/.test(furniture), 'the words of the line follow the triangle');
  assert.ok(/text-anchor="middle"[^>]*>NO ARROW HERE<\/text>/.test(furniture), 'a line with no arrow stays as it was');
  // MONO_ADVANCE is the width of one letter. Measure it: the right edge of 11 letters less that of 1 letter.
  const sharp = (await import('sharp')).default;
  const rightEdge = async (n) => {
    const picture = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="140"><text x="10" y="110" font-family="Share Tech Mono" font-size="100" fill="#fff">${'H'.repeat(n)}</text></svg>`;
    const { data, info } = await sharp(renderSvg(picture, 1200)).raw().toBuffer({ resolveWithObject: true });
    let right = 0;
    for (let y = 0; y < info.height; y++) for (let x = right; x < info.width; x++) if (data[(y * info.width + x) * info.channels + 3] > 40) right = x;
    return right;
  };
  const measured = ((await rightEdge(11)) - (await rightEdge(1))) / 10 / 100;
  assert.ok(Math.abs(measured - MONO_ADVANCE) < 0.006, `one letter is ${measured} font sizes wide, MONO_ADVANCE says ${MONO_ADVANCE}`);
});

// The star labels were sized by eye for a font of the machine. Archivo Black is
// wider, so a long label gets smaller letters and stays inside its star.
test('a long label of a star gets smaller letters, a short one keeps its size', async () => {
  const { buildFurnitureSvg } = await import('../scripts/lib/cover-furniture.mjs');
  const sizeOf = (label) => {
    const issue = { slug: '016', number: '#016', date: 'July 2026', title: 'THE GAMING ISSUE', coverColor: '#00F0FF', flashes: [{ kind: 'starburst', text: label, color: '#FFE600' }] };
    const flash = /<g data-flash="1"[\s\S]*?<\/g>/.exec(buildFurnitureSvg(issue, { width: 1080, height: 1440 }).svg)[0];
    return Number(/font-size="([\d.]+)"/.exec(flash)[1]);
  };
  assert.equal(sizeOf('NEW|x4'), sizeOf('6|NEW'), 'two short labels have the same size');
  assert.ok(sizeOf('4 NEW|PLAYER PROFILES') < sizeOf('NEW|x4') * 0.6, 'a label of 15 letters is much smaller');
});

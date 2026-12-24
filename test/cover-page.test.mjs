import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { pageCoverJpeg, PAGE_COVER_WIDTH } from '../scripts/lib/cover-page.mjs';

test('the page copy of a splash cover is a JPEG, 720px wide, with the same shape', async () => {
  const splash = await sharp({ create: { width: 1080, height: 1440, channels: 3, background: '#E5252A' } }).png().toBuffer();
  const meta = await sharp(await pageCoverJpeg(splash)).metadata();
  assert.equal(meta.format, 'jpeg');
  assert.equal(meta.width, PAGE_COVER_WIDTH);
  assert.equal(meta.height, 960);
});

/**
 * The page-size copy of a painted cover, for the Press Start section of a
 * new-look issue. The splash PNG is above 1MB; this copy is a small JPEG.
 */
import sharp from 'sharp';

export const PAGE_COVER_WIDTH = 720;

/** A JPEG, 720px wide, of the splash cover `png` (a Buffer). */
export function pageCoverJpeg(png) {
  return sharp(png).resize({ width: PAGE_COVER_WIDTH }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

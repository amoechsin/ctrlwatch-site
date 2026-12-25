/**
 * Painted splash-cover COMPOSITOR.
 *
 * Rasterises the SVG furniture with @resvg/resvg-js (explicit font files →
 * deterministic, offline; resvg-js 2.6.2 does not read font buffers in Node) and composites three layers with sharp:
 *   background gradient  →  hero image (full-bleed cover)  →  furniture overlay.
 *
 * One painted hero drives all three TARGET sizes.
 */
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { buildBackgroundSvg, buildFurnitureSvg } from './cover-furniture.mjs';

const FONT_DIR = 'scripts/fonts';
const FONT_FILES = ['ArchivoBlack-Regular.ttf', 'ShareTechMono-Regular.ttf'].map((name) => join(FONT_DIR, name));
export const PLACEHOLDER_HERO = 'public/covers/heroes/_placeholder.png';

export const TARGETS = {
  splash: { w: 1080, h: 1440 },
  square: { w: 1080, h: 1080 },
  og: { w: 1200, h: 630 },
};

/** SVG string → PNG Buffer at the given width (height follows the viewBox). */
export function renderSvg(svg, width) {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    background: 'rgba(0,0,0,0)',
    // Font files only. With a `fontBuffers` key, resvg-js 2.6.2 in Node drops all the font
    // options and draws the letters in a font of the machine.
    font: { fontFiles: FONT_FILES, defaultFontFamily: 'Archivo Black', loadSystemFonts: false },
  });
  return Buffer.from(r.render().asPng());
}

/**
 * Cover-fit a hero into width×height, biasing the vertical crop by `focusY`
 * (0 = anchor top, 0.5 = centre, 1 = anchor bottom). Lets the wide og crop
 * favour a band that keeps the subject below the composited title.
 */
async function resizeHeroCover(heroPath, width, height, focusY) {
  const meta = await sharp(heroPath).metadata();
  const scale = Math.max(width / meta.width, height / meta.height);
  const sw = Math.round(meta.width * scale);
  const sh = Math.round(meta.height * scale);
  const left = Math.round(Math.max((sw - width) / 2, 0));
  const top = Math.round(Math.min(Math.max(focusY * sh - height / 2, 0), sh - height));
  return sharp(heroPath).resize(sw, sh).extract({ left, top, width, height }).toBuffer();
}

/** Compose a finished cover PNG Buffer for one issue at one target size. */
export async function composeCover(issue, { width, height, heroPath, focusY }) {
  const coverColor = issue.coverColor;

  const bg = renderSvg(buildBackgroundSvg({ width, height, coverColor }), width);

  const layers = [];
  const hero = heroPath && existsSync(heroPath) ? heroPath
    : existsSync(PLACEHOLDER_HERO) ? PLACEHOLDER_HERO : null;
  if (hero) {
    // Wide (og) crops of a tall lower-center hero bias higher so the subject's
    // face clears the title; splash/square stay centred (byte-identical path).
    const wide = width / height > 1.4;
    const fy = focusY ?? (wide ? 0.47 : 0.5);
    const heroBuf = fy === 0.5
      ? await sharp(hero).resize(width, height, { fit: 'cover', position: 'centre' }).toBuffer()
      : await resizeHeroCover(hero, width, height, fy);
    layers.push({ input: heroBuf });
  }

  const { svg, warnings } = buildFurnitureSvg(issue, { width, height });
  if (warnings.length) console.warn(`  ! ${issue.number}: ${warnings.join('; ')}`);
  layers.push({ input: renderSvg(svg, width) });

  return sharp(bg).composite(layers).png().toBuffer();
}

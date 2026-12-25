/**
 * Painted splash-cover COMPOSITOR.
 *
 * Rasterises the SVG furniture with @resvg/resvg-js (explicit font files →
 * deterministic, offline; resvg-js 2.6.2 does not read font buffers in Node) and composites three layers with sharp:
 *   background gradient  →  hero image (full-bleed cover)  →  furniture overlay.
 *
 * One painted hero drives all three TARGET sizes.
 *
 * An issue with `coverLook: '89'` gets the BRIGHT cover (cover-furniture89.mjs):
 * flat paper in the colour of the picture's own paper → the picture → the bright
 * furniture. The subject of the picture (all that is not paper) is fitted into
 * the box that the furniture leaves free, so no size cuts it.
 */
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { buildBackgroundSvg, buildFurnitureSvg } from './cover-furniture.mjs';
import { buildBackgroundSvg89, buildFurnitureSvg89, pictureZone } from './cover-furniture89.mjs';
import { LOUD, escapeXml } from './cover-palette.mjs';

const FONT_DIR = 'scripts/fonts';
const FONT_FILES = ['ArchivoBlack-Regular.ttf', 'ShareTechMono-Regular.ttf'].map((name) => join(FONT_DIR, name));
// Font files only. With a `fontBuffers` key, resvg-js 2.6.2 in Node drops all the font
// options and draws the letters in a font of the machine.
const FONT_OPTIONS = { fontFiles: FONT_FILES, defaultFontFamily: 'Archivo Black', loadSystemFonts: false };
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
    font: FONT_OPTIONS,
  });
  return Buffer.from(r.render().asPng());
}

const _widths = new Map();
/** The width in px of one line in Archivo Black at `size` px, with `spacing` px between the letters. */
export function textWidth(str, size, spacing = 0) {
  const key = `${size}|${spacing}|${str}`;
  if (!_widths.has(key)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><text x="0" y="0" font-family="Archivo Black" font-size="${size}" letter-spacing="${spacing}">${escapeXml(String(str))}</text></svg>`;
    _widths.set(key, new Resvg(svg, { font: FONT_OPTIONS }).getBBox()?.width ?? 0);
  }
  return _widths.get(key);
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

/** The colour of the paper of a bright picture: the mean of its top-left corner. */
async function paperOf(heroPath) {
  const { data } = await sharp(heroPath).flatten({ background: LOUD.paper }).extract({ left: 0, top: 0, width: 8, height: 8 }).raw().toBuffer({ resolveWithObject: true });
  const mean = [0, 1, 2].map((c) => { let sum = 0; for (let i = c; i < data.length; i += 3) sum += data[i]; return Math.round(sum / (data.length / 3)); });
  return `#${mean.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Fit the subject of a bright picture into `zone` ({x, y, w, h}): it stands on
 * the lower edge of the zone, in the middle. The subject is all that is not
 * paper; a picture with no plain paper is placed whole. Returns a layer for
 * sharp: the part of the scaled picture that is inside the cover.
 */
async function placeSubject(heroPath, paper, zone, width, height) {
  const flat = await sharp(heroPath).flatten({ background: paper }).png().toBuffer();
  const meta = await sharp(flat).metadata();
  let subject = { left: 0, top: 0, width: meta.width, height: meta.height };
  try {
    const { info } = await sharp(flat).trim({ background: paper, threshold: 24 }).toBuffer({ resolveWithObject: true });
    subject = { left: -info.trimOffsetLeft, top: -info.trimOffsetTop, width: info.width, height: info.height };
  } catch { /* a picture of one flat colour has no subject: place it whole */ }
  const scale = Math.min(zone.w / subject.width, zone.h / subject.height);
  const sw = Math.round(meta.width * scale);
  const sh = Math.round(meta.height * scale);
  const left = Math.round(zone.x + (zone.w - subject.width * scale) / 2 - subject.left * scale);
  const top = Math.round(zone.y + zone.h - (subject.top + subject.height) * scale);
  const x0 = Math.max(left, 0);
  const y0 = Math.max(top, 0);
  const x1 = Math.min(left + sw, width);
  const y1 = Math.min(top + sh, height);
  const input = await sharp(flat).resize(sw, sh).extract({ left: x0 - left, top: y0 - top, width: x1 - x0, height: y1 - y0 }).toBuffer();
  return { input, left: x0, top: y0 };
}

/** The bright cover (`coverLook: '89'`): paper → the picture → the bright furniture. */
async function composeCover89(issue, { width, height, heroPath }) {
  const hero = heroPath && existsSync(heroPath) ? heroPath : null; // the placeholder is a dark picture: not for a bright cover
  const paper = hero ? await paperOf(hero) : LOUD.paper;
  const layers = [];
  if (hero) layers.push(await placeSubject(hero, paper, pictureZone(issue, { width, height, measure: textWidth }), width, height));
  const { svg, warnings } = buildFurnitureSvg89(issue, { width, height, measure: textWidth });
  if (warnings.length) console.warn(`  ! ${issue.number}: ${warnings.join('; ')}`);
  layers.push({ input: renderSvg(svg, width) });
  return sharp(renderSvg(buildBackgroundSvg89({ width, height, paper }), width)).composite(layers).png().toBuffer();
}

/** Compose a finished cover PNG Buffer for one issue at one target size. */
export async function composeCover(issue, { width, height, heroPath, focusY }) {
  if (issue.coverLook === '89') return composeCover89(issue, { width, height, heroPath });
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

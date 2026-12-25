/**
 * BRIGHT furniture for the painted cover of a new-look issue ("Loud 1989";
 * `coverLook: '89'` in src/data/issues.js). Paper, flat loud colours, hard
 * shadows, stickers; no glow, no scanlines. The logo, the strap and the title
 * have the plain paper at the top. The cover lines are in an ink strip at the
 * foot. The subject of the picture is fitted into the box between them
 * (pictureZone): a bright picture is a subject on plain paper, so the
 * compositor can put it at any size and place. On the wide size the words have
 * the left and the picture stands at the right.
 *
 * Pure SVG strings, like cover-furniture.mjs. `measure(line, size, spacing)`
 * gives the width of a line in Archivo Black: the compositor passes the exact
 * measure, and with none a rough one is used.
 */
import { LOUD, escapeXml as esc } from './cover-palette.mjs';
import { MAX_FLASHES, frame, starPath, text, wrapWords } from './cover-furniture.mjs';

const FONT = 'Archivo Black';
const roughWidth = (line, size, spacing = 0) => String(line).length * (size * 0.72 + spacing);
const n = (v) => Number(v).toFixed(1);

/** The letters on a flat colour: white on red, paper on ink, ink on the rest (as in _look89.css). */
function onColour(colour) {
  const c = String(colour).toUpperCase();
  return c === LOUD.red ? '#FFFFFF' : c === LOUD.ink ? LOUD.paper : LOUD.ink;
}

/*
 * Flash slots as [fracX, fracY, rotationDeg]: the corners and the edges around
 * the picture. Slot 4 is in the middle, under the title (upright and square):
 * a label there does not hide the subject. On the wide size the big burst
 * (slot 3) stands with the words, at the right of the title: the picture is
 * small there, and a burst on it hides the face.
 */
const SLOTS = {
  portrait: [[0.83, 0.39, 6], [0.15, 0.40, -8], [0.87, 0.79, 8], [0.5, 0.352, -3], [0.80, 0.88, -4], [0.16, 0.54, 7]],
  square: [[0.85, 0.40, 6], [0.13, 0.43, -8], [0.87, 0.74, 8], [0.5, 0.325, -3], [0.80, 0.86, -4], [0.15, 0.56, 7]],
  wide: [[0.725, 0.125, -5], [0.905, 0.17, 8], [0.538, 0.665, 8], [0.20, 0.73, -5], [0.875, 0.9, -4], [0.66, 0.60, 7]],
};

/** Where the parts go, per target shape. */
function layout(width, height) {
  const fr = frame(width, height);
  const { aspect, u } = fr;
  if (aspect === 'wide') {
    const zone = width * 0.62; // the words have the left; the picture stands at the right
    return { ...fr, zone, cx: zone / 2, logoW: zone * 0.86, logoBase: height * 0.235, titleTop: height * 0.37, titleMax: width * 0.066, titleChars: 11, stripH: height * 0.13, lines: 1 };
  }
  if (aspect === 'square') {
    return { ...fr, zone: width, cx: width / 2, logoW: width * 0.84, logoBase: height * 0.135, titleTop: height * 0.218, titleMax: width * 0.085, titleChars: 16, stripH: 128 * u, lines: 3 };
  }
  return { ...fr, zone: width, cx: width / 2, logoW: width * 0.84, logoBase: height * 0.118, titleTop: height * 0.187, titleMax: width * 0.098, titleChars: 11, stripH: 130 * u, lines: 3 };
}

/** The lines of the cover title, the size of its letters, and the y of its lower edge. */
function titleBox(issue, L, measure) {
  const lines = wrapWords(issue.title, L.titleChars);
  const widest = Math.max(...lines.map((ln) => measure(ln, 100)), 1);
  const size = Math.min(L.titleMax, (L.zone * 0.84 * 100) / widest);
  return { lines, size, bottom: L.titleTop + size * 0.72 + (lines.length - 1) * size * 0.98 + 7 * L.u };
}

/**
 * The box that the subject of the picture is fitted into. The subject stands on
 * the lower edge of the box, in the middle. Upright and square: between the
 * title and the strip. Wide: the right part of the cover.
 */
export function pictureZone(issue, { width, height, measure = roughWidth }) {
  const L = layout(width, height);
  if (L.aspect === 'wide') return { x: L.zone + width * 0.01, y: height * 0.05, w: width * 0.365, h: height * 0.9 };
  const top = titleBox(issue, L, measure).bottom + height * 0.012;
  return { x: width * 0.03, y: top, w: width * 0.94, h: height - L.stripH - 6 * L.u - top };
}

/* ----------------------------------------------------------------- flashes */

/** A straight label: a flat box with an ink edge and a hard shadow. */
function label89(t, colour, u, measure, { fontK = 22, padX = 16, h = 56 } = {}) {
  const line = String(t).replace('|', ' ');
  const fs = fontK * u;
  const w = measure(line, fs) + padX * 2 * u;
  const hh = h * u;
  const box = (d, fill) => `<rect x="${n(-w / 2 + d)}" y="${n(-hh / 2 + d)}" width="${n(w)}" height="${n(hh)}" fill="${fill}" stroke="${LOUD.ink}" stroke-width="${n(4 * u)}"/>`;
  return box(6 * u, LOUD.ink) + box(0, colour) +
    text(esc(line), { x: 0, y: n(fs * 0.36), 'text-anchor': 'middle', 'font-family': FONT, 'font-size': n(fs), fill: onColour(colour) });
}

/** A burst: a star with a hard shadow. Each line gets the largest letters that fit in the star. */
function star89(t, colour, u, measure, big) {
  const r = (big ? 118 : 100) * u;
  const lines = String(t).split('|').map((s) => s.trim()).filter(Boolean);
  const caps = lines.length > 1 ? [50 * u, 27 * u, 27 * u] : [40 * u];
  const sizes = lines.map((l, i) => Math.min(caps[Math.min(i, caps.length - 1)], (r * 1.22 * 100) / Math.max(measure(l, 100), 1)));
  const gap = 7 * u;
  const total = sizes.reduce((sum, s) => sum + s * 0.72, 0) + gap * (lines.length - 1);
  let y = -total / 2;
  const words = lines.map((l, i) => {
    y += sizes[i] * 0.72;
    const out = text(esc(l), { x: 0, y: n(y), 'text-anchor': 'middle', 'font-family': FONT, 'font-size': n(sizes[i]), fill: onColour(colour) });
    y += gap;
    return out;
  }).join('');
  const star = starPath(12, r, r * 0.68);
  return `<path d="${star}" transform="translate(${n(6 * u)} ${n(6 * u)})" fill="${LOUD.ink}"/>` +
    `<path d="${star}" fill="${colour}" stroke="${LOUD.ink}" stroke-width="${n(4 * u)}" stroke-linejoin="round"/>` + words;
}

function flash89(f, slot, fr, measure) {
  const [fx, fy, rot] = slot;
  const u = fr.aspect === 'wide' ? fr.u * 0.8 : fr.u; // the wide size is low: smaller stickers
  let inner;
  switch (f.kind) {
    case 'starburst':
    case 'sizzler':
      inner = star89(f.text, f.color, u, measure, f.kind === 'sizzler');
      break;
    case 'banner':
      inner = label89(f.text, f.color, u, measure, { fontK: 26, h: 58, padX: 18 });
      break;
    case 'flash':
      inner = label89(f.text, f.color, u, measure, { fontK: 19, h: 46, padX: 13 });
      break;
    case 'tab':
    default:
      inner = label89(f.text, f.color, u, measure, { fontK: 22, h: 54 });
      break;
  }
  return `<g data-flash="1" transform="translate(${n(fx * fr.width)} ${n(fy * fr.height)}) rotate(${rot})">${inner}</g>`;
}

/* -------------------------------------------------------------- background */

export function buildBackgroundSvg89({ width, height, paper = LOUD.paper }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<rect width="${width}" height="${height}" fill="${paper}"/></svg>`;
}

/* --------------------------------------------------------------- furniture */

export function buildFurnitureSvg89(issue, { width, height, measure = roughWidth }) {
  const L = layout(width, height);
  const { u, aspect, cx } = L;
  const warnings = [];

  /* masthead: the logo of the issue page (red, a yellow and an ink shadow, a blue bar), and the strap */
  const logoSize = (L.logoW * 100) / measure('CTRL+WATCH', 100, -3.5);
  const logoLayer = (d, main, plus) =>
    text('', {
      x: n(cx + d), y: n(L.logoBase + d), 'text-anchor': 'middle', 'font-family': FONT,
      'font-size': n(logoSize), 'letter-spacing': (-0.035 * logoSize).toFixed(2),
    }).replace('></text>', `><tspan fill="${main}">CTRL</tspan><tspan fill="${plus}">+</tspan><tspan fill="${main}">WATCH</tspan></text>`);
  const bar = `<rect x="${n(cx - L.logoW / 2 - 18 * u)}" y="${n(L.logoBase - logoSize * 0.31)}" width="${n(L.logoW + 36 * u)}" height="${n(logoSize * 0.27)}" fill="${LOUD.blue}"/>`;
  const logo = bar + logoLayer(7 * u, LOUD.ink, LOUD.ink) + logoLayer(3 * u, LOUD.yellow, LOUD.yellow) + logoLayer(0, LOUD.red, LOUD.ink);

  const strapLine = `ISSUE ${issue.number} · ${String(issue.date).toUpperCase()} · THE YOUTUBE REVIEW MAGAZINE`;
  const strapSize = Math.min(width * 0.0185, ((L.zone * 0.9 - 36 * u) * 100) / measure(strapLine, 100, 10));
  const strapW = (measure(strapLine, 100, 10) * strapSize) / 100 + 36 * u;
  const strapC = L.logoBase + logoSize * 0.42;
  const strap =
    `<rect x="${n(cx - strapW / 2)}" y="${n(strapC - strapSize * 1.05)}" width="${n(strapW)}" height="${n(strapSize * 2.1)}" fill="${LOUD.ink}"/>` +
    text(esc(strapLine), {
      x: n(cx), y: n(strapC + strapSize * 0.36), 'text-anchor': 'middle', 'font-family': FONT,
      'font-size': n(strapSize), 'letter-spacing': (strapSize * 0.1).toFixed(2), fill: LOUD.yellow,
    });
  const masthead = `<g transform="rotate(-1.6 ${n(cx)} ${n(L.logoBase)})">${logo}${strap}</g>`;

  /* flashes (cap at MAX_FLASHES) */
  let flashes = Array.isArray(issue.flashes) ? issue.flashes : [];
  if (flashes.length > MAX_FLASHES) {
    warnings.push(`flashes capped ${flashes.length}→${MAX_FLASHES}`);
    flashes = flashes.slice(0, MAX_FLASHES);
  }
  const slots = SLOTS[aspect];
  const flashSvg = flashes.map((f, i) => flash89(f, slots[i % slots.length], L, measure)).join('');

  /* cover title: on the plain paper under the masthead; yellow, an ink edge, a hard ink shadow; straight */
  const { lines: titleLines, size: tSize } = titleBox(issue, L, measure);
  const titleSvg = titleLines
    .map((ln, i) => {
      const y = L.titleTop + tSize * 0.72 + i * tSize * 0.98;
      const common = {
        'text-anchor': 'middle', 'font-family': FONT, 'font-size': n(tSize),
        stroke: LOUD.ink, 'stroke-width': n(tSize * 0.075), 'stroke-linejoin': 'round', 'paint-order': 'stroke',
      };
      return text(esc(ln), { x: n(cx + 7 * u), y: n(y + 7 * u), ...common, fill: LOUD.ink }) +
        text(esc(ln), { x: n(cx), y: n(y), ...common, fill: LOUD.yellow });
    })
    .join('');

  /* the ink strip at the foot: the cover lines at the left, the price and the barcode at the right */
  const coverLines = (Array.isArray(issue.coverLines) ? issue.coverLines : []).slice(0, L.lines);
  let stripSvg = '';
  if (coverLines.length || issue.price) {
    const top = height - L.stripH;
    const left = 40 * u;
    const right = L.zone - 40 * u;
    const priceSize = L.stripH * 0.30;
    const priceRoom = issue.price ? measure(issue.price, priceSize) + 44 * u : 0;
    const parsed = coverLines.map((ln) => { const arrow = /^▶\s*/.exec(ln); return { arrow: Boolean(arrow), words: arrow ? ln.slice(arrow[0].length) : ln }; });
    const widestLine = Math.max(...parsed.map((p) => measure(p.words, 100) + (p.arrow ? 100 : 0)), 1);
    const clSize = Math.min(width * 0.024, ((right - left - priceRoom) * 100) / widestLine, L.stripH * 0.5);
    const step = clSize * 1.42;
    const block = (parsed.length - 1) * step + clSize * 0.72;
    const first = top + (L.stripH - block) / 2 + clSize * 0.72;
    const marks = [LOUD.yellow, LOUD.pink, LOUD.blue];
    const linesSvg = parsed
      .map((p, i) => {
        const y = first + i * step;
        const look = { y: n(y), 'text-anchor': 'start', 'font-family': FONT, 'font-size': n(clSize), fill: LOUD.paper };
        if (!p.arrow) return text(esc(p.words), { x: n(left), ...look });
        const triangle = `<path data-arrow="1" d="M${n(left)} ${n(y - clSize * 0.72)} L${n(left + clSize * 0.62)} ${n(y - clSize * 0.36)} L${n(left)} ${n(y)} Z" fill="${marks[i % marks.length]}"/>`;
        return triangle + text(esc(p.words), { x: n(left + clSize), ...look });
      })
      .join('');
    let priceSvg = '';
    if (issue.price) {
      const bars = [];
      const slug = String(issue.slug || issue.number || '0');
      let bx = right;
      for (let i = slug.length * 6; i >= 0; i--) {
        const wbar = ((slug.charCodeAt(i % slug.length) % 4) + 1) * u;
        bx -= wbar + 1.5 * u;
        if (i % 2 === 0) bars.push(`<rect x="${n(bx)}" y="${n(top + L.stripH * 0.62)}" width="${n(wbar)}" height="${n(L.stripH * 0.2)}" fill="${LOUD.paper}"/>`);
      }
      priceSvg = text(esc(issue.price), { x: n(right), y: n(top + L.stripH * 0.5), 'text-anchor': 'end', 'font-family': FONT, 'font-size': n(priceSize), fill: LOUD.yellow }) + bars.join('');
    }
    stripSvg = `<rect x="0" y="${n(top)}" width="${n(L.zone)}" height="${n(L.stripH)}" fill="${LOUD.ink}"/>` + linesSvg + priceSvg;
  }

  /* an ink frame round the cover */
  const b = L.border;
  const border = `<rect x="${b / 2}" y="${b / 2}" width="${width - b}" height="${height - b}" fill="none" stroke="${LOUD.ink}" stroke-width="${b}"/>`;

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    stripSvg + flashSvg + masthead + titleSvg + border +
    `</svg>`;

  return { svg, warnings };
}

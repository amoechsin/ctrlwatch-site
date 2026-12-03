// All-or-nothing literal text replacement across files.
// Nothing is written unless every entry matches its expected count.
import { readFileSync, writeFileSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';

export class ReplacementError extends Error {
  constructor(mismatches) {
    super(`${mismatches.length} replacement(s) did not match`);
    this.name = 'ReplacementError';
    this.mismatches = mismatches;
  }
}

const countOf = (text, needle) => (needle === '' ? 0 : text.split(needle).length - 1);

export function applyReplacements(rootDir, list, { dry = false } = {}) {
  const root = resolve(rootDir);
  const texts = new Map();
  const mismatches = [];
  for (const [index, r] of list.entries()) {
    const abs = resolve(root, r.file);
    const rel = relative(root, abs);
    if (rel.startsWith('..') || isAbsolute(rel)) {
      mismatches.push({ index, file: r.file, reason: 'outside root' });
      continue;
    }
    if (!texts.has(abs)) {
      try {
        texts.set(abs, readFileSync(abs, 'utf8'));
      } catch {
        mismatches.push({ index, file: r.file, reason: 'cannot read file' });
        continue;
      }
    }
    const text = texts.get(abs);
    const expected = r.count ?? 1;
    const found = countOf(text, r.old);
    if (found !== expected) {
      mismatches.push({ index, file: r.file, reason: `expected ${expected}, found ${found}`, old: r.old.slice(0, 80) });
      continue;
    }
    texts.set(abs, text.split(r.old).join(r.new));
  }
  if (mismatches.length) throw new ReplacementError(mismatches);
  if (!dry) for (const [abs, text] of texts) writeFileSync(abs, text, 'utf8');
  return { applied: list.length, files: texts.size };
}

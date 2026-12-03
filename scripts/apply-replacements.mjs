#!/usr/bin/env node
// Usage: node scripts/apply-replacements.mjs <replacements.json> [--root <dir>] [--dry]
// The JSON file is a list of { file, old, new, count? } with literal strings.
import { readFileSync } from 'node:fs';
import { applyReplacements, ReplacementError } from './lib/replacements.mjs';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const rootAt = args.indexOf('--root');
const rootValueAt = rootAt >= 0 ? rootAt + 1 : -1;
const root = rootAt >= 0 ? args[rootValueAt] : process.cwd();
const file = args.find((a, i) => !a.startsWith('--') && i !== rootValueAt);

if (!file || (rootAt >= 0 && !root)) {
  console.error('usage: node scripts/apply-replacements.mjs <replacements.json> [--root <dir>] [--dry]');
  process.exit(2);
}

try {
  const list = JSON.parse(readFileSync(file, 'utf8'));
  const result = applyReplacements(root, list, { dry });
  const verb = dry ? 'DRY RUN — would apply' : 'OK — applied';
  console.log(`${verb} ${result.applied} replacement(s) across ${result.files} file(s)`);
} catch (err) {
  if (!(err instanceof ReplacementError)) throw err;
  console.error(`NOT WRITTEN — ${err.mismatches.length} mismatch(es):`);
  for (const m of err.mismatches) {
    console.error(`  #${m.index} [${m.file}] ${m.reason}${m.old ? `: ${JSON.stringify(m.old)}` : ''}`);
  }
  process.exit(1);
}

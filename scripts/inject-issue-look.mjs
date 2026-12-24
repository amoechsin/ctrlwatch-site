#!/usr/bin/env node
/**
 * Fill the open blocks of each new-look issue (`look: '89'` in issues.js):
 * the review blocks from src/content/reviews/, the fight block from
 * src/content/vs/, and the painted cover from `issue.hero`. It also copies
 * the Player Cards of the issue to public/issues/NNN/cards/.
 *
 * A review block or a fight block is made once. A later run leaves it as it
 * is, so a new score next year does not change an old issue.
 *
 *   npm run inject:look                     fill the blocks that are empty
 *   npm run inject:look -- --refresh=023    build the blocks of #023 again
 *                                           (before the merge only)
 *
 * It stops with exit code 1, and writes nothing for that issue, when a block
 * names a slug with no file, a file has no cut mark, or a card is missing.
 */
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import { issues } from '../src/data/issues.js';
import { isLook89 } from './lib/look89.mjs';
import { fillIssue } from './lib/look89-fill.mjs';

const refreshSlug = process.argv.find((a) => a.startsWith('--refresh='))?.split('=')[1] ?? null;

async function load(dir, slug) {
  const file = `src/content/${dir}/${slug}.md`;
  if (!slug || !existsSync(file)) return null;
  const { data, content } = matter(await readFile(file, 'utf8'));
  return { data, body: content };
}

const targets = issues.filter((i) => i.published && isLook89(i) && (!refreshSlug || i.slug === refreshSlug));
if (refreshSlug && !targets.length) {
  console.error(`✖ --refresh=${refreshSlug}: no published new-look issue has that number.`);
  process.exit(1);
}

let failed = false;
for (const issue of targets) {
  const file = `public/issues/${issue.slug}/index.html`;
  const before = await readFile(file, 'utf8');
  const { html, cards, problems } = await fillIssue(before, issue, {
    refresh: issue.slug === refreshSlug,
    loadReview: (slug) => load('reviews', slug),
    loadFight: (slug) => load('vs', slug),
    hasCard: (slug) => existsSync(`public/cards/${slug}.png`),
  });
  if (problems.length) {
    failed = true;
    for (const p of problems) console.error(`✖ #${issue.slug}: ${p}`);
    console.error(`  ${file} — not written`);
    continue;
  }
  await mkdir(`public/issues/${issue.slug}/cards`, { recursive: true });
  for (const slug of cards) {
    await copyFile(`public/cards/${slug}.png`, `public/issues/${issue.slug}/cards/${slug}.png`);
  }
  if (html !== before) {
    await writeFile(file, html);
    console.log(`+ ${file} (${cards.length} card copies)`);
  } else {
    console.log(`= ${file} — nothing to fill`);
  }
}

console.log(`\nDone. New-look issues: ${targets.length}.`);
process.exit(failed ? 1 : 0);

#!/usr/bin/env node
/**
 * The proof of a rebuild: the new page of an old issue says what the old page
 * said. Run it after the rebuild tool and the inject tools.
 *
 *   node scripts/check-rebuild.mjs 020        one issue
 *   node scripts/check-rebuild.mjs            each issue with a file in scripts/rebuild/
 *
 * Exit code 1 with a fault. A fault is repaired in the tool or in the file of
 * the issue. It is never repaired with a change to this check.
 * The checks: scripts/lib/rebuild-check.mjs.
 */
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { issues } from '../src/data/issues.js';
import { checkRebuild } from './lib/rebuild-check.mjs';

const SKELETON = '.claude/skill/ctrlwatch-html-generation/skeleton-89.html';
let processor;

/** What the check reads for one issue. Throws when the old page is not in git. */
export async function inputsOf(slug) {
  const issue = issues.find((i) => i.slug === slug);
  const cfg = JSON.parse(await readFile(`scripts/rebuild/${slug}.json`, 'utf8'));
  const oldHtml = execFileSync('git', ['show', `${cfg.source}:public/issues/${slug}/index.html`], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'pipe'] });
  processor ??= await createMarkdownProcessor();
  // `mine`: the files that name this issue. With `mine` false: each other file (for a second review, D-059).
  const load = async (dir, mine = true) => {
    const out = [];
    for (const name of (await readdir(`src/content/${dir}`)).filter((n) => n.endsWith('.md')).sort()) {
      const { data, content } = matter(await readFile(`src/content/${dir}/${name}`, 'utf8'));
      if ((data.originatingIssue === issue.number) === mine) out.push({ slug: name.replace(/\.md$/, ''), data, html: (await processor.render(content)).code });
    }
    return out;
  };
  return {
    oldHtml,
    newHtml: await readFile(`public/issues/${slug}/index.html`, 'utf8'),
    skeleton: await readFile(SKELETON, 'utf8'),
    reviews: await load('reviews'),
    fight: (await load('vs'))[0] ?? null,
    cfg,
    issue: issue.number,
    otherReviews: await load('reviews', false),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const asked = process.argv.slice(2).filter((a) => /^\d{3}$/.test(a));
  const slugs = asked.length ? asked : (await readdir('scripts/rebuild')).filter((n) => /^\d{3}\.json$/.test(n)).map((n) => n.slice(0, 3)).sort();
  let failed = false;
  for (const slug of slugs) {
    if (!existsSync(`scripts/rebuild/${slug}.json`)) { console.error(`✖ #${slug}: no file scripts/rebuild/${slug}.json`); failed = true; continue; }
    const { problems, notes } = checkRebuild(await inputsOf(slug));
    for (const note of notes) console.log(`  #${slug}: note: ${note}`);
    if (problems.length) {
      failed = true;
      for (const problem of problems) console.error(`✖ #${slug}: ${problem}`);
    } else {
      // Old words of the reviews and the fight that are on no page of today: the notes list them (owner decision D-057).
      const gone = notes.reduce((n, note) => n + Number(/^(?:player-profiles|boss-fight): (\d+) of \d+ words/.exec(note)?.[1] ?? 0), 0);
      console.log(`✔ #${slug}: no new text; ${gone ? `the old text is on the new page or on a page of today, but for ${gone} words of the reviews and the fight (see the notes)` : 'no lost text'}; the scores of its day; the table of its day`);
    }
  }
  process.exit(failed ? 1 : 0);
}

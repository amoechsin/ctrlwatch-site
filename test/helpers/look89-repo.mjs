// A throwaway copy of the tools with one new-look issue (#099), for the tests
// that run the injectors as programs.
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import matter from 'gray-matter';
import { ISSUE, REVIEW, FIGHT, openIssue } from './look89-fixture.mjs';

/** Make the folder. `use(root)` runs with it; then the folder is deleted. */
export async function withRepo(use) {
  const root = mkdtempSync(join(tmpdir(), 'cw-look89-'));
  const put = (path, content) => {
    mkdirSync(join(root, path, '..'), { recursive: true });
    writeFileSync(join(root, path), content);
  };
  try {
    cpSync('scripts', join(root, 'scripts'), { recursive: true });
    symlinkSync(resolve('node_modules'), join(root, 'node_modules'));
    const issue = { ...ISSUE, date: 'January 2099', subtitle: 'A test issue.', coverColor: '#FFFFFF', tag: 'TEST', rating: null };
    put('src/data/issues.js', `export const issues = [${JSON.stringify(issue)}];\n`);
    put('src/content/reviews/test-channel.md', matter.stringify(REVIEW.body, REVIEW.data));
    put('src/content/vs/alpha-vs-beta.md', matter.stringify(FIGHT.body, FIGHT.data));
    put('public/cards/test-channel.png', 'card 1');
    put('public/cards/alpha.png', 'card 1');
    // The shared files of the issues: _shell.css and, when they are there, _look89.css and _look89.js.
    for (const f of readdirSync('public/issues').filter((n) => n.startsWith('_'))) {
      put(`public/issues/${f}`, readFileSync(`public/issues/${f}`));
    }
    put('public/issues/099/index.html', openIssue());
    await use(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

/** Run one injector in the folder, as `npm run inject:<name>` does. */
export const inject = (root, name, ...args) =>
  spawnSync('node', [`scripts/inject-issue-${name}.mjs`, ...args], { cwd: root, encoding: 'utf8' });

export const issueFile = (root) => readFileSync(join(root, 'public/issues/099/index.html'), 'utf8');

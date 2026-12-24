// The injectors of today, run on a new-look issue (design section 7.5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withRepo, inject, issueFile } from './helpers/look89-repo.mjs';

const count = (html, needle) => html.split(needle).length - 1;
const fence = (html, name) =>
  new RegExp(`<!-- ctrlwatch:${name}:start -->([\\s\\S]*?)<!-- ctrlwatch:${name}:end -->`).exec(html)?.[1] ?? null;

test('top50link, reviewlinks, vslinks and tabhash skip a new-look issue', () => withRepo((root) => {
  const before = issueFile(root);
  for (const name of ['top50link', 'reviewlinks', 'vslinks', 'tabhash']) {
    const run = inject(root, name);
    assert.equal(run.status, 0, `inject:${name}: ${run.stderr}`);
  }
  assert.equal(issueFile(root), before);
}));

test('subscribe and trust write their block with class names and no colour', () => withRepo((root) => {
  for (const name of ['subscribe', 'trust']) assert.equal(inject(root, name).status, 0);
  const html = issueFile(root);
  const subscribe = fence(html, 'subscribe');
  const trust = fence(html, 'trust');
  assert.ok(subscribe.includes('<aside class="subscribe">') && subscribe.includes('href="/#subscribe"'));
  assert.ok(trust.includes('<div class="legend">') && trust.includes('href="/about#how-this-is-made"'));
  for (const block of [subscribe, trust]) assert.ok(!/style=|#[0-9a-f]{6}\b|font-family/i.test(block), 'style in the markup');
  // The subscribe banner is above the footer. The legend is in it.
  assert.ok(html.indexOf('ctrlwatch:subscribe:end') < html.indexOf('<footer class="foot">'));
  assert.ok(html.indexOf('<footer class="foot">') < html.indexOf('ctrlwatch:trust:start'));
  assert.ok(html.indexOf('ctrlwatch:trust:end') < html.indexOf('</footer>'));
}));

test('shell writes the three new-look head tags, and not the tags of the old look', () => withRepo((root) => {
  assert.equal(inject(root, 'shell').status, 0);
  const html = issueFile(root);
  assert.equal(count(html, 'cw-mode-v7'), 1);
  assert.match(html, /<link rel="stylesheet" href="\/issues\/_look89\.css\?v=[0-9a-f]{8}">\n<script src="\/issues\/_look89\.js\?v=[0-9a-f]{8}" defer><\/script>\n<\/head>/);
  assert.ok(!html.includes('_shell.css') && !html.includes('cw-mode-v6'));
  assert.equal(inject(root, 'shell').status, 0);
  assert.equal(issueFile(root), html, 'a second run changes nothing');
}));

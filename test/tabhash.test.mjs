// The injected tab-routing block (scripts/inject-issue-tabhash.mjs) must leave a
// plain issue URL without a hash. The #017+ template writes "#press-start" into
// the URL on load; the browser then jumps to that section and the reader lands
// below the masthead and the tabs. This test runs the committed block of every
// issue page next to a stand-in for that template code.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { hasLook89Attr } from '../scripts/lib/look89.mjs';

const ROOT = 'public/issues';
const BLOCK = /<!-- ctrlwatch:tabhash:start -->\s*<script>([\s\S]*?)<\/script>/;

// Load the page's tabhash block in a fake browser and return the hash that is
// in the URL after DOMContentLoaded.
function hashAfterLoad(html, startHash, { templateWritesHash }) {
  const block = html.match(BLOCK);
  assert.ok(block, 'the page has no tabhash block');
  const location = { hash: startHash, pathname: '/issues/x/', search: '' };
  const setUrl = (_state, _title, url) => {
    const at = url.indexOf('#');
    location.hash = at === -1 ? '' : url.slice(at);
  };
  const onReady = [];
  const document = {
    readyState: 'loading',
    addEventListener: (type, fn) => { if (type === 'DOMContentLoaded') onReady.push(fn); },
    querySelector: () => null,
  };
  // The template's script comes first in the page, so its handler runs first.
  if (templateWritesHash) {
    onReady.push(() => { if (!location.hash) setUrl(null, '', '#press-start'); });
  }
  vm.runInNewContext(block[1], {
    document,
    window: { addEventListener() {} },
    location,
    history: { replaceState: setUrl, pushState: setUrl },
  });
  for (const fn of onReady) fn();
  return location.hash;
}

const issues = readdirSync(ROOT).filter((d) => /^\d{3}$/.test(d)).sort();

// A new-look issue has no tabhash block: `inject:tabhash` skips it. Its tab
// rules are in public/issues/_look89.js, and test/look89-shell.test.mjs tests them.
const needsBlock = (html) => !hasLook89Attr(html);

test('a new-look page needs no tabhash block', () => {
  assert.equal(needsBlock('<!DOCTYPE html>\n<html lang="en" data-look="89">'), false);
  assert.equal(needsBlock('<!DOCTYPE html>\n<html lang="en">'), true);
});

test('every published issue folder is covered', () => {
  assert.ok(issues.length >= 21, `only ${issues.length} issue folders found`);
});

for (const n of issues) {
  const html = readFileSync(`${ROOT}/${n}/index.html`, 'utf8');
  if (!needsBlock(html)) continue;

  test(`issue ${n}: a plain URL ends with no hash, also when the template writes one`, () => {
    assert.equal(hashAfterLoad(html, '', { templateWritesHash: true }), '');
    assert.equal(hashAfterLoad(html, '', { templateWritesHash: false }), '');
  });

  test(`issue ${n}: a deep link keeps its hash`, () => {
    assert.equal(hashAfterLoad(html, '#high-scores', { templateWritesHash: true }), '#high-scores');
  });
}

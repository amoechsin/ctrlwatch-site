// The trust legend at the foot of each issue page (scripts/inject-issue-trust.mjs)
// says of the Time Capsule: "The dead did not sit for interviews." That is not
// true of issue #003: three of its Time Capsule subjects are alive. Issue #003
// carries its own line; every other issue keeps the standard one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const ROOT = 'public/issues';
const STANDARD = 'Fiction. The dead did not sit for interviews.';
const ISSUE_003 = 'Fiction. Nobody sat for these interviews, living or dead.';

const countOf = (text, needle) => text.split(needle).length - 1;
const legendOf = (n) => {
  const html = readFileSync(`${ROOT}/${n}/index.html`, 'utf8');
  const m = html.match(/<!-- ctrlwatch:trust:start -->([\s\S]*?)<!-- ctrlwatch:trust:end -->/);
  assert.ok(m, `issue ${n} has no trust legend block`);
  return m[1];
};

const issues = readdirSync(ROOT).filter((d) => /^\d{3}$/.test(d)).sort();

test('issue 003: the legend does not say that the Time Capsule subjects are dead', () => {
  const legend = legendOf('003');
  assert.equal(countOf(legend, STANDARD), 0);
  assert.equal(countOf(legend, ISSUE_003), 1);
});

for (const n of issues.filter((d) => d !== '003')) {
  test(`issue ${n}: the legend keeps the standard Time Capsule line`, () => {
    const legend = legendOf(n);
    assert.equal(countOf(legend, STANDARD), 1);
    assert.equal(countOf(legend, ISSUE_003), 0);
  });
}

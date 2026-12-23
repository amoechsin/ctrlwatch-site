import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseAuthority,
  parseEntries,
  validateAuthority,
  validateDecisions,
  validateOpenDecisions,
  validateAgentFile,
} from '../scripts/lib/team-files.mjs';

const AUTHORITY = `# Team authority

| Seat | Agent file | Level | Since | Reason |
|---|---|---|---|---|
| Standards Editor | ctrlwatch-standards-editor | 1 | 2026-12-02 | Start level |
| Chief of Staff | (command: /team-review) | 0 | 2026-12-02 | Start level |
`;

const OPEN = `# Open decisions

## Q-001 · Merge PR #3?
- Opened: 2026-12-02
- Seat: Ops Director
- Risk: high
- A: Merge now.
- B: Wait.
- Pick: A
- If silent: It waits.
- Ask again: 2026-12-07
`;

const AGENT = `---
name: ctrlwatch-x
description: "Use to check x."
tools: Read, Grep, Glob
model: sonnet
effort: medium
---

# X

Read \`docs/team/README.md\` first.

## What you own
- x

## What you check
1. x

## A serious miss
x
`;

test('parseAuthority reads seat rows and skips the header', () => {
  const rows = parseAuthority(AUTHORITY);
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0], {
    seat: 'Standards Editor',
    agentFile: 'ctrlwatch-standards-editor',
    level: 1,
    since: '2026-12-02',
    reason: 'Start level',
  });
});

test('validateAuthority accepts a good table and rejects a bad level and date', () => {
  assert.deepEqual(validateAuthority(AUTHORITY), []);
  const bad = AUTHORITY.replace('| 1 | 2026-12-02 |', '| 7 | December |');
  const errors = validateAuthority(bad);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /level must be 0-3/);
  assert.match(errors[1], /not a YYYY-MM-DD date/);
});

test('parseEntries reads ids, titles and fields with spaces in their names', () => {
  const [q] = parseEntries(OPEN, 'Q');
  assert.equal(q.id, 'Q-001');
  assert.equal(q.title, 'Merge PR #3?');
  assert.equal(q.fields['If silent'], 'It waits.');
  assert.equal(q.fields['Ask again'], '2026-12-07');
});

test('validateOpenDecisions accepts a complete entry', () => {
  assert.deepEqual(validateOpenDecisions(OPEN), []);
});

test('validateOpenDecisions reports a missing field, a bad pick, a bad risk and a duplicate id', () => {
  const bad = OPEN.replace('- B: Wait.\n', '')
    .replace('- Pick: A', '- Pick: maybe')
    .replace('- Risk: high', '- Risk: huge') + OPEN.slice(OPEN.indexOf('## Q-001'));
  const errors = validateOpenDecisions(bad).join('\n');
  assert.match(errors, /Q-001 is missing "B"/);
  assert.match(errors, /"Pick" must be A or B/);
  assert.match(errors, /"Risk" must be high, medium or low/);
  assert.match(errors, /duplicate id Q-001/);
});

test('validateOpenDecisions reports a heading that does not match the id format', () => {
  const errors = validateOpenDecisions(OPEN.replace('## Q-001 ·', '## Q-1 -'));
  assert.match(errors.join('\n'), /malformed heading/);
});

test('validateDecisions needs Date, Decided by and Source', () => {
  const good = '## D-001 · A thing\n- Date: 2026-12-02\n- Decided by: owner\n- Source: session\n';
  assert.deepEqual(validateDecisions(good), []);
  assert.match(validateDecisions(good.replace('- Source: session\n', '')).join('\n'), /D-001 is missing "Source"/);
});

test('validateAgentFile accepts a good director file', () => {
  assert.deepEqual(validateAgentFile(AGENT, 'ctrlwatch-x'), []);
});

test('validateAgentFile rejects write tools, a missing section and a missing charter pointer', () => {
  const bad = AGENT.replace('tools: Read, Grep, Glob', 'tools: Read, Edit, Agent')
    .replace('## A serious miss\nx\n', '')
    .replace('docs/team/README.md', 'the charter');
  const errors = validateAgentFile(bad, 'ctrlwatch-x').join('\n');
  assert.match(errors, /must not have the Edit tool/);
  assert.match(errors, /must not have the Agent tool/);
  assert.match(errors, /missing section "## A serious miss"/);
  assert.match(errors, /must point to docs\/team\/README\.md/);
});

test('validateAgentFile rejects a name that does not match the file', () => {
  assert.match(validateAgentFile(AGENT, 'ctrlwatch-y').join('\n'), /frontmatter name is "ctrlwatch-x"/);
});

import { validateTeam } from '../scripts/lib/team-files.mjs';

test('the real team notebook and agent files are valid', () => {
  assert.deepEqual(validateTeam(process.cwd()), []);
});

import { existsSync, readFileSync } from 'node:fs';

test('the Standards Editor agent file exists and is a valid director file', () => {
  const p = '.claude/agents/ctrlwatch-standards-editor.md';
  assert.ok(existsSync(p), `${p} is missing`);
  assert.deepEqual(validateAgentFile(readFileSync(p, 'utf8'), 'ctrlwatch-standards-editor'), []);
});

test('the Ops Director agent file exists and is a valid director file', () => {
  const p = '.claude/agents/ctrlwatch-ops-director.md';
  assert.ok(existsSync(p), `${p} is missing`);
  assert.deepEqual(validateAgentFile(readFileSync(p, 'utf8'), 'ctrlwatch-ops-director'), []);
});

test('the look-and-feel brief exists and holds the seven-point checklist', () => {
  const p = 'docs/team/briefs/look-and-feel.md';
  assert.ok(existsSync(p), `${p} is missing`);
  const text = readFileSync(p, 'utf8');
  assert.match(text, /^## The 1989 checklist$/m);
  const points = text.split('## The 1989 checklist')[1].split('\n## ')[0].match(/^\d\. \*\*/gm) || [];
  assert.equal(points.length, 7);
});

test('the Editor-in-Chief agent file exists and is a valid director file', () => {
  const p = '.claude/agents/ctrlwatch-editor-in-chief.md';
  assert.ok(existsSync(p), `${p} is missing`);
  const text = readFileSync(p, 'utf8');
  assert.deepEqual(validateAgentFile(text, 'ctrlwatch-editor-in-chief'), []);
  assert.match(text, /^tools: Read, Grep, Glob$/m);
  assert.match(text, /^model: opus$/m);
  assert.match(text, /^effort: high$/m);
});

test('the Art Director agent file exists, is a valid director file and points to its brief', () => {
  const p = '.claude/agents/ctrlwatch-art-director.md';
  assert.ok(existsSync(p), `${p} is missing`);
  const text = readFileSync(p, 'utf8');
  assert.deepEqual(validateAgentFile(text, 'ctrlwatch-art-director'), []);
  assert.match(text, /^tools: Read, Grep, Glob$/m);
  assert.match(text, /^model: opus$/m);
  assert.match(text, /^effort: high$/m);
  assert.ok(text.includes('docs/team/briefs/look-and-feel.md'), 'must point to the brief');
});

test('the Lead Architect agent file exists and is a valid director file', () => {
  const p = '.claude/agents/ctrlwatch-lead-architect.md';
  assert.ok(existsSync(p), `${p} is missing`);
  const text = readFileSync(p, 'utf8');
  assert.deepEqual(validateAgentFile(text, 'ctrlwatch-lead-architect'), []);
  assert.match(text, /^tools: Read, Grep, Glob, Bash$/m);
  assert.match(text, /^model: opus$/m);
  assert.match(text, /^effort: high$/m);
});

test('the Product Director agent file exists and is a valid director file', () => {
  const p = '.claude/agents/ctrlwatch-product-director.md';
  assert.ok(existsSync(p), `${p} is missing`);
  const text = readFileSync(p, 'utf8');
  assert.deepEqual(validateAgentFile(text, 'ctrlwatch-product-director'), []);
  assert.match(text, /^tools: Read, Grep, Glob, Bash, WebFetch$/m);
  assert.match(text, /^model: opus$/m);
  assert.match(text, /^effort: high$/m);
});

test('the Chief Marketing Officer agent file exists and is a valid director file', () => {
  const p = '.claude/agents/ctrlwatch-cmo.md';
  assert.ok(existsSync(p), `${p} is missing`);
  const text = readFileSync(p, 'utf8');
  assert.deepEqual(validateAgentFile(text, 'ctrlwatch-cmo'), []);
  assert.match(text, /^tools: Read, Grep, Glob, WebSearch, WebFetch$/m);
  assert.match(text, /^model: sonnet$/m);
  assert.match(text, /^effort: medium$/m);
});

import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function fakeRepo({ withAgent }) {
  const root = mkdtempSync(join(tmpdir(), 'cw-team-'));
  mkdirSync(join(root, 'docs/team'), { recursive: true });
  mkdirSync(join(root, '.claude/agents'), { recursive: true });
  writeFileSync(join(root, 'docs/team/README.md'), '# Charter\n');
  writeFileSync(
    join(root, 'docs/team/authority.md'),
    '| Seat | Agent file | Level | Since | Reason |\n|---|---|---|---|---|\n' +
      '| X Seat | ctrlwatch-x | 0 | 2026-12-02 | Start level |\n' +
      '| Chief of Staff | (command: /team-review) | 0 | 2026-12-02 | Start level |\n',
  );
  writeFileSync(join(root, 'docs/team/decisions.md'), '# Decisions\n');
  writeFileSync(join(root, 'docs/team/open-decisions.md'), '# Open decisions\n');
  writeFileSync(join(root, 'docs/team/scorecard.md'), '# Scorecard\n');
  if (withAgent) writeFileSync(join(root, '.claude/agents/ctrlwatch-x.md'), AGENT);
  return root;
}

test('validateTeam reports a seat whose agent file is missing', () => {
  const errors = validateTeam(fakeRepo({ withAgent: false }));
  assert.deepEqual(errors, ['X Seat: missing .claude/agents/ctrlwatch-x.md']);
});

test('validateTeam accepts a seat whose agent file exists and is valid', () => {
  assert.deepEqual(validateTeam(fakeRepo({ withAgent: true })), []);
});
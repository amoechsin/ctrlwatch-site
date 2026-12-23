// Parse and validate the director team's notebook (docs/team/) and agent files.
// Formats are defined in docs/superpowers/specs/2026-12-02-agent-team-design.md.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function parseAuthority(md) {
  const rows = [];
  for (const line of md.split('\n')) {
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length !== 5) continue;
    if (cells[0] === 'Seat' || /^-+$/.test(cells[0])) continue;
    rows.push({
      seat: cells[0],
      agentFile: cells[1],
      level: Number(cells[2]),
      since: cells[3],
      reason: cells[4],
    });
  }
  return rows;
}

export function parseEntries(md, prefix) {
  const entries = [];
  const head = new RegExp(`^## (${prefix}-\\d{3}) · (.+)$`);
  let cur = null;
  for (const line of md.split('\n')) {
    const h = line.match(head);
    if (h) {
      cur = { id: h[1], title: h[2].trim(), fields: {} };
      entries.push(cur);
      continue;
    }
    if (line.startsWith('## ')) {
      cur = null;
      continue;
    }
    const f = cur && line.match(/^- ([A-Za-z ]+): (.*)$/);
    if (f) cur.fields[f[1]] = f[2].trim();
  }
  return entries;
}

function checkEntries(md, prefix, required, dateFields, label) {
  const entries = parseEntries(md, prefix);
  const errors = [];
  const headings = md.split('\n').filter((l) => l.startsWith(`## ${prefix}-`)).length;
  if (headings !== entries.length) {
    errors.push(`${label}: malformed heading (use "## ${prefix}-NNN · Title")`);
  }
  const seen = new Set();
  for (const e of entries) {
    if (seen.has(e.id)) errors.push(`${label}: duplicate id ${e.id}`);
    seen.add(e.id);
    for (const k of required) {
      if (!e.fields[k]) errors.push(`${label}: ${e.id} is missing "${k}"`);
    }
    for (const k of dateFields) {
      if (e.fields[k] && !DATE.test(e.fields[k])) {
        errors.push(`${label}: ${e.id} "${k}" is not a YYYY-MM-DD date`);
      }
    }
  }
  return { entries, errors };
}

export function validateOpenDecisions(md) {
  const { entries, errors } = checkEntries(
    md,
    'Q',
    ['Opened', 'Seat', 'Risk', 'A', 'B', 'Pick', 'If silent', 'Ask again'],
    ['Opened', 'Ask again'],
    'open-decisions',
  );
  for (const e of entries) {
    if (e.fields.Pick && !/^[AB]$/.test(e.fields.Pick)) {
      errors.push(`open-decisions: ${e.id} "Pick" must be A or B`);
    }
    if (e.fields.Risk && !/^(high|medium|low)$/.test(e.fields.Risk)) {
      errors.push(`open-decisions: ${e.id} "Risk" must be high, medium or low`);
    }
  }
  return errors;
}

export function validateDecisions(md) {
  return checkEntries(md, 'D', ['Date', 'Decided by', 'Source'], ['Date'], 'decisions').errors;
}

export function validateAuthority(md) {
  const rows = parseAuthority(md);
  const errors = [];
  if (rows.length === 0) errors.push('authority: no seat rows found');
  for (const r of rows) {
    if (!Number.isInteger(r.level) || r.level < 0 || r.level > 3) {
      errors.push(`authority: ${r.seat} level must be 0-3`);
    }
    if (!DATE.test(r.since)) errors.push(`authority: ${r.seat} "Since" is not a YYYY-MM-DD date`);
  }
  return errors;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  return out;
}

const FORBIDDEN_TOOLS = ['Write', 'Edit', 'NotebookEdit', 'Agent'];
const REQUIRED_SECTIONS = ['## What you own', '## What you check', '## A serious miss'];

export function validateAgentFile(text, name) {
  const fm = parseFrontmatter(text);
  if (!fm) return [`${name}: no frontmatter`];
  const errors = [];
  for (const k of ['name', 'description', 'tools', 'model', 'effort']) {
    if (!fm[k]) errors.push(`${name}: frontmatter is missing "${k}"`);
  }
  if (fm.name && fm.name !== name) errors.push(`${name}: frontmatter name is "${fm.name}"`);
  const tools = (fm.tools || '').split(',').map((t) => t.trim());
  for (const t of FORBIDDEN_TOOLS) {
    if (tools.includes(t)) errors.push(`${name}: a director must not have the ${t} tool`);
  }
  for (const h of REQUIRED_SECTIONS) {
    if (!text.includes(`\n${h}\n`)) errors.push(`${name}: missing section "${h}"`);
  }
  if (!text.includes('docs/team/README.md')) {
    errors.push(`${name}: must point to docs/team/README.md`);
  }
  return errors;
}

const NOTEBOOK = ['README.md', 'authority.md', 'decisions.md', 'open-decisions.md', 'scorecard.md'];

export function validateTeam(rootDir) {
  const read = (p) => readFileSync(join(rootDir, p), 'utf8');
  const missing = NOTEBOOK.filter((f) => !existsSync(join(rootDir, 'docs/team', f)));
  if (missing.length) return missing.map((f) => `missing docs/team/${f}`);
  const authority = read('docs/team/authority.md');
  const errors = [
    ...validateAuthority(authority),
    ...validateDecisions(read('docs/team/decisions.md')),
    ...validateOpenDecisions(read('docs/team/open-decisions.md')),
  ];
  for (const row of parseAuthority(authority)) {
    if (!row.agentFile.startsWith('ctrlwatch-')) continue;
    const p = `.claude/agents/${row.agentFile}.md`;
    if (!existsSync(join(rootDir, p))) {
      errors.push(`${row.seat}: missing ${p}`);
      continue;
    }
    errors.push(...validateAgentFile(read(p), row.agentFile));
  }
  return errors;
}

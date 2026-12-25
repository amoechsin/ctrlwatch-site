// The rules that the issue robot reads agree with the gate, the tools and the
// skeleton (design section 7.8). A rule file is text, so each test reads text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  SECTIONS, SIGNS, CUT_MARK, SHORT_MIN, SHORT_MIN_REBUILT, SHORT_MAX, RUN_MAX, PICTURE_SECTIONS, PICTURE_MAX, LOOK89_FIRST, LOOK89_REBUILT, REVIEWED_BY,
} from '../scripts/lib/look89.mjs';

const read = (path) => readFileSync(path, 'utf8');
const SKILLS = '.claude/skill';
const PAGE = read(`${SKILLS}/ctrlwatch-html-generation/SKILL.md`);
const SKELETON = read(`${SKILLS}/ctrlwatch-html-generation/skeleton-89.html`);
const REVIEW = read(`${SKILLS}/ctrlwatch-player-profile/SKILL.md`);
const FIGHT = read(`${SKILLS}/ctrlwatch-boss-fight/SKILL.md`);
const TOP50 = read(`${SKILLS}/ctrlwatch-top50-updater/SKILL.md`);
const CLAUDE = read('CLAUDE.md');

const has = (text, needle, where) => assert.ok(text.includes(needle), `${where} must hold: ${needle}`);
const hasNot = (text, needle, where) => assert.ok(!text.includes(needle), `${where} must not hold: ${needle}`);
// The text of one "## " section of a markdown file; '' when the heading is absent.
const part = (text, heading) => (text.split(`\n## ${heading}\n`)[1] ?? '').split('\n## ')[0];
const classesIn = (text) => [...text.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' '));

test('the rule files give a rebuilt old issue its two exceptions, and no other issue (D-057)', () => {
  const rule = `its short text can have ${SHORT_MIN_REBUILT} to ${SHORT_MAX} words, and it shows the sections that its old page has. An issue from #0${LOOK89_FIRST} on has no exception.`;
  has(PAGE, rule, 'the page skill');
  has(CLAUDE, rule, 'CLAUDE.md');
});

test('the page skill names the skeleton, the mark of the new look and the tools', () => {
  for (const needle of [
    'skeleton-89.html', "look: '89'", 'npm run ship:issue', 'inject:look', 'npm run inject:look -- --refresh=NNN',
    'node scripts/apply-replacements.mjs', CUT_MARK, REVIEWED_BY, 'public/issues/020/index.html',
    `#0${LOOK89_FIRST} and later`, `#0${LOOK89_FIRST - 1} and lower`,
  ]) has(PAGE, needle, 'the page skill');
});

test('the page skill holds no part of the old template', () => {
  for (const old of [
    'body::before', 'Orbitron', 'Press Start 2P', '--bg-primary', '140KB', 'wc -c', 'showTab', 'yobs-save-point', 'CRT',
    'work of satirical fiction',
  ]) hasNot(PAGE, old, 'the page skill');
});

test('the page skill keeps the SEO/AEO block', () => {
  has(PAGE, '\n## Required SEO/AEO outputs\n', 'the page skill');
  has(PAGE, '| html-generation (issue pages) | `/issues/[NNN]/` |', 'the page skill');
  has(PAGE, '### Validation before publish', 'the page skill');
});

test('the page skill gives the limits of the gate', () => {
  has(PAGE, `fails a run above ${RUN_MAX} words`, 'the break rule');
  has(PAGE, `fails a run above ${PICTURE_MAX} words`, 'the picture rule');
  has(PAGE, `accepts ${SHORT_MIN} to ${SHORT_MAX} words`, 'the length table');
});

test('the length table of the page skill has one row for each section', () => {
  const table = part(PAGE, 'Lengths');
  for (const s of SECTIONS) has(table, `| ${s.tab} |`, 'the length table');
});

test('the page skill names each picture section and each sign of the style file', () => {
  const rule = part(PAGE, 'The break rule and the picture rule');
  for (const id of PICTURE_SECTIONS) has(rule, SECTIONS.find((s) => s.id === id).tab, 'the picture rule');
  const listed = /\*\*The (\d+) signs:\*\* ([^.]+)\./.exec(rule);
  assert.ok(listed, 'the picture rule lists the signs');
  assert.equal(Number(listed[1]), SIGNS.length);
  assert.deepEqual(listed[2].split(', '), SIGNS);
});

test('each class that the page skill names is in the skeleton', () => {
  const named = classesIn(PAGE.split('\n## Required SEO/AEO outputs\n')[0]);
  assert.ok(named.includes('profile') && named.includes('fight') && named.includes('spot'), 'the page skill shows the open blocks and a sign');
  for (const c of new Set([...named, 'top3', 'new-entry', 'mv-up', 'mv-down', 'mv-flat', 'mv-new', 'punch'])) {
    has(SKELETON, c, 'the skeleton');
    has(PAGE, c, 'the page skill');
  }
});

test('the review skill and the fight skill give the cut mark and one short length', () => {
  for (const [text, what] of [[REVIEW, 'the review skill'], [FIGHT, 'the fight skill']]) {
    has(text, CUT_MARK, what);
    has(text, '200 to 270 words', what);
    has(text, `below ${SHORT_MIN} or above ${SHORT_MAX} words`, what);
    has(text, `more than ${RUN_MAX} words on one side of the quote`, what);
    has(text, 'src/content.config.ts', what);
    has(text, `(issue #0${LOOK89_FIRST} and later)`, what);
  }
  assert.equal(PAGE.split('200 to 270 words').length - 1, 2, 'the page skill gives the short length for a review and for a fight');
  has(REVIEW, 'src/content/reviews/<slug>.md', 'the review skill');
  for (const old of ['Scorecard HTML Format', 'bar-fill', 'verdict-essential']) hasNot(REVIEW, old, 'the review skill');
  for (const field of ['pullQuote', 'nickA', 'nickB', 'src/content/vs/<a>-vs-<b>.md']) has(FIGHT, field, 'the fight skill');
});

test('the Top 50 skill shows the table of the skeleton', () => {
  const table = part(TOP50, 'Top 50 Table — HTML Format');
  const named = new Set([...classesIn(table), 'new-entry', 'mv-up', 'mv-down', 'mv-flat', 'mv-new']);
  assert.ok(named.has('top50-table') && named.has('rank'), 'the Top 50 skill shows the table');
  for (const c of named) {
    has(SKELETON, c, 'the skeleton');
    has(table, c, 'the Top 50 skill');
  }
  for (const old of ['channel-name', 'no-change', 'moved-up', 'moved-down']) hasNot(table, old, 'the Top 50 skill');
});

test('CLAUDE.md lists the ship steps in the order of scripts/ship-issue.mjs', () => {
  const src = read('scripts/ship-issue.mjs');
  const from = src.indexOf('const STEPS = [');
  const steps = [...src.slice(from, src.indexOf('];', from)).matchAll(/^\s*\['([^']+)',/gm)].map((m) => m[1]);
  assert.ok(steps.includes('inject:look') && steps.at(-1) === 'verify', 'the steps were read');
  has(CLAUDE, `\`${steps.join(' → ')}\``, 'CLAUDE.md');
});

test('CLAUDE.md describes the new look, and keeps the old look for old issues', () => {
  for (const needle of [
    '_look89.css', '_look89.js', "look: '89'", 'data-look="89"', 'skeleton-89.html', 'npm run inject:look -- --refresh=NNN',
    'L1 to L10', 'cw-mode-v7', 'npm run inject:shell', `#0${LOOK89_FIRST}`, '#001–#022', CUT_MARK, '`#FBF8EF`', '`#0A0A12`',
  ]) has(CLAUDE, needle, 'CLAUDE.md');
});

test('the other rule files name the new look', () => {
  const brief = read('docs/team/briefs/look-and-feel.md');
  has(brief, REVIEWED_BY, 'the look-and-feel brief');
  has(brief, 'public/issues/_look89.css', 'the look-and-feel brief');
  hasNot(brief, '**Print Mode exists.**', 'the look-and-feel brief');
  assert.equal(read('PLATFORM_BRIEF.md').split('owner decision D-046').length - 1, 2, 'PLATFORM_BRIEF.md has the two notes');
  const writer = read('.claude/agents/ctrlwatch-writer.md');
  has(writer, 'copy the skeleton', 'the writer agent');
  hasNot(writer, '75ch', 'the writer agent');
  has(read('src/data/issues.js'), " *   look: '89',", 'the comment at the top of issues.js');
});

test('the fact-check command makes the blocks of a new-look issue again after a fix', () => {
  const command = read('.claude/commands/fact-check-issue.md');
  has(command, 'npm run inject:look -- --refresh=<NNN>', 'the fact-check command');
  has(command, "`look: '89'`", 'the fact-check command');
});

test('each page starts from the skeleton, and the rules name both sides of the first-number check', () => {
  has(PAGE, 'Start from the skeleton each time', 'the page skill');
  has(PAGE, `an old-look page with the number 0${LOOK89_FIRST} or higher`, 'the page skill');
  has(CLAUDE, `fails an old-look issue from #0${LOOK89_FIRST} on`, 'CLAUDE.md');
});

test('the rules name the list of rebuilt issues, and the sample page is gone', () => {
  // Owner decision of 2026-12-25: issue #021 is rebuilt in the new look, and then the other old issues. The gate lists them.
  assert.ok(LOOK89_REBUILT.includes('021'));
  has(PAGE, 'LOOK89_REBUILT', 'the page skill');
  has(CLAUDE, 'LOOK89_REBUILT', 'CLAUDE.md');
  hasNot(CLAUDE, 'look:sample', 'CLAUDE.md');
  hasNot(PAGE, 'look89/sample', 'the page skill');
  assert.ok(!existsSync('public/look89'), 'public/look89/ is deleted');
  has(read('netlify.toml'), 'from = "/look89/sample/*"', 'netlify.toml');
  hasNot(read('package.json'), 'look:sample', 'package.json');
});

test('the page skill answers what the rehearsal asked', () => {
  for (const needle of [
    'A length counts the running text of a part',
    'an exchange is one line of C+W with its answer',
    '`<!-- GoatCounter analytics -->` line stay',
    'write no JSON-LD into the issue file',
    'Write no score and no verdict in it',
    '`npm run build` and `npm test` pass',
    '`IN THIS ISSUE`, `ON THE SCREEN`',
    'A word is what stands between two spaces', 'Link only to a page that exists',
    'that file stays out of the commit', 'the place of the cover in Press Start stays empty',
  ]) has(PAGE, needle, 'the page skill');
  has(SKELETON, 'go on in a new <p> with no speaker tag', 'the skeleton');
  has(SKELETON, 'pq yellow in Press Start', 'the skeleton');
  has(SKELETON, 'the stars inside <i> are the empty ones', 'the skeleton');
});

// The rebuild of an old issue in the new look: the tool that writes the page,
// the proof that the page says what the old page said, and the sign picker.
// Each issue with a file in scripts/rebuild/ is checked. The old page of an
// issue is read from git: with no such commit in this copy of the repo (a
// shallow copy), the tests of that issue are skipped, and they say so.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MARKS, SECTIONS, SIGNS, LOOK89_REBUILT, sectionHtml } from '../scripts/lib/look89.mjs';
import { signFor, SHELF_SIGNS } from '../scripts/lib/rebuild-signs.mjs';
import { checkRebuild } from '../scripts/lib/rebuild-check.mjs';
import { inputsOf } from '../scripts/check-rebuild.mjs';

const REBUILT = readdirSync('scripts/rebuild').filter((n) => /^\d{3}\.json$/.test(n)).map((n) => n.slice(0, 3)).sort();
const config = (slug) => JSON.parse(readFileSync(`scripts/rebuild/${slug}.json`, 'utf8'));
const inGit = (slug) => {
  try {
    execFileSync('git', ['cat-file', '-e', `${config(slug).source}:public/issues/${slug}/index.html`], { stdio: 'ignore' });
    return true;
  } catch { return false; }
};
const skipOf = (slug) => (inGit(slug) ? false : `the old page of #${slug} is not in this copy of the repo`);

test('the sign picker: the sign fits the text, and a sign appears one time', () => {
  for (const sign of SHELF_SIGNS) assert.ok(SIGNS.includes(sign), `${sign} is a drawn sign`);
  assert.equal(signFor('The sponsor paid the money, and the revenue went up.'), 'cash');
  assert.equal(signFor('A letter in the inbox, and one more email.'), 'mail');
  const used = new Set(['cash']);
  assert.notEqual(signFor('The sponsor paid the money.', used), 'cash', 'a used sign is not taken again');
  // With no word that calls for a sign, the next free sign of the fixed order.
  assert.equal(signFor('Zzz zzz zzz.'), signFor('Zzz zzz zzz.'), 'the same text gives the same sign');
  assert.notEqual(signFor('Zzz.', new Set([signFor('Zzz.')])), signFor('Zzz.'));
  // 23 signs, then the count starts again.
  const all = new Set();
  for (let i = 0; i < SIGNS.length; i++) all.add(signFor('Zzz.', all));
  assert.equal(all.size, SIGNS.length, 'each sign is used one time before one comes again');
  assert.ok(SIGNS.includes(signFor('Zzz.', all)), 'with each sign used, the picker starts again');
});

test('each rebuilt issue has its file, and each file is a rebuilt issue', () => {
  assert.deepEqual(REBUILT, [...LOOK89_REBUILT].sort(), 'scripts/rebuild/NNN.json and LOOK89_REBUILT name the same issues');
  for (const slug of REBUILT) {
    const cfg = config(slug);
    assert.match(cfg.source, /^[0-9a-f]{40}$/, `#${slug}: "source" is a full commit id`);
    for (const shelf of cfg.shelves ?? [cfg.shelf]) {
      assert.ok(shelf && SHELF_SIGNS.includes(shelf.sign) && shelf.name, `#${slug}: a shelf has a sign of the six and a name`);
    }
  }
});

for (const slug of REBUILT) {
  test(`#${slug}: the new page says what the old page said`, { skip: skipOf(slug) }, async () => {
    const { problems } = checkRebuild(await inputsOf(slug));
    assert.deepEqual(problems, []);
  });

  test(`#${slug}: the page is the page that the tool writes`, { skip: skipOf(slug) }, () => {
    const out = mkdtempSync(join(tmpdir(), `rebuild-${slug}-`));
    execFileSync('node', ['scripts/rebuild-issue-look.mjs', slug, `--out=${out}`], { stdio: 'ignore' });
    const written = readFileSync(join(out, 'index.html'), 'utf8');
    const shipped = readFileSync(`public/issues/${slug}/index.html`, 'utf8');
    // A shipped page holds the blocks that the fill tool made. Outside them the two pages are equal.
    const open = (html) => Object.values(MARKS).reduce((h, [start, end]) => {
      let at;
      while ((at = h.indexOf(start)) !== -1) h = h.slice(0, at) + h.slice(h.indexOf(end, at) + end.length);
      return h;
    }, html).replace(/\s+/g, ' ').replace(/> </g, '><');
    for (const s of SECTIONS) {
      assert.equal(open(sectionHtml(shipped, s.id)), open(sectionHtml(written, s.id)), `#${slug}, section ${s.id}: a change by hand. Change the tool or the file of the issue, and run the tool.`);
    }
  });
}

// The proof must find a fault. Each case changes one thing in a page that passes.
const sample = REBUILT.find(inGit);
const faults = [
  ['a new sentence', /new text in cheat-codes/, (io) => {
    io.newHtml = io.newHtml.replace(/(<section\b[^>]*\bid="cheat-codes"[\s\S]*?<\/header>)/, '$1<p>This sentence is new, and no issue printed it.</p>');
  }],
  ['a sentence with one word changed', /new text in /, (io) => {
    const para = /<section\b[^>]*\bid="game-over"[\s\S]*?<p>([^<]{80,})<\/p>/.exec(io.newHtml)[1];
    io.newHtml = io.newHtml.replace(para, para.replace(/ (\w{5,}) /, ' zzzzz '));
  }],
  ['a lost paragraph', /lost text in now-loading/, (io) => {
    const section = sectionHtml(io.newHtml, 'now-loading');
    io.newHtml = io.newHtml.replace(section, section.replace(/<p>[^<]{200,}<\/p>/, ''));
  }],
  ['a lost correction note', /lost text in /, (io) => {
    const note = /<aside class="correction">[\s\S]*?<\/aside>/.exec(io.newHtml);
    if (note) io.newHtml = io.newHtml.replace(note[0], '');
    else io.oldHtml = io.oldHtml.replace(/(<section\b[^>]*\bid="player-profiles"[\s\S]*?<h2[^>]*>[\s\S]*?<\/h2>)/, '$1<p><strong>Correction, May 2027.</strong> Quokkas zigzagged yonder.</p>');
  }],
  ['a score of a later day', /^scores of /, (io) => { io.reviews[0].data.overall += 1; }],
  ['a changed ranking table', /ranking table/, (io) => { io.newHtml = io.newHtml.replace(/(<table class="top50-table">[\s\S]*?<td class="rank">)/, '$1 '); }],
  ['a wrong count in the burst', /burst of the masthead/, (io) => { io.newHtml = io.newHtml.replace(/(<p class="burst[^"]*"><b>)\d+/, '$199'); }],
  ['a verdict word in the review file that is not the word of the score table', /^scores of .*the table of the magazine says/, (io) => {
    io.reviews[0].data.verdict = io.reviews[0].data.overall >= 90 ? 'GOOD' : 'ESSENTIAL';
  }],
  ['a section that the old page has and the new page does not', /lost text in retro-ads: the old page has this section/, (io) => {
    io.newHtml = io.newHtml.replace(sectionHtml(io.newHtml, 'retro-ads'), '');
  }],
];
for (const [name, fault, change] of faults) {
  test(`the proof finds ${name}`, { skip: sample ? false : 'no old page is in this copy of the repo' }, async () => {
    const io = structuredClone(await inputsOf(sample)); // a test changes its own copy
    change(io);
    const { problems } = checkRebuild(io);
    assert.ok(problems.some((p) => fault.test(p)), `expected a fault like ${fault}; got: ${problems.join(' | ') || 'none'}`);
  });
}

// Owner decision D-057 (2026-12-25). Three things are a note for the log, and no fault.
const noted = [
  ['old review text that is on no page of today: the review page of today is the text', /^player-profiles: \d+ of \d+ words of the old section are on no page of today/, (io) => {
    io.oldHtml = io.oldHtml.replace(/(<section\b[^>]*\bid="player-profiles"[\s\S]*?<div class="prose">)/,
      `$1<p>${Array.from({ length: 300 }, (_, i) => `quokka${i}`).join(' ')}</p>`);
  }],
  ['a verdict word that the old page printed against the score table: the page prints the word of the table', /^scores of .*the old page printed .* (GOOD|ESSENTIAL); the table of the magazine says/, (io) => {
    const banner = /(<div class="score-card">[\s\S]*?<div class="verdict-banner[^"]*">)([^<]*)(<\/div>)/.exec(io.oldHtml);
    io.oldHtml = io.oldHtml.replace(banner[0], `${banner[1]}${/GOOD/.test(banner[2]) ? 'ESSENTIAL' : 'GOOD'}${banner[3]}`);
  }],
  // Retro Ads has no tile in "In this issue": the test takes the section away and nothing more.
  ['a section that the old page does not have', /^retro-ads: the old page has no such section/, (io) => {
    io.newHtml = io.newHtml.replace(sectionHtml(io.newHtml, 'retro-ads'), '');
    io.oldHtml = io.oldHtml.replace(sectionHtml(io.oldHtml, 'retro-ads'), '');
  }],
];
for (const [name, note, change] of noted) {
  test(`the proof accepts ${name}`, { skip: sample ? false : 'no old page is in this copy of the repo' }, async () => {
    const io = structuredClone(await inputsOf(sample)); // a test changes its own copy
    change(io);
    const { problems, notes } = checkRebuild(io);
    assert.deepEqual(problems, []);
    assert.ok(notes.some((n) => note.test(n)), `expected a note like ${note}; got: ${notes.join(' | ') || 'none'}`);
  });
}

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
import { checkRebuild, oldSectionOf, panelHtml } from '../scripts/lib/rebuild-check.mjs';
import { isBlockBuild, isCardBuild, isPanelBuild, toSectionBuild, withLaterTags, BLOCK_IDS, CARD_IDS } from '../scripts/lib/rebuild-old-builds.mjs';
import { inputsOf } from '../scripts/check-rebuild.mjs';
import { nameKey, secondReviewsOf } from '../scripts/lib/rebuild-reviews.mjs';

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
// These cases change the html of the page build of #014 to #021. The panel build (#013) has its own cases below.
const oldPage = (slug) => execFileSync('git', ['show', `${config(slug).source}:public/issues/${slug}/index.html`], { encoding: 'utf8', maxBuffer: 1e8 });
// The sample is the page that these cases were written on (#015): in #014 the first review file is a fighter
// of the fight, which is no review of the page; #014 has its own tests below.
const sample = REBUILT.find((slug) => slug !== '014' && inGit(slug) && !isPanelBuild(oldPage(slug)) && !isCardBuild(oldPage(slug)) && !isBlockBuild(oldPage(slug)));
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
  // A score correction of a later issue (D-036): the file has the new overall, and its history gives
  // this issue the overall that the page prints. The page keeps the scores of its day.
  ['a corrected score whose history gives this issue the printed overall', /^scores of .*a later correction/, (io) => {
    const r = io.reviews[0];
    (r.data.history ??= []).push({ issue: io.issue, score: r.data.overall, verdict: r.data.verdict });
    r.data.overall += 1;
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

// ---------- the older page builds (owner decision D-058, 2026-12-26) ----------

test('the proof reads a section of the panel build, up to the div that closes it', () => {
  const page = '<div id="now-loading" class="section-panel"><div class="news-item"><p>One.</p></div><div><div>Two.</div></div></div><div id="time-capsule" class="section-panel"><p>Three.</p></div>';
  assert.equal(panelHtml(page, 'now-loading'), '<div id="now-loading" class="section-panel"><div class="news-item"><p>One.</p></div><div><div>Two.</div></div></div>');
  assert.equal(oldSectionOf(page, 'time-capsule'), '<div id="time-capsule" class="section-panel"><p>Three.</p></div>');
  assert.equal(oldSectionOf(page, 'retro-ads'), null, 'a section that the page does not have');
  assert.equal(panelHtml('<div id="now-loading" class="other">x</div>', 'now-loading'), null, 'a div with the id and with no class section-panel is no section');
  const letters = '<div id="yobs-save-point" class="section-panel"><p>Dear Yob.</p></div>';
  assert.equal(oldSectionOf(letters, 'save-point'), letters, 'the letters section under its old name');
  // A page of the build of #014 to #021 is read as before.
  assert.equal(oldSectionOf('<section id="game-over"><p>x</p></section>', 'game-over'), '<section id="game-over"><p>x</p></section>');
});

test('the panel build is turned into the section build with no word added and none lost', { skip: REBUILT.includes('013') ? skipOf('013') : 'issue #013 is not rebuilt' }, () => {
  const old = oldPage('013');
  assert.ok(isPanelBuild(old));
  const turned = toSectionBuild(old);
  assert.ok(!isPanelBuild(turned));
  const wordsOf = (html) => html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').match(/[\p{L}\p{N}]+/gu).sort().join(' ');
  for (const s of SECTIONS) {
    const before = oldSectionOf(old, s.id);
    const after = oldSectionOf(turned, s.id);
    assert.ok(before && after, `section ${s.id}`);
    assert.equal(wordsOf(after), wordsOf(before), `section ${s.id}: the same words`);
  }
  // A page of the build of #015 to #021 comes back as it is.
  const later = REBUILT.find((slug) => !['007', '012', '013', '014'].includes(slug) && inGit(slug));
  if (later) assert.equal(toSectionBuild(oldPage(later)), oldPage(later));
});

// The proof is as strict on the panel build as on the build of #014 to #021.
const panelFaults = [
  ['a new sentence', /new text in cheat-codes/, (io) => {
    io.newHtml = io.newHtml.replace(/(<section\b[^>]*\bid="cheat-codes"[\s\S]*?<\/header>)/, '$1<p>This sentence is new, and no issue printed it.</p>');
  }],
  ['a lost paragraph', /lost text in now-loading/, (io) => {
    const section = sectionHtml(io.newHtml, 'now-loading');
    io.newHtml = io.newHtml.replace(section, section.replace(/<p>[^<]{200,}<\/p>/, ''));
  }],
  ['a lost line under the name of a part', /lost text in game-over/, (io) => {
    const section = sectionHtml(io.newHtml, 'game-over');
    io.newHtml = io.newHtml.replace(section, section.replace(/<p class="intro">[\s\S]*?<\/p>/, ''));
  }],
  ['a lost section', /lost text in retro-ads: the old page has this section/, (io) => {
    io.newHtml = io.newHtml.replace(sectionHtml(io.newHtml, 'retro-ads'), '');
  }],
  ['a score of a later day', /^scores of /, (io) => { io.reviews.find((r) => r.slug === 'caspian-report').data.overall += 1; }],
  ['a review file with no score card on the old page that is no fighter', /the old page has no score card for "Nobody"/, (io) => {
    io.reviews.push({ slug: 'nobody', data: { channel: 'Nobody', overall: 80, verdict: 'EXCELLENT', axes: {} }, html: '' });
  }],
  ['a fighter with a review file whose numbers are not the numbers of the fight', /a fighter of the fight.*The numbers must be the numbers of the fight/, (io) => {
    io.reviews.find((r) => r.slug === 'ted-ed').data.axes.xFactor += 1;
  }],
  ['a review block for a fighter that the old page did not review', /the page has 6 review blocks; 5 review files name this issue as a review of the page/, (io) => {
    io.newHtml = io.newHtml.replace('<article class="profile"', '<article class="profile" data-slug="ted-ed"></article><article class="profile"');
  }],
  ['a number of the fight file that the old fight does not print', /^fight scores: scoresB\.xFactor is 79/, (io) => {
    io.fight.data.scoresB.xFactor = 79;
    io.reviews.find((r) => r.slug === 'ted-ed').data.axes.xFactor = 79;
  }],
];
for (const [name, fault, change] of panelFaults) {
  test(`the panel build (#013): the proof finds ${name}`, { skip: REBUILT.includes('013') ? skipOf('013') : 'issue #013 is not rebuilt' }, async () => {
    const io = structuredClone(await inputsOf('013'));
    change(io);
    const { problems } = checkRebuild(io);
    assert.ok(problems.some((p) => fault.test(p)), `expected a fault like ${fault}; got: ${problems.join(' | ') || 'none'}`);
  });
}

test('the panel build (#013): a fighter with a review file is no review of the page, and the proof says so in a note', { skip: REBUILT.includes('013') ? skipOf('013') : 'issue #013 is not rebuilt' }, async () => {
  const { problems, notes } = checkRebuild(await inputsOf('013'));
  assert.deepEqual(problems, []);
  assert.ok(notes.some((n) => /^"TED-Ed" is a fighter of the fight/.test(n)), notes.join(' | '));
});

// A second review (owner decision D-059): the old page of #018 prints a review of OverSimplified, and its
// review file names #012, the issue of its first score. The proof is as strict on it as on each other review.
const skip018 = REBUILT.includes('018') ? skipOf('018') : 'issue #018 is not rebuilt';
const secondFaults = [
  ['a second review with the numbers of another day', /^scores of "OverSimplified": the old page printed 80/, (io) => {
    const file = io.otherReviews.find((r) => r.slug === 'oversimplified');
    file.data.overall = 79;
    file.data.verdict = 'GOOD';
  }],
  ['a second review with one other axis number', /^scores of "OverSimplified"/, (io) => {
    io.otherReviews.find((r) => r.slug === 'oversimplified').data.axes.community += 1;
  }],
  ['a review block with no review file of the page', /the page has 4 review blocks; 3 review files name this issue/, (io) => {
    io.otherReviews = io.otherReviews.filter((r) => r.slug !== 'oversimplified');
  }],
  ['a file of a later issue, which is no second review', /the page has 4 review blocks; 3 review files name this issue/, (io) => {
    io.otherReviews.find((r) => r.slug === 'oversimplified').data.originatingIssue = '#019';
  }],
  ['a lost review block of the second review', /the page has 3 review blocks; 4 review files are reviews of this issue/, (io) => {
    io.newHtml = io.newHtml.replace(/<article class="profile" data-slug="oversimplified"[\s\S]*?<\/article>/, '');
  }],
  ['a review block for a channel that the old page did not review', /the page has 5 review blocks; 4 review files are reviews of this issue/, (io) => {
    // A file of an older issue with no score card on the old page is no second review.
    assert.ok(io.otherReviews.some((r) => r.slug === 'jacob-geller'));
    io.newHtml = io.newHtml.replace('<article class="profile"', '<article class="profile" data-slug="jacob-geller"></article><article class="profile"');
  }],
];
for (const [name, fault, change] of secondFaults) {
  test(`a second review (#018): the proof finds ${name}`, { skip: skip018 }, async () => {
    const io = structuredClone(await inputsOf('018'));
    change(io);
    const { problems } = checkRebuild(io);
    assert.ok(problems.some((p) => fault.test(p)), `expected a fault like ${fault}; got: ${problems.join(' | ') || 'none'}`);
  });
}

test('a second review (#018): the file of the first score is a review of the page, and the proof says so in a note', { skip: skip018 }, async () => {
  const { problems, notes } = checkRebuild(await inputsOf('018'));
  assert.deepEqual(problems, []);
  assert.equal(notes.filter((n) => /is a second review/.test(n)).length, 1, notes.join(' | '));
  assert.ok(notes.some((n) => /^"OverSimplified" is a second review: its review file names #012/.test(n)));
});

test('a second review: no other rebuilt issue has one', async () => {
  for (const slug of REBUILT.filter((s) => s !== '018' && inGit(s))) {
    const { notes } = checkRebuild(await inputsOf(slug));
    assert.equal(notes.filter((n) => /is a second review/.test(n)).length, 0, `#${slug}`);
  }
});

test('a second review: the tools find the file of an older issue for a channel of the old page', () => {
  const mine = [{ slug: 'nota-bene', data: { channel: 'Nota Bene', originatingIssue: '#018' } }];
  const others = [
    { slug: 'oversimplified', data: { channel: 'OverSimplified', originatingIssue: '#012' } },
    { slug: 'later', data: { channel: 'Later', originatingIssue: '#019' } },
    { slug: 'jacob-geller', data: { channel: 'Jacob Geller', originatingIssue: '#012' } },
  ];
  const found = (names) => secondReviewsOf(names.map(nameKey), mine, others, '#018').map((f) => f.slug);
  assert.deepEqual(found(['Nota Bene', 'OverSimplified']), ['oversimplified']);
  assert.deepEqual(found(['Nota Bene']), [], 'a file of an older issue with no card on the old page is no review of the page');
  assert.deepEqual(found(['Later']), [], 'a file of a later issue is no second review');
  assert.deepEqual(found(['Nobody']), []);
});

// The first page of the section build (#014) writes five things with another tag than the later pages.
test('the tags of #014 become the tags of the later pages, with no word added and none lost', { skip: REBUILT.includes('014') ? skipOf('014') : 'issue #014 is not rebuilt' }, () => {
  const old = oldPage('014');
  const turned = toSectionBuild(old);
  assert.equal(turned, withLaterTags(old));
  assert.notEqual(turned, old);
  const words = (html) => html.replace(/<[^>]+>/g, ' ').match(/[\p{L}\p{N}]+/gu).join(' ');
  assert.equal(words(turned), words(old), 'the same words in the same order');
  assert.ok(!/<span class="tc-speaker|<h3 class="(?:news-headline|go-title)"|<p class="letter-body"/.test(turned));
  assert.match(turned, /<div class="tc-speaker tc-subj">RADNER:<\/div>/);
  assert.match(turned, /<div class="bf-subtitle">DREW GOODEN vs DANNY GONZALEZ — POST-VINE COMEDY COMMENTARY<\/div>/);
  // Small cases, and a page of a later build is not changed.
  assert.equal(withLaterTags('<h3 class="go-title">A</h3><h3>B</h3>'), '<div class="go-title">A</div><h3>B</h3>');
  assert.equal(withLaterTags('<p class="letter-body">"Dear <em>Yob</em>."</p><p>x</p>'), '<div class="letter-body">"Dear <em>Yob</em>."</div><p>x</p>');
});

test('#014: the two fighters with a review file are no reviews of the page, and the proof says so', { skip: REBUILT.includes('014') ? skipOf('014') : 'issue #014 is not rebuilt' }, async () => {
  const io = await inputsOf('014');
  const { problems, notes } = checkRebuild(io);
  assert.deepEqual(problems, []);
  assert.equal(notes.filter((n) => /is a fighter of the fight/.test(n)).length, 2, notes.join(' | '));
  assert.equal((sectionHtml(io.newHtml, 'player-profiles').match(/<article class="profile"/g) ?? []).length, 4);
});

// The card build (issue #012; D-058). The proof is as strict on it as on the later builds.
const skip012 = REBUILT.includes('012') ? skipOf('012') : 'issue #012 is not rebuilt';

test('the card build (#012): the proof reads each section, each score card and the ranking table of the old page', { skip: skip012 }, () => {
  const old = oldPage('012');
  assert.ok(isCardBuild(old) && !isPanelBuild(old));
  for (const s of SECTIONS) assert.ok(oldSectionOf(old, s.id), `section ${s.id}`);
  assert.equal(oldSectionOf(old, 'cheat-codes'), sectionHtml(old, 'special-feature'), 'Cheat Codes under its old name');
  assert.equal(oldSectionOf(old, 'save-point'), sectionHtml(old, 'yob'), "Yob's Save Point under its old name");
  // A page of a later build is not a card build.
  assert.ok(!isCardBuild('<section id="press-start" class="section-panel">'));
});

test('the card build is turned into the section build with no word added and none lost', { skip: skip012 }, () => {
  const old = oldPage('012');
  const turned = toSectionBuild(old);
  const bag = (html) => html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').match(/[\p{L}\p{N}]+/gu).sort().join(' ');
  // The reviews and the fight come from the content files: the tool reads the names of these two sections only.
  for (const s of SECTIONS.filter((x) => !['player-profiles', 'boss-fight'].includes(x.id))) {
    const before = sectionHtml(old, CARD_IDS[s.id] ?? s.id);
    const after = sectionHtml(turned, s.id);
    assert.ok(before && after, `section ${s.id}`);
    assert.equal(bag(after), bag(before), `section ${s.id}: the same words`);
  }
});

const cardFaults = [
  ['a new sentence', /new text in cheat-codes/, (io) => {
    io.newHtml = io.newHtml.replace(/(<section\b[^>]*\bid="cheat-codes"[\s\S]*?<\/header>)/, '$1<p>This sentence is new, and no issue printed it.</p>');
  }],
  ['a lost paragraph of the special feature', /lost text in cheat-codes/, (io) => {
    const section = sectionHtml(io.newHtml, 'cheat-codes');
    io.newHtml = io.newHtml.replace(section, section.replace(/<p>[^<]{200,}<\/p>/, ''));
  }],
  ['a lost letter', /lost text in save-point/, (io) => {
    const section = sectionHtml(io.newHtml, 'save-point');
    io.newHtml = io.newHtml.replace(section, section.replace(/<article class="letter">[\s\S]*?<\/article>/, ''));
  }],
  ['a lost headline of a part', /lost text in game-over/, (io) => {
    const section = sectionHtml(io.newHtml, 'game-over');
    io.newHtml = io.newHtml.replace(section, section.replace(/<h2 class="headline">[\s\S]*?<\/h2>/, '<h2 class="vh">Game Over</h2>'));
  }],
  ['a lost section', /lost text in save-point: the old page has this section/, (io) => {
    io.newHtml = io.newHtml.replace(sectionHtml(io.newHtml, 'save-point'), '');
  }],
  ['a score of a later day', /^scores of "Jacob Geller": the old page printed 91/, (io) => {
    const file = io.reviews.find((r) => r.slug === 'jacob-geller');
    file.data.overall = 89;
    file.data.verdict = 'EXCELLENT';
  }],
  ['one other axis number', /^scores of "Nas Daily"/, (io) => { io.reviews.find((r) => r.slug === 'nas-daily').data.axes.community += 1; }],
  ['a changed score in the ranking table', /ranking table of the new page is not the table of the old page: row 1 /, (io) => {
    io.newHtml = io.newHtml.replace('<td class="score-cell">96</td>', '<td class="score-cell">97</td>');
  }],
  ['a changed name in the ranking table', /ranking table of the new page is not the table of the old page: row /, (io) => {
    io.newHtml = io.newHtml.replace('<td class="channel-cell">Kurzgesagt</td>', '<td class="channel-cell">Kurzgesagt!</td>');
  }],
  ['a lost row of the ranking table', /ranking table of the new page has 50 rows; the table of the old page has 51/, (io) => {
    io.newHtml = io.newHtml.replace(/<tr class="top3"><td class="rank-num">2<\/td>[\s\S]*?<\/tr>/, '');
  }],
  ['two rows of the ranking table in another order', /ranking table of the new page is not the table of the old page: row /, (io) => {
    io.newHtml = io.newHtml.replace(/(<tr class="top3"><td class="rank-num">1<\/td>[\s\S]*?<\/tr>)(\s*)(<tr class="top3"><td class="rank-num">2<\/td>[\s\S]*?<\/tr>)/, '$3$2$1');
  }],
  ['a fighter whose history does not give this issue the overall of the fight', /^scores of "OverSimplified": a fighter of the fight/, (io) => {
    io.reviews.find((r) => r.slug === 'oversimplified').data.history = [{ issue: '#012', score: 78, verdict: 'GOOD' }];
  }],
  ['a fighter with other numbers and no history', /^scores of "OverSimplified": a fighter of the fight/, (io) => {
    delete io.reviews.find((r) => r.slug === 'oversimplified').data.history;
  }],
  ['a review block for a fighter that the old page did not review', /the page has 6 review blocks; 5 review files name this issue as a review of the page/, (io) => {
    io.newHtml = io.newHtml.replace('<article class="profile"', '<article class="profile" data-slug="oversimplified"></article><article class="profile"');
  }],
];
for (const [name, fault, change] of cardFaults) {
  test(`the card build (#012): the proof finds ${name}`, { skip: skip012 }, async () => {
    const io = structuredClone(await inputsOf('012'));
    change(io);
    const { problems } = checkRebuild(io);
    assert.ok(problems.some((p) => fault.test(p)), `expected a fault like ${fault}; got: ${problems.join(' | ') || 'none'}`);
  });
}

test('the card build (#012): the two fighters are no reviews of the page, and the proof says so', { skip: skip012 }, async () => {
  const { problems, notes } = checkRebuild(await inputsOf('012'));
  assert.deepEqual(problems, []);
  assert.ok(notes.some((n) => /^"OverSimplified" is a fighter of the fight.*numbers of a later review \(80\); its history gives #012 the 79 of the fight/.test(n)), notes.join(' | '));
  assert.ok(notes.some((n) => /^"Sam O'Nella Academy" is a fighter of the fight.*Its numbers are the numbers of the fight\.$/.test(n)));
  assert.ok(!notes.some((n) => /no table with class/.test(n)), 'the ranking table was compared');
});

// The block build (issue #007; D-058). The proof is as strict on it as on the later builds.
const skip007 = REBUILT.includes('007') ? skipOf('007') : 'issue #007 is not rebuilt';

test('the block build (#007): the proof reads each section and the ranking table of the old page', { skip: skip007 }, () => {
  const old = oldPage('007');
  assert.ok(isBlockBuild(old) && !isCardBuild(old) && !isPanelBuild(old));
  for (const s of SECTIONS) assert.ok(oldSectionOf(old, s.id), `section ${s.id}`);
  assert.equal(oldSectionOf(old, 'cheat-codes'), sectionHtml(old, 'special-feature'), 'Cheat Codes under its old name');
  assert.equal(oldSectionOf(old, 'save-point'), sectionHtml(old, 'yobs-save-point'), "Yob's Save Point under its old name");
  assert.match(old, /<table class="top50-table">/);
  // A page of another build is not a block build.
  assert.ok(!isBlockBuild('<section id="press-start" class="tab-content active">'));
  assert.ok(!isBlockBuild('<div id="press-start" class="section-panel">'));
});

test('the proof reads a score card of the block build: the name above the card, five axes, the overall, the verdict word', () => {
  const card = (name, axes, overall, word) => `<div class="panel"><div class="review-header"><div><div class="review-channel-name">${name}</div><div class="review-meta">x</div></div>`
    + `<div class="scorecard"><div class="scorecard-title">SCORECARD</div>${axes.map((n) => `<div class="score-row"><span class="score-label">x</span><span class="score-value" style="color:red;">${n}</span></div>`).join('')}`
    + `<div class="final-score-box"><div class="final-score-number">${overall}</div><div class="final-score-verdict">${word}</div></div></div></div><p>Text.</p></div>`;
  const oldHtml = `<section id="player-profiles" class="section-content">${card('ALPHA', [81, 82, 83, 84, 85], 83, 'EXCELLENT')}${card('BETA (B)', [61, 62, 63, 64, 65], 63, 'AVERAGE')}</section>`;
  const review = (channel, axes, overall, verdict) => ({ slug: channel.toLowerCase(), html: '', data: { channel, overall, verdict, axes: { contentQuality: axes[0], consistency: axes[1], replayValue: axes[2], community: axes[3], xFactor: axes[4] } } });
  const run = (reviews) => checkRebuild({ oldHtml, newHtml: '', skeleton: '', reviews, fight: null, cfg: {}, issue: '#007', otherReviews: [] }).problems.filter((p) => /^scores/.test(p));
  assert.deepEqual(run([review('Alpha', [81, 82, 83, 84, 85], 83, 'EXCELLENT'), review('Beta / B', [61, 62, 63, 64, 65], 63, 'AVERAGE')]), []);
  assert.match(run([review('Alpha', [81, 82, 83, 84, 85], 84, 'EXCELLENT')])[0], /^scores of "Alpha": the old page printed 83 EXCELLENT \(81, 82, 83, 84, 85\)/);
  assert.match(run([review('Beta / B', [61, 62, 63, 64, 66], 63, 'AVERAGE')])[0], /^scores of "Beta \/ B": the old page printed 63 AVERAGE \(61, 62, 63, 64, 65\)/, 'the axes of a card are its own, and not the axes of the card above');
  assert.match(run([review('Gamma', [1, 2, 3, 4, 5], 3, 'GAME OVER')])[0], /^scores: the old page has no score card for "Gamma"/);
});

test('the block build is turned into the section build with no word added and none lost', { skip: skip007 }, () => {
  const old = oldPage('007');
  const turned = toSectionBuild(old);
  assert.ok(!isBlockBuild(turned) || /<div class="section-header">/.test(turned));
  const bag = (html) => html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!-- ctrlwatch:([a-z0-9-]+):start -->[\s\S]*?<!-- ctrlwatch:\1:end -->/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').match(/[\p{L}\p{N}]+/gu).sort().join(' ');
  // The reviews and the fight come from the content files: the tool reads the names of these two sections only.
  for (const s of SECTIONS.filter((x) => !['player-profiles', 'boss-fight'].includes(x.id))) {
    const before = sectionHtml(old, BLOCK_IDS[s.id] ?? s.id);
    const after = sectionHtml(turned, s.id);
    assert.ok(before && after, `section ${s.id}`);
    assert.equal(bag(after), bag(before), `section ${s.id}: the same words`);
  }
  // The table is the table of the old page, letter for letter.
  const table = (html) => /<table class="top50-table">[\s\S]*?<\/table>/.exec(html)[0];
  assert.equal(table(turned), table(old));
  // The names of the four reviews, in page order, and the label of a second score.
  const profiles = sectionHtml(turned, 'player-profiles');
  assert.deepEqual([...profiles.matchAll(/<span class="channel-name">([^<]*)<\/span>/g)].map((m) => m[1]), ['VIDEOGAMEDUNKEY', 'JCS — CRIMINAL PSYCHOLOGY', 'NEXPO', 'PENGUINZ0 (CR1TIKAL)']);
  assert.deepEqual([...profiles.matchAll(/<p class="old-kicker">([^<]*)<\/p>/g)].map((m) => m[1]), ['', 'MAJOR RE-SCORE', '', 'RE-SCORED DOWNWARD']);
});

const blockFaults = [
  ['a new sentence', /new text in cheat-codes/, (io) => {
    io.newHtml = io.newHtml.replace(/(<section\b[^>]*\bid="cheat-codes"[\s\S]*?<\/header>)/, '$1<p>This sentence is new, and no issue printed it.</p>');
  }],
  ['a lost paragraph of the special feature', /lost text in cheat-codes/, (io) => {
    const section = sectionHtml(io.newHtml, 'cheat-codes');
    io.newHtml = io.newHtml.replace(section, section.replace(/<p>[^<]{200,}<\/p>/, ''));
  }],
  ['a lost number of a chapter', /lost text in cheat-codes \(2 words\): chapter 03/, (io) => {
    io.newHtml = io.newHtml.replace('<span>CHAPTER 03</span>', '');
  }],
  ['a lost letter', /lost text in save-point/, (io) => {
    const section = sectionHtml(io.newHtml, 'save-point');
    io.newHtml = io.newHtml.replace(section, section.replace(/<article class="letter">\s*<p class="from">[\s\S]*?<\/article>/, ''));
  }],
  ['a lost line of the years of an interview', /lost text in time-capsule/, (io) => {
    io.newHtml = io.newHtml.replace('<p class="tc-meta">1931–2024</p>', '');
  }],
  ['a lost sign-off of the editor', /lost text in press-start/, (io) => {
    io.newHtml = io.newHtml.replace(/<p class="sign">[\s\S]*?<\/p>/, '');
  }],
  ['a lost section', /lost text in save-point: the old page has this section/, (io) => {
    io.newHtml = io.newHtml.replace(sectionHtml(io.newHtml, 'save-point'), '');
  }],
  ['a score of a later day', /^scores of "JCS – Criminal Psychology": the old page printed 86 EXCELLENT \(95, 32, 93, 82, 97\)/, (io) => {
    const file = io.reviews.find((r) => r.slug === 'jcs-criminal-psychology');
    file.data.overall = 73;
    file.data.verdict = 'GOOD';
  }],
  ['one other axis number', /^scores of "penguinz0 \/ Cr1TiKaL": the old page printed 65 AVERAGE/, (io) => { io.reviews.find((r) => r.slug === 'penguinz0-cr1tikal').data.axes.community += 1; }],
  ['a review file with no score card on the old page that is no fighter', /the old page has no score card for "Nobody"/, (io) => {
    io.reviews.push({ slug: 'nobody', data: { channel: 'Nobody', overall: 80, verdict: 'EXCELLENT', axes: {} }, html: '' });
  }],
  ['a changed score in the ranking table', /ranking table of the new page is not the table of the old page/, (io) => {
    io.newHtml = io.newHtml.replace('<td class="rank-score">96</td>', '<td class="rank-score">97</td>');
  }],
  ['a fighter with a review file whose numbers are not the numbers of the fight', /^scores of "Lemmino": a fighter of the fight/, (io) => {
    io.reviews.find((r) => r.slug === 'lemmino').data.axes.xFactor += 1;
  }],
  ['a review block for a fighter that the old page did not review', /the page has 5 review blocks; 4 review files name this issue as a review of the page/, (io) => {
    io.newHtml = io.newHtml.replace('<article class="profile"', '<article class="profile" data-slug="lemmino"></article><article class="profile"');
  }],
  ['a wrong count in the burst', /burst of the masthead/, (io) => { io.newHtml = io.newHtml.replace(/(<p class="burst[^"]*"><b>)\d+/, '$15'); }],
];
for (const [name, fault, change] of blockFaults) {
  test(`the block build (#007): the proof finds ${name}`, { skip: skip007 }, async () => {
    const io = structuredClone(await inputsOf('007'));
    change(io);
    const { problems } = checkRebuild(io);
    assert.ok(problems.some((p) => fault.test(p)), `expected a fault like ${fault}; got: ${problems.join(' | ') || 'none'}`);
  });
}

test('the block build (#007): four reviews with the scores of the old page, and the fighter with a review file is no review of the page', { skip: skip007 }, async () => {
  const io = await inputsOf('007');
  const { problems, notes } = checkRebuild(io);
  assert.deepEqual(problems, []);
  assert.ok(notes.some((n) => /^"Lemmino" is a fighter of the fight.*Its numbers are the numbers of the fight\.$/.test(n)), notes.join(' | '));
  assert.equal(notes.filter((n) => /is a fighter of the fight/.test(n)).length, 1);
  assert.equal((sectionHtml(io.newHtml, 'player-profiles').match(/<article class="profile"/g) ?? []).length, 4);
  assert.ok(!notes.some((n) => /no table with class/.test(n)), 'the ranking table was compared');
  // Two of the four are a second score: the masthead does not shout "NEW".
  assert.match(io.newHtml, /<p class="burst[^"]*"><b>4<\/b>REVIEWS<\/p>/);
});

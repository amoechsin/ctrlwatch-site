# Issue #021 in the New Look — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** The real page `/issues/021/` gets the new look, with a painted cover; the sample page goes.

**Architecture:** The tool that made the sample page (`scripts/build-look-sample.mjs`) runs one last time as a converter: it writes `public/issues/021/index.html` as a writer leaves a new-look page (open blocks). The normal pipeline fills the rest. The gate gets a list of rebuilt old issues with one entry. Then the sample page, the tool, its test and its fixtures are deleted.

**Tech Stack:** Node 20 (`node --test`), Astro, the injector scripts of `npm run ship:issue`, sharp/resvg for covers, fal.ai for the painted picture.

**Spec:** `docs/superpowers/specs/2026-12-25-issue-021-new-look-design.md`

## Global Constraints

- Branch: `design/issue-021-new-look`, local, on top of `design/new-look-rules` (PR #20). No push without the owner's word. Claude never merges.
- Stage files by name. Never `git add .` or `git add -A`. Never stage `.drafts-018/`.
- Commit trailer: `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- zsh: use `/bin/ls`, `/bin/cat`, `/usr/bin/grep`, `/bin/rm -f`, `/bin/cp -f`.
- No file of another issue changes. A cover file of #016 to #018 that `npm run covers` writes again is restored with `git checkout -- <file>`.
- No change to `_look89.css`, `_look89.js`, a score, the ranking, or a review text below the cut mark.
- The repo is public: no home-folder path, no mail address of the owner, no key in a committed file.
- The old page of #021 is read from git: `git show main:public/issues/021/index.html`.
- Scratch folder (not in the repo): `$SCRATCH` = the scratchpad folder of the session.

## File Structure

| File | Change |
|---|---|
| `scripts/lib/look89.mjs` | + `LOOK89_REBUILT = ['021']` |
| `scripts/lib/look89-checks.mjs` | `lookProblems` knows the list, both ways |
| `scripts/verify-pipeline.mjs` | the "ok" line of the new-look check names the rebuilt issues |
| `test/look89-checks.test.mjs`, `test/look89-rules.test.mjs`, `test/look89-shell.test.mjs` | tests for the list, the rule texts, the file hash in each new-look issue |
| `src/content/reviews/{simone-giertz,wintergatan,grandpa-amu,troom-troom}.md`, `src/content/vs/mark-rober-vs-stuff-made-here.md` | the cut mark (equal to the fixture copies) |
| `src/data/issues.js` | #021: `look: '89'`, then the cover fields; the comment at the top |
| `public/issues/021/index.html`, `public/issues/021/cards/*.png` | the rebuilt page and its card copies |
| `public/covers/heroes/021-hero.png`, `public/covers/021-{splash,square,og}.png`, `021-page.jpg` | the painted cover (after the owner's pick) |
| `scripts/build-look-sample.mjs`, `test/look89-sample.test.mjs`, `test/fixtures/look89/`, `public/look89/`, npm script `look:sample` | deleted |
| `netlify.toml` | redirect `/look89/sample/` → `/issues/021/` |
| `CLAUDE.md`, `.claude/skill/ctrlwatch-html-generation/SKILL.md`, `docs/team/briefs/look-and-feel.md`, `docs/superpowers/specs/2026-12-24-new-look-design.md` | name the rebuilt issue; `inject:shell` in place of `look:sample` |

---

### Task 1: The gate allows the rebuilt issue

**Files:** `scripts/lib/look89.mjs`, `scripts/lib/look89-checks.mjs`, `test/look89-checks.test.mjs`

**Interfaces:** Produces `LOOK89_REBUILT: string[]` (export of `scripts/lib/look89.mjs`).

- [x] **Step 1: The failing test.** In `test/look89-checks.test.mjs`: add `LOOK89_REBUILT` to the import from `../scripts/lib/look89.mjs`; in the test "issues.js and the file must agree on the look" change `slug: '021'` to `slug: '020'`; after the test "an issue below #023 cannot be a new-look issue (D-046)" add:

```js
test('the gate: issue #021 is the one old issue that is rebuilt in the new look', () => {
  assert.deepEqual(LOOK89_REBUILT, ['021']);
  assert.deepEqual(lookProblems({ ...ISSUE, slug: '021' }, good, allThere), []);
  fails(lookProblems({ ...ISSUE, slug: '020' }, good, allThere), /^L1: issue #020 is below #023, the first new-look issue\. #022 and lower keep the old look\.$/);
});
```

- [x] **Step 2:** `node --test test/look89-checks.test.mjs` → fails: no export `LOOK89_REBUILT`.
- [x] **Step 3: The code.** In `scripts/lib/look89.mjs`, below `LOOK89_FIRST`:

```js
/**
 * The old issues that are rebuilt in the new look by an owner decision
 * (2026-12-25: issue #021). The gate lets these be new-look issues below
 * LOOK89_FIRST, and fails one of them that has the old look.
 */
export const LOOK89_REBUILT = ['021'];
```

In `scripts/lib/look89-checks.mjs`: import `LOOK89_REBUILT`; in `lookProblems` the first number check becomes `if (inData && Number(issue.slug) < LOOK89_FIRST && !LOOK89_REBUILT.includes(issue.slug)) {`.

- [x] **Step 4:** `node --test test/look89-checks.test.mjs` → all pass. `npm run verify` → all checks passed.
- [x] **Step 5:** Commit the three files: `feat(look89): the gate lists the old issues that are rebuilt in the new look (#021)`.

### Task 2: The content files of #021 get the cut mark

**Files:** the four review files and the fight file in `src/content/`.

- [x] **Step 1:** Copy each fixture over its real file:

```bash
for f in simone-giertz wintergatan grandpa-amu troom-troom; do /bin/cp -f test/fixtures/look89/reviews/$f.md src/content/reviews/$f.md; done
/bin/cp -f test/fixtures/look89/vs/mark-rober-vs-stuff-made-here.md src/content/vs/mark-rober-vs-stuff-made-here.md
git diff --stat -- src/content
```

Expected: 5 files; the changes are the cut mark, one paragraph cut in two, the subhead `#### What It Does` gone in two files, `pullQuote` in the fight file.

- [x] **Step 2:** `npm run build` (the schema reads the files) → 146 pages. `npm test` → pass. `npm run verify` → pass.
- [x] **Step 3:** Commit the five files: `content(021): the review files and the fight file carry the cut mark`.

### Task 3: The converter writes the real page; the pipeline fills it

**Files:** `scripts/build-look-sample.mjs` (last change, then deleted in Task 4), `src/data/issues.js`, `public/issues/021/index.html`, `public/issues/021/cards/`.

**Interfaces:** Consumes Yob's four lines (`$SCRATCH/yob-021.md`, from the `ctrlwatch-writer` agent; spec section 5).

- [x] **Step 1: Change the tool.** In `scripts/build-look-sample.mjs`:
  - `SOURCE` is read from git: `const old = execFileSync('git', ['show', 'main:public/issues/021/index.html'], { encoding: 'utf8', maxBuffer: 1e8 }).replace(/<!--[\s\S]*?-->/g, '');` (import `execFileSync` from `node:child_process`).
  - `OUT = 'public/issues/021'`. Delete `FIXTURES`, `COVER`, the imports and calls of `fillIssue`, `withLook89Head`, `subscribeHtml89`, `trustHtml89`, `pageCoverJpeg`, the card copies and `cover.jpg`.
  - `YOB_SAMPLE` becomes `YOB_SAYS = { '<slug>': '<line>' }` with the four lines; the review block prints `YOB_SAYS[slug]`.
  - The page replaces: notes go, but the lines `<!-- ctrlwatch:… -->` and `<!-- GoatCounter analytics -->` stay; the visit counter stays; no `noindex`, no canonical line (the tool `inject:seo` writes it); `<title>CTRL+WATCH — Issue #021 — THE MAKER ISSUE</title>`; the footer line is `© CTRL+WATCH 2026 — Issue #021 — THE MAKER ISSUE`.
  - The end of the file writes `public/issues/021/index.html` only.
- [x] **Step 2:** `src/data/issues.js`: issue #021 gets `look: '89',` after `published: true,`.
- [x] **Step 3: Run.**

```bash
node scripts/build-look-sample.mjs
npm run inject:og && npm run inject:seo && npm run inject:subscribe && npm run inject:trust && npm run inject:shell && npm run inject:look
git status --short
npm run verify
```

Expected: `git status` shows `public/issues/021/index.html`, `public/issues/021/cards/` (6 files), `src/data/issues.js`, the tool; no other issue file. The gate prints `1 new-look issue(s) pass the checks L1 to L10`. A fault line names its check: repair the tool, run again.

- [x] **Step 4: The one-time checks (spec, checks 2 and 3).** (a) Copy `test/look89-sample.test.mjs` to `test/zz-021-once.test.mjs` with: `sample` = `public/issues/021/index.html`; `issue021` = the old page from git; the first test asserts `deepEqual(problems, [])`; the test "not indexed" is gone; the cover line of the parts list and the `cover.jpg` line are gone; the hash test stays. Run `node --test test/zz-021-once.test.mjs` → all pass. Delete the file; it is never staged. (b) Run `$SCRATCH/words-021.mjs` (below) from the repo root. Read each "lost" list: only labels of the old template and of the old tool blocks may be in it.

```js
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { SECTIONS, sectionHtml } from '/ABSOLUTE/PATH/OF/REPO/scripts/lib/look89.mjs';
const oldPage = execFileSync('git', ['show', 'main:public/issues/021/index.html'], { encoding: 'utf8', maxBuffer: 1e8 }).replace(/<!--[\s\S]*?-->/g, '');
const newPage = readFileSync('public/issues/021/index.html', 'utf8');
const words = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean);
const bag = (list) => list.reduce((m, w) => m.set(w, (m.get(w) ?? 0) + 1), new Map());
const minus = (a, b) => [...a].flatMap(([w, n]) => Array(Math.max(0, n - (b.get(w) ?? 0))).fill(w));
for (const s of SECTIONS.filter((x) => !['player-profiles', 'boss-fight'].includes(x.id))) {
  const o = bag(words(sectionHtml(oldPage, s.id)));
  const n = bag(words(sectionHtml(newPage, s.id)));
  console.log(`\n${s.id}: old ${words(sectionHtml(oldPage, s.id)).length} words, new ${words(sectionHtml(newPage, s.id)).length}\n  lost: ${minus(o, n).join(' ') || '—'}`);
}
```

- [x] **Step 5:** `npm test` → a test that reads #021 as an old-look page can fail now. For each: read the test, and give it the repair that the new look needs (the tests of `test/tabhash.test.mjs` and `test/trust-legend.test.mjs` already know a new-look issue). `npm run build` → pass.
- [x] **Step 6:** Commit the tool, `src/data/issues.js`, `public/issues/021/index.html`, the six card files, and each repaired test: `feat(021): the page of issue #021 is rebuilt in the new look`.

### Task 4: The sample goes; the rules name the rebuilt issue

**Files:** deletions (see File Structure), `package.json`, `netlify.toml`, `scripts/lib/look89-checks.mjs`, `scripts/verify-pipeline.mjs`, the three test files, `CLAUDE.md`, the page skill, the brief, the comment in `src/data/issues.js`, the design file of piece 1.

- [x] **Step 1: The failing tests.**
  - `test/look89-checks.test.mjs`, in the test of Task 1: `fails(lookProblems({ slug: '021', published: true }, '<html lang="en"><head></head><body></body></html>', allThere), /^L1: issue #021 is rebuilt in the new look\. Give it look: '89' in src\/data\/issues\.js\.$/);`
  - `test/look89-rules.test.mjs`: the needle `'public/issues/021/index.html'` becomes `'public/issues/020/index.html'`; the needle `'npm run look:sample'` becomes `'npm run inject:shell'`; and a new test:

```js
test('the rules name the one rebuilt issue, and the sample page is gone', () => {
  assert.deepEqual(LOOK89_REBUILT, ['021']);
  has(PAGE, 'LOOK89_REBUILT', 'the page skill');
  has(CLAUDE, 'LOOK89_REBUILT', 'CLAUDE.md');
  hasNot(CLAUDE, 'look:sample', 'CLAUDE.md');
  hasNot(PAGE, 'look89/sample', 'the page skill');
  assert.ok(!existsSync('public/look89'), 'public/look89/ is deleted');
  has(read('netlify.toml'), 'from = "/look89/sample/*"', 'netlify.toml');
});
```

  - `test/look89-shell.test.mjs`: a test "each new-look issue links the style file and the script as they are now": for each published issue with `look: '89'`, the page holds `/issues/_look89.css?v=<md5, 8 chars>` and `/issues/_look89.js?v=<…>`; the message says "Run `npm run inject:shell`."
- [x] **Step 2:** Run the three test files → the new asserts fail.
- [x] **Step 3: The code and the texts.**
  - `lookProblems`: `if (!inData && LOOK89_REBUILT.includes(issue.slug)) return [\`L1: issue #${issue.slug} is rebuilt in the new look. Give it look: '89' in src/data/issues.js.\`];` before the last number check; the doc comment names the list.
  - `scripts/verify-pipeline.mjs`: the ok line ends `; the old issues with the new-look mark are the rebuilt ones (${LOOK89_REBUILT.join(', ')})`.
  - Delete: `git rm -r -q public/look89 test/fixtures/look89 && git rm -q scripts/build-look-sample.mjs test/look89-sample.test.mjs`; delete the line `"look:sample"` of `package.json`.
  - `netlify.toml`, at the end: two `[[redirects]]` blocks, `from = "/look89/sample"` and `from = "/look89/sample/*"`, each `to = "/issues/021/"`, `status = 301`.
  - `CLAUDE.md`: line "New look … issue pages from #023" adds "and the rebuilt #021"; "Old look … #001–#022" adds "but for #021"; the pipeline paragraph says "(#023 and later, and #021, the one old issue that was rebuilt: `LOOK89_REBUILT` in `scripts/lib/look89.mjs`)", "fails a new-look issue below #023 that is not in that list", and "A change to `_look89.css` or `_look89.js` needs `npm run inject:shell` after it: that tool writes the new file hash into each new-look issue."; the `_shell.css` paragraph and the Print Mode line name #021 too.
  - The page skill, table "Which look": a row for #021 (new look; rebuilt from its old page; a shipped page); the row of the old look names the page of #020 as the model; one sentence names `LOOK89_REBUILT`. Step 4 says "an old-look page" in place of "a page of #022 or lower".
  - `src/data/issues.js` comment, `scripts/lib/look89.mjs` head comment, `docs/team/briefs/look-and-feel.md` line 63 (the page to look at is `/issues/021/`), and one note in section 3 of `docs/superpowers/specs/2026-12-24-new-look-design.md` that points to the new design.
- [x] **Step 4:** `npm test`, `npm run verify`, `npm run verify:team`, `npm run build` → all pass.
- [x] **Step 5:** Commit by name: `feat(look89): the sample page goes; the rules name the rebuilt issue #021`.

### Task 5: The painted cover (needs the owner's pick)

**Files:** `public/covers/heroes/021-hero.png`, `src/data/issues.js`, `public/covers/021-*`, `public/issues/021/index.html`.

- [x] **Step 1 (first half):** The candidates exist: `public/covers/heroes/candidates/021-{1..4}.png` (made 2026-12-25). The owner picks one. Then `npm run hero:pick -- 021 <n>`.
- [x] **Step 2:** `src/data/issues.js`, issue #021: `hero: 'heroes/021-hero.png'`, `coverStar: 'yob'`, `price: '£4.99'`, three `coverLines`, five `flashes`. Each text says a thing that the rebuilt page holds; read the page for each one before it is written.
- [x] **Step 3:** `npm run covers && npm run inject:og && npm run inject:look && git status --short`. Restore each changed cover file of another issue: `git checkout -- public/covers/016-* public/covers/017-* public/covers/018-*`. Expected new or changed: `021-splash.png`, `021-square.png`, `021-og.png`, `021-page.jpg`, the page of #021.
- [x] **Step 4:** `npm test`, `npm run verify`, `npm run build` → pass. Look at `021-splash.png` and `021-og.png`.
- [x] **Step 5:** Commit by name: `feat(021): the painted cover of issue #021`.

### Task 6: Pictures, the Art Director, the record

- [x] **Step 1 (before the cover; again after it):** `npm run build`, serve `dist/`, and take pictures of `/issues/021/` with headless Chrome at 1280×800 and 390×844: the first view, and each of the eleven sections at its full length. Save them in `$SCRATCH/shots-021/`.
- [x] **Step 2:** The `ctrlwatch-art-director` agent scores the pictures against the seven points of `docs/team/briefs/look-and-feel.md`. A fault that the tool can repair is repaired; a fault of the style file is written down (the style file does not change in this work).
- [x] **Step 3:** A build log at the end of this file: what ran, the results, what is open. Commit.
- [x] **Step 4 (needs the owner's word):** push; a draft pull request on top of PR #20 (body by the `pr` skill); the notebook entry on `main` (`docs/team/decisions.md`, next free number, `team: … [skip netlify]`).
- [ ] **Step 5 (the window):** ready only after: the robot's pull request for #022 is open; PR #20 is merged; the owner's phone check on the deploy preview. The owner merges.

---

## Build log (2026-12-25)

Built in one session on the local branch `design/issue-021-new-look`, with the owner's words of 2026-12-25: "change the real #021"; "yes, make the painted cover, the design is right". Nothing is pushed. The repo files are the truth.

**Tasks 1 to 4: done.** Commits `1d11d70` (the gate lists #021), `b548ee7` (the cut mark in the five content files), `79cb256` (the rebuilt page and its six card copies), `0806384` (the sample page, its tool, its test and its fixtures are gone; the redirect; the rule texts; the gate fails #021 with the old look).

**Yob's four lines** came from the `ctrlwatch-writer` agent. They are in the page (`<p class="yob-says">`). The owner has not read them yet.

**The one-time checks (Task 3 Step 4).** (a) The six tests of the sample test, pointed at the real page, passed: the gate checks with no fault, each paragraph is text of the old page, the picture rule, the break rule (160 words), the file hash. (b) The word check: outside the reviews and the fight, the only words of the old page that are not on the new page are labels of the old template (`EDITOR'S LETTER`, `CURRENT EVENTS`, `FICTIONAL INTERVIEWS` and the like), the decoration signs, and the text of the old "see the live Top 50" banner.

**Pictures (Task 6 Step 1), before the cover.** Headless Chrome, 1280×800 and 390×844, each section at its full length; no broken picture. The longest stretch with no picture, measured the same way on the live sample page and on the rebuilt page, is equal in each section but for Press Start on a phone (1.43 screens against 1.14): the cover is not in yet.

**Found and repaired: the letters of a painted cover (commit `55f41d2`).** `scripts/lib/cover-compositor.mjs` gave the fonts to resvg-js as buffers. With a `fontBuffers` key, resvg-js 2.6.2 in Node drops all the font options and draws text in a font of the machine. So the committed covers of #016 to #018 do not have Archivo Black (they have a plain sans of the machine that made them), and `npm run covers` wrote them again with other bytes on this machine: this is the cause that the plan of the rules lists as unknown. Repair: the font files are given by path; the arrow of a cover line is a drawn triangle (the cover fonts hold no "▶", and resvg draws a whole line in one font); a long star label gets smaller letters. Three tests: `test/cover-fonts.test.mjs`. No cover file changed in that commit. **Still true:** `npm run covers` writes the covers of #016 to #018 again, now with the right letters; those files stay out of a commit until the owner says that the old covers get the new letters.

**Checks at the end:** `npm test` 267 of 267; `npm run verify` all checks passed, 1 new-look issue; `npm run verify:team` OK; `npm run build` 146 pages.

**Open:**

1. **Task 5, the cover.** Four candidates are in `public/covers/heroes/candidates/` (not in git). Candidate 1 is square and not on-model. A sheet shows 2, 3 and 4 as finished covers: `public/covers/heroes/candidates/021-pick-sheet.jpg`. The owner picks. The cover texts of the sheet (each one is in the issue): lines `▶ BOSS FIGHT: MARK ROBER vs STUFF MADE HERE`, `▶ TROOM TROOM: THE CRAFT FACTORY SCORES 41`, `▶ 5 ENGINEERS BACK FROM THE DEAD`; flashes `MAKER SPECIAL!`, `4 NEW|REVIEWS`, `87%|EXCELLENT`, `THE SHED CAME FIRST`, `+ HIDDEN LEVELS x5`.
2. **The owner reads Yob's four lines.**
3. **Task 6 Steps 1 to 2 again, with the cover:** pictures, then the Art Director.
4. **Task 6 Step 4:** the owner's word for the push, the draft pull request on top of PR #20, the notebook entry.
5. **A later decision:** the covers of #016 to #018 with the right letters (piece 4 of the new look).

---

## Build log, part 2 (2026-12-25): the bright cover

This part replaces points 1 and 3 of the open list above.

**The owner's words.** On the sheet of the dark candidates 2, 3 and 4: "i didnt like any of the pictures". On the second sheet (dark and bright pictures): "bright, picture 10". The design file has the change in section 6.

**Task 5: done.** Picture 10 is `public/covers/heroes/021-hero.png` (`npm run hero:pick -- 021 10`). It was made with the bright text that is now in `scripts/generate-hero.mjs` (`--bright`) and in the recipe file; the reference was the #016 picture on paper.

- **The cover tool has a bright kind** (`coverLook: '89'` in `issues.js`): `scripts/lib/cover-furniture89.mjs` (the furniture), a branch in `scripts/lib/cover-compositor.mjs` (the paper takes the colour of the picture's own paper; the subject of the picture is fitted whole into the free box of each size; `textWidth` measures a line in the cover font), the palette `LOUD`. 9 tests: `test/cover-furniture89.test.mjs` (they failed first: the module did not exist). The dark kind has the same code path as before.
- **The data of #021:** `hero`, `coverStar`, `coverLook`, `price`, three cover lines, five flashes. Each text is in the issue: the fight (Mark Rober, Stuff Made Here), Troom Troom's score 41, five interviews, four reviews, the top review score 87 EXCELLENT, the headline "The Shed Came First", five Hidden Levels entries.
- **Files:** `public/covers/021-splash.png`, `021-square.png`, `021-og.png`, `021-page.jpg`; the page has the cover in Press Start and the og picture in its head. `npm run covers` wrote the covers of #016 to #018 again each time; they were restored with `git checkout` each time and are not in a commit.

**Task 6, steps 1 to 3: done.**

- **Pictures** with the cover in place, 1280×800 and 390×844: no broken picture. On a desktop the cover stands at the right of the editor's letter; on a phone it stands at the end of the letter. Phone, longest stretch with no picture: Press Start 1.14 screens (1.43 before the cover).
- **The Art Director** (2026-12-25): 6 of 7, "the look is right". Its points, and what was done:
  1. Square cover: a label hid the robot's head and left the frame. Repaired: the fourth flash slot is now in the middle under the title (upright and square).
  2. Wide cover: the frame cut the tip of a burst. Repaired: the slot moved.
  3. Phone, Yob's Save Point, 2.4 screens with no picture. A fault of the measure, not of the page: the measure did not count Yob's face at the head of a reply, which the gate counts (`scripts/lib/look89.mjs`). With the face counted the longest stretch is 1.54 screens, the same class as Player Profiles (1.55) and Hidden Levels (1.51).
  4. "The fight text says #37 for Stuff Made Here, the table says #38." Not a fault: #37 is the rank before this issue, #38 the rank after it; the fight's own last note and the tracker say "#37 → #38". The live page has the same two sentences.
  5. "87% EXCELLENT names no channel." Not changed: a taste note; the label is true (the score of the Simone Giertz review).
- **Checks at the end:** `npm test` 276 of 276; `npm run verify` all checks passed, 1 new-look issue; `npm run verify:team` OK; `npm run build` 146 pages.

**Open:**

1. **The owner reads Yob's four lines.**
2. **Task 6 Step 4:** the owner's word for the push, the draft pull request on top of PR #20, the notebook entry (the decision for #021 in the new look, and the bright cover).
3. **Task 6 Step 5:** the window (the robot's #022 pull request is open; PR #20 is merged; the owner's phone check).
4. **Later decisions of the owner:** the covers of #016 to #018 with the right letters; a bright cover for #023 and later.

---

## Build log, part 3 (2026-12-25): Yob with edge

**The owner's words.** On the cover with picture 10: "i think the YOB looks too cuddly - i want a bit of edge on him, a little bit oscar the grouchy. es not supposed to look like a baby animation". On the next sheet (pictures 13 to 18, a grumpy Yob): "looks better - can you also show options of him with a mohawk or similar?". On the sheet with punk hair (pictures 19 to 27): "picture 21".

- **The picture.** Picture 21 is `public/covers/heroes/021-hero.png` (`npm run hero:pick -- 021 21`): the scene of picture 10 (wrench, small robot, yellow starburst, gears) with a scowl, thick brows and a pink mohawk. The reference of the service call was the candidate 15, and before it picture 10.
- **The picture tool.** `scripts/generate-hero.mjs` has one description of Yob for the two kinds of cover (`YOB`): rude and grumpy, heavy brows, half-closed eyes, a crooked smirk, a pink mohawk, not cute. The recipe file says the same. The covers of #016 to #018 keep the old, soft Yob.
- **One fault found and repaired.** On the wide cover (the picture for social cards) the big burst "87% EXCELLENT" hid the mouth of Yob: the picture is small on that size. The burst now stands with the words, at the right of the title, and the small label "+ HIDDEN LEVELS x5" has the foot of the picture, as on the other two sizes. A new test holds this (`test/cover-furniture89.test.mjs`): it fails with the old place and passes with the new one.
- **Files:** the four cover files of #021 are made again. The page file did not change (it points at the same file names).
- **Checks at the end:** `npm test` 277 of 277; `npm run verify` all checks passed, 1 new-look issue; `npm run verify:team` OK; `npm run build` 146 pages. One picture of the page at 1280×1000: the new cover stands in Press Start.

**Not done:** the Art Director did not see this cover (its score of 6 of 7 is for the cover with picture 10). The small face of Yob at the head of a reply on the page is the old drawing, with no mohawk.

**Open:** the list of part 2 holds. One more later decision of the owner: the drawn Yob on the page (the face at the head of a reply) gets the new look of Yob, or stays.

---

## Build log, part 4 (2026-12-25): the push, the pull request, the notebook

**The owner's words.** "yes, push and open the draft". Then, on the missing preview: "yes, change the target to main now".

- **Task 6 Step 4: done.** The branch is on GitHub. Before the push, a scan of the changes found no home path, no mail address and no key. The draft pull request is #21. The notebook entries are D-054 (issue #021 gets the new look, with a bright cover) and D-055 (Yob has edge), in one `team:` commit on `main` with `[skip netlify]`: it started no deploy.
- **The preview.** Netlify builds a preview only for a pull request that points at `main`. Pull request #21 pointed at the branch of #20 and got none. With the owner's word its target is now `main`: it shows the commits of #20 too, until #20 is merged. The change of the target did not start Netlify, and one close and reopen of the pull request did not start it (no status after six minutes; #20 had one four seconds after it opened). A push to the branch starts it. This build log is that push.
- **A tool fault:** `gh pr edit` fails on this repo with a GraphQL error on "Projects (classic)" and changes nothing. `gh api -X PATCH repos/OWNER/REPO/pulls/N` does the same job.

**Open:**

1. **The owner reads Yob's four lines.**
2. **Task 6 Step 5, the window:** the robot's pull request of #022 is open (run of 2027-01-01); #20 is merged; the owner's phone check on the preview. The owner merges. Nobody marks #21 ready before the owner says so.
3. **Later decisions of the owner:** the covers of #016 to #018 with the right letters; a bright cover for #023 and later; the drawn Yob on the page gets the new look of Yob, or stays.

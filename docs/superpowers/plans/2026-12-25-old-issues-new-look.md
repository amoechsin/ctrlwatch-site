# The Old Issues in the New Look — Recipe and List

> **For a worker with no memory of this job (a robot run, or a new session):** this file is the whole job. Read it to the end. Do "At the start of each run". Then do ONE issue: the first open line of "The list" (a line with a condition is open only when its condition is true). Do the steps in their order. Obey each rule of "The rules". When a step fails two times, do "When an issue does not pass", and end the run.

**Goal:** each old issue of CTRL+WATCH gets the new look ("Loud 1989"), the newest first, down to #001. The owner asked for this on 2026-12-25: "converting all the old issues to the new look starting from most recent going back to the oldest". Issue #021 was the first (2026-12-25, merged). This job does the others.

**How:** a tool reads the old page from git and writes the new page with the same words. No person and no robot writes a sentence. A second tool proves it: no new text, no lost text, the scores of the day, the table of the day.

**Where:** the branch `design/old-issues-new-look`. One commit for each issue. A draft pull request to `main` holds the issues that are not merged yet, and it has a preview link. The owner looks at the preview and merges from the phone during the week (owner's word, 2026-12-25). A merge closes the pull request: the next run opens a new one. Nothing of this job goes live before the owner merges.

**Design of the new look:** `docs/superpowers/specs/2026-12-24-new-look-design.md`. **How #021 was done:** `docs/superpowers/plans/2026-12-25-issue-021-new-look.md`.

---

## The rules

1. **Write no sentence.** Not in a page, not in a review file, not in a fight file, not in the tracker. The words of a rebuilt page are the words of the old page. The one text that is not from the old page is a label of the new look (the tools print it) and the name of the Time Capsule shelf (from the tracker).
2. **Change no check to make an issue pass.** Not the gate (`scripts/verify-pipeline.mjs`, `scripts/lib/look89-checks.mjs`, the limits in `scripts/lib/look89.mjs`), not the proof (`scripts/lib/rebuild-check.mjs`), not a test. A fault is repaired in the rebuild tool, or in the file of the issue. A new test is welcome. A repair of the tool comes with a test that fails without it.
3. **Change no page by hand.** A rebuilt page is the page that the tool writes (a test checks this). To change a page: change the tool or `scripts/rebuild/NNN.json`, and run the steps again.
4. **Touch `main` never.** No push to `main`, no merge, no `gh pr ready`. The owner merges.
5. **Make no picture and spend no money.** No `npm run hero:gen` in a robot run. A rebuild keeps the cover that the issue has. A new cover is the owner's pick of a picture: the part "The covers of the old issues" says how an old issue gets one, in a session with the owner.
6. **Do not run `npm run cards`.** Each review has its card (`public/cards/<slug>.png`). When a card is missing, the issue does not pass: write it down.
7. **Stage files by name.** Never `git add .` or `git add -A`. Never stage `.drafts-018/`.
8. **The repo is public.** No home-folder path, no mail address of a person, no key and no robot id in a file or in a commit message.
9. **Leave alone:** `docs/team/authority.md`, each file in `.claude/agents/`, the continuity tracker, the page of an issue that is not the one of this run.
10. **One issue for each run.** The newest open issue of the list. Not two.
11. **Issue #020 keeps the old look until the pull request for issue #022 is open.** The tracker binds the monthly robot: it builds #022 from the page of #020 on `main` and from the `issues.js` entry of #020 (run of 2027-01-01). The owner merges this job during the week, so no commit of this branch changes `public/issues/020/index.html` or the entry of #020 before that pull request is open. The line of #020 in "The list" has the check.

---

## At the start of each run

```bash
git fetch origin
git checkout design/old-issues-new-look
git pull --ff-only origin design/old-issues-new-look
git merge origin/main
```

- `git merge origin/main` brings in what the owner merged, and the issue of the monthly robot. With a conflict in `src/data/issues.js` or `scripts/lib/look89.mjs`: keep the two changes (the entry of the new issue, and each `look: '89'` line). With another conflict: stop, write it into "What waits for the owner", and end the run.
- Then `npm ci` when `node_modules` is not there, and `npm run verify && npm test`. Each must pass before the first change. When one fails: that is the first work of the run. Repair it, or write it down and end the run.

---

## The steps for one issue (the page build of #014 to #020)

`NNN` is the number, with three digits. Run each command from the repo root.

**Step 1. The file of the issue.** Write `scripts/rebuild/NNN.json`:

```json
{
  "source": "<the full id of the commit that holds the old page>",
  "shelf": { "sign": "<gear|book|star|column|flask|note>", "name": "<the name of the shelf>" }
}
```

- `source`: run `git rev-parse origin/main`. The old page of NNN must be in that commit (`git show <id>:public/issues/NNN/index.html | grep -c 'data-look="89"'` prints 0).
- `shelf`: the Time Capsule shelf of the issue. Read the Time Capsule entry of the issue in `docs/continuity/CTRLWATCH_Continuity_Tracker.md`; the note below the list names the category (#020: "ESSAYISTS", so `"name": "Essayists"`). Write the name with capitals at the start of each word, and `&amp;` for "&". The sign: `gear` engineers and inventors, computing, makers of games; `book` writers, and cooks who are known for their books; `star` athletes, entertainers, comedians, players; `column` historians, rulers, statesmen; `flask` scientists; `note` musicians. When the interviews of one issue are from more than one category, write `"shelves": [ … ]` in place of `"shelf"`: one entry for each interview, in page order. When the tracker names no category for a person: stop, as "When an issue does not pass" says.

**Step 2. The cut marks.**

```bash
node scripts/rebuild-content-marks.mjs NNN --dry
node scripts/rebuild-content-marks.mjs NNN
```

The tool puts `<!-- more -->` into each review file and the fight file of the issue, and gives the fight file the pull quote of the old page. It changes no sentence. A fight with a long pull quote gets a shorter text: the fight block has no picture below its round table, and the phone limit counts the quote too. It ends with a fault line when a file needs a hand:

- "no paragraph end gives a short text of 60 to 320 words": the opening of the text is too short or too long for the gate. The tool takes the limits of a new issue first (120 to 320 words); an old review with a shorter opening gets the lower limit of a rebuilt old issue, 60 words (owner decision D-057). When a paragraph is too long: break it in two at a sentence end (a new empty line between two sentences; no other change), and run the tool again. When the opening is below 60 words up to the first heading: the issue does not pass. Write it down; do not move a heading and do not add a word.
- "has 0 pull quotes": write `pullQuote: "<…>"` into the frontmatter of the fight file by hand, above `originatingIssue:`. The quote is whole sentences of the old Boss Fight section that stand next to each other: the verdict of the fight. Copy it letter for letter. 8 to 45 words.

**Step 3. The list of the gate and the entry of the issue.**

- `scripts/lib/look89.mjs`: add `'NNN'` to `LOOK89_REBUILT`. Keep the list in order, the lowest number first.
- `src/data/issues.js`: the entry of NNN gets `look: '89',` in a new line after `published: true,`. Change no other field.

**Step 4. The page.**

```bash
node scripts/rebuild-issue-look.mjs NNN
npm run inject:og && npm run inject:seo && npm run inject:subscribe && npm run inject:trust && npm run inject:shell && npm run inject:look
git status --short
```

Expected in `git status`: `public/issues/NNN/index.html`, the new folder `public/issues/NNN/cards/`, the content files of step 2, the two files of step 3, `scripts/rebuild/NNN.json`. No page of another issue.

A fault line of the rebuild tool says what it needs. The common ones:

- "the tile of … is N words": give `"tiles": { "<section id>": { "h": "…", "d": "…" } }` in the file of the issue. Each text is copied from the old page, letter for letter: up to 10 words for `h`, up to 20 for `d`.
- "the header of the old section has a paragraph that is no intro and no correction note", "no review file … for the channel", or a section that the tool does not know: the old page has a part that the tool has no place for. Repair the tool (rule 2: with a test), or write it down.

**An issue with a painted cover (`hero` in its entry: #016, #017, #018).** Its page shows the cover, and the fill tool needs `public/covers/NNN-page.jpg`. Make it, and put back each other cover file:

```bash
npm run covers
git checkout -- public/covers/016-og.png public/covers/016-splash.png public/covers/016-square.png public/covers/017-og.png public/covers/017-splash.png public/covers/017-square.png public/covers/018-og.png public/covers/018-splash.png public/covers/018-square.png
git status --short public/covers public/og-default.png
```

Expected after this: one new file, `public/covers/NNN-page.jpg`, and no changed cover file. When another cover file shows as changed: `git checkout --` that file too. Stage `NNN-page.jpg` only. Then run `npm run inject:look` again. (The owner decides later if the covers of #016 to #018 get the letters of the new font and a bright cover.)

**Step 5. The checks.** Each one must pass.

```bash
npm run verify
node scripts/check-rebuild.mjs NNN
npm test
npm run build
```

- `npm run verify` prints `N new-look issue(s) pass the checks L1 to L10` and `all checks passed`.
- `node scripts/check-rebuild.mjs NNN` prints a line that starts with `✔ #NNN:`. A `note:` line is for the log of this file; it is no fault. Copy each note into the log: the owner reads there how many old words of the reviews and of the fight are on no page of today (owner decision D-057).
- `npm test`: no test fails. A test that reads NNN as an old-look page can fail now. Read the test. Give it the repair that the new look needs: the test must still check its point for the issues that have the old look. Do not delete a test.
- `npm run build`: the page count is the count before the run.

A fault of the proof and its repair:

- "new text in …": the page holds a text that is in no source. Find where it comes from. A label that a tool prints is added to `TOOL_LABELS` in `scripts/lib/rebuild-check.mjs` ONLY when it is in the code of a tool of the new look, letter for letter. No other text is added there.
- "lost text in …": the tool left a part of the old page out. Give the part its place in the tool. (Old words of a review or of the fight that are on no page of today are a note, and no fault: D-057.)
- "scores of …": a later issue gave the channel new numbers, and the review file has them. The rebuilt issue must print the numbers of its day. The fill tool has no way to do this yet: the issue does not pass. Write it down. (A verdict word that the old page printed against the score table of the magazine is a note: the new page prints the word of the table.)
- "the ranking table …": the table must be the table of the old page, letter for letter.

**Step 6. The length on a phone.** A reader on a phone must not scroll more than about one and a half screens with no picture (owner decision D-050). The word limits of the gate do this work. When Chrome is on the machine, measure it too, and write the numbers into the log. When it is not, write "not measured" into the log.

**Step 7. The commit and the push.**

- In "The list" of this file: the line of NNN gets `[x]`, the date, and the short id of the commit comes with the next run (write "this commit").
- In "The log" of this file: three to six lines. What ran, the results, each `note:` line of the proof, what waits for the owner.
- Stage by name: the page, each file of `public/issues/NNN/cards/`, the content files, `scripts/rebuild/NNN.json`, `scripts/lib/look89.mjs`, `src/data/issues.js`, this file, and each file that a repair changed.
- The message: `feat(NNN): the page of issue #NNN is rebuilt in the new look`, and the trailer lines that the session gives.
- `git push origin design/old-issues-new-look`. The push is allowed by the owner's word for this job (see "The owner's word"). With no such word in that part: do not push; end the run.
- The pull request. `gh pr list --head design/old-issues-new-look --state open` shows the open one. With none: open a new draft pull request to `main` (`gh pr create --draft --base main`). The title: `Old issues in the new look: #NNN`; add each later issue to the title with `gh api -X PATCH repos/{owner}/{repo}/pulls/<number> -f title=…` (`gh pr edit` fails on this repo). The body has three parts: "Summary" (the issues of this pull request, one line each), "Evidence" (the results of step 5 and step 6 for each issue), "Merge Danger" (a two-way door: `git revert` of the merge puts each old page back; blast radius: the pages of the named issues). The body ends with the line that the session gives for a pull request.
- Never `gh pr ready`, never a merge: the owner does the two on the phone.

---

## When an issue does not pass

1. Put the repo back: `git checkout -- .` and delete the new files of this run (`git status --short` names them). Keep nothing of a half-done issue.
2. In "The list": the line of NNN gets `[!]` and one sentence that says what stopped it, with the fault line of the tool.
3. In "What waits for the owner": one entry, in plain words, with two options at most and a pick.
4. Commit this file only: `docs(rebuild): issue #NNN waits for the owner`. Push.
5. End the run. The next run takes the next open line: an issue with `[!]` is not open.

---

## The older page builds (#013 and lower)

The tool knows the page build of #014 to #021. The old pages of #013 and lower have other builds, and some have fewer than eleven sections.

- Do not build such a page by hand, and do not copy text by hand.
- The way: teach the tool the older build. One page family at a time, with tests. The proof (`node scripts/check-rebuild.mjs NNN`) and the gate must pass with no change to them.
- A section that the old page does not have: the new page does not have it, and the tab bar has no tab for it (owner decision D-057; the gate and the proof accept this for a rebuilt old issue). The tool must leave out the section, its tab and its tile. Write no text for a section that the old page does not have.

---

## The covers of the old issues

**The owner's word (2026-12-26):** each old issue gets a cover too, with a theme like the theme of the issue. This is the second job of this plan. It does not stop the page rebuild and it does not wait for it: an issue can get its cover before or after its page.

**What a cover is here.** The bright cover of #021 (`coverLook: '89'`): Yob with attitude on plain cream paper, in a scene of the theme of the issue, with the red logo and flat stickers. One style for all issues, one theme for each. The recipe of the picture is `scripts/lib/cover-art-recipe.md`, part "Bright variant".

**Who does what.**

- **The rebuild robot makes no cover.** A picture costs money and needs a key (`FAL_KEY`), and the owner picks each picture by eye. Rule 5 holds for each robot run.
- **A session with the owner makes the covers.** The session makes four candidates for an issue, shows one sheet, and the owner names a number ("picture 3"). No picture goes into the repo without that word. The owner can say "make them again" with another subject.
- A batch is fine: the candidates of several issues in one sitting, one sheet for each issue.

**The steps for one cover.** `NNN` is the number of the issue.

1. The subject. Start from the line of NNN in the table below. The owner can give another. The subject is a scene for Yob: no words in the picture, and no face of a real person (the hard rules of the picture recipe).
2. `npm run hero:gen -- NNN "<subject>" --bright`. The candidates land in `public/covers/heroes/candidates/` (not in git).
3. The owner picks. `npm run hero:pick -- NNN <number>` writes `public/covers/heroes/NNN-hero.png`.
4. `src/data/issues.js`, the entry of NNN: `hero: 'heroes/NNN-hero.png'`, `coverStar: 'yob'`, `coverLook: '89'`, `price: '£4.99'`, `coverLines` and `flashes` (colours of the new look). Change no other field.
5. The words on the cover. Rule 1 holds: a cover line and a sticker are words of the issue. A name, a headline, a score or a count of the old page, with the section label in front ("▶ BOSS FIGHT: A vs B"). Three cover lines, up to six stickers. The owner reads them on the sheet of step 6.
6. `npm run covers`, then `git status --short public/covers`. Expected: the three sizes of NNN (`NNN-splash.png`, `NNN-square.png`, `NNN-og.png`), and `NNN-page.jpg` when the page of NNN has the new look. Put back each cover file of another issue that shows as changed. Show the owner the three sizes.
7. `npm run inject:og`. When the page of NNN has the new look: `npm run inject:look -- --refresh=NNN`, so the page shows the cover. An old-look page shows no cover: it gets the social picture and the archive picture only, and the cover comes onto the page with its rebuild.
8. The checks: `npm run verify`, `npm test`, `npm run build`, and `node scripts/check-rebuild.mjs NNN` when NNN is rebuilt. Then the commit, `feat(NNN): a bright cover for issue #NNN`, the push, and a line in the pull request. Stage by name: the hero, the cover files of NNN, `src/data/issues.js`, the page of NNN, this file.

**Three limits.**

- **#020:** rule 11 holds. No change of its `issues.js` entry before the pull request for issue #022 is open. Its picture can be made and picked before that day; steps 4 to 8 wait.
- **#016, #017, #018** have a dark painted cover. A bright one takes its place only when the owner says so for that issue: the line of the table says "has a dark cover".
- **Money.** Four candidates for each of 20 issues are 80 pictures, and more when the owner asks for a second sheet. The session says the count before each batch.

**The table.** Newest first. `[ ]` no bright cover, `[x]` done. The subject is a start for the picture tool, and no text of the magazine; the owner changes it freely.

| | Issue | Theme | A subject to start from (Yob is …) |
|---|---|---|---|
| [x] | #021 | The Maker Issue | done 2026-12-25: the wrench, the goggles and the small robot |
| [ ] | #020 | The Essay Issue | at a big typewriter with a tall stack of paper, a pen behind the ear (waits: rule 11) |
| [ ] | #019 | The Competition Issue | on the top step of a winner's podium, holding a gold cup up high |
| [ ] | #018 | The History Issue | has a dark cover. In a knight's helmet, unrolling a long old map |
| [ ] | #017 | The Machine Issue | has a dark cover. Nose to nose with a robot copy of himself |
| [ ] | #016 | The Gaming Issue | has a dark cover. Gripping a huge arcade joystick with both hands |
| [ ] | #015 | The Food Issue | in a chef's hat, tossing a pan with food flying out of it |
| [ ] | #014 | The Comedy Issue | on a small stage at a microphone stand, a rubber chicken in the other hand |
| [ ] | #013 | The Global Issue | sitting on top of a big globe, spinning it with one hand |
| [ ] | #012 | The Collisions Issue | between two bumper cars at the moment they crash, with stars flying |
| [ ] | #011 | The Politics Issue | at a speaker's stand with a megaphone, paper ballots flying around |
| [ ] | #010 | The Music Issue | playing an electric guitar next to a tall speaker stack |
| [ ] | #009 | The Niche Issue | looking through a big magnifying glass at a very small trophy |
| [ ] | #008 | The Nostalgia Issue | hugging an old television set with video tapes piled around |
| [ ] | #007 | The Voice Issue | shouting into a big old radio microphone, headphones on |
| [ ] | #006 | The Longevity Issue | leaning on a giant hourglass with a long white beard |
| [ ] | #005 | The Underground Issue | climbing out of a street manhole with a torch |
| [ ] | #004 | The Spectacle Issue | as a circus ringmaster in a top hat, fireworks behind him |
| [ ] | #003 | The Vision Issue | looking through a big brass telescope |
| [ ] | #002 | The Algorithm Issue | pulling the lever of a huge machine of gears and conveyor belts |
| [ ] | #001 | The Premiere Issue | cutting a red ribbon with giant scissors, on a red carpet |

A theme word here is the title of the issue in `src/data/issues.js`. Before a batch, the session reads the page of each issue and fits the subject to what the issue says: a title alone can mislead ("The Vision Issue").

---

## The list

Newest first. `[ ]` open, `[x]` done, `[!]` waits for the owner. A line with a condition is open only when its condition is true.

- [x] **#021** — done 2026-12-25, merged (pull request #21). Its file `scripts/rebuild/021.json` holds the picks of that day.
- [ ] **#020** — **CONDITION: the pull request for issue #022 is open or merged.** Check: `git cat-file -e origin/main:public/issues/022/index.html` has exit code 0, or `gh pr list --state open --json number,files --jq '.[] | select(any(.files[]; .path == "public/issues/022/index.html")) | .number'` prints a number. With the condition false: skip this line. With it true: do this line before each other open line. The issue was rebuilt on 2026-12-25 (commit `9c4d088`) and passed each check; it was put back to the old look on the same day, by rule 11. Its file, for step 1: `"source"` is `4fdee481a4b219f49aafc9b086b8c87ae073cb40` (the commit of `main` before this job; it holds the old page of #020), `"shelf": { "sign": "book", "name": "Essayists" }`. The cut marks are in its files. After its rebuild, change one sentence of `.claude/skill/ctrlwatch-html-generation/SKILL.md`: the model of the old look is then `git show 4fdee48:public/issues/020/index.html` only.
- [x] **#019** — done 2026-12-25 (this commit; a robot run). Shelf: Athletes &amp; Arena Voices. Two reviews have the lower limit (`ibai-llanos` 95 words, `summoning-salt` 112). The pull quote of the fight was copied by hand from "The Decision" of the old page (step 2). The proof: 177 old words of the reviews and the fight are on no page of today (the log has the notes).
- [x] **#018** — done 2026-12-28 (this commit; the session of the 11:00 run, after the owner's yes to point 3: D-059). Shelf: Historians and Chroniclers. Four reviews (`fall-of-civilizations` 118 words, `kings-and-generals` 96, `nota-bene` 136, `oversimplified` 178); the review of OverSimplified is a second review, and its file names #012 as before. The fight has 142 words and the pull quote of the old page. The proof: 40 old words of the reviews and the fight are on no page of today (the log has the notes). Its page shows its dark painted cover (`public/covers/018-page.jpg`).
- [x] **#017** — done 2026-12-25 (commit `81d2787`). Shelf: Computing Pioneers. Its page shows its dark painted cover (`public/covers/017-page.jpg`).
- [x] **#016** — done 2026-12-25 (commit `9441037`). Shelf: Gaming Pioneers. Its page shows its dark painted cover (`public/covers/016-page.jpg`).
- [x] **#015** — done 2026-12-26 (this commit; a robot run). Shelf: Culinary. Five reviews (198, 225, 192, 224 and 251 words). The pull quote of the fight was copied by hand from the last paragraph of the old Boss Fight section (step 2). The proof: 413 old words of the reviews and the fight are on no page of today, and the verdict word of De Mi Rancho a Tu Cocina is the word of the table (the log has the notes; D-057, points 3 and 4). No painted cover: the page shows no cover.
- [x] **#014** — done 2026-12-28 (this commit; the session of the 11:00 run, under D-058). Shelves, as the tracker names the pools: Comedy three times (Radner, Farley, Kinison), Arts/Literature two times (Capote, Hemingway), Film/TV (Lucille Ball). Four reviews (`eddy-burback` 203 words, `jenny-nicholson` 193, `porta-dos-fundos` 200, `ryan-george-pitch-meeting` 162); the review files of Danny Gonzalez and Drew Gooden, the fighters, are no reviews of the page and got no mark. The fight has 216 words and the pull quote of the old page (31 words). The proof: 182 old words of the reviews and the fight are on no page of today (the log has the notes). No painted cover: the page shows no cover.
- [x] **#013** — done 2026-12-26 (this commit; the session of the 19:00 run, after the owner's yes to point 5: D-058). The first page of an older build, the panel build. Shelves, as the tracker names the pools: Film/TV three times (Kurosawa, Bergman, Fellini), Science/Philosophy two times (Curie, Einstein), Arts/Literature (Wilde). Five reviews (243, 261, 200, 255 and 248 words); the review file of TED-Ed, a fighter, is no review of the page (D-058). The pull quote of the fight was copied by hand from round 5 of the old Boss Fight section; it is the quote that the fight page of today shows (step 2). The proof: 132 old words of the fight are on no page of today (the log has the note). No painted cover: the page shows no cover.
- [x] **#012** — done 2026-12-28 (this commit; the session of the 11:00 run, under D-058). An older page build, the card build: the proof and the rebuild tool learned it, with tests. Shelves, as the tracker names the pools: Other two times (Leonardo da Vinci, Hedy Lamarr), Science/Philosophy (Ada Lovelace), Comedy (Douglas Adams), Science/Philosophy (Oliver Sacks), Sport / Activism / Polymaths (Bruce Lee). Five reviews (`answer-in-progress` 226 words, `jacob-geller` 262, `legal-eagle` 244, `nas-daily` 219, `tasting-history-with-max-miller` 222); the review files of OverSimplified and Sam O'Nella Academy, the fighters, are no reviews of the page. The fight has 136 words; its pull quote was copied by hand from the last paragraph of the old Boss Fight section (step 2). The proof: 53 old words of the reviews and the fight are on no page of today (the log has the notes). No painted cover: the page shows no cover.
- [!] **#011** — waits for the owner since 2026-12-27 (a robot run, 11:00 UTC). An older page build: the build of #012 in two points, and its own in a third. The proof (as it is) reads the old page of `main` this way: it finds 9 of its 11 sections (the old page names two of them `special-feature` and `yob-letters`, and the proof looks for `cheat-codes` and `save-point`); it reads 0 of the 6 score cards of the old Player Profiles section (a card there is a `div.scorecard` with `score-title`, `score-num`, `score-final-num` and `verdict-badge`; the proof looks for `score-card`, `channel-name`, `cat-score`, `overall-score` and `verdict-banner`); the ranking table has the class `top50-table`, so the proof can compare it. Eight review files name #011; two are the fighters (`contrapoints`, `philosophy-tube`). The fault line that a right page would get, one for each of the six other files (`breaking-points`, `hasanabi`, `johnny-harris`, `prageru`, `some-more-news`, `tldr-news`): `scores: the old page has no score card for "<channel>"`. The way out is a change of the proof (D-058), and a robot run does not do it (rule 2). See point 9 of "What waits for the owner".
- [!] **#010** — waits for the owner since 2026-12-27 (a robot run, 19:00 UTC). An older page build of its own: the tab build. The proof (as it is) reads the old page of `main` this way: it finds 0 of its 11 sections (each part of the old page is a `<div id="tab-…" class="tab-panel">` with a short name: `tab-cover`, `tab-news`, `tab-capsule`, `tab-profiles`, `tab-bossfight`, `tab-scores`, `tab-hidden`, `tab-feature`, `tab-gameover`, `tab-yob`, `tab-ads`; the proof looks for a `<section>` tag or a `section-panel` with the names of today); it reads 0 of the 4 score cards of the old Player Profiles part (a card there is a `div.scorecard` with `review-channel-name`, `scorecard-score`, `score-number` and `score-verdict`; the proof looks for `score-card`, `channel-name`, `cat-score`, `overall-score` and `verdict-banner`); the ranking table has the class `ranking-table`, and not `top50-table`. Six review files name #010; two are the fighters (`12tone`, `rick-beato`). The fault line that a right page would get, one for each of the four other files (`adam-neely`, `davie504`, `sideways`, `tantacrul`): `scores: the old page has no score card for "<channel>"`. The way out is a change of the proof (D-058), and a robot run does not do it (rule 2). See point 10 of "What waits for the owner".
- [!] **#009** — waits for the owner since 2026-12-28 (a robot run, 03:00 UTC). An older page build of its own: a tab build, and not the one of #010. The proof (as it is) reads the old page of `main` this way: it finds 0 of its 11 sections (each part of the old page is a `<div id="…" class="tab-content">`; nine have the names of today, and two are named `special-feature` and `yob`, where the proof looks for `cheat-codes` and `save-point`; the proof looks for a `<section>` tag or a `section-panel`); it reads 0 of the 4 score cards of the old Player Profiles part (a card there is a `div.scorecard` with `scorecard-header`, `score-value`, `total-score` and `verdict-tag`, and the name of the channel stands in the header line, as "TOWNSENDS — SCORECARD"; the proof looks for `score-card`, `channel-name`, `cat-score`, `overall-score` and `verdict-banner`); the ranking table has the class `rankings-table`, and not `top50-table`. Six review files name #009; two are the fighters (`binging-with-babish`, `joshua-weissman`). The fault line that a right page would get, one for each of the four other files (`bright-side`, `clickspring`, `map-men-jay-and-mark`, `townsends`): `scores: the old page has no score card for "<channel>"`. The way out is a change of the proof (D-058), and a robot run does not do it (rule 2). See point 11 of "What waits for the owner".
- [!] **#008** — waits for the owner since 2026-12-28 (a robot run, 11:00 UTC). An older page build of its own: its parts are `<section>` tags, as the proof wants, and three of them have other names. The proof (as it is) reads the old page of `main` this way: it finds 8 of its 11 sections (the old page names three of them `player-profile`, `special-feature` and `yob-save`, and the proof looks for `player-profiles`, `cheat-codes` and `save-point`); it reads 0 of the 4 score cards of the old Player Profiles part (a card there is a `div.scorecard` with `scorecard-title`, `score-val`, `review-score-num` and `review-verdict`, and the name of the channel stands in the title line, as "SCORECARD — WHANG!"; the proof looks for `score-card`, `channel-name`, `cat-score`, `overall-score` and `verdict-banner`); the ranking table has the class `top50-table`, so the proof can compare it. Four review files name #008 (`caddicarus`, `scott-the-woz`, `watchmojo`, `whang`), and the old page prints four reviews; the fighters (Company Man, Defunctland) have no review file. The fault line that a right page would get, one for each of the four files: `scores: the old page has no score card for "<channel>"`. The way out is a change of the proof (D-058), and a robot run does not do it (rule 2). See point 12 of "What waits for the owner".
- [!] **#007** — waits for the owner since 2026-12-28 (a robot run, 19:00 UTC). An older page build of its own: its parts are `<section>` tags with the class `section-content`. The proof (as it is) reads the old page of `main` this way: it finds 11 of its 11 sections (two under their old names, `special-feature` and `yobs-save-point`, which the proof knows); it reads 0 of the 4 score cards of the old Player Profiles part (a card there is a `div.scorecard` with `scorecard-title`, `score-value`, `final-score-number` and `final-score-verdict`, and the name of the channel stands above the card in a `div.review-channel-name`; the proof looks for a `div.score-card` with `channel-name`, `cat-score`, `overall-score` and `verdict-banner`, or with `score-card-header` and `score-total-value`); the ranking table has the class `top50-table`, so the proof can compare it. Five review files name #007; one is a fighter (`lemmino`; the other fighter, Internet Historian, has a review file that names another issue). The fault line that a right page would get, one for each of the four other files (`jcs-criminal-psychology`, `nexpo`, `penguinz0-cr1tikal`, `videogamedunkey`): `scores: the old page has no score card for "<channel>"`. The rebuild tool does not know this build either (it is no panel build and no card build). The way out is a change of the proof (D-058), and a robot run does not do it (rule 2). See point 19 of "What waits for the owner".
- [ ] **#006** — older page build.
- [ ] **#005** — older page build.
- [ ] **#004** — older page build.
- [ ] **#003** — older page build.
- [ ] **#002** — older page build.
- [ ] **#001** — older page build.

Issue #022 does not exist yet. The monthly robot builds it in the old look on 2027-01-01. It joins this list after its merge.

---

## The owner's word

- 2026-12-25: "i dont want you to stop with converting all the old issues to the new look starting from most recent going back to the oldest". This is the word for the job.
- 2026-12-25: "i want to do it while on vacation". The owner merges from the phone during the week, pull request by pull request. This is why issue #020 waits (rule 11).
- 2026-12-26: "I want you to add to the plan to add covers even in the old issues using similar themes". This is the word for the part "The covers of the old issues". The session's reading, not the owner's words: "similar themes" means the bright cover style of #021 for each old issue, with a scene that fits the theme of that issue. Not said by the owner yet: a yes to the money for the pictures, and a yes to a bright cover in place of the dark covers of #016 to #018.
- 2026-12-26: "A", in the session of the 19:00 run, to the two options of point 5 of "What waits for the owner" (notebook entry D-058): the proof learns the older page builds, with tests, and each check stays as strict as it is. The session's reading, not the owner's words: the yes covers the rule for a fighter with a review file (point 4, option (a)), because #013 needs it; it does not yet cover the rule for a second review (point 3, #018), which #013 does not need.
- 2026-12-28: "Yes", in the session of the 11:00 run, to point 3 (notebook entry D-059): the rule for a second review, in the proof and in the tools, with tests. In the same message, to the choice between a sitting and a robot run for the older page builds: "Don't you know what the design aesthetic and layout should look? Use the current issue (21)." The session's reading, not the owner's words: the owner wants the older issues done in the look of #021 and does not want to be asked about the look of each one. The stop was never the look: it is that the proof cannot read the old pages. The session did not read this as a word that a robot run may change a check; the older builds are done in a session, under D-058. The owner also said: the robot task is switched off for now.
- 2026-12-25: "yes", to six picks of the session (notebook entry D-057 in `docs/team/decisions.md`). The push of the branch `design/old-issues-new-look` after each issue: **allowed.** A draft pull request to `main`: **allowed.** The four rules of "The owner's decisions" below: decided. The merge and the button "Ready for review": the owner only.

---

## The owner's decisions (D-057, 2026-12-25)

The owner said yes to each of these. The gate and the proof have them, with tests. They are for a rebuilt old issue only: an issue from #023 on has no exception.

1. **A short review.** The gate accepts a short text of 60 to 320 words for a rebuilt old issue. Some old reviews open with fewer than 120 words up to their first heading, and the tool adds no word.
2. **Fewer than eleven sections.** A rebuilt old issue shows the sections that its old page has.
3. **Old text that is on no page of today.** The new look prints the opening of a review and of the fight, with a button to the full text at `/reviews/` and `/vs/`. For some old issues the page of today is another text than the text that the issue printed (measured on #015: 51 of the 66 sentences of the old fight are not in the fight file). The page of today is the text. The rebuild takes the old text off the live site, and git keeps it. The proof counts the words and lists them in a note: copy each note into the log.
4. **A verdict word that the old page printed wrong.** The page of #015 printed "80 GOOD" for De Mi Rancho a Tu Cocina; the table of the magazine says that 80 to 89 is EXCELLENT. A rebuilt page prints the word of the table. The numbers stay as printed.

---

## What waits for the owner

1. **Yob's second opinion.** The page of #021 has one line of Yob for each review; a writer wrote the four lines on 2026-12-25, and the owner read them. A rebuilt page of this job has none: rule 1. The owner can ask for them later; they go into `"yobSays"` of the file of the issue.
2. **The covers.** An issue with no painted cover shows no cover on its page. #016 to #018 show their dark painted cover. Each old issue gets a bright cover with its own theme (owner's word, 2026-12-26; the part "The covers of the old issues"). It waits for three things from the owner: a sitting with a session to pick the pictures, a yes to the cost (about 80 pictures for one sheet of each issue), and a yes or no to a bright cover for #016, #017 and #018.
3. **Issue #018 and the second review of OverSimplified.** The page of #018 prints four reviews. One is a second look at OverSimplified (79 in #012, 80 in #018). Its review file says "first reviewed in #012", which is true. The rebuild tool and the proof take the reviews of an issue from that line only, so they find three. Two options. (a) The owner allows one new rule in the tool and in the proof: a review of the old page whose file names an older issue belongs to the page too, when the channel name is the same and the numbers of the file are the numbers of the old page. This is a change of the proof, so it needs the owner's yes; it comes with tests. (b) The file of OverSimplified names #018 as its issue. This makes the line "first reviewed in" of its review page and of its Player Card wrong, moves its link from the page of #012 to the page of #018, and needs a new card picture. **Pick: (a).** It is the same case for each later issue with a second review, and it changes no fact of the magazine.
4. **Issue #014 and the two review files of its fight.** The page of #014 prints four reviews (Jenny Nicholson, Ryan George / Pitch Meeting, Eddy Burback, Porta dos Fundos). Drew Gooden and Danny Gonzalez got their scores in the Boss Fight of #014, and each has a review page that says "first reviewed in #014", which is true. The proof takes each review file that names the issue as a review of the page, so it asks for six review blocks and for six score cards; the old page has four. It is the mirror of point 3. Two options. (a) The owner allows one new rule in the tool and in the proof: a review file that names the issue is no review of the page when the old Player Profiles section has no score card for its channel and the channel is a fighter of the fight of that issue. The proof still checks its numbers: the fight file and the old Boss Fight section must print them. This is a change of the proof, so it needs the owner's yes; it comes with tests. (b) The new page shows six review blocks. Then the page of #014 prints two reviews that the issue never printed, and the masthead shouts "6 reviews"; the proof stops this too (no score card), so it needs the same yes. **Pick: (a).** It changes no fact of the magazine, and the new page shows what the old page showed. One yes for point 3 and point 4 opens #018 and #014.
5. **The older page builds (#012 to #001): the proof learns one build at a time, in a session.** The owner said yes on 2026-12-26 (D-058), and #013 is done with it: the proof now reads a section of the panel build, a score card name of that build, and it knows a fighter with a review file. The pages of #012 to #001 have still other builds (a read of 2026-12-26: only #011, #008 and #007 have a table with the class `top50-table`; no page of #012 to #001 but #006 has a score card that the proof reads). So each of them needs the same work as #013: the proof and the rebuild tool learn its build, with tests. This is a change of a check, and a robot run does not do it (rule 2): a robot run ends with "waits" for each of these lines. **What waits: a sitting with the owner for each page family, or the owner's word that a robot run may teach the proof an older build under D-058.** Until then the owner can switch the robot task off: its open lines are #020 (after the pull request of #022) and the lines of this point.
6. **Issue #014 can go now, and #018 needs one more yes.** D-058 has the rule for a fighter with a review file, so the stop of #014 (point 4) is gone from the proof. The rebuild tool has the same rule, and it needs the five repairs that the line of #014 names. #018 (point 3, the second review of OverSimplified) needs its own rule in the proof: the owner's "A" was read as not covering it.
7. **Three picks of the session in the page of #013, for the owner's eye.** (a) The line under the name of each old part ("// NEWS & DISPATCHES — APRIL 2026") is the intro line of the new section, in the capital letters of the old page. (b) The box "ISSUE #013 CHANGES" stood above the ranking table; it is now the first group of notes below it. (c) In a parody ad the price is the big line of the star, with "ONLY" above it and the rest below. Each is one small change in `scripts/lib/rebuild-old-builds.mjs` or in the rebuild tool.
8. **Issue #012 waits, and each line below it meets the same stop.** A robot run of 2026-12-27 read the old page of #012 with the proof and changed nothing: the proof reads no score card of that page, it does not find two of its sections (the special feature and Yob's page, which have other names there), and it has no ranking table to compare. A page of #012 cannot pass the proof as it is, and a page that passed would not be proved. Two options. (a) A sitting with a session: the proof and the rebuild tool learn the build of #012, with tests, as they learned #013 (D-058 allows it in a session). (b) The owner's word that a robot run may do this work under D-058. Until one of the two, each robot run marks one more line (#011, #010, …) as "waits" and builds no page. **Pick: (a), and the robot task switched off until then.** The task stops by itself on 2027-01-02.
9. **Issue #011 waits too: the same stop as #012.** A robot run of 2026-12-27 (11:00 UTC) read the old page of #011 with the proof and changed nothing. The proof reads no score card of that page (six cards, in a build of their own), and it does not find the special feature and Yob's page, which have other names there. The ranking table is the one part that it can compare. The two options are the options of point 8: (a) a sitting with a session, where the proof and the rebuild tool learn this build, with tests; (b) the owner's word that a robot run may do this work under D-058. **Pick: (a), and the robot task switched off until then.** With no word, the next runs mark #010, #009 and the lines below as "waits", one for each run, up to the stop date.
10. **Issue #010 waits too: the same stop, and a third page build.** A robot run of 2026-12-27 (19:00 UTC) read the old page of #010 with the proof and changed nothing. The proof finds no section of that page (its parts are tab boxes with short names), it reads none of its four score cards, and it has no ranking table to compare. The two options are the options of point 8: (a) a sitting with a session, where the proof and the rebuild tool learn this build, with tests; (b) the owner's word that a robot run may do this work under D-058. **Pick: (a), and the robot task switched off until then.** The owner merged pull request #25 on 2026-12-27, so the pages of #013, #015, #016, #017, #019 and #021 are live; this branch holds no new page since then. With no word, the next runs mark #009, #008 and the lines below as "waits", one for each run, up to the stop date.
11. **Issue #009 waits too: the same stop, and a fourth page build.** A robot run of 2026-12-28 (03:00 UTC) read the old page of #009 with the proof and changed nothing. The proof finds no section of that page (its parts are tab boxes of another kind than the ones of #010), it reads none of its four score cards, and it has no ranking table to compare. The two options are the options of point 8: (a) a sitting with a session, where the proof and the rebuild tool learn this build, with tests; (b) the owner's word that a robot run may do this work under D-058. **Pick: (a), and the robot task switched off until then.** The owner merged pull request #26 on 2026-12-27; it held notes of this file only, and this branch holds no new page since pull request #25. With no word, the next runs mark #008, #007 and the lines below as "waits", one for each run, up to the stop date.
12. **Issue #008 waits too: the same stop, and a fifth page build.** A robot run of 2026-12-28 (11:00 UTC) read the old page of #008 with the proof and changed nothing. The proof finds eight of its eleven sections (the reviews, the special feature and Yob's page have other names there), it reads none of its four score cards, and the ranking table is the one part that it can compare. The two options are the options of point 8: (a) a sitting with a session, where the proof and the rebuild tool learn this build, with tests; (b) the owner's word that a robot run may do this work under D-058. **Pick: (a), and the robot task switched off until then.** This branch holds no new page since pull request #25; the open pull request #27 holds notes of this file only. With no word, the next runs mark #007, #006 and the lines below as "waits", one for each run, up to the stop date.
13. **Issue #018 is done (D-059); #012 has one more stop from it.** The old page of #012 printed 79 for OverSimplified, and the review file has the 80 of #018. The fill tool prints the numbers of the file, so the rebuild of #012 needs a way to print the numbers of its day (the `history` list of the file has them: 79, GOOD). This is work for the session that teaches the tools the build of #012; it needs no word of the owner before it starts.
14. **The robot task.** The owner's word of 2026-12-28: switched off for now. The session has no tool for this switch: the owner does it in the settings of the task. The task stops by itself on 2027-01-02.
15. **Two points of the page of #014, for the owner's eye.** (a) The headline of Press Start is 16 words ("WHY YOUTUBE COMEDY STOPPED BEING FUNNY (AND THEN GOT FUNNY AGAIN, QUIETLY, IN PLACES YOU WEREN'T LOOKING)"): it is the headline of the old page, and on a wide screen it fills seven lines. (b) The letters page is long with no drawn sign, as in #015: each reply of Yob is short, so the tool places no sign between the letters.
16. **Pull request #27 was merged before the pages of #018 and #014 were pushed** (merged 2026-12-28, 11:07 UTC; the pages came after 14:00). It put notes on `main`, and no page. The pages of #018, #014 and #012 and the headline change are in pull request #28.
17. **Four picks of the session in the page of #012, for the owner's eye.** (a) Each part of the old page has a headline of its own ("News Bites", "Six Minds at the Intersection", "Head-to-Head", "Reader Letters", "Parody Advertisements" and so on): it is now the big headline of the new section. (b) The shelf of Leonardo da Vinci and Hedy Lamarr is named "Other", as the tracker names their pool: the page prints "The Other shelf." under the two frames. The owner can give another name in `scripts/rebuild/012.json`; it is a label, and the proof reads it from that file. (c) The pull quote of the fight is "Sam O'Nella wins. But Oversimplified should know: in any issue that isn't specifically about collisions, this fight might go the other way." (the last paragraph of the old fight). It is one line in `src/content/vs/oversimplified-vs-sam-onella-academy.md`. (d) The ranking table is printed with the cell names of the style file, and not with the styles of the old page; the proof compares the text of each cell.
18. **The older page builds go on in a session.** #011, #010 and #009 each have a build of their own (their lines in the list name the parts). The work for each is the work of #012: a step in `scripts/lib/rebuild-old-builds.mjs`, the readers of the proof, tests.
19. **Issue #007 waits too: the same stop, and a sixth page build.** A robot run of 2026-12-28 (19:00 UTC) read the old page of #007 with the proof and changed nothing. The proof finds each of its eleven sections and can compare the ranking table, and it reads none of its four score cards (they have a build of their own). The two options are the options of point 8: (a) a sitting with a session, where the proof and the rebuild tool learn this build, with tests; (b) the owner's word that a robot run may do this work under D-058. **Pick: (a).** The robot task still runs: it was not switched off (point 14), so this run came. With no word, the next runs mark #006, #005 and the lines below as "waits", one for each run, up to the stop date. The pages of #018, #014 and #012 came live with the merge of pull request #28; the open pull request #29 holds notes of this file only.

---

## The log

**2026-12-25, issue #020 (a local session).** The rebuild tool of #021 was deleted after its one run (commit `0806384`). It is back as a general tool: `scripts/rebuild-issue-look.mjs`, with `scripts/rebuild-content-marks.mjs`, `scripts/check-rebuild.mjs` and the sign picker `scripts/lib/rebuild-signs.mjs`. Proof that the general tool is the old tool: with `scripts/rebuild/021.json` it writes the page of #021 that the old tool wrote, byte for byte.

- The cut marks of #020: four reviews (194, 145, 210 and 210 words) and the fight (247 words; the pull quote is the one of the old page). No sentence changed.
- Found by the proof on its first run: the old page of #020 has two correction notes of December 2026 (Player Profiles, Hidden Levels), and the tool of #021 had no place for a note. Now each note stays, in a plain box at the top of its section (`aside.correction`; a new style of five lines in `public/issues/_look89.css`). The proof checks each note by itself.
- The gate: 2 new-look issues pass L1 to L10. The proof: no new text, no lost text, the scores of the day, the table of the day. Notes of the proof: Player Profiles, 16 words of the old page are in no content file (`waiting waiting sitting follows ago 100 100 100 100 enter enter joins joins roll next spends`: the label line under each channel name, "/100", and single words of sentences that a fact-check changed in the review file); Boss Fight, 11 words (`category tonight tonight known latest round round round 3 overall implications`).
- Measured on a phone (390 × 844, headless Chrome), the longest stretch with no picture, in screens: Press Start 1.5, Now Loading 1.17, Time Capsule 1.16, Player Profiles 1.29, Boss Fight 1.4, High Scores 0.85, Hidden Levels 1.0, Cheat Codes 0.99, Game Over 1.34, Yob's Save Point 1.36, Retro Ads 0.97. No broken picture at the two sizes. Two changes of the tool came from this measure: a pull quote and a subhead count as text height when the tool places a sign, and the notice of Yob's page opens with a sign.
- The burst of the masthead: the tool writes the count of the reviews. It says "NEW" when each review is a first review.
- `npm test`: 290 of 290. `npm run verify`: all checks passed. `npm run verify:team`: OK. `npm run build`: 146 pages.
- Not done: nothing is pushed. No director looked at the page.

**2026-12-25, issue #017 (the same local session).** #019 and #018 wait for the owner (the short openings), so #017 was next.

- The cut marks: four reviews (197, 167, 176 and 178 words) and the fight (208 words; the pull quote of the old page). No sentence changed.
- The painted cover: `npm run covers` made `public/covers/017-page.jpg`; the nine cover files of #016 to #018 were put back, and no other cover file changed.
- The gate found a fault on the first run: Game Over of #017 is one trend of more than 400 words, and the tool gave a trend one sign only (L10). Repair in the tool: a long trend gets one more sign. The page of #020 got one sign from the same repair.
- The proof gave a false fault on the first run: it did not find the fight scores in the old page, where two table cells stand side by side with no space. Repair in the proof: it reads the words of the old section with a space for each tag. The test of #017 covers it.
- The five correction notes of the old page are on the new page (Player Profiles, Boss Fight, Hidden Levels, Cheat Codes, Yob's Save Point).
- Notes of the proof: Player Profiles, 38 words of the old page are in no content file (the label line under each channel name with its counts, "/100", and single words of sentences that the fact-check of December 2026 changed in the review file); Boss Fight, 15 words (labels of the old tale of the tape and of the rounds).
- Phone, the longest stretch with no picture, in screens: Press Start 0.98, Now Loading 0.6, Time Capsule 0.99, Player Profiles 1.19, Boss Fight 1.26, High Scores 1.14, Hidden Levels 0.93, Cheat Codes 1.15, Game Over 1.12, Yob's Save Point 1.04, Retro Ads 0.8. No broken picture.
- `npm test`: all pass. `npm run verify`: 3 new-look issues pass L1 to L10. `npm run build`: 146 pages.

**2026-12-25, issue #016 (the same local session).**

- The cut marks: four reviews (208, 191, 196 and 185 words) and the fight (189 words; the pull quote of the old page, 40 words). No sentence changed.
- The old page marks the label of two reviews only ("NEW ★ Top 50 #21", "NEW ★ Top 50 #38"). The tool stopped. Repair in the tool: a review with no marked label gets the last part of its small line as its label ("DOES NOT ENTER TOP 50", the words of the old page).
- The old page numbers its Game Over trends "01" to "05". The proof found "1" to "5" on the new page as lost text. Repair in the tool: it prints the number of the old page.
- The phone measure found the fight at 1.55 screens with no picture (235 words and a quote of 40 words). Repair in the cut-mark tool: a word of the quote counts as two words of the text, so this fight is cut after paragraph 2. Measured again: 1.33. The marks of the fights of #020 and #017 come out the same with the new rule.
- The painted cover: `public/covers/016-page.jpg` is new; no other cover file changed.
- Notes of the proof: Player Profiles, 13 words of the old page are in no content file (`player player player 21 gmtk 100 100 100 100 profile profile profile 38`: labels and "/100"); Boss Fight, 38 words (the names and labels of the old tale of the tape, the round numbers, and words of sentences that are not in the fight file).
- Phone, the longest stretch with no picture, in screens: Press Start 1.23, Now Loading 0.59, Time Capsule 1.15, Player Profiles 1.41, Boss Fight 1.33, High Scores 1.16, Hidden Levels 1.03, Cheat Codes 0.92, Game Over 0.92, Yob's Save Point 1.13, Retro Ads 0.7. No broken picture.
- `npm test`: all pass. `npm run verify`: 4 new-look issues pass L1 to L10. `npm run build`: 146 pages.

**2026-12-25, trials of #015 and #014 (the same local session). Both are put back; no file of the two issues is changed.**

- #015: the tool stopped two times, and each stop is repaired in the tool. (1) The old page has no small line under a channel name and no marked label: the label is now the part of the heading after the dash ("THE NEGATIVE REVIEW"), and a heading with no dash gives no label. (2) The notes under the ranking table have two groups and one note with no bold opening: the tool now keeps the order of the old page. A paragraph that is only the old link to the live ranking is left out, because the button above the notes is that link.
- #015 then passed the gate (L1 to L10), and the proof stopped it for three reasons: see its line in the list, and points 5 and 6 of "What waits for the owner". The proof is right: the fight page of today is another text than the fight that the issue printed.
- #014: the tool stopped in the Time Capsule. See its line in the list.
- These repairs have no test of their own yet: the test of a page build is the rebuilt issue, and no issue of this build is rebuilt. The first rebuilt issue of the build (#015) gives the test.
- After the repairs the tool writes the pages of #016, #017, #020 and #021 as before (`node --test test/rebuild.test.mjs`: 18 of 18).

**2026-12-25, issue #020 is put back to the old look (the same local session).** The owner wants to merge during the week, from the phone. The tracker binds the monthly robot to the page of #020 and to its `issues.js` entry for issue #022 (run of 2027-01-01). So this branch holds no change of that page and of that entry: the page is the page of `main`, the card copies and `scripts/rebuild/020.json` are gone, `LOOK89_REBUILT` is 016, 017, 021. The cut marks of the four review files and of the fight file of #020 stay: the review pages and the fight page do not print them. The rebuild of #020 is one run of the steps, after the condition of its line is true.

**2026-12-25, the owner's yes (D-057), and the rules that it changes (the same local session).**

- The gate: a rebuilt old issue can have a short text from 60 words (`SHORT_MIN_REBUILT`), and it shows the sections that its old page has: a check of a section that such a page does not have is left out, a tab with no section is a fault. An issue from #023 on has no exception. Tests: `test/look89-checks.test.mjs` (two new tests), `test/look89-rules.test.mjs` (the rule text in `SKILL.md` and `CLAUDE.md`).
- The proof: old words of the reviews and of the fight that are on no page of today are a note with the count; a verdict word that the old page printed against the score table is a note; a section that the old page does not have is a note. A fault as before: new text, lost text in each other section, a lost correction note, a lost section, other numbers, a verdict word in a review file that is not the word of the table, another ranking table. Tests: `test/rebuild.test.mjs` (ten fault cases, three note cases).
- The cut-mark tool: it takes the limits of a new issue first, and the lower limit when no paragraph end fits.
- The result line of the proof says how many old words are on no page of today.
- `npm test`: all pass. `npm run verify`: 3 new-look issues pass L1 to L10. The pages of #016, #017 and #021 pass the proof as before.

**2026-12-25, issue #019 (a robot run, 16:03 UTC).** The condition of #020 is false (no page of #022 on `main`, and no open pull request holds one), so #019 was the first open line. At the start: `npm run verify` passed, `npm test` 297 of 297, `npm run build` 146 pages.

- The cut marks: four reviews (`dude-perfect` 127, `ibai-llanos` 95, `jomboy-media` 131, `summoning-salt` 112 words) and the fight (165 words). No sentence changed. The old Boss Fight section has no pull quote, so step 2 was done by hand: `pullQuote` is the last three sentences of "The Decision" of the old page, 32 words, letter for letter ("Levy won the boom. … the other one wins something slower."). The owner can pick another: it is one line in `src/content/vs/agadmator-vs-gothamchess.md`.
- The file of the issue: source `4fdee48`, shelf `star`, "Athletes &amp; Arena Voices" (the tracker: "ATHLETES & ARENA VOICES"). The tool wrote the page on its first run; no repair of a tool, no change of a check. No painted cover: the page shows no cover.
- The gate: 4 new-look issues pass L1 to L10 (016, 017, 019, 021). `npm run verify`: all checks passed. `npm test`: 297 of 297. `npm run build`: 146 pages, as before.
- The proof: `✔ #019: no new text; the old text is on the new page or on a page of today, but for 177 words of the reviews and the fight (see the notes); the scores of its day; the table of its day`.
- Note of the proof, Player Profiles: 63 of 2653 words of the old section are on no page of today: `negative evaluation connective tissue shelf shelf price documentaries ve fine moves 100 100 100 100 hold honestly superb curdling says though centre moments secretly high body 16 17m enter enter broadcasting yes sixteen depending tracker squint must must profile nation talking below 62m schedule unlike twelve pelé interview rotating babe ruth tabs pitcher frame brag explicit group pressed becoming diversified conglomerate explains thinned`.
- Note of the proof, Boss Fight: 114 of 1608 words of the old section are on no page of today: `category him whole coverage tal same layout carlsen niemann presenter est 8m still known weakness redistributed per per board board round round round round side split gotham but instructional sharper while taking stand applaud corners these metronome metronome temperament doesn need 3 ask brutal catalogues old revisit revisit headlines were build factories replayed squares serves 4 author sheer comment roasts sacrifices rooook liturgy achievement congregation pause find winning move capita arguably area 5 channels sincerity surf hard truth scorecard metabolise …` (the tool cuts the list there). The rough count of the list line (about 450 words) was too high: the proof counts 114.
- Phone (390 × 844, headless Chrome, a measure script of this run; the web fonts were not loaded, so the text stands in a stand-in font), the longest stretch with no picture, in screens: Press Start 1.24, Now Loading 0.98, Time Capsule 1.12, Player Profiles 1.06, Boss Fight 1.02, High Scores 1.01, Hidden Levels 1.0, Cheat Codes 1.43, Game Over 1.2, Yob's Save Point 1.39, Retro Ads 1.4. The same script gives #017 and #016 numbers within about 0.1 of their log lines for most sections (Retro Ads comes out higher: 1.33 and 1.29). No broken picture at 390 × 844 and at 1280 × 800.
- Waits for the owner: a look at `/issues/019/` in the preview, and the merge. No director looked at the page.

**2026-12-25, the names of the fight stay whole (a local session; the owner's word: "fix it").**

- Found on the phone picture of #019: a long name of one word broke inside the word in a name box of the fight ("AGADMATO / R"). 19 of the 42 fight names of the magazine have a word of 9 letters or more.
- The fight block now writes `--len` on each name (the letters of its longest word), as the review block does. `_look89.css` gives a long word smaller letters, never below 11.5px. On a phone the name can use 8px of the padding of its box on each side. On a page narrower than 912px the card beside a name is smaller.
- The fight blocks of #016, #017, #019 and #021 were built again (`npm run inject:look -- --refresh=NNN`), and `npm run inject:shell` wrote the new hash. In each page only the two name lines and the style link changed.
- A worker has nothing to do by hand: a rebuilt page gets `--len` from `npm run inject:look`.
- Measured in headless Chrome at 360, 375, 390, 412, 600, 720, 721, 744, 768, 820, 912, 1024 and 1280px: each name of the four pages is whole. At 320px "Videogamedunkey" (15 letters) breaks as before.
- `npm test`: 299 of 299. `npm run verify`: 4 new-look issues pass L1 to L10. The proof passes for the four pages.

**2026-12-25, issue #018 waits (a robot run, 19:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch), so #018 was the first open line. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed (4 new-look issues), `npm test` 299 of 299, `npm run build` 146 pages.

- Step 1 to step 3 ran with no fault. Step 4 stopped: the rebuild tool found no review file of #018 for OverSimplified. The old page prints its second review ("RE-EVALUATION · 79 → 80"); the file `src/content/reviews/oversimplified.md` names #012.
- No repair was made. The proof counts the review files that name the issue and compares the count with the blocks of the page; a page with four blocks fails it, and a page with three blocks loses a review of the old page. The way out is a change of the proof or a change of a fact in a review file: the owner's call (point 3 of "What waits for the owner").
- The repo was put back. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #015.

**2026-12-26, issue #015 (a robot run, 03:00 UTC).** The condition of #020 is false (no page of #022 on `main`, and no open pull request), and #018 waits, so #015 was the first open line. At the start: `git merge origin/main` brought the merge of pull request #24 (a fast-forward), `npm run verify` passed (4 new-look issues), `npm test` 299 of 299, `npm run build` 146 pages.

- The file of the issue: source `26ee4e4` (`origin/main` of this run; the page of #015 there is the page of `4fdee48`), shelf `book`, "Culinary" (the tracker: "FIRST CULINARY-CATEGORY FIGURE").
- The cut marks: five reviews (`chinese-cooking-demystified` 198, `de-mi-rancho-a-tu-cocina` 225, `j-kenji-lopez-alt` 192, `sohla-and-ham` 224, `tasty` 251 words) and the fight (206 words). No sentence changed. The old Boss Fight section has no pull quote, so step 2 was done by hand: `pullQuote` is the last four sentences of the last paragraph of the old section, 29 words, letter for letter ("Tasting History is the best history channel about food. … We keep the place."), the pick of the trial of 2026-12-25. The owner can pick another: it is one line in `src/content/vs/tasting-history-with-max-miller-vs-townsends.md`.
- The tool wrote the page on its first run; no repair of a tool, no change of a check. Seven card copies. No painted cover.
- The gate: 5 new-look issues pass L1 to L10 (015, 016, 017, 019, 021). `npm run verify`: all checks passed. `npm test`: 299 of 299. `npm run build`: 146 pages, as before.
- The proof: `✔ #015: no new text; the old text is on the new page or on a page of today, but for 413 words of the reviews and the fight (see the notes); the scores of its day; the table of its day`.
- Note of the proof, Player Profiles: player-profiles: 129 of 2864 words of the old section are on no page of today (not on the new page, not in a content file): `proved proved proved him decide ever paper kitchens doorstop work central generation lit himself this this this well registers explains needs hot go books earned right japanese american background background threads costume ingredients instincts deep appear re rhythm recurring segments quiet seeing eyes nobody nobody else level brave enough boring turns electric 100 100 100 100 100 life shunde guangdong specific tackle reverse engineer actual approximation twenty twenty afterthought ccd them less vulnerability dependent access set markets authority authority partly …` (the tool cuts the list there).
- Note of the proof, Boss Fight: boss-fight: 284 of 1577 words of the old section are on no page of today (not on the new page, not in a content file): `fight should these jon townsend eighteenth century century century century world world them each other kind kind both both both recovering serving only question different different different maintain flintlock historical historical historical historical single confident presenter presenter presenter presenter walk roman garum class class dining dining titanic titanic receipts hand trusts trusts senses scepticism closest space produce produce unusually fighters ranked sits 12 27 re re scoring asking rankings 2009 began ad living living supply supply catalogue catalogue 2 2 …` (the tool cuts the list there).
- Note of the proof, the verdict word: scores of "De Mi Rancho a Tu Cocina": the old page printed 80 GOOD; the table of the magazine says EXCELLENT for 80, and the new page prints EXCELLENT. The numbers are as printed.
- Phone (390 × 844, headless Chrome, a measure script of this run; the web fonts were not loaded, so the text stands in a stand-in font), the longest stretch with no picture, in screens. A score box, a table, a quote, the big line of Yob and the star line count as a break here: Press Start 1.04, Now Loading 0.55, Time Capsule 0.64, Player Profiles 0.75, Boss Fight 0.63, High Scores 1.55, Hidden Levels 0.77, Cheat Codes 1.0, Game Over 0.84, Yob's Save Point 0.6, Retro Ads 1.13. The same script gives #019 numbers close to its log lines (Player Profiles 1.06, High Scores 1.01, Cheat Codes 1.43, Retro Ads 1.4). High Scores is the notes under the table (five notes). With drawn pictures only as a break, the letters page of #015 is 7.44 screens (#019: 2.39): each reply of Yob is below 150 words, so the tool places no drawn sign between the six letters. No broken picture and no sideways scroll at 390 × 844 and at 1280 × 800.
- The repairs of the trial of 2026-12-25 (the label from the heading, the two groups of notes) have their test now in the rebuilt page: `test/rebuild.test.mjs` checks each issue with a file in `scripts/rebuild/`.
- Waits for the owner: a look at `/issues/015/` in the preview (the letters page and the notes under the table first), and the merge. No director looked at the page.

**2026-12-26, issue #014 waits (a robot run, 11:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch), and #018 waits, so #014 was the first open line. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed (5 new-look issues), `npm test` 299 of 299, `npm run build` 146 pages.

- The stop: six review files name #014, and the old page prints four reviews. The two others are the review files of the fighters, Drew Gooden and Danny Gonzalez. The proof counts six and finds four score cards: three fault lines (the line of #014 in the list has them). Rule 2 forbids a change of the proof, so the issue waits (point 4 of "What waits for the owner").
- A trial, to find each other stop before the owner reads this: a throwaway copy of the rebuild tool with five small repairs for the page build of #014 (the list line names them) wrote a page into a temp folder. The proof read that page two times. With the six files, as the proof is: the three fault lines, and no other. With the two files of the fighters left out (trial only): no fault.
- Notes of the proof on the trial page, with the two files left out: Player Profiles, 13 of 3146 words of the old section are on no page of today (`100 100 100 100 consistency consistency quality replay replay replay value value value`: "/100" and labels); Boss Fight, 206 of 1846 words (`drew danny danny danny danny danny danny danny audience have have videos videos videos both both both internet disagreed editor editor reviews capsule losing minority dissenting month s s s s letters page if if want probably probably isn values restraint restraint signature ipad ipad tiktok tiktok tiktok rabbit rare laughs weakness push aggressive greg community community community musical musical bits bits bits ability commit cursed content fifteen straight round particular gap apple product often hi5 hi5 studios studios mcjuggernuggets …`; the tool cuts the list there). The rough count of the old list line (about 640 words) was too high. A rule as in option (a) changes these counts: the proof then reads the fight file and the four review files, and a real run gives the true numbers.
- Not tried: the gate (L1 to L10), the fill tools, the phone measure. No page was built on the branch.
- The repo was put back. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #013: the first issue with an older page build.

**2026-12-26, the covers join the plan (the same session, on the owner's word).** New part: "The covers of the old issues", with the steps for one cover, three limits and a table of 21 issues with a subject to start from. Rule 5 and point 2 of "What waits for the owner" point to it. No picture was made, no cover file and no entry of `src/data/issues.js` changed, and the task of the robot is as it was: it makes no cover. This commit holds this file only.

**2026-12-26, issue #013 waits (a robot run, 19:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch), and #018 and #014 wait, so #013 was the first open line: the first issue with an older page build. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed (5 new-look issues), `npm test` 299 of 299, `npm run build` 146 pages.

- The stop came before the first change. The recipe says for an older build: teach the tool the build, and the proof and the gate must pass with no change to them. So this run read the old page with the proof first. The proof finds 0 of its 11 sections (the old page has `div` boxes with the class `section-panel`, and no `<section>` tag), no score card (the name has the class `channel-name-big`), and six review files for five printed reviews (`ted-ed` is a fighter). The line of #013 in the list has the fault lines.
- No repair of the rebuild tool was made. A tool that writes a right page of #013 cannot pass this proof, and a page that passes it would not be proved: with no old section, the proof checks no lost text.
- The same read for #012 to #001 (the proof and the old pages of `main`, commit `26ee4e4`; no file changed): point 5 of "What waits for the owner" has the numbers. Each older page has one of the three stops or more.
- Not tried: the cut marks, the rebuild tool, the gate, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #012 by the list. It meets the same stop, unless the owner said yes to point 5 or switched the task off.

**2026-12-26, issue #013 (the session of the 19:00 run, after the owner's "A": D-058).** The owner answered the run with "A": option (a) of point 5. The work of this entry is a change of the proof, made on that word, with tests.

- The proof (`scripts/lib/rebuild-check.mjs`), three changes and no other: it reads a section that is a `<div id="…" class="section-panel">`; it reads the name of a score card with the class `channel-name-big`; a review file that names the issue is no review of the page when the old page has no score card for its channel and the channel is a fighter of the fight, and then its numbers must be the numbers of the fight file. No limit and no other check changed. The pages of #015, #016, #017, #019 and #021 pass as before, with the same counts (413, 51, 53, 177, 33).
- Tests (`test/rebuild.test.mjs`, 311 of 311): the section reader; the turn of the panel build into the section build keeps the words of each section; nine fault cases on the page of #013 (a new sentence, a lost paragraph, a lost intro line, a lost section, a changed score, a review file with no card that is no fighter, a fighter with other numbers than the fight, a review block for the fighter, a fight number that the old page does not print); the note for the fighter. The fault cases of the build of #014 to #021 run on #015 as before.
- The rebuild tool: a new file, `scripts/lib/rebuild-old-builds.mjs`, turns the panel build into the build that the tool reads. It changes tags and class names only. The tool itself learned: an intro where the letter has no title, the italic paragraph that opens a section, the scene paragraph of an interview (in the style of a stage direction), an interview with no marked last quote, the fighter rule, the tip box of Cheat Codes, "YOB SPEAKS" as the big line of Yob's opening, an ad with two paragraphs, a price line with words before the price. The pages of the five rebuilt issues come out as before (the test "the page is the page that the tool writes").
- The style file: the old ranking table keeps the class names of its day (the proof wants the table letter for letter), so `_look89.css` got rules for them, and a rule for the tip box. `npm run inject:shell` wrote the new file hash into the six new-look pages: in the pages of #015, #016, #017, #019 and #021 the style link is the one changed line.
- The cut marks: five reviews (`abroad-in-japan` 243, `caspian-report` 261, `like-stories-of-old` 200, `luisito-comunica` 255, `the-school-of-life` 248 words) and the fight (205 words). No sentence changed. The file of TED-Ed got no mark: it is no review of the page. The old fight has no pull quote, so step 2 was done by hand: four sentences of round 5, 16 words, letter for letter ("TED-Ed is a library. … Fires are more necessary."). The fight page of today shows the same quote.
- The gate: 6 new-look issues pass L1 to L10 (013, 015, 016, 017, 019, 021). `npm run verify`: all checks passed. `npm run build`: 146 pages, as before.
- The proof: `✔ #013: no new text; the old text is on the new page or on a page of today, but for 132 words of the reviews and the fight (see the notes); the scores of its day; the table of its day`.
- Note of the proof, the fighter: "TED-Ed" is a fighter of the fight: the old page printed no review of it, and the new page shows none. Its numbers are the numbers of the fight.
- Note of the proof, Boss Fight: boss-fight: 132 of 1434 words of the old section are on no page of today (not on the new page, not in a content file): `category format format everyone answer answer close doing difference last person body black black hole hole fermi paradox implies humanity future educational educational nonprofit conference generated model packaging intellectual credibility consumer units since invention airport bookshop curriculum comprehension ups crux est 2 optimistic nihilism weakness simplification lesson lesson riddle round round round round rounded distinctive created importantly then reveal distortion varies merely serviceable follows pattern engaged engaged educator knows material illuminating deadline collaborator textbook page achievement day teachers dependable needed …` (the tool cuts the list there). Player Profiles has no note: each old word is on the new page or in a review file.
- Phone (390 × 844, headless Chrome, a measure script of this session; the web fonts were not loaded), the longest stretch with no picture, in screens. A score box, a table, a quote, a box, the big line of Yob and the star line count as a break: Press Start 0.92, Now Loading 0.73, Time Capsule 0.69, Player Profiles 0.91, Boss Fight 0.86, High Scores 1.27, Hidden Levels 0.71, Cheat Codes 0.75, Game Over 0.72, Yob's Save Point 0.80, Retro Ads 1.53 (an ad of two paragraphs; the star with the price is below the text). The same script gives #015: High Scores 1.50, Retro Ads 1.13. No broken picture and no sideways scroll at 390 × 844 and at 1280 × 800.
- Waits for the owner: a look at `/issues/013/` in the preview (point 7 names three picks), and the merge. No director looked at the page.

**2026-12-27, issue #012 waits (a robot run, 03:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch, #25), and #018 and #014 have `[!]`, so #012 was the first open line. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed (6 new-look issues), `npm test` 311 of 311, `npm run build` 146 pages.

- The stop came before the first change. This run read the old page of #012 (`origin/main`) with the readers of the proof, in a throwaway script outside the repo. The result: 9 of 11 sections found (`cheat-codes` and `save-point` are not found: the old page names them `special-feature` and `yob`); 0 of the 5 score cards of the old Player Profiles section read; no table with the class `top50-table` (the old table is a `rankings-table`).
- So the proof would give one fault line for each of the five reviews of the page (`scores: the old page has no score card for "<channel>"`), it would check no lost text in the special feature and in Yob's page, and it would not compare the ranking table. The repair is a change of the proof. Rule 2 forbids it in a robot run; D-058 allows it in a session with the owner.
- Not tried: the cut marks, the rebuild tool, the gate, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #011 by the list, and it meets a stop of the same kind (point 5 and point 8 of "What waits for the owner").

**2026-12-27, issue #011 waits (a robot run, 11:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch, #25), and #018, #014 and #012 have `[!]`, so #011 was the first open line. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed (6 new-look issues), `npm test` 311 of 311, `npm run build` 146 pages.

- The stop came before the first change. This run read the old page of #011 (`origin/main`, commit `26ee4e4`) with the readers of the proof, in a throwaway script outside the repo. The result: 9 of 11 sections found (`cheat-codes` and `save-point` are not found: the old page names them `special-feature` and `yob-letters`); 0 of the 6 score cards of the old Player Profiles section read (the sixth card is the second look at Johnny Harris); the table with the class `top50-table` is there.
- So the proof would give one fault line for each of the six reviews of the page (`scores: the old page has no score card for "<channel>"`), and it would check no lost text in the special feature and in Yob's page. The repair is a change of the proof. Rule 2 forbids it in a robot run; D-058 allows it in a session with the owner.
- Not tried: the cut marks, the rebuild tool, the gate, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #010 by the list, and it meets a stop of the same kind (points 5, 8 and 9 of "What waits for the owner").

**2026-12-27, issue #010 waits (a robot run, 19:00 UTC).** The condition of #020 is false (no page of #022 on `main`, and no open pull request), and #018, #014, #012 and #011 have `[!]`, so #010 was the first open line. At the start: `git merge origin/main` brought the merge of pull request #25 (a fast-forward), `npm run verify` passed (6 new-look issues), `npm test` 311 of 311, `npm run build` 146 pages.

- The stop came before the first change. This run read the old page of #010 (`origin/main`, commit `aef53d7`) with the section reader of the proof, in a throwaway script outside the repo. The result: 0 of 11 sections found (the old page has `div` boxes with the class `tab-panel` and the names `tab-cover` to `tab-ads`); 0 of the 4 score cards of the old Player Profiles part read; no table with the class `top50-table` (the old table is a `ranking-table`).
- So the proof would give one fault line for each of the four reviews of the page (`scores: the old page has no score card for "<channel>"`), it would check no lost text in any section, and it would not compare the ranking table. The repair is a change of the proof. Rule 2 forbids it in a robot run; D-058 allows it in a session with the owner.
- Not tried: the cut marks, the rebuild tool, the gate, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #009 by the list, and it meets a stop of the same kind (points 5, 8, 9 and 10 of "What waits for the owner").

**2026-12-28, issue #009 waits (a robot run, 03:00 UTC).** The condition of #020 is false (no page of #022 on `main`, and no open pull request), and #018, #014, #012, #011 and #010 have `[!]`, so #009 was the first open line. At the start: `git merge origin/main` brought the merge of pull request #26 (a fast-forward), `npm run verify` passed (6 new-look issues), `npm test` 311 of 311, `npm run build` 146 pages.

- The stop came before the first change. This run read the old page of #009 (`origin/main`, commit `33edbf6`) with the section reader of the proof, in a throwaway script outside the repo. The result: 0 of 11 sections found (the old page has `div` boxes with the class `tab-content`; two of them are named `special-feature` and `yob`); 0 of the 4 score cards of the old Player Profiles part read (a fifth box of the same kind, "BOSS FIGHT RESULTS", is the score box of the fight); no table with the class `top50-table` (the old table is a `rankings-table`).
- So the proof would give one fault line for each of the four reviews of the page (`scores: the old page has no score card for "<channel>"`), it would check no lost text in any section, and it would not compare the ranking table. The repair is a change of the proof. Rule 2 forbids it in a robot run; D-058 allows it in a session with the owner.
- Not tried: the cut marks, the rebuild tool, the gate, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #008 by the list, and it meets a stop of the same kind (points 5 and 8 to 11 of "What waits for the owner").

**2026-12-28, issue #008 waits (a robot run, 11:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch, #27), and #018, #014, #012, #011, #010 and #009 have `[!]`, so #008 was the first open line. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed (6 new-look issues), `npm test` 311 of 311, `npm run build` 146 pages.

- The stop came before the first change. This run read the old page of #008 (`origin/main`, commit `33edbf6`) with the section reader of the proof, in a throwaway script outside the repo. The result: 8 of 11 sections found (`player-profiles`, `cheat-codes` and `save-point` are not found: the old page names them `player-profile`, `special-feature` and `yob-save`); 0 of the 4 score cards of the old Player Profiles part read; the table with the class `top50-table` is there.
- So the proof would give one fault line for each of the four reviews of the page (`scores: the old page has no score card for "<channel>"`), and it would check no lost text in the reviews, in the special feature and in Yob's page. The repair is a change of the proof. Rule 2 forbids it in a robot run; D-058 allows it in a session with the owner.
- Not tried: the cut marks, the rebuild tool, the gate, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #007 by the list, and it meets a stop of the same kind (points 5 and 8 to 12 of "What waits for the owner").

**2026-12-28, issue #018 (the session of the 11:00 run, after the owner's "Yes": D-059).** The work of this entry is a change of the proof, made on that word, with tests.

- The proof (`scripts/lib/rebuild-check.mjs`, `scripts/check-rebuild.mjs`), one change: a review file that names an older issue is a review of the page when the old Player Profiles section has a score card with the name of its channel and no file that names the issue has that name. Its numbers are checked as the numbers of each other review. No limit and no other check changed. The pages of #013, #015, #016, #017, #019 and #021 pass as before, with the same counts (132, 413, 51, 53, 177, 33), and none of them has a second review.
- The tools: `scripts/lib/rebuild-reviews.mjs` is new and holds the rule for the rebuild tool and the cut-mark tool. The pages of the six rebuilt issues come out as before (the test "the page is the page that the tool writes").
- Tests (`test/rebuild.test.mjs`, 320 of 320; 311 before): six fault cases on the page of #018 (the numbers of another day, one other axis number, no file for a block, a file of a later issue, a lost block, a block for a channel with no card), the note, no second review in the other rebuilt issues, and the rule of the tools by itself. Without the change of the proof, six of these tests fail.
- The file of the issue: source `33edbf6` (`origin/main` of this run), shelf `column`, "Historians and Chroniclers". The cut marks: four reviews (118, 96, 136 and 178 words) and the fight (142 words; the pull quote of the old page). No sentence changed. The tool wrote the page on its first run. Six card copies. The painted cover: `public/covers/018-page.jpg` is new; no other cover file changed.
- The gate: 7 new-look issues pass L1 to L10 (013, 015, 016, 017, 018, 019, 021). `npm run verify`: all checks passed. `npm run build`: 146 pages, as before.
- The proof: `✔ #018: no new text; the old text is on the new page or on a page of today, but for 40 words of the reviews and the fight (see the notes); the scores of its day; the table of its day`.
- Note of the proof, the second review: "OverSimplified" is a second review: its review file names #012, the issue of its first score, and the old page prints a review of it. Its numbers must be the numbers of the old page.
- Note of the proof, Player Profiles: player-profiles: 14 of 2256 words of the old section are on no page of today (not on the new page, not in a content file): `4m 100 100 100 100 timed precisely sharper done solved among team 1m rendering`.
- Note of the proof, Boss Fight: boss-fight: 26 of 1649 words of the old section are on no page of today (not on the new page, not in a content file): `canonical standalone home matchup category 7 7 7 7 9 9 round round presenter presenter solo ex est 86m known weakness desk 76m 5 3 overall`.
- Phone (390 × 844, headless Chrome, a measure script of this session; the web fonts were not loaded), the longest stretch with no picture, in screens. A picture, a drawn sign, a table, a quote and a box count as a break; the big line of Yob does not, in this script: Press Start 0.79, Now Loading 0.70, Time Capsule 0.78, Player Profiles 0.77, Boss Fight 0.67, High Scores 0.71, Hidden Levels 0.79, Cheat Codes 0.77, Game Over 0.82, Yob's Save Point 2.29, Retro Ads 1.50. No broken picture and no sideways scroll at 390 × 844 and at 1280 × 800.
- Waits for the owner: a look at `/issues/018/` in the preview (the letters page first), and the merge. No director looked at the page.

**2026-12-28, issue #014 (the same session, under D-058).** The proof did not change for this issue: the rule for a fighter with a review file is the rule of #013.

- The rebuild tool, three repairs. (1) `scripts/lib/rebuild-old-builds.mjs` has a new step, `withLaterTags`: the page of #014 writes the speaker of an interview as a `span`, a headline of Now Loading and of Game Over as an `h3`, the text of a letter as a `p`, and the line under "BOSS FIGHT" with a `span` with a style around "vs"; each gets the tag of the later pages, and no word changes. (2) The line under "BOSS FIGHT" joins the names and the category with " — " in #014: the tile of the fight reads it. (3) The cut-mark tool reads a pull quote of the old fight that is a `p.pull-quote`, and it gives no mark to a review file that has no score card on the old page (a fighter). The pages of the seven rebuilt issues come out as before.
- Tests (`test/rebuild.test.mjs`, 322 of 322): the tags of #014 with the same words in the same order; the two fighters of #014 are no reviews of the page. Two older tests got a repair that keeps their point: the fault cases of the section build stay on the page of #015, and the test "a later page comes back as it is" reads a page of #015 to #021.
- The file of the issue: source `33edbf6`; six shelves in page order. A pool name with a slash is written as the tracker writes it ("Arts/Literature"), as in #013.
- The cut marks: four reviews (203, 193, 200 and 162 words) and the fight (216 words). No sentence changed. The pull quote of the fight is the one of the old page, written by the tool ("In ten years, Drew Gooden will be cited … cannot answer.").
- The gate: 8 new-look issues pass L1 to L10 (013, 014, 015, 016, 017, 018, 019, 021). `npm run verify`: all checks passed. `npm run build`: 146 pages, as before.
- The proof: `✔ #014: no new text; the old text is on the new page or on a page of today, but for 182 words of the reviews and the fight (see the notes); the scores of its day; the table of its day`.
- Notes of the proof, the fighters: "Danny Gonzalez" is a fighter of the fight: the old page printed no review of it, and the new page shows none. Its numbers are the numbers of the fight. The same note for "Drew Gooden".
- Note of the proof, Player Profiles: player-profiles: 3 of 3146 words of the old section are on no page of today (not on the new page, not in a content file): `100 100 100`.
- Note of the proof, Boss Fight: boss-fight: 179 of 1846 words of the old section are on no page of today (not on the new page, not in a content file): `danny danny danny danny danny videos videos capsule losing minority dissenting month letters page if if want probably probably restraint signature ipad ipad tiktok tiktok tiktok rabbit rare laughs weakness push aggressive greg community community musical musical bits bits bits ability commit cursed fifteen straight particular gap apple product often hi5 hi5 studios studios mcjuggernuggets mcjuggernuggets mcjuggernuggets retrospectives ongoing series explorations strangest creators better better specifically specifically valuable medium medium medium medium think higher higher frequency dimension staying power nearly …` (the tool cuts the list there).
- Phone (390 × 844, headless Chrome, the measure script of this session; the web fonts were not loaded), the longest stretch with no picture, in screens. A picture, a drawn sign, a table, a quote and a box count as a break; the big line of Yob does not: Press Start 1.37, Now Loading 0.50, Time Capsule 0.85, Player Profiles 0.66, Boss Fight 0.68, High Scores 1.15, Hidden Levels 0.72, Cheat Codes 0.98, Game Over 0.66, Yob's Save Point 8.32 (no drawn sign between the letters, as in #015: 7.44 there), Retro Ads 1.20. No broken picture and no sideways scroll at 390 × 844 and at 1280 × 800.
- Waits for the owner: a look at `/issues/014/` in the preview (point 15 names two things), and the merge. No director looked at the page.

**2026-12-28, a long headline gets smaller letters (the same session; the owner's word: "go with your recommendation").** The headline of Press Start of #014 has 17 words and filled seven lines on a wide screen. No word of it changed.

- `_look89.js` writes `--words` on a headline (the count of its words), next to `--len`. `_look89.css`: a headline of more than 9 words gets a smaller largest size, down to 55%. With no script a headline has the full size, as before.
- Measured in headless Chrome, with the web fonts: #014 at 1280px, 40px letters and 4 lines (72px and 7 lines before); at 390px, 22px letters and 10 lines beside the sticker (22px is the smallest size of a headline). #015 has a headline of 10 words: 65px at 1280px (72px before). No other headline of the eight rebuilt pages has more than 9 words, so no other changed.
- `npm run inject:shell` wrote the new file hash into the eight new-look pages: the style link and the script link are the two changed lines in each. `npm test`: 322 of 322 (the test of the headline size reads the new rule). `npm run verify`: all checks passed. The proof passes for the eight pages.
- Point 15 (a) of "What waits for the owner" is done by this. On a phone the headline of #014 still has 10 lines: the owner can ask for the headline below the sticker on a phone, which is a change of the layout.

**2026-12-28, issue #012 (the same session, under D-058).** The first page of the card build. The work of this entry is a change of the proof, made in a session, with tests.

- The proof (`scripts/lib/rebuild-check.mjs`), four changes and no other: it finds a section under its old name (`special-feature` is Cheat Codes, `yob` is Yob's Save Point); it reads a score card of the card build; it compares a `table.rankings-table` of an old page with the table of the new page row for row and cell for cell, the text of each cell; a fighter whose review file has the numbers of a later review is no review of the page when the `history` of the file gives this issue the overall of the fight (OverSimplified: 79 in the fight of #012, 80 in #018). One label joined `TOOL_LABELS`: "cheat codes", the name of the tile, which is in the code of the rebuild tool letter for letter; the old page of #012 names the section "Special Feature". No limit changed. The eight pages that were rebuilt before pass with the same counts (132, 182, 413, 51, 53, 40, 177, 33).
- The rebuild tool: `scripts/lib/rebuild-old-builds.mjs` has a new step for the card build. It changes tags and class names only; a test proves that each section has the same words before and after. The tool itself learned: a headline for each section (from the old headline of the part), a news item with no tag, a trend with no last line. The ranking table gets the cell names of the style file (as #013 has them); no style of the old page is on the new page.
- Tests (`test/rebuild.test.mjs`, 339 of 339; 322 before): the readers of the proof on the old page; the turn of the card build with no word added and none lost; 14 fault cases on the page of #012 (a new sentence, a lost paragraph, a lost letter, a lost headline, a lost section, two score cases, four table cases, two fighter cases, a block for a fighter); the notes for the two fighters. Two older tests got a repair that keeps their point (they read a page of #015 to #021).
- The file of the issue: source `cd2bf96` (`origin/main` of this run); six shelves in page order. The cut marks: five reviews (226, 262, 244, 219 and 222 words) and the fight (136 words). No sentence changed. The old fight has no pull quote, so step 2 was done by hand: two sentences of the last paragraph, 22 words, letter for letter.
- The gate: 9 new-look issues pass L1 to L10 (012 to 019 but 020, and 021). `npm run verify`: all checks passed. `npm run build`: 146 pages, as before.
- The proof: `✔ #012: no new text; the old text is on the new page or on a page of today, but for 53 words of the reviews and the fight (see the notes); the scores of its day; the table of its day`.
- Notes of the proof, the fighters: "OverSimplified" is a fighter of the fight: the old page printed no review of it, and the new page shows none. Its review file has the numbers of a later review (80); its history gives #012 the 79 of the fight. "Sam O'Nella Academy" is a fighter of the fight: the old page printed no review of it, and the new page shows none. Its numbers are the numbers of the fight.
- Note of the proof, Player Profiles: player-profiles: 10 of 2538 words of the old section are on no page of today (not on the new page, not in a content file): `bull bull bull bull bull subscribers subscribers subscribers subscribers subscribers` (the line under each channel name: "•" as `&bull;`, and the count of subscribers).
- Note of the proof, Boss Fight: boss-fight: 43 of 948 words of the old section are on no page of today (not on the new page, not in a content file): `setup est units measurement secretly absurdity attempts quantify become political crises thriller plots gags gags land timing value audiences wait patience saints category replay jokes first layers rewatch specific won create reference developed extended use discovering events scorecard overall overall winner refuses introducing`.
- Phone (390 × 844, headless Chrome, the measure script of this session), the longest stretch with no picture, in screens. A picture, a drawn sign, a table, a quote and a box count as a break; the big line of Yob does not: Press Start 0.95, Now Loading 0.43, Time Capsule 0.83, Player Profiles 0.93, Boss Fight 0.73, High Scores 1.49, Hidden Levels 0.74, Cheat Codes 1.36, Game Over 0.79, Yob's Save Point 9.18 (eight letters with no drawn sign between them, as in #014 and #015), Retro Ads 1.43. No broken picture and no sideways scroll at 390 × 844 and at 1280 × 800.
- Waits for the owner: a look at `/issues/012/` in the preview (point 17 names four picks), and the merge. No director looked at the page.

**2026-12-28, issue #007 waits (a robot run, 19:00 UTC).** The condition of #020 is false (no page of #022 on `main`; the one open pull request is the one of this branch, #29), and #011, #010, #009 and #008 have `[!]`, so #007 was the first open line. At the start: `git merge origin/main` brought nothing new, `npm run verify` passed, `npm test` 339 of 339. `npm run build` was not run: no file of the site changed.

- The stop came before the first change. This run read the old page of #007 (`origin/main`, commit `b851eab`) with the readers of the proof, in a throwaway script outside the repo. The result: 11 of 11 sections found; 0 of the 4 score cards of the old Player Profiles part read; the table with the class `top50-table` is there.
- So the proof would give one fault line for each of the four reviews of the page (`scores: the old page has no score card for "<channel>"`). The repair is a change of the proof. Rule 2 forbids it in a robot run; D-058 allows it in a session with the owner.
- Not tried: the cut marks, the rebuild tool, the gate on a new page, the fill tools, the phone measure. No page was built.
- The repo is as it was. No page, no content file, no tool and no check changed. This commit holds this file only.
- The next run takes #006 by the list. A read of 2026-12-26 says that the proof reads a score card of #006; that run finds out what else stops it.

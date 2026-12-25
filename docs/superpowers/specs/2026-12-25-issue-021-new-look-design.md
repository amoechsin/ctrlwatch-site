# Issue #021 in the New Look — Design

**Date:** 2026-12-25
**State:** approved by the owner in the session of 2026-12-25 ("change the real #021"; "yes, make the painted cover, the design is right").
**Builds on:** `docs/superpowers/specs/2026-12-24-new-look-design.md` (piece 1) and PR #20 (the rules for the robot).

## 1. What changes

The page at `/issues/021/` gets the new look ("Loud 1989"). Issue #021 is the one old issue that is rebuilt. Every other issue below #023 keeps the old look.

This changes one sentence of owner decision D-046 ("#022 and lower keep the old look") for issue #021 only. The owner's decision of 2026-12-25 gets the next free number in `docs/team/decisions.md` when the branch is pushed.

## 2. Why issue #021, and why one time

The sample page of the new look (`/look89/sample/`) already is the content of issue #021 in the skeleton. The tool `scripts/build-look-sample.mjs` makes it from the published page of #021. So the work is: run that tool one time into the real address.

A tool for every old issue is not built. The old issues have three templates, and the drawn signs and the boxes are picked by hand for each issue.

## 3. What a reader sees

- The same address, the same eleven tabs with the same ids. A link such as `/issues/021/#high-scores` keeps its target.
- The four reviews and the fight are short on the issue page: the text above the cut mark of each content file, with a button to `/reviews/<slug>/` or `/vs/<slug>/`. This is the rule of the new look (D-047). The full texts stay on their own pages.
- All other words of the issue stay. The tool adds pull quotes (each one is a sentence of the same text), drawn signs, one number box, one "On the screen" box and five "In this issue" tiles. Their words are words of issue #021.
- New words: one line of Yob in each of the four review blocks (section 5), and the fixed labels of the skeleton.
- A painted cover (section 6).
- The old dark page is no longer online. The TERMINAL button of the new look gives the dark mode. The old file stays in the history of the repo.

## 4. How the page is made

1. **The content files get the cut mark.** The four review files and the fight file of #021 in `src/content/` become equal to their copies in `test/fixtures/look89/`. The copies differ from the real files in these points only: the cut mark `<!-- more -->`; one paragraph of 165 words is cut in two at a sentence end; the subhead `#### What It Does` above the cut mark is gone in two files; the fight file has a `pullQuote`. No sentence changes.
2. **The tool writes the real page.** `scripts/build-look-sample.mjs` becomes a one-time converter. It writes `public/issues/021/index.html` as a writer leaves a new-look page: the skeleton with the words, open review blocks, an open fight block, an empty cover block, no note. It adds no `noindex` line, keeps the visit counter, and writes the footer line of a real issue.
3. **`src/data/issues.js`:** issue #021 gets `look: '89'`, and the cover fields of section 6.
4. **The pipeline does the rest,** as for each new-look issue: `inject:look` fills the blocks and copies the Player Cards to `public/issues/021/cards/`; `inject:shell`, `inject:og`, `inject:seo`, `inject:subscribe` and `inject:trust` write their parts. `inject:top50link`, `inject:reviewlinks`, `inject:vslinks` and `inject:tabhash` skip the page.
5. **After that run the page is a normal new-look issue file.** A later fact fix goes through `node scripts/apply-replacements.mjs`, as the page skill says.

## 5. Yob's second opinions

Each review block of the new look holds `<p class="yob-says">`: one or two sentences of Yob. Issue #021 has none. The `ctrlwatch-writer` agent writes four. They are opinion only: no title, date, count, job or quote (FACT RULES). The owner reads the four lines before the pull request is marked ready.

## 6. The painted cover

Issue #021 gets a painted cover, by the recipe `scripts/lib/cover-art-recipe.md`: `npm run hero:gen -- 021 "<subject>"` makes the candidates, and the owner picks one (`npm run hero:pick -- 021 <n>`). Then `issues.js` gets `hero`, `coverStar`, `price`, `coverLines` and `flashes` for #021; each cover line and flash says a thing that the issue holds. `npm run covers` writes `021-splash.png`, `021-square.png`, `021-og.png` and `021-page.jpg`. So the archive picture and the social picture of #021 change too.

If the owner picks no candidate, the page ships with an empty cover place, as the page skill allows, and the cover follows later.

**Changed on 2026-12-25, by the owner: the cover is bright.** The owner saw the first dark candidates and said: "i didnt like any of the pictures". A second set had dark pictures and bright ones (the subject on plain cream paper, in the flat colours of the new look). The owner's pick: "bright, picture 10". So the cover tool has a bright kind, for an issue with `coverLook: '89'` in `issues.js` (issue #021 only, for now):

- The furniture is `scripts/lib/cover-furniture89.mjs`: the red logo of the issue page with its yellow and ink shadows and its blue bar, the strap in an ink block, the title in yellow with an ink edge on the paper under the masthead, flat stickers with hard shadows, the cover lines and the price in an ink strip at the foot. No glow, no scanlines.
- The tool finds the subject of the picture (all that is not paper) and fits the whole of it into the free box of each size. On the wide size (the picture for social cards) the words have the left and the picture stands at the right.
- `npm run hero:gen -- NNN "<subject>" --bright` makes a bright candidate; the recipe file has the bright text.
- **Yob has edge (owner, 2026-12-25).** On the first bright cover (picture 10) the owner said: "i think the YOB looks too cuddly - i want a bit of edge on him, a little bit oscar the grouchy. es not supposed to look like a baby animation". Then: "can you also show options of him with a mohawk or similar?". The pick: "picture 21": the same scene, a scowl with thick brows and a pink punk mohawk. The picture tool asks for this Yob from now on (the constant `YOB` in `scripts/generate-hero.mjs`; the recipe file says the same). Only the attitude comes from the character that the owner named: the look is Yob's own.
- The dark kind does not change, and the covers of #016 to #018 do not change. A bright cover for #023 and later is a later decision of the owner.

## 7. The gate and the rule texts

- `scripts/lib/look89.mjs` gets `LOOK89_REBUILT = ['021']`: the old issues that are rebuilt in the new look by an owner decision.
- `lookProblems` (the gate, L1): a new-look issue below #023 fails, if it is not in that list. An issue in that list fails when it has the old look.
- The rule texts say the same: `CLAUDE.md`, the page skill (`.claude/skill/ctrlwatch-html-generation/SKILL.md`), the comment in `src/data/issues.js`, `docs/team/briefs/look-and-feel.md`. The page skill names the page of #020 as the model of the old look. The tests in `test/look89-rules.test.mjs` tie these texts to the gate.

## 8. The sample page goes

A real new-look issue is online, so the sample has no more work. In the same pull request:

- Deleted: `public/look89/`, `scripts/build-look-sample.mjs` (after its last run), `test/look89-sample.test.mjs`, `test/fixtures/look89/`, the npm script `look:sample`.
- `netlify.toml`: `/look89/sample/` redirects to `/issues/021/` (301).
- The rule "a change to `_look89.css` or `_look89.js` needs `npm run look:sample`" becomes "needs `npm run inject:shell`": that tool writes the new file hash into each new-look issue. One test checks, for each new-look issue, that the page links the style file and the script as they are now.
- The earlier plans say "delete the sample files after #023 is live". This design does that step now.

## 9. Order and dates

- The work is on the local branch `design/issue-021-new-look`, on top of the branch of PR #20. It becomes its own draft pull request, so that a revert of it gives the dark page back and leaves PR #20 as it is. A push needs the owner's word.
- **It goes live only after all three:** the robot's pull request for issue #022 is open (run of 2027-01-01); PR #20 is merged; the owner opened the deploy preview of the page on a real phone and said yes (D-046 asks for the phone check).
- Why not before the robot run: the robot built #021 from a copy of the page of #020. If #021 is a new-look page then, its copy can make #022 a new-look page, against D-046.

## 10. Checks ("done")

1. `npm test`, `npm run verify`, `npm run verify:team` and `npm run build` pass. The new-look line of the gate counts one issue.
2. Words: each paragraph of the new page, outside the reviews and the fight, is text of the old page (old page: `git show main:public/issues/021/index.html`). And each paragraph of the old page, outside those two sections, is on the new page.
3. The break rule and the picture rule of the sample test hold for the real page (a run of text up to 160 words; the signs as the test says). The checks run one time, before the sample test is deleted.
4. No file of another issue changes. A cover file of #016 to #018 that `npm run covers` writes again stays out of the commit.
5. Pictures of the page at 1280×800 and at 390×844, each section at its full length. The Art Director scores the page against the seven points of `docs/team/briefs/look-and-feel.md`.
6. The owner's phone check on the deploy preview.

## 11. Not in this work

- No other old issue. Piece 3 of the new look (all old issues) has no design.
- No change to a score, to a review text below the cut mark, or to the ranking.
- No change to `_look89.css` or `_look89.js`.
- No change to the robot's cloud prompt.

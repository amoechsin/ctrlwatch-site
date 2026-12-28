# Decisions made

Settled matters. Robots and directors read this file and build on it. The Chief of Staff adds an entry only with the owner's answer or a merged PR as the source.

## D-001 · Hidden Levels uses real channels only, from issue #017
- Date: 2026-07-03
- Decided by: owner
- Source: continuity tracker, standing decision; CLAUDE.md

## D-002 · Robots are review-first: a robot opens a PR and the owner merges
- Date: 2026-08-28
- Decided by: owner
- Source: session of 2026-08-28

## D-003 · The marketing robot sends outreach email by itself, as editor@ctrl-watch.xyz
- Date: 2026-09-24
- Decided by: owner
- Source: session of 2026-09-24

## D-004 · The About page says that AI drafts and the editor fact-checks and approves
- Date: 2026-09-24
- Decided by: owner
- Source: commit fa6a62e

## D-005 · The team is designed before the look-and-feel redesign
- Date: 2026-12-02
- Decided by: owner
- Source: session of 2026-12-02

## D-006 · The team starts as advisors with one coordinator; the end goal is a full handover of ops
- Date: 2026-12-02
- Decided by: owner
- Source: docs/superpowers/specs/2026-12-02-agent-team-design.md, section 1

## D-007 · The team has 8 seats: Chief of Staff, Editor-in-Chief, Standards Editor, Art Director, Lead Architect, Product Director, Chief Marketing Officer, Ops Director
- Date: 2026-12-02
- Decided by: owner
- Source: design, section 4

## D-008 · Models: Standards Editor on fable; Editor-in-Chief, Art Director, Lead Architect and Product Director on opus; Chief Marketing Officer and Ops Director on sonnet
- Date: 2026-12-02
- Decided by: owner
- Source: design, section 4

## D-009 · The ladder has 4 levels; a seat goes up after 3 clean runs, a check by a different seat and the owner's word; one serious miss moves it down
- Date: 2026-12-02
- Decided by: owner
- Source: design, section 6

## D-010 · Runs: team review on demand; issue fact-check each month; alarm check each week
- Date: 2026-12-02
- Decided by: owner
- Source: design, section 7

## D-011 · The team is built in 3 steps, and each seat must pass a known-answer test
- Date: 2026-12-02
- Decided by: owner
- Source: design, sections 12 and 13

## D-012 · The look-and-feel target is Computer + Video Games issue 89, March 1989
- Date: 2026-12-02
- Decided by: owner
- Source: session of 2026-12-02; the owner's reference PDF

## D-013 · Issue #021 (PR #3) gets a full fact-check before the merge
- Date: 2026-12-03
- Decided by: owner
- Source: session of 2026-12-03. The Chief of Staff recommended `/fact-check-issue pr:3` as the next step after the merge of PR #4; the owner merged PR #4 and the run followed. Was Q-010. Report: `docs/team/reports/factcheck-021-2026-12-03.md`

## D-014 · The 10 owner-only replacements of the #021 fact-check are applied to PR #3
- Date: 2026-12-03
- Decided by: owner
- Source: session of 2026-12-03, answer "A". Was Q-012. Commit `ae43b6c` on branch `issue-021`. The tracker keeps its "do not re-propose" notes and no longer describes the legal matters of two real people.

## D-015 · The text about a legal matter is removed from the live tracker copy of issue #020
- Date: 2026-12-03
- Decided by: owner
- Source: session of 2026-12-03, answer "A". Was Q-013. Commit `3084185` on `main`. The live file was read after the deploy: the text is gone.

## D-016 · Issue #021 (THE MAKER ISSUE) is published
- Date: 2026-12-03
- Decided by: owner
- Source: the owner merged PR #3 (merge commit `d34d604`). Was Q-001. The live page was read after the deploy: HTTP 200, the corrected texts are served.

## D-017 · The Hidden Levels card for Keith Fenner (Turn Wright Machine Works) stands as corrected
- Date: 2026-12-03
- Decided by: owner
- Source: the merge of PR #3 settles it. Was Q-006. YouTube was read directly on 2026-12-03: the channel is named "Keith Fenner", the newest video is "Farewell My Friends", and its description names 15 October 2026 as the last day of business. Card corrected in `a6eefc6`.

## D-018 · The owner-only wording fixes about real people are applied (issue #020, the tracker, issue #018)
- Date: 2026-12-06
- Decided by: owner
- Source: session of 2026-12-06, answer "A". Was Q-015. Commits `eb7f0ee` and `f44397d` on branch `factfix/issue-020` (PR #5). In issue #020, one statement about a named person is attributed to the video that made it, a wrong timing claim is corrected, and the Al-Daheeh passage says what the host answered. A sentence with no source is cut from issue #018 and its canonical review; the matching note is cut from the tracker and its four public copies. The preview was read after the push: the old texts are gone.

## D-019 · Issue #020 gets dated correction lines, and issue #022 re-evaluates two Consistency scores
- Date: 2026-12-06
- Decided by: owner
- Source: session of 2026-12-06, answer "A". Was Q-016. Commit `eb7f0ee` on branch `factfix/issue-020` (PR #5): a correction line under Player Profiles and under Hidden Levels, and one at the foot of the Folding Ideas and hbomberguy reviews. Issue #022 re-evaluates Consistency for Folding Ideas (38) and hbomberguy (52), with score history, together with Q-011.

## D-020 · The corrections of the issue #020 fact-check are published
- Date: 2026-12-06
- Decided by: owner
- Source: session of 2026-12-06, the owner's word "merge". PR #5 is merged (merge commit `9966fbe`). The live pages were read after the deploy: `/issues/020/` serves the corrected texts and two correction lines, `/issues/018/` and the four public tracker copies no longer carry the cut sentence and note, 14 pages HTTP 200.

## D-021 · exurb1a keeps the #21 seat, and the magazine prints nothing about the matter
- Date: 2026-12-08
- Decided by: owner
- Source: session of 2026-12-08, answer "A" to the team report of 2026-12-07. Was Q-004. Commit `470c6c8` on branch `factfix/owner-2026-12-08` (PR #6): one paragraph is cut from `src/content/reviews/exurb1a.md`, and the tracker records the decision. A new feature on him (a profile refresh or a Boss Fight) is still the owner's call.

## D-022 · The back issues get a fact-check, sentences about real people first
- Date: 2026-12-08
- Decided by: owner
- Source: session of 2026-12-08, answer "A". Was Q-018. Step 1 ran on 2026-12-08: nine research workers read issues #001 to #019 and the canonical review, matchup and concept pages for sentences about real people. Their reports are kept off this repository. Step 2: the Standards Editor judges the reports and gives the owner a cut list. Step 3: a full `/fact-check-issue` for #018, #019 and #017, one at a time. The sentence on `/about` stays until the checks are done.

## D-023 · The printed rule "no Type 9, ever" is taken out of issue #021 and the tracker
- Date: 2026-12-08
- Decided by: owner
- Source: session of 2026-12-08, answer "B". Was Q-002. Commit `470c6c8` (PR #6): the Save Point letter and the reply that froze the taxonomy are cut from `public/issues/021/index.html`; the tracker and its public copy say that the taxonomy is not frozen. A new Type is the owner's decision. The letter is cut as a whole, so no new text was written.

## D-024 · Adam Savage / Tested is eligible for coverage again
- Date: 2026-12-08
- Decided by: owner
- Source: session of 2026-12-08, answer "A". Was Q-005. Commit `470c6c8` (PR #6): the tracker lifts the hold on him and on the Savage vs Furze pairing. The magazine prints nothing about the old court matter.

## D-025 · The goal for the next 6 months is "real readers"
- Date: 2026-12-08
- Decided by: owner
- Source: session of 2026-12-08, answer "A". Was Q-007. The team works on reach, numbers and trust.

## D-026 · The three owner cuts and the people-first pass are published
- Date: 2026-12-08
- Decided by: owner
- Source: session of 2026-12-08, answer "A" (merge both). Was Q-019. PR #6 is merged (merge commit `64cf6f0`) and PR #7 is merged (merge commit `6516b3c`). `main` passed `npm run verify` and 50 of 50 tests after the merges. The live site was read after the deploy: 17 phrase checks on 15 pages gave the corrected texts (the cut paragraph, letter and news items are gone; the reworded sentences are served; the second copies are fixed too), and 15 other pages answered HTTP 200.


## D-027 · The 8 held entries of the issue #018 fact-check are applied
- Date: 2026-12-09
- Decided by: owner
- Source: session of 2026-12-09, answer "A". Was Q-022. Commit `a0c380b` on branch `factfix/issue-018` (PR #8): two rewordings of sentences about real people (one of them in two files), two dated correction lines in issue #018 (under Hidden Levels and under Player Profiles), and one correction line at the foot of three reviews. The correction lines follow D-019. `npm run verify` passed, 50 of 50 tests passed, and the build made 146 pages. The merge of PR #8 is the owner's.

## D-028 · The fact-check of issue #018 is published
- Date: 2026-12-09
- Decided by: owner
- Source: session of 2026-12-09, answer "merged". PR #8 is merged (merge commit `d6d3dba`). `main` passed `npm run verify` and 50 of 50 tests after the merge. The live site was read after the deploy: 15 phrase checks on 8 pages gave the corrected texts (`/issues/018/` holds "Reaches Episode 21" 1 time, "EXPOSED" 0 times and "Correction, December 2026" 2 times; the three review pages hold their correction line; the public tracker copies of issues #018 and #021 hold "EXPOSED" 0 times), and 7 other pages gave HTTP 200. The red flag of this run is closed on the live site. Next in D-022 step 3: issue #019, then issue #017.

## D-029 · The 7 dated correction lines of the issue #019 fact-check are applied
- Date: 2026-12-09
- Decided by: owner
- Source: session of 2026-12-09, answer "A". Was Q-024. Commit `8fb2485` on branch `factfix/issue-019` (PR #9): four dated correction lines in issue #019 (under Now Loading, Player Profiles, Hidden Levels and the Special Feature) and one correction line at the foot of three reviews (Summoning Salt, Ibai, Dude Perfect). The lines follow D-019 and D-027. `npm run verify` passed, 50 of 50 tests passed, and the build made 146 pages. The merge of PR #9 is the owner's.

## D-030 · The fact-check of issue #019 is published
- Date: 2026-12-09
- Decided by: owner
- Source: session of 2026-12-09, answer "merged". PR #9 is merged (merge commit `d930b98`). `main` passed `npm run verify` and 50 of 50 tests after the merge. The live site was read after the deploy: 21 phrase checks on 7 pages gave the corrected texts (`/issues/019/` holds "Twitch record for a single channel" 6 times, "~120K subs" 1 time, "like clockwork" 0 times, "Last Summer" 0 times and "Correction, December 2026" 4 times; the three review pages hold their correction line; the public tracker copies of issues #019 and #021 hold "ONE-ISSUE tenure" 0 times), and 8 other pages answered HTTP 200. The working copy is removed. Q-025 stays open with its default.

## D-031 · The 39 held entries of the issue #017 fact-check are applied
- Date: 2026-12-11
- Decided by: owner
- Source: session of 2026-12-11, answer "A". Was Q-026. Commit `1fd22d6` on branch `factfix/issue-017` (PR #10): 29 rewordings and 10 dated correction lines. The Coffeezilla review now gives the end state of the 2024 lawsuit from the court docket (it ended in July 2026; no terms and no winner are printed). The Ridddle review, the issue page, the tracker and its public copies now say no more than the 2018 article says. Five correction lines are in issue #017 (under Player Profiles, Boss Fight, Hidden Levels, the Special Feature and the Save Point) and one is at the foot of four reviews (Coffeezilla, Ridddle, Dot CSV, Computerphile) and the matchup. The lines follow D-019, D-027 and D-029. `src/data/creators.json` is regenerated (one note). `npm run verify` passed, 50 of 50 tests passed, and the build made 146 pages. The merge of PR #10 is the owner's.

## D-032 · The editor's letter of issue #017 no longer says "every fact is human-verified"
- Date: 2026-12-11
- Decided by: owner
- Source: session of 2026-12-11, answer "A". Was Q-027. Commit `1fd22d6` on branch `factfix/issue-017` (PR #10), `public/issues/017/index.html:563`: the line now reads "every fact is put to a human check, and corrected in print when that check fails". Reason: the fact-check of 2026-12-11 found about 45 errors in the issue that carried the first wording. Rule for later issues: no sentence about the magazine's own process unless the run did it.

## D-033 · The fact-check of issue #017 is published, and step 3 of D-022 is complete
- Date: 2026-12-11
- Decided by: owner
- Source: session of 2026-12-11, answer "Merged". PR #10 is merged (merge commit `d99f4da`). `main` passed `npm run verify` and 50 of 50 tests after the merge. The live site was read after the deploy: 16 phrase checks on `/issues/017/` gave the corrected texts ("Correction, December 2026" 5 times, "put to a human check" 1 time, "every fact is human-verified" 0 times, "voidzilla" 2 times, "Eight hundred and nine" 0 times, "MAMBA and SSMs Explained" 0 times, "six months of night" 0 times); the four review pages and the matchup page each hold their correction line; the five public tracker copies (issues #017 to #021) hold the corrected rows; 9 other pages answered HTTP 200. The old wordings "PhD-vetted" and "658 videos" now stand only inside the correction lines that name them. With this merge the three full fact-checks of D-022 step 3 are done: issue #018 (PR #8, D-028), issue #019 (PR #9, D-030) and issue #017 (PR #10). A full fact-check is now on record for issues #017 to #021; issues #001 to #016 have the people-first pass of 2026-12-08 (PR #7) only. D-022 said that the sentence on `/about` stays until the checks are done: that question is now open as Q-029.

## D-034 · The About page says which issues are fact-checked, and when
- Date: 2026-12-11
- Decided by: owner
- Source: session of 2026-12-11, answer "A". Was Q-029. Commit `e72c05a` on branch `factfix/about-sentence` (PR #11), `src/pages/about.astro:113`: the sentence "Every issue is fact-checked on its claims about real people and channels, corrected where it's wrong, and read and approved by the editor before it goes live" becomes "Since issue #021 every issue is fact-checked before it goes live. Issues #017 to #020 were fact-checked in full after they went live, and every older issue was checked on its claims about real people. What was wrong is corrected in print. Every issue is read and approved by the editor before it goes live." The clause about the editor's approval is kept. `npm run verify` passed, 50 of 50 tests passed, and the build completed. The owner merged PR #11 on 2026-12-11 (merge commit `3619498`). `main` passed `npm run verify` and 50 of 50 tests after the merge. The live `/about/` page was read after the deploy: it holds the new sentence 1 time, the old sentence 0 times and the sentence about the editor's approval 1 time. This closes the last open point of D-022. Rule for later: when a new issue ships without a fact-check before publish, this sentence is no longer true and must change.

## D-035 · The ten fact rules go into the instructions of every issue writer
- Date: 2026-12-11
- Decided by: owner
- Source: session of 2026-12-11, answer "robot rules". The ten rules that the Standards Editor proposed in `docs/team/reports/factcheck-017-2026-12-11.md` are written in two places. (1) Commit `abcbda3` on branch `team/robot-rules` (PR #12): a new section "FACT RULES (CRITICAL)" in `CLAUDE.md`, and one line in `.claude/agents/ctrlwatch-writer.md` that points to it. Two details come from the earlier reports: a Hidden Levels card names no video when the channel page did not load (report of #018), and "last year", "just" and "now" are checked against the press date (report of #019). `npm run verify` passed, 50 of 50 tests passed, and `npm run verify:team` printed OK. The owner merged PR #12 on 2026-12-11 (merge commit `9807302`). `main` passed `npm run verify` and 50 of 50 tests after the merge, and `CLAUDE.md` on `main` holds the section with its ten rules. (2) The prompt of the issue robot (cloud routine "CTRL+WATCH — monthly issue producer") has a new block "FACT PASS (BEFORE YOU SHIP)" that points to the section. The PR body and the report email of a robot run now carry a SOURCES list and a CUT list. The stored prompt was read back and is equal to the planned text. The schedule, the connector, the model and the tools are unchanged. The next run is on 2027-01-01. Not tested: a robot run under the rules. The fact-check of the PR for issue #022 is the test. The section that the robot's prompt points to is now on `main`.

## D-036 · Issue #022 also re-evaluates three Consistency scores of issue #021
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "a". Was Q-011. Issue #022 re-evaluates Consistency for Simone Giertz (62), Wintergatan (45) and Grandpa Amu (58) on the real upload record, keeps the score history, and looks for a source for the Troom Troom claim that the crafts do not work as shown. With D-019 (Folding Ideas 38, hbomberguy 52) the list for issue #022 has five scores. The list had not reached the issue robot: the tracker had no line for D-019, and the robot does not read this notebook. Branch `team/022-score-list` adds one commitment to the tracker (under "Outstanding Editorial Commitments") with the upload record of the five channels, read on YouTube on 2026-12-23, and one pointer line in the issue #021 block. The public copy of the tracker in `public/issues/021/` is not changed. New on that read: hbomberguy posted "Adobe Must Die." on 2026-12-19. The live hbomberguy review, its correction line and the correction line of issue #020 say that his newest public video dates from December 2023. That was true on 2026-12-06 and is out of date now. The tracker tells the robot to give the new record in issue #022. The line in the issue #020 page is not the robot's to change; it is for the fact-check of the #022 PR. The other scores that were listed under Q-011 are now Q-030. `npm run verify` passed, 50 of 50 tests passed, and `npm run verify:team` is OK. The owner said "merge": PR #13 is merged (merge commit `ed82c6d`, 2026-12-23). On `main` after the merge, `npm run verify` passed and 50 of 50 tests passed, and the tracker holds the commitment and its pointer line.

## D-037 · The five missing directors are built, and their models stay as the design says
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "A" to the question about the models; PR #14, merged by the owner as `dc9373b`. The seats Editor-in-Chief, Art Director, Lead Architect, Product Director and Chief Marketing Officer have agent files. The models are those of section 4 of the design: opus at high effort for four seats, sonnet at medium effort for the Chief Marketing Officer. Each seat passed its known-answer run, 13 of 13 answers (`docs/team/reports/tests/`, the five files dated 2026-12-23). Build step 2 of the team is complete. No level in `authority.md` changed.

## D-038 · The owner gives the team the two missing keys for the numbers
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "use your picks for all six" to the short list of `docs/team/reports/2026-12-23.md`. Was Q-009, answer A. The owner gives one Search Console reading and the Buttondown key. Not done yet on 2026-12-24: no Buttondown key is in `.env`, and the last row of `docs/SEO_SCOREBOARD.md` is from 2026-07-03. Until both are there, the Product Director and the Chief Marketing Officer report "NOT CHECKED" for search and for subscribers. The GoatCounter key was never missing: it is in `.env` since 2026-07-03.

## D-039 · No new public copy of the tracker goes out with an issue
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "use your picks for all six" to the short list of `docs/team/reports/2026-12-23.md`. Was Q-014, answer A. Commit `dcde719` on branch `tracker/clean-up-before-022` (PR #16): `.claude/skill/ctrlwatch-tracker-update/SKILL.md` tells the issue writer not to write a copy under `public/issues/NNN/`, and `.claude/skill/ctrlwatch-continuity-checker/SKILL.md` and `.claude/commands/fact-check-issue.md` say the same. The tracker stays a working file. The eight older copies (`public/issues/014/` to `public/issues/021/`) stay online; this decision does not cover them (see Q-020). Not checked: the issue robot's cloud prompt. The change is in force when the owner merges PR #16.

## D-040 · The Standards Editor's four wording picks are used
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "use your picks for all six" to the short list of `docs/team/reports/2026-12-23.md`. Was Q-021, answer A. Commit `1623ba5` on branch `owner/wording-answers-1223` (PR #17). (1) The pull quote of the PragerU review is now a line about appearance and no longer a line about intent: two places in `src/content/reviews/prageru.md`, one in `public/issues/011/index.html`, one in the second copy of issue #011. (2) The `creator` field of `src/content/reviews/react-media-fbe.md` names the company, with the founders as founders. (3) The legend of issue #003 reads "Fiction. Nobody sat for these interviews, living or dead."; `scripts/inject-issue-trust.mjs` holds the line for #003 only, and `test/trust-legend.test.mjs` checks it. The wording of that line is the session's. (4) `src/content/reviews/ryan-s-world.md` is not changed. On the branch: 79 of 79 tests pass, `npm run verify` passes, 146 pages build. The texts go live when the owner merges PR #17.

## D-041 · The La Velada V peak reads "more than seven million"
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "use your picks for all six" to the short list of `docs/team/reports/2026-12-23.md`. Was Q-025, answer B. The recorded pick was A; the Editor-in-Chief's pick was B, the short list of the session showed B as the session's pick, and the owner took the session's picks. Commit `1623ba5` (PR #17): six places in `public/issues/019/index.html`, one in `src/content/reviews/ibai-llanos.md`, and three notes in the tracker and in each of its public copies of issues #019, #020 and #021. One sentence that says what changed is added to the three correction lines of issue #019 and to the correction line of the review. Source read on 2026-12-24: https://streamscharts.com/news/la-velada-del-ano-v-ibai-records (the page title says "over 9.3M Peak Viewers"; the page text says "7,675,621 Peak Viewers"). Not changed: `marketing/issue-019-distribution.md` (2 places). The texts go live when the owner merges PR #17.

## D-042 · Issue #023 re-evaluates Bright Side and JCS Criminal Psychology
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "use your picks for all six" to the short list of `docs/team/reports/2026-12-23.md`. Was Q-030, answer A. Issue #023 re-evaluates Bright Side (28) and JCS Criminal Psychology (86). The other eleven channels that were listed with them keep their scores. Issue #022 does not rescore these two. The issue robot reads the tracker and not this notebook, so the commitment is a tracker line under "Outstanding Editorial Commitments (Made in Print)": commit `dcde719` (PR #16). It reaches the robot when the owner merges PR #16.

## D-043 · One fixed rule gives the overall score for the five rescores of issue #022
- Date: 2026-12-23
- Decided by: owner
- Source: session of 2026-12-23, answer "use your picks for all six" to the short list of `docs/team/reports/2026-12-23.md`. Was Q-031, answer A. For the five rescores of D-019 and D-036, every 7.5 points of change in Consistency move the overall score by 1. Grandpa Amu starts from 84, not from the printed 82, to correct the mismatch with Wintergatan. The tracker line (commit `dcde719`, PR #16) writes the rule as: divide the change in Consistency by 7.5, round to the nearest whole number, add it to the old overall score. The rounding is the session's reading of the rule. The same line says that the Loss Column is due in issue #022 if an overall score changes. The rule reaches the robot only if the owner merges PR #16 before the run of 2027-01-01.

## D-044 · The first-view repair, the tracker clean-up and the wording answers are published
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24, message "merged all three". PR #15 is merged (merge commit `7f78cec`), PR #16 is merged (merge commit `3b75a5f`) and PR #17 is merged (merge commit `1564956`). `main` at `1564956` passed `npm run verify` and 122 of 122 tests after the merges. The live site was read after the deploy on 2026-12-24: the pages of issues #003, #019 and #021 are the same bytes as the files on `main`; screenshots of `/issues/021/` and `/issues/017/` show the masthead and the tabs in the first view; `/reviews/prageru/`, `/reviews/ibai-llanos/` and `/reviews/react-media-fbe/` serve the new texts. D-039, D-040, D-041, D-042 and D-043 are in force. The tracker on `main` holds the rescore rule for issue #022 and the two re-evaluations for issue #023, before the robot run of 2027-01-01. Not checked: the issue robot's cloud prompt, and a real phone.

## D-045 · The new look uses only the magazine's own pictures
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24, message "use your pick for Q-037, then start the new-look design". Was Q-037, answer A. No plan for the new look uses a thumbnail or a screenshot of a YouTube video. The pictures are the magazine's own: Player Cards, painted covers, drawn art. The design of the new look starts in the same session (job 4 of Task 10 of `docs/superpowers/plans/2026-12-23-team-step-2.md`).

## D-046 · Bright paper is the main look of the magazine
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24, answer "a" to question 1 of the new-look design. Was Q-036, answer A. The 1989 look on bright paper becomes the look that a new visitor gets. The dark terminal stays as a button. A reader who already chose a mode keeps it. This changes a locked rule of `PLATFORM_BRIEF.md` (Terminal is the default); the plan of the new look changes that file, not this entry. No live page changes yet: the change goes live only through the design and the plan of the new look, after the owner approves them and after a check on a real phone. Issue #022 keeps the template of today; the first issue with the new look is #023.

## D-047 · The new look for a new issue page is built, and its pull request is open
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24. The owner's messages, in order: "go with the loud 1989 look" (direction "Loud 1989", not "Calm paper"); "A" (text is short where a full page exists: a review and a Boss Fight are about 250 words in the issue and link to their own page); "the page looks right, go on to the build list" (the full-page mockup of issue #021); "yes, write the design file"; "the design file is right, write the build plan"; "yes, build it in this session"; "use your picks for both, push and open the PR". The design is `docs/superpowers/specs/2026-12-24-new-look-design.md` and the plan is `docs/superpowers/plans/2026-12-24-new-look-issue-page.md`; both are on the branch `design/new-look-1989`, not on `main`. The branch is pushed at commit `8b8a4a3` and PR #18 is open. It is piece 1, PR 1: the issue page for new issues. On the branch: 242 of 242 tests pass, `npm run verify` passes, and `npm run ship:issue` changes no file of an old issue. No issue has the new look yet; the first one is #023. The owner's word covers the push and the pull request. It does not cover a merge: the owner merges. Still to do: the owner opens `/look89/sample/` on a real phone (done point 5 of the design); PR 2, the rules for the robot, merges after 2027-01-01 and before 2027-02-01.

## D-048 · A long text section shows small drawn signs, and the gate counts the words with no picture
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24, message "use your picks for both, push and open the PR". The question came from the Art Director's third score of the sample page: "Pictures" was "partly", because the design had no picture part for the inside of a long text section. The session's pick, which the owner took: add one small drawn picture part for long text, like the gear sign of the interviews, with a count in the gate. What is built (commits `6b20703` and `418af3e`, PR #18): a drawn sign, `<figure class="spot sign-NAME">`, with 23 drawings; one in each Now Loading item, each Hidden Levels entry and each Game Over trend; one about every 250 words in Press Start, in Cheat Codes and in each interview; gate check L10 fails a run of text above 350 words with no picture in those six sections. The numbers 250 and 350 are the session's. Time Capsule is in the rule after the Art Director's fourth score; that is the session's reading of "long text", not a separate answer of the owner. A sign does not show a person (D-045 stays). The Art Director's fourth score, before the last repairs: six of seven points match; "Pictures" is still "partly" (see Q-043).

## D-049 · Reader letters and parody ads stay in one column on a desktop
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24, message "use your picks for both, push and open the PR". The question came from the Art Director's third score of the sample page: point 5 of the checklist asks for two or more columns on a desktop, and letters and ads sit in one. The session's pick, which the owner took: keep one column, and write this exception in the brief. Point 5 of `docs/team/briefs/look-and-feel.md` carries the exception from this commit: each letter and each ad is a box of its own, as in the mockup that the owner approved. No code changes for it. In the Art Director's fourth score, "Short text" matches.

## D-050 · On a phone, a new-look issue may show about one and a half screens with no picture
- Date: 2026-12-24
- Decided by: owner
- Source: session of 2026-12-24, answer "A" to Q-043 in the report on PR #18. Was Q-043, answer A. On a phone, a new-look issue shows no more than about one and a half screens with no picture. The rule for a desktop stays: every screen shows a picture. Point 2 of `docs/team/briefs/look-and-feel.md` carries this from this commit. The writing rule of D-048 stays: a sign about every 250 words, and the gate fails above 350 words. Not chosen: a picture on every phone screen, which needs about two times as many signs. Measured in the browser on the sample page of PR #18 (commit `8b8a4a3`), phone 390×844, longest stretch with no picture: the six sections of the picture rule are at 1.26 to 1.51 screens; Retro Ads is at 1.36 and Player Profiles at 1.55. Three sections are above the limit in this measure: Boss Fight 1.70, High Scores 1.79 (the text below the chart) and Yob's Save Point 1.91 (the last block of the section). The measure counts as a picture: a sign, a card, a cover, a section sticker, a score box, the chart, a reply of Yob, a price star and the coupon. It does not count the round-by-round bars of a Boss Fight or a pull quote. The report to the owner said "about 1.5 phone screens" for the page; that number was for the six sections only. The Art Director did not score the page against this rule yet. Update of 2026-12-25: the repair is built on branch `design/new-look-1989` in three commits that are not pushed (`ac3fb3b`, `ca4ad80`, `d17ddcc`). The picture rule and gate check L10 now cover eight sections: High Scores and Yob's Save Point came in. The first note below the chart has a drawn sign, and a long reply of Yob has one near its middle. Measured after the repair on the same phone: 1.55 screens at most (Player Profiles 1.55, Hidden Levels 1.51, High Scores 0.88, Yob's Save Point 1.30); on a desktop 1.08 at most. This measure counts the ranking chart and the round-by-round bars of a Boss Fight as pictures; with the bars not counted, Boss Fight is at 1.70. The Art Director scored the page a fifth time on full-length phone pictures: six of seven points match, and point 2 is "partly" until the owner answers Q-044. Its three faults (the end of Press Start on a desktop, a pull quote beside a sign, two cards with no gap) are repaired in `ca4ad80`; the Art Director did not score the page after that repair. 246 of 246 tests pass and `npm run verify` passes on the branch.

## D-051 · A score graphic counts as a picture
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, message "yes, the chart counts as a picture, push the commits". Was Q-044, answer A. The list of what counts as a picture is now in point 2 of `docs/team/briefs/look-and-feel.md`, from this commit: a Player Card, a painted cover, a sticker, a drawn sign, Yob, and a score graphic (the ranking chart, the round bars of a Boss Fight, a score box). The owner's words name the chart; option A of Q-044 named the round bars and the score box too, and the brief carries option A. Not chosen: a small drawing between the ranks about every ten rows, and a sign in the text of a Boss Fight. Nothing is built for this answer: the measure of D-050 already counted these graphics. The same message gave the word for the push of the three commits of D-050: branch `design/new-look-1989` is at `d17ddcc` on GitHub, and PR #18 stays open for the owner's merge. Update of 2026-12-25, later: the Art Director scored the page a sixth time, on new full-length pictures of all eleven sections. Six points matched. Point 2 was "partly" for one reason: the list names no price star, so Retro Ads showed no listed picture below its sticker (about 5.9 phone screens); the measure of D-050 had counted the price stars. The repair is built on the branch in two commits that are not pushed (`6148748`, `12cb5fc`): each parody ad shows one drawn sign before its text, and gate check L10 fails an ad that shows no picture. The Art Director looked at the ads again and scored all seven points "matches" for this local version; point 4 of the design's "done" list is met when the two commits are pushed. Its two readings, so that the owner can disagree: "about one and a half screens" is met up to about 1.55 (Player Profiles 1.55, Yob's Save Point 1.54, Hidden Levels 1.51, Retro Ads 1.51, with only the pictures of the list counted), and the two desktop stretches of 1.08 and 1.05 screens are small. 248 of 248 tests pass and `npm run verify` passes on the branch. The seat also saw "#37" and "#38" for one channel in issue #021; the issue explains the move itself ("slides one seat to #38"). Second update of 2026-12-25: the owner gave the word for the push (message "yes, push the two commits"). Branch `design/new-look-1989` is at `12cb5fc` on GitHub, and PR #18 shows the version that the Art Director scored. Point 4 of the design's "done" list is met. Point 5 stays open: the owner opens the sample page on a real phone. The owner merges.

## D-052 · A Player Card prints the Latin part of a name only
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, answer "A" to Q-045 in the report on the Art Director's sixth score. Was Q-045, answer A. The card files of Grandpa Amu and Al-Daheeh printed empty boxes in place of the Chinese and Arabic name, because the card fonts have Latin letters only. A card file now prints the Latin part of the name; the review page and the card on the page keep the full name. Not chosen: a font for Chinese and Arabic letters in the card tool. The repair is PR #19 (branch `fix/card-latin-name`, commit `f6bd1fd`): a rule in `src/lib/card-data.mjs`, two lines in `scripts/generate-cards.mjs`, 3 new tests, and 4 card files made again by `npm run cards` (no other card file changed). 125 of 125 tests pass, `npm run verify` passes. The session read the option's words "in a pull request of its own" as the owner's word for the push of that branch and for the pull request. The owner merges. The same message gave no answer to the other question of that report: the two local commits of D-051 on branch `design/new-look-1989` stay not pushed. The owner's next message gave that word; see the second update in D-051. The owner merged PR #19 on 2026-12-24 at 21:47 UTC (merge commit `3e8deb9` on `main`).

## D-053 · The new look, PR 1 (the issue page for new issues), is merged and live
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, message "merged PR #18". The owner merged PR #18 on 2026-12-24 at 21:52 UTC (merge commit `ebcb84d` on `main`). It holds sections 7.1 to 7.7 of `docs/superpowers/specs/2026-12-24-new-look-design.md`: the style file and the script of the new look, the skeleton, `npm run inject:look`, the gate checks L1 to L10, and the sample page. Checked by the session after the merge: `node --test` gives 251 of 251 on `main`; `npm run verify` passes; the live files `/issues/_look89.css`, `/issues/_look89.js` and `/look89/sample/` are equal to the files of the repo; the live page of issue #021 is equal to the file of the repo and has no new-look mark. No old issue changed. Issue #022 keeps today's template; the first new-look issue is #023. The "done" list of the design: points 1 to 4 are met; point 5 (the owner opens the sample page on a real phone) has no word of the owner in this session; point 6 (the pull request of #023) is open. Next: PR 2, the rules for the robot (section 7.8), merges after the robot opens the pull request of #022 on 2027-01-01 and before 2027-02-01; it has no plan yet. After #023 is live: delete the sample files (the list is in Task 11 of the build plan).

## D-054 · Issue #021 gets the new look, with a painted bright cover
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, messages "i want to convert at least one of the old issues to the new design", "change the real #021", "yes, make the painted cover, the design is right", "bright, picture 10" and "yes, push and open the draft". This changes D-046 for one issue: the real page `/issues/021/` gets the new look. Every other old issue keeps the old look, and #022 keeps today's template. Design: `docs/superpowers/specs/2026-12-25-issue-021-new-look-design.md`; plan with three build logs: `docs/superpowers/plans/2026-12-25-issue-021-new-look.md` (the two files are on the branch). What is built (branch `design/issue-021-new-look`, head `96a13a2`, 14 commits on top of PR #20; draft PR #21): the gate list `LOOK89_REBUILT = ['021']` (the gate fails #021 in the old look, and each other old issue in the new look); the page of #021 in the skeleton of the new look with the same words, the reviews and the fight short above the cut mark, six card copies, and four new lines of Yob on the reviews; the sample page is deleted and `/look89/sample/` goes to `/issues/021/` (this replaces the last sentence of D-053 when PR #21 is merged); a bright kind of painted cover in the cover tool (`coverLook: '89'` in `src/data/issues.js`, `scripts/lib/cover-furniture89.mjs`), which #021 has first. The owner saw dark candidates first and said "i didnt like any of the pictures"; the bright kind is the owner's pick from the second sheet. One repair of the cover tool is in the branch (commit `55f41d2`): the letters of a painted cover came out in a font of the machine. The covers of #016 to #018 are not made again. Checks by the session at the head of the branch: 277 of 277 tests; `npm run verify` passes with 1 new-look issue; `npm run verify:team` passes; `npm run build` gives 146 pages. The Art Director scored the page 6 of 7 with an earlier cover picture, and did not see the last cover. The owner merges PR #21 only when three things are true: the robot's pull request of #022 is open (run of 2027-01-01), PR #20 is merged, and the owner did the phone check on the preview. Reason: the robot copies the page of the newest issue, and a new-look #021 on `main` before that run can make #022 a new-look page. Also from this session: PR 2 of the new look (the rules for the robot, the "Next" of D-053) is the draft PR #20, branch `design/new-look-rules`, head `fb14b55`, pushed with the owner's message "push and open the draft". Open: the owner reads Yob's four lines. Later decisions of the owner: the covers of #016 to #018 with the right letters, and a bright cover for #023 and later.

## D-055 · Yob has edge in a picture
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, messages "i think the YOB looks too cuddly - i want a bit of edge on him, a little bit oscar the grouchy. es not supposed to look like a baby animation", "looks better - can you also show options of him with a mohawk or similar?" and "picture 21". The first bright cover picture of #021 showed a round, smiling Yob with big eyes. The owner picked a picture of the same scene with a scowl, thick brows and a pink punk mohawk: it is the cover picture of #021 (`public/covers/heroes/021-hero.png` on the branch of PR #21). The picture tool asks for this Yob for each new cover picture, dark or bright (the constant `YOB` in `scripts/generate-hero.mjs`; `scripts/lib/cover-art-recipe.md` says the same). The session's reading, not the owner's words: the mohawk is part of Yob's look for new pictures. The session told the owner that the mohawk goes into the tool, and the owner then gave the word for the push. Only the attitude comes from the character that the owner named: the look is Yob's own. Not changed: the covers of #016 to #018 keep the old, soft Yob, and the drawn face of Yob on a new-look page (`public/issues/_look89.css`) has no mohawk. A change of those is a later decision of the owner. Yob's character in the text does not change: rude, never cruel (`CLAUDE.md`).

## D-056 · Issue #021 in the new look and the robot rules of the new look are merged and live, before the robot run of 2027-01-01
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, message "i want to be able to view this live now (the new redesign of issue 21", answer "2" to the two options of the session, and message "merged". The owner merged PR #21 on 2026-12-25 at 11:39 UTC (merge commit `8cad6aa` on `main`). PR #21 carried the commits of PR #20 (the rules for the robot, section 7.8 of the new-look design), so GitHub closed PR #20 as merged at the same time. This replaces the merge sentence of D-054 (three conditions) and the window that D-053 names for PR 2 ("after the robot opens the pull request of #022"). The session's pick was to wait for the robot's pull request of #022. The owner chose the merge today, with the cost stated: the robot run of 2027-01-01 builds issue #022 with the new rules. The rules say that #022 has the old look and that the page of #020 is its model (`.claude/skill/ctrlwatch-html-generation/SKILL.md`, table "Which look"); no robot run has used these rules. If #022 comes out in the new look, the gate fails that page (`LOOK89_FIRST = 23`): nothing wrong goes live, and the pull request of #022 needs a repair. The session told the owner: pick the merge only if the phone view of the preview and the four new lines of Yob are right; the owner picked the merge. Checked by the session after the merge: the live page `/issues/021/` is equal to the file of the repo and has the new-look mark; the four cover files, the style file, the script and one card file are equal to the files of the repo; `/look89/sample/` goes to `/issues/021/`; the live page of #020 has no new-look mark; the archive page shows the new cover; `npm test` gives 277 of 277 on `main`; `npm run verify` and `npm run verify:team` pass. Not done: the Art Director did not see the last cover; the tracker has no line that tells the robot the look of #022. D-046 holds for #022: it keeps the old look. Next: a tracker line for the robot run of 2027-01-01 (the old look for #022, the page of #020 as its model), in a pull request of its own; the fact-check of the robot's pull request of #022 after 2027-01-01.

## D-057 · Each old issue gets the new look, newest first, by a robot during the owner's week away
- Date: 2026-12-25
- Decided by: owner
- Source: session of 2026-12-25, messages "i will be going on vacation for one week - but i dont want you to stop with converting all the old issues to the new look starting from most recent going back to the oldest - how do we do that without me having to tell you what to do and to supervise?", "i want to do it while on vacation" (the owner merges from the phone during the week) and "yes" (to six picks of the session). This replaces the part of D-046 and D-054 that kept the old issues in the old look: each published issue gets the new look, #020 down to #001. Issue #022 is no part of this: it keeps the old look, as D-046 and D-056 say. The six picks: (1) a scheduled cloud robot does the work, three runs a day for one week, one issue for each run, from the recipe `docs/superpowers/plans/2026-12-25-old-issues-new-look.md`; (2) for a rebuilt old issue the gate accepts a short text of 60 to 320 words (120 to 320 for each other issue); (3) a rebuilt old issue shows the sections that its old page has; (4) where the review page or the fight page of today is another text than the text that the old issue printed, the page of today is the text: the rebuild takes the old text off the live site, git keeps it, and the proof tool writes the count and the words into the log of the recipe; (5) where an old page printed a verdict word against the score table of the magazine, the rebuilt page prints the word of the table and the numbers stay; (6) the robot pushes the branch `design/old-issues-new-look` after each issue into a draft pull request to `main`, and the owner looks at the preview and merges. Not chosen: a run on the owner's computer; one merge at the end of the week (the session's pick); the old look for the issues that points 2 to 5 stop. What the session told the owner before the yes: three runs a day are three tries and not three finished issues; the pages of #013 and lower have other builds, and one week is possibly not enough; point 4 is the one with a cost (measured on #015: 51 of the 66 sentences of the old fight are not in the fight file). The rule that no worker writes a sentence holds: a tool reads the old page from git and writes the new page, and a second tool proves that no text is new. Because the owner merges during the week, the branch does not change the page of #020 or its `issues.js` entry before the pull request for issue #022 is open: the tracker binds the monthly robot to that page (run of 2027-01-01). State on the day of the decision: #017 and #016 are rebuilt on the branch and pass the gate and the proof; #020 was rebuilt, passed, and was put back for the reason above; #019, #018 and #015 are open; no director looked at a rebuilt page.

## D-058 · The proof of a rebuild learns the older page builds

- Date: 2026-12-26
- Decided by: owner
- Source: session of the robot run of 2026-12-26, 19:00 UTC; the owner answered the two options of the run with the message "A". The robot stopped at #013: the proof tool read the page build of #014 to #021 only, and a robot run changes no check. The session gave two options: (a) a session teaches the proof the older page builds, with tests, and each check stays as strict as it is; (b) #013 to #001 keep the old look. The owner chose (a). What changed on that word, for #013: the proof reads a section that is a `div` with the class `section-panel`; it reads the name of a score card with the class `channel-name-big`; and a review file that names the issue is no review of the page when the old page has no score card for its channel and the channel is a fighter of the fight of that issue (TED-Ed in #013), and then its numbers must be the numbers of the fight file, which the old Boss Fight section must print. No limit changed, and the five pages that were rebuilt before pass with the same results. The session's reading, not the owner's words: the yes covers the fighter rule, which is option (a) of the open point for #014; it does not cover a rule for a second review (#018). Each older page family (#012 to #001) needs its own repair of the proof and of the rebuild tool, in a session; a robot run still changes no check.

## D-059 · A second review belongs to the page of its issue

- Date: 2026-12-28
- Decided by: owner
- Source: session of the robot run of 2026-12-28, 11:00 UTC; the owner answered point 3 of the run's list ("Say yes or no on #018 ... the tools need one small new rule") with "Yes". The old page of #018 prints four reviews; one is the second review of OverSimplified, and its review file names #012, the issue of its first score. The rule, in the proof, the rebuild tool and the cut-mark tool, with tests: a review file that names an older issue is a review of the page too, when the old Player Profiles section has a score card with the name of its channel and no file that names the issue has that name. The proof checks its numbers as the numbers of each other review: they must be the numbers of the old page. No limit changed, and the six pages that were rebuilt before pass with the same results. No fact of a review file changed: the file of OverSimplified still names #012. What follows for #012: its old page printed 79 for OverSimplified, and the file has the 80 of #018, so the rebuild of #012 needs a way to print the numbers of its day.
- Follow-up, 2026-12-28 (the same session, under D-058): the proof learned the card build of #012: two old section names, the score card of that build, a ranking table that is compared cell for cell, and a fighter whose review file has the numbers of a later review. The plan file has the entry (`docs/superpowers/plans/2026-12-25-old-issues-new-look.md`, the log of 2026-12-28).

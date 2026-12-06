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

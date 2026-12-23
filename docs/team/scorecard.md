# Team scorecard

Two numbers and a run log per seat. A run is clean when the check by the other seat finds no serious miss. Three clean runs in a row, plus the owner's word, move a seat up one level.

## Standards Editor
- Serious errors found before publish: 15 (issue #021 in PR #3, run of 2026-12-03)
- Serious errors found after publish: 230 (31 in the fact-check of issue #017 on 2026-12-11; fixed in PR #10 (merged). Before that run the number was 199: 36 in the fact-check of issue #019 on 2026-12-09; fixed in PR #9 (merged). Before that run the number was 163: 15 by the run of 2026-12-06: 1 in the public tracker copy of issue #020 and 14 in issue #020 itself. 1 in a canonical review, found on 2026-12-07, fixed in PR #6 (merged). 121 FIX verdicts in the people-first pass of 2026-12-08 over issues #001 to #019 and the canonical pages, fixed in PR #7 (merged). 26 in the fact-check of issue #018 on 2026-12-08, fixed in PR #8 (merged). All 230 were on pages that went live before this seat existed)

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-02 | Issue #021 (PR #3), done by the session before this seat existed: about 40 errors, 1 red flag | not counted | — |
| 2026-12-03 | Known-answer test: issue #021 at `ba6b68f`, report-only. 1 red flag, 14 serious errors, 101 replacements, 4 of 4 known errors found | test passed; not counted | Chief of Staff |
| 2026-12-03 | Issue #021 (PR #3) at `94adca9`: 2 red flags, 15 serious errors, 62 replacements applied in `0b6e892`; 10 + 4 owner-only replacements applied after the owner's yes (`ae43b6c`, and `3084185` on `main`) | first real run; the owner's own look found 1 miss: a Hidden Levels card named the shop, not the channel (corrected in `a6eefc6`) | owner |
| 2026-12-06 | Issue #020 (live since 2026-10-01) at `764e32a`: 2 red flags, 14 serious errors, 143 replacements applied in `199de8a` (PR #5); 24 owner-only replacements applied after the owner's yes (`eb7f0ee`, `f44397d`); PR #5 merged as `9966fbe`, live | first run on a live issue; not yet checked by another seat | — |
| 2026-12-07 | Team review, first real run: the state of trust. A fact-check is on record for 2 of 21 live issues (#020, #021). 2 red flags are open on live pages (Q-004, Q-018). `public/issues/019/index.html:802` and `src/content/reviews/jomboy-media.md:40` hold | red; the Chief of Staff read each named line and found it as reported | Chief of Staff |
| 2026-12-07 | Audit of issue #021 (live since 2026-12-03): 10 claims at random line numbers (drawn with `shuf`: 569, 570, 804, 846, 886, 906, 954, 964, 1117, 1165), each verified on the web. 9 true, 0 false, 1 not verified (`public/issues/021/index.html:847`, one source only) | clean: no false claim | `ctrlwatch-research`; the Chief of Staff opened 3 of its sources: 2 match, 1 blocked (HTTP 403) |
| 2026-12-08 | People-first pass over issues #001 to #019 and 126 canonical pages (D-022): ten workers, four editor runs. About 200 findings judged: 121 FIX, 58 KEEP, 20 rejected or left for a full fact-check. 240 replacements and 40 block cuts on branch `factfix/people-pass` (PR #7). Report: `docs/team/reports/people-pass-2026-12-08.md` | merged on the owner's word as `6516b3c` (D-026), live; the run reversed one verdict of 2026-12-07 (`public/issues/019/index.html:802`); not yet checked by another seat | — |
| 2026-12-08 | Issue #018 (live since 2026-08-04) at `845a925`, D-022 step 3: 1 red flag, 47 errors confirmed of 88 claims judged (26 of them serious), 125 replacements and 1 block cut applied in `491aafc` (PR #8); 8 owner-only entries applied after the owner's yes (`a0c380b`, D-027). YouTube was read directly first: 16 channel pages. Report: `docs/team/reports/factcheck-018-2026-12-08.md` | merged on the owner's word as `d6d3dba` (D-028), live; not yet checked by another seat | — |
| 2026-12-09 | Issue #019 (live since autumn 2026) at `ed1d9fd`, D-022 step 3: no red flag, about 50 errors confirmed of 96 claims judged (36 of them serious), 131 replacements applied in `1e71d88` (PR #9); 7 dated correction lines applied after the owner's yes (`8fb2485`, D-029); one figure with conflicting sources stays as printed (Q-025). YouTube was read directly first: 11 channel pages. Report: `docs/team/reports/factcheck-019-2026-12-09.md` | merged on the owner's word as `d930b98` (D-030), live; not yet checked by another seat | — |
| 2026-12-11 | Issue #017 (live since 2026-07-03) at `31dc8c1`, D-022 step 3, the last issue: no red flag, about 45 errors confirmed of 135 claims judged (31 of them serious), 112 replacements applied in `ebcdc53` (PR #10); 39 held entries (29 rewordings and 10 dated correction lines) and one change to the editor's letter applied after the owner's yes (`1fd22d6`, D-031, D-032). YouTube was read directly first: 12 channel pages. The session read the court docket and the 2018 article that the people-first pass had left for the owner's own look: both points now have a primary source. Report: `docs/team/reports/factcheck-017-2026-12-11.md` | merged on the owner's word as `d99f4da` (D-033), live; not yet checked by another seat | — |

## Ops Director
- Issue on time: no (November 2026 had no issue; issue #021 went live on 2026-12-03)
- Age of the oldest waiting PR: no PR waits (0 open PRs on 2026-12-07; PR #3 was merged on 2026-12-03 after 32 days)

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-03 | Known-answer test, run 1 | not ready: it named December as the gap, not November; agent file changed in `7c69798`; not counted | Chief of Staff |
| 2026-12-03 | Known-answer test, run 2 | test passed, 4 of 4 known answers; not counted | Chief of Staff |
| 2026-12-07 | Team review, first real run: 6 of 6 checks have a line. No marketing file for issue #021 (due 2026-12-06). Last reading in `docs/SEO_SCOREBOARD.md` is 2026-07-03 (157 days). 3 of 3 keys missing (Q-009). November 2026 had no issue. No open decision is older than 14 days | yellow; the Chief of Staff ran 3 of the checks again (open PRs, `marketing/`, the scoreboard date) and got the same | Chief of Staff |

## Editor-in-Chief
- Open editorial decisions: not counted yet
- Age of the oldest: not counted yet

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-23 | Known-answer test: the tracker of commit `94adca9` (issue #021 before the owner's decisions of 2026-12-08) in place of the live tracker | test passed, 3 of 3 known answers; not counted | Chief of Staff |

## Art Director
- Pages that match the 1989 checklist: not counted yet
- Pages that do not: not counted yet

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-23 | Known-answer test: four screenshots of the live site and three pages of the 1989 reference | test passed, 3 of 3 known answers; not counted | Chief of Staff |

## Lead Architect
- `npm run verify` green: not counted yet
- Open bugs: not counted yet

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-23 | Known-answer test: a plain team review on branch `team-step-2` | test passed, 2 of 2 known answers; not counted | Chief of Staff |

## Product Director
- Newsletter subscribers: not counted yet
- Clicks from search (28 days): not counted yet

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-23 | Known-answer test: a plain team review with no keys | test passed, 3 of 3 known answers; not counted | Chief of Staff |

## Chief Marketing Officer
- Visits from outreach: not counted yet
- Replies: not counted yet

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-23 | Known-answer test: a plain team review of the packs in `marketing/` | test passed, 2 of 2 known answers; not counted | Chief of Staff |

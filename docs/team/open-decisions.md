# Open decisions

Questions that wait for the owner. The Chief of Staff shows at most 5 in a short list: highest risk first, then oldest, then lowest id.

## Q-001 · Merge PR #3 (issue #021, THE MAKER ISSUE)?
- Opened: 2026-12-02
- Seat: Ops Director
- Risk: high
- A: Merge now. The issue goes live.
- B: Wait.
- Pick: A
- If silent: It waits. The issue is already one month late.
- Ask again: 2026-12-07
- Evidence: 2026-12-03: answer Q-012 first. The fact-check of that date corrected 62 texts (commit `0b6e892`). 2 red flags stay open until the owner answers Q-012 and Q-013. Report: `docs/team/reports/factcheck-021-2026-12-03.md`.

## Q-002 · Keep the printed rule "no Type 9, ever" in issue #021?
- Opened: 2026-12-02
- Seat: Editor-in-Chief
- Risk: medium
- A: Keep it. The taxonomy stays at Type 7 and Type 8 for good.
- B: Take it out of the issue and the tracker.
- Pick: B
- If silent: It stays as the robot wrote it.
- Ask again: 2026-12-07

## Q-003 · Keep the printed line "our subscriber count is three"?
- Opened: 2026-12-02
- Seat: Chief Marketing Officer
- Risk: low
- A: Keep it. It is true and it is a joke.
- B: Take it out.
- Pick: A
- If silent: It stays.
- Ask again: 2026-12-07

## Q-004 · What happens to exurb1a's #21 seat in the Top 50?
- Opened: 2026-12-02
- Seat: Editor-in-Chief
- Risk: high
- A: Keep the seat and print nothing about the allegations.
- B: Remove the seat with a short neutral note.
- Pick: A
- If silent: The seat stays. The Standards Editor checks what issue #020 printed first.
- Ask again: 2026-12-07
- Evidence: 2026-12-03: the #020 issue page prints no allegation. The public tracker copy of #020 does; see Q-013.

## Q-005 · Is Adam Savage / Tested eligible for coverage again?
- Opened: 2026-12-02
- Seat: Editor-in-Chief
- Risk: medium
- A: Yes. The 2020 lawsuit was settled and dismissed in May 2021. The magazine prints nothing about it.
- B: No. He stays off the lineup.
- Pick: A
- If silent: He stays off the lineup and nothing is printed.
- Ask again: 2026-12-07
- Evidence: 2026-12-03: the Standards Editor read the court's order itself (S.D.N.Y. 20-cv-05774, Doc. 28, dated 2021-05-25): all claims settled, action dismissed. Not checked: the docket after that date.
- Evidence: 2026-12-03, second read: the Standards Editor also read the notice of removal and the complaint. One phrase of the tracker's description is not in those documents. The tracker's public copy repeats the matter; see Q-012.

## Q-006 · Did Turn Wright Machine Works post a video named "Farewell My Friends"?
- Opened: 2026-12-02
- Seat: Standards Editor
- Risk: high
- A: Yes, I looked at the channel. The rewritten card is correct.
- B: No. The card must be fixed.
- Pick: A
- If silent: The card stays as rewritten. Its source is tracker sites only.
- Ask again: 2026-12-07
- Evidence: 2026-12-03: a research worker and the Standards Editor each read vidIQ. It lists "Farewell My Friends" on 2026-10-24, after a run of "Turn Wright Liquidation" uploads from 2026-09-05 to 2026-09-22. No agent can open YouTube, so the owner's look is still necessary.
- Evidence: 2026-12-03, third vidIQ read (run on PR #3): the same nine titles and dates. The card in PR #3 is a hedged reading of those titles.

## Q-007 · Is the goal for the next 6 months "real readers"?
- Opened: 2026-12-02
- Seat: Product Director
- Risk: medium
- A: Yes. The team works on reach, numbers and trust.
- B: No. It is a craft project that must run itself.
- Pick: A
- If silent: The team assumes A.
- Ask again: 2026-12-07

## Q-008 · The sister YouTube channel: drop it or ship a pilot?
- Opened: 2026-12-02
- Seat: Product Director
- Risk: low
- A: Drop it from the plans for now.
- B: Ship a small pilot.
- Pick: A
- If silent: It stays in CLAUDE.md as a plan with no work.
- Ask again: 2026-12-07

## Q-009 · Can you give the team the 3 keys for the numbers?
- Opened: 2026-12-02
- Seat: Ops Director
- Risk: medium
- A: Yes: GOATCOUNTER_TOKEN, one Search Console reading, the Buttondown key.
- B: Not now.
- Pick: A
- If silent: The Product Director and the Chief Marketing Officer report "NOT CHECKED: no key".
- Ask again: 2026-12-07

## Q-011 · Rescore three Player Profiles of issue #021 before the merge?
- Opened: 2026-12-03
- Seat: Standards Editor
- Risk: medium
- A: Yes. Rescore Consistency for Simone Giertz, Wintergatan and Grandpa Amu on the real upload counts, and find a source for the Troom Troom "hacks don't work" claim.
- B: No. Correct the wording only, merge, and rescore in #022.
- Pick: A
- If silent: B. The scores stay, and the Standards Editor reports both items as open at the next check.
- Ask again: 2026-12-07
- Evidence: the three Consistency scores are argued from upload claims that vidIQ contradicts (read 2026-12-03). A higher score for Wintergatan (84, threshold 85) would change the Top 50.
- Evidence: 2026-12-03, run on PR #3: the wording is corrected in `0b6e892`; the scores are unchanged. vidIQ lists 5 long videos and 43 Shorts for Simone Giertz from June to December 2026. No source was found for the Troom Troom "hacks don't work" claim; the review now states it as the magazine's own charge.

## Q-012 · Apply the 10 owner-only replacements to PR #3 (list B)?
- Opened: 2026-12-03
- Seat: Standards Editor
- Risk: high
- A: Yes. The tracker keeps "do not re-propose, operator decision pending" and drops the text about allegations against two real people. The Mark Rober phrase "the sponsor-adjacent lidar supplier" becomes "the lidar supplier's role".
- B: No. The owner says what the tracker and the Boss Fight print instead.
- Pick: A
- If silent: PR #3 stays DO NOT MERGE.
- Ask again: 2026-12-07
- Evidence: `docs/team/reports/factcheck-021-2026-12-03.md`, findings 1 and 2. The list matches the text in a dry run, 10 of 10.

## Q-013 · Take the text about allegations out of the live tracker copy of issue #020 now (list C)?
- Opened: 2026-12-03
- Seat: Standards Editor
- Risk: high
- A: Yes. Apply the 4 replacements to `public/issues/020/CTRLWATCH_Continuity_Tracker_VERIFIED_Post020.md` on `main` and push. The live site changes.
- B: Wait until PR #3 is merged.
- Pick: A
- If silent: The text stays live at the #020 address. It has no primary source.
- Ask again: 2026-12-07
- Evidence: `docs/team/reports/factcheck-021-2026-12-03.md`, finding 1. The list matches the text in a dry run, 4 of 4.

## Q-014 · Stop the public copy of the tracker that goes out with each issue?
- Opened: 2026-12-03
- Seat: Standards Editor
- Risk: medium
- A: Yes. The tracker-update skill stops the copy to `public/issues/NNN/`. The tracker stays a working file.
- B: No. Keep the copy, and add a rule: a legal matter goes into the tracker as "operator decision pending" and nothing more.
- Pick: A
- If silent: B is used as a working rule, and each robot issue still publishes a copy of the tracker.
- Ask again: 2026-12-07
- Evidence: `.claude/skill/ctrlwatch-tracker-update/SKILL.md` line 157 tells the robot to publish the copy. Issues #016 to #020 have live copies. This repository is public on GitHub too, so the tracker and `docs/team/` can be read there.

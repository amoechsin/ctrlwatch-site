# Open decisions

Questions that wait for the owner. The Chief of Staff shows at most 5 in a short list: highest risk first, then oldest, then lowest id.

## Q-003 · Keep the printed line "our subscriber count is three"?
- Opened: 2026-12-02
- Seat: Chief Marketing Officer
- Risk: low
- A: Keep it. It is true and it is a joke.
- B: Take it out.
- Pick: A
- If silent: It stays.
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
- Evidence: 2026-12-07: all three are still missing (`printenv GOATCOUNTER_TOKEN | wc -c` prints 0). The "Visits at 48h" tables of issues #019 and #020 are empty. The last reading in `docs/SEO_SCOREBOARD.md` is from 2026-07-03, 157 days ago.

## Q-011 · Rescore three Player Profiles of issue #021 in issue #022?
- Opened: 2026-12-03
- Seat: Standards Editor
- Risk: medium
- A: Yes. Issue #022 re-evaluates Consistency for Simone Giertz (62), Wintergatan (45) and Grandpa Amu (58) on real upload counts, keeps the score history, and finds a source for the Troom Troom "hacks don't work" claim.
- B: No. The scores stay as printed.
- Pick: A
- If silent: The scores stay. They are argued from upload claims that were wrong at press time; the text of #021 now says so.
- Ask again: 2026-12-07
- Evidence: issue #021 went live on 2026-12-03 with the wording corrected and the scores unchanged (`0b6e892`). vidIQ and YouTube reads of 2026-12-03: Giertz 5 long videos and 43 Shorts from June to December 2026; Wintergatan a numbered build series into November 2026; Grandpa Amu an upload on 2026-12-02. A higher score for Wintergatan (84, threshold 85) would change the Top 50.
- Evidence: 2026-12-06: the fact-check of issue #020 found two more Consistency scores that were argued from wrong upload records: Folding Ideas (38; YouTube shows nine public uploads between September 2023 and July 2026, and the issue said one) and hbomberguy (52; no public upload since December 2023, and the issue said one to three a year). The owner answered on 2026-12-06 that issue #022 re-evaluates both (D-019). A higher score for Folding Ideas (84, threshold 85) would change the Top 50.
- Evidence: 2026-12-08: the people-first pass leaves two more reviews on thinner ground. Bright Side (28): the evidence for a decline is cut in PR #7, so the verdict rests on opinion. JCS – Criminal Psychology (86): the review praises the narration, and one outlet reports a change of narration in December 2024 that nobody here has verified. The Standards Editor's pick: add both to the #022 re-evaluation.
- Evidence: 2026-12-08: the fact-check of issue #018 corrected facts that five more scores were argued from (PR #8; the scores are unchanged). Fall of Civilizations, Consistency 58: four episodes in thirty months, not three in twenty-two. OverSimplified, Consistency 35 and Replay Value 92: the newest video is dated 2025-01-18, and "most-rewatched" had no source. Nota Bene, X-Factor 76 and Consistency 95: the BnF series is from 2020, and the per-season episode counts had no source on the channel. Kings and Generals, X-Factor 58: "multiple narrators" and "a rotating bench of writers" are not verified. Vox, Consistency 92: "thirteen videos a month" had no source.
- Evidence: 2026-12-09: the fact-check of issue #019 corrected the description that one more score was argued from (PR #9; the score is unchanged). Ibai, Replay Value 58 and the "does not enter" reasoning: the review called the YouTube channel a daily archive of streams; YouTube shows about one edited video a week, and the stream replays are on a second channel.
- Evidence: 2026-12-11: the fact-check of issue #017 corrected facts that five more scores were argued from (PR #10; no score is changed). Dot CSV, Consistency 74: argued from "a reliable cadence"; the main channel posted three videos in 2025, and the regular uploads are on a second channel. Coffeezilla, Consistency 55: "eight videos in all of 2025" is true of the main channel; a second channel carries more. AI Explained, X-Factor 88 and Community 84: argued in part from "PhD-vetted" and from a readership claim that rests on the newsletter's own description. Ridddle, 38: the one documented video now carries a "fantasy" label in its title. Two Minute Papers, Consistency 85: the channel posts about twice a week, not weekly; the score is not weakened.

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
- Evidence: 2026-12-06: the fact-check of issue #020 found a second note of this kind in the tracker and in its four public copies (issues #018 to #021). It is cut (D-018, PR #5).
- Evidence: 2026-12-07: eight public copies exist, not five: `public/issues/014/` to `public/issues/021/` each hold one (`/bin/ls public/issues/*/CTRLWATCH_Continuity_Tracker*`).
- Evidence: 2026-12-08: the fact-check of issue #018 found an unsupported note about a Hidden Levels channel in the tracker and in its four public copies (issues #018 to #021). It is cut in PR #8.
- Evidence: 2026-12-09: the fact-check of issue #019 found the same 13 wrong rows in the tracker and in its three public copies (issues #019 to #021). They are corrected in PR #9.
- Evidence: 2026-12-11: the fact-check of issue #017 found the same five wrong rows in the tracker and in its five public copies (issues #017 to #021). They are corrected in PR #10.

## Q-017 · Keep the KamSandwich card in the Hidden Levels of issue #020?
- Opened: 2026-12-06
- Seat: Standards Editor
- Risk: low
- A: Keep the card. It now prints 202K and says that this is over the 200K ceiling.
- B: Remove the card, and change "Five" to "Four" in the section intro and in Press Start.
- Pick: A
- If silent: The card stays with the note.
- Ask again: 2026-12-07
- Evidence: 2026-12-06: YouTube shows 202K subscribers. The one figure for the day the issue went live (vidIQ, about 188K) is under the ceiling.
- Evidence: 2026-12-06: the owner was told that the default is used. The owner gave no answer to this question. The card stays with the note in PR #5.

## Q-020 · Delete the older second copies of issues #001 to #014?
- Opened: 2026-12-08
- Seat: Standards Editor
- Risk: low
- A: Delete the 15 copies and send their addresses to `/issues/NNN/`. This is platform work on a branch.
- B: Keep them. Every later fix must then be made twice.
- Pick: A
- If silent: The copies stay live. PR #7 gives them the same fixes as the issue pages.
- Ask again: 2026-12-14
- Evidence: 2026-12-08: each folder `public/issues/001` to `014` holds a second HTML file of the issue, for example `public/issues/009/CTRLWATCH_issue009_niche.html`; issue #004 holds two. `https://ctrl-watch.xyz/issues/004/ctrlwatch_issue_004_craft.html` answers HTTP 200. No research worker had read the "Craft" edition of #004 before 2026-12-08.

## Q-021 · Use the Standards Editor's picks for four wording choices it left open?
- Opened: 2026-12-08
- Seat: Standards Editor
- Risk: medium
- A: Yes. (1) The pull quote in `src/content/reviews/prageru.md` that states intent becomes a line about appearance. (2) The `creator` field of `src/content/reviews/react-media-fbe.md` names the company, with the founders as founders. (3) The footer legend of issue #003 no longer says that all Time Capsule subjects are dead; three are alive. (4) `src/content/reviews/ryan-s-world.md` stays as opinion.
- B: No. The owner reads each one first.
- Pick: A
- If silent: None of the four changes. They stay as PR #7 leaves them.
- Ask again: 2026-12-14
- Evidence: 2026-12-08: the four editor reports list these under "choices for the owner". The reports name people and are kept off this repository.

## Q-023 · Keep the two Hidden Levels cards of issue #018 whose channels had no upload in 2026?
- Opened: 2026-12-08
- Seat: Standards Editor
- Risk: low
- A: Keep both cards with the corrected wording. It says that each channel is an archive and gives the month of the last upload.
- B: Remove both cards and change the count of channels on the page.
- Pick: A
- If silent: Both cards stay with the corrected wording of PR #8.
- Ask again: 2026-12-14
- Evidence: 2026-12-08, YouTube read directly: Buyuuden Japanese History, newest upload 2025-08-17; The SPQR Historian, newest upload 2025-05-16. Both are real channels under 200K subscribers. The same question was answered for issue #020 in D-017.
- Evidence: 2026-12-09: the owner was told that the default is used. The owner gave no answer to this question. Both cards stay with the corrected wording in PR #8.

## Q-025 · Change the "nine million" figure for La Velada V to "more than seven million"?
- Opened: 2026-12-09
- Seat: Standards Editor
- Risk: medium
- A: Leave "above nine million" as printed until somebody reads what the organiser said in late July 2026.
- B: Change each instance to "more than seven million". This is true on both readings. It is about eight replacements in the issue, one review and the tracker.
- Pick: A
- If silent: The figure stays as printed and stays flagged.
- Ask again: 2026-12-14
- Evidence: 2026-12-09: the tracker page that first published 9.33M now shows about 7.68M for the channel, with a note that the final numbers were updated in late July 2026. A trade report of 28 July 2025 still says "more than 9.3 million", and the organisers' sources in July 2026 called edition six (8.7M) "at the gates of the record". The reason for the revision was not found. The record wording is corrected in PR #9 either way: it is the Twitch record for a single channel.

## Q-026 · Apply the 39 held entries of the issue #017 fact-check?
- Opened: 2026-12-11
- Seat: Standards Editor
- Risk: medium
- A: Yes. Apply all 39 to PR #10 before the merge: 29 rewordings and 10 dated correction lines.
- B: No. PR #10 goes in with the 112 plain corrections only.
- Pick: A
- If silent: Not applied. The Coffeezilla review keeps the 2024 lawsuit as if it still ran, and issue #017 has no correction line.
- Ask again: 2026-12-14
- Evidence: 2026-12-11: `docs/team/reports/factcheck-017-2026-12-11.md`. The held list has three parts. Part 1: the end state of the 2024 lawsuit named in the Coffeezilla review (the court docket, read on 2026-12-11, shows that the case ended in July 2026; the text prints no terms and no winner), three sentences near it, and the two Rabbit r1 videos named together. Part 2: the wording about The Outline's 2018 reporting in the Ridddle review, the issue page, the tracker and four public copies, so that it says no more than the article says; "then" before the seismologist's 2018 post; and one sentence that names the label now in the video's title. Part 3: five dated correction lines in the issue page and one at the foot of each of four reviews and the matchup. A test run against the branch gave `DRY RUN — would apply 39 replacement(s) across 11 file(s)`.

## Q-027 · Change the line "every fact is human-verified" in the editor's letter of issue #017?
- Opened: 2026-12-11
- Seat: Standards Editor
- Risk: medium
- A: Yes. Print "every fact is put to a human check, and corrected in print when that check fails".
- B: No. Keep the line as printed.
- Pick: A
- If silent: The line stays, and the report records that it was not true of this issue.
- Ask again: 2026-12-14
- Evidence: 2026-12-11: `public/issues/017/index.html:563`. The fact-check found about 45 errors in the issue that carries the line. The line is the magazine's claim about itself, so the Standards Editor put it in neither list. One replacement; the old text occurs once.

## Q-028 · Did the address yob@ctrl-watch.xyz deliver mail on the day issue #017 went live?
- Opened: 2026-12-11
- Seat: Standards Editor
- Risk: low
- A: Yes, or the owner does not know. No change.
- B: No. Add one sentence to the Save Point correction line: "The address printed here did not deliver mail until 24 September 2026."
- Pick: A
- If silent: No change. The point stays under NOT CHECKED in the report.
- Ask again: 2026-12-18
- Evidence: 2026-12-11: `public/issues/017/index.html:1135` says "The inbox is real now". The page went live on 2026-07-03. The team's notes say only that mail forwarding was verified on 2026-09-24. Only the owner knows whether the address worked before that day. Answer B needs Q-026 answered A first, because the correction line is part of the held list.

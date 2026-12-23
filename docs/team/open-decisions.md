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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. The joke is true and it sounds like us.

## Q-008 · The sister YouTube channel: drop it or ship a pilot?
- Opened: 2026-12-02
- Seat: Product Director
- Risk: low
- A: Drop it from the plans for now.
- B: Ship a small pilot.
- Pick: A
- If silent: It stays in CLAUDE.md as a plan with no work.
- Ask again: 2026-12-07

## Q-009 · Can you give the team the 2 missing keys for the numbers?
- Opened: 2026-12-02
- Seat: Ops Director
- Risk: medium
- A: Yes: one Search Console reading, and the Buttondown key.
- B: Not now.
- Pick: A
- If silent: The Product Director and the Chief Marketing Officer report "NOT CHECKED" for search and for subscribers.
- Ask again: 2026-12-07
- Evidence: 2026-12-07: all three are still missing (`printenv GOATCOUNTER_TOKEN | wc -c` prints 0). The "Visits at 48h" tables of issues #019 and #020 are empty. The last reading in `docs/SEO_SCOREBOARD.md` is from 2026-07-03, 157 days ago.
- Evidence: 2026-12-23: correction. `GOATCOUNTER_TOKEN` is not missing. It is in the file `.env` of the repo folder since 2026-07-03, and `.env` is not in git. `printenv` looks only at the shell, so the check of 2026-12-07 was a false alarm for this key; the Ops Director found it. The key works: read on 2026-12-23, GoatCounter shows 908 visits since 2025-01-01 and 80 in the last 28 days. Still missing: a Search Console reading (the last is 2026-07-03, 173 days old) and the Buttondown key. The question was "the 3 keys" until this day.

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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. It reports that the public copy of issue #021 still prints the taxonomy freeze that D-023 removed (`public/issues/021/CTRLWATCH_Continuity_Tracker_VERIFIED_Post021.md`, lines 2027 and 2081). The Lead Architect's pick is A too: eight copies exist, and `ctrlwatch-tracker-update/SKILL.md` still orders the next one.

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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. The card states the 202K count and the ceiling openly.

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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is B until Q-039 is answered, then A for the true copies only. The "Craft" edition of #004 is a different issue, not a second copy; answer A as written (15 files) would delete it. The Lead Architect's pick is A.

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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. A line about appearance stays sharp and does not claim to know intent. The Ops Director found no short list that put this question to the owner.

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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. An archive is a fair discovery when the card says so.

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
- Evidence: 2026-12-23: the Editor-in-Chief's pick is B, against the recorded pick. "More than seven million" is true on both readings, and fact rule 10 asks for a figure that stays true.

## Q-028 · Did the address yob@ctrl-watch.xyz deliver mail on the day issue #017 went live?
- Opened: 2026-12-11
- Seat: Standards Editor
- Risk: low
- A: Yes, or the owner does not know. No change.
- B: No. Add one sentence to the Save Point correction line: "The address printed here did not deliver mail until 24 September 2026."
- Pick: A
- If silent: No change. The point stays under NOT CHECKED in the report.
- Ask again: 2026-12-18
- Evidence: 2026-12-11: `public/issues/017/index.html:1135` says "The inbox is real now". The page went live on 2026-07-03. The team's notes say only that mail forwarding was verified on 2026-09-24. Only the owner knows whether the address worked before that day. The Save Point correction line is on PR #10 since `1fd22d6` (D-031), so answer B is one added sentence.
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. Nothing shows that the address failed.

## Q-030 · Rescore the other scores whose reasons the fact-checks corrected?
- Opened: 2026-12-23
- Seat: Standards Editor
- Risk: medium
- A: Yes, two of them. Issue #023 re-evaluates Bright Side (28) and JCS – Criminal Psychology (86), the two that the Standards Editor named on 2026-12-08. The other eleven channels keep their scores.
- B: No. All thirteen channels keep their scores. The corrected text and the correction lines stand.
- Pick: A
- If silent: The scores stay.
- Ask again: 2026-12-28
- Evidence: these lines were under Q-011 until the owner answered it on 2026-12-23 (D-036). The five scores of D-019 and D-036 are not part of this question.
- Evidence: 2026-12-08: the people-first pass leaves two more reviews on thinner ground. Bright Side (28): the evidence for a decline is cut in PR #7, so the verdict rests on opinion. JCS – Criminal Psychology (86): the review praises the narration, and one outlet reports a change of narration in December 2024 that nobody here has verified. The Standards Editor's pick: add both to the #022 re-evaluation.
- Evidence: 2026-12-08: the fact-check of issue #018 corrected facts that five more scores were argued from (PR #8; the scores are unchanged). Fall of Civilizations, Consistency 58: four episodes in thirty months, not three in twenty-two. OverSimplified, Consistency 35 and Replay Value 92: the newest video is dated 2025-01-18, and "most-rewatched" had no source. Nota Bene, X-Factor 76 and Consistency 95: the BnF series is from 2020, and the per-season episode counts had no source on the channel. Kings and Generals, X-Factor 58: "multiple narrators" and "a rotating bench of writers" are not verified. Vox, Consistency 92: "thirteen videos a month" had no source.
- Evidence: 2026-12-09: the fact-check of issue #019 corrected the description that one more score was argued from (PR #9; the score is unchanged). Ibai, Replay Value 58 and the "does not enter" reasoning: the review called the YouTube channel a daily archive of streams; YouTube shows about one edited video a week, and the stream replays are on a second channel.
- Evidence: 2026-12-11: the fact-check of issue #017 corrected facts that five more scores were argued from (PR #10; no score is changed). Dot CSV, Consistency 74: argued from "a reliable cadence"; the main channel posted three videos in 2025, and the regular uploads are on a second channel. Coffeezilla, Consistency 55: "eight videos in all of 2025" is true of the main channel; a second channel carries more. AI Explained, X-Factor 88 and Community 84: argued in part from "PhD-vetted" and from a readership claim that rests on the newsletter's own description. Ridddle, 38: the one documented video now carries a "fantasy" label in its title. Two Minute Papers, Consistency 85: the channel posts about twice a week, not weekly; the score is not weakened.
- Evidence: 2026-12-23: the Editor-in-Chief's pick is A. If the owner answers A, issue #023 needs a tracker line on the same day.

## Q-031 · How does a new Consistency score change the overall score in issue #022?
- Opened: 2026-12-23
- Seat: Editor-in-Chief
- Risk: medium
- A: One fixed rule for the five rescores of D-019 and D-036: every 7.5 Consistency points move the overall score by 1. Grandpa Amu starts from 84, not 82, to correct the mismatch with Wintergatan. The rule goes into the tracker line of the score list.
- B: The robot judges each overall score and prints its reason.
- Pick: A
- If silent: B happens. The robot's own judgement can then decide up to three Top 50 seats.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: the tracker says "recompute the overall" (line 932) and gives no rule. The rubric names only "High" and "Normal" weights (`.claude/skill/ctrlwatch-player-profile/SKILL.md:20-28`). Wintergatan (84) and Grandpa Amu (82) have the same Content Quality (90) and X-Factor (90); their other three axes add up to 225 and 227. The Editor-in-Chief's weights (30/30/13.3/13.3/13.3) are its own assumption; they give 87 for Simone Giertz and 84 for Wintergatan, as printed, and 84 for Grandpa Amu. The entry line of the Top 50 is 85. The robot runs for issue #022 on 2027-01-01.

## Q-032 · Which side moves: the trust legend, or the Now Loading intros of issues #018 to #020?
- Opened: 2026-12-23
- Seat: Standards Editor
- Risk: medium
- A: The legend. Its Now Loading line becomes: satire through #017, real news from #018, and items tagged IN-WORLD are still satire. Three files change (`scripts/inject-issue-trust.mjs`, `src/components/Footer.astro`, `src/pages/about.astro`), then `npm run inject:trust` rewrites the legend block in all 21 issues. No issue text changes.
- B: The intros. Three sentences change in #018 to #020. The legend still says "Satire" over real news in #018 to #021 and in each later issue.
- Pick: A
- If silent: Nothing changes on the live pages. The session may prepare A on a branch; the owner's merge is the approval.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: the intro of #018, #019 and #020 says "The facts are real" and that the legend confirms it (`public/issues/018/index.html:581`, `019:575`, `020:578`). #021 says "The facts are real and dated" (`021:576`). The legend says "NOW LOADING · RETRO ADS — Satire." (`scripts/inject-issue-trust.mjs:41`, `src/components/Footer.astro:69`). The Lead Architect found it; the Standards Editor confirmed it and gave the exact replacements (`docs/team/reports/2026-12-23.md`). It was first named in the report of 2026-12-07.

## Q-033 · Correct the outreach template so that it says only what happened?
- Opened: 2026-12-23
- Seat: Standards Editor
- Risk: medium
- A: Yes. In `.claude/agents/ctrlwatch-promoter.md` and in the marketing robot's cloud prompt: the words "fact-checked … before it goes live" are written only when the scorecard holds a fact-check of that issue dated before it went live; otherwise "read and approved by me". "Here's your review" is for scored channels, "Here's your feature" for Hidden Levels. The unsent copy in the #019 and #020 packs gets the same wording.
- B: No. The template stays.
- Pick: A
- If silent: The next outreach round repeats both faults. No unsent copy of #017 to #020 should be posted as written.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: "AI-drafted, then fact-checked and approved by me before it goes live" is in 11 messages of the #020 pack and 11 of the #019 pack. Issue #020 went live on 2026-10-01; its first fact-check on record is 2026-12-06. For #019 a smaller check ran before the merge, so the sentence is overstated there. The #017 and #018 packs say "human-edited, and the scores are mine"; `/about` says the first draft of every score is done by AI. Ten messages of #019 and #020 say "Here's your review" to Hidden Levels channels, which have no score. Five emails are recorded as sent; their text is not in the repo. Found by the Chief Marketing Officer, judged by the Standards Editor.

## Q-034 · Run the marketing robot for issue #021 now?
- Opened: 2026-12-23
- Seat: Chief Marketing Officer
- Risk: medium
- A: Yes, after Q-033 is answered. The owner presses Run on the marketing routine.
- B: Skip issue #021.
- Pick: A
- If silent: Issue #021 gets no outreach. Nobody could confirm that the run of 2027-01-03 picks it up.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: `marketing/` holds no pack for #021. The pack was due 2026-12-06, 3 days after the merge of 2026-12-03, and is 17 days late. The Ops Director's inference: the merge came after the robot's run of the 3rd. The owner was first told on 2026-12-07.
- Evidence: 2026-12-23: outreach has no recorded visit so far. GoatCounter holds two campaign tags since 2025-01-01: `daily` (1 visit) and `issue-019` (1 visit). No `ytdm_*` or `reddit_*` tag of the packs #017 to #020 has a visit. Those packs hold 43 creator messages; 5 sends are recorded.

## Q-035 · Send issue #021 to the newsletter subscribers, and one email with each later issue?
- Opened: 2026-12-23
- Seat: Product Director
- Risk: medium
- A: Yes. The session drafts the email and the owner presses Send in Buttondown. "Send the issue email" joins the checklist of `npm run ship:issue`.
- B: No. The words "One email per issue" come off the form and the banners.
- Pick: A
- If silent: Nothing is sent, and the promise stays on all 21 issues.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: the site promises "One email per issue" (`src/components/Footer.astro:13`). The public archive `https://buttondown.com/ctrlwatch/archive/` says that no email is published, and its RSS feed has 0 items; the Product Director and the Chief of Staff both read it. The form is live since 2026-07-03, and issues #018 to #021 came after it. An email kept out of the archive would not show: the Buttondown account settles it.

## Q-036 · Make `[MAGAZINE]` the default look for new visitors?
- Opened: 2026-12-23
- Seat: Art Director
- Risk: medium
- A: Yes, after its two faults are fixed and the pages are checked on a real phone. `[TERMINAL]` stays as a button. A reader who already chose a mode keeps it.
- B: No. Dark stays the default.
- Pick: A
- If silent: Dark stays.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: 0 of 3 pages match the 1989 checklist, and point 1 (light paper) is "no" on all three. `[MAGAZINE]` mode gives cream paper on every page type. It has two faults, read from the CSS and not seen on a screen: the axis scores of the Player Card turn dark on a dark card (`src/components/PlayerCard.astro:47,57`), and the injected link boxes in issues keep neon colours on cream. `PLATFORM_BRIEF.md` sets Terminal as the default. This mode gives the paper, not the loud colour of the reference.

## Q-037 · May the new look use pictures of YouTube videos?
- Opened: 2026-12-23
- Seat: Art Director
- Risk: medium
- A: No. The new look uses only our own pictures: Player Cards, painted covers, drawn art.
- B: Yes. A plan may use thumbnails or screenshots of videos, each with a credit.
- Pick: A
- If silent: No plan uses them.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: the brief `docs/team/briefs/look-and-feel.md` says that a thumbnail or a screenshot of a video is its maker's work, and that no plan may use one before the owner says yes. The reference magazine is about half pictures; issue #021 has 0 `<img` tags. The Art Director's first step needs no YouTube picture: each channel's Player Card goes into Player Profiles. The plan for the new look starts after this answer.

## Q-038 · Print a dated update on the hbomberguy lines now, or wait for issue #022?
- Opened: 2026-12-23
- Seat: Standards Editor
- Risk: low
- A: Now. The session reads the channel page again. Then one dated line goes after the correction line in `src/content/reviews/hbomberguy.md` and in issue #020: a new public video was posted on 19 December 2026, and the scores are looked at again in issue #022.
- B: Wait for the fact-check of the #022 PR, as D-036 says.
- Pick: A
- If silent: B. The lines stay out of date until after 2027-01-01.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: "December 2023" as the date of the newest public video stands in `public/issues/020/index.html` (lines 585, 868, 874) and in `src/content/reviews/hbomberguy.md` (lines 4, 49). The session read YouTube on 2026-12-23 and recorded a public upload dated 2026-12-19 (D-036; tracker line 928). The lines were true on 2026-12-06. The Consistency score of 52 is argued from them.

## Q-039 · Is the "Craft" edition of issue #004 part of the magazine?
- Opened: 2026-12-23
- Seat: Editor-in-Chief
- Risk: low
- A: Yes. It stays at its own address as #004C, and Q-020 leaves it alone.
- B: No. It is removed, and its interviews and reviews are marked as unpublished in the tracker.
- Pick: A
- If silent: It stays live while `src/lib/issue-url.mjs` calls it "never published". Answer A of Q-020 must not delete it.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: the tracker asks which version is canonical (lines 56 and 908-914, "DECISION REQUIRED"), and no notebook entry held the question. `public/issues/004/index.html` is the Spectacle edition. The Craft edition is `public/issues/004/ctrlwatch_issue_004_craft.html`. It is a different issue, not a second copy, and the tracker counts six Time Capsules and four reviews for it.

## Q-040 · Pick a painted hero for issue #021 now, and one for each issue from #022?
- Opened: 2026-12-23
- Seat: Art Director
- Risk: low
- A: Yes. The owner generates and picks the art with `scripts/lib/cover-art-recipe.md`.
- B: No. Covers stay type on black.
- Pick: A
- If silent: The home page keeps a box with the issue number in it.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: issues #019, #020 and #021 have no `hero` in `src/data/issues.js`. The newest painted cover is #018. The Art Director reports that its flash text runs out of two stars and one banner, because star text has a fixed size (`scripts/lib/cover-furniture.mjs:104-118`). Image generation may cost money; no figure is known.

## Q-041 · Do the five emailed contacts get a follow-up about the later corrections?
- Opened: 2026-12-23
- Seat: Chief Marketing Officer
- Risk: low
- A: No. The pages carry the corrections.
- B: One short note to each.
- Pick: A
- If silent: Nothing is sent.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: four emails are recorded for #019 and one for #020. Their text is not in the repo. The Standards Editor agrees with A, once the owner has read in the `editor@` mailbox what the five emails said.

## Q-042 · Change the Ops Director's agent file so that it counts and checks correctly?
- Opened: 2026-12-23
- Seat: Ops Director
- Risk: low
- A: Yes. It counts a month by the date an issue reached `main`. It looks for a key in `.env` by name and length, not only in the shell. The same `.env` check goes into the Product Director's file.
- B: No. The files stay.
- Pick: A
- If silent: The seat can raise the same false alarm again.
- Ask again: 2026-12-28
- Evidence: 2026-12-23: the seat reported "3 of 3 keys missing" on 2026-12-07, and the GoatCounter key was in `.env` the whole time (see Q-009). Its counting rule, the date of the ship commit, would show November 2026 as covered and September 2026 as empty; both are wrong. In this run the seat counted by the merge date and said so.

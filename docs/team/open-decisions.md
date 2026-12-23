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
- Evidence: 2026-12-23: D-039 stops new public copies of the tracker. The eight old tracker copies (`public/issues/014/` to `public/issues/021/`) stay online, and D-039 does not cover them. If the owner wants them gone, it is one more answer to this question.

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
- Evidence: 2026-12-23: the seat reported "3 of 3 keys missing" on 2026-12-07, and the GoatCounter key was in `.env` the whole time (see D-038, which was Q-009). Its counting rule, the date of the ship commit, would show November 2026 as covered and September 2026 as empty; both are wrong. In this run the seat counted by the merge date and said so.

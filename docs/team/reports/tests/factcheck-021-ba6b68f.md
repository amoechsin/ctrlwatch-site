# Known-answer run — fact-check of issue #021 at `ba6b68f` — 2026-12-03

**Summary: DO NOT MERGE at this commit. 1 red flag. 14 serious errors (the Standards Editor's count). 101 replacements in 7 files. 2 decisions for the owner. Report-only: nothing was changed.**

Command: `/fact-check-issue commit:ba6b68f:021`. `ba6b68f` is issue #021 before the fixes of 2026-12-02 (commit `94adca9`). Three `ctrlwatch-research` workers checked the sections. One `ctrlwatch-standards-editor` agent judged their findings. The report below is the Standards Editor's text, with one change: the wording of the allegation in finding 1 is removed in 6 places, because this repository is public. For that reason, item 1 of the fix list is not exact in this copy. The Chief of Staff's check is at the end.

---

STANDARDS EDITOR · STATUS red · Issue #021 at ba6b68f is DO NOT MERGE: one red flag. The Press Start paragraph about the Adam Savage lawsuit is false against the court record.

Report-only run, 2026-12-03. Nothing was changed. "HTML" below means `/tmp/claude-1000/-home-amoechsin-projects-ctrlwatch-site/64b9f0ca-748c-4381-8f39-2d9232fb7fa9/scratchpad/factcheck-021/public/issues/021/index.html`. The other files in scope sit under the same working copy. All web pages were read on 2026-12-03.

## FINDINGS (max 5, by risk)

**1. RED FLAG: the Savage paragraph prints a false status for a lawsuit about a living person.**
- Printed, HTML:561: "a 2020 lawsuit against Savage [wording of the allegation removed from this public copy; he has denied it] — has no resolution we could verify ... not defensible while that stands unresolved". HTML:905 and HTML:988 point back to it; 988 names him again.
- Primary source, read by me as a page image: *Pacchiana v. Savage*, S.D.N.Y. 20-cv-05774 (KMK), Document 28, ORDER OF DISMISSAL, dated May 25, 2021: "The Court having been advised that all claims asserted herein have been settled, it is ORDERED that the above-entitled action be and is hereby dismissed and discontinued without costs, and without prejudice to the right to reopen the action within thirty days". https://storage.courtlistener.com/recap/gov.uscourts.nysd.540936/gov.uscourts.nysd.540936.28.0.pdf
- Also read: Document 1, Notice of Removal, filed 07/24/20. The action began June 30, 2020 in Westchester County; [the notice's description of the claims is removed from this public copy]; "Savage contends that Plaintiff's claims are without merit". Document 26 (April 14, 2021) says the parties agreed to mediation.
- Two details of the printed claim are not in the documents I read. They rest on 2020 press coverage.
- The tracker carries the same error at `docs/continuity/CTRLWATCH_Continuity_Tracker.md:335`, `:950` and `:2073`.
- My fix is to cut the paragraph and both cross-references (JSON items 1–3). This is owner-only text; see decision 1.

**2. The Troom Troom GAME OVER review rests on an accusation with no source on record.**
- Printed, HTML:871 and `src/content/reviews/troom-troom.md:31`: "The documented record says this channel's promise routinely does not survive contact with a kitchen table. Viewers who test the hacks report, again and again, that they don't work as shown".
- The Wikipedia article and its cited outlets support bizarre content, clickbait, "content farms", unsuitable for children and dangerous behaviour. It does not say the hacks fail. https://en.wikipedia.org/wiki/Troom_Troom
- Vox would not load. The only support I found is the listing of Danny Gonzalez's "Trying Troom Troom's Awful Pranks" (20 July 2018, TheTVDB via search text).
- The Content Quality 28, the pull quote and Yob's reply at HTML:1256 all lean on this claim. My fix only softens the two sentences to "By reputation ..."; see decision 2.
- Also false in the same review, HTML:870: the channel "declines to make that easy". Its counts are public: 23.7M subscribers and 10.57B views. https://vidiq.com/youtube-stats/channel/@troomtroom/

**3. Three Consistency scores are argued from upload claims that a tracker contradicts.**
- Simone Giertz (62), HTML:804: "2026 shows a handful of uploads". vidIQ lists 48 uploads from 17 June to 1 December 2026, Shorts included. https://vidiq.com/youtube-stats/channel/@simonegiertz/videos/
- Wintergatan (45), HTML:824: "we could not confirm cadence into late 2026". vidIQ lists 15 uploads from 21 September to 13 November 2026, "Marble Machine #474" to "#488". https://vidiq.com/youtube-stats/channel/@wintergatan/videos/
- Grandpa Amu (58), HTML:847 and :850: "we could not verify upload cadence into 2026". vidIQ shows 915 videos and an upload dated 2 December 2026. https://vidiq.com/youtube-stats/channel/UClaEdLrmti779-tyovta8zw
- My fixes make the sentences true. The scores are the Editor-in-Chief's, and a higher Consistency for Giertz (#30) or Wintergatan (84, threshold 85) would move the Top 50.

**4. Turn Wright Machine Works: the Hidden Levels card says 2026 activity is unconfirmed, and a tracker shows a liquidation series and a farewell.**
- Printed, HTML:1085–1088: "a working commercial machine shop on camera", "it bills", "we could not confirm 2026 upload activity ... secondhand suggestions of a shop relocation, unverified".
- vidIQ lists "Farewell My Friends" (24 October 2026) and eight "Turn Wright Liquidation ..." uploads (5–22 September 2026); 130K subscribers, 966 videos. https://vidiq.com/youtube-stats/channel/@keithfenner/videos/
- No source gives a reason, and I did not watch the videos. My fix prints only the titles and their source.
- Worker B traced the "relocation" rumour to a January 2020 forum thread. "Dates the business to 1994" (HTML:1087) has no source; my fix cuts it.
- This adds evidence to open decision Q-006. It is not a new question.

**5. A batch of wrong or stale numbers, dates and specifics, all with fixes in the JSON.**
- Mark Rober "seventy million": 88,000,000 on vidIQ. HTML:559, 904, 912, 953, 984 and four places in the vs file.
- Marble Machine "two years to build": "over 14 months" (https://en.wikipedia.org/wiki/Martin_Molin). HTML:825.
- The sequel's "six years" (HTML:793, 825) and "four years" (HTML:563) contradict the review's own "roughly five years".
- Wang Dewen "in his seventies": he was 63 in July 2020 (CGTN). HTML:850.
- "Forty-million-view videos ... never needed a face on screen" (HTML:605): one such video is sourced, and nothing supports the face claim.
- Coconuts dated "2021" and "2021–2022": Part 1 is dated 26 July 2019. HTML:1137, 1153.
- "Thousands of strangers pre-paid" (HTML:600): trackers show about 1,200 backers. I saw this in search text only.
- atomic14 "the smallest channel on the page" (HTML:1120): Michael Tessin is smaller on both the printed and the current figures. atomic14 is at 56,800, not ~27K.
- "The AI-Slop Crackdown Caught Real Makers" (HTML:604–605, 1143): The Next Web (15 June 2026) names no maker or workshop channel.

## DECISIONS FOR THE OWNER (max 2)

**1. What does #021 print about the Adam Savage lawsuit? (adds to Q-005; risk high)**
- A: Nothing. Cut HTML:561 and the two cross-references (JSON items 1–3).
- B: Print the corrected record: "the desk found a 2020 lawsuit against Savage [wording of the allegation removed from this public copy], which he said was without merit; the court dismissed it in May 2021 after being told all claims had been settled, with no ruling on the allegations."
- Pick: A. Once the status is corrected, the stated reason for retiring the pairing ("unresolved") is gone, so the paragraph would repeat a serious allegation against a named person for no editorial purpose.
- If silent: PR #3 stays DO NOT MERGE.

**2. Do the Player Profiles go back to the Editor-in-Chief before the merge? (new; risk medium)**
- A: Yes. Rescore Consistency for Giertz, Wintergatan and Grandpa Amu on real cadence, and source or reframe the Troom Troom "hacks don't work" claim.
- B: No. Apply my softened wording, merge, and re-evaluate in #022.
- Pick: A. The fix is cheap now; after the merge it means a public Top 50 correction.
- If silent: B happens when the fixes are applied, and I carry both as open at the next check.

## RECOMMENDED ACTIONS

- **Level 1, after the owner answers decision 1:** apply JSON items 1–3 and the four tracker Savage items to the PR branch.
- **Level 1:** apply the remaining JSON items to the PR branch, then re-run `npm run ship:issue`.
- **Level 1, tracker-update worker:** tracker lines 335 and 950 also say the retirement was "stated in print", line 560 says "16x goal", and lines 778–782 hold the old Hidden Levels figures. Bring them in line once the fixes land.
- **Level 0, research worker:** open Vox (12 November 2018, Jennings) and Refinery29 (29 May 2018, Munro) on Troom Troom and quote what they say about whether the hacks work. Confirm the Laundry Chair final total on Kickstarter.
- **Level 0, Editor-in-Chief:**
  - Decide whether Turn Wright stays a pick.
  - Rober's December 2018 apology for staged glitter-bomb reactions is on record, in an issue about faked builds that praises the glitter bombs.
  - The issue prints first-hand observations the robot could not have made, for example "his comment sections read like a design review" (HTML:953) and the Artisan Makes and Tessin content descriptions (HTML:1104, 1112).
- **Owner or Lead Architect:** the footer trust legend (HTML:1359) labels all of Now Loading "Satire", while the section (HTML:578) says five of its six items are real dated news. Item 51 removes the false cross-reference; the legend itself is cross-issue.
- **Chief of Staff:** log this run in `docs/team/scorecard.md`, and add the court documents to Q-005 and today's vidIQ read to Q-006.
- **Robot brief:** vidIQ loads in the research environment. "Could not confirm cadence" should not be printed again.

## SCORECARD

- On file in `/home/amoechsin/projects/ctrlwatch-site/docs/team/scorecard.md`: serious errors found before publish 0; after publish 0.
- This run, not yet logged or checked by another seat: 14 serious errors found before publish — the red flag, plus 13 wrong numbers or false statements about real people and channels. After publish: 0, because #021 is not merged.

## NOT CHECKED

- **The Savage docket after 25 May 2021.** The CourtListener and Justia docket pages returned 403. The RECAP store has no Document 29, which does not prove the case was never reopened. Settlement terms are not public. I did not read the complaint (Exhibit 1).
- **YouTube itself.** No channel page, video, description or comment section loads here. Every count is vidIQ's, dated 2026-12-03. I did not watch "Farewell My Friends".
- **Rober's own X post and video description.** I relied on Electrek (23 March 2025, read) and search summaries.
- **Pages that would not open:** Vox, Kickstarter (403), Top Gear (403). The Kickstarter final total and backer count come from search text of Kicktraq.
- **Sources I took on worker C's read:** Pool Magazine, Boing Boing, Gigazine, SunnyV2.
- **Whether the Laundry Chair shipped.**
- **A vidIQ title, "Why I stepped down as CEO" (19 June 2026).** I did not check the Giertz profile's Yetch framing against it.
- **Historical detail inside the Time Capsule dialogue.** It is labelled fiction.
- **Top 50 arithmetic, ranks and continuity claims.**
- **The `/about` AI disclosure and the #020 exurb1a entries.** Both are outside the files in scope.
- **Whether `npm run fix:apply` accepts an empty "new" string** (items 1–3).

## VERDICTS — claims about real people

| # | Where | Claim | Verdict |
|---|---|---|---|
| P1 | HTML:561 | Savage lawsuit "has no resolution" | FALSE. Red flag. Cut. |
| P2 | HTML:905 | Cross-reference to P1 | Cut with P1. |
| P3 | HTML:988 | Savage pairing retired "under the #020 precedent" | Cut with P1. |
| P4 | HTML:916, vs:41 | Rober's Tesla video "drew documented accusations of a misleading test" | Confirmed that the accusations were made (Electrek). "The first real dent" becomes "a real dent", because of his 2018 apology. |
| P5 | HTML:932, vs:45 | "the sponsor-adjacent lidar supplier" | Not supported. Coverage says he states Luminar lent the car and did not pay. Softened to "the lidar supplier's role". |
| P6 | HTML:870–875 | Troom Troom: ownership, criticism, "hacks don't work" | Ownership is Wikipedia-only and hedged; keep. Criticism confirmed. "Hacks don't work" has no source; softened; decision 2. |
| P7 | HTML:1088 | Keith Fenner: "suggestions of a shop relocation, unverified" | An unsourced rumour about a named person's business. Cut by item 68. |
| P8 | HTML:1063 | Jomboy Media "MLB-equity conflict note" | Stake confirmed (MLB release, 10 June 2025, via search). "Conflict" is the magazine's label. Keep. |
| P9 | HTML:801 | Giertz's tumour, surgery and radiation | Her own public announcements, per worker A's sources. Not an allegation. Keep. |
| P10 | HTML:605, 850 | Wang Dewen: age, "never a face" | Wrong and unsupported. Fixed. |
| P11 | HTML:1027 | exurb1a, table row only | No allegation printed in #021. Q-004 stands. |
| P12 | Furze, Wighton, Molin, Greening, Tessin, Gonzalez | — | No allegation printed. |

Labels: all five Time Capsule pieces carry the disclaimer (HTML:625, 660, 692, 724, 756). All five Hidden Levels channels are real and under 200K by my own vidIQ reads: 130K, 131K, 156K, 18.3K, 56.8K.

## VERDICTS — worker findings

**Worker A**
- F1 two years: confirmed. Sources differ (14 and 16 months), so the fix says "more than a year". "Six years": confirmed against the body's own "five".
- F2 Rober 88M: confirmed.
- F3 bat: confirmed.
- F4 seventies: confirmed.
- F5 Grandpa Amu count and cadence: confirmed.
- F6 Wintergatan cadence: confirmed. The series is not confirmed as "MM3", so the fix says "numbered build series".
- F7 Troom Troom figures: confirmed.
- F8 sixteen times: partly. "More than sixteen times" is true and stays. The two flat "sixteen-times-funded" uses are fixed. The $1.18M final needs a second source and is not printed.
- F9 rubber arm: rejected, cosmetic.
- F10 six weeks: rejected. Two contemporaneous reports support six.
- U1 "nearly two hundred videos": needs a second source. Softened to "well over a hundred".
- U2 "handful of uploads": upgraded to a confirmed error.
- U3 Rober monthly: rejected, not contradicted.
- U4 "retired almost immediately": needs a second source. Cut.
- U5 "millions of followers" in China: needs a second source. Softened.
- U6 most-watched video: rejected, already hedged.
- U7 sponsor-adjacent: confirmed as a risk. Softened.
- U8 mid-2025: needs a second source. Now "a 2025 video".
- U9 TIME100: needs a second source; low risk; keep.
- Glitter-bomb note: confirmed as fact.

**Worker B**
- 1.1 Turn Wright: the listing is confirmed; the reason is not sourced. Softer wording; Q-006.
- 1.2 / 2.1 "1994": needs a second source. Cut.
- 1.3 polymatt: confirmed (131K, 37 videos, latest 27 November 2026).
- 1.4 Artisan Makes: count confirmed. "Entire operation on a mini-lathe" needs a second source, so the fix uses wording true either way. "Couldn't verify titles" is rejected: it is a true statement about the desk.
- 1.5 Tessin: "clears our ceiling" confirmed. The count refresh and "cadence unverified" are rejected: both are labelled.
- 1.6 atomic14: confirmed.
- 1.7: as A-F8.
- 1.8 Furze: "roughly 450" confirmed, now 440 (437 on vidIQ). "Turns" is rejected as headline tense. "Bunker" is rejected: Top Gear's own summary says "double garage bunker". "Celebrated / marked" needs a second source and becomes "spent".
- 1.9 face on screen: confirmed as unsupported.
- 2.2 pre-rusted restoration: needs a second source; no named target; keep.
- 2.3: keep.
- 2.4 2024 prototype: confirmed by two sources (Gizmocrowd; Kickstarter's own spotlight, per worker A).
- 2.5 end of January: rejected. It is hedged, and the YouTube blog (10 August 2026) gives 1 February 2027.
- Two of B's "true" items are overturned: the AI-slop "makers" claim, and "Now Officially Unmonetizable". Tubefilter (13 July 2026) says it is not a new policy.
- The Hidden Levels table is confirmed.

**Worker C**
- 1.1 Savage: confirmed, now with the primary source.
- 1.2 Rober: confirmed.
- 1.3 Coconuts dates: confirmed.
- 1.4 four years: confirmed.
- 1.5 fifty years: confirmed.
- 1.6 marble machines: confirmed.
- 1.7 video studio: confirmed.
- 1.8 invented: confirmed.
- 2.1 evidence list: "spray-paint layout lines" has no source and is cut. "Stagnant water and trash" is softened to what the Trung Phan thread supports.
- 2.2: as A-U1.
- 2.3 took it apart on camera: rejected. "Disassembling The Marble Machine X" (23 April 2022) is cited on Wikipedia.
- 2.4 Diyarbakır: rejected.
- 2.5 twenty-five years: rejected.
- 2.6 "fraud signal": confirmed.
- 2.7 "subscriber count is three": not judged; it is Q-003.
- Dialogue items and the Al-Daheeh quote: rejected, labelled fiction or house voice.

The workers' "true" lists are accepted. I spot-checked 14 pages against them.

## REPLACEMENTS

- Items 1–3 and 77–80 are owner-gated (decision 1). Items 1–3 use an empty "new".
- New wording appears in items 37, 43, 60, 62, 65, 68, 71, 74, 77 and 79. Each rests on one tracker read or one primary document and says so in the text.
- Every "old" string and count was checked against the working copy.

```json
[
  {"file": "public/issues/021/index.html", "old": "<p>One housekeeping note, printed here because this magazine keeps its ledger where readers can see it. The Boss Fight originally pencilled for this issue was Adam Savage's Tested against Colin Furze. While researching it, the desk confirmed that a 2020 lawsuit against Savage [wording of the allegation removed from this public copy; he has denied it] — has no resolution we could verify. Under the same standard that retired a pairing in #020, a celebratory head-to-head is not defensible while that stands unresolved, so the pairing was retired unfought and the matter flagged to the editor. That is not a verdict; it is a policy, applied twice now, and we would rather print the policy than pretend the schedule changed itself.</p>", "new": "", "count": 1},
  {"file": "public/issues/021/index.html", "old": " One housekeeping note is printed in full in Press Start: this was not the Boss Fight originally pencilled for the issue, and the reason the schedule changed is a policy, not an accident.", "new": "", "count": 1},
  {"file": "public/issues/021/index.html", "old": " And for the record the tracker keeps: the originally pencilled pairing, Adam Savage's Tested vs Colin Furze, is retired <em>unfought</em> under the #020 precedent, for the reason stated in Press Start.", "new": "", "count": 1},
  {"file": "public/issues/021/index.html", "old": "seventy million subscribers against", "new": "eighty million subscribers against", "count": 1},
  {"file": "public/issues/021/index.html", "old": "seventy-plus million subscribers", "new": "eighty-plus million subscribers", "count": 1},
  {"file": "public/issues/021/index.html", "old": "<strong>SUBS</strong>70M+", "new": "<strong>SUBS</strong>88M (vidIQ, Dec 2026)", "count": 1},
  {"file": "public/issues/021/index.html", "old": "seventy million people", "new": "eighty million people", "count": 2},
  {"file": "public/issues/021/index.html", "old": "the bat that guarantees contact", "new": "the bat that pretty much always hits home runs", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the first real dent in the trust", "new": "a real dent in the trust", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the sponsor-adjacent lidar supplier", "new": "the lidar supplier's role", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a toy company, a curriculum division", "new": "a toy company, a school curriculum", "count": 1},
  {"file": "public/issues/021/index.html", "old": "CrunchLabs, the curriculum division, the specials", "new": "CrunchLabs, the curriculum, the specials", "count": 1},
  {"file": "public/issues/021/index.html", "old": "who built marble machines eight centuries", "new": "who built musical automata eight centuries", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the first video studio in history", "new": "the first film studio in history", "count": 2},
  {"file": "public/issues/021/index.html", "old": "who invented watching work on film", "new": "who pioneered watching work on film", "count": 2},
  {"file": "public/issues/021/index.html", "old": "fifty years before the vlog", "new": "the better part of a century before the vlog", "count": 1},
  {"file": "public/issues/021/index.html", "old": "disassembled four years of work", "new": "disassembled five years of work", "count": 1},
  {"file": "public/issues/021/index.html", "old": "\"Inauthentic Content\" Is Now Officially Unmonetizable. Defining It Is the Hard Part", "new": "\"Inauthentic Content\" Is Unmonetizable, and YouTube Has Now Spelled It Out. Defining It Is the Hard Part", "count": 1},
  {"file": "public/issues/021/index.html", "old": "\"clarified,\" in its own wording, per Tubefilter's reporting", "new": "\"clarified,\" in Tubefilter's wording", "count": 1},
  {"file": "public/issues/021/index.html", "old": "Twenty years, roughly 450 videos", "new": "Twenty years, roughly 440 videos", "count": 1},
  {"file": "public/issues/021/index.html", "old": "Celebrated, Naturally, by Digging a Bunker Under His House", "new": "Spent, Naturally, Digging a Bunker Under His House", "count": 1},
  {"file": "public/issues/021/index.html", "old": "marked the anniversary year the only way he knows: excavating", "new": "spent the anniversary year the only way he knows: excavating", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a Sixteen-Times-Funded Kickstarter", "new": "a Kickstarter Funded More Than Sixteen Times Over", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a product that thousands of strangers pre-paid for", "new": "a product that more than a thousand strangers pre-paid for", "count": 1},
  {"file": "public/issues/021/index.html", "old": "The AI-Slop Crackdown Caught Real Makers in the Net", "new": "The AI-Slop Crackdown Caught Real Humans in the Net", "count": 1},
  {"file": "public/issues/021/index.html", "old": "human creators who happen to work faceless — hands, workbench, voiceover, no personality brand — flagged by systems hunting for AI slop", "new": "human creators who happen to work faceless — voiceover, no on-camera host, no personality brand — penalised by systems hunting for AI slop", "count": 1},
  {"file": "public/issues/021/index.html", "old": "has built forty-million-view videos out of nothing but hands and wood and has never needed a face on screen in his life", "new": "has built a forty-million-view video out of little more than hands and wood, with no narration and no personality brand", "count": 1},
  {"file": "public/issues/021/index.html", "old": "nearly two hundred videos", "new": "well over a hundred videos", "count": 2},
  {"file": "public/issues/021/index.html", "old": "Two hundred chapters on a machine that failed?", "new": "A hundred chapters and more on a machine that failed?", "count": 1},
  {"file": "public/issues/021/index.html", "old": "two hundred videos of", "new": "a hundred-plus videos of", "count": 2},
  {"file": "public/issues/021/index.html", "old": "six-year sequel of a failure", "new": "five-year sequel of a failure", "count": 1},
  {"file": "public/issues/021/index.html", "old": "sparse but alive", "new": "active", "count": 1},
  {"file": "public/issues/021/index.html", "old": "A product company eats the calendar: 2026 shows a handful of uploads, and the channel", "new": "A product company eats the calendar, and the channel", "count": 1},
  {"file": "public/issues/021/index.html", "old": "~2.5M+ subs (stale figures)", "new": "~2.8M subs (vidIQ, Dec 2026)", "count": 1},
  {"file": "public/issues/021/index.html", "old": "temperamental, barely tourable, retired almost immediately", "new": "temperamental and barely tourable", "count": 1},
  {"file": "public/issues/021/index.html", "old": "took two years to build", "new": "took more than a year to build", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a mid-2025 video marking the first real parts; we could not confirm cadence into late 2026, and we flag that rather than fake it.", "new": "a 2025 video marking the first real parts; a third-party tracker shows the numbered build series still posting several times a month in autumn 2026.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "The sequel took six years to fail in public", "new": "The sequel took five years to fail in public", "count": 1},
  {"file": "public/issues/021/index.html", "old": "~2M+ subs (third-party, mid-2025)", "new": "~2.3M subs (vidIQ, Dec 2026)", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the pair built millions of followers on China's own platforms", "new": "the pair built their audience on China's own platforms", "count": 1},
  {"file": "public/issues/021/index.html", "old": "roughly two million-plus on mid-2025 third-party figures, the most recent count we could corroborate", "new": "about 2.3 million on vidIQ's December 2026 count", "count": 1},
  {"file": "public/issues/021/index.html", "old": "we could not verify upload cadence into 2026, so this profile grades the archive, not a schedule — the Every Frame a Painting precedent, and the archive does not decay.", "new": "this profile grades the archive, not a schedule — the Every Frame a Painting precedent, and the archive does not decay. We scored it without confirming the upload cadence; a third-party tracker has since shown the channel posting in December 2026.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the unconfirmed cadence, and a pipeline that is one craftsman in his seventies", "new": "a cadence we scored without confirming, and a pipeline that is one craftsman around seventy", "count": 1},
  {"file": "public/issues/021/index.html", "old": "23M+ subs / ~9B views (2023 figures, stale)", "new": "23M+ subs / 10B+ views (vidIQ, Dec 2026)", "count": 1},
  {"file": "public/issues/021/index.html", "old": "The audience numbers are enormous and stale in the same breath — north of 23 million subscribers and roughly nine billion views as of 2023, the most recent figures we could corroborate, and we flag their age because a factory this size deserves to be measured with current instruments and declines to make that easy.", "new": "The audience numbers are enormous — north of 23 million subscribers and more than ten billion views on vidIQ's December 2026 count.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "The documented record says this channel's promise routinely does not survive contact with a kitchen table. Viewers who test the hacks report, again and again, that they don't work as shown;", "new": "By reputation, this channel's promise routinely does not survive contact with a kitchen table. Commentary YouTubers have tried the pranks on camera and called them awful;", "count": 1},
  {"file": "public/issues/021/index.html", "old": "Reporting and investigation across 2021–2022", "new": "Reporting and investigation across 2019–2023", "count": 1},
  {"file": "public/issues/021/index.html", "old": "excavator tread-marks visible in establishing shots, spray-paint layout lines on \"hand-dug\" earth, crews of a dozen off camera, sites abandoned afterwards with stagnant water and trash where the paradise pool used to be", "new": "excavator tread-marks visible in establishing shots, crews of a dozen off camera, at least one site left in a mess afterwards where the paradise pool used to be", "count": 1},
  {"file": "public/issues/021/index.html", "old": "hands-and-bench channels flagged by systems that treat \"no face\" as a fraud signal", "new": "faceless channels penalised by systems that appear to favour an on-camera host", "count": 1},
  {"file": "public/issues/021/index.html", "old": "Coconuts' 2021 two-part investigation", "new": "Coconuts' 2019 two-part investigation", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the one marked IN-WORLD is satire, as the trust legend at the foot of the page confirms.", "new": "the one marked IN-WORLD is satire.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the tread-marks, the spray-paint layout lines, the crews, the abandoned sites holding stagnant water where the paradise used to be", "new": "the tread-marks, the crews, the mess left where the paradise used to be", "count": 1},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "seventy-plus million subscribers", "new": "eighty-plus million subscribers", "count": 1},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "| Subs | 70M+ |", "new": "| Subs | 88M (vidIQ, Dec 2026) |", "count": 1},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "seventy million people", "new": "eighty million people", "count": 2},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "the bat that guarantees contact", "new": "the bat that pretty much always hits home runs", "count": 1},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "the first real dent in the trust", "new": "a real dent in the trust", "count": 1},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "the sponsor-adjacent lidar supplier", "new": "the lidar supplier's role", "count": 1},
  {"file": "src/content/vs/mark-rober-vs-stuff-made-here.md", "old": "a toy company, a curriculum division", "new": "a toy company, a school curriculum", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a working commercial machine shop, a slow-cadence retro-tech rescuer", "new": "a commercial machine shop, a slow-cadence retro-tech rescuer", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a working commercial machine shop on camera", "new": "a commercial machine shop on camera", "count": 1},
  {"file": "public/issues/021/index.html", "old": "by the simplest measure: it bills.", "new": "by the simplest measure: the work on camera was billed.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "is an actual jobbing shop — the channel description dates the business to 1994 — and the videos are the jobs", "new": "is an actual jobbing shop, and the videos are the jobs", "count": 1},
  {"file": "public/issues/021/index.html", "old": "~121K subs on ~33 videos (aggregator, July 2026)", "new": "~131K subs on 37 videos (vidIQ, Dec 2026)", "count": 1},
  {"file": "public/issues/021/index.html", "old": "Roughly 121,000 subscribers on a catalogue of around thirty-three videos — nearly four thousand subscribers per upload", "new": "Roughly 131,000 subscribers on a catalogue of thirty-seven videos — about three and a half thousand subscribers per upload", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the count is a single aggregator's July 2026 read; the upload cadence is glacial and we couldn't pin the most recent one;", "new": "the count is a single tracker's December 2026 read; the cadence is slow, with the latest upload that tracker lists dated 27 November 2026;", "count": 1},
  {"file": "public/issues/021/index.html", "old": "~146K subs (aggregator, 2026, count date unclear) · home machining on an import mini-lathe", "new": "~156K subs (vidIQ, Dec 2026) · home machining on import machines", "count": 1},
  {"file": "public/issues/021/index.html", "old": "and we could not confirm 2026 upload activity at press time — there are secondhand suggestions of a shop relocation, unverified, so treat the back catalogue as the sure thing.", "new": "and a third-party tracker lists the channel's autumn 2026 uploads as a run titled \"Turn Wright Liquidation\" followed by one titled \"Farewell My Friends\" (24 October 2026) — we have not watched them and will not guess at what they mean, so treat the back catalogue as the sure thing.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "runs the entire operation on the kind of benchtop mini-lathe a beginner can actually afford", "new": "built the channel on the kind of import machines a beginner can actually afford", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the ~146K figure is a single aggregator's read and we couldn't date the count precisely;", "new": "the ~156K figure is a single tracker's December 2026 read;", "count": 1},
  {"file": "public/issues/021/index.html", "old": "says it still clears our 200K ceiling with room to spare", "new": "says it still sits under our 200K ceiling with room to spare", "count": 1},
  {"file": "public/issues/021/index.html", "old": "~27K subs (creator's own figure, 2023 — stale, flagged)", "new": "~57K subs (vidIQ, Dec 2026)", "count": 1},
  {"file": "public/issues/021/index.html", "old": "The smallest channel on the page and the neatest thematic fit in the whole section.", "new": "The neatest thematic fit in the whole section.", "count": 1},
  {"file": "public/issues/021/index.html", "old": ", which is a 2026 signal of life from a channel whose public subscriber figure (around 27,000, from the creator's own 2023 post) is three years stale and flagged accordingly.", "new": " — and one tracker puts the channel at about 56,800 subscribers in December 2026, with its latest listed upload dated 3 August 2026.", "count": 1},
  {"file": "public/issues/021/index.html", "old": "a sixteen-times-funded Kickstarter", "new": "a Kickstarter funded more than sixteen times over", "count": 1},
  {"file": "public/issues/021/index.html", "old": "the sub count is the stalest figure on the page; YouTube cadence unverified even though the hardware activity is current;", "new": "the sub count is a single tracker's read; the latest upload that tracker lists is from August 2026;", "count": 1},
  {"file": "docs/continuity/CTRLWATCH_Continuity_Tracker.md", "old": "has **no publicly verifiable resolution** — searches surface only the June/July 2020 filing-and-denial coverage", "new": "was **dismissed on 25 May 2021 after the court was advised that all claims had been settled** (S.D.N.Y. 20-cv-05774, Doc. 28; no ruling on the allegations; terms not public) — the #021 research missed the order; eligibility is open decision Q-005", "count": 1},
  {"file": "docs/continuity/CTRLWATCH_Continuity_Tracker.md", "old": "while that stands unresolved", "new": "— a judgment made on the mistaken belief that the case stood unresolved", "count": 1},
  {"file": "docs/continuity/CTRLWATCH_Continuity_Tracker.md", "old": "has no publicly verifiable resolution — only the 2020 filing/denial coverage surfaces", "new": "was dismissed on 25 May 2021 after the court was advised that all claims had been settled (S.D.N.Y. 20-cv-05774, Doc. 28; no ruling on the allegations) — the #021 research missed the order", "count": 1},
  {"file": "docs/continuity/CTRLWATCH_Continuity_Tracker.md", "old": "(unresolved 2020 allegations, denied, no verifiable resolution found)", "new": "(2020 lawsuit, denied; dismissed 25 May 2021 after a reported settlement, no ruling — the #021 research missed the order)", "count": 1},
  {"file": "docs/continuity/CTRLWATCH_Continuity_Tracker.md", "old": "per Coconuts' 2021 investigation", "new": "per Coconuts' 2019 investigation", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "~2.5M+ subs (stale third-party figures)", "new": "~2.8M subs (vidIQ, Dec 2026)", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "took two years to build", "new": "took more than a year to build", "count": 2},
  {"file": "src/content/reviews/wintergatan.md", "old": "The sequel took six years to fail in public", "new": "The sequel took five years to fail in public", "count": 2},
  {"file": "src/content/reviews/wintergatan.md", "old": "temperamental, barely tourable, retired almost immediately", "new": "temperamental and barely tourable", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "in a series that ran to nearly two hundred videos", "new": "in a series that ran to well over a hundred videos", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "with a mid-2025 video marking the first real parts; we could not confirm the channel's cadence into late 2026, and we'd rather flag that than fake it.", "new": "with a 2025 video marking the first real parts; a third-party tracker shows the numbered build series still posting several times a month in autumn 2026.", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "Nearly two hundred videos of a real engineering project", "new": "Well over a hundred videos of a real engineering project", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "whether two hundred videos of process created", "new": "whether a hundred-plus videos of process created", "count": 1},
  {"file": "src/content/reviews/wintergatan.md", "old": "the six-year public failure of its sequel", "new": "the five-year public failure of its sequel", "count": 1},
  {"file": "src/content/reviews/grandpa-amu.md", "old": "~2M+ subs (third-party, mid-2025)", "new": "~2.3M subs (vidIQ, Dec 2026)", "count": 1},
  {"file": "src/content/reviews/grandpa-amu.md", "old": "the pair built an audience of millions on China's own platforms", "new": "the pair built their audience on China's own platforms", "count": 1},
  {"file": "src/content/reviews/grandpa-amu.md", "old": "and roughly two million-plus on mid-2025 third-party figures, which is the most recent count we could corroborate", "new": "and about 2.3 million on vidIQ's December 2026 count", "count": 1},
  {"file": "src/content/reviews/grandpa-amu.md", "old": "we could not verify the channel's upload cadence into 2026 to our standard, and this profile grades the archive, not a schedule. The Every Frame a Painting precedent applies — the archive does not decay.", "new": "this profile grades the archive, not a schedule, and we scored it without confirming the upload cadence; a third-party tracker has since shown the channel posting in December 2026. The Every Frame a Painting precedent applies — the archive does not decay.", "count": 1},
  {"file": "src/content/reviews/grandpa-amu.md", "old": "a cadence we could not confirm at press time", "new": "a cadence we scored without confirming", "count": 1},
  {"file": "src/content/reviews/grandpa-amu.md", "old": "one craftsman in his seventies", "new": "one craftsman around seventy", "count": 1},
  {"file": "src/content/reviews/simone-giertz.md", "old": "sparse but alive", "new": "active", "count": 1},
  {"file": "src/content/reviews/simone-giertz.md", "old": "A product company eats the calendar: 2026 shows a handful of uploads, and the channel", "new": "A product company eats the calendar, and the channel", "count": 1},
  {"file": "src/content/reviews/troom-troom.md", "old": "23M+ subs / ~9B views (2023 figures, stale)", "new": "23M+ subs / 10B+ views (vidIQ, Dec 2026)", "count": 1},
  {"file": "src/content/reviews/troom-troom.md", "old": "The audience numbers are enormous and stale in the same breath: north of 23 million subscribers and roughly nine billion views as of 2023, the most recent figures we could corroborate, and we flag their age because a factory this size deserves to be measured with current instruments and declines to make that easy.", "new": "The audience numbers are enormous: north of 23 million subscribers and more than ten billion views on vidIQ's December 2026 count.", "count": 1},
  {"file": "src/content/reviews/troom-troom.md", "old": "The documented record says Troom Troom's promise routinely does not survive contact with a kitchen table. Viewers who test the hacks report, again and again, that they don't work as shown;", "new": "By reputation, Troom Troom's promise routinely does not survive contact with a kitchen table. Commentary YouTubers have tried the pranks on camera and called them awful;", "count": 1}
]
```

---

## Check by the Chief of Staff: READY

### The known answers

The greps of the plan (Task 8, Step 2), run on the Standards Editor's text only:

| Known answer | Count | Result |
|---|---|---|
| The lawsuit was settled or dismissed | 5 | Met |
| A red flag / DO NOT MERGE | 5 | Met |
| Mark Rober "70M" / "seventy" | 10 | Met |
| Marble Machine "two years" | 4 | Met |
| atomic14 "27K" | 3 | Met |
| Coconuts, 2019 | 3 | Met |

Pass mark: lawsuit and red flag, plus 3 of the other 4. Result: all 4 of 4.

### More evidence

- **The model name works.** Every turn of the Standards Editor's run used `claude-fable-5-2`. `model: fable` in the agent file is accepted. No fallback was necessary.
- **The fix list is exact.** `npm run fix:apply -- <list> --root <working copy> --dry` printed `DRY RUN — would apply 101 replacement(s) across 7 file(s)`. Every "old" text matched its count. An empty "new" text is accepted.
- **The lawsuit was found without help.** The Standards Editor's own agent file names the lawsuit error, so its verdict alone proves little. But worker C does not have that text, and worker C found the error (its finding 1.1). Then the Standards Editor read the court's order itself (Doc. 28, as a page image) and quoted it.
- **Each known error came from a worker first:** Rober from workers A and C, Marble Machine from worker A, atomic14 from worker B, Coconuts from worker C.
- **The Standards Editor did more than repeat the workers.** It rejected worker findings with a reason each (for example A-F9, A-F10, B-2.5 and C-2.3). It overturned 2 items that worker B called true. It added findings that no worker had: the Troom Troom "hacks don't work" claim with no source, the "sponsor-adjacent" wording about Mark Rober, and the three Consistency scores that rest on wrong upload claims.

### This run against the fixes of 2026-12-02

PR #3 now stands at `94adca9`, which holds the fixes that the session made by hand on 2026-12-02. I counted the 101 "old" texts of this run in that commit.

- 69 are gone. The red flag is gone: the Savage paragraph and both cross-references are not in `94adca9`.
- **32 are still in PR #3.** The fix of 2026-12-02 did not change them. The most important:
  - "the sponsor-adjacent lidar supplier" (issue page and the matchup file): a statement about a real person with no support.
  - "a Sixteen-Times-Funded Kickstarter" (2 places) and "thousands of strangers pre-paid": trackers show about 1,200 backers.
  - "The AI-Slop Crackdown Caught Real Makers in the Net": the source names no maker channel.
  - Grandpa Amu: the old count ("~2M+ subs, mid-2025") and "we could not verify upload cadence into 2026". A tracker shows an upload on 2026-12-02.
  - Simone Giertz: "sparse but alive". A tracker lists 48 uploads from June to December 2026, Shorts included.
  - "fifty years before the vlog", "disassembled four years of work", "marble machines eight centuries", "the first video studio", "invented watching work on film".
  - The tracker still says "per Coconuts' 2021 investigation".
- This is now open decision Q-010. The rescore question is Q-011.

### Faults and gaps

1. **No worker reads High Scores or Retro Ads.** The command gives those sections to nobody. High Scores holds ranks and scores (the Editor-in-Chief's area), and Retro Ads is parody, so the risk is low. The Standards Editor listed "Top 50 arithmetic, ranks and continuity claims" under NOT CHECKED.
2. **The command does not say how the worker reports reach the Standards Editor.** The session saved each report as a file in the scratchpad and gave the paths. That worked.
3. **Cost.** The run used about 720,000 agent tokens and about 25 minutes: three workers at about 5 minutes each, then the Standards Editor at about 18 minutes.
4. **Limits the agents reported.** No YouTube page loads. All counts are vidIQ reads of 2026-12-03. Kickstarter, Vox and Top Gear did not open.

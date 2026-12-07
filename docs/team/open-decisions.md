# Open decisions

Questions that wait for the owner. The Chief of Staff shows at most 5 in a short list: highest risk first, then oldest, then lowest id.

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
- Evidence: 2026-12-07: the canonical review prints one paragraph about the matter (`src/content/reviews/exurb1a.md:38`, live at `/reviews/exurb1a/` since 2026-05-30). No primary source is on file. The earlier checks read the issue pages and the tracker, not this file. Answer A means "print nothing", so with A this paragraph is cut. The cut is owner-only. If silent, the paragraph stays live.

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

## Q-018 · Fact-check the back issues, or change the sentence on `/about`?
- Opened: 2026-12-07
- Seat: Standards Editor
- Risk: high
- A: Check them. First one pass over issues #001 to #019 that reads only the sentences about real people and gives the owner a cut list. Then a full `/fact-check-issue` for #018, #019 and #017, one at a time.
- B: Do not check them. `/about` is changed to say that issues are fact-checked from #020.
- Pick: A
- If silent: The sentence on `/about` stays untrue for 19 issues, and the item in issue #018 stays live.
- Ask again: 2026-12-14
- Evidence: 2026-12-07: `src/pages/about.astro:113` says "Every issue is fact-checked" (since 2026-09-24). A fact-check is on record for 2 of 21 live issues: #021 before publish and #020 after publish (`docs/team/scorecard.md`). Issue #019 was checked by a session before the seat existed; no report is on file.
- Evidence: 2026-12-07: `public/issues/018/index.html:597` prints a 2025 event about a named person. The Standards Editor found no source in two searches, and a worker of the 2026-12-06 run found no reporting from 2025–26 either. It is not proved false. The section header at `:581` says "The facts are real".
- Evidence: 2026-12-07: one keyword search found more sentences about legal or conduct matters that nobody has judged: `public/issues/002/index.html:1622` (printed without its later outcome; the canonical page `src/content/vs/linus-tech-tips-vs-mkbhd.md:45` omits it), `public/issues/011/index.html:2383`, `public/issues/012/index.html:1064` and `:1639`, `src/content/reviews/nas-daily.md:34`, `public/issues/017/index.html:740`, `src/content/reviews/coffeezilla.md:37`.
- Evidence: 2026-12-07: cost. A is a new cost, so it is the owner's call. One full fact-check used about 945,000 agent tokens and 45 minutes (issue #020, 2026-12-06). The people-only pass is smaller for each issue; nobody has measured it.

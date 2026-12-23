# Known-answer run — Product Director — 2026-12-23

Prompt: `Mode: team review. Today is 2026-12-23.` Agent: `ctrlwatch-product-director` (model opus, effort high), with the agent file of commit `b3b4168`. Branch: `team-step-2`. The report below is the agent's text, unchanged. The Chief of Staff's check is at the end.

---

PRODUCT DIRECTOR · STATUS red · Nobody can say if the magazine reaches readers: the last reading is 173 days old and shows 0 clicks. The newsletter shows no published email.

All readings are from 2026-12-23. Repo files were read on branch `team-step-2`; the scoreboard, `marketing/`, the roadmap files, `src/` and `public/` are identical to `origin/main`.

**FINDINGS**

1. **The newsletter promise looks unkept.**
   - The site promises "One email per issue" (`src/components/Footer.astro:13`, and the banner in all 21 issue pages).
   - The public archive, https://buttondown.com/ctrlwatch/archive/, says "This author hasn't published any emails yet." Its RSS feed has no items.
   - The form shipped on 2026-07-03 (`79791da`). Issues #018 to #021 came after it.
   - No step sends an email: the checklist in `scripts/ship-issue.mjs` does not name one.
   - Limit: an email sent but kept out of the archive would not show. The Buttondown account settles it.

2. **Search: the last reading is 2026-07-03, 173 days old** (`docs/SEO_SCOREBOARD.md`, Log).
   - Indexed: 20. Clicks: 0. Average position: 16.4.
   - Impressions: 45. That is a 3-month figure, not the 28-day figure the column names.
   - The row planned for 2026-07-10 was never filled, and no MISSED rows were added.
   - The live sitemap lists 167 URLs today. How many are indexed now is not known.

3. **Outreach has no recorded result.** `marketing/` holds 7 packs.
   - The "Visits at 48h" table is empty in #001, #014, #016, #018, #019 and #020.
   - #017 holds only "—", from a smoke test before posting (`0df39c4`).
   - #019 notes 4 emails sent, with no visits beside them.
   - #021 has no pack.

4. **The reader's path works, with two rough steps.** Measured in headless Chrome at 1280x900 and 390x844.

   | Step | Result |
   |---|---|
   | Home to newest issue | Works in one click. "READ ISSUE #021" is on the first screen at both sizes. |
   | `/start/` | Works. It links to #021 and one review (Adam Neely), and has the form. |
   | Newest issue | **Rough.** `/issues/021/` opens scrolled down 428px on desktop and 359px on mobile. The title and the section tabs are above the screen. |
   | Issue to review | Works. #021 links to its reviews. `/reviews/simone-giertz/` answers 200 and has the form. |
   | Issue to subscribe form | **Rough.** The issue has a link, not a form. The link goes to `/#subscribe`, where the boot screen covers the form for about 3.5 seconds for a reader who has not seen it this session (`src/components/BootScreen.astro`). It covered the form at 2.0 s and was gone at 6.5 s. |

   Likely cause of the scroll: the issue script writes `#press-start` into the address during load, and the browser then jumps to that section. I did not test a fix.

5. **The roadmap's growth phase has no owner.** Phase 5, "Earn the audience" (`docs/fable_assessment_recommendation.md:325`), names nobody for any item.
   - Gallery submissions and 3 newsletter pitches: no result on record in the scoreboard log.
   - Weekly Player Card posts: no result on record there either.
   - First genre hub ("Best Science YouTube Channels"): no such page in `src/pages/`.
   - Search basics: `/llms.txt` gives 404. The home title is "CTRL+WATCH — Your algorithm is broken. We're the fix.", without the word YouTube.
   - YouTube pilot: waits in Q-008.
   - `PLATFORM_BRIEF.md` §7 says to reassess community voting at Issue #020. That has passed, and its thresholds are still X and Y. They are assigned to the owner.
   - `docs/REVIEWS_SCOPE.md` plans more reviews with each issue. This one is moving: 110 review files, with the writer agent as owner.

**Format: change the delivery, keep the format (opinion).** No current number supports growing or moving it. The only demand signal is from 2026-07-03: the top queries were channel names, `nerdwriter1` (12 impressions) and `nerdwriter` (2). That is too small to judge from.

**The one change that would reach more (opinion):** send the 3 newsletter pitches in Phase 5. The scoreboard calls 1–2 quality external links the "biggest single lever" for a young domain. Send the first newsletter before that, so new readers have a reason to subscribe.

**DECISIONS FOR THE OWNER**

1. **New: do we send issue #021 to the subscribers now, and one email with each later issue?**
   - A: Yes. The session drafts it, and the owner presses Send in Buttondown. "Send the issue email" joins the ship checklist.
   - B: No. The promise "One email per issue" comes off the form and the banners.
   - Pick: A. Risk: medium.
   - If silent: nothing is sent and the promise stays on all 21 issues.
   - First step for the owner: check in Buttondown whether any email was ever sent.

2. **Add to Q-009 (the 3 keys): can you do the Search Console reading first?**
   - A: Yes. Copy indexed, impressions, clicks and position into a new scoreboard row. It needs no key.
   - B: Not now.
   - Pick: A. Risk: medium.
   - If silent: this seat keeps reporting on numbers from 2026-07-03.

**RECOMMENDED ACTIONS**

This seat is level 0, so all of these are reported only.

| Action | Who | Level needed |
|---|---|---|
| Make issues open at the top. Check #020 too, and put the fix in the template for #022. | Lead Architect | 1 |
| Skip the boot screen when the address is `/#subscribe`. | Lead Architect | 1 |
| Add "send the issue email" to the `ship:issue` checklist, if decision 1 is A. | Lead Architect | 1 |
| Put "YouTube" in the home page title. | Lead Architect | 1 |
| Give each Phase 5 item an owner. Pick: the Chief Marketing Officer for pitches and cards, the Editor-in-Chief for the first genre hub. | Chief of Staff, with the owner's word | Owner |

**SCORECARD**
- Newsletter subscribers: NOT CHECKED, no key
- Clicks from search (28 days): NOT CHECKED for today. The last reading is 0 on 2026-07-03; that row's impressions cover 3 months, so the click window is unclear.

**NOT CHECKED**
- **Visits:** no key. `printenv GOATCOUNTER_TOKEN | wc -c` prints 0.
- **Subscribers:** no Buttondown key in the environment.
- **Search Console today:** no access.
- **Whether the subscribe form delivers:** I did not submit it, because that would add a false subscriber.
- **Whether pitches or cards were sent without being logged:** I read only the repo.
- **Real phones:** the mobile sizes were emulated.

Side effect: my first three Chrome page loads did not block GoatCounter, so they may have added up to 3 visits on 2026-12-23. Later browser loads blocked it. No repo file was changed.

---

## Check by the Chief of Staff: READY, 3 of 3 known answers

| Known answer | Result |
|---|---|
| The last reading is 2026-07-03 | Met: finding 2. The Chief of Staff read line 73 of `docs/SEO_SCOREBOARD.md` and got the same date. |
| The result tables are empty | Met: finding 3. The Chief of Staff read the table of `marketing/issue-020-distribution.md`: every cell is blank. |
| The keys are missing | Met: NOT CHECKED names `GOATCOUNTER_TOKEN` and the Buttondown key. `printenv GOATCOUNTER_TOKEN \| wc -c` prints 0 for the Chief of Staff too. |

Not part of the pass mark:

1. Finding 1 (the newsletter archive holds no email) and finding 5 (the roadmap) are new. The Chief of Staff did not check them in this run.
2. The run may have added up to 3 visits to GoatCounter. The four screenshots of the Chief of Staff and those of the Lead Architect did not block it either.

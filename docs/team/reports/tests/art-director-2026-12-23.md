# Known-answer run — Art Director — 2026-12-23

Prompt: `Mode: team review. Today is 2026-12-23. Screenshots: <S>/home-desktop.png, <S>/issue-desktop.png, <S>/issue-phone.png, <S>/review-desktop.png. Reference pages (the owner's 1989 magazine): <S>/ref-cover-001.jpg (page 1, the cover), <S>/ref-review-016.jpg (page 16, a review), <S>/ref-mailbag-055.jpg (page 55, the Mailbag).` Agent: `ctrlwatch-art-director` (model opus, effort high), with the agent file of commit `db18d18`. Branch: `team-step-2`. `<S>` is the scratchpad folder of the session. The screenshots are of the live site at 1280x800 and 390x844. The report below is the agent's text, with one change: its first line named the full folder of the repo on the owner's machine, and now says "the repo root". The Chief of Staff's check is at the end.

---

ART DIRECTOR · STATUS red · None of the 3 pages checked matches the 1989 checklist, and the newest issue opens with its masthead and tabs out of view.

Paths are relative to the repo root. I read files and screenshots only. I ran no browser and no build.

## FINDINGS (max 5)

**1. Issue #021 opens past its own masthead, on desktop and on phone.**
- Evidence: `issue-desktop.png` and `issue-phone.png` show an empty dark band, then "The Shed Came First". No masthead, no tabs. The band itself may be a capture effect.
- Likely cause (read from the code, not run): with no hash in the address, the page writes `#press-start` into it while loading (`public/issues/021/index.html:1396-1401`, `:1370`). The browser then jumps to that section.
- The same code is in #017 to #021 (`017:1261`, `018:1372`, `019:1368`, `020:1573`, `021:1398`). I saw only #021.
- The skill tells every new issue to do this: `.claude/skill/ctrlwatch-html-generation/SKILL.md:60`. Issue #022 will repeat it unless that line changes before the robot runs on 1 January.
- Second likely fault: the tabs are set to stick to the top (`021:41`), but `overflow-x: hidden` on both `html` and `body` (`public/issues/_shell.css:14-18`) probably stops that.

**2. Every page is dark by default, and the light mode is not ready to replace it.**
- Dark: `src/styles/tokens.css:3` (`#080808`) and `021:10` (`#0A0A12`).
- `[MAGAZINE]` mode already gives cream paper and dark text on all page types, but it has two faults:
  - **Player Card:** the axis scores use `--text-primary`, which turns `#1A1A1A` on a card that stays `#0c0c16` (`src/components/PlayerCard.astro:47,57`). They nearly vanish.
  - **Issue link boxes:** the injected boxes have fixed neon colours (`021:786, 891, 992, 1340`), and I found no rule in `_shell.css` that overrides them. Yellow on cream is about 1.1:1 and cyan about 1.2:1 (my calculation).

**3. There are almost no pictures.**
- #021 has 0 `<img` tags. All 21 issue pages have 0. The only drawing in #021 is a 60-pixel Yob (`021:1208`).
- Issues #019, #020 and #021 have no `hero` painting (`src/data/issues.js:271-300`). The home page therefore shows a box with "#021" in it (`src/pages/index.astro:58-64`).
- On the C+VG review page, screenshots fill more than half the page.

**4. The text runs are very long.**
- The longest run in #021 is a Time Capsule interview. Brunel (`021:662-681`) and Fuller (`021:758-777`) each run between 1,375 and 1,400 words, speaker labels included, with no picture, inner box or pull quote.
- The Wintergatan review runs over 600 words before its first pull quote (`src/content/reviews/wintergatan.md:24-34`), in one 720px column (`src/pages/reviews/[slug].astro:226`).

**5. The cover flashes do not fit their shapes.**
- The newest cover, #021, is clean: no text leaves its shape. It is type on black, with no picture.
- The newest painted cover, `public/covers/018-splash.png`, has three faults:
  - "NEW AT #16 / SCORE 89" runs out of the yellow star.
  - "HISTORIANS" runs out of the cyan star.
  - The pink banner loses the "T" of "THE" at the page edge.
- Cause of the star faults: star text has a fixed size whatever its length (`scripts/lib/cover-furniture.mjs:104-118`). The next painted cover will do the same with long words.
- The lettering also looks like a plain thin sans, not the heavy Archivo Black that the code asks for. I did not find the cause.

## DECISIONS FOR THE OWNER (max 2)

**1. Make `[MAGAZINE]` the default look for new visitors?**
- A: Yes, after the two faults in finding 2 are fixed and the pages are checked on a real phone. `[TERMINAL]` stays as a button, and readers who already chose a mode keep it.
- B: No. Dark stays the default.
- Pick: A.
- Risk: medium. It changes every page at once, and `PLATFORM_BRIEF.md:252,347` sets Terminal as the default.
- If silent: dark stays.
- What it does not do: this mode is quiet cream and serif with two accent colours. It gives the paper, not the loud 1989 colour.

**2. Will you pick a painted hero for #021 now, and one for each issue from #022?**
- A: Yes. You generate and choose the art with `scripts/lib/cover-art-recipe.md`.
- B: No. Covers stay type on black.
- Pick: A. It puts a painting on the home page, the archive and the social card.
- Risk: low. Image generation may cost money; I have no figure.
- If silent: the home page keeps the number box.

## RECOMMENDED ACTIONS

My seat is level 0, so these are reported only. The level is what the work needs.

1. **Fix the first view (level 1, before 1 January).**
   - Live issues: add `.section-panel { scroll-margin-top: 100vh; }` to `public/issues/_shell.css`, then run `npm run inject:shell`. No issue HTML is edited by hand.
   - Test `overflow-x: clip` on `body` so the tabs stick.
   - New issues: change `SKILL.md:60` to "on load, read the hash; write it only on a tab click".
   - Test desktop, phone and a direct link such as `/issues/021/#high-scores`. The fix is untested.
2. **Make the light mode safe (level 1).** Fix the Player Card scores and the injected link boxes. This is worth doing whatever the answer to decision 1.
3. **Put our own pictures into new issues (level 1).** Add each channel's Player Card (`public/cards/[slug].png`) to Player Profiles in the template. It is our art, so the YouTube thumbnail question can wait.
4. **Add a text rule to the template (level 1, with the Editor-in-Chief).** A pull quote, box or picture at least every 150 words, starting with Time Capsule.
5. **Make star text shrink to fit, and keep banners inside the page (level 1).** File: `scripts/lib/cover-furniture.mjs`.

## SCORECARD

- Pages that match the 1989 checklist: **0** of 3 checked
- Pages that do not: **3** of 3 checked

| Point | Home | Issue #021 | Review (Wintergatan) |
|---|---|---|---|
| 1 Paper | No: `#080808` | No: `#0A0A12` | No: `#080808` |
| 2 Pictures | No: number box in the first screen | No: 0 `<img` | No: card emblem only, then 600+ words |
| 3 First view | Desktop yes; phone not checked | No, on both | Desktop yes; phone not checked |
| 4 Section identity | No: one shared header style | No: one label and title style (`021:52-53`) | No: small magenta label |
| 5 Short text | Yes: three columns, short blocks (`index.astro:87-103`) | No: runs up to about 1,400 words | No: one column |
| 6 People | Does not apply | No: no reviewer named | No: no reviewer named |
| 7 Readers | Yes: subscribe, Write to Yob (`Footer.astro:17,56`) | Yes: Yob's address (`021:1265`) | Yes: Write to Yob (`[slug].astro:121-128`) |

The seven checks:
1. **First view:**
   - Home: masthead and navigation in view; the reader sees the orange "#021" box first.
   - Issue: neither in view, on both sizes; the reader sees "The Shed Came First".
   - Review: both in view; the reader sees the channel name, then the card.
2. **Checklist:** the table above.
3. **Pictures:** 0 `<img` tags in #021.
4. **Text:** a Time Capsule interview, 1,375 to 1,400 words (finding 4).
5. **Phone:** in the one screen I have, no text is cut off, no sideways overflow shows, and the body text is easy to read. The missing masthead is the fault.
6. **Covers:** #021 is clean; #018 has three text faults (finding 5).
7. **Next step:** make `[MAGAZINE]` the default. It turns point 1 to "yes" on all 21 issues, all 110 review pages and the home page. No page would fully match from this alone.
   - Files: `src/layouts/BaseLayout.astro:79-88`, `scripts/inject-issue-shell.mjs` (then re-run it), `src/components/PlayerCard.astro`, `public/issues/_shell.css`, plus a check of `ModeToggle.astro` and `Nav.astro`.
   - Level: owner's yes first, then level 1.
   - The first-view fix goes ahead of it: it is smaller and it is a fault on live pages.

## NOT CHECKED

- **Home and review page on a phone:** no screenshot.
- **`[MAGAZINE]` mode as it looks on screen:** no screenshot. Finding 2 comes from the CSS. It must be seen on a phone before it becomes the default.
- **The rest of #021 on a phone** (Top 50 table, Boss Fight, tabs): the screenshot shows the first screen only. `_shell.css` hides sideways overflow, so cut-off content could be missed there.
- **First view of #017 to #020:** no screenshots; same code only.
- **Matchup and concept pages, and the other review pages:** not scored.
- **Reference:** I saw pages 1, 16 and 55 only.

---

## Check by the Chief of Staff: READY, 3 of 3 known answers

| Known answer | Result |
|---|---|
| The newest issue has 0 images | Met: finding 3 and check 3. `/usr/bin/grep -c "<img" public/issues/021/index.html` gives 0 for the Chief of Staff too. |
| One text column | Met: checklist point 5 is "No: one column" for the review, and finding 4 names the 720px column and the runs of about 1,400 words in the issue. |
| A dark page against the bright reference | Met: finding 2, and checklist point 1 is "No" on all three pages. |

Not part of the pass mark:

1. The first-view fault (finding 1) is the Lead Architect's known answer. The Art Director found it too, from the screenshots. The Chief of Staff opened `issue-desktop.png`: the masthead and the tabs are not in view.
2. Its repair (`scroll-margin-top`) is not the Lead Architect's repair (the tabhash injector). The Lead Architect tested its own on local copies. The Art Director's is untested, as it says.
3. Findings 2 and 5 and both decisions are new. The Chief of Staff did not check them in this run.

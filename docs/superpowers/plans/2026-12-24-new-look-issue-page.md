# New Look, Piece 1 (the Issue Page) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the tools, the style file, the script, the skeleton, the gate checks and the sample page of the "Loud 1989" look, so that an issue with `look: '89'` ships in the new look and no old issue changes.

**Architecture:** An issue stays one HTML file under `public/issues/NNN/`. A new-look issue has `<html data-look="89">` and no style code of its own: the look is one shared style file (`public/issues/_look89.css`) and one shared script (`public/issues/_look89.js`). A new tool, `npm run inject:look`, fills the review blocks and the fight block from the content files, so the short text in the issue and the full text on the canonical page are one text. The injectors of today branch on the look; the gate (`npm run verify`) gets ten checks, L1 to L10.

**Tech Stack:** Node 24 ESM scripts (`.mjs`), `node --test`, `gray-matter`, `sharp`, `@astrojs/markdown-remark` 6.3.10, plain CSS and plain browser JavaScript. No new framework.

**Spec:** `docs/superpowers/specs/2026-12-24-new-look-design.md` (approved by the owner on 2026-12-24). Read it before you start. Section numbers in this plan ("design 7.4") point at it.

**Visual reference:** `docs/superpowers/specs/assets/2026-12-24-new-look-mockup.html`, the mockup the owner approved. Open it in a browser as a file. It has buttons for Phone and Dark.

## Global Constraints

Every task must obey these. Values are copied from the spec.

- **Branch:** work on `design/new-look-1989`. **No push, no PR and no merge without the owner's word.** The owner merges; the session never does.
- **Stage files by name.** Never `git add .` and never `git add -A`. The untracked folder `.drafts-018/` stays untracked.
- **Commit messages** end with the attribution line of the session that makes the commit. In this plan it is written as `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- **The repo is public.** No path inside a home folder, and no allegation about a real person, goes into a committed file.
- **Old issues do not change.** No task edits `public/issues/001/` to `public/issues/021/`. After every injector change, `git status --short public/issues/` must show no file of an old issue.
- **This plan does not touch the rules.** No change to any `SKILL.md`, to `CLAUDE.md`, to `PLATFORM_BRIEF.md`, to `docs/team/`, or to a file in `.claude/agents/`. Those belong to PR 2 (design 7.8). The skeleton is a new file beside `SKILL.md`; `SKILL.md` does not name it yet, so the robot run of 2027-01-01 does not use it.
- **Pictures (D-045):** only the magazine's own pictures: Player Cards, painted covers, drawn art. No YouTube thumbnail and no screenshot of a video.
- **Facts:** the sample page and the test fixtures use only text that issue #021 already prints. No new sentence about a real person or channel.
- **Names that are fixed:** the mark `data-look="89"` on `<html>`; the field `look: '89'` in `src/data/issues.js`; the tool `npm run inject:look`; the fences `ctrlwatch:profile`, `ctrlwatch:fight`, `ctrlwatch:cover`; the cut mark `<!-- more -->`; the mode marker `cw-mode-v7`; the storage key `ctrlwatch_mode` with the values `print` and `terminal`; the dark class `html.mode-terminal`.
- **Numbers that are fixed:** a short review or fight text is 200 to 300 words by the writing rule, and the gate accepts 120 to 320. The gate fails a run of text above 200 words. In Press Start, Now Loading, Time Capsule, Hidden Levels, Cheat Codes and Game Over, the writing rule is a picture about every 250 words, and the gate fails a run above 350 words with no picture. Body text is 16px (16.5px on a phone). No text is smaller than 11.5px. The phone rules start at 720px and below.
- **Colours (design 4.1):**

  | Token | Paper | Dark |
  |---|---|---|
  | `--paper` | `#FBF8EF` | `#0A0A12` |
  | `--ink` | `#131313` | `#E6E6EE` |
  | `--panel` | `#FFFFFF` | `#171724` |
  | `--block` | `#131313` | `#000000` |
  | `--red` | `#E5252A` | `#FF5A36` |
  | `--blue` | `#1397DD` | `#00D8F0` |
  | `--pink` | `#FF2D8E` | `#FF3DB4` |
  | `--yellow` | `#FFD400` | `#FFE600` |
  | `--green` | `#19B24B` | `#39FF14` |
  | `--shadow` | `#131313` | `#3D3D5C` |

- **Fonts (design 4.2):** Archivo Black with the fallback `Impact, 'Arial Black', sans-serif`; Jost with the fallback `Futura, system-ui, sans-serif`.
- **The look has** no animation, no glow, no scanlines, no rounded "app" cards.
- **Shell:** the owner's shell is zsh with aliases on `rm`, `cp`, `ls`, `cat` and `grep`. In a command, use `/bin/rm -f`, `/bin/cp -f`, `/bin/ls`, `/bin/cat`, `/usr/bin/grep`, and put quotes round a glob.

## Scope

This plan is **PR 1** of design section 11: sections 7.1 to 7.7. It can merge at any time, because it does not touch an old issue or the robot.

**Not in this plan:** PR 2 (design 7.8, the rules for the robot: the three `SKILL.md` files, `CLAUDE.md`, `PLATFORM_BRIEF.md`, the look-and-feel brief, the robot's cloud prompt). PR 2 gets its own plan after this one is built, because its text names the final skeleton, and because it must not merge before the robot opens the PR of #022 on 2027-01-01. It must merge before 2027-02-01.

## How this plan was made

All the code in this plan was written and run in a private copy of the repo at commit `1155c21` before the plan was written. In that copy: `node --test` gave 211 tests, 211 pass (231 after the three sets of repairs below, 242 after the owner's two answers and the fourth score, 246 after the owner's answer on the phone limit and the fifth score, and 248 after the owner's answer on the chart and the sixth score); `npm run verify` passed; `npm run build` passed; after all the injectors ran, no file of an old issue changed. The sample page was looked at in headless Chrome at 1280×800 and 390×844, in paper and in dark.

Then the plan was replayed in a second fresh copy, task by task, in the order below: each test failed before its code and passed after it, with the counts this plan gives.

**Three repairs from the first build (2026-12-24).** The phone screenshots of the built sample page showed three faults. Each is repaired in the code of this plan, with a test:

1. A Player Card covered the first line of the facts list. The cause: the rule `.page figure` had more weight than the rule `.card`, so the card lost its margin. Rules for a bare tag are now written with `:where()` (decision 15).
2. A long name of one word broke in the middle ("WINTERG / ATAN"). The name now carries the length of its longest word, and the style file makes the letters fit (decision 14).
3. The title of a parody ad ran under the "PARODY AD" label and under its tagline. The cause was the same as in repair 1 (`.ad p` beat `.tagline`), plus too little room above the title on a phone.

**Repairs after the Art Director's first score (2026-12-24).** The Art Director scored the first sample page. Five points matched; "Pictures" and "Short text" were "partly". The faults below were confirmed by a picture or by a measurement in the browser. Each is repaired in the code of this plan, with a test where a test can know:

1. A long word went off a phone screen: "FABRICATION" in a headline, "BUCKMINSTER" in the name above an interview. The page script now writes the length of the longest word on the tag, and the style file makes the letters fit (decision 16).
2. A link to a section hid the masthead. The page now stays at the top (decision 17). On a phone the tab of the open section was off the screen; the tab bar now scrolls to it.
3. The letters ā ē ī ō ū were drawn in a wrong shape, because Jost does not have them. A font of the reader's device now draws those letters only (decision 18).
4. Three colour pairs were below 4.5:1: the small line on the Press Start sticker, the label on a low star, and Yob's label in a review. A test now computes ten colour pairs in both looks.
5. The gate counted a speaker tag as a break, so an interview of any length passed the break rule. A speaker tag is not a break now (decision 19).
6. Small style faults: a number circle and the "YOB'S PICK" badge were cut at a column break; a price went out of its burst on a phone; three sticker words touched the edge of their block; the subscribe button showed two arrows on a phone; on a very small phone (320px) the verdict stamp went off the screen.
7. The sample page had runs of text up to 190 words, long section intros and an empty cover slot. It now follows the 150-word rule and shows each part of the design (decisions 11 and 20).

**Repairs after the Art Director's second score (2026-12-24).** The second score was the same: five points matched; "Pictures" and "Short text" were "partly". It listed more faults. Each fault below was confirmed by a picture, and is repaired in the code of this plan, with a test where a test can know:

1. A tile in "In this issue" had a white label on yellow, green or pink. The cause: a tile took its section colour from the section it links to, and its label colour from Press Start, where it stands. Each colour rule now sets both colours.
2. A mark and its text had no space between them ("★Jump-Cut", "▲Stand-in"). In CSS a space after an escape ends the escape. Yob's sign-off stood against the last word of a reply.
3. On a phone a 6px shadow and the full-size dots filled the small letters of a long review name, and the shadow filled an ad title. Below 50px a name now gets a smaller shadow and smaller dots; an ad title gets a 3px shadow on a phone.
4. The rest of a long intro stood against the first box of its section.
5. The "On the screen" box and a pull quote showed the same sentence, so it was on the page three times. Some pull quotes stood right above their own sentence. The sample builder now takes a quote from the second good sentence of the text below it, or from the text around it, and uses each quote one time.
6. The fight had a run of 173 words. The fight fixture now carries the pull quote that issue #021 prints in its Boss Fight section.
7. The last Now Loading item filled the full row with one column of text. A wide item now sets its text in columns (decision 21). The number box sits in the vertical middle of its row.

Three points were not repaired then, because the cause was the design. They went to the owner (Task 12 Step 4):

- **Pictures.** A long text section showed a picture only at its top. The design had no picture part for the inside of such a section.
- **Letters and ads in one column on a desktop.** That is the layout of the design and of the mockup.
- **One paragraph of 165 words in a review.** The words come from a content file of #021, written before the rule. The gate limit is 200.

**After the owner's two answers (2026-12-24).** The owner chose "add a small drawn picture part" and "keep letters and ads in one column, and write this exception in the brief". The code of this plan holds both:

1. A new part, the drawn sign (decision 22): `<figure class="spot sign-NAME">`. Each Now Loading item, each Hidden Levels entry and each Game Over trend shows one. Press Start, Cheat Codes and each interview show one about every 250 words. The style file has 17 new drawings, so 23 signs in all. The gate has a tenth check, L10.
2. The one column of letters and ads is an exception in point 5 of `docs/team/briefs/look-and-feel.md`. That file is not part of this plan; the session wrote the sentence on `main` with the decision D-049. No code changes for it.
3. The pull quote of a review or a fight goes where it leaves the shortest long run of text (decision 23). The copy of the Grandpa Amu review for the sample has its paragraph of 165 words cut in two at the end of a sentence (decision 24). The longest run of that review went from 165 words to 155.

**Repairs after the Art Director's fourth score (2026-12-24).** The fourth score: six points matched, and "Short text" was one of them. "Pictures" was "partly". Each fault below was confirmed by a picture or by a measurement, and is repaired in the code of this plan, with a test where a test can know:

1. An interview had about three screens with no picture after its frame. Time Capsule is now in the picture rule: an interview shows a drawn sign about every 250 words, and L10 checks six sections (decision 22).
2. One Hidden Levels entry had 316 words and one sign. An entry above 250 words now gets a second sign.
3. Five cards in two columns left a hole as high as one card. With an odd number of cards, the last card is now as wide as the page (decision 25).
4. On a phone a long word in a headline ("FABRICATION") had small letters and a 3px shadow that filled them. The shadow of a headline now gets smaller with the letters.
5. The shadow of the sign of a Now Loading item touched the headline below it. The headline now starts 6px lower.

Measured on the sample page after these repairs, in the six sections of the picture rule: the longest stretch with no picture is about 1.2 screens on a desktop (1280×800) and about 1.5 screens on a phone (390×844).

**After the owner's answer on the phone limit (2026-12-24, D-050).** The owner's answer: on a phone, a new-look issue shows no more than about one and a half screens with no picture; the rule for a desktop stays. The measurement above was for six sections only. A second measurement of all eleven sections, on full-length phone pictures, found two places above the limit: the notes below the chart in High Scores (1.8 screens) and Yob's Save Point (four stretches, up to 1.9 screens: a reply of Yob is a narrow column, so 250 words are more than two screens there). Both are repaired in the code of this plan (decision 26): the picture rule and L10 now cover eight sections. After the repair the longest stretch on a phone is 1.55 screens (Player Profiles: from the card to the score box) and 1.51 (one Hidden Levels entry); High Scores is at 0.9 and Yob's Save Point at 1.3.

**Repairs after the Art Director's fifth score (2026-12-25).** The fifth score, on full-length phone pictures: six points match. "Pictures" was "partly", now because of a desktop: the end of Press Start had 1.2 screens with no picture. On a phone the rule of D-050 is met, if the ranking chart counts as a picture. Three faults are repaired in the code of this plan (decision 27):

1. Press Start ends with the sign-off and the tiles, which show no picture. Its last paragraph now gets a sign when the text below the last sign is above about 150 words.
2. A pull quote that came right after a sign started beside it: the quote got narrow, or its box covered the foot of the sign (two interviews and the notice of Yob, on a desktop). A pull quote now starts below a sign.
3. In Hidden Levels the wide last card touched the card above it. The gap above the wide card is now its own margin.

Measured after these repairs: on a desktop the longest stretch with no picture is 1.08 screens (Now Loading) and 1.05 (Hidden Levels); Press Start is at 0.8. On a phone nothing changed: 1.55 at most. No sign is covered or squeezed by a quote, on a desktop and on a phone. One fault stays: in Hidden Levels the right column ends about half a screen above the wide card, because a card does not split.

**After the owner's answer on the chart (2026-12-25, D-051), and the sixth score.** The owner answered: a score graphic counts as a picture. Point 2 of the brief now lists what counts: a Player Card, a painted cover, a sticker, a drawn sign, Yob, and a score graphic (the ranking chart, the round bars of a Boss Fight, a score box). The Art Director then scored the page a sixth time, on new full-length pictures of all eleven sections. Six points matched. "Pictures" was "partly" for one reason: the list names no price star, so Retro Ads showed no listed picture below its sticker, for about 5.9 phone screens. The measure of the earlier rounds had counted the price stars.

The repair is in the code of this plan (decision 28): each parody ad shows one drawn sign before its text, and gate check L10 fails an ad that shows no picture. The Art Director looked at the ads again and scored all seven points "matches". It named one small fault, which is repaired too: beside a short tagline the sign went up a line, so the tagline of an ad now takes a line of its own.

Measured after this repair, with only the pictures of the owner's list counted (no price star, no burst, no coupon, no star rating): on a phone the longest stretch with no picture is 1.55 screens (Player Profiles), then 1.54 (Yob's Save Point), 1.51 (Hidden Levels) and 1.51 (Retro Ads). On a desktop it is 1.08 (Now Loading) and 1.05 (Hidden Levels). The Art Director reads "about one and a half screens" as met up to about 1.55, and would not accept 1.6. Four sections sit at the limit: a longer ad, reply or review in a real issue goes above it, and the gate does not measure screens. The rules for the writer (PR 2) must keep an ad, a reply and a review at the lengths of this sample or shorter.

Two points stay open (a third, how strict "every screen" is on a phone, has the owner's answer: D-050):

- **The signs read as icons, not as pictures.** That is the limit of the part that the owner chose. A real issue has Player Cards and a painted cover beside them.
- **On a phone the burst covers the foot of the last letter of the logo.** With less overlap the burst touches a tab.

So each "Expected" line below is an observed result. If your result is different, stop and find out why. Do not change a test to make it pass.

A changed file is shown as a diff against commit `1155c21`. Make the change with your edit tool, or save the diff to a file and run `git apply <file>`.

## Decisions made in this plan

The spec left these open. Each one is small. The owner sees all of them on the sample page.

1. **Tabs are links.** Each tab is `<a class="t" role="tab" href="#section-id">`. With no script, a tab still jumps to its section. The script listens to `hashchange`.
2. **Two site links in the masthead line:** "← Home" and "Archive". The mockup had none, and a reader needs a way out of the issue.
3. **On a phone the masthead line shows the issue number only.** The price and the date show on a desktop. With all three, the line breaks into two rows at 11.5px.
4. **11.5px is the floor.** The mockup had a few labels at 10px and one at 8.5px. The rule of design 4.2 wins.
5. **Three stickers are new:** Hidden Levels (a green block with a keyhole), Cheat Codes (a pink block with four arrow keys), Game Over (a black block with white letters). The mockup showed eight sections; design 4.4 names these three.
6. **Yob in a speech bubble is a CSS picture** (`--yob`, one drawing for paper and one for dark). The writer writes only `<p class="yob-says">…</p>`. The label "YOB'S SECOND OPINION" comes from CSS.
7. **Drawn signs for the Time Capsule frame.** Five classes: `sign-gear`, `sign-book`, `sign-column`, `sign-flask`, `sign-note`. With no sign class the frame shows a star.
8. **Now Loading wraps:** three items in a row on a desktop when there is no box between them.
9. **Hidden Levels and Game Over** show their entries as cards in two columns.
10. **Two optional parts in the skeleton** that issue #021 needs: a heading in the High Scores notes, and one "notice" box from Yob in Save Point.
11. **The sample page follows the break rule with the words of issue #021 only.** Issue #021 was written before the rule. Where a run of its text would go above 150 words, the sample builder puts in a pull quote that repeats one whole sentence of the same text. It does not use a sentence that has a stage direction in it, and a quote does not stand right above or right below its own sentence. A section intro above 90 words is cut at the end of a sentence, and the rest opens the section. The builder also adds one number box, one "On the screen" box and five "In this issue" tiles, each made of words that issue #021 prints, and the cover of #018 as a stand-in cover. No word is new. In a real issue the writer picks the quotes and writes the boxes.
12. **`@astrojs/markdown-remark` is pinned to `6.3.10`,** the version that Astro 5.17.3 uses. When Astro is upgraded, set it to the version `npm ls @astrojs/markdown-remark` shows under `astro`.
13. **One entry point for the gate:** `lookProblems(issue, html, ctx)`. `npm run verify` calls it for every published issue.
14. **A review name fits the page.** The review block writes the length of the longest word of the name on the name tag: `<h3 class="name" style="--len:11">`. The style file sets the letter size from it, so a long name of one word gets smaller letters and stays whole. The size is never below 26px.
15. **A rule for a bare tag inside a block is written with `:where()`**, for example `:where(.ad) p`. Then it has less weight than the class rule of an element, such as `.tagline`. A test reads the skeleton with its blocks filled and fails when a rule such as `.ad p` beats a class rule.
16. **A headline and the name above an interview fit the page.** The page script writes `--len`, the length of the longest word, on each `.headline` and each `.tc-name`. The style file sets the letter size from it. With no script a long word breaks (`overflow-wrap: anywhere`). The grid column beside a sticker or a portrait is `minmax(0, 1fr)`: a column of plain `1fr` grows as wide as its longest word, and that pushed the text off a phone screen.
17. **A link to a section leaves the page at the top.** `/issues/NNN/#high-scores` shows the High Scores section with the masthead and the tabs in view (brief point 3, the first view). A tap on a tab brings the tab bar into view. A link to a part inside a section scrolls to that part. On a phone the tab bar scrolls sideways to the tab of the open section, and one more time when the fonts are loaded, because the tabs change width then.
18. **Letters with a long mark (ā ē ī ō ū) come from a font of the device.** Jost does not have them. The font face `CW Long Marks` names local fonts only, and its `unicode-range` holds those ten letters only. So no other letter changes, and no font file is added.
19. **A speaker tag is not a break.** The gate counts the questions and the answers of an interview as one run of text. So an interview needs a pull quote or an "On the screen" box about every 150 words. The note in the skeleton says so. The rule for the robot is part of PR 2.
20. **A pull quote inside an interview stays in its column.** Design 4.3 puts a pull quote across both columns, and an article does that. An interview has a quote about every 150 words; across both columns, those quotes cut the interview into many short pieces of two columns.
22. **The drawn sign, and the picture rule (owner, 2026-12-24).** A text section with no card and no table gets small pictures: `<figure class="spot sign-NAME" aria-hidden="true"></figure>`, a yellow tilted block with a black sign and a hard shadow in the section colour. The 23 names are in `SIGNS` (`scripts/lib/look89.mjs`); with no sign class the block shows a star. One in each Now Loading item (on the top edge, at the right), each Hidden Levels entry and each Game Over trend (inside the card, at the right; the text flows round it), and one more before a paragraph when the text of an entry or a trend is above 250 words. In Press Start, in Cheat Codes and in each interview one about every 250 words, before a paragraph; the text flows round it. In an interview the frame at its head is the first picture, and no sign shows a person. The gate check L10 fails a run of text above 350 words with no picture in those six sections (`PICTURE_SECTIONS`; eight sections after decision 26). A picture is a `figure`, an `img`, an `svg` or a sticker (and the start of a reply of Yob, after decision 26). The writer does not use one sign two times in one section; in Time Capsule, not two times in one interview.
23. **The pull quote of a block stands where it helps most.** The review block and the fight block put the quote between the two paragraphs that leave the shortest long run of text. With one paragraph the quote goes after it. Before, the quote was always after the first paragraph, and a long second paragraph had no break.
24. **One paragraph of a fixture is cut in two.** The copy of the Grandpa Amu review for the sample has a paragraph of 165 words. The fixture script cuts it in two after the sentence that ends with "before the nail got cheap." No word changes, and the real content file does not change. For issue #023 the writing rule of PR 2 does this work: no paragraph above the cut mark is longer than about 150 words.
25. **With an odd number of cards, the last card is as wide as the page.** Hidden Levels and Game Over show their cards in two columns, and a card does not split. So five cards left a hole as high as one card. On a desktop the last card of an odd number now goes across both columns, with its text in two columns. In such a Game Over card the title bar goes across both columns and the sign stands on the top edge, as in a Now Loading item. These rules are in one `@media (min-width: 721px)` block.
26. **The picture rule covers High Scores and Yob's Save Point too (after the owner's answer D-050, 2026-12-24).** `PICTURE_SECTIONS` has eight ids. High Scores: the first note below the chart has a sign, and then a note has one when the notes since the last sign are above 250 words; L10 does not count the text of the chart, because a table is a break. Yob's Save Point: a reply of Yob above about 150 words has one sign near its middle, a reply above about 300 words has two, and a notice above 250 words has one; a letter has no sign. The style file draws Yob's face at the top of each reply, so `reply` is in `PICTURE_CLASSES`: for L10 a reply starts with a picture. In a note, a reply and a notice the sign is 72px (60px on a phone), and the box is `display: flow-root` so that it holds the sign. The sample script has `REPLY_STEP = 150` beside `PICTURE_STEP = 250`. The other three sections have their own pictures: the Player Cards, the round-by-round bars, the price stars.
27. **Three repairs after the fifth score (2026-12-25).** (a) `closingSign` in the sample script: the last paragraph of Press Start gets a sign when the text below the last sign is above `CLOSING = 150` words; the skeleton note says the same to the writer. (b) `.pq { clear: right; }`: a pull quote starts below a drawn sign. (c) In the block of rules for a desktop: the card before a wide last card has no bottom margin, and the wide card has a top margin of 32px. A browser drops the bottom margin of the last card of a column, so the old gap was there only when the right column was the long one.
28. **One drawn sign in each parody ad (2026-12-25, after D-051 and the sixth score).** The owner's list of pictures names no price star. (a) The sample script puts one sign before the text of each ad (`SIGNS_OF['retro-ads']`), and the skeleton shows the same. (b) `checkL10` fails an ad that shows no `figure`, `img` or `svg`; the message names the ad. `PICTURE_SECTIONS` stays at eight: an ad is short, so a word count does not find an ad with no picture. (c) `.ad .spot` is a white block with a red shadow, because the ad is yellow; `.ad .tagline { display: table; }` gives the tagline a line of its own, so the sign stands beside the text.
21. **A wide Now Loading item sets its text in columns.** An item has `columns: 300px`: a card of the usual width keeps one column, and the last item of a row, which grows to the full row, gets two or three. Its heading goes across the columns. No markup changes.

## File map

| File | New or changed | What it is for |
|---|---|---|
| `scripts/lib/look89.mjs` | new | The section list, the fence marks, the cut mark, the limits, the names of the drawn signs, `isLook89`, `hasLook89Attr`, `sectionHtml` |
| `scripts/lib/look89-text.mjs` | new | Counts words, and finds runs of text between breaks and between pictures |
| `scripts/lib/look89-excerpt.mjs` | new | Finds the text above the cut mark and turns it into paragraphs |
| `scripts/lib/look89-blocks.mjs` | new | Builds the review block, the fight block, the cover block, and the new-look subscribe and trust blocks |
| `scripts/lib/look89-fill.mjs` | new | Fills the open blocks of one issue file |
| `scripts/inject-issue-look.mjs` | new | The tool `npm run inject:look` |
| `scripts/lib/look89-shell.mjs` | new | The mode script `cw-mode-v7` and the three head tags |
| `scripts/lib/look89-checks.mjs` | new | The gate checks L1 to L10 and `lookProblems` |
| `scripts/lib/cover-page.mjs` | new | The page-size copy of a painted cover |
| `scripts/build-look-sample.mjs` | new, temporary | Builds the sample page from issue #021 |
| `public/issues/_look89.css` | new | All the style of the new look |
| `public/issues/_look89.js` | new | Tabs, hash routing, mode buttons |
| `.claude/skill/ctrlwatch-html-generation/skeleton-89.html` | new | The page the writer copies |
| `public/look89/sample/` | new, temporary | The sample page, its six card copies and its cover |
| `test/fixtures/look89/` | new, temporary | Copies of the four review files and the fight file of #021, with cut marks |
| `test/helpers/look89-fixture.mjs`, `test/helpers/look89-repo.mjs` | new | Test data, and a throwaway copy of the tools |
| `test/look89-*.test.mjs`, `test/cover-page.test.mjs` | new | 124 tests in 12 files |
| `scripts/inject-issue-shell.mjs` | changed | A new-look issue gets its own head tags |
| `scripts/inject-issue-subscribe.mjs`, `scripts/inject-issue-trust.mjs` | changed | The same words, with class names, for a new-look issue |
| `scripts/inject-issue-top50link.mjs`, `-reviewlinks.mjs`, `-vslinks.mjs`, `-tabhash.mjs` | changed | Skip a new-look issue |
| `scripts/generate-covers.mjs` | changed | Writes `NNN-page.jpg` for a new-look issue with a `hero` |
| `scripts/verify-pipeline.mjs` | changed | Runs the look checks |
| `scripts/ship-issue.mjs` | changed | The step `inject:look` |
| `src/content.config.ts` | changed | Three optional fields of a fight |
| `package.json`, `package-lock.json` | changed | Two scripts and one dev dependency |

`node --test` runs every `.mjs` file under `test/`. So the two helper files each count as one passing test. The total goes from 122 to 248: 124 new tests and 2 helper files.

---

### Task 0: Start

**Files:** none.

- [ ] **Step 1: Check the branch and the tree**

Run: `git status --short && git branch --show-current`
Expected: the branch is `design/new-look-1989`. The only line of `git status` is `?? .drafts-018/`.

- [ ] **Step 2: Check the base**

Run: `node --test 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)" && npm run verify 2>&1 | /usr/bin/grep "verify-pipeline:"`
Expected:

```
ℹ tests 122
ℹ pass 122
ℹ fail 0
✔ verify-pipeline: all checks passed.
```

If the count is not 122, the base has moved. Read the new tests before you go on; the totals in this plan then shift by the same number.

---

### Task 1: The section list and the text walker

**Files:**
- Create: `scripts/lib/look89.mjs`
- Create: `scripts/lib/look89-text.mjs`
- Test: `test/look89-text.test.mjs`

**Interfaces:**
- Consumes: nothing.
- Produces, from `scripts/lib/look89.mjs`:
  - `SECTIONS`: an array of 11 `{ id, tab, c, sticker }`, in page order
  - `MARKS`: `{ profile: [start, end], fight: [start, end], cover: [start, end] }`, each a pair of HTML comments
  - `CUT_MARK = '<!-- more -->'`, `SHORT_MIN = 120`, `SHORT_MAX = 320`, `RUN_MAX = 200`
  - `PICTURE_SECTIONS`: the ids of the eight sections of the picture rule; `PICTURE_MAX = 350`; `SIGNS`: the 23 names of the drawn signs
  - `YOB_ADDRESS = 'yob@ctrl-watch.xyz'`, `REVIEWED_BY = 'Reviewed by: the C+W desk'`
  - `isLook89(issue): boolean`, `hasLook89Attr(html): boolean`, `sectionHtml(html, id): string | null`
- Produces, from `scripts/lib/look89-text.mjs`:
  - `wordCount(text): number`
  - `textRuns(html): Array<{ words: number, startsWith: string }>`
  - `longestRun(html): number`, `bodyWords(html): number`
  - `BREAK_TAGS`, `BREAK_CLASSES`: the tags and the class names that end a run
  - `pictureRuns(html)`: the same shape as `textRuns`, for the body text between two pictures; `PICTURE_TAGS`, `PICTURE_CLASSES`

A "run" is the body text between two breaks. A break is a pull quote, a box, a picture, a heading, a table, a list, or a small label. Text inside a break is not counted.

A "picture run" is the body text between two pictures (decision 22). A picture is a `figure`, an `img`, an `svg` or a sticker. A quote, a box and a heading do not end a picture run.

- [ ] **Step 1: Write the failing test**

Create `test/look89-text.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount, textRuns, longestRun, bodyWords, pictureRuns } from '../scripts/lib/look89-text.mjs';
import { SECTIONS, sectionHtml, hasLook89Attr, isLook89 } from '../scripts/lib/look89.mjs';

const words = (n, w = 'word') => Array.from({ length: n }, () => w).join(' ');

test('wordCount counts words and does not count an entity as two', () => {
  assert.equal(wordCount('  one two   three '), 3);
  assert.equal(wordCount('Q&amp;A time'), 3);
  assert.equal(wordCount(''), 0);
});

test('paragraphs with no break between them are one run', () => {
  const runs = textRuns(`<p>${words(120)}</p><p>${words(90)}</p>`);
  assert.equal(runs.length, 1);
  assert.equal(runs[0].words, 210);
});

test('a pull quote ends the run, and its own text is not counted', () => {
  const html = `<p>${words(120)}</p><blockquote class="pq">${words(30)}</blockquote><p>${words(90)}</p>`;
  assert.deepEqual(textRuns(html).map((r) => r.words), [120, 90]);
});

test('each break of the skeleton ends a run', () => {
  const breaks = [
    '<h3>Head</h3>', '<aside class="box numbox"><p>8,000 hours</p></aside>',
    '<figure class="card"><img src="x.png" alt="a card"><figcaption>cap</figcaption></figure>',
    '<ul class="facts"><li>one</li></ul>', '<table><tr><td>1</td></tr></table>',
    '<p class="punch">Big bold line.</p>',
    '<p class="from">FROM: A reader</p>', '<a class="go" href="/top50/"><span>Go</span></a>',
  ];
  for (const b of breaks) {
    const runs = textRuns(`<p>${words(50)}</p>${b}<p>${words(60)}</p>`);
    assert.deepEqual(runs.map((r) => r.words), [50, 60], `no break at ${b}`);
  }
});

test('a speaker tag does not end a run: an interview needs a quote or a box', () => {
  // Design section 6: a break is a pull quote, a box, a picture or a heading.
  const html = `<p><span class="who">C+W</span>${words(40)}</p><p><span class="who s">NAME</span>${words(100)}</p>` +
    `<aside class="box onscreen"><b>ON THE SCREEN</b>${words(20)}</aside><p><span class="who">C+W</span>${words(30)}</p>`;
  assert.deepEqual(textRuns(html).map((r) => r.words), [142, 31]);
});

test('an inline element does not end a run', () => {
  const html = `<p>${words(50)} <em>very</em> <a href="/x/">linked</a> <span class="dir">[he nods]</span> ${words(50)}</p>`;
  assert.deepEqual(textRuns(html).map((r) => r.words), [104]);
});

test('comments, scripts and the text of a section opener are not body text', () => {
  const html = `<!-- ${words(300)} --><script>${words(300)}</script>` +
    `<header class="opener"><p class="intro">${words(40)}</p></header><p>${words(10)}</p>`;
  assert.equal(bodyWords(html), 10);
  assert.equal(longestRun(html), 10);
});

test('pictureRuns counts the body text between two pictures', () => {
  // The picture rule (design section 6). A pull quote ends a run of text; it does not end a run with no picture.
  const spot = '<figure class="spot sign-gear" aria-hidden="true"></figure>';
  const html = `<p>${words(120)}</p><blockquote class="pq">${words(30)}</blockquote><p>${words(90)}</p>${spot}<p>${words(60)}</p>`;
  assert.deepEqual(pictureRuns(html).map((r) => r.words), [210, 60]);
});

test('a drawn sign, a card, a cover and a sticker are pictures; a quote, a box and a heading are not', () => {
  const pictures = [
    '<figure class="spot sign-key" aria-hidden="true"></figure>',
    '<figure class="card"><img src="x.png" alt="a card"></figure>',
    '<figure class="cover"><img src="c.jpg" alt="the cover"><figcaption>The cover.</figcaption></figure>',
    '<div class="sticker st-press" aria-hidden="true"><span class="b">PRESS START</span></div>',
  ];
  for (const pic of pictures) {
    assert.deepEqual(pictureRuns(`<p>${words(50)}</p>${pic}<p>${words(60)}</p>`).map((r) => r.words), [50, 60], `no picture at ${pic}`);
  }
  const others = ['<blockquote class="pq">A quote.</blockquote>', '<aside class="box numbox"><p class="n">8,000</p></aside>', '<h3>Head</h3>'];
  for (const other of others) {
    assert.deepEqual(pictureRuns(`<p>${words(50)}</p>${other}<p>${words(60)}</p>`).map((r) => r.words), [110], `a picture at ${other}`);
  }
});

test('a run reports its first words', () => {
  assert.equal(textRuns('<p>Every maker on YouTube is afraid.</p>')[0].startsWith, 'Every maker on YouTube is afraid.');
});

test('the 11 sections have 11 different ids and stickers', () => {
  assert.equal(SECTIONS.length, 11);
  assert.equal(new Set(SECTIONS.map((s) => s.id)).size, 11);
  assert.equal(new Set(SECTIONS.map((s) => s.sticker)).size, 11);
});

test('sectionHtml returns one section, and null for a missing one', () => {
  const html = '<main><section class="sec" id="press-start"><p>a</p></section><section class="sec" id="now-loading"><p>b</p></section></main>';
  assert.equal(sectionHtml(html, 'now-loading'), '<section class="sec" id="now-loading"><p>b</p></section>');
  assert.equal(sectionHtml(html, 'retro-ads'), null);
});

test('the two marks of a new-look issue', () => {
  assert.equal(hasLook89Attr('<!DOCTYPE html>\n<html lang="en" data-look="89">'), true);
  assert.equal(hasLook89Attr('<html lang="en">'), false);
  assert.equal(isLook89({ slug: '023', look: '89' }), true);
  assert.equal(isLook89({ slug: '021' }), false);
});
```

- [ ] **Step 2: Run the test to see it fail**

Run: `node --test test/look89-text.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/look89-text.mjs`.

- [ ] **Step 3: Write the two files**

Create `scripts/lib/look89.mjs`:

```js
/**
 * The new look ("Loud 1989") for issues #023 and later: the names that the
 * tools, the gate and the tests share.
 * Design: docs/superpowers/specs/2026-12-24-new-look-design.md
 */

/** The 11 sections, in page order. `c` is the colour token of the section. */
export const SECTIONS = [
  { id: 'press-start', tab: 'Press Start', c: 'red', sticker: 'st-press' },
  { id: 'now-loading', tab: 'Now Loading', c: 'blue', sticker: 'st-loading' },
  { id: 'time-capsule', tab: 'Time Capsule', c: 'green', sticker: 'st-capsule' },
  { id: 'player-profiles', tab: 'Player Profiles', c: 'yellow', sticker: 'st-profiles' },
  { id: 'boss-fight', tab: 'Boss Fight', c: 'red', sticker: 'st-boss' },
  { id: 'high-scores', tab: 'High Scores', c: 'blue', sticker: 'st-scores' },
  { id: 'hidden-levels', tab: 'Hidden Levels', c: 'green', sticker: 'st-levels' },
  { id: 'cheat-codes', tab: 'Cheat Codes', c: 'pink', sticker: 'st-cheats' },
  { id: 'game-over', tab: 'Game Over', c: 'ink', sticker: 'st-over' },
  { id: 'save-point', tab: "Yob's Save Point", c: 'pink', sticker: 'st-yob' },
  { id: 'retro-ads', tab: 'Retro Ads', c: 'yellow', sticker: 'st-ads' },
];

/** The fences that `inject:look` fills. */
export const MARKS = {
  profile: ['<!-- ctrlwatch:profile:start -->', '<!-- ctrlwatch:profile:end -->'],
  fight: ['<!-- ctrlwatch:fight:start -->', '<!-- ctrlwatch:fight:end -->'],
  cover: ['<!-- ctrlwatch:cover:start -->', '<!-- ctrlwatch:cover:end -->'],
};

/** The line that ends the short text in a review file or a fight file. */
export const CUT_MARK = '<!-- more -->';

/** Words of short text the gate accepts (the writing rule is 200 to 300). */
export const SHORT_MIN = 120;
export const SHORT_MAX = 320;
/** The longest run of text with no break that the gate accepts. */
export const RUN_MAX = 200;

/**
 * The picture rule. A text section shows a drawn sign
 * (`<figure class="spot sign-NAME">`) about every 250 words. The gate
 * accepts PICTURE_MAX words of text with no picture. An interview is long
 * text too: the frame at its head is its first picture. In High Scores the
 * rule is for the notes below the chart: the text of a table is not counted.
 * In Yob's Save Point a reply opens with Yob's face, which the style file
 * draws: the start of a reply is a picture for this count (look89-text.mjs).
 * A review and a fight have their cards. A parody ad is short: each ad shows
 * one drawn sign, and the gate checks each ad (the owner's list of pictures,
 * D-051, names no price star).
 */
export const PICTURE_SECTIONS = [
  'press-start', 'now-loading', 'time-capsule', 'high-scores', 'hidden-levels', 'cheat-codes', 'game-over', 'save-point',
];
export const PICTURE_MAX = 350;
/** The drawn signs of `public/issues/_look89.css`. The first six are the shelves of Time Capsule. */
export const SIGNS = [
  'star', 'gear', 'book', 'column', 'flask', 'note',
  'screen', 'play', 'camera', 'eye', 'robot', 'chat', 'mail', 'heart',
  'cash', 'chart', 'clock', 'bolt', 'hammer', 'key', 'pad', 'warning', 'skull',
];

export const YOB_ADDRESS = 'yob@ctrl-watch.xyz';
export const REVIEWED_BY = 'Reviewed by: the C+W desk';

/** True for an `issues.js` entry in the new look. */
export const isLook89 = (issue) => issue?.look === '89';

/** True for an issue file in the new look. */
export const hasLook89Attr = (html) => /<html\b[^>]*\bdata-look="89"/i.test(html);

/** The html of one section, from its opening tag to its closing tag; null if absent. */
export function sectionHtml(html, id) {
  const open = new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>`).exec(html);
  if (!open) return null;
  const end = html.indexOf('</section>', open.index);
  return html.slice(open.index, end === -1 ? html.length : end + '</section>'.length);
}
```

Create `scripts/lib/look89-text.mjs`:

```js
/**
 * Count runs of body text in new-look issue html (gate checks L4 and L10, and
 * the word counts of L5 and L6).
 *
 * A run is the body text between two breaks. A break is a pull quote, a box,
 * a picture, a heading or a label: an element whose tag is in BREAK_TAGS or
 * that has a class of BREAK_CLASSES. The text inside a break is not body text.
 *
 * The speaker tag of an interview (.who) is not a break: an interview needs a
 * pull quote or a box as each other section does (design section 6).
 *
 * A picture run is the body text between two pictures: an element whose tag
 * is in PICTURE_TAGS or that has a class of PICTURE_CLASSES.
 */

const VOID = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'wbr', 'col']);

export const BREAK_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'nav', 'figure', 'img', 'svg',
  'table', 'blockquote', 'aside', 'ul', 'ol', 'hr', 'button',
]);

// Labels of the skeleton that are not one of the tags above, and the sticker of a section.
export const BREAK_CLASSES = new Set([
  'tag', 'num', 'from', 'kicker', 'label', 'par', 'punch', 'stars',
  'stamp', 'go', 'tagline', 'price', 'badge', 'meta', 'handle', 'w1', 'sticker',
]);

// A drawn sign, a Player Card and a cover are figures. A sticker is a block of the opener.
// A reply of Yob opens with Yob's face: the style file draws it at the top of each `.reply`.
export const PICTURE_TAGS = new Set(['figure', 'img', 'svg']);
export const PICTURE_CLASSES = new Set(['sticker', 'reply']);

export function wordCount(text) {
  const t = String(text).replace(/&[a-z#0-9]+;/gi, ' ').trim();
  return t ? t.split(/\s+/).length : 0;
}

/**
 * → [{ words, startsWith }]: the body text of `html`, cut into runs.
 * `endsRun({ tag, classes, isBreak, inBreak })` says if an element ends a run.
 */
function runsOf(html, endsRun) {
  const src = String(html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  const runs = [];
  let cur = { words: 0, startsWith: '' };
  const flush = () => {
    if (cur.words) runs.push(cur);
    cur = { words: 0, startsWith: '' };
  };
  const open = []; // the open elements: { tag, isBreak }
  const inBreak = () => open.some((e) => e.isBreak);
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g;
  let m;
  while ((m = re.exec(src))) {
    if (m[4] !== undefined) {
      if (inBreak()) continue;
      const w = wordCount(m[4]);
      if (!w) continue;
      if (!cur.words) cur.startsWith = m[4].trim().slice(0, 60);
      cur.words += w;
      continue;
    }
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    if (m[1] === '/') {
      for (let i = open.length - 1; i >= 0; i--) {
        if (open[i].tag === tag) { open.length = i; break; }
      }
      continue;
    }
    const classes = (/\bclass="([^"]*)"/.exec(attrs)?.[1] ?? '').split(/\s+/);
    const isBreak = BREAK_TAGS.has(tag) || classes.some((c) => BREAK_CLASSES.has(c));
    if (endsRun({ tag, classes, isBreak, inBreak: inBreak() })) flush();
    if (!VOID.has(tag) && !attrs.trimEnd().endsWith('/')) open.push({ tag, isBreak });
  }
  flush();
  return runs;
}

/** → [{ words, startsWith }]: each run of body text in `html`, in page order. */
export const textRuns = (html) => runsOf(html, (e) => e.isBreak && !e.inBreak);

/** → [{ words, startsWith }]: each run of body text with no picture in it. */
export const pictureRuns = (html) =>
  runsOf(html, (e) => PICTURE_TAGS.has(e.tag) || e.classes.some((c) => PICTURE_CLASSES.has(c)));

/** The longest run of body text in `html`, in words. */
export const longestRun = (html) => Math.max(0, ...textRuns(html).map((r) => r.words));

/** All the body text in `html`, in words. */
export const bodyWords = (html) => textRuns(html).reduce((n, r) => n + r.words, 0);
```

- [ ] **Step 4: Run the test to see it pass**

Run: `node --test test/look89-text.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 13`, `pass 13`, `fail 0`.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/look89.mjs scripts/lib/look89-text.mjs test/look89-text.test.mjs
git commit -m "feat(look89): the section list and the text-run walker" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 2: The cut mark

**Files:**
- Create: `scripts/lib/look89-excerpt.mjs`
- Modify: `package.json`, `package-lock.json` (one dev dependency)
- Test: `test/look89-excerpt.test.mjs`

**Interfaces:**
- Consumes: `CUT_MARK` from `scripts/lib/look89.mjs`.
- Produces, from `scripts/lib/look89-excerpt.mjs`:
  - `class CutMarkError extends Error`
  - `shortMarkdown(body, file): string`: the markdown above the cut mark. It throws `CutMarkError` when the body has no mark, more than one mark, no text above the mark, or a heading, a table, a list, a quote or a code block above the mark. The message starts with `file`.
  - `shortParagraphs(body, file): Promise<string[]>`: that text as HTML, one `'<p>…</p>'` string for each paragraph.

- [ ] **Step 1: Add the markdown tool by name**

Astro already installs this package. The tool imports it, so `package.json` must name it (design 7.4).

Run: `npm install --save-dev --save-exact @astrojs/markdown-remark@6.3.10`
Expected: `package.json` has `"@astrojs/markdown-remark": "6.3.10"` under `devDependencies`. `git status --short` shows `package.json` and `package-lock.json`, and no other file.

- [ ] **Step 2: Write the failing test**

Create `test/look89-excerpt.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CutMarkError, shortMarkdown, shortParagraphs } from '../scripts/lib/look89-excerpt.mjs';
import { CUT_MARK } from '../scripts/lib/look89.mjs';

const body = (above, below = 'The rest.') => `\n${above}\n\n${CUT_MARK}\n\n${below}\n`;

test('the text above the cut mark is found', () => {
  assert.equal(shortMarkdown(body('One.\n\nTwo.'), 'x.md'), 'One.\n\nTwo.');
});

test('a file with no cut mark is refused, and the message names the file', () => {
  assert.throws(() => shortMarkdown('One.\n\nTwo.\n', 'src/content/reviews/x.md'),
    (e) => e instanceof CutMarkError && e.message.startsWith('src/content/reviews/x.md: no cut mark'));
});

test('two cut marks are refused', () => {
  assert.throws(() => shortMarkdown(`One.\n\n${CUT_MARK}\n\nTwo.\n\n${CUT_MARK}\n`, 'x.md'), /more than one cut mark/);
});

test('an empty short text is refused', () => {
  assert.throws(() => shortMarkdown(`\n${CUT_MARK}\n\nTwo.\n`, 'x.md'), /no text above the cut mark/);
});

for (const [what, block] of [
  ['a heading', '#### What It Does'],
  ['a table', '| a | b |\n|---|---|\n| 1 | 2 |'],
  ['a list', '- one\n- two'],
  ['a quote', '> A pull quote.'],
]) {
  test(`${what} above the cut mark is refused`, () => {
    assert.throws(() => shortMarkdown(body(`One.\n\n${block}`), 'x.md'),
      (e) => e instanceof CutMarkError && e.message.includes(`${what} above the cut mark`));
  });
}

test('the short text becomes html paragraphs, with its links and its emphasis', async () => {
  const paras = await shortParagraphs(body('One [link](/top50/) here.\n\nTwo *words*.'), 'x.md');
  assert.deepEqual(paras, ['<p>One <a href="/top50/">link</a> here.</p>', '<p>Two <em>words</em>.</p>']);
});

test('the text below the cut mark is not in the short text', async () => {
  const paras = await shortParagraphs(body('One.', '#### Head\n\nBelow.'), 'x.md');
  assert.deepEqual(paras, ['<p>One.</p>']);
});
```

- [ ] **Step 3: Run the test to see it fail**

Run: `node --test test/look89-excerpt.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/look89-excerpt.mjs`.

- [ ] **Step 4: Write the code**

Create `scripts/lib/look89-excerpt.mjs`:

````js
/**
 * The short text of a review file or a fight file: the paragraphs above the
 * cut mark (design section 6, "One text, one home").
 */
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { CUT_MARK } from './look89.mjs';

/** A fault in a content file that the writer must repair. */
export class CutMarkError extends Error {}

const NOT_A_PARAGRAPH = [
  [/^#{1,6}\s/, 'a heading'],
  [/^\|/, 'a table'],
  [/^(?:[-*+]|\d+[.)])\s/, 'a list'],
  [/^>/, 'a quote'],
  [/^(?:```|~~~)/, 'a code block'],
];

/** The markdown above the cut mark. Throws CutMarkError with the reason. */
export function shortMarkdown(body, file) {
  const at = body.indexOf(CUT_MARK);
  if (at === -1) {
    throw new CutMarkError(`${file}: no cut mark. Put one line "${CUT_MARK}" after the short text.`);
  }
  if (body.indexOf(CUT_MARK, at + CUT_MARK.length) !== -1) {
    throw new CutMarkError(`${file}: more than one cut mark.`);
  }
  const short = body.slice(0, at).trim();
  if (!short) throw new CutMarkError(`${file}: no text above the cut mark.`);
  for (const block of short.split(/\n\s*\n/)) {
    for (const [re, what] of NOT_A_PARAGRAPH) {
      if (re.test(block.trimStart())) {
        throw new CutMarkError(`${file}: ${what} above the cut mark. Only paragraphs are allowed there.`);
      }
    }
  }
  return short;
}

let processor;

/** The paragraphs above the cut mark as html: ['<p>…</p>', …]. */
export async function shortParagraphs(body, file) {
  const md = shortMarkdown(body, file);
  processor ??= await createMarkdownProcessor();
  const { code } = await processor.render(md);
  return code.match(/<p>[\s\S]*?<\/p>/g) ?? [];
}
````

- [ ] **Step 5: Run the test to see it pass**

Run: `node --test test/look89-excerpt.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 10`, `pass 10`, `fail 0`.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json scripts/lib/look89-excerpt.mjs test/look89-excerpt.test.mjs
git commit -m "feat(look89): the cut mark and the short text above it" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 3: The block builders

**Files:**
- Create: `scripts/lib/look89-blocks.mjs`
- Create: `test/helpers/look89-fixture.mjs`
- Test: `test/look89-blocks.test.mjs`

**Interfaces:**
- Consumes: `MARKS`, `REVIEWED_BY` from `scripts/lib/look89.mjs`; `bodyWords` from `scripts/lib/look89-text.mjs`; `escapeHtml(text)` from `scripts/lib/escape.mjs` (it is there today; it escapes `& < > "`).
- Produces, from `scripts/lib/look89-blocks.mjs` (each returns one HTML string):
  - `profileBlock({ slug, data, paras, kicker, issueSlug, cardSrc })`: the fenced review block. `data` is the frontmatter of a review file (`channel`, `dateline`, `axes`, `overall`, `verdict`, `pullQuote`). `paras` is the result of `shortParagraphs`. `cardSrc` is the address of the card copy. The name tag carries `style="--len:N"`, the length of the longest word of the name (decision 14). The pull quote goes between the two paragraphs that leave the shortest long run of text (decision 23); the fight block does the same.
  - `fightBlock({ slug, data, paras, cardA, cardB })`: the fenced fight block. `data` is the frontmatter of a fight file (`channelA`, `channelB`, `scoresA`, `scoresB`, `winner`, and the optional `pullQuote`, `nickA`, `nickB`). `cardA` or `cardB` is `null` when that fighter has no Player Card.
  - `coverBlock(issue)`: the fenced cover. With no `issue.hero` it is the two marks with nothing between them.
  - `subscribeHtml89()`, `trustHtml89(timeCapsuleLine)`: the subscribe banner and the trust legend with class names and no colour. They do not include the fence marks; the injectors add those.
- Produces, from `test/helpers/look89-fixture.mjs`: `ISSUE`, `REVIEW`, `FIGHT` (each `{ data, body }`), `words(n)`, `io(over)`, `SKELETON`, `openIssue()`, `shippedIssue()`, `allThere`. This task uses `REVIEW` and `FIGHT`. `openIssue()` needs the skeleton of Task 4. `shippedIssue()` needs the tools of Tasks 4 and 7; it loads them only when it is called.

- [ ] **Step 1: Write the test data**

Create `test/helpers/look89-fixture.mjs`:

```js
// Test data for the new look: one review, one fight, and a small new-look issue made from the skeleton.
import { readFileSync } from 'node:fs';
import { CUT_MARK } from '../../scripts/lib/look89.mjs';

export const SKELETON = '.claude/skill/ctrlwatch-html-generation/skeleton-89.html';
export const ISSUE = { slug: '099', number: '#099', title: 'THE TEST ISSUE', published: true, look: '89' };

export const words = (n, w = 'word') => Array.from({ length: n }, () => w).join(' ');

export const REVIEW = {
  data: {
    channel: 'Test Channel',
    dateline: '~1.2M subs (third-party tracker, Dec 2026) · test genre · active',
    genre: 'Test Genre',
    axes: { contentQuality: 90, consistency: 62, replayValue: 89, community: 89, xFactor: 93 },
    overall: 87,
    verdict: 'EXCELLENT',
    pullQuote: 'A quote about the "test" channel.',
    originatingIssue: '#099',
  },
  body: `First paragraph. ${words(118)}\n\nSecond paragraph. ${words(98)}\n\n${CUT_MARK}\n\n#### What It Does\n\nThe rest of the review.\n`,
};

export const FIGHT = {
  data: {
    channelA: 'Alpha', channelB: 'Beta', slugA: 'alpha', slugB: 'beta', winner: 'A',
    nickA: 'THE FACTORY', nickB: 'THE GARAGE', pullQuote: 'One wins.',
    scoresA: { contentQuality: 96, consistency: 52, replayValue: 92, community: 79, xFactor: 94, overall: 89 },
    scoresB: { contentQuality: 92, consistency: 52, replayValue: 88, community: 78, xFactor: 91, overall: 86 },
    originatingIssue: '#099',
  },
  body: `The fight starts. ${words(117)}\n\nThe fight goes on. ${words(56)}\n\n${CUT_MARK}\n\n| Tale of the Tape | Alpha | Beta |\n|---|---|---|\n| Subs | 1M | 2M |\n`,
};

/** The io of fillIssue, over the two fixtures above. */
export const io = (over = {}) => ({
  loadReview: async (slug) => (slug === 'test-channel' ? REVIEW : null),
  loadFight: async (slug) => (slug === 'alpha-vs-beta' ? FIGHT : null),
  hasCard: (slug) => slug !== 'beta', // Beta has no Player Card
  ...over,
});

/** The skeleton with real slugs and a ranking table of 50 rows. Nothing is filled. */
export function openIssue() {
  const rows = Array.from({ length: 50 }, (_, i) =>
    `      <tr><td class="rank">${i + 1}</td><td>Channel ${i + 1}</td><td class="score">${96 - i}</td><td class="genre">Genre</td><td class="movement mv-flat">—</td></tr>`).join('\n');
  return readFileSync(SKELETON, 'utf8')
    .replace('data-slug="CHANNEL-SLUG"', 'data-slug="test-channel"')
    .replace('data-slug="CHANNEL-A-VS-CHANNEL-B"', 'data-slug="alpha-vs-beta"')
    .replace(/<tbody>[\s\S]*?<\/tbody>/, `<tbody>\n${rows}\n    </tbody>`);
}

/** A complete issue file, as it is after `npm run ship:issue`. */
export async function shippedIssue() {
  // Loaded here, so that a test of one tool does not need the other tools.
  const { fillIssue } = await import('../../scripts/lib/look89-fill.mjs');
  const { withLook89Head } = await import('../../scripts/lib/look89-shell.mjs');
  const { subscribeHtml89, trustHtml89 } = await import('../../scripts/lib/look89-blocks.mjs');
  const { html, problems } = await fillIssue(openIssue(), ISSUE, io());
  if (problems.length) throw new Error(problems.join('; '));
  const head = '<!-- ctrlwatch:og:start -->\n<!-- ctrlwatch:og:end -->\n<!-- ctrlwatch:seo:start -->\n<!-- ctrlwatch:seo:end -->\n';
  const sub = `<!-- ctrlwatch:subscribe:start -->\n${subscribeHtml89()}\n<!-- ctrlwatch:subscribe:end -->\n`;
  const trust = `<!-- ctrlwatch:trust:start -->\n${trustHtml89('Fiction. The dead did not sit for interviews.')}\n<!-- ctrlwatch:trust:end -->\n`;
  return withLook89Head(html.replace('</head>', `${head}</head>`), 'aaaaaaaa', 'bbbbbbbb')
    .replace('<footer class="foot">', `${sub}<footer class="foot">`)
    .replace('</footer>', `${trust}</footer>`);
}

/** `ctx` for the checks: every file is there. */
export const allThere = { exists: () => true };
```

- [ ] **Step 2: Write the failing test**

Create `test/look89-blocks.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profileBlock, fightBlock, coverBlock, subscribeHtml89, trustHtml89 } from '../scripts/lib/look89-blocks.mjs';
import { REVIEW, FIGHT } from './helpers/look89-fixture.mjs';

const profile = (over = {}) => profileBlock({
  slug: 'test-channel', data: REVIEW.data, paras: ['<p>One.</p>', '<p>Two.</p>'],
  kicker: 'NEW ★ TOP 50 #30', issueSlug: '099', cardSrc: '/issues/099/cards/test-channel.png', ...over,
});
const fight = (over = {}) => fightBlock({
  slug: 'alpha-vs-beta', data: FIGHT.data, paras: ['<p>One.</p>'],
  cardA: '/issues/099/cards/alpha.png', cardB: null, ...over,
});

test('the review block matches the expected html', () => {
  assert.equal(profile(), `<!-- ctrlwatch:profile:start -->
<header class="p-head">
<p class="kicker">NEW ★ TOP 50 #30</p>
<h3 class="name" style="--len:7">Test Channel</h3>
<div class="name-rule" aria-hidden="true"></div>
</header>
<div class="short cols">
<ul class="facts"><li>Reviewed by: the C+W desk · issue #099</li><li>~1.2M subs (third-party tracker, Dec 2026)</li><li>test genre</li><li>active</li></ul>
<p>One.</p>
<blockquote class="pq">A quote about the &quot;test&quot; channel.</blockquote>
<p>Two.</p>
</div>
<aside class="scorebox">
<h4>Scores</h4>
<div class="rows">
<div class="row"><span>Content Quality</span><span class="track"><span class="fill" style="--v:90"></span></span><span class="val">90</span></div>
<div class="row"><span>Consistency</span><span class="track"><span class="fill" style="--v:62"></span></span><span class="val">62</span></div>
<div class="row"><span>Replay Value</span><span class="track"><span class="fill" style="--v:89"></span></span><span class="val">89</span></div>
<div class="row"><span>Community</span><span class="track"><span class="fill" style="--v:89"></span></span><span class="val">89</span></div>
<div class="row"><span>X-Factor</span><span class="track"><span class="fill" style="--v:93"></span></span><span class="val">93</span></div>
</div>
<div class="overall">
<div class="star star-16"><span class="n">87<i>%</i></span><span class="l">OVERALL</span></div>
<p class="stamp"><small>C+W VERDICT</small><span>EXCELLENT</span></p>
</div>
</aside>
<figure class="card"><img src="/issues/099/cards/test-channel.png" width="744" height="1040" loading="lazy" alt="Player Card of Test Channel: overall 87, EXCELLENT"></figure>
<p class="after"><a class="go" href="/reviews/test-channel/"><span>Read the full review</span><small>ctrl-watch.xyz/reviews/test-channel/</small></a></p>
<!-- ctrlwatch:profile:end -->`);
});

test('the scores in the review block are the scores of the file', () => {
  const data = { ...REVIEW.data, axes: { contentQuality: 11, consistency: 22, replayValue: 33, community: 44, xFactor: 55 }, overall: 41, verdict: 'GAME OVER' };
  const block = profile({ data });
  for (const n of [11, 22, 33, 44, 55]) {
    assert.ok(block.includes(`style="--v:${n}"></span></span><span class="val">${n}</span>`), `score ${n}`);
  }
  assert.ok(block.includes('<div class="star star-16 low"><span class="n">41<i>%</i></span>'));
  assert.ok(block.includes('<p class="stamp bad"><small>C+W VERDICT</small><span>GAME OVER</span></p>'));
});

test('the name of a review carries the length of its longest word', () => {
  // The style file reads --len, so that a long name of one word fits a phone.
  const len = (channel) => /<h3 class="name" style="--len:(\d+)">/.exec(profile({ data: { ...REVIEW.data, channel } }))?.[1];
  assert.equal(len('Wintergatan'), '11');
  assert.equal(len('Simone Giertz'), '6');
  assert.equal(len('Tom & Jerry'), '5', 'the length is counted before the escape of "&"');
});

test('one paragraph: the quote goes after it. No kicker: no kicker line', () => {
  const block = profile({ paras: ['<p>One.</p>'], kicker: '' });
  assert.ok(block.includes('<p>One.</p>\n<blockquote class="pq">'));
  assert.ok(!block.includes('class="kicker"'));
});

test('the quote goes between the two paragraphs where it breaks the text best', () => {
  const para = (n, name) => `<p>${name} ${Array.from({ length: n - 1 }, () => 'word').join(' ')}</p>`;
  const order = (paras) => [...profile({ paras }).matchAll(/<p>(\w+) |<blockquote class="pq">/g)].map((m) => m[1] ?? 'QUOTE');
  // 110 + 50 words, then 115: the longest run is 160. After the first paragraph it is 165.
  assert.deepEqual(order([para(110, 'A'), para(50, 'B'), para(115, 'C')]), ['A', 'B', 'QUOTE', 'C']);
  assert.deepEqual(order([para(120, 'A'), para(60, 'B'), para(60, 'C')]), ['A', 'QUOTE', 'B', 'C']);
  // Two places are equal: the first one is used.
  assert.deepEqual(order([para(80, 'A'), para(80, 'B')]), ['A', 'QUOTE', 'B']);
});

test('the fight block: corners, rounds, winner and link', () => {
  const block = fight();
  assert.ok(block.startsWith('<!-- ctrlwatch:fight:start -->\n<header class="ring">'));
  assert.ok(block.endsWith('</div>\n<!-- ctrlwatch:fight:end -->'));
  assert.ok(block.includes('<div class="corner ca"><img src="/issues/099/cards/alpha.png"'));
  assert.ok(block.includes('<div class="corner cb"><div><p class="bname">Beta</p><span class="nick">THE GARAGE</span><span class="ov">86</span>'));
  assert.ok(block.includes('<tr><td class="v w">96</td><td class="tk l"><i style="--v:96"></i></td><th scope="row" class="ax">Content Quality</th><td class="tk r"><i style="--v:92"></i></td><td class="v">92</td></tr>'));
  // A round with the same score on both sides has no winner mark.
  assert.ok(block.includes('<tr><td class="v">52</td><td class="tk l"><i style="--v:52"></i></td><th scope="row" class="ax">Consistency</th><td class="tk r"><i style="--v:52"></i></td><td class="v">52</td></tr>'));
  assert.ok(block.includes('<p class="w1"><small>THE WINNER</small>ALPHA · 89–86</p>'));
  assert.ok(block.includes('href="/vs/alpha-vs-beta/"'));
});

test('the fight block when B wins, with no nick names and no quote', () => {
  const { nickA, nickB, pullQuote, ...rest } = FIGHT.data;
  const block = fight({ data: { ...rest, winner: 'B' } });
  assert.ok(block.includes('<p class="w1"><small>THE WINNER</small>BETA · 86–89</p>'));
  assert.ok(!block.includes('class="nick"'));
  assert.ok(!block.includes('<blockquote'));
});

test('the cover block', () => {
  assert.equal(coverBlock({ slug: '099', number: '#099', title: 'THE TEST ISSUE' }),
    '<!-- ctrlwatch:cover:start -->\n<!-- ctrlwatch:cover:end -->');
  assert.equal(coverBlock({ slug: '099', number: '#099', title: 'THE TEST ISSUE', hero: 'heroes/099-hero.png' }),
    '<!-- ctrlwatch:cover:start -->\n<figure class="cover"><img src="/covers/099-page.jpg" width="720" height="960" alt="The painted cover of CTRL+WATCH issue #099, THE TEST ISSUE"><figcaption>The cover of issue #099.</figcaption></figure>\n<!-- ctrlwatch:cover:end -->');
});

test('no block has a colour or a font in the markup', () => {
  const all = [profile(), fight(), subscribeHtml89(), trustHtml89('Fiction.'),
    coverBlock({ slug: '099', number: '#099', title: 'T', hero: 'h.png' })].join('\n');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(all.replace(/#0\d\d\b/g, '')), 'a hex colour');
  assert.ok(!/rgba?\(|font-family|color:|background/i.test(all), 'a colour or font rule');
});

test('the subscribe banner and the trust legend keep the words of today', () => {
  const sub = subscribeHtml89();
  assert.ok(sub.includes('NEXT ISSUE, NO ALGORITHM'));
  assert.ok(sub.includes('One email per issue — new reviews, the Top 50 shakeup, and whatever Yob is angry about.'));
  assert.ok(sub.includes('href="/#subscribe"'));
  const legend = trustHtml89('Fiction. The dead did not sit for interviews.');
  for (const line of ["WHAT'S REAL HERE", 'Real channels. Real scores. Real opinions.',
    'Fiction. The dead did not sit for interviews.', 'Dramatized. Yob is a green blob.', 'Satire.',
    'Fictional channels. Real small-channel picks from #017 onward.', 'href="/about#how-this-is-made"']) {
    assert.ok(legend.includes(line), line);
  }
});
```

- [ ] **Step 3: Run the test to see it fail**

Run: `node --test test/look89-blocks.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/look89-blocks.mjs`.

- [ ] **Step 4: Write the code**

Create `scripts/lib/look89-blocks.mjs`:

```js
/**
 * The html that the tools write into a new-look issue: the review block, the
 * fight block, the cover, the subscribe banner and the trust legend.
 * No colour and no font is named here. `public/issues/_look89.css` gives the look.
 */
import { escapeHtml } from './escape.mjs';
import { MARKS, REVIEWED_BY } from './look89.mjs';
import { bodyWords } from './look89-text.mjs';

const HOST = 'ctrl-watch.xyz';

const AXES = [
  ['contentQuality', 'Content Quality'],
  ['consistency', 'Consistency'],
  ['replayValue', 'Replay Value'],
  ['community', 'Community'],
  ['xFactor', 'X-Factor'],
];

const fence = ([start, end], lines) => [start, ...lines, end].join('\n');

const goButton = (label, path) =>
  `<a class="go" href="${path}"><span>${label}</span><small>${HOST}${path}</small></a>`;

// The quote goes between two paragraphs, at the place that leaves the shortest
// longest run of text. With one paragraph it goes after it.
function withQuote(paras, quote, cls) {
  if (!quote) return paras;
  const q = `<blockquote class="${cls}">${escapeHtml(quote)}</blockquote>`;
  const words = paras.map((p) => bodyWords(p));
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  let at = paras.length;
  let longest = Infinity;
  for (let i = 1; i < paras.length; i++) {
    const run = Math.max(sum(words.slice(0, i)), sum(words.slice(i)));
    if (run < longest) { at = i; longest = run; }
  }
  return [...paras.slice(0, at), q, ...paras.slice(at)];
}

/**
 * The number of letters in the longest word of a name. The style file reads
 * it (`--len`) to make a long name of one word fit a narrow page.
 */
const longestWord = (name) => Math.max(1, ...String(name).split(/\s+/).map((word) => [...word].length));

/**
 * The review block of one `<article class="profile">`.
 * `data` is the frontmatter of the review file. `paras` is the short text as
 * html paragraphs. `cardSrc` is the address of the Player Card.
 */
export function profileBlock({ slug, data, paras, kicker, issueSlug, cardSrc }) {
  const low = data.verdict === 'GAME OVER';
  const facts = [
    `${REVIEWED_BY} · issue #${issueSlug}`,
    ...String(data.dateline ?? '').split(' · ').map((s) => s.trim()).filter(Boolean),
  ];
  const channel = escapeHtml(data.channel);
  return fence(MARKS.profile, [
    '<header class="p-head">',
    ...(kicker ? [`<p class="kicker">${escapeHtml(kicker)}</p>`] : []),
    `<h3 class="name" style="--len:${longestWord(data.channel)}">${channel}</h3>`,
    '<div class="name-rule" aria-hidden="true"></div>',
    '</header>',
    '<div class="short cols">',
    `<ul class="facts">${facts.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`,
    ...withQuote(paras, data.pullQuote, 'pq'),
    '</div>',
    '<aside class="scorebox">',
    '<h4>Scores</h4>',
    '<div class="rows">',
    ...AXES.map(([key, label]) =>
      `<div class="row"><span>${label}</span><span class="track"><span class="fill" style="--v:${data.axes[key]}"></span></span><span class="val">${data.axes[key]}</span></div>`),
    '</div>',
    '<div class="overall">',
    `<div class="star star-16${low ? ' low' : ''}"><span class="n">${data.overall}<i>%</i></span><span class="l">OVERALL</span></div>`,
    `<p class="stamp${low ? ' bad' : ''}"><small>C+W VERDICT</small><span>${data.verdict}</span></p>`,
    '</div>',
    '</aside>',
    `<figure class="card"><img src="${cardSrc}" width="744" height="1040" loading="lazy" alt="Player Card of ${channel}: overall ${data.overall}, ${data.verdict}"></figure>`,
    `<p class="after">${goButton('Read the full review', `/reviews/${slug}/`)}</p>`,
  ]);
}

function corner(side, name, nick, overall, cardSrc) {
  const n = escapeHtml(name);
  return `<div class="corner ${side}">` +
    (cardSrc ? `<img src="${cardSrc}" width="744" height="1040" loading="lazy" alt="Player Card of ${n}">` : '') +
    `<div><p class="bname">${n}</p>` +
    (nick ? `<span class="nick">${escapeHtml(nick)}</span>` : '') +
    `<span class="ov">${overall}</span></div></div>`;
}

/**
 * The fight block of `<article class="fight">`. `data` is the frontmatter of
 * the fight file. `cardA` and `cardB` are card addresses, or null for a
 * fighter with no Player Card.
 */
export function fightBlock({ slug, data, paras, cardA, cardB }) {
  const a = data.scoresA;
  const b = data.scoresB;
  const [winName, winScore, loseScore] = data.winner === 'A'
    ? [data.channelA, a.overall, b.overall]
    : [data.channelB, b.overall, a.overall];
  return fence(MARKS.fight, [
    '<header class="ring">',
    corner('ca', data.channelA, data.nickA, a.overall, cardA),
    '<div class="vs-wrap sh" aria-hidden="true"><div class="vs star-12">VS</div></div>',
    corner('cb', data.channelB, data.nickB, b.overall, cardB),
    '</header>',
    '<table class="rounds">',
    '<caption>Round by round</caption>',
    ...AXES.map(([key, label]) =>
      `<tr><td class="v${a[key] > b[key] ? ' w' : ''}">${a[key]}</td>` +
      `<td class="tk l"><i style="--v:${a[key]}"></i></td>` +
      `<th scope="row" class="ax">${label}</th>` +
      `<td class="tk r"><i style="--v:${b[key]}"></i></td>` +
      `<td class="v${b[key] > a[key] ? ' w' : ''}">${b[key]}</td></tr>`),
    '</table>',
    '<div class="short cols">',
    ...withQuote(paras, data.pullQuote, 'pq blue'),
    '</div>',
    '<div class="winner">',
    `<p class="w1"><small>THE WINNER</small>${escapeHtml(winName.toUpperCase())} · ${winScore}–${loseScore}</p>`,
    goButton('Read the full fight', `/vs/${slug}/`),
    '</div>',
  ]);
}

/** The cover fence of Press Start. With no `hero` the fence is empty. */
export function coverBlock(issue) {
  if (!issue.hero) return fence(MARKS.cover, []);
  const title = escapeHtml(issue.title);
  return fence(MARKS.cover, [
    `<figure class="cover"><img src="/covers/${issue.slug}-page.jpg" width="720" height="960" alt="The painted cover of CTRL+WATCH issue ${issue.number}, ${title}"><figcaption>The cover of issue ${issue.number}.</figcaption></figure>`,
  ]);
}

/** The subscribe banner, with the words of today's banner. */
export function subscribeHtml89() {
  return '<aside class="subscribe">' +
    '<h3>NEXT ISSUE, NO ALGORITHM</h3>' +
    '<p>One email per issue — new reviews, the Top 50 shakeup, and whatever Yob is angry about.</p>' +
    '<a class="go" href="/#subscribe"><span>[INSERT COIN ▶] SUBSCRIBE</span></a>' +
    '</aside>';
}

/** The trust legend, with the words of today's legend. */
export function trustHtml89(timeCapsuleLine) {
  const box = (tag, text) => `<div><b>${tag}</b>${text}</div>`;
  return '<div class="legend">' +
    "<h3>WHAT'S REAL HERE</h3>" +
    '<div class="lg">' +
    box('REVIEWS · TOP 50 · BOSS FIGHTS', 'Real channels. Real scores. Real opinions.') +
    box('TIME CAPSULE', timeCapsuleLine) +
    box('LETTERS &amp; STAFF', 'Dramatized. Yob is a green blob.') +
    box('NOW LOADING · RETRO ADS', 'Satire.') +
    box('HIDDEN LEVELS (#001–#016)', 'Fictional channels. Real small-channel picks from #017 onward.') +
    '</div>' +
    '<p class="how"><a href="/about#how-this-is-made">How this magazine is made →</a></p>' +
    '</div>';
}
```

- [ ] **Step 5: Run the test to see it pass**

Run: `node --test test/look89-blocks.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 10`, `pass 10`, `fail 0`.

- [ ] **Step 6: Commit**

```bash
git add scripts/lib/look89-blocks.mjs test/helpers/look89-fixture.mjs test/look89-blocks.test.mjs
git commit -m "feat(look89): the review block, the fight block and the foot blocks" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 4: The skeleton and the fill

**Files:**
- Create: `.claude/skill/ctrlwatch-html-generation/skeleton-89.html`
- Create: `scripts/lib/look89-fill.mjs`
- Test: `test/look89-fill.test.mjs`

**Interfaces:**
- Consumes: `MARKS`; `CutMarkError`, `shortParagraphs`; `profileBlock`, `fightBlock`, `coverBlock`; `replaceFenced(html, startMark, endMark, block)` from `scripts/lib/fenced-inject.mjs` (it is there today; it returns `null` when a mark is missing); `ISSUE`, `REVIEW`, `FIGHT`, `io`, `openIssue` from the test helper.
- Produces, from `scripts/lib/look89-fill.mjs`:
  - `fillIssue(html, issue, io): Promise<{ html: string, cards: string[], problems: string[] }>`
  - `io` is `{ loadReview(slug), loadFight(slug), hasCard(slug), refresh?, cardBase? }`. `loadReview` and `loadFight` return `{ data, body }` or `null`. `hasCard(slug)` says if `public/cards/<slug>.png` is there. `cardBase` is the address of the folder with the card copies; the default is `/issues/<issue.slug>/cards/`.
  - `cards` are the slugs of the cards that the blocks built in this run show. The caller copies them. A block that is already there is left as it is and adds no slug, unless `refresh` is true.
  - When `problems` is not empty, the caller writes nothing.
- Produces: the skeleton. Its class names are the contract between the writer, `_look89.css` (Task 6), `_look89.js` (Task 7) and the gate checks (Task 10). It shows the drawn sign of decision 22 in each of the eight sections of the picture rule (decision 26), and a note names all 23 signs.

- [ ] **Step 1: Write the skeleton**

Create `.claude/skill/ctrlwatch-html-generation/skeleton-89.html`. The text in capitals is for the writer to replace. Each comment is a note for the writer.

```html
<!DOCTYPE html>
<html lang="en" data-look="89">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CTRL+WATCH — Issue #NNN — THE THEME ISSUE</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Jost:ital,wght@0,400;0,500;0,700;1,400;1,500;1,700&display=swap" rel="stylesheet">
<!-- GoatCounter analytics -->
<script data-goatcounter="https://ctrlwatch.goatcounter.com/count"
        async src="//gc.zgo.at/count.js"></script>
<!-- No style code in this file. `npm run ship:issue` adds the style link, the script link and the mode script. -->
</head>
<body>
<div class="page">
<div class="edge" aria-hidden="true"></div>

<header class="mast">
  <div class="mast-line">
    <span>Issue #NNN<span class="long"> · £4.99 / $6.25 · MONTH YEAR</span></span>
    <nav class="site" aria-label="Site"><a href="/">← Home</a> <a href="/archive">Archive</a></nav>
    <span class="modes" role="group" aria-label="Display mode"><button type="button" data-mode="print" aria-pressed="true">PAPER</button><button type="button" data-mode="terminal" aria-pressed="false">TERMINAL</button></span>
  </div>
  <h1 class="logo">CTRL<span class="plus">+</span>WATCH</h1>
  <p class="strap">THE THEME ISSUE</p>
  <!-- One burst. Delete it if the issue has no number to shout. -->
  <div class="burst-wrap sh"><p class="burst star-14"><b>4</b>NEW<br>REVIEWS</p></div>
</header>

<nav class="tabs" role="tablist" aria-label="Issue sections">
  <a class="t on" role="tab" id="tab-press-start" href="#press-start" aria-controls="press-start" aria-selected="true">Press Start</a>
  <a class="t" role="tab" id="tab-now-loading" href="#now-loading" aria-controls="now-loading" aria-selected="false">Now Loading</a>
  <a class="t" role="tab" id="tab-time-capsule" href="#time-capsule" aria-controls="time-capsule" aria-selected="false">Time Capsule</a>
  <a class="t" role="tab" id="tab-player-profiles" href="#player-profiles" aria-controls="player-profiles" aria-selected="false">Player Profiles</a>
  <a class="t" role="tab" id="tab-boss-fight" href="#boss-fight" aria-controls="boss-fight" aria-selected="false">Boss Fight</a>
  <a class="t" role="tab" id="tab-high-scores" href="#high-scores" aria-controls="high-scores" aria-selected="false">High Scores</a>
  <a class="t" role="tab" id="tab-hidden-levels" href="#hidden-levels" aria-controls="hidden-levels" aria-selected="false">Hidden Levels</a>
  <a class="t" role="tab" id="tab-cheat-codes" href="#cheat-codes" aria-controls="cheat-codes" aria-selected="false">Cheat Codes</a>
  <a class="t" role="tab" id="tab-game-over" href="#game-over" aria-controls="game-over" aria-selected="false">Game Over</a>
  <a class="t" role="tab" id="tab-save-point" href="#save-point" aria-controls="save-point" aria-selected="false">Yob's Save Point</a>
  <a class="t" role="tab" id="tab-retro-ads" href="#retro-ads" aria-controls="retro-ads" aria-selected="false">Retro Ads</a>
</nav>

<main>

<!-- THE BREAK RULE, for every section: no more than about 150 words of text in a row.
     Then put a pull quote (blockquote.pq), a box (aside.box), a picture or a heading (h3).
     The gate fails a run above 200 words. -->

<!-- THE PICTURE RULE, for Press Start, Now Loading, Time Capsule, High Scores, Hidden Levels,
     Cheat Codes, Game Over and Yob's Save Point: no more than about 250 words of text with no
     picture. On a phone, that is no more than about one and a half screens. The picture is a drawn sign:
       <figure class="spot sign-NAME" aria-hidden="true"></figure>
     Each Now Loading item, each Hidden Levels entry and each Game Over trend has one sign,
     and one more before a paragraph when its text is above 250 words.
     Press Start, Cheat Codes and each interview have one about every 250 words, before a paragraph.
     Press Start has one more beside its last paragraph, when the text below the last sign is above
     about 150 words: the sign-off and the tiles below the letter show no picture.
     High Scores: the first note below the chart has one sign. After it, a note has one when
     the notes since the last sign are above 250 words.
     Yob's Save Point: a reply of Yob above about 150 words has one sign near its middle, and a
     reply above about 300 words has two. A reply is a narrow column, so its text is long on a
     phone. A notice above 250 words has one. A letter has no sign.
     Retro Ads: each ad has one sign, before its text. It is the picture of the ad: a price
     star is not in the owner's list of pictures.
     Take the sign that fits the subject. Do not use one sign two times in one section
     (in Time Capsule: not two times in one interview).
     The gate fails a run above 350 words with no picture. For the gate, a reply of Yob starts
     with a picture (Yob's face), and the text of the chart is not counted. The gate fails an ad
     that shows no picture.
     Signs: sign-star, sign-gear, sign-hammer, sign-bolt, sign-key, sign-pad, sign-screen,
     sign-play, sign-camera, sign-eye, sign-robot, sign-chat, sign-mail, sign-heart, sign-cash,
     sign-chart, sign-clock, sign-warning, sign-skull, sign-book, sign-column, sign-flask, sign-note. -->

<!-- ================= PRESS START ================= -->
<section class="sec on" id="press-start" role="tabpanel" aria-labelledby="tab-press-start">
  <header class="opener">
    <div class="sticker st-press" aria-hidden="true"><span class="a"></span><span class="b"><small>PRESS</small><span>START &#9658;</span></span></div>
    <div class="opener-head"><p class="label">Editor's letter</p><h2 class="headline">THE TITLE OF THE LETTER</h2></div>
  </header>
  <div class="split">
    <div class="cols">
      <p class="lead">THE FIRST PARAGRAPH. It gets the big first letter.</p>
      <p>THE NEXT PARAGRAPH.</p>
      <blockquote class="pq yellow">A SENTENCE FROM THE LETTER THAT A READER WOULD QUOTE.</blockquote>
      <figure class="spot sign-hammer" aria-hidden="true"></figure>
      <p>THE NEXT PARAGRAPH.</p>
    </div>
    <!-- The painted cover goes between these two marks. A tool fills them. Leave them as they are. -->
    <!-- ctrlwatch:cover:start -->
    <!-- ctrlwatch:cover:end -->
  </div>
  <p class="sign">— The Editor<br>MONTH YEAR</p>
  <!-- Up to five tiles. Each one links to a section of this issue. -->
  <nav class="inside" aria-label="In this issue">
    <h3>IN THIS ISSUE</h3>
    <div class="tiles">
      <a class="tile" href="#player-profiles"><span class="k">Player Profiles</span><span class="h">CHANNEL ENTERS AT #NN</span><span class="d">ONE SHORT LINE.</span></a>
      <a class="tile" href="#boss-fight"><span class="k">Boss Fight</span><span class="h">CHANNEL A vs CHANNEL B</span><span class="d">ONE SHORT LINE.</span></a>
    </div>
  </nav>
</section>

<!-- ================= NOW LOADING ================= -->
<section class="sec" id="now-loading" role="tabpanel" aria-labelledby="tab-now-loading">
  <header class="opener">
    <div class="sticker st-loading" aria-hidden="true"><span class="a"></span><span class="b"><span>NOW</span><span>LOADING</span><i class="lbar"></i></span></div>
    <div class="opener-head"><p class="label">Current events &amp; coming up</p><h2 class="vh">Now Loading</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- Six items. Each one has a drawn sign. Put one box (a number box or a quote) after each second item. -->
  <div class="news">
    <article class="item">
      <span class="num">1</span><span class="tag">THE TAG</span>
      <figure class="spot sign-cash" aria-hidden="true"></figure>
      <h3>THE HEADLINE OF THE ITEM</h3>
      <p>THE TEXT OF THE ITEM, ABOUT 120 WORDS.</p>
    </article>
    <aside class="box numbox">
      <p class="k">THE NUMBER</p>
      <p class="n">8,000</p>
      <p>WHAT THE NUMBER IS, FROM THE ITEM ABOVE.</p>
    </aside>
    <article class="item">
      <span class="num">2</span><span class="tag">THE TAG</span>
      <figure class="spot sign-robot" aria-hidden="true"></figure>
      <h3>THE HEADLINE OF THE ITEM</h3>
      <p>THE TEXT OF THE ITEM.</p>
    </article>
  </div>
</section>

<!-- ================= TIME CAPSULE ================= -->
<section class="sec" id="time-capsule" role="tabpanel" aria-labelledby="tab-time-capsule">
  <header class="opener">
    <div class="sticker st-capsule" aria-hidden="true"><span class="a"></span><span class="b"><i>TIME</i><b>CAPSULE</b></span></div>
    <div class="opener-head"><p class="label">Fictional interviews</p><h2 class="vh">Time Capsule</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- One article for each interview. The warning is the first thing in it.
       The frame shows a drawn sign of the shelf, not a picture of a person.
       Signs: sign-gear, sign-book, sign-star, sign-column, sign-flask, sign-note.
       A speaker tag is not a break: the break rule counts the questions and the
       answers as one run of text. Put an "On the screen" box or a pull quote
       after each exchange, or in a long answer.
       The picture rule: the frame is the first picture. After it, put a drawn sign
       about every 250 words, before a question or an answer. Take the sign that fits
       what the two talk about there. Not a picture of a person. -->
  <article class="interview">
    <aside class="warn"><p>⚠ SATIRICAL / FICTIONAL — FULL NAME did not participate in this Q&amp;A.</p></aside>
    <header class="tc-head">
      <figure class="portrait"><div class="frame sign-gear" aria-hidden="true"></div><figcaption>The NAME OF THE SHELF shelf.</figcaption></figure>
      <div><h3 class="tc-name">NAME</h3><p class="tc-meta">YEARS · WHO THEY WERE · WHERE AND WHEN THEY ANSWER FROM</p></div>
    </header>
    <div class="qa cols">
      <p><span class="who">C+W</span>THE QUESTION.</p>
      <p><span class="who s">NAME</span><span class="dir">[a stage direction]</span> THE ANSWER.</p>
      <aside class="box onscreen"><b>ON THE SCREEN</b>WHAT THE PERSON IS SHOWN, IN ONE OR TWO SENTENCES FROM THE INTERVIEW.</aside>
      <figure class="spot sign-clock" aria-hidden="true"></figure>
      <p><span class="who">C+W</span>THE QUESTION.</p>
      <p><span class="who s">NAME</span>THE ANSWER.</p>
    </div>
    <blockquote class="pq green final">"THE MEMORABLE LAST QUOTE." <cite>— NAME</cite></blockquote>
  </article>
</section>

<!-- ================= PLAYER PROFILES ================= -->
<section class="sec" id="player-profiles" role="tabpanel" aria-labelledby="tab-player-profiles">
  <header class="opener">
    <div class="sticker st-profiles" aria-hidden="true"><span class="a"></span><span class="b"><i>Player</i><b><span>P</span><span>r</span><span>o</span><span>f</span><span>i</span><span>l</span><span>e</span><span>s</span></b></span></div>
    <div class="opener-head"><p class="label">Channel reviews</p><h2 class="vh">Player Profiles</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- One article for each review. Write NO score, NO card and NO review text here.
       A tool fills the article from src/content/reviews/<data-slug>.md.
       You write two things: data-kicker (the label over the name) and Yob's second opinion (opinion only, no fact). -->
  <article class="profile" data-slug="CHANNEL-SLUG" data-kicker="NEW ★ TOP 50 #NN">
    <p class="yob-says">ONE OR TWO SENTENCES OF OPINION FROM YOB. NO FACT.</p>
  </article>
</section>

<!-- ================= BOSS FIGHT ================= -->
<section class="sec" id="boss-fight" role="tabpanel" aria-labelledby="tab-boss-fight">
  <header class="opener">
    <div class="sticker st-boss" aria-hidden="true"><span class="a"></span><span class="a2"></span><span class="sh"><span class="b star-12"><span>BOSS<br>FIGHT</span></span></span></div>
    <div class="opener-head"><p class="label">Head-to-head</p><h2 class="vh">Boss Fight</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- A tool fills this article from src/content/vs/<data-slug>.md. Write nothing in it. -->
  <article class="fight" data-slug="CHANNEL-A-VS-CHANNEL-B"></article>
</section>

<!-- ================= HIGH SCORES ================= -->
<section class="sec" id="high-scores" role="tabpanel" aria-labelledby="tab-high-scores">
  <header class="opener">
    <div class="sticker st-scores" aria-hidden="true"><span class="a"></span><span class="bars"><i>2</i><i>1</i><i>3</i></span><span class="b">HIGH SCORES</span></div>
    <div class="opener-head"><p class="label">The Top 50</p><h2 class="vh">High Scores</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- A real table with 50 rows. Keep the five columns and the class names: tools read them. -->
  <table class="top50-table">
    <thead><tr><th>Rank</th><th>Channel</th><th>Score</th><th>Genre</th><th>Move</th></tr></thead>
    <tbody>
      <tr class="top3"><td class="rank">1</td><td>CHANNEL</td><td class="score">96</td><td class="genre">GENRE</td><td class="movement mv-flat">—</td></tr>
      <tr><td class="rank">4</td><td>CHANNEL</td><td class="score">91</td><td class="genre">GENRE</td><td class="movement mv-up">↑2</td></tr>
      <tr><td class="rank">5</td><td>CHANNEL</td><td class="score">91</td><td class="genre">GENRE</td><td class="movement mv-down">↓1</td></tr>
      <tr class="new-entry"><td class="rank">30</td><td>CHANNEL</td><td class="score">87</td><td class="genre">GENRE</td><td class="movement mv-new">NEW</td></tr>
    </tbody>
  </table>
  <p class="after"><a class="go" href="/top50/"><span>See the live Top 50</span><small>ctrl-watch.xyz/top50/</small></a></p>
  <!-- One note for each movement that needs a reason. -->
  <div class="notes">
    <h3>NOTABLE MOVEMENTS</h3>
    <article class="note"><figure class="spot sign-star" aria-hidden="true"></figure><h4>CHANNEL — NEW AT #NN (SCORE)</h4><p>THE REASON, IN A SHORT PARAGRAPH.</p></article>
  </div>
</section>

<!-- ================= HIDDEN LEVELS ================= -->
<section class="sec" id="hidden-levels" role="tabpanel" aria-labelledby="tab-hidden-levels">
  <header class="opener">
    <div class="sticker st-levels" aria-hidden="true"><span class="a"></span><span class="b"><i>HIDDEN</i><b>LEVELS</b></span><span class="key"></span></div>
    <div class="opener-head"><p class="label">Small-channel discovery</p><h2 class="vh">Hidden Levels</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- One article for each channel. Real channels only. One of them is Yob's pick.
       Each one opens with a drawn sign. -->
  <div class="levels">
    <article class="level">
      <figure class="spot sign-gear" aria-hidden="true"></figure>
      <h3>CHANNEL NAME</h3>
      <p class="meta">~NNNK subs (third-party tracker, MONTH YEAR) · WHAT IT IS</p>
      <p class="handle">search ▶ WORDS THAT FIND THE CHANNEL</p>
      <p>THE FIRST PARAGRAPH.</p>
      <blockquote class="pq green">A SENTENCE FROM THIS ENTRY.</blockquote>
      <p>THE NEXT PARAGRAPH.</p>
    </article>
    <article class="level pick">
      <p class="badge">YOB'S PICK</p>
      <figure class="spot sign-key" aria-hidden="true"></figure>
      <h3>CHANNEL NAME</h3>
      <p class="meta">~NNNK subs (third-party tracker, MONTH YEAR) · WHAT IT IS</p>
      <p class="handle">search ▶ WORDS THAT FIND THE CHANNEL</p>
      <p>THE TEXT.</p>
    </article>
  </div>
</section>

<!-- ================= CHEAT CODES ================= -->
<section class="sec" id="cheat-codes" role="tabpanel" aria-labelledby="tab-cheat-codes">
  <header class="opener">
    <div class="sticker st-cheats" aria-hidden="true"><span class="b"><i>CHEAT</i><b>CODES</b></span><span class="keys"><i>▲</i><i>◄</i><i>▼</i><i>►</i></span></div>
    <div class="opener-head"><p class="label">Special feature</p><h2 class="headline">THE TITLE OF THE FEATURE</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE FEATURE.</p>
  </header>
  <div class="cols">
    <p class="lead">THE FIRST PARAGRAPH.</p>
    <h3>A SUBHEAD</h3>
    <p>A PARAGRAPH.</p>
    <blockquote class="pq">A SENTENCE FROM THE FEATURE.</blockquote>
    <h3>A SUBHEAD</h3>
    <figure class="spot sign-eye" aria-hidden="true"></figure>
    <p>A PARAGRAPH.</p>
    <aside class="box numbox"><p class="k">THE NUMBER</p><p class="n">NN</p><p>WHAT THE NUMBER IS.</p></aside>
    <p>A PARAGRAPH.</p>
  </div>
</section>

<!-- ================= GAME OVER ================= -->
<section class="sec" id="game-over" role="tabpanel" aria-labelledby="tab-game-over">
  <header class="opener">
    <div class="sticker st-over" aria-hidden="true"><span class="b"><i>GAME</i><b>OVER</b></span></div>
    <div class="opener-head"><p class="label">Death of format</p><h2 class="vh">Game Over</h2></div>
    <p class="intro">ONE OR TWO SENTENCES THAT OPEN THE SECTION.</p>
  </header>
  <!-- Five trends. Each one has a drawn sign and ends with its kill shot. -->
  <div class="trends">
    <article class="trend">
      <span class="num">1</span>
      <figure class="spot sign-skull" aria-hidden="true"></figure>
      <h3>THE NAME OF THE TREND</h3>
      <p>THE TEXT, ABOUT 180 WORDS.</p>
      <blockquote class="killshot">THE KILL SHOT: ONE LINE.</blockquote>
    </article>
  </div>
</section>

<!-- ================= YOB'S SAVE POINT ================= -->
<section class="sec" id="save-point" role="tabpanel" aria-labelledby="tab-save-point">
  <header class="opener">
    <div class="sticker st-yob" aria-hidden="true">
      <svg viewBox="0 0 60 60"><ellipse class="yb" cx="30" cy="34" rx="22" ry="20"/><ellipse class="yb" cx="30" cy="22" rx="18" ry="16"/><ellipse class="yf" cx="30" cy="30" rx="17" ry="9"/><circle cx="24" cy="20" r="4.5" fill="#fff" stroke="#131313" stroke-width="1.2"/><circle cx="36" cy="20" r="4.5" fill="#fff" stroke="#131313" stroke-width="1.2"/><circle cx="25" cy="21" r="2" fill="#131313"/><circle cx="37" cy="21" r="2" fill="#131313"/><path d="M 25 29 Q 30 33 35 29" stroke="#131313" stroke-width="1.8" fill="none"/></svg>
      <span class="b">YOB'S<br>SAVE<br>POINT</span></div>
    <div class="opener-head"><p class="label">Reader letters</p><h2 class="vh">Yob's Save Point</h2></div>
    <p class="intro">YOB'S INTRO. — Yob</p>
  </header>
  <div class="letters">
    <div class="mail">
      <!-- One article for each letter. In the reply, the first one to three sentences are the big lines (p.punch). -->
      <article class="letter">
        <p class="from">FROM: NAME — PLACE</p>
        <div class="paper"><p>"THE LETTER."</p></div>
        <div class="reply">
          <p class="punch">THE FIRST ONE TO THREE SENTENCES OF YOB'S REPLY.</p>
          <p>THE NEXT PART OF THE REPLY.</p>
          <!-- The drawn sign of a reply above about 150 words, near its middle. Delete it in a short reply. -->
          <figure class="spot sign-mail" aria-hidden="true"></figure>
          <p>THE REST OF THE REPLY. <span class="yob-sign">— Yob</span></p>
          <p class="stars"><span class="s5">★★★<i>★★</i></span><span class="tagl">THE VERDICT TAG</span></p>
        </div>
      </article>
      <!-- Optional: one notice from Yob, such as the state of the inbox. Delete it if there is none.
           A notice above 250 words has one drawn sign, before a paragraph. -->
      <div class="notice"><h3>THE TITLE OF THE NOTICE</h3><p>THE TEXT OF THE NOTICE.</p></div>
    </div>
    <!-- The coupon. Keep the address and both links. -->
    <aside class="coupon">
      <h3>Write to Yob</h3>
      <p>ONE OR TWO SENTENCES THAT ASK FOR A LETTER.</p>
      <a class="addr" href="mailto:yob@ctrl-watch.xyz">yob@ctrl-watch.xyz</a>
      <p class="lbl">Dear Yob, you are wrong about</p><div class="line"></div><div class="line"></div>
      <p class="lbl">Review this channel next</p><div class="line"></div>
      <p class="send"><a class="go" href="mailto:yob@ctrl-watch.xyz"><span>Send it</span></a></p>
    </aside>
  </div>
</section>

<!-- ================= RETRO ADS ================= -->
<section class="sec" id="retro-ads" role="tabpanel" aria-labelledby="tab-retro-ads">
  <header class="opener">
    <div class="sticker st-ads" aria-hidden="true"><span class="a"></span><span class="sh"><span class="b star-18"><span><i>RETRO</i><b>ADS</b></span></span></span></div>
    <div class="opener-head"><p class="label">Advertisement</p><h2 class="vh">Retro Ads</h2></div>
    <p class="intro">ONE SENTENCE THAT OPENS THE SECTION.</p>
  </header>
  <!-- Three to five ads. Each one has the PARODY AD label, and one drawn sign before its text. -->
  <div class="ads">
    <article class="ad">
      <p class="par">PARODY AD</p>
      <div>
        <h3>THE PRODUCT NAME™</h3>
        <p class="tagline">THE TAGLINE.</p>
        <figure class="spot sign-play" aria-hidden="true"></figure><p>THE TEXT OF THE AD.</p>
        <ul>
          <li>A FEATURE</li>
          <li>A FEATURE</li>
        </ul>
        <p class="fine">*THE SMALL PRINT.</p>
      </div>
      <div class="price-wrap sh"><p class="price star-16"><b>£NN.99</b><small>THE PRICE LINE</small></p></div>
    </article>
  </div>
</section>

</main>

<footer class="foot">
  <p class="copy">© CTRL+WATCH YEAR — Issue #NNN — THE THEME ISSUE</p>
</footer>
</div>
</body>
</html>
```

- [ ] **Step 2: Write the failing test**

Create `test/look89-fill.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillIssue } from '../scripts/lib/look89-fill.mjs';
import { MARKS } from '../scripts/lib/look89.mjs';
import { ISSUE, REVIEW, FIGHT, io, openIssue } from './helpers/look89-fixture.mjs';

const count = (html, needle) => html.split(needle).length - 1;

test('the review block and the fight block are filled from the content files', async () => {
  const { html, cards, problems } = await fillIssue(openIssue(), ISSUE, io());
  assert.deepEqual(problems, []);
  assert.equal(count(html, MARKS.profile[0]), 1);
  assert.equal(count(html, MARKS.fight[0]), 1);
  assert.ok(html.includes('<h3 class="name" style="--len:7">Test Channel</h3>'));
  assert.ok(html.includes('<span class="n">87<i>%</i></span>'));
  assert.ok(html.includes('src="/issues/099/cards/test-channel.png"'));
  // Alpha has a card. Beta has none: its corner shows no picture, and that is not a fault.
  assert.deepEqual(cards.sort(), ['alpha', 'test-channel']);
  assert.ok(!html.includes('cards/beta.png'));
});

test("the writer's words stay in the article, after the block", async () => {
  const { html } = await fillIssue(openIssue(), ISSUE, io());
  const article = /<article class="profile"[\s\S]*?<\/article>/.exec(html)[0];
  assert.ok(article.indexOf(MARKS.profile[1]) < article.indexOf('<p class="yob-says">'));
  assert.ok(article.includes('data-kicker="NEW ★ TOP 50 #NN"'));
  assert.ok(article.includes('<p class="kicker">NEW ★ TOP 50 #NN</p>'));
});

test('a block that is there is not changed by a second run', async () => {
  const first = await fillIssue(openIssue(), ISSUE, io());
  const changed = { ...REVIEW, data: { ...REVIEW.data, overall: 12, verdict: 'GAME OVER' } };
  const second = await fillIssue(first.html, ISSUE, io({ loadReview: async () => changed }));
  assert.equal(second.html, first.html);
  assert.deepEqual(second.cards, []);
});

test('refresh builds the blocks again, and keeps one block in each article', async () => {
  const first = await fillIssue(openIssue(), ISSUE, io());
  const changed = { ...REVIEW, data: { ...REVIEW.data, overall: 12, verdict: 'GAME OVER' } };
  const again = await fillIssue(first.html, ISSUE, io({ refresh: true, loadReview: async () => changed }));
  assert.ok(again.html.includes('<span class="n">12<i>%</i></span>'));
  assert.ok(again.html.includes('<p class="stamp bad">'));
  assert.equal(count(again.html, MARKS.profile[0]), 1);
  assert.equal(count(again.html, '<p class="yob-says">'), 1);
  const same = await fillIssue(first.html, ISSUE, io({ refresh: true }));
  assert.equal(same.html, first.html);
});

test('a slug with no review file is a problem', async () => {
  const { problems } = await fillIssue(openIssue(), ISSUE, io({ loadReview: async () => null }));
  assert.deepEqual(problems, ['the review block "test-channel" has no file src/content/reviews/test-channel.md']);
});

test('a review with no Player Card is a problem that names the repair', async () => {
  const { problems } = await fillIssue(openIssue(), ISSUE, io({ hasCard: () => false }));
  assert.deepEqual(problems, ['no Player Card public/cards/test-channel.png. Run `npm run cards`.']);
});

test('a file with no cut mark is a problem that names the file', async () => {
  const noMark = { ...FIGHT, body: 'Text with no mark.\n' };
  const { problems } = await fillIssue(openIssue(), ISSUE, io({ loadFight: async () => noMark }));
  assert.equal(problems.length, 1);
  assert.ok(problems[0].startsWith('src/content/vs/alpha-vs-beta.md: no cut mark'));
});

test('the cover follows issues.js: empty with no hero, a picture with a hero', async () => {
  const none = await fillIssue(openIssue(), ISSUE, io());
  assert.ok(none.html.includes(`${MARKS.cover[0]}\n${MARKS.cover[1]}`));
  const withHero = await fillIssue(none.html, { ...ISSUE, hero: 'heroes/099-hero.png' }, io());
  assert.ok(withHero.html.includes('<figure class="cover"><img src="/covers/099-page.jpg"'));
  const back = await fillIssue(withHero.html, ISSUE, io());
  assert.equal(back.html, none.html);
});

test('a hero with no cover marks in the file is a problem', async () => {
  const html = openIssue().replace(MARKS.cover[0], '').replace(MARKS.cover[1], '');
  const { problems } = await fillIssue(html, { ...ISSUE, hero: 'heroes/099-hero.png' }, io());
  assert.equal(problems.length, 1);
  assert.ok(problems[0].startsWith('Press Start has no cover marks'));
});
```

- [ ] **Step 3: Run the test to see it fail**

Run: `node --test test/look89-fill.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/look89-fill.mjs`.

- [ ] **Step 4: Write the code**

Create `scripts/lib/look89-fill.mjs`:

```js
/**
 * Fill the open blocks of a new-look issue (design section 7.4): one review
 * block for each `<article class="profile">`, the fight block, and the cover.
 *
 * A review block or a fight block is a copy that is made once. A block that
 * is there stays as it is, unless `refresh` is true.
 */
import { MARKS } from './look89.mjs';
import { CutMarkError, shortParagraphs } from './look89-excerpt.mjs';
import { profileBlock, fightBlock, coverBlock } from './look89-blocks.mjs';
import { replaceFenced } from './fenced-inject.mjs';

const ARTICLE_RE = /<article class="(profile|fight)"([^>]*)>([\s\S]*?)<\/article>/g;

const attr = (attrs, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(attrs)?.[1] ?? '';
const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function withoutFence(inner, [start, end]) {
  const s = inner.indexOf(start);
  const e = inner.indexOf(end);
  return s === -1 || e === -1 ? inner : inner.slice(0, s) + inner.slice(e + end.length);
}

/**
 * @param {string} html   the issue file
 * @param {object} issue  the entry of `src/data/issues.js`
 * @param {object} io     loadReview(slug) and loadFight(slug) give
 *   { data, body } or null; hasCard(slug) says if public/cards/<slug>.png is
 *   there; cardBase is the address of the folder with the issue's card copies.
 * @returns {{ html: string, cards: string[], problems: string[] }}
 *   `cards` are the slugs whose card the caller copies. When `problems` is
 *   not empty the caller writes nothing.
 */
export async function fillIssue(html, issue, io) {
  const { refresh = false, loadReview, loadFight, hasCard } = io;
  const cardBase = io.cardBase ?? `/issues/${issue.slug}/cards/`;
  const problems = [];
  const cards = new Set();
  const cardSrc = (slug) => {
    cards.add(slug);
    return `${cardBase}${slug}.png`;
  };

  async function review(slug, attrs) {
    const file = `src/content/reviews/${slug}.md`;
    const entry = await loadReview(slug);
    if (!entry) return void problems.push(`the review block "${slug}" has no file ${file}`);
    if (!hasCard(slug)) {
      return void problems.push(`no Player Card public/cards/${slug}.png. Run \`npm run cards\`.`);
    }
    return profileBlock({
      slug,
      data: entry.data,
      paras: await shortParagraphs(entry.body, file),
      kicker: decode(attr(attrs, 'data-kicker')),
      issueSlug: issue.slug,
      cardSrc: cardSrc(slug),
    });
  }

  async function fight(slug) {
    const file = `src/content/vs/${slug}.md`;
    const entry = await loadFight(slug);
    if (!entry) return void problems.push(`the fight block "${slug}" has no file ${file}`);
    const card = (s) => (s && hasCard(s) ? cardSrc(s) : null);
    return fightBlock({
      slug,
      data: entry.data,
      paras: await shortParagraphs(entry.body, file),
      cardA: card(entry.data.slugA),
      cardB: card(entry.data.slugB),
    });
  }

  let out = '';
  let last = 0;
  for (const m of html.matchAll(ARTICLE_RE)) {
    const [whole, kind, attrs, inner] = m;
    if (inner.includes(MARKS[kind][0]) && !refresh) continue;
    const slug = attr(attrs, 'data-slug');
    let block;
    try {
      block = kind === 'profile' ? await review(slug, attrs) : await fight(slug);
    } catch (e) {
      if (!(e instanceof CutMarkError)) throw e;
      problems.push(e.message);
    }
    if (!block) continue;
    const rest = withoutFence(inner, MARKS[kind]).trimStart();
    out += html.slice(last, m.index) + `<article class="${kind}"${attrs}>\n${block}\n${rest}</article>`;
    last = m.index + whole.length;
  }
  out += html.slice(last);

  const [coverStart, coverEnd] = MARKS.cover;
  const withCover = replaceFenced(out, coverStart, coverEnd, coverBlock(issue));
  if (withCover !== null) out = withCover;
  else if (issue.hero) {
    problems.push('Press Start has no cover marks. Copy the two `ctrlwatch:cover` lines from the skeleton.');
  }

  return { html: out, cards: [...cards], problems };
}
```

- [ ] **Step 5: Run the test to see it pass**

Run: `node --test test/look89-fill.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 9`, `pass 9`, `fail 0`.

- [ ] **Step 6: Commit**

```bash
git add .claude/skill/ctrlwatch-html-generation/skeleton-89.html scripts/lib/look89-fill.mjs test/look89-fill.test.mjs
git commit -m "feat(look89): the skeleton and the fill of its open blocks" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 5: The tool `npm run inject:look`

**Files:**
- Create: `scripts/inject-issue-look.mjs`
- Create: `test/helpers/look89-repo.mjs`
- Modify: `package.json` (one script)
- Test: `test/look89-cli.test.mjs`

**Interfaces:**
- Consumes: `isLook89`; `fillIssue`; `issues` from `src/data/issues.js`; `gray-matter`.
- Produces: the program `node scripts/inject-issue-look.mjs [--refresh=NNN]`. For each published issue with `look: '89'` it fills `public/issues/NNN/index.html` and copies each card it used from `public/cards/<slug>.png` to `public/issues/NNN/cards/<slug>.png`. It prints `✖ #NNN: <problem>` to stderr and ends with exit code 1 when a problem stops an issue; that issue's file is not written.
- Produces, from `test/helpers/look89-repo.mjs`:
  - `withRepo(use): Promise<void>`: makes a throwaway folder with a copy of `scripts/`, one new-look issue `#099` made from the skeleton, one review file, one fight file and two card files; runs `use(root)`; deletes the folder.
  - `inject(root, name, ...args)`: runs `scripts/inject-issue-<name>.mjs` in that folder and returns the result of `spawnSync` (`status`, `stdout`, `stderr`).
  - `issueFile(root): string`: the issue file of `#099` in that folder.

- [ ] **Step 1: Write the throwaway-repo helper**

Create `test/helpers/look89-repo.mjs`:

```js
// A throwaway copy of the tools with one new-look issue (#099), for the tests
// that run the injectors as programs.
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import matter from 'gray-matter';
import { ISSUE, REVIEW, FIGHT, openIssue } from './look89-fixture.mjs';

/** Make the folder. `use(root)` runs with it; then the folder is deleted. */
export async function withRepo(use) {
  const root = mkdtempSync(join(tmpdir(), 'cw-look89-'));
  const put = (path, content) => {
    mkdirSync(join(root, path, '..'), { recursive: true });
    writeFileSync(join(root, path), content);
  };
  try {
    cpSync('scripts', join(root, 'scripts'), { recursive: true });
    symlinkSync(resolve('node_modules'), join(root, 'node_modules'));
    const issue = { ...ISSUE, date: 'January 2099', subtitle: 'A test issue.', coverColor: '#FFFFFF', tag: 'TEST', rating: null };
    put('src/data/issues.js', `export const issues = [${JSON.stringify(issue)}];\n`);
    put('src/content/reviews/test-channel.md', matter.stringify(REVIEW.body, REVIEW.data));
    put('src/content/vs/alpha-vs-beta.md', matter.stringify(FIGHT.body, FIGHT.data));
    put('public/cards/test-channel.png', 'card 1');
    put('public/cards/alpha.png', 'card 1');
    // The shared files of the issues: _shell.css and, when they are there, _look89.css and _look89.js.
    for (const f of readdirSync('public/issues').filter((n) => n.startsWith('_'))) {
      put(`public/issues/${f}`, readFileSync(`public/issues/${f}`));
    }
    put('public/issues/099/index.html', openIssue());
    await use(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

/** Run one injector in the folder, as `npm run inject:<name>` does. */
export const inject = (root, name, ...args) =>
  spawnSync('node', [`scripts/inject-issue-${name}.mjs`, ...args], { cwd: root, encoding: 'utf8' });

export const issueFile = (root) => readFileSync(join(root, 'public/issues/099/index.html'), 'utf8');
```

- [ ] **Step 2: Write the failing test**

Create `test/look89-cli.test.mjs`:

```js
// `npm run inject:look` as a program, in a throwaway copy of the tools.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { MARKS } from '../scripts/lib/look89.mjs';
import { REVIEW } from './helpers/look89-fixture.mjs';
import { withRepo, inject, issueFile } from './helpers/look89-repo.mjs';

test('inject:look fills the blocks and copies the cards; a second run changes nothing', () => withRepo((root) => {
  const first = inject(root, 'look');
  assert.equal(first.status, 0, first.stderr);
  const html = issueFile(root);
  assert.ok(html.includes(MARKS.profile[0]) && html.includes(MARKS.fight[0]));
  assert.equal(readFileSync(join(root, 'public/issues/099/cards/test-channel.png'), 'utf8'), 'card 1');
  assert.ok(existsSync(join(root, 'public/issues/099/cards/alpha.png')), "the fighter's card copy");
  assert.ok(!existsSync(join(root, 'public/issues/099/cards/beta.png')), 'Beta has no card');
  assert.equal(inject(root, 'look').status, 0);
  assert.equal(issueFile(root), html);
}));

test('inject:look stops, and writes nothing, when a review file has no cut mark', () => withRepo((root) => {
  writeFileSync(join(root, 'src/content/reviews/test-channel.md'), matter.stringify('No mark here.\n', REVIEW.data));
  const before = issueFile(root);
  const run = inject(root, 'look');
  assert.equal(run.status, 1);
  assert.match(run.stderr, /#099: src\/content\/reviews\/test-channel\.md: no cut mark/);
  assert.equal(issueFile(root), before);
}));

test('a block and its card copy are made once; --refresh makes them again', () => withRepo((root) => {
  assert.equal(inject(root, 'look').status, 0);
  // Next year: a new score and a new card.
  const rescored = { ...REVIEW.data, overall: 12, verdict: 'GAME OVER' };
  writeFileSync(join(root, 'src/content/reviews/test-channel.md'), matter.stringify(REVIEW.body, rescored));
  writeFileSync(join(root, 'public/cards/test-channel.png'), 'card 2');
  const copy = () => readFileSync(join(root, 'public/issues/099/cards/test-channel.png'), 'utf8');

  assert.equal(inject(root, 'look').status, 0);
  assert.ok(issueFile(root).includes('<span class="n">87<i>%</i></span>'), 'a plain run keeps the old block');
  assert.equal(copy(), 'card 1', 'a plain run keeps the old card copy');

  assert.equal(inject(root, 'look', '--refresh=099').status, 0);
  assert.ok(issueFile(root).includes('<span class="n">12<i>%</i></span>'), '--refresh builds the block again');
  assert.equal(copy(), 'card 2');

  const wrong = inject(root, 'look', '--refresh=021');
  assert.equal(wrong.status, 1, 'an issue that is not a new-look issue is refused');
  assert.match(wrong.stderr, /--refresh=021: no published new-look issue has that number/);
}));
```

- [ ] **Step 3: Run the test to see it fail**

Run: `node --test test/look89-cli.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 3`, `fail 3`. The tool file is not there, so each run ends with status 1 and the message `Cannot find module`.

- [ ] **Step 4: Write the tool**

Create `scripts/inject-issue-look.mjs`:

```js
#!/usr/bin/env node
/**
 * Fill the open blocks of each new-look issue (`look: '89'` in issues.js):
 * the review blocks from src/content/reviews/, the fight block from
 * src/content/vs/, and the painted cover from `issue.hero`. It also copies
 * the Player Cards of the issue to public/issues/NNN/cards/.
 *
 * A review block or a fight block is made once. A later run leaves it as it
 * is, so a new score next year does not change an old issue.
 *
 *   npm run inject:look                     fill the blocks that are empty
 *   npm run inject:look -- --refresh=023    build the blocks of #023 again
 *                                           (before the merge only)
 *
 * It stops with exit code 1, and writes nothing for that issue, when a block
 * names a slug with no file, a file has no cut mark, or a card is missing.
 */
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import { issues } from '../src/data/issues.js';
import { isLook89 } from './lib/look89.mjs';
import { fillIssue } from './lib/look89-fill.mjs';

const refreshSlug = process.argv.find((a) => a.startsWith('--refresh='))?.split('=')[1] ?? null;

async function load(dir, slug) {
  const file = `src/content/${dir}/${slug}.md`;
  if (!slug || !existsSync(file)) return null;
  const { data, content } = matter(await readFile(file, 'utf8'));
  return { data, body: content };
}

const targets = issues.filter((i) => i.published && isLook89(i) && (!refreshSlug || i.slug === refreshSlug));
if (refreshSlug && !targets.length) {
  console.error(`✖ --refresh=${refreshSlug}: no published new-look issue has that number.`);
  process.exit(1);
}

let failed = false;
for (const issue of targets) {
  const file = `public/issues/${issue.slug}/index.html`;
  const before = await readFile(file, 'utf8');
  const { html, cards, problems } = await fillIssue(before, issue, {
    refresh: issue.slug === refreshSlug,
    loadReview: (slug) => load('reviews', slug),
    loadFight: (slug) => load('vs', slug),
    hasCard: (slug) => existsSync(`public/cards/${slug}.png`),
  });
  if (problems.length) {
    failed = true;
    for (const p of problems) console.error(`✖ #${issue.slug}: ${p}`);
    console.error(`  ${file} — not written`);
    continue;
  }
  await mkdir(`public/issues/${issue.slug}/cards`, { recursive: true });
  for (const slug of cards) {
    await copyFile(`public/cards/${slug}.png`, `public/issues/${issue.slug}/cards/${slug}.png`);
  }
  if (html !== before) {
    await writeFile(file, html);
    console.log(`+ ${file} (${cards.length} card copies)`);
  } else {
    console.log(`= ${file} — nothing to fill`);
  }
}

console.log(`\nDone. New-look issues: ${targets.length}.`);
process.exit(failed ? 1 : 0);
```

- [ ] **Step 5: Add the npm script**

In `package.json`, add one line after the line `"inject:tabhash": "node scripts/inject-issue-tabhash.mjs",`:

```json
    "inject:look": "node scripts/inject-issue-look.mjs",
```

- [ ] **Step 6: Run the test to see it pass**

Run: `node --test test/look89-cli.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 3`, `pass 3`, `fail 0`.

- [ ] **Step 7: Run the tool on the real repo**

Run: `npm run inject:look 2>&1 | tail -1`
Expected: `Done. New-look issues: 0.` No issue has `look: '89'` yet, so the tool does nothing.

- [ ] **Step 8: Commit**

```bash
git add package.json scripts/inject-issue-look.mjs test/helpers/look89-repo.mjs test/look89-cli.test.mjs
git commit -m "feat(look89): the tool inject:look" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 6: The style file

**Files:**
- Create: `public/issues/_look89.css`
- Test: `test/look89-css.test.mjs`

**Interfaces:**
- Consumes: `SECTIONS` (the test checks a colour rule and a sticker rule for each section); `SIGNS`; the skeleton (the test checks that it names each sign); the class names of the skeleton (Task 4) and of the blocks (Task 3). The test also uses `fillIssue`, `subscribeHtml89`, `trustHtml89` and, from the test helper, `ISSUE`, `io`, `openIssue`, to make the page that it checks the weight of the rules on.
- Produces: `public/issues/_look89.css`. It styles a page only by class name and by section id. The dark look is `html.mode-terminal`. One section shows at a time only under `html.tabs-on`, a class that the script of Task 7 adds; with no script all sections show. Two CSS variables are set in the markup by the block builders and read here: `--v` (a score from 0 to 100, on `.fill` and on `.tk i`) and `--len` (the length of the longest word of a review name, on `h3.name`). The script of Task 7 sets `--len` on each `.headline` and each `.tc-name` (decision 16).

A test cannot see a look. The test of this task checks what a test can know: the colours of design 4.1, the 11.5px floor, no animation, no soft shadow, a rule for each sticker, the size rules of a review name, a headline and an interview name, the font for the long-mark letters, a contrast of 4.5:1 or more for ten colour pairs in both looks, that no rule for a bare tag beats a class rule (decision 15), the rules of the drawn sign and a drawing for each name in `SIGNS` (decision 22), and the wide last card (decision 25). The look itself is checked on screenshots in Task 11, against the mockup.

The file is a port of the style block of the mockup, with these changes: the selectors follow the skeleton; `cqw` units are `vw`; the phone rules are `@media (max-width: 720px)`; the burst shapes are four fixed `clip-path` classes; the three stickers of decision 5, the signs of decisions 7 and 22, the wide last card of decision 25 and the Yob picture of decision 6 are new.

- [ ] **Step 1: Write the failing test**

Create `test/look89-css.test.mjs`:

```js
// What a test can know about public/issues/_look89.css: the colours of the
// design, and the rules "no small text" and "no animation". The look itself
// is checked on screenshots.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SECTIONS, SIGNS } from '../scripts/lib/look89.mjs';
import { fillIssue } from '../scripts/lib/look89-fill.mjs';
import { subscribeHtml89, trustHtml89 } from '../scripts/lib/look89-blocks.mjs';
import { ISSUE, SKELETON, io, openIssue } from './helpers/look89-fixture.mjs';

// The rules of the file, with the comments taken out.
const css = readFileSync('public/issues/_look89.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const block = (selector) => new RegExp(`(?:^|\\n)${selector.replace(/[.:]/g, '\\$&')} \\{([\\s\\S]*?)\\n\\}`).exec(css)?.[1] ?? '';
const token = (text, name) => new RegExp(`--${name}: (#[0-9A-Fa-f]{6});`).exec(text)?.[1];

// Design section 4.1.
const COLOURS = {
  paper: ['#FBF8EF', '#0A0A12'], ink: ['#131313', '#E6E6EE'], panel: ['#FFFFFF', '#171724'],
  block: ['#131313', '#000000'], red: ['#E5252A', '#FF5A36'], blue: ['#1397DD', '#00D8F0'],
  pink: ['#FF2D8E', '#FF3DB4'], yellow: ['#FFD400', '#FFE600'], green: ['#19B24B', '#39FF14'],
  shadow: ['#131313', '#3D3D5C'],
};

test('the colours are the colours of the design, for paper and for dark', () => {
  const paper = block(':root');
  const dark = block('html.mode-terminal');
  for (const [name, [onPaper, onDark]] of Object.entries(COLOURS)) {
    assert.equal(token(paper, name), onPaper, `--${name} on paper`);
    assert.equal(token(dark, name), onDark, `--${name} in dark`);
  }
});

test('a print uses the paper colours, also from the dark look', () => {
  const print = css.slice(css.indexOf('@media print'));
  for (const [name, [onPaper]] of Object.entries(COLOURS)) assert.equal(token(print, name), onPaper, `--${name}`);
  assert.ok(print.includes('html.tabs-on .sec:not(.on) { display: block; }'), 'all sections show in a print');
});

test('each section has its colour and its sticker', () => {
  for (const s of SECTIONS) {
    assert.ok(css.includes(`#${s.id}`), `no colour rule for #${s.id}`);
    assert.ok(css.includes(`[href="#${s.id}"]`), `no colour rule for the tab of ${s.id}`);
    assert.ok(css.includes(`.${s.sticker} `), `no rule for the sticker .${s.sticker}`);
  }
});

test('with no script all sections show; with the script one section shows', () => {
  assert.ok(css.includes('html.tabs-on .sec:not(.on) { display: none; }'));
  assert.ok(!/(^|\n)\.sec(:not\(\.on\))? \{[^}]*display: none/.test(css), 'a section is hidden with no script');
});

test('the four burst shapes are fixed in the file', () => {
  for (const n of [12, 14, 16, 18]) assert.match(css, new RegExp(`\\.star-${n} \\{ clip-path: polygon\\(`));
});

test('no text is smaller than 11.5px', () => {
  const sizes = [
    ...css.matchAll(/font-size: (?:clamp\()?([\d.]+)px/g),
    ...css.matchAll(/font: (?:italic )?\d00 ([\d.]+)px/g),
  ].map((m) => Number(m[1]));
  assert.ok(sizes.length > 100, `only ${sizes.length} sizes found`);
  assert.deepEqual(sizes.filter((px) => px < 11.5), []);
});

test('the look has no animation, no glow and no rule for an old issue', () => {
  assert.ok(!/animation|transition|@keyframes/.test(css), 'animation');
  // A hard shadow has no blur: "Xpx Ypx 0 colour".
  for (const m of css.matchAll(/(?:text-shadow|box-shadow): ([^;]+);/g)) {
    for (const part of m[1].split(/,\s*/)) assert.match(part, /^-?[\d.]+px -?[\d.]+px 0 /, `a soft shadow: ${m[0]}`);
  }
  assert.ok(!/section-panel|mode-print|tc-interview|hl-card/.test(css), 'a class of the old look');
});

test('the size of a review name follows the length of its longest word', () => {
  // The review block writes --len on the name. A long name of one word gets
  // smaller letters and stays whole; it is never smaller than 26px.
  assert.match(css, /\.name \{[^}]*font-size: clamp\(26px, calc\(var\(--fit-w\) \/ \(var\(--len, 8\) \* \.8\)\), var\(--name-max\)\);/);
  assert.equal([...css.matchAll(/--fit-w: /g)].length, 2, 'one page width for a desktop and one for a phone');
});

test('the name above an interview follows the length of its longest word', () => {
  // The page script writes --len on the name too. "Buckminster" went off a
  // phone screen: a grid column of `1fr` is as wide as its longest word.
  assert.match(css, /\.tc-name \{[^}]*font-size: clamp\(20px, calc\(var\(--tc-w\) \/ \(var\(--len, 8\) \* \.8\)\), clamp\(34px, 6vw, 68px\)\);/);
  assert.match(css, /\.tc-name \{[^}]*overflow-wrap: anywhere;/);
  assert.equal([...css.matchAll(/--tc-w: /g)].length, 2, 'one name width for a desktop and one for a phone');
  const heads = [...css.matchAll(/\.tc-head \{[^}]*grid-template-columns: ([^;]+);/g)].map((m) => m[1]);
  assert.deepEqual(heads, ['150px minmax(0, 1fr)', '96px minmax(0, 1fr)']);
});

test('the size of a headline follows the length of its longest word', () => {
  // The page script writes --len on a headline. A long word gets smaller
  // letters. With no script the word breaks. No letter leaves the page.
  assert.match(css, /\.headline \{[^}]*font-size: clamp\(22px, calc\(var\(--head-w\) \/ \(var\(--len, 6\) \* \.8\)\), var\(--head-max\)\);/);
  assert.match(css, /\.headline \{[^}]*overflow-wrap: anywhere;/);
  assert.equal([...css.matchAll(/--head-w: /g)].length, 2, 'one headline width for a desktop and one for a phone');
  // The text column of an opener can get narrower than its longest word.
  assert.equal([...css.matchAll(/\.opener \{[^}]*grid-template-columns: \d+px minmax\(0, 1fr\);/g)].length, 2);
});

test('a part that sticks out of a card does not go above the card', () => {
  // The cards flow in columns. The part of a number or of a badge that is
  // above its card goes to the foot of the column before.
  const top = (selector) => Number(new RegExp(`(?:^|\\n)${selector} \\{[^}]*\\btop: (-?[\\d.]+)px`).exec(css)?.[1]);
  assert.ok(top('\\.trend \\.num') >= -3, 'the number of a trend (the edge of the card is 3px)');
  assert.ok(top('\\.badge') >= -12, "Yob's pick badge (the colour bar of the card is 12px)");
});

test('the letters with a long mark do not come from Jost', () => {
  // Jost draws the mark of ā ē ī ō ū beside the letter. A font of the device draws these ten letters.
  const face = /@font-face \{([^}]*)\}/.exec(css)?.[1] ?? '';
  assert.match(face, /font-family: 'CW Long Marks';/);
  assert.match(face, /unicode-range: U\+0100-0101, U\+0112-0113, U\+012A-012B, U\+014C-014D, U\+016A-016B, U\+02BB-02BF;/);
  assert.ok(/local\(/.test(face) && !/url\(/.test(face), 'no file loads for these letters');
  const uses = [...css.matchAll(/[^;{}]*'Jost'[^;}]*/g)].map((m) => m[0].trim());
  assert.ok(uses.length >= 4, `only ${uses.length} rules name Jost`);
  for (const use of uses) assert.match(use, /'CW Long Marks', 'Jost'/, use);
});

test('a tab or a tile takes the label colour of its own section', () => {
  // A tile inside Press Start links to another section. It took the white
  // label colour of Press Start on its own yellow, green or pink.
  const rules = [...css.matchAll(/^#[a-z-]+,[^{]*\[href="#[a-z-]+"\] \{([^}]*)\}/gm)].map((m) => m[1]);
  assert.equal(rules.length, 6);
  for (const body of rules) assert.match(body, /--c: var\(--[a-z]+\); --on-c: var\(--[a-z-]+\);/);
});

test('a mark before a text keeps its space', () => {
  // In CSS a space after an escape ends the escape: '\25B2 ' is a mark with no space.
  assert.doesNotMatch(css, /content: '\\[0-9A-Fa-f]{1,6} '/);
  assert.match(css, /figcaption::before \{ content: '\\25B2' ' ';/);
  assert.match(css, /\.ad li::before \{ content: '\\2605' ' ';/);
  assert.match(css, /\.yob-sign \{[^}]*margin-left: \.25em;/);
});

test('small letters get a small shadow', () => {
  // A 6px shadow under a 38px name on a phone fills the letters.
  assert.match(css, /\.name \{[^}]*filter: drop-shadow\(min\(6px, \.1em\) min\(6px, \.1em\) 0 var\(--shadow\)\);/);
  // The dots of a name get smaller with the letters, below 50px.
  assert.match(css, /\.name \{[^}]*radial-gradient\(circle, rgba\(0,0,0,\.9\) min\(1\.7px, \.034em\), transparent min\(2\.2px, \.044em\)\) 0 0 \/ min\(10px, \.2em\) min\(10px, \.2em\), var\(--red\);/);
  assert.match(css, /\n  \.ad h3 \{ -webkit-text-stroke-width: 1\.2px; text-shadow: 3px 3px 0 var\(--on-color\); \}/, 'the phone rule of an ad title');
  // A long word in a headline gets letters of about 23px on a phone. A 3px shadow fills them.
  assert.match(css, /\.headline \{[^}]*filter: drop-shadow\(min\(4px, \.07em\) min\(4px, \.07em\) 0 var\(--shadow\)\);/);
  assert.doesNotMatch(css, /\.headline \{[^}]*text-shadow/);
});

test('with an odd number of cards, the last card is as wide as the page', () => {
  // Cards do not split. So five cards in two columns leave a hole as high as one card.
  const from = css.indexOf('@media (min-width: 721px) {');
  assert.ok(from > 0, 'one block of rules for a desktop');
  const wide = css.slice(from, css.indexOf('\n}\n', from));
  assert.match(wide, /\.level:last-child:nth-child\(odd\), \.trend:last-child:nth-child\(odd\) \{ column-span: all; columns: 2; column-gap: 30px; \}/);
  // The title bar of a trend goes across both columns, and the sign stands on the top edge.
  assert.match(wide, /\.trend:last-child:nth-child\(odd\) h3 \{ column-span: all; padding-right: 96px; \}/);
  assert.match(wide, /\.trend:last-child:nth-child\(odd\) \.spot \{ float: none; position: absolute; right: 12px; top: -20px; width: 64px; margin: 0; \}/);
  // A browser drops the bottom margin of the last card of a column. So the gap above the wide card is its own margin.
  assert.match(wide, /\.level:nth-last-child\(2\):nth-child\(even\), \.trend:nth-last-child\(2\):nth-child\(even\) \{ margin-bottom: 0; \}/);
  assert.match(wide, /\.level:nth-last-child\(2\):nth-child\(even\) \+ \.level, \.trend:nth-last-child\(2\):nth-child\(even\) \+ \.trend \{ margin-top: 32px; \}/);
});

test('a sign in an ad is a white box: the ad is yellow, and so is the sign', () => {
  assert.match(css, /\n\.ad \.spot \{ background: #fff; border-color: var\(--on-color\); box-shadow: 5px 5px 0 var\(--red\); \}/);
  assert.match(css, /\n\.ad:nth-of-type\(even\) \.spot \{ transform: rotate\(-4deg\); \}/);
  // The sign stands beside the text of the ad, not beside a short tagline.
  assert.match(css, /\n\.ad \.tagline \{ display: table; \}/);
});

test('a pull quote starts below a drawn sign', () => {
  // The sign floats at the right. A quote that starts beside it gets narrow, and its box covers the foot of the sign.
  assert.match(css, /\n\.pq \{ clear: right; /);
});

test('a wide Now Loading item sets its text in columns', () => {
  // The last item of a row grows to the full row. One column of text across the page is hard to read.
  assert.match(css, /\.item \{[^}]*columns: 300px;/);
  assert.match(css, /\.item h3 \{[^}]*column-span: all;/);
  assert.match(css, /\.news \.numbox \{[^}]*align-self: center;/);
  assert.match(css, /\.sec > \.cols \{ margin-bottom: 24px; \}/);
});

test('the drawn sign of a text section is a small picture that the text flows round', () => {
  // The frame of an interview and the sign of a text section take their drawing from one list.
  assert.match(css, /\.frame::before, \.spot::before \{[^}]*mask: var\(--sign\) center \/ contain no-repeat;/);
  assert.match(css, /\n\.spot \{ float: right;[^}]*background: var\(--yellow\);[^}]*box-shadow: 5px 5px 0 var\(--c\);/);
  // The cards flow in columns: a sign does not go above its card (see the test of the badge).
  assert.match(css, /\n\.spot \{[^}]*margin: 4px /);
  // In a Now Loading item the sign stands on the top edge. The tag keeps clear of it.
  assert.match(css, /\.item \.spot \{[^}]*position: absolute; right: 12px; top: -20px; width: 64px;/);
  assert.match(css, /\.item \.tag \{ max-width: calc\(100% - 120px\); \}/);
  assert.match(css, /\n  \.spot \{ width: 76px; \}/, 'the phone rule');
});

test('a sign in a narrow box is small, and the box holds it', () => {
  // A note below the chart, a reply of Yob and a notice are narrow: the text keeps room beside the sign.
  assert.match(css, /\.note \.spot, \.reply \.spot, \.notice \.spot \{ width: 72px; margin: 2px 2px 10px 14px; \}/);
  // The sign floats. A box that is a block of its own grows to hold it, so the sign does not hang out below.
  assert.match(css, /\.note, \.reply, \.notice \{ display: flow-root; \}/);
  const phone = css.slice(css.indexOf('@media (max-width: 720px) {'));
  assert.match(phone, /\.item \.spot, \.note \.spot, \.reply \.spot, \.notice \.spot \{ width: 60px; \}/);
});

test('each sign has its drawing, and the skeleton names each sign', () => {
  const skeleton = readFileSync(SKELETON, 'utf8');
  assert.equal(new Set(SIGNS).size, SIGNS.length);
  for (const name of SIGNS) {
    assert.ok(skeleton.includes(`sign-${name}`), `the skeleton does not name sign-${name}`);
    // The star is the drawing of a frame or a spot with no other sign.
    if (name !== 'star') assert.ok(css.includes(`.sign-${name}::before { --sign: url("data:image/svg+xml,`), `no drawing for sign-${name}`);
  }
  const drawn = [...css.matchAll(/\.sign-([a-z]+)::before/g)].map((m) => m[1]);
  assert.deepEqual(drawn.filter((name) => !SIGNS.includes(name)), [], 'a drawing that the list does not name');
});

test('the subscribe button has one arrow', () => {
  // The words of the button have an arrow. The arrow that a button adds is off.
  assert.match(css, /\.subscribe \.go span::after \{ content: none; \}/);
});

test('a deep link to a section leaves the page at the top', () => {
  // The browser scrolls to the section that the address names. This margin
  // stops that scroll at the top of the page, so the masthead stays in view.
  assert.match(css, /html\.tabs-on \.sec \{ scroll-margin-top: 100000px; \}/);
});

// ---------- Contrast (design section 4: small text on a colour block is above 4.5:1) ----------
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('small text has a contrast above 4.5:1, on paper and in the dark look', () => {
  // The colour of the text, then the colour behind it.
  const PAIRS = [
    ['on-red', 'red'], ['on-color', 'blue'], ['on-color', 'pink'], ['on-color', 'yellow'], ['on-color', 'green'],
    ['on-block', 'block'], ['yellow', 'block'], ['ink', 'panel'], ['ink', 'paper'], ['muted', 'paper'],
  ];
  for (const [look, text] of [['paper', block(':root')], ['dark', block('html.mode-terminal')]]) {
    for (const [fg, bg] of PAIRS) {
      const r = ratio(token(text, fg), token(text, bg));
      assert.ok(r > 4.5, `${look}: --${fg} on --${bg} is ${r.toFixed(2)}:1`);
    }
  }
  // Three small labels had a pair that is not in the list: green on white, and yellow on red (two times).
  assert.match(css, /\.yob-says::before \{[^}]*background: var\(--green\); color: var\(--on-color\);/);
  assert.ok(!/\.star \.l[^{]*\{[^}]*color:/.test(css), 'the label in the star takes the colour of the star');
  assert.match(css, /\.st-press \.b small \{[^}]*color: var\(--on-red\);/);
});

// ---------- The weight of a rule ----------
// `.ad p` has more weight than `.tagline`. So a `p.tagline` inside `.ad` gets
// the margin of `.ad p`, and its own margin is lost. The file writes such a
// rule as `:where(.ad) p`, which has less weight than a class rule.

const VOID = new Set(['img', 'br', 'hr', 'meta', 'link', 'input']);

/** Each element of `html`: its tag, its classes, and the classes of the elements round it. */
function elements(html) {
  const out = [];
  const stack = [];
  for (const m of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/)?([a-z][a-z0-9]*)\b([^>]*)>/gi)) {
    const tag = m[2].toLowerCase();
    if (m[1]) {
      while (stack.length && stack.pop().tag !== tag);
      continue;
    }
    const classes = (/\bclass="([^"]*)"/.exec(m[3])?.[1] ?? '').split(/\s+/).filter(Boolean);
    out.push({ tag, classes, around: stack.flatMap((s) => s.classes) });
    if (!VOID.has(tag)) stack.push({ tag, classes });
  }
  return out;
}

/** The rules of the file: one entry for each selector, with the names of its properties. */
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(([, selectors, body]) => {
  const props = [...body.matchAll(/(?:^|;)\s*([a-z-]+):/g)].map((p) => p[1]);
  return selectors.split(',').map((s) => ({ selector: s.trim(), props }));
});

test('a rule for a bare tag inside a block does not beat the class rule of an element', async () => {
  // The page a writer makes: the skeleton with its blocks filled, and the two foot blocks.
  const { html: page } = await fillIssue(openIssue(), ISSUE, io());
  const html = `${page}<div class="page">${subscribeHtml89()}${trustHtml89('Fiction.')}</div>`;

  const own = new Map(); // class -> the properties of its rule `.class`
  const inside = []; // the rules `.block tag`
  for (const r of rules) {
    let m;
    if ((m = /^\.([\w-]+)$/.exec(r.selector))) own.set(m[1], [...(own.get(m[1]) ?? []), ...r.props]);
    else if ((m = /^\.([\w-]+) ([a-z][a-z0-9]*)$/.exec(r.selector))) inside.push({ block: m[1], tag: m[2], props: r.props });
  }
  assert.ok(own.size > 100 && elements(html).length > 300, 'the test reads the rules and the page');

  const clashes = new Set();
  for (const el of elements(html)) {
    for (const rule of inside) {
      if (rule.tag !== el.tag || !el.around.includes(rule.block)) continue;
      for (const cls of el.classes) {
        for (const prop of rule.props) {
          if ((own.get(cls) ?? []).includes(prop)) clashes.add(`.${rule.block} ${rule.tag} beats .${cls} (${prop})`);
        }
      }
    }
  }
  assert.deepEqual([...clashes].sort(), []);
});
```

- [ ] **Step 2: Run the test to see it fail**

Run: `node --test test/look89-css.test.mjs`
Expected: FAIL with `ENOENT: no such file or directory, open 'public/issues/_look89.css'`.

- [ ] **Step 3: Write the style file**

Create `public/issues/_look89.css`:

```css
/* CTRL+WATCH new look ("Loud 1989") for issues with <html data-look="89">.
   Design: docs/superpowers/specs/2026-12-24-new-look-design.md, section 4.
   No rule here is for an old issue. Old issues use _shell.css.
   The look has no animation, no glow and no text below 11.5px. */

/* ---------- 1. tokens (design 4.1) ---------- */
:root {
  --paper: #FBF8EF; --ink: #131313; --panel: #FFFFFF; --block: #131313;
  --red: #E5252A; --blue: #1397DD; --pink: #FF2D8E; --yellow: #FFD400; --green: #19B24B;
  --shadow: #131313;
  --on-block: #FFFFFF; --on-color: #131313; --on-red: #FFFFFF; --muted: #5B574E; --rule: #131313;
  --on-c: var(--on-color);
  --yob: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 73 60'%3E%3Cg fill='%2319B24B' stroke='%23131313' stroke-width='2.5'%3E%3Cellipse cx='30' cy='34' rx='22' ry='20'/%3E%3Cellipse cx='30' cy='22' rx='18' ry='16'/%3E%3C/g%3E%3Cellipse cx='30' cy='30' rx='17' ry='9' fill='%2319B24B'/%3E%3Cg fill='%23fff' stroke='%23131313' stroke-width='1.5'%3E%3Ccircle cx='24' cy='20' r='4.5'/%3E%3Ccircle cx='36' cy='20' r='4.5'/%3E%3C/g%3E%3Ccircle cx='25' cy='21' r='2' fill='%23131313'/%3E%3Ccircle cx='37' cy='21' r='2' fill='%23131313'/%3E%3Cpath d='M25 29Q30 33 35 29' stroke='%23131313' stroke-width='2.2' fill='none'/%3E%3Cpath d='M73 36L62 44L73 52Z' fill='%23131313'/%3E%3C/svg%3E");
}
html.mode-terminal {
  --paper: #0A0A12; --ink: #E6E6EE; --panel: #171724; --block: #000000;
  --red: #FF5A36; --blue: #00D8F0; --pink: #FF3DB4; --yellow: #FFE600; --green: #39FF14;
  --shadow: #3D3D5C;
  --on-block: #E6E6EE; --on-color: #0A0A12; --on-red: #0A0A12; --muted: #A0A0B6; --rule: #E6E6EE;
  --yob: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 73 60'%3E%3Cg fill='%2339FF14' stroke='%23E6E6EE' stroke-width='2.5'%3E%3Cellipse cx='30' cy='34' rx='22' ry='20'/%3E%3Cellipse cx='30' cy='22' rx='18' ry='16'/%3E%3C/g%3E%3Cellipse cx='30' cy='30' rx='17' ry='9' fill='%2339FF14'/%3E%3Cg fill='%23fff' stroke='%23131313' stroke-width='1.5'%3E%3Ccircle cx='24' cy='20' r='4.5'/%3E%3Ccircle cx='36' cy='20' r='4.5'/%3E%3C/g%3E%3Ccircle cx='25' cy='21' r='2' fill='%23131313'/%3E%3Ccircle cx='37' cy='21' r='2' fill='%23131313'/%3E%3Cpath d='M25 29Q30 33 35 29' stroke='%23131313' stroke-width='2.2' fill='none'/%3E%3Cpath d='M73 36L62 44L73 52Z' fill='%23E6E6EE'/%3E%3C/svg%3E");
}

/* The colour of each section (design 4.4). A tab and a tile take the colour of the section they link to.
   Each rule sets the label colour too: a tile inside Press Start must not take the white of Press Start. */
#press-start, #boss-fight, [href="#press-start"], [href="#boss-fight"] { --c: var(--red); --on-c: var(--on-red); }
#now-loading, #high-scores, [href="#now-loading"], [href="#high-scores"] { --c: var(--blue); --on-c: var(--on-color); }
#time-capsule, #hidden-levels, [href="#time-capsule"], [href="#hidden-levels"] { --c: var(--green); --on-c: var(--on-color); }
#player-profiles, #retro-ads, [href="#player-profiles"], [href="#retro-ads"] { --c: var(--yellow); --on-c: var(--on-color); }
#cheat-codes, #save-point, [href="#cheat-codes"], [href="#save-point"] { --c: var(--pink); --on-c: var(--on-color); }
#game-over, [href="#game-over"] { --c: var(--ink); --on-c: var(--paper); }

/* ---------- 2. base ---------- */
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; }
body { background: var(--paper); }
/* Jost draws the long mark of ā ē ī ō ū beside the letter. These ten letters,
   and the small half-ring marks of a name such as Badīʿ, come from a font of
   the device. No file loads for this rule. */
@font-face { font-family: 'CW Long Marks'; src: local('Roboto'), local('Helvetica Neue'), local('Arial'), local('Noto Sans'), local('DejaVu Sans'); unicode-range: U+0100-0101, U+0112-0113, U+012A-012B, U+014C-014D, U+016A-016B, U+02BB-02BF; }
.page {
  position: relative; overflow: hidden; max-width: 1180px; margin: 0 auto;
  background: var(--paper); color: var(--ink);
  font-family: 'CW Long Marks', 'Jost', Futura, system-ui, sans-serif; font-size: 16px; line-height: 1.5;
  padding: 0 34px 50px 70px;
  /* The width a review name can fill, and its largest size. */
  --fit-w: calc(min(100vw, 1180px) - 124px); --name-max: clamp(44px, 10.4vw, 124px);
  /* The same for a headline: the column beside the sticker. */
  --head-w: calc(min(100vw, 1180px) - 344px); --head-max: clamp(34px, 6.2vw, 72px);
  /* The same for the name above an interview: the column beside the portrait. */
  --tc-w: calc(min(100vw, 1180px) - 276px);
}
/* A rule for a bare tag is written with :where(), so that it has less weight
   than the class rule of an element (test: look89-css). */
:where(.page) a { color: inherit; }
.page a:focus-visible, .page button:focus-visible { outline: 3px solid var(--blue); outline-offset: 2px; }
:where(.page) figure { margin: 0; }
:where(.page) img { max-width: 100%; height: auto; }
.logo, .strap, .burst, .tabs .t, .sticker, .label, .headline, .pq, .go, .inside h3, .tile .k, .tile .h,
.item .num, .item .tag, .item h3, .numbox .k, .numbox .n, .kicker, .name, .scorebox h4, .val, .star, .stamp,
.bname, .nick, .ov, .vs, .rounds caption, .rounds .v, .w1, .top50-table td, .notes h3, .note h4, .tc-name, .who,
.onscreen b, .level h3, .badge, .handle, .cols h3, .trend .num, .trend h3, .killshot, .from, .punch, .tagl,
.notice h3, .coupon h3, .addr, .ad .par, .ad h3, .tagline, .price, .subscribe h3, .legend h3, .lg b, .yob-says::before {
  font-family: 'Archivo Black', Impact, 'Arial Black', sans-serif; font-weight: 400;
}
.edge { position: absolute; left: 0; top: 0; bottom: 0; width: 40px;
  background:
    radial-gradient(circle, rgba(0,0,0,.85) 1.6px, transparent 2.1px) 0 0 / 9px 9px,
    repeating-linear-gradient(180deg, var(--red) 0 150px, var(--blue) 150px 240px, var(--yellow) 240px 290px, var(--red) 290px 330px, var(--green) 330px 420px, var(--pink) 420px 470px);
  border-right: 3px solid var(--ink); }
.sh { filter: drop-shadow(5px 5px 0 var(--shadow)); }
.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Burst shapes. Fixed values: no script draws a shape. */
.star-12 { clip-path: polygon(50% 0%,59.2% 15.7%,75% 6.7%,75.1% 24.9%,93.3% 25%,84.3% 40.8%,100% 50%,84.3% 59.2%,93.3% 75%,75.1% 75.1%,75% 93.3%,59.2% 84.3%,50% 100%,40.8% 84.3%,25% 93.3%,24.9% 75.1%,6.7% 75%,15.7% 59.2%,0% 50%,15.7% 40.8%,6.7% 25%,24.9% 24.9%,25% 6.7%,40.8% 15.7%); }
.star-14 { clip-path: polygon(50% 0%,58.7% 12%,71.7% 5%,74.3% 19.5%,89.1% 18.8%,85.1% 33.1%,98.7% 38.9%,89% 50%,98.7% 61.1%,85.1% 66.9%,89.1% 81.2%,74.3% 80.5%,71.7% 95%,58.7% 88%,50% 100%,41.3% 88%,28.3% 95%,25.7% 80.5%,10.9% 81.2%,14.9% 66.9%,1.3% 61.1%,11% 50%,1.3% 38.9%,14.9% 33.1%,10.9% 18.8%,25.7% 19.5%,28.3% 5%,41.3% 12%); }
.star-16 { clip-path: polygon(50% 0%,57.8% 10.8%,69.1% 3.8%,72.2% 16.7%,85.4% 14.6%,83.3% 27.8%,96.2% 30.9%,89.2% 42.2%,100% 50%,89.2% 57.8%,96.2% 69.1%,83.3% 72.2%,85.4% 85.4%,72.2% 83.3%,69.1% 96.2%,57.8% 89.2%,50% 100%,42.2% 89.2%,30.9% 96.2%,27.8% 83.3%,14.6% 85.4%,16.7% 72.2%,3.8% 69.1%,10.8% 57.8%,0% 50%,10.8% 42.2%,3.8% 30.9%,16.7% 27.8%,14.6% 14.6%,27.8% 16.7%,30.9% 3.8%,42.2% 10.8%); }
.star-18 { clip-path: polygon(50% 0%,57.3% 8.6%,67.1% 3%,71% 13.6%,82.1% 11.7%,82.2% 23%,93.3% 25%,89.5% 35.6%,99.2% 41.3%,92% 50%,99.2% 58.7%,89.5% 64.4%,93.3% 75%,82.2% 77%,82.1% 88.3%,71% 86.4%,67.1% 97%,57.3% 91.4%,50% 100%,42.7% 91.4%,32.9% 97%,29% 86.4%,17.9% 88.3%,17.8% 77%,6.7% 75%,10.5% 64.4%,0.8% 58.7%,8% 50%,0.8% 41.3%,10.5% 35.6%,6.7% 25%,17.8% 23%,17.9% 11.7%,29% 13.6%,32.9% 3%,42.7% 8.6%); }

/* ---------- 3. masthead and tabs ---------- */
.mast { position: relative; padding: 14px 0 6px; }
.mast-line { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-weight: 700; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; border-bottom: 4px solid var(--rule); padding-bottom: 7px; }
.site { margin-left: auto; }
.site a { margin-left: 12px; }
.modes { display: inline-flex; border: 2px solid var(--ink); }
.modes button { font: 700 11.5px 'CW Long Marks', 'Jost', Futura, system-ui, sans-serif; letter-spacing: .08em; padding: 4px 8px; border: 0; background: var(--panel); color: var(--ink); cursor: pointer; }
.modes button[aria-pressed="true"] { background: var(--ink); color: var(--paper); }
.logo { font-size: clamp(46px, 10.3vw, 122px); line-height: .92; letter-spacing: -.035em; color: var(--red);
  text-shadow: 3px 3px 0 var(--yellow), 7px 7px 0 var(--shadow); margin: 20px 0 0; transform: rotate(-1.6deg); transform-origin: left center;
  background: linear-gradient(transparent 58%, var(--blue) 58% 88%, transparent 88%); display: inline-block; padding: 0 22px 4px 4px; }
.logo .plus { color: var(--ink); text-shadow: 3px 3px 0 var(--yellow); }
.strap { display: table; background: var(--block); color: var(--yellow); font-size: clamp(13px, 1.9vw, 21px); letter-spacing: .1em; padding: 7px 16px; transform: rotate(-1.6deg) translateY(-6px); margin: 0 0 0 6px; border: 2px solid var(--ink); }
.burst-wrap { position: absolute; right: -8px; top: 52px; width: clamp(104px, 13vw, 150px); transform: rotate(11deg); }
.burst { aspect-ratio: 1; margin: 0; background: var(--pink); color: var(--on-color); display: grid; place-content: center; text-align: center; font-size: clamp(11.5px, 1.45vw, 16px); line-height: 1.05; }
.burst b { display: block; font-weight: 400; font-size: 2.6em; line-height: .9; color: var(--yellow); -webkit-text-stroke: 1.5px var(--on-color); }

.tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 16px 0 0; padding: 10px 0; border-top: 4px solid var(--rule); border-bottom: 4px solid var(--rule); }
.tabs .t { white-space: nowrap; text-decoration: none; font-size: 11.5px; letter-spacing: .04em; text-transform: uppercase; padding: 7px 9px 6px; border: 2px solid var(--ink); background: var(--panel); border-top: 7px solid var(--c); }
.tabs .t.on { background: var(--c); color: var(--on-c); border-top-width: 2px; padding-top: 11px; transform: rotate(-3deg) translateY(-3px); box-shadow: 4px 4px 0 var(--shadow); }

/* ---------- 4. sections, openers, stickers ---------- */
/* With the script, one section shows at a time. With no script, all of them show. */
html.tabs-on .sec:not(.on) { display: none; }
/* The browser scrolls to the section that the address names. This margin stops
   that scroll at the top of the page: the masthead stays in the first view. */
html.tabs-on .sec { scroll-margin-top: 100000px; }
.sec { padding-top: 34px; }
.sec + .sec { margin-top: 46px; border-top: 8px solid var(--rule); position: relative; }
.sec + .sec::before { content: ''; position: absolute; left: 0; right: 0; top: 4px; height: 8px; background: repeating-linear-gradient(90deg, var(--c) 0 26px, transparent 26px 38px); }
html.tabs-on .sec + .sec { margin-top: 0; border-top: 0; }
html.tabs-on .sec + .sec::before { display: none; }
.opener { display: grid; grid-template-columns: 210px minmax(0, 1fr); grid-template-areas: 'st head' 'st intro'; grid-template-rows: auto 1fr; column-gap: 26px; align-items: start; margin-bottom: 22px; }
.sticker { grid-area: st; position: relative; width: 200px; height: 186px; }
.sticker > * { position: absolute; }
.opener-head { grid-area: head; padding-top: 18px; }
.intro { grid-area: intro; font-size: 18.5px; line-height: 1.4; font-weight: 500; max-width: 62ch; margin: 10px 0 0; }
.label { display: inline-block; margin: 0; background: var(--c); color: var(--on-c); font-size: 13px; letter-spacing: .12em; text-transform: uppercase; padding: 5px 12px; transform: rotate(-2deg); border: 2px solid var(--ink); }
/* The page script writes --len on a headline and on the name above an
   interview: the letters of its longest word.
   A long word gets smaller letters. With no script a long word breaks. */
.headline { font-size: clamp(22px, calc(var(--head-w) / (var(--len, 6) * .8)), var(--head-max)); line-height: .95; letter-spacing: -.02em; margin: 12px 0 0; color: var(--red); filter: drop-shadow(min(4px, .07em) min(4px, .07em) 0 var(--shadow)); text-transform: uppercase; overflow-wrap: anywhere; }

.st-press .a { left: 6px; top: 0; width: 150px; height: 150px; border-radius: 50%; background: var(--yellow); border: 4px solid var(--ink); }
.st-press .b { left: 10px; top: 76px; width: 184px; padding: 10px 12px 12px; background: var(--red); color: var(--on-red); border: 4px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); transform: rotate(-7deg); line-height: .95; }
.st-press .b small { display: block; font-size: 18px; letter-spacing: .1em; color: var(--on-red); }
.st-press .b span { font-size: 33px; white-space: nowrap; }

.st-loading .a { right: 0; top: 0; width: 0; height: 0; border-left: 70px solid transparent; border-right: 70px solid transparent; border-bottom: 122px solid var(--pink); }
.st-loading .b { left: 0; bottom: 4px; width: 176px; padding: 12px 12px 14px; background: var(--blue); color: var(--on-color); border: 4px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); transform: rotate(3deg); line-height: .95; }
.st-loading .b span { display: block; font-size: 27px; }
.st-loading .lbar { display: block; margin-top: 10px; height: 20px; border: 3px solid var(--on-color);
  background: repeating-linear-gradient(90deg, transparent 0 15px, var(--blue) 15px 19px), linear-gradient(90deg, var(--yellow) 0 63%, #fff 63%); }

.st-capsule .a { left: 30px; top: 6px; width: 130px; height: 130px; background: var(--yellow); border: 4px solid var(--ink); transform: rotate(-8deg); }
.st-capsule .b { left: 0; top: 58px; width: 198px; height: 84px; border-radius: 60px; border: 4px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); transform: rotate(-10deg); background: linear-gradient(90deg, var(--green) 0 44%, var(--panel) 44%); display: grid; grid-template-columns: 44% 56%; align-items: center; text-align: center; overflow: hidden; }
.st-capsule .b i { font-style: normal; font-size: 25px; color: var(--on-color); }
.st-capsule .b b { font-weight: 400; font-size: 19px; color: var(--ink); }

.st-profiles .a { left: 0; top: 0; width: 132px; height: 132px; background: var(--blue); border: 3px solid var(--ink); }
.st-profiles .b { right: 0; bottom: 0; width: 170px; height: 170px; border-radius: 50%; background: var(--yellow); border: 4px solid var(--ink); display: grid; place-content: center; text-align: center; box-shadow: 6px 6px 0 var(--shadow); }
.st-profiles .b > i, .st-profiles .b > b { display: block; font-style: normal; font-weight: 400; transform: rotate(-13deg); line-height: .95; }
.st-profiles .b > i { font-size: 34px; color: var(--on-color); text-shadow: 3px 3px 0 #fff; }
.st-profiles .b > b { font-size: 31px; margin-left: 14px; }
.st-profiles b span { text-shadow: 2px 2px 0 var(--on-color); }
.st-profiles b span:nth-child(5n+1) { color: var(--red); } .st-profiles b span:nth-child(5n+2) { color: var(--blue); }
.st-profiles b span:nth-child(5n+3) { color: var(--green); } .st-profiles b span:nth-child(5n+4) { color: var(--pink); }
.st-profiles b span:nth-child(5n) { color: var(--on-color); text-shadow: 2px 2px 0 #fff; }

.st-boss .a { left: 0; top: 24px; width: 104px; height: 132px; background: var(--red); border: 4px solid var(--ink); transform: rotate(-7deg); }
.st-boss .a2 { right: 0; top: 30px; width: 104px; height: 132px; background: var(--blue); border: 4px solid var(--ink); transform: rotate(7deg); }
.st-boss .sh { left: 18px; top: 10px; width: 164px; height: 164px; }
.st-boss .b { display: grid; width: 100%; height: 100%; background: var(--yellow); color: var(--on-color); place-content: center; text-align: center; line-height: .92; font-size: 30px; }

.st-scores .a { right: 4px; top: 0; width: 140px; height: 140px; border-radius: 50%; background: var(--pink); border: 4px solid var(--ink); }
.st-scores .bars { left: 8px; bottom: 34px; display: flex; align-items: flex-end; gap: 6px; }
.st-scores .bars i { width: 46px; border: 4px solid var(--ink); display: grid; place-items: start center; font-style: normal; font-size: 24px; color: var(--on-color); padding-top: 3px; }
.st-scores .bars i:nth-child(1) { height: 88px; background: var(--blue); }
.st-scores .bars i:nth-child(2) { height: 126px; background: var(--yellow); }
.st-scores .bars i:nth-child(3) { height: 64px; background: var(--red); color: var(--on-red); }
.st-scores .b { left: 0; bottom: 0; right: 14px; background: var(--block); color: var(--yellow); font-size: 17px; letter-spacing: .1em; text-align: center; padding: 7px 4px; transform: rotate(-3deg); border: 3px solid var(--ink); }

.st-levels .a { right: 0; top: 0; width: 126px; height: 126px; background: var(--blue); border: 4px solid var(--ink); transform: rotate(8deg); }
.st-levels .b { left: 0; top: 40px; width: 172px; padding: 12px 12px 14px; background: var(--green); color: var(--on-color); border: 4px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); transform: rotate(-5deg); line-height: .95; }
.st-levels .b i { display: block; font-style: normal; font-size: 22px; letter-spacing: .08em; }
.st-levels .b b { display: block; font-weight: 400; font-size: 32px; }
.st-levels .key { right: 6px; bottom: 0; width: 66px; height: 66px; border-radius: 50%; background: var(--yellow); border: 4px solid var(--ink); }
.st-levels .key::before { content: ''; position: absolute; left: 50%; top: 9px; width: 22px; height: 22px; margin-left: -11px; border-radius: 50%; background: #131313; }
.st-levels .key::after { content: ''; position: absolute; left: 50%; top: 24px; width: 24px; height: 26px; margin-left: -12px; background: #131313; clip-path: polygon(32% 0, 68% 0, 100% 100%, 0 100%); }

.st-cheats .b { left: 0; top: 0; width: 170px; padding: 12px 12px 14px; background: var(--pink); color: var(--on-color); border: 4px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); transform: rotate(-4deg); line-height: .95; }
.st-cheats .b i { display: block; font-style: normal; font-size: 24px; letter-spacing: .06em; }
.st-cheats .b b { display: block; font-weight: 400; font-size: 34px; }
.st-cheats .keys { right: 0; bottom: 0; display: grid; grid-template-columns: repeat(3, 40px); grid-template-rows: repeat(2, 40px); gap: 4px; transform: rotate(5deg); }
.st-cheats .keys i { font-style: normal; display: grid; place-items: center; background: var(--panel); color: var(--ink); border: 3px solid var(--ink); box-shadow: 3px 3px 0 var(--shadow); font-size: 15px; }
.st-cheats .keys i:nth-child(1) { grid-column: 2; grid-row: 1; background: var(--yellow); color: var(--on-color); }
.st-cheats .keys i:nth-child(2) { grid-column: 1; grid-row: 2; }
.st-cheats .keys i:nth-child(3) { grid-column: 2; grid-row: 2; }
.st-cheats .keys i:nth-child(4) { grid-column: 3; grid-row: 2; }

.st-over .a { display: none; }
.st-over .b { left: 4px; top: 26px; width: 184px; padding: 16px 10px 18px; background: var(--block); color: var(--on-block); border: 4px solid var(--ink); box-shadow: 8px 8px 0 var(--red); transform: rotate(-6deg); text-align: center; line-height: .92; }
.st-over .b i, .st-over .b b { display: block; font-style: normal; font-weight: 400; font-size: 46px; letter-spacing: .04em; }

.st-yob svg { left: 0; bottom: 0; width: 124px; height: 124px; overflow: visible; }
.st-yob .yb { fill: var(--green); stroke: var(--ink); stroke-width: 2; }
.st-yob .yf { fill: var(--green); }
.st-yob .b { right: 0; top: 0; width: 138px; background: var(--pink); color: var(--on-color); border: 4px solid var(--ink); border-radius: 18px; padding: 10px 8px; font-size: 22px; line-height: 1; text-align: center; transform: rotate(6deg); box-shadow: 5px 5px 0 var(--shadow); }
.st-yob .b::after { content: ''; position: absolute; left: 22px; bottom: -22px; border: 10px solid transparent; border-top-color: var(--ink); }

.st-ads .a { left: 26px; top: 18px; width: 150px; height: 150px; background: var(--block); border: 4px solid var(--ink); transform: rotate(9deg); }
.st-ads .sh { left: 6px; top: 0; width: 184px; height: 184px; }
.st-ads .b { display: grid; width: 100%; height: 100%; background: var(--yellow); place-content: center; text-align: center; line-height: .9; transform: rotate(-8deg); }
.st-ads .b i { display: block; font-style: normal; font-size: 26px; color: var(--red); -webkit-text-stroke: 1px var(--on-color); }
.st-ads .b b { display: block; font-weight: 400; font-size: 44px; color: var(--on-color); }

/* ---------- 5. text, pull quotes, boxes, buttons ---------- */
.cols { columns: 2; column-gap: 26px; }
/* The rest of a long intro is a block of columns right above the first box of the section. */
.sec > .cols { margin-bottom: 24px; }
.cols p { margin: 0 0 .85em; }
.cols h3 { font-size: 21px; line-height: 1.1; text-transform: uppercase; margin: 6px 0 10px; break-after: avoid; }
.lead { font-weight: 500; font-size: 1.08em; }
.lead::first-letter { font-family: 'Archivo Black', Impact, 'Arial Black', sans-serif; float: left; font-size: 3.6em; line-height: .8; padding: 6px 8px 0 0; color: var(--red); text-shadow: 3px 3px 0 var(--shadow); }
.pq { clear: right; margin: 12px 6px 24px 0; column-span: all; break-inside: avoid; background: var(--pink); color: var(--on-color); font-size: clamp(17px, 2.1vw, 23px); line-height: 1.2; padding: 18px 22px; transform: rotate(-1deg); box-shadow: 7px 7px 0 var(--shadow); border: 3px solid var(--ink); }
.pq.blue { background: var(--blue); } .pq.yellow { background: var(--yellow); } .pq.green { background: var(--green); }
.pq cite { display: block; margin-top: 8px; font: italic 700 15px 'CW Long Marks', 'Jost', Futura, system-ui, sans-serif; }
.go { display: inline-block; text-decoration: none; background: var(--yellow); color: var(--on-color) !important; font-size: 15px; letter-spacing: .06em; text-transform: uppercase; padding: 11px 16px; border: 3px solid var(--ink); box-shadow: 5px 5px 0 var(--shadow); margin: 6px 0 4px; }
.go span::after { content: ' \25BA'; color: var(--red); }
.go small { display: block; font: 500 12px 'CW Long Marks', 'Jost', Futura, system-ui, sans-serif; letter-spacing: 0; text-transform: none; }
.after { margin: 18px 0 0; }
.numbox { background: var(--yellow); color: var(--on-color); border: 3px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); padding: 12px 14px 14px; text-align: center; transform: rotate(2deg); break-inside: avoid; }
.numbox .k { margin: 0; font-size: 12px; letter-spacing: .14em; }
.numbox .n { margin: 0; font-size: 64px; line-height: 1; color: var(--red); -webkit-text-stroke: 2px var(--on-color); text-shadow: 4px 4px 0 var(--on-color); }
.numbox p { margin: 8px 0 0; font-weight: 700; font-size: 14px; line-height: 1.3; }
.cols .numbox { margin: 6px 8px 20px 0; }

/* ---------- 6. Press Start ---------- */
.split { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 34px; align-items: start; }
.split > .cols:only-child { grid-column: 1 / -1; }
.cover { transform: rotate(2deg); }
.cover img { display: block; width: 100%; border: 7px solid #fff; outline: 3px solid var(--ink); box-shadow: 9px 9px 0 var(--shadow); }
:where(.page) figcaption { font-style: italic; font-weight: 700; font-size: 13.5px; margin-top: 14px; }
:where(.page) figcaption::before { content: '\25B2' ' '; color: var(--red); font-style: normal; }
.sign { text-align: right; font-style: italic; font-weight: 700; margin: 14px 0 0; }
.inside { margin-top: 30px; }
.inside h3 { display: inline-block; margin: 0 0 14px; background: var(--block); color: var(--yellow); font-size: 18px; letter-spacing: .1em; padding: 6px 14px; transform: rotate(-1.5deg); border: 2px solid var(--ink); }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
.tile { display: block; text-decoration: none; background: var(--panel); border: 3px solid var(--ink); box-shadow: 5px 5px 0 var(--shadow); }
.tile:nth-child(odd) { transform: rotate(-1.2deg); } .tile:nth-child(even) { transform: rotate(1.1deg); }
.tile .k { display: block; background: var(--c); color: var(--on-c); font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; padding: 6px 9px; border-bottom: 3px solid var(--ink); }
.tile .h { display: block; font-size: 17px; line-height: 1.08; padding: 10px 9px 4px; }
.tile .d { display: block; font-size: 13.5px; line-height: 1.3; padding: 0 9px 11px; }

/* ---------- 7. Now Loading ---------- */
.news { display: flex; flex-wrap: wrap; gap: 30px 26px; align-items: flex-start; padding-left: 16px; }
.item { flex: 1 1 300px; columns: 300px; column-gap: 24px; background: var(--panel); border: 3px solid var(--ink); padding: 0 14px 12px; box-shadow: 6px 6px 0 var(--shadow); position: relative; }
.item .num { position: absolute; left: -16px; top: -16px; width: 46px; height: 46px; border-radius: 50%; background: var(--c); color: var(--on-c); border: 3px solid var(--ink); display: grid; place-items: center; font-size: 22px; }
.item .tag { display: inline-block; margin: 14px 0 0 26px; background: var(--c); color: var(--on-c); font-size: 11.5px; letter-spacing: .1em; padding: 4px 9px; transform: rotate(-1.5deg); }
.item h3 { font-size: 21px; line-height: 1.08; margin: 16px 0 8px; column-span: all; }
.item p { margin: 0; font-size: 15px; line-height: 1.45; }
.item p + p { margin-top: 8px; }
.news .numbox { flex: 0 0 250px; align-self: center; }
.item .pq { column-span: none; font-size: 16.5px; padding: 12px 14px; margin: 12px 4px 14px 0; }

/* ---------- 8. Time Capsule ---------- */
.interview + .interview { margin-top: 50px; }
.warn { padding: 7px; background: repeating-linear-gradient(45deg, var(--yellow) 0 14px, var(--block) 14px 28px); border: 3px solid var(--ink); margin-bottom: 18px; }
.warn p { margin: 0; background: var(--panel); padding: 9px 14px; font-weight: 700; font-size: 14.5px; letter-spacing: .02em; }
.tc-head { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 22px; align-items: center; margin-bottom: 18px; }
.portrait { width: 150px; }
.frame { aspect-ratio: 1; background: var(--green); border: 4px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); transform: rotate(-4deg); display: grid; place-items: center; }
/* The drawn signs. The default is the star. The frame of an interview shows
   the sign of its shelf; a text section shows small signs (.spot, part 12). */
.frame::before, .spot::before { content: ''; width: 70%; aspect-ratio: 1; background: var(--on-color);
  --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50 5L61 38H96L68 59L79 93L50 72L21 93L32 59L4 38H39Z'/%3E%3C/svg%3E");
  -webkit-mask: var(--sign) center / contain no-repeat; mask: var(--sign) center / contain no-repeat; }
.sign-gear::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M42 3h16v13l9 4 9-9 11 11-9 9 4 9h13v16H82l-4 9 9 9-11 11-9-9-9 4v13H42V82l-9-4-9 9-11-11 9-9-4-9H5V42h13l4-9-9-9 11-11 9 9 9-4zM50 36a14 14 0 1 0 0 28 14 14 0 0 0 0-28z'/%3E%3C/svg%3E"); }
.sign-book::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M47 24L8 12V78L47 90ZM53 24L92 12V78L53 90Z'/%3E%3C/svg%3E"); }
.sign-column::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M16 8h68v11H16zM25 22h50v8H25zM29 33h10v44H29zM45 33h10v44H45zM61 33h10v44H61zM25 80h50v6H25zM14 88h72v8H14z'/%3E%3C/svg%3E"); }
.sign-flask::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M38 6h24v8h-4v24l27 46q4 10-8 10H23q-12 0-8-10l27-46V14h-4z'/%3E%3C/svg%3E"); }
.sign-note::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cellipse cx='34' cy='76' rx='16' ry='12'/%3E%3Cpath d='M43 12h8v64h-8zM43 12L84 24V44L51 34Z'/%3E%3C/svg%3E"); }
.sign-screen::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M6 12h88v60H6zM16 22v40h68V22zM42 31v22l20-11z'/%3E%3Cpath d='M34 78h32v10H34z'/%3E%3C/svg%3E"); }
.sign-play::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M50 4a46 46 0 1 0 0 92a46 46 0 1 0 0-92zM39 27v46l38-23z'/%3E%3C/svg%3E"); }
.sign-camera::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M30 14h40v16H30z'/%3E%3Cpath fill-rule='evenodd' d='M6 28h88v58H6zM50 37a20 20 0 1 0 0 40a20 20 0 1 0 0-40zM50 47a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM13 35h12v8H13z'/%3E%3C/svg%3E"); }
.sign-eye::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M3 50Q50 4 97 50Q50 96 3 50zM50 28a22 22 0 1 0 0 44a22 22 0 1 0 0-44zM50 40a10 10 0 1 0 0 20a10 10 0 1 0 0-20z'/%3E%3C/svg%3E"); }
.sign-robot::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M46 14h8v18h-8z'/%3E%3Cpath d='M50 2a8 8 0 1 0 0 16a8 8 0 1 0 0-16z'/%3E%3Cpath d='M6 48h12v20H6zM82 48h12v20H82z'/%3E%3Cpath fill-rule='evenodd' d='M18 30h64v56H18zM31 44h13v13H31zM56 44h13v13H56zM33 68h34v8H33z'/%3E%3C/svg%3E"); }
.sign-chat::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M6 10h88v58H50L26 92V68H6zM24 33h11v11H24zM44.5 33h11v11h-11zM65 33h11v11H65z'/%3E%3C/svg%3E"); }
.sign-mail::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M4 18h92v64H4zM13 27v8l37 29 37-29v-8L50 55z'/%3E%3C/svg%3E"); }
.sign-heart::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50 92L12 52C-8 28 24 2 50 28C76 2 108 28 88 52z'/%3E%3C/svg%3E"); }
.sign-cash::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M4 24h92v52H4zM50 34a16 16 0 1 0 0 32a16 16 0 1 0 0-32zM50 43a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM12 32h10v10H12zM78 58h10v10H78z'/%3E%3C/svg%3E"); }
.sign-chart::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M8 62h20v30H8zM40 38h20v54H40zM72 10h20v82H72z'/%3E%3C/svg%3E"); }
.sign-clock::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M50 4a46 46 0 1 0 0 92a46 46 0 1 0 0-92zM50 16a34 34 0 1 0 0 68a34 34 0 1 0 0-68zM45 24h10v21h19v10H45z'/%3E%3C/svg%3E"); }
.sign-bolt::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M60 3L16 56h26L32 97L84 40H56z'/%3E%3C/svg%3E"); }
.sign-hammer::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M8 10h62l22 16v12H70v6H8z'/%3E%3Cpath d='M34 44h18v48H34z'/%3E%3C/svg%3E"); }
.sign-key::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M30 24a26 26 0 1 0 0 52a26 26 0 1 0 0-52zM30 39a11 11 0 1 0 0 22a11 11 0 1 0 0-22z'/%3E%3Cpath d='M52 44h44v12H52zM70 56h10v16H70zM86 56h10v11H86z'/%3E%3C/svg%3E"); }
.sign-pad::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M35 6h30v29h29v30H65v29H35V65H6V35h29zM50 40a10 10 0 1 0 0 20a10 10 0 1 0 0-20z'/%3E%3C/svg%3E"); }
.sign-warning::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M50 4L98 92H2zM45 36h10v28H45zM45 72h10v10H45z'/%3E%3C/svg%3E"); }
.sign-skull::before { --sign: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill-rule='evenodd' d='M50 5C25 5 9 22 9 45c0 13 5 22 13 28v17h56V73c8-6 13-15 13-28C91 22 75 5 50 5zM35 36a11 11 0 1 0 0 22a11 11 0 1 0 0-22zM65 36a11 11 0 1 0 0 22a11 11 0 1 0 0-22zM50 60l-6 12h12zM38 78h5v12h-5zM57 78h5v12h-5z'/%3E%3C/svg%3E"); }
.portrait figcaption { font-size: 12px; margin-top: 12px; }
.tc-name { font-size: clamp(20px, calc(var(--tc-w) / (var(--len, 8) * .8)), clamp(34px, 6vw, 68px)); overflow-wrap: anywhere; line-height: .92; text-transform: uppercase; margin: 0; color: var(--green); -webkit-text-stroke: 2px var(--ink); text-shadow: 5px 5px 0 var(--shadow); }
.tc-meta { font-style: italic; font-weight: 500; margin: 12px 0 0; font-size: 15px; }
.qa p { margin: 0 0 .9em; }
.who { display: inline-block; font-size: 11.5px; letter-spacing: .08em; padding: 2px 7px; margin-right: 6px; vertical-align: 2px; background: var(--block); color: var(--on-block); border: 2px solid var(--ink); }
.who.s { background: var(--green); color: var(--on-color); }
.dir { font-style: italic; color: var(--muted); }
.onscreen { break-inside: avoid; background: var(--blue); color: var(--on-color); border: 3px solid var(--ink); box-shadow: 5px 5px 0 var(--shadow); padding: 10px 14px 12px; margin: 4px 6px 18px 0; transform: rotate(1deg); font-weight: 500; font-size: 15px; line-height: 1.4; }
.onscreen b { display: block; font-size: 12px; letter-spacing: .14em; margin-bottom: 4px; }
/* A quote in an interview stays in its column, as a box does. The last quote of an interview is below the columns. */
.qa .pq { column-span: none; font-size: 17px; padding: 12px 14px; margin: 6px 6px 18px 0; }
.pq.final { margin-top: 20px; }

/* ---------- 9. Player Profiles: the review block ---------- */
.profile { display: grid; grid-template-columns: minmax(0, 1fr) 318px; column-gap: 34px; align-items: start;
  grid-template-areas: 'head head' 'text card' 'score card' 'yob yob' 'go go'; grid-template-rows: auto auto 1fr auto auto; }
.profile + .profile { margin-top: 54px; padding-top: 34px; border-top: 8px solid var(--rule); }
.p-head { grid-area: head; }
.profile > .short { grid-area: text; }
.profile > .scorebox { grid-area: score; }
.profile > .card { grid-area: card; }
.profile > .yob-says { grid-area: yob; }
.profile > .after { grid-area: go; }
.kicker { display: inline-block; margin: 0; background: var(--green); color: var(--on-color); font-size: 13px; letter-spacing: .08em; padding: 5px 12px; border: 2px solid var(--ink); transform: rotate(-2deg); box-shadow: 3px 3px 0 var(--shadow); }
/* --len is the length of the longest word of the name; the review block writes it.
   A letter is about .8em wide. So a long name of one word stays whole. */
.name { text-transform: uppercase; font-size: clamp(26px, calc(var(--fit-w) / (var(--len, 8) * .8)), var(--name-max)); line-height: .88; letter-spacing: -.03em; margin: 12px 0 0;
  background: radial-gradient(circle, rgba(0,0,0,.9) min(1.7px, .034em), transparent min(2.2px, .044em)) 0 0 / min(10px, .2em) min(10px, .2em), var(--red);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
  -webkit-text-stroke: 2px var(--ink); filter: drop-shadow(min(6px, .1em) min(6px, .1em) 0 var(--shadow)); padding: 0 10px 10px 0; overflow-wrap: anywhere; }
.name-rule { height: 16px; margin: 4px 0 20px; background: linear-gradient(90deg, var(--blue) 0 62%, var(--yellow) 62% 80%, var(--block) 80%); border: 3px solid var(--ink); }
.facts { list-style: none; margin: 0 0 14px; padding: 0; break-inside: avoid; }
.facts li { font-weight: 700; font-size: 12.5px; letter-spacing: .03em; text-transform: uppercase; padding: 3px 0; border-bottom: 2px dotted var(--ink); }
.facts li::before { content: '\25BA'; color: var(--red); margin-right: 6px; }
.card { transform: rotate(2.4deg); margin: 6px 8px 0 4px; }
.card img { display: block; width: 100%; border: 7px solid #fff; outline: 3px solid var(--ink); box-shadow: 9px 9px 0 var(--shadow); }
.scorebox { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 8px; align-items: center; margin-top: 8px; background: var(--block); color: var(--on-block); border: 3px solid var(--ink); box-shadow: 8px 8px 0 var(--blue); padding-bottom: 14px; }
.scorebox h4 { grid-column: 1 / -1; margin: 0 0 12px; background: var(--yellow); color: var(--on-color); font-size: 17px; letter-spacing: .1em; text-transform: uppercase; padding: 7px 12px; }
.row { display: grid; grid-template-columns: 150px 1fr 48px; gap: 8px; align-items: center; padding: 4px 12px; font-weight: 700; font-size: 12px; letter-spacing: .04em; text-transform: uppercase; }
.track { height: 12px; position: relative; background: #3A3A3A; }
.fill { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--v) * 1%); }
.row:nth-child(1) .fill { background: var(--red); } .row:nth-child(2) .fill { background: var(--blue); }
.row:nth-child(3) .fill { background: var(--pink); } .row:nth-child(4) .fill { background: var(--green); }
.row:nth-child(5) .fill { background: var(--yellow); }
.val { font-size: 16px; text-align: right; }
.overall { display: flex; align-items: center; gap: 12px; padding: 0 16px 0 8px; }
.star { width: 116px; aspect-ratio: 1; background: var(--red); color: var(--on-red); display: grid; place-content: center; text-align: center; flex: none; }
.star .n { font-size: 38px; line-height: .9; } .star .n i { font-style: normal; font-size: .55em; }
.star .l { font-size: 11.5px; letter-spacing: .08em; }
.star.low { background: var(--yellow); color: var(--on-color); }
.stamp { margin: 0; background: #fff; color: #E5252A; border: 4px double #E5252A; text-align: center; padding: 6px 10px; transform: rotate(-7deg); line-height: 1.05; }
.stamp small { display: block; font-size: 11.5px; letter-spacing: .1em; color: #131313; }
.stamp span { font-size: 20px; letter-spacing: .03em; }
.stamp.bad { color: #131313; border-color: #131313; background: var(--yellow); }

/* Yob's second opinion. The paragraph is the speech bubble. The drawing and the arrow come from --yob. */
.yob-says { position: relative; max-width: 620px; margin: 30px 0 0 72px; background: var(--panel); border: 3px solid var(--ink); border-radius: 16px; padding: 9px 12px 10px; font-size: 14.5px; line-height: 1.35; font-weight: 500; box-shadow: 4px 4px 0 var(--green); }
.yob-says::before { content: "YOB'S SECOND OPINION"; display: table; margin: 1px 0 6px; padding: 2px 7px; background: var(--green); color: var(--on-color); font-size: 11.5px; letter-spacing: .1em; }
.yob-says::after { content: ''; position: absolute; left: -75px; bottom: -3px; width: 73px; height: 60px; background: var(--yob) left bottom / contain no-repeat; }

/* ---------- 10. Boss Fight: the fight block ---------- */
.ring { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; margin-top: 6px; }
.corner { border: 4px solid var(--ink); box-shadow: 7px 7px 0 var(--shadow); padding: 14px; display: flex; gap: 16px; align-items: center; color: var(--on-color); }
.corner.ca { background: var(--red); color: var(--on-red); transform: rotate(-1deg); }
.corner.cb { background: var(--blue); transform: rotate(1deg); }
.corner img { flex: none; width: 128px; border: 4px solid #fff; outline: 3px solid var(--on-color); transform: rotate(-3deg); }
.corner.cb img { transform: rotate(3deg); }
.bname { margin: 0; font-size: clamp(20px, 3.1vw, 36px); line-height: .95; text-transform: uppercase; overflow-wrap: anywhere; }
.nick { display: inline-block; margin-top: 8px; background: var(--block); color: var(--yellow); font-size: 12px; letter-spacing: .12em; padding: 4px 9px; }
.ov { display: block; margin-top: 10px; font-size: 46px; line-height: 1; color: var(--yellow); -webkit-text-stroke: 2px var(--on-color); text-shadow: 3px 3px 0 var(--on-color); }
.vs-wrap { width: 104px; margin: 0 -22px; z-index: 2; transform: rotate(-8deg); }
.vs { aspect-ratio: 1; background: var(--yellow); color: var(--on-color); display: grid; place-items: center; font-size: 34px; }
.rounds, .rounds tbody { display: block; }
.rounds { margin: 30px 0 26px; border: 3px solid var(--ink); background: var(--panel); box-shadow: 6px 6px 0 var(--shadow); }
.rounds caption { display: block; background: var(--block); color: var(--yellow); font-size: 15px; letter-spacing: .1em; text-transform: uppercase; padding: 7px 12px; text-align: center; }
.rounds tr { display: grid; grid-template-columns: 46px 1fr 168px 1fr 46px; gap: 8px; align-items: center; padding: 7px 12px; border-top: 2px dotted var(--ink); }
.rounds td, .rounds th { padding: 0; }
.rounds .ax { text-align: center; font-weight: 700; font-size: 12.5px; letter-spacing: .05em; text-transform: uppercase; }
.rounds .v { font-size: 19px; text-align: center; }
.rounds .v.w { background: var(--yellow); color: var(--on-color); border: 2px solid var(--ink); }
.rounds .tk { height: 16px; position: relative; background: rgba(128,128,128,.25); border: 2px solid var(--ink); }
.rounds .tk i { position: absolute; top: 0; bottom: 0; width: calc(var(--v) * 1%); }
.rounds .tk.l i { right: 0; background: var(--red); } .rounds .tk.r i { left: 0; background: var(--blue); }
.winner { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; margin: 26px 0 0; }
.w1 { margin: 0; background: var(--block); color: var(--yellow); font-size: clamp(20px, 3.4vw, 38px); line-height: 1; padding: 12px 18px; transform: rotate(-2deg); border: 3px solid var(--ink); box-shadow: 6px 6px 0 var(--red); }
.w1 small { display: block; font-size: 12px; letter-spacing: .16em; color: var(--on-block); margin-bottom: 4px; }

/* ---------- 11. High Scores: the real table, shown as a chart ---------- */
.top50-table, .top50-table tbody { display: block; }
.top50-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.top50-table tbody { columns: 2; column-gap: 26px; }
.top50-table tr { display: grid; grid-template-columns: 54px minmax(0, 1fr) 54px 46px; grid-template-areas: 'rk ch sc mv' 'rk ge sc mv'; column-gap: 10px; align-items: center; break-inside: avoid; border-bottom: 3px solid var(--ink); padding: 6px 0; }
.top50-table td { padding: 0; }
.top50-table .rank { grid-area: rk; font-size: 26px; text-align: center; background: var(--panel); border: 3px solid var(--ink); line-height: 1.5; }
.top50-table .top3 .rank { background: var(--yellow); color: var(--on-color); transform: rotate(-4deg); box-shadow: 3px 3px 0 var(--shadow); }
.top50-table td:nth-child(2) { grid-area: ch; font-size: 18px; line-height: 1.1; align-self: end; overflow-wrap: anywhere; }
.top50-table .genre { grid-area: ge; align-self: start; font: 500 12.5px 'CW Long Marks', 'Jost', Futura, system-ui, sans-serif; color: var(--muted); }
.top50-table .score { grid-area: sc; font-size: 22px; text-align: center; background: var(--block); color: var(--on-block); padding: 4px 0; }
.top50-table .movement { grid-area: mv; font-size: 13px; text-align: center; color: var(--muted); }
.top50-table .mv-up { background: var(--green); color: var(--on-color); border: 2px solid var(--ink); padding: 3px 0; }
.top50-table .mv-down { color: var(--ink); }
.top50-table .new-entry { background: var(--green); color: var(--on-color); border: 3px solid var(--ink); padding: 6px 8px; margin: 8px 6px 8px 0; box-shadow: 5px 5px 0 var(--shadow); }
.top50-table .new-entry .genre { color: var(--on-color); }
.top50-table .new-entry .movement { background: var(--yellow); color: var(--on-color); border: 2px solid var(--on-color); padding: 3px 0; }
.notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 26px; margin-top: 34px; align-items: start; }
.notes h3 { grid-column: 1 / -1; justify-self: start; margin: 0; background: var(--block); color: var(--yellow); font-size: 16px; letter-spacing: .1em; padding: 6px 14px; transform: rotate(-1.5deg); border: 2px solid var(--ink); }
.note { background: var(--panel); border: 3px solid var(--ink); border-top: 10px solid var(--c); box-shadow: 5px 5px 0 var(--shadow); padding: 10px 14px 4px; }
.note h4 { margin: 0 0 8px; font-size: 16.5px; line-height: 1.15; }
.note p { margin: 0 0 .7em; font-size: 15px; }
.note .pq { font-size: 16px; padding: 12px 14px; margin: 4px 4px 16px 0; }

/* ---------- 12. Hidden Levels, Game Over ---------- */
.levels, .trends { columns: 2; column-gap: 30px; padding-top: 12px; }
.level, .trend { break-inside: avoid; position: relative; background: var(--panel); border: 3px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); padding: 12px 16px 6px; margin: 0 6px 32px 0; }
.level { border-top: 12px solid var(--c); }
.level h3 { margin: 0; font-size: 27px; line-height: 1; text-transform: uppercase; overflow-wrap: anywhere; }
.level .meta { margin: 8px 0 6px; font-weight: 700; font-size: 12.5px; letter-spacing: .03em; text-transform: uppercase; }
.level .handle { display: inline-block; margin: 0 0 12px; background: var(--block); color: var(--yellow); font-size: 12px; letter-spacing: .04em; padding: 4px 9px; }
:where(.level, .trend) p { margin: 0 0 .8em; font-size: 15.5px; }
/* A quote in a card stays in the card: it does not go across both columns. */
.level .pq, .trend .pq { column-span: none; font-size: 16.5px; padding: 12px 14px; margin: 4px 4px 16px 0; }
/* The badge and the number of a trend stay inside the top edge of their card:
   a column break cuts the part of a card that is above it. */
.level.pick { box-shadow: 6px 6px 0 var(--pink); padding-top: 26px; }
.badge { position: absolute; right: -10px; top: -12px; margin: 0; background: var(--pink); color: var(--on-color); font-size: 12.5px; letter-spacing: .1em; padding: 5px 11px; border: 2px solid var(--ink); transform: rotate(3deg); box-shadow: 3px 3px 0 var(--shadow); }
.level .badge { font-size: 12.5px; margin: 0; }
.trend { padding-top: 0; margin-left: 16px; }
.trend .num { position: absolute; left: -18px; top: -3px; width: 46px; height: 46px; border-radius: 50%; background: var(--red); color: var(--on-red); border: 3px solid var(--ink); display: grid; place-items: center; font-size: 22px; }
.trend h3 { margin: 0 -16px 12px; padding: 10px 14px 10px 40px; background: var(--block); color: var(--on-block); font-size: 21px; line-height: 1.05; text-transform: uppercase; }
.killshot { margin: 4px 0 14px; background: var(--yellow); color: var(--on-color); border: 3px solid var(--ink); font-size: 16px; line-height: 1.2; padding: 10px 12px; transform: rotate(-1deg); }
/* The spot: a small drawn sign in a text section (the picture rule, design section 6).
   The text flows round it. It stays inside its card: a column break cuts what is above a card. */
.spot { float: right; width: 88px; aspect-ratio: 1; display: grid; place-items: center; margin: 4px 6px 12px 16px; background: var(--yellow); border: 3px solid var(--ink); box-shadow: 5px 5px 0 var(--c); transform: rotate(4deg); }
.cols .spot { width: 104px; break-inside: avoid; }
.trend .spot { margin-top: 8px; margin-right: 0; }
.level:nth-of-type(even) .spot, .trend:nth-of-type(even) .spot, .item:nth-of-type(even) .spot { transform: rotate(-4deg); }
/* In a Now Loading item the sign stands on the top edge, and the tag keeps clear of it. */
.item .spot { float: none; position: absolute; right: 12px; top: -20px; width: 64px; margin: 0; }
.item .tag { max-width: calc(100% - 120px); }
/* In a narrow box the sign is small: a note below the chart, a reply of Yob, a notice. The box holds its sign. */
.note, .reply, .notice { display: flow-root; }
.note .spot, .reply .spot, .notice .spot { width: 72px; margin: 2px 2px 10px 14px; }
/* An odd number of cards: the last card is as wide as the page, and its text is in two columns.
   So no column ends with a hole as high as one card. */
@media (min-width: 721px) {
  .level:last-child:nth-child(odd), .trend:last-child:nth-child(odd) { column-span: all; columns: 2; column-gap: 30px; }
  .trend:last-child:nth-child(odd) h3 { column-span: all; padding-right: 96px; }
  .trend:last-child:nth-child(odd) .spot { float: none; position: absolute; right: 12px; top: -20px; width: 64px; margin: 0; }
  /* The gap above the wide card is its own margin. A browser drops the bottom margin of the last card of a column,
     so the wide card touched the card above it when the left column was the long one. */
  .level:nth-last-child(2):nth-child(even), .trend:nth-last-child(2):nth-child(even) { margin-bottom: 0; }
  .level:nth-last-child(2):nth-child(even) + .level, .trend:nth-last-child(2):nth-child(even) + .trend { margin-top: 32px; }
}

/* ---------- 13. Yob's Save Point ---------- */
.letters { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 34px; align-items: start; }
.letter { position: relative; margin: 14px 0 46px; }
.paper { background: repeating-linear-gradient(180deg, transparent 0 27px, rgba(19,151,221,.35) 27px 28px), var(--panel); border: 3px solid var(--ink); box-shadow: 6px 6px 0 var(--shadow); padding: 30px 18px 12px; transform: rotate(-.8deg); line-height: 28px; font-size: 15.5px; }
.paper p { margin: 0; }
.paper .pq { line-height: 1.2; margin: 10px 4px 18px 0; font-size: 16.5px; padding: 12px 14px; }
.from { position: absolute; z-index: 1; left: 14px; top: -14px; margin: 0; background: var(--pink); color: var(--on-color); font-size: 12.5px; letter-spacing: .06em; padding: 4px 12px; transform: rotate(-2deg); border: 2px solid var(--ink); line-height: 1.4; }
/* Yob's reply. The box is the speech bubble. The drawing and the arrow come from --yob. */
.reply { position: relative; margin: 26px 0 0 90px; background: var(--panel); border: 3px solid var(--ink); border-radius: 16px; box-shadow: 6px 6px 0 var(--green); padding: 12px 16px 14px; font-size: 15.5px; line-height: 1.45; }
.reply::before { content: ''; position: absolute; left: -93px; top: 4px; width: 91px; height: 75px; background: var(--yob) left top / contain no-repeat; }
:where(.reply) p { margin: 0 0 8px; }
.reply .pq { font-size: 16.5px; padding: 12px 14px; margin: 6px 4px 16px 0; }
.punch { font-size: 19px; line-height: 1.2; }
.yob-sign { font-weight: 700; font-style: italic; margin-left: .25em; }
.stars { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 8px 0 0; }
.s5 { font-size: 26px; letter-spacing: 3px; color: var(--yellow); -webkit-text-stroke: 1.5px var(--ink); line-height: 1; }
.s5 i { font-style: normal; color: transparent; }
.tagl { background: var(--block); color: var(--yellow); font-size: 11.5px; letter-spacing: .1em; padding: 4px 9px; transform: rotate(-2deg); }
.notice { background: var(--panel); border: 3px solid var(--ink); border-top: 12px solid var(--green); box-shadow: 6px 6px 0 var(--shadow); padding: 12px 16px 6px; }
.notice h3 { margin: 0 0 10px; font-size: 20px; line-height: 1.05; text-transform: uppercase; }
.notice p { margin: 0 0 .8em; font-size: 15.5px; }
.notice .pq { font-size: 16.5px; padding: 12px 14px; margin: 4px 4px 16px 0; }
.coupon { position: relative; border: 3px dashed var(--ink); background: var(--panel); padding: 18px 16px 16px; text-align: center; transform: rotate(1.4deg); }
.coupon::before { content: '\2702'; position: absolute; left: 10px; top: -15px; font-size: 22px; background: var(--paper); padding: 0 4px; line-height: 1; }
.coupon h3 { margin: 0; font-size: 30px; line-height: 1; color: var(--pink); -webkit-text-stroke: 1.5px var(--ink); text-shadow: 3px 3px 0 var(--shadow); text-transform: uppercase; }
.coupon p { margin: 10px 0; font-size: 14.5px; line-height: 1.35; font-weight: 500; }
.addr { font-size: 17px; background: var(--yellow); color: var(--on-color) !important; border: 2px solid var(--ink); padding: 5px 6px; display: block; word-break: break-all; text-decoration: none; }
.coupon .line { border-bottom: 2px dotted var(--ink); height: 22px; }
.coupon .lbl { text-align: left; font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; margin: 10px 0 0; }
.coupon .send { margin: 16px 0 0; }

/* ---------- 14. Retro Ads ---------- */
.ad { position: relative; background: var(--yellow); color: var(--on-color); border: 4px solid var(--on-color); outline: 4px solid var(--yellow); outline-offset: 4px; padding: 26px 26px 22px; margin: 8px 8px 0; display: grid; grid-template-columns: minmax(0, 1fr) 190px; gap: 20px 30px; align-items: center; }
.ad + .ad { margin-top: 44px; }
.ad .par { position: absolute; right: -8px; top: 14px; margin: 0; background: var(--block); color: var(--on-block); font-size: 11.5px; letter-spacing: .14em; padding: 5px 12px; transform: rotate(4deg); border: 2px solid var(--on-color); }
.ad h3 { margin: 0; font-size: clamp(30px, 6vw, 66px); line-height: .92; color: var(--red); -webkit-text-stroke: 2px var(--on-color); text-shadow: 5px 5px 0 var(--on-color); text-transform: uppercase; overflow-wrap: anywhere; }
.tagline { display: inline-block; margin: 14px 0 12px; background: var(--block); color: var(--yellow); font-size: clamp(13px, 1.7vw, 18px); letter-spacing: .04em; padding: 7px 12px; transform: rotate(-1deg); }
:where(.ad) p { margin: 0 0 10px; font-weight: 500; }
.ad ul { list-style: none; margin: 0; padding: 0; font-weight: 700; font-size: 14.5px; }
.ad li::before { content: '\2605' ' '; color: var(--red); }
.ad .fine { font-size: 12px; font-weight: 500; margin: 10px 0 0; }
/* The ad is yellow, and so is a sign. In an ad the sign is a white box, in the two looks. */
.ad .spot { background: #fff; border-color: var(--on-color); box-shadow: 5px 5px 0 var(--red); }
/* The tagline takes a line of its own. If not, the sign goes up beside a short tagline. */
.ad .tagline { display: table; }
.ad:nth-of-type(even) .spot { transform: rotate(-4deg); }
.price-wrap { transform: rotate(9deg); }
.price { aspect-ratio: 1; margin: 0; background: var(--pink); color: var(--on-color); display: grid; place-content: center; text-align: center; }
.price b { font-weight: 400; font-size: 34px; line-height: 1; }
.price small { font-size: 11.5px; letter-spacing: .02em; display: block; padding: 0 26px; line-height: 1.1; margin-top: 4px; }

/* ---------- 15. the foot of the page ---------- */
.subscribe { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; margin-top: 60px; background: var(--block); color: var(--on-block); border: 3px solid var(--ink); box-shadow: 8px 8px 0 var(--pink); padding: 16px 20px; }
.subscribe h3 { margin: 0; color: var(--yellow); font-size: 22px; line-height: 1; }
.subscribe p { margin: 0; flex: 1 1 280px; font-weight: 500; }
.subscribe .go span::after { content: none; }
.foot { display: flex; flex-direction: column; }
.legend { margin-top: 40px; border-top: 8px solid var(--rule); padding-top: 18px; }
.legend h3 { font-size: 18px; letter-spacing: .08em; margin: 0 0 12px; }
.lg { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
.lg div { background: var(--panel); border: 2px solid var(--ink); border-top: 8px solid var(--red); padding: 8px 10px 10px; font-size: 13.5px; line-height: 1.3; }
.lg div:nth-child(2) { border-top-color: var(--green); } .lg div:nth-child(3) { border-top-color: var(--pink); }
.lg div:nth-child(4) { border-top-color: var(--blue); } .lg div:nth-child(5) { border-top-color: var(--yellow); }
.lg b { display: block; font-size: 11.5px; letter-spacing: .06em; margin-bottom: 4px; }
.how { margin: 14px 0 0; font-weight: 700; }
.copy { order: 2; margin: 22px 0 0; font-size: 13px; color: var(--muted); }

/* ---------- 16. phone (720px and below) ---------- */
@media (max-width: 720px) {
  .page { padding: 0 14px 40px 26px; font-size: 16.5px; --fit-w: calc(100vw - 58px); --name-max: 16.5vw; --head-w: calc(100vw - 187px); --head-max: 9.6vw; --tc-w: calc(100vw - 150px); }
  .edge { width: 14px; }
  .mast-line { font-size: 11.5px; letter-spacing: .02em; gap: 8px; }
  .mast-line .long { display: none; }
  .site a { margin-left: 6px; }
  .logo { font-size: 11.3vw; padding-right: 8px; margin-top: 16px; text-shadow: 2px 2px 0 var(--yellow), 4px 4px 0 var(--shadow); }
  .burst-wrap { top: auto; bottom: -26px; right: -10px; width: 92px; }
  .burst { font-size: 11.5px; line-height: 1; }
  .burst b { font-size: 2.2em; }
  .strap { font-size: 12px; }
  .tabs { flex-wrap: nowrap; overflow-x: auto; padding: 10px 2px; margin-top: 22px; }
  .sec { padding-top: 26px; } .sec + .sec { margin-top: 36px; }
  .opener { grid-template-columns: 132px minmax(0, 1fr); grid-template-areas: 'st head' 'intro intro'; column-gap: 12px; margin-bottom: 18px; }
  .sticker { transform: scale(.66); transform-origin: left top; margin-bottom: -56px; }
  .opener-head { padding-top: 8px; }
  .label { font-size: 11.5px; padding: 4px 8px; }
  .intro { font-size: 16.5px; margin-top: 4px; }
  .cols, .top50-table tbody, .levels, .trends { columns: 1; }
  .pq { margin-right: 4px; }
  .split, .letters, .notes { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .cover { width: 62%; margin: 0 auto; }
  .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; }
  .news { padding-left: 12px; }
  .news .numbox { flex-basis: 78%; margin: 0 auto; }
  .name { -webkit-text-stroke-width: 1.5px; }
  .ad h3 { -webkit-text-stroke-width: 1.2px; text-shadow: 3px 3px 0 var(--on-color); }
  /* In a review: the card, then the text, then the score box, then Yob. */
  .profile { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'head' 'card' 'text' 'score' 'yob' 'go'; grid-template-rows: none; }
  .card { width: 64%; margin: 0 auto 42px; }
  .scorebox { grid-template-columns: minmax(0, 1fr); margin-top: 20px; }
  .row { grid-template-columns: 1fr 74px 48px; }
  .overall { padding: 12px 12px 0; flex-wrap: wrap; }
  .yob-says { margin-left: 62px; }
  .yob-says::after { left: -65px; width: 62px; height: 51px; }
  .ring { gap: 4px; }
  .corner { flex-direction: column; padding: 9px; gap: 9px; text-align: center; }
  .corner img { width: 78%; }
  .ov { font-size: 38px; }
  .nick { font-size: 11.5px; padding: 3px 6px; letter-spacing: .04em; }
  .vs-wrap { width: 62px; margin: 0 -20px; } .vs { font-size: 20px; }
  .rounds tr { grid-template-columns: 30px 1fr 92px 1fr 30px; gap: 5px; padding: 7px 6px; }
  .rounds .ax { font-size: 11.5px; letter-spacing: 0; line-height: 1.1; } .rounds .v { font-size: 15px; }
  .top50-table tr { grid-template-columns: 46px minmax(0, 1fr) 48px 40px; column-gap: 8px; }
  .top50-table .rank { font-size: 22px; }
  .level, .trend { margin-right: 4px; }
  .spot { width: 76px; } .cols .spot { width: 88px; } .item .spot, .note .spot, .reply .spot, .notice .spot { width: 60px; }
  .tc-head { grid-template-columns: 96px minmax(0, 1fr); gap: 14px; } .portrait { width: 96px; }
  .tc-name { -webkit-text-stroke-width: 1.5px; text-shadow: 3px 3px 0 var(--shadow); }
  .reply { margin-left: 62px; }
  .reply::before { left: -65px; width: 62px; height: 51px; }
  .ad { grid-template-columns: minmax(0, 1fr); padding: 52px 16px 18px; margin: 8px 6px 0; }
  .price-wrap { width: 160px; margin: 0 auto; }
  .price b { font-size: 28px; }
  .lg { grid-template-columns: minmax(0, 1fr); }
}

/* ---------- 17. print ---------- */
@media print {
  /* Paper colours, also when the reader uses the dark look. */
  html.mode-terminal {
    --paper: #FBF8EF; --ink: #131313; --panel: #FFFFFF; --block: #131313;
    --red: #E5252A; --blue: #1397DD; --pink: #FF2D8E; --yellow: #FFD400; --green: #19B24B;
    --shadow: #131313;
    --on-block: #FFFFFF; --on-color: #131313; --on-red: #FFFFFF; --muted: #5B574E; --rule: #131313;
  }
  html.tabs-on .sec:not(.on) { display: block; }
  html.tabs-on .sec + .sec { margin-top: 46px; border-top: 8px solid var(--rule); }
  .tabs, .modes, .site, .go, .subscribe, .coupon .send { display: none; }
  .page { overflow: visible; max-width: none; }
  .sec { break-before: page; } .sec:first-of-type { break-before: auto; }
}
```

- [ ] **Step 4: Run the test to see it pass**

Run: `node --test test/look89-css.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 26`, `pass 26`, `fail 0`.

- [ ] **Step 5: Commit**

```bash
git add public/issues/_look89.css test/look89-css.test.mjs
git commit -m "feat(look89): the style file of the new look" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 7: The page script and the head tags

**Files:**
- Create: `public/issues/_look89.js`
- Create: `scripts/lib/look89-shell.mjs`
- Test: `test/look89-shell.test.mjs`

**Interfaces:**
- Consumes: the skeleton's markup: `.sec` sections with ids, `.tabs .t` links with `aria-controls` and `href="#id"`, `.modes button[data-mode]`.
- Produces, from `scripts/lib/look89-shell.mjs`:
  - `MODE_MARKER_V7 = 'cw-mode-v7'`
  - `MODE_SCRIPT_V7`: the `<script>…</script>` tag that goes in `<head>`. It reads `ctrlwatch_mode` from `localStorage` (and moves an old value from `sessionStorage`); with `terminal` it adds `html.mode-terminal`; with nothing or `print` it adds nothing.
  - `look89CssLink(hash)`, `look89JsTag(hash)`: the two tags, with `?v=<hash>`
  - `withLook89Head(html, cssHash, jsHash): string | null`: takes out old copies of the three tags and puts the three tags just before `</head>`. A second call with the same hashes returns the same text. It returns `null` when the file has no `</head>`.
- Produces: `public/issues/_look89.js`. It adds `html.tabs-on`; shows the section named by the hash, or the section that holds the element named by the hash; with no hash or an unknown hash it shows the first section, writes nothing to the URL and does not scroll; a link to a section leaves the page at the top, and a link to a part inside a section scrolls to that part (decision 17); on a phone it scrolls the tab bar to the tab of the open section; it writes `--len` on each `.headline` and each `.tc-name` (decision 16); arrow keys, Home and End move between tabs; the mode buttons set or remove `html.mode-terminal`, write `ctrlwatch_mode` to both stores and set `aria-pressed`.

The test runs the script in `node:vm` with a small fake browser, in the style of `test/tabhash.test.mjs`.

- [ ] **Step 1: Write the failing test**

Create `test/look89-shell.test.mjs`:

```js
// The head tags of a new-look issue, the mode table of design section 7.2,
// and the tab rules of public/issues/_look89.js, run in a small fake browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { MODE_SCRIPT_V7, withLook89Head } from '../scripts/lib/look89-shell.mjs';

const PAGE_JS = readFileSync('public/issues/_look89.js', 'utf8');
const MODE_JS = MODE_SCRIPT_V7.replace(/^<script>/, '').replace(/<\/script>$/, '');
const IDS = ['press-start', 'now-loading', 'high-scores', 'retro-ads'];

test('the three head tags go just before </head>, one time', () => {
  const html = '<html data-look="89"><head><title>x</title>\n</head><body></body></html>';
  const out = withLook89Head(html, 'aaaaaaaa', 'bbbbbbbb');
  assert.equal(out.split('cw-mode-v7').length - 1, 1);
  assert.ok(out.includes('<link rel="stylesheet" href="/issues/_look89.css?v=aaaaaaaa">\n<script src="/issues/_look89.js?v=bbbbbbbb" defer></script>\n</head>'));
  assert.equal(withLook89Head(out, 'aaaaaaaa', 'bbbbbbbb'), out, 'a second run changes nothing');
});

test('a new hash replaces the old tags', () => {
  const html = '<html data-look="89"><head>\n</head><body></body></html>';
  const out = withLook89Head(withLook89Head(html, 'aaaaaaaa', 'bbbbbbbb'), 'cccccccc', 'bbbbbbbb');
  assert.ok(out.includes('_look89.css?v=cccccccc'));
  assert.ok(!out.includes('aaaaaaaa'));
  assert.equal(out.split('_look89.js?v=').length - 1, 1);
});

test('a file with no </head> gives null', () => {
  assert.equal(withLook89Head('<html></html>', 'a', 'b'), null);
});

// ---- a small fake browser ----
function element({ id = '', classes = [], attrs = {}, section = null, text = '', rect = null } = {}) {
  const cls = new Set(classes);
  const handlers = {};
  const props = {};
  return {
    id, attrs: { ...attrs }, scrolls: 0, handlers, textContent: text,
    style: { props, setProperty: (n, v) => { props[n] = String(v); } },
    getBoundingClientRect: () => rect ?? { left: 0, width: 0 },
    classList: {
      add: (c) => cls.add(c), remove: (c) => cls.delete(c), contains: (c) => cls.has(c),
      toggle: (c, on = !cls.has(c)) => { if (on) cls.add(c); else cls.delete(c); return on; },
    },
    has: (c) => cls.has(c),
    getAttribute(n) { return this.attrs[n] ?? null; },
    setAttribute(n, v) { this.attrs[n] = String(v); },
    addEventListener(type, fn) { (handlers[type] ??= []).push(fn); },
    fire(type, event = {}) { for (const fn of handlers[type] ?? []) fn(event); },
    closest: () => section,
    scrollIntoView() { this.scrolls++; },
    focus() { this.focused = true; },
  };
}

function load({ hash = '', stored = null, sessionStored = null, phone = false } = {}) {
  const store = (first) => {
    const map = new Map(first === null ? [] : [['ctrlwatch_mode', first]]);
    return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, String(v)), map };
  };
  const root = element();
  const secs = IDS.map((id) => element({ id, classes: ['sec'] }));
  // On a phone the tab bar is 350px wide and its four tabs are 1,200px: it scrolls sideways.
  const tabs = IDS.map((id, i) => element({ attrs: { 'aria-controls': id, href: `#${id}` }, rect: { left: 26 + i * 300, width: 280 } }));
  const bar = Object.assign(element({ rect: { left: 26, width: 350 } }), phone
    ? { scrollWidth: 1200, clientWidth: 350, scrollLeft: 0 }
    : { scrollWidth: 1200, clientWidth: 1200, scrollLeft: 0 });
  const heads = [element({ text: 'The Shed Came First' }), element({ text: '\n  Fabrication\n' })];
  const card = element({ id: 'card-1', section: secs[2] }); // a part inside High Scores
  const buttons = ['print', 'terminal'].map((m) => element({ attrs: { 'data-mode': m } }));
  const win = Object.assign(element(), { scrolledTo: null, scrollTo(x, y) { this.scrolledTo = [x, y]; } });
  // The page fonts load after the script runs. `fontsLoaded()` is the moment they are ready.
  const waiting = [];
  const document = {
    documentElement: root, activeElement: null, fonts: { ready: { then: (fn) => { waiting.push(fn); } } },
    querySelectorAll: (sel) => ({ '.sec': secs, '.tabs .t': tabs, '.modes button': buttons, '.headline, .tc-name': heads })[sel] ?? [],
    querySelector: (sel) => (sel === '.tabs' ? bar : null),
    getElementById: (id) => [...secs, card].find((e) => e.id === id) ?? null,
  };
  const ctx = {
    document, window: win, location: { hash },
    localStorage: store(stored), sessionStorage: store(sessionStored),
  };
  vm.runInNewContext(MODE_JS, ctx);
  vm.runInNewContext(PAGE_JS, ctx);
  const on = () => secs.filter((s) => s.has('on')).map((s) => s.id);
  const fontsLoaded = () => waiting.forEach((fn) => fn());
  return { ...ctx, root, secs, tabs, bar, card, buttons, win, heads, on, fontsLoaded };
}

for (const [stored, dark] of [[null, false], ['print', false], ['terminal', true]]) {
  test(`mode: stored ${stored === null ? 'nothing' : `"${stored}"`} shows ${dark ? 'dark' : 'paper'}`, () => {
    const page = load({ stored });
    assert.equal(page.root.has('mode-terminal'), dark);
    assert.equal(page.buttons[0].attrs['aria-pressed'], dark ? 'false' : 'true');
    assert.equal(page.buttons[1].attrs['aria-pressed'], dark ? 'true' : 'false');
  });
}

test('mode: an old choice in sessionStorage moves to localStorage', () => {
  const page = load({ sessionStored: 'terminal' });
  assert.equal(page.root.has('mode-terminal'), true);
  assert.equal(page.localStorage.getItem('ctrlwatch_mode'), 'terminal');
});

test('mode: a click on TERMINAL, then on PAPER, sets the class and writes both stores', () => {
  const page = load();
  page.buttons[1].fire('click');
  assert.equal(page.root.has('mode-terminal'), true);
  assert.equal(page.localStorage.getItem('ctrlwatch_mode'), 'terminal');
  assert.equal(page.sessionStorage.getItem('ctrlwatch_mode'), 'terminal');
  assert.equal(page.buttons[1].attrs['aria-pressed'], 'true');
  page.buttons[0].fire('click');
  assert.equal(page.root.has('mode-terminal'), false);
  assert.equal(page.localStorage.getItem('ctrlwatch_mode'), 'print');
});

test('tabs: a plain address shows Press Start, writes no hash and does not scroll', () => {
  const page = load();
  assert.deepEqual(page.on(), ['press-start']);
  assert.equal(page.location.hash, '');
  assert.equal(page.bar.scrolls, 0);
  assert.equal(page.win.scrolledTo, null);
  assert.equal(page.root.has('tabs-on'), true);
  assert.equal(page.tabs[0].attrs['aria-selected'], 'true');
  assert.equal(page.tabs[1].attrs['aria-selected'], 'false');
});

test('tabs: a deep link shows its section and leaves the page at the top', () => {
  // The masthead and the tabs are in the first view (point 3 of the 1989 checklist).
  const page = load({ hash: '#high-scores' });
  assert.deepEqual(page.on(), ['high-scores']);
  assert.equal(page.location.hash, '#high-scores');
  assert.deepEqual(page.win.scrolledTo, [0, 0]);
  assert.equal(page.bar.scrolls, 0);
  assert.equal(page.tabs[2].has('on'), true);
});

test('tabs: on a phone the tab bar scrolls sideways to the active tab', () => {
  const page = load({ hash: '#high-scores', phone: true });
  // The tab starts 600px from the start of the bar and is 280px wide: it goes to the middle of the 350px.
  assert.equal(page.bar.scrollLeft, 600 - (350 - 280) / 2);
  assert.equal(load({ hash: '#high-scores' }).bar.scrollLeft, 0, 'a bar that shows all its tabs does not scroll');
});

test('tabs: the tab bar goes to the active tab again when the fonts are loaded', () => {
  // The page font is wider than the font that shows first: each tab moves when it loads.
  const page = load({ hash: '#high-scores', phone: true });
  page.bar.scrollLeft = 0;
  page.fontsLoaded();
  assert.equal(page.bar.scrollLeft, 600 - (350 - 280) / 2);
});

test('headlines and interview names: each one gets the length of its longest word', () => {
  const page = load();
  assert.deepEqual(page.heads.map((h) => h.style.props['--len']), ['5', '11']);
});

test('tabs: a hash that names a part inside a section shows that section and scrolls to the part', () => {
  const page = load({ hash: '#card-1' });
  assert.deepEqual(page.on(), ['high-scores']);
  assert.equal(page.card.scrolls, 1);
  assert.equal(page.bar.scrolls, 0);
});

test('tabs: a hash that names nothing shows Press Start', () => {
  const page = load({ hash: '#nothing-here' });
  assert.deepEqual(page.on(), ['press-start']);
  assert.equal(page.bar.scrolls, 0);
});

test('tabs: a click (hashchange), then back to the plain address', () => {
  const page = load();
  page.location.hash = '#retro-ads';
  page.win.fire('hashchange', { type: 'hashchange' });
  assert.deepEqual(page.on(), ['retro-ads']);
  assert.equal(page.bar.scrolls, 1, 'a click on a tab brings the tab bar into view');
  assert.equal(page.win.scrolledTo, null);
  page.location.hash = '';
  page.win.fire('hashchange');
  assert.deepEqual(page.on(), ['press-start']);
});

test('tabs: the arrow keys move to the next tab and wrap around', () => {
  const page = load();
  let stopped = 0;
  const key = (k) => page.bar.fire('keydown', { key: k, preventDefault: () => { stopped++; } });
  page.document.activeElement = page.tabs[3];
  key('ArrowRight');
  assert.equal(page.location.hash, '#press-start');
  page.document.activeElement = page.tabs[0];
  key('ArrowLeft');
  assert.equal(page.location.hash, '#retro-ads');
  key('End');
  assert.equal(page.location.hash, '#retro-ads');
  key('a');
  assert.equal(stopped, 3);
});
```

- [ ] **Step 2: Run the test to see it fail**

Run: `node --test test/look89-shell.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/look89-shell.mjs`.

- [ ] **Step 3: Write the head-tag code**

Create `scripts/lib/look89-shell.mjs`:

```js
/**
 * The three head tags of a new-look issue: the mode script, the style link
 * and the script link. `inject:shell` adds them (design sections 7.2, 7.5).
 */

export const MODE_MARKER_V7 = 'cw-mode-v7';

/* Mode script — v7, for new-look issues only.
 * The key and the values are the ones of the rest of the site.
 * Nothing stored, or `print`: paper. `terminal`: dark.
 * sessionStorage is read one time, to move an old choice to localStorage. */
export const MODE_SCRIPT_V7 = `<script>/* ${MODE_MARKER_V7} */(function(){try{var m=localStorage.getItem('ctrlwatch_mode');if(m===null){m=sessionStorage.getItem('ctrlwatch_mode');if(m!==null)localStorage.setItem('ctrlwatch_mode',m);}if(m==='terminal')document.documentElement.classList.add('mode-terminal');}catch(e){}})();</script>`;

export const look89CssLink = (hash) => `<link rel="stylesheet" href="/issues/_look89.css?v=${hash}">`;
export const look89JsTag = (hash) => `<script src="/issues/_look89.js?v=${hash}" defer></script>`;

const OLD_TAGS_RE = new RegExp(
  [
    `<script>/\\* ${MODE_MARKER_V7} \\*/[\\s\\S]*?</script>\\n?`,
    '<link rel="stylesheet" href="/issues/_look89\\.css(?:\\?v=[a-z0-9]+)?">\\n?',
    '<script src="/issues/_look89\\.js(?:\\?v=[a-z0-9]+)?" defer></script>\\n?',
  ].join('|'),
  'g',
);

/**
 * `html` with the three head tags just before `</head>`, with these hashes.
 * A second call with the same hashes gives the same string. Returns null
 * when the file has no `</head>`.
 */
export function withLook89Head(html, cssHash, jsHash) {
  const clean = html.replace(OLD_TAGS_RE, '');
  const at = clean.lastIndexOf('</head>');
  if (at === -1) return null;
  const tags = `${MODE_SCRIPT_V7}\n${look89CssLink(cssHash)}\n${look89JsTag(jsHash)}\n`;
  return clean.slice(0, at) + tags + clean.slice(at);
}
```

- [ ] **Step 4: Write the page script**

Create `public/issues/_look89.js`:

```js
/* CTRL+WATCH new look: the tabs and the mode buttons of an issue with
   data-look="89". Loaded with `defer`. With no script the page shows all the
   sections one after the other. */
(function () {
  var root = document.documentElement;
  var secs = Array.prototype.slice.call(document.querySelectorAll('.sec'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs .t'));
  var bar = document.querySelector('.tabs');

  // The style file sets the size of a headline, and of the name above an
  // interview, from --len: the letters of its longest word.
  Array.prototype.forEach.call(document.querySelectorAll('.headline, .tc-name'), function (h) {
    var len = 1;
    h.textContent.trim().split(/\s+/).forEach(function (word) { if (word.length > len) len = word.length; });
    h.style.setProperty('--len', len);
  });

  // On a phone the tab bar scrolls sideways. This brings a tab to the middle of the bar.
  function reveal(tab) {
    if (!(bar.scrollWidth > bar.clientWidth)) return;
    var b = bar.getBoundingClientRect();
    var t = tab.getBoundingClientRect();
    bar.scrollLeft += t.left - b.left - (b.width - t.width) / 2;
  }

  var active = null;
  function show(id) {
    secs.forEach(function (s) { s.classList.toggle('on', s.id === id); });
    tabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      if (on) { active = t; reveal(t); }
    });
  }

  // Show the section that the address names. The hash can also name a part
  // inside a section. With no hash, or a hash that names nothing: the first
  // section, no scroll, and nothing is written to the address.
  // `first` is true when the page opens. Then a section stays at the top of the
  // page, with the masthead in view. After a click the tab bar comes into view.
  function route(first) {
    var id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    var target = id ? document.getElementById(id) : null;
    var sec = null;
    if (target) sec = target.classList.contains('sec') ? target : target.closest('.sec');
    if (!sec) { show(secs[0].id); return; }
    show(sec.id);
    if (target !== sec) target.scrollIntoView();
    else if (first === true) window.scrollTo(0, 0);
    else bar.scrollIntoView();
  }

  if (secs.length && bar) {
    root.classList.add('tabs-on');
    route(true);
    // The page font is wider than the font that shows first. When it is loaded the tabs are in their place.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (active) reveal(active); });
    // A click on a tab is a plain link to "#id". The browser writes the hash
    // and the history entry; this shows the section. Back and forward come
    // here too.
    window.addEventListener('hashchange', route);
    bar.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i === -1) return;
      var n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      if (n === null) return;
      e.preventDefault();
      tabs[n].focus();
      location.hash = tabs[n].getAttribute('href');
    });
  }

  // PAPER and TERMINAL. The values are the ones of the rest of the site.
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.modes button'));
  function paint() {
    var mode = root.classList.contains('mode-terminal') ? 'terminal' : 'print';
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-mode') === mode ? 'true' : 'false');
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var mode = b.getAttribute('data-mode');
      root.classList.toggle('mode-terminal', mode === 'terminal');
      try {
        sessionStorage.setItem('ctrlwatch_mode', mode);
        localStorage.setItem('ctrlwatch_mode', mode);
      } catch (e) {}
      paint();
    });
  });
  paint();
})();
```

- [ ] **Step 5: Run the test to see it pass**

Run: `node --test test/look89-shell.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 17`, `pass 17`, `fail 0`.

- [ ] **Step 6: Commit**

```bash
git add public/issues/_look89.js scripts/lib/look89-shell.mjs test/look89-shell.test.mjs
git commit -m "feat(look89): the page script (tabs, modes) and the head tags" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 8: The injectors of today

**Files:**
- Modify: `scripts/inject-issue-shell.mjs`
- Modify: `scripts/inject-issue-subscribe.mjs`, `scripts/inject-issue-trust.mjs`
- Modify: `scripts/inject-issue-top50link.mjs`, `scripts/inject-issue-reviewlinks.mjs`, `scripts/inject-issue-vslinks.mjs`, `scripts/inject-issue-tabhash.mjs`
- Test: `test/look89-injectors.test.mjs`

**Interfaces:**
- Consumes: `isLook89`, `hasLook89Attr`; `withLook89Head`; `subscribeHtml89`, `trustHtml89`; `withRepo`, `inject`, `issueFile`; `public/issues/_look89.css` and `public/issues/_look89.js` (the shell injector reads them for their hash).
- Produces: on a new-look issue, `inject:shell` writes the three new-look head tags and not `_shell.css` or `cw-mode-v6`; `inject:subscribe` and `inject:trust` write their block with class names; the other four write nothing. On an old issue no injector changes what it writes (design 7.5).

Six of the seven use `runIssueInjector` of `scripts/lib/fenced-inject.mjs`: when `buildBlock(issue, html)` returns `null`, the issue is skipped. `inject:shell` has its own loop and reads the mark from the file.

- [ ] **Step 1: Write the failing test**

Create `test/look89-injectors.test.mjs`:

```js
// The injectors of today, run on a new-look issue (design section 7.5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withRepo, inject, issueFile } from './helpers/look89-repo.mjs';

const count = (html, needle) => html.split(needle).length - 1;
const fence = (html, name) =>
  new RegExp(`<!-- ctrlwatch:${name}:start -->([\\s\\S]*?)<!-- ctrlwatch:${name}:end -->`).exec(html)?.[1] ?? null;

test('top50link, reviewlinks, vslinks and tabhash skip a new-look issue', () => withRepo((root) => {
  const before = issueFile(root);
  for (const name of ['top50link', 'reviewlinks', 'vslinks', 'tabhash']) {
    const run = inject(root, name);
    assert.equal(run.status, 0, `inject:${name}: ${run.stderr}`);
  }
  assert.equal(issueFile(root), before);
}));

test('subscribe and trust write their block with class names and no colour', () => withRepo((root) => {
  for (const name of ['subscribe', 'trust']) assert.equal(inject(root, name).status, 0);
  const html = issueFile(root);
  const subscribe = fence(html, 'subscribe');
  const trust = fence(html, 'trust');
  assert.ok(subscribe.includes('<aside class="subscribe">') && subscribe.includes('href="/#subscribe"'));
  assert.ok(trust.includes('<div class="legend">') && trust.includes('href="/about#how-this-is-made"'));
  for (const block of [subscribe, trust]) assert.ok(!/style=|#[0-9a-f]{6}\b|font-family/i.test(block), 'style in the markup');
  // The subscribe banner is above the footer. The legend is in it.
  assert.ok(html.indexOf('ctrlwatch:subscribe:end') < html.indexOf('<footer class="foot">'));
  assert.ok(html.indexOf('<footer class="foot">') < html.indexOf('ctrlwatch:trust:start'));
  assert.ok(html.indexOf('ctrlwatch:trust:end') < html.indexOf('</footer>'));
}));

test('shell writes the three new-look head tags, and not the tags of the old look', () => withRepo((root) => {
  assert.equal(inject(root, 'shell').status, 0);
  const html = issueFile(root);
  assert.equal(count(html, 'cw-mode-v7'), 1);
  assert.match(html, /<link rel="stylesheet" href="\/issues\/_look89\.css\?v=[0-9a-f]{8}">\n<script src="\/issues\/_look89\.js\?v=[0-9a-f]{8}" defer><\/script>\n<\/head>/);
  assert.ok(!html.includes('_shell.css') && !html.includes('cw-mode-v6'));
  assert.equal(inject(root, 'shell').status, 0);
  assert.equal(issueFile(root), html, 'a second run changes nothing');
}));
```

- [ ] **Step 2: Run the test to see it fail**

Run: `node --test test/look89-injectors.test.mjs 2>&1 | /usr/bin/grep -E "^(✖|ℹ (tests|pass|fail))"`
Expected: `tests 3`, `fail 3`. Today's injectors treat the new-look issue as an old one.

- [ ] **Step 3: Change the four injectors that skip**

Change `scripts/inject-issue-top50link.mjs`:

```diff
--- a/scripts/inject-issue-top50link.mjs
+++ b/scripts/inject-issue-top50link.mjs
@@ -20,6 +20,7 @@
  */
 
 import { runIssueInjector } from './lib/fenced-inject.mjs';
+import { isLook89 } from './lib/look89.mjs';
 
 const START_MARK = '<!-- ctrlwatch:top50link:start -->';
 const END_MARK = '<!-- ctrlwatch:top50link:end -->';
@@ -28,7 +29,8 @@ const END_MARK = '<!-- ctrlwatch:top50link:end -->';
 // generations. Captures the whole opening tag so we can insert right after it.
 const SECTION_RE = /<(?:section|div)[^>]*\bid="(?:high-scores|top-50|highscores)"[^>]*>/i;
 
-function buildBlock() {
+function buildBlock(issue) {
+  if (isLook89(issue)) return null; // new look: the skeleton has the Top 50 button
   // Self-contained inline styles — issue templates have wildly different CSS,
   // so we lean on none of it. Neon-cyan angular CTA in the house aesthetic.
   return [
```

Change `scripts/inject-issue-reviewlinks.mjs`:

```diff
--- a/scripts/inject-issue-reviewlinks.mjs
+++ b/scripts/inject-issue-reviewlinks.mjs
@@ -21,6 +21,7 @@ import { readFile, readdir } from 'node:fs/promises';
 import matter from 'gray-matter';
 import { runIssueInjector } from './lib/fenced-inject.mjs';
 import { escapeHtml } from './lib/escape.mjs';
+import { isLook89 } from './lib/look89.mjs';
 
 const REVIEWS_DIR = 'src/content/reviews';
 const START_MARK = '<!-- ctrlwatch:reviewlinks:start -->';
@@ -43,6 +44,7 @@ for (const file of (await readdir(REVIEWS_DIR)).filter((f) => f.endsWith('.md'))
 }
 
 function buildBlock(issue) {
+  if (isLook89(issue)) return null; // new look: inject:look writes the review buttons
   const entries = byIssue.get(issue.slug);
   if (!entries || !entries.length) return null;
 
```

Change `scripts/inject-issue-vslinks.mjs`:

```diff
--- a/scripts/inject-issue-vslinks.mjs
+++ b/scripts/inject-issue-vslinks.mjs
@@ -18,6 +18,7 @@ import { readFile, readdir } from 'node:fs/promises';
 import matter from 'gray-matter';
 import { runIssueInjector } from './lib/fenced-inject.mjs';
 import { escapeHtml } from './lib/escape.mjs';
+import { isLook89 } from './lib/look89.mjs';
 
 const VS_DIR = 'src/content/vs';
 const START_MARK = '<!-- ctrlwatch:vslink:start -->';
@@ -39,6 +40,7 @@ for (const file of (await readdir(VS_DIR)).filter((f) => f.endsWith('.md'))) {
 }
 
 function buildBlock(issue) {
+  if (isLook89(issue)) return null; // new look: inject:look writes the fight button
   const entry = byIssue.get(issue.slug);
   if (!entry) return null;
 
```

Change `scripts/inject-issue-tabhash.mjs`:

```diff
--- a/scripts/inject-issue-tabhash.mjs
+++ b/scripts/inject-issue-tabhash.mjs
@@ -22,6 +22,7 @@
  */
 
 import { runIssueInjector } from './lib/fenced-inject.mjs';
+import { isLook89 } from './lib/look89.mjs';
 
 const START_MARK = '<!-- ctrlwatch:tabhash:start -->';
 const END_MARK = '<!-- ctrlwatch:tabhash:end -->';
@@ -51,7 +52,8 @@ const SCRIPT =
   "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();" +
   '})();</script>';
 
-function buildBlock() {
+function buildBlock(issue) {
+  if (isLook89(issue)) return null; // new look: _look89.js does the tab routing
   return [START_MARK, SCRIPT, END_MARK].join('\n');
 }
 
```

- [ ] **Step 4: Change `inject:subscribe` and `inject:trust`**

Change `scripts/inject-issue-subscribe.mjs`:

```diff
--- a/scripts/inject-issue-subscribe.mjs
+++ b/scripts/inject-issue-subscribe.mjs
@@ -14,13 +14,16 @@
  */
 
 import { runIssueInjector } from './lib/fenced-inject.mjs';
+import { isLook89 } from './lib/look89.mjs';
+import { subscribeHtml89 } from './lib/look89-blocks.mjs';
 
 const START_MARK = '<!-- ctrlwatch:subscribe:start -->';
 const END_MARK = '<!-- ctrlwatch:subscribe:end -->';
 
 const FOOTER_RE = /<footer[^>]*>/i;
 
-function buildBlock() {
+function buildBlock(issue) {
+  if (isLook89(issue)) return [START_MARK, subscribeHtml89(), END_MARK].join('\n');
   return [
     START_MARK,
     '<div style="margin:48px auto 32px;max-width:720px;padding:20px 18px;' +
```

Change `scripts/inject-issue-trust.mjs`:

```diff
--- a/scripts/inject-issue-trust.mjs
+++ b/scripts/inject-issue-trust.mjs
@@ -14,6 +14,8 @@
  */
 
 import { runIssueInjector } from './lib/fenced-inject.mjs';
+import { isLook89 } from './lib/look89.mjs';
+import { trustHtml89 } from './lib/look89-blocks.mjs';
 
 const START_MARK = '<!-- ctrlwatch:trust:start -->';
 const END_MARK = '<!-- ctrlwatch:trust:end -->';
@@ -33,6 +35,7 @@ const TIME_CAPSULE_BY_ISSUE = {
 
 function buildBlock(issue) {
   const timeCapsule = TIME_CAPSULE_BY_ISSUE[issue.slug] ?? TIME_CAPSULE_STANDARD;
+  if (isLook89(issue)) return [START_MARK, trustHtml89(timeCapsule), END_MARK].join('\n');
   const line = (tag, color, text) =>
     `<span style="display:inline-block;border:1px solid ${color};color:${color};` +
     `padding:1px 5px;margin-right:6px;font-size:9px;letter-spacing:0.08em;">${tag}</span>${text}`;
```

- [ ] **Step 5: Change `inject:shell`**

Change `scripts/inject-issue-shell.mjs`:

```diff
--- a/scripts/inject-issue-shell.mjs
+++ b/scripts/inject-issue-shell.mjs
@@ -12,6 +12,8 @@
 import { readdir, readFile, writeFile } from 'node:fs/promises';
 import { createHash } from 'node:crypto';
 import { join } from 'node:path';
+import { hasLook89Attr } from './lib/look89.mjs';
+import { withLook89Head } from './lib/look89-shell.mjs';
 
 const ISSUES_DIR = 'public/issues';
 
@@ -26,6 +28,13 @@ const SHELL_CSS_HASH = createHash('md5')
   .digest('hex')
   .slice(0, 8);
 
+/* A new-look issue (data-look="89") gets its own three head tags, and
+ * no _shell.css and no v6 script. The same content-hash rule applies. */
+const hashOf = async (name) =>
+  createHash('md5').update(await readFile(join(ISSUES_DIR, name))).digest('hex').slice(0, 8);
+const LOOK89_CSS_HASH = await hashOf('_look89.css');
+const LOOK89_JS_HASH = await hashOf('_look89.js');
+
 const LINK_HREF = `/issues/_shell.css?v=${SHELL_CSS_HASH}`;
 const LINK_TAG = `<link rel="stylesheet" href="${LINK_HREF}">`;
 const OLD_LINK_RE = /<link rel="stylesheet" href="\/issues\/_shell\.css(?:\?v=[a-z0-9]+)?">\n?/g;
@@ -60,6 +69,20 @@ for (const slug of slugs) {
     continue;
   }
 
+  if (hasLook89Attr(html)) {
+    const out = withLook89Head(html, LOOK89_CSS_HASH, LOOK89_JS_HASH);
+    if (out === null) {
+      console.warn(`! ${file} — no </head> tag found, skipping`);
+    } else if (out === html) {
+      skipped++;
+    } else {
+      await writeFile(file, out);
+      console.log(`+ ${file} (new look)`);
+      touched++;
+    }
+    continue;
+  }
+
   const hasCurrentLink = html.includes(LINK_HREF);
   const hasV6 = html.includes(MODE_MARKER_V6);
 
```

- [ ] **Step 6: Run the test to see it pass**

Run: `node --test test/look89-injectors.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 3`, `pass 3`, `fail 0`.

- [ ] **Step 7: Prove that no old issue changes**

Run:

```bash
for s in og seo top50link reviewlinks vslinks subscribe trust tabhash shell look; do node scripts/inject-issue-$s.mjs > /dev/null 2>&1 || echo "FAIL $s"; done
git status --short public/issues/
```

Expected: no `FAIL` line. `git status` prints nothing: `_look89.css` and `_look89.js` are committed, and no issue file changed. If a file of an old issue shows, an injector changed what it writes for an old issue. Find the change and repair it before you go on. Do not commit the changed issue file.

- [ ] **Step 8: Run all tests**

Run: `node --test 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 215`, `pass 215`, `fail 0`.

- [ ] **Step 9: Commit**

```bash
git add scripts/inject-issue-shell.mjs scripts/inject-issue-subscribe.mjs scripts/inject-issue-trust.mjs scripts/inject-issue-top50link.mjs scripts/inject-issue-reviewlinks.mjs scripts/inject-issue-vslinks.mjs scripts/inject-issue-tabhash.mjs test/look89-injectors.test.mjs
git commit -m "feat(look89): the injectors branch on the look of the issue" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 9: The page copy of a painted cover, and the fight fields

**Files:**
- Create: `scripts/lib/cover-page.mjs`
- Modify: `scripts/generate-covers.mjs`
- Modify: `src/content.config.ts`
- Test: `test/cover-page.test.mjs`

**Interfaces:**
- Consumes: `isLook89`; `sharp`.
- Produces, from `scripts/lib/cover-page.mjs`: `PAGE_COVER_WIDTH = 720`; `pageCoverJpeg(png: Buffer): Promise<Buffer>`, a JPEG 720px wide.
- Produces: `npm run covers` writes `public/covers/NNN-page.jpg` for an issue that has both `look: '89'` and a `hero`. `coverBlock` (Task 3) shows that file. The covers of old issues do not change.
- Produces: the `bossFights` schema accepts three optional fields: `pullQuote`, `nickA`, `nickB`. `fightBlock` (Task 3) reads them.

- [ ] **Step 1: Write the failing test**

Create `test/cover-page.test.mjs`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { pageCoverJpeg, PAGE_COVER_WIDTH } from '../scripts/lib/cover-page.mjs';

test('the page copy of a splash cover is a JPEG, 720px wide, with the same shape', async () => {
  const splash = await sharp({ create: { width: 1080, height: 1440, channels: 3, background: '#E5252A' } }).png().toBuffer();
  const meta = await sharp(await pageCoverJpeg(splash)).metadata();
  assert.equal(meta.format, 'jpeg');
  assert.equal(meta.width, PAGE_COVER_WIDTH);
  assert.equal(meta.height, 960);
});
```

- [ ] **Step 2: Run the test to see it fail**

Run: `node --test test/cover-page.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/cover-page.mjs`.

- [ ] **Step 3: Write the code**

Create `scripts/lib/cover-page.mjs`:

```js
/**
 * The page-size copy of a painted cover, for the Press Start section of a
 * new-look issue. The splash PNG is above 1MB; this copy is a small JPEG.
 */
import sharp from 'sharp';

export const PAGE_COVER_WIDTH = 720;

/** A JPEG, 720px wide, of the splash cover `png` (a Buffer). */
export function pageCoverJpeg(png) {
  return sharp(png).resize({ width: PAGE_COVER_WIDTH }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}
```

- [ ] **Step 4: Run the test to see it pass**

Run: `node --test test/cover-page.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 1`, `pass 1`, `fail 0`.

- [ ] **Step 5: Make `npm run covers` write the page copy**

Change `scripts/generate-covers.mjs`:

```diff
--- a/scripts/generate-covers.mjs
+++ b/scripts/generate-covers.mjs
@@ -21,6 +21,8 @@ import { readFile, writeFile, mkdir } from 'node:fs/promises';
 import { join } from 'node:path';
 import { issues } from '../src/data/issues.js';
 import { composeCover, TARGETS } from './lib/cover-compositor.mjs';
+import { pageCoverJpeg } from './lib/cover-page.mjs';
+import { isLook89 } from './lib/look89.mjs';
 
 const OUT_DIR = 'public/covers';
 const FONT_DIR = 'scripts/fonts';
@@ -328,6 +330,12 @@ for (const issue of published) {
       const out = join(OUT_DIR, `${issue.slug}-${name}.png`);
       await writeFile(out, png);
       console.log(`+ ${out} (splash)`);
+      if (name === 'splash' && isLook89(issue)) {
+        // New look: the issue page shows a small copy of the painted cover.
+        const page = join(OUT_DIR, `${issue.slug}-page.jpg`);
+        await writeFile(page, await pageCoverJpeg(png));
+        console.log(`+ ${page} (page copy)`);
+      }
     }
     splashCount++;
   } else {
```

Do not run `npm run covers` here. No issue has `look: '89'` yet, so the new lines do not run, and a run would only write the cover files of today again.

- [ ] **Step 6: Add the three optional fields of a fight**

Change `src/content.config.ts`:

```diff
--- a/src/content.config.ts
+++ b/src/content.config.ts
@@ -118,6 +118,11 @@ const bossFights = defineCollection({
     slugB: z.string().optional(),
     category: z.string(),
     winner: z.enum(['A', 'B']),
+    // New look (#023+): shown in the fight block of the issue. All optional.
+    pullQuote: z.string().optional(),
+    // A short name for each corner, such as "THE FACTORY".
+    nickA: z.string().optional(),
+    nickB: z.string().optional(),
     scoresA: fiveAxis,
     scoresB: fiveAxis,
     description: z.string().max(155),
```

- [ ] **Step 7: Check that the 21 fight files of today stay valid**

Run: `npm run build 2>&1 | tail -2`
Expected: the last line ends with `[build] Complete!` and the exit code is 0. A schema fault stops the build with the name of the file.

- [ ] **Step 8: Commit**

```bash
git add scripts/lib/cover-page.mjs scripts/generate-covers.mjs src/content.config.ts test/cover-page.test.mjs
git commit -m "feat(look89): the page copy of a painted cover; three optional fight fields" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 10: The gate

**Files:**
- Create: `scripts/lib/look89-checks.mjs`
- Modify: `scripts/verify-pipeline.mjs`
- Modify: `scripts/ship-issue.mjs`
- Test: `test/look89-checks.test.mjs`, `test/look89-pipeline.test.mjs`

**Interfaces:**
- Consumes: `SECTIONS`, `MARKS`, `SHORT_MIN`, `SHORT_MAX`, `RUN_MAX`, `PICTURE_SECTIONS`, `PICTURE_MAX`, `YOB_ADDRESS`, `REVIEWED_BY`, `sectionHtml`, `hasLook89Attr`, `isLook89`; `textRuns`, `pictureRuns`, `bodyWords`; `parseTop50(html)` from `scripts/lib/top50-parse.mjs` (it is there today; it returns `[]` when the ranks are not 1 to N with N of 40 or more); `shippedIssue`, `openIssue`, `allThere`, `ISSUE`, `words`; `withRepo`, `inject`, `issueFile`.
- Produces, from `scripts/lib/look89-checks.mjs`:
  - `checkL1(html)` to `checkL4(html)`, `checkL5(html, ctx)`, `checkL6(html, ctx)`, `checkL7(html)` to `checkL10(html)`: each returns `string[]`, the problems. An empty list is a pass. Each problem starts with the check's name, for example `L4: `.
  - `checkLook89(html, ctx): string[]`: all ten.
  - `lookProblems(issue, html, ctx): string[]`: what the gate runs for each published issue. It returns one `L1` problem when `issues.js` and the file do not agree on the look; `[]` for an old issue; the result of `checkLook89` for a new-look issue.
  - `ctx` is `{ exists(path): boolean }`, with `path` from the repo root, such as `public/issues/023/cards/x.png`.
- Produces: `npm run verify` has a section "New look"; its fence check skips a new-look issue (L2 covers it); its cover check wants `public/covers/NNN-page.jpg` for a new-look issue with a `hero`. `npm run ship:issue` has the step `inject:look` after `inject:shell`.

The ten checks are the table of design 7.6. L10 is the picture rule (decisions 22 and 26): it reads the eight sections of `PICTURE_SECTIONS` and fails a picture run above `PICTURE_MAX` words. L2 also fails when a mark of the old look is in a new-look file (`_shell.css`, `cw-mode-v6`, and the four fences that are skipped).

- [ ] **Step 1: Write the two failing tests**

Create `test/look89-checks.test.mjs`:

```js
// Each gate check L1 to L10 passes on a good new-look issue and fails on a
// copy with that one fault (design section 10).
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkL1, checkL2, checkL3, checkL4, checkL5, checkL6, checkL7, checkL8, checkL9, checkL10, checkLook89, lookProblems,
} from '../scripts/lib/look89-checks.mjs';
import { MARKS, PICTURE_SECTIONS, sectionHtml } from '../scripts/lib/look89.mjs';
import { ISSUE, allThere, shippedIssue, openIssue, words } from './helpers/look89-fixture.mjs';

let good;
before(async () => { good = await shippedIssue(); });

const fails = (problems, re) => {
  assert.ok(problems.length > 0, 'the check found no problem');
  assert.ok(problems.some((p) => re.test(p)), `no problem matches ${re}: ${problems.join(' | ')}`);
};

test('a good issue passes all the checks', () => {
  assert.deepEqual(checkLook89(good, allThere), []);
});

test('L1 fails with no data-look, and with a <style> block', () => {
  fails(checkL1(good.replace(' data-look="89"', '')), /^L1: <html> has no data-look/);
  fails(checkL1(good.replace('</head>', '<style>p{color:red}</style></head>')), /^L1: the file has a <style> block/);
});

test('L2 fails with a missing marker, a marker of the old look, and an empty review block', () => {
  fails(checkL2(good.replace('cw-mode-v7', 'cw-mode-v0')), /^L2: expected exactly 1 × "cw-mode-v7", found 0/);
  fails(checkL2(good.replace('<!-- ctrlwatch:trust:start -->', '')), /ctrlwatch:trust:start/);
  fails(checkL2(good.replace('</head>', '<link rel="stylesheet" href="/issues/_shell.css?v=1"></head>')), /belongs to the old look/);
  fails(checkL2(good.replace(MARKS.profile[0], '').replace(MARKS.profile[1], '')), /^L2: 1 review block\(s\), 0 filled/);
});

test('L2 does not count the article that a note for the writer names', () => {
  const note = '<!-- Do not write <article class="profile"> by hand. -->';
  assert.deepEqual(checkL2(good.replace('<main>', `<main>${note}`)), []);
});

test('L3 fails with the tab bar after the first section, a missing section, a missing sticker, a missing tab', () => {
  const tabBar = /<nav class="tabs"[\s\S]*?<\/nav>/.exec(good)[0];
  fails(checkL3(good.replace(tabBar, '').replace('</main>', `</main>${tabBar}`)), /^L3: the masthead and the tab bar must come before/);
  fails(checkL3(good.replace('id="game-over"', 'id="game-ovr"')), /^L3: section "game-over" is missing/);
  fails(checkL3(good.replace('class="sticker st-levels"', 'class="sticker"')), /^L3: section "hidden-levels" has no sticker/);
  fails(checkL3(good.replace('href="#cheat-codes"', 'href="#cheats"')), /^L3: the tab bar has no tab for "cheat-codes"/);
});

test('L3 fails with two sections in the wrong order', () => {
  const sec = (id) => new RegExp(`<section class="sec" id="${id}"[\\s\\S]*?</section>`).exec(good)[0];
  const [a, b] = [sec('game-over'), sec('save-point')];
  const swapped = good.replace(a, '@@A@@').replace(b, a).replace('@@A@@', b);
  fails(checkL3(swapped), /^L3: section "save-point" is out of order/);
});

test('L4 fails with a run of text above 200 words, and names the section', () => {
  const long = good.replace('<p>THE NEXT PARAGRAPH.</p>', `<p>${words(201)}</p>`);
  fails(checkL4(long), /^L4: press-start: 2\d\d words with no break/);
});

test('L4 passes when a pull quote breaks the same text', () => {
  const broken = good.replace('<p>THE NEXT PARAGRAPH.</p>',
    `<p>${words(120)}</p><blockquote class="pq">A quote.</blockquote><p>${words(81)}</p>`);
  assert.deepEqual(checkL4(broken), []);
});

test('L5 fails with a short text that is too long or too short', async () => {
  const para = /<p>First paragraph\.[\s\S]*?<\/p>/.exec(good)[0];
  fails(checkL5(good.replace(para, `<p>${words(230)}</p>`), allThere), /^L5: review "test-channel": the short text is 3\d\d words/);
  fails(checkL5(good.replace(para, '<p>Too short.</p>'), allThere), /^L5: review "test-channel": the short text is 1\d\d words/);
});

test('L5 fails with a missing card file, a missing review page, a missing "Reviewed by" line', () => {
  fails(checkL5(good, { exists: (p) => !p.endsWith('cards/test-channel.png') }), /the card file public\/issues\/099\/cards\/test-channel\.png is missing/);
  fails(checkL5(good, { exists: (p) => !p.startsWith('src/content/reviews/') }), /no link to a review page that exists/);
  fails(checkL5(good.replace('Reviewed by: the C+W desk', 'Reviewed by: nobody'), allThere), /the line "Reviewed by: the C\+W desk" is missing/);
});

test('L6 fails with an empty fight block, a wrong length, a missing fight page', () => {
  fails(checkL6(openIssue(), allThere), /^L6: the fight block "alpha-vs-beta" is empty/);
  const para = /<p>The fight starts\.[\s\S]*?<\/p>/.exec(good)[0];
  fails(checkL6(good.replace(para, '<p>Short.</p>'), allThere), /^L6: fight "alpha-vs-beta": the short text is \d\d words/);
  fails(checkL6(good, { exists: (p) => !p.startsWith('src/content/vs/') }), /no link to a fight page that exists/);
});

test('L7 fails with no coupon, and with a wrong address', () => {
  fails(checkL7(good.replace('class="coupon"', 'class="box"')), /^L7: #save-point has no coupon/);
  fails(checkL7(good.replaceAll('mailto:yob@ctrl-watch.xyz', 'mailto:yob@example.com')), /^L7:/);
});

test('L8 fails with an ad that has no label, and an interview that has no warning', () => {
  fails(checkL8(good.replace('<p class="par">PARODY AD</p>', '')), /^L8: ad 1 has no "PARODY AD" label/);
  fails(checkL8(good.replace('⚠ SATIRICAL / FICTIONAL — ', '')), /^L8: interview 1 has no fiction warning/);
});

test('L9 fails with a table that does not parse, and with no link to the live Top 50', () => {
  fails(checkL9(good.replace('<td class="rank">7</td>', '<td class="rank">77</td>')), /^L9: the ranking table does not parse/);
  fails(checkL9(good.replace('href="/top50/"', 'href="/top-50/"')), /^L9: #high-scores has no link to \/top50\//);
});

const ITEM_TEXT = '<p>THE TEXT OF THE ITEM, ABOUT 120 WORDS.</p>';
const quoted = (n) => `<p>${words(n)}</p><blockquote class="pq blue">A quote.</blockquote>`;

test('L10 fails with more than 350 words and no picture in a text section, and names the section', () => {
  // Three runs of 120 words with a quote after each: the break rule (L4) is met, the picture rule is not.
  const long = good.replace(ITEM_TEXT, quoted(120) + quoted(120) + quoted(120));
  assert.deepEqual(checkL4(long), []);
  fails(checkL10(long), /^L10: now-loading: 3\d\d words with no picture \(limit 350\)/);
});

test('L10 passes when a drawn sign stands in the same text', () => {
  const sign = '<figure class="spot sign-clock" aria-hidden="true"></figure>';
  assert.deepEqual(checkL10(good.replace(ITEM_TEXT, quoted(120) + quoted(120) + sign + quoted(120))), []);
});

test('L10 is for the eight text sections: an interview is long text too, a review has its card', () => {
  const sign = '<figure class="spot sign-clock" aria-hidden="true"></figure>';
  const question = '<p><span class="who">C+W</span>THE QUESTION.</p>';
  const answer = '<p><span class="who s">NAME</span>THE ANSWER.</p>';
  assert.ok(sectionHtml(good, 'time-capsule').includes(sign), 'the skeleton has a sign in its interview');
  // 240 words above the sign and 240 words below it: two runs. With no sign: one run.
  const long = good.replace(question, quoted(120) + quoted(120)).replace(answer, quoted(120) + quoted(120));
  assert.notEqual(long, good);
  assert.deepEqual(checkL10(long), []);
  fails(checkL10(long.replace(sign, '')), /^L10: time-capsule: \d{3} words with no picture \(limit 350\)/);
  // A review and a fight have their cards. An ad is short: the gate checks each ad, not a word count.
  assert.deepEqual(PICTURE_SECTIONS.filter((id) => ['player-profiles', 'boss-fight', 'retro-ads'].includes(id)), []);
});

test('L10 in Retro Ads: each ad shows a picture', () => {
  // The owner's list of pictures (D-051) names no price star. So each ad shows one drawn sign.
  const sign = '<figure class="spot sign-play" aria-hidden="true"></figure>';
  assert.ok(sectionHtml(good, 'retro-ads').includes(sign), 'the skeleton has a sign in its ad');
  assert.deepEqual(checkL10(good), []);
  fails(checkL10(good.replace(sign, '')), /^L10: retro-ads: ad 1 shows no picture \("THE PRODUCT NAME™"\)$/);
  // A second ad with no sign: the message names that ad. A sign in the first ad does not count for the second.
  const ad = /<article class="ad">[\s\S]*?<\/article>/.exec(good)[0];
  const second = ad.replace(sign, '').replace('THE PRODUCT NAME™', 'A SECOND PRODUCT™');
  fails(checkL10(good.replace(ad, ad + second)), /^L10: retro-ads: ad 2 shows no picture \("A SECOND PRODUCT™"\)$/);
});

test('L10 in High Scores: the notes below the chart need a sign, and the text of the chart is not counted', () => {
  const sign = '<figure class="spot sign-star" aria-hidden="true"></figure>';
  const reason = '<p>THE REASON, IN A SHORT PARAGRAPH.</p>';
  assert.ok(sectionHtml(good, 'high-scores').includes(sign), 'the skeleton has a sign in its first note');
  // The chart of the fixture has more than 350 words in its rows when each row is long: that is no fault.
  const chart = good.replace(/<td class="genre">[^<]*<\/td>/g, `<td class="genre">${words(60)}</td>`);
  assert.notEqual(chart, good);
  assert.deepEqual(checkL10(chart), []);
  // 240 words in the note, below its sign: no fault. 480 words with no sign: a fault.
  const long = good.replace(reason, quoted(120) + quoted(120));
  assert.notEqual(long, good);
  assert.deepEqual(checkL10(long), []);
  const longer = good.replace(sign, '').replace(reason, quoted(120) + quoted(120) + quoted(120) + quoted(120));
  fails(checkL10(longer), /^L10: high-scores: \d{3} words with no picture \(limit 350\)/);
});

test('L10 in Yob\'s Save Point: a reply starts with Yob\'s face, and a long reply needs a sign', () => {
  const sign = '<figure class="spot sign-mail" aria-hidden="true"></figure>';
  const letter = '<p>"THE LETTER."</p>';
  const next = '<p>THE NEXT PART OF THE REPLY.</p>';
  const rest = '<p>THE REST OF THE REPLY. <span class="yob-sign">— Yob</span></p>';
  assert.ok(sectionHtml(good, 'save-point').includes(sign), 'the skeleton has a sign in its reply');
  // 240 words in the letter and 240 words in the first part of the reply: Yob's face stands between them.
  const two = good.replace(letter, quoted(120) + quoted(120)).replace(next, quoted(120) + quoted(120));
  assert.notEqual(two, good);
  assert.deepEqual(checkL10(two), []);
  // 240 words above the sign of the reply and 240 words below it: two runs. With no sign: one run.
  const long = good.replace(next, quoted(120) + quoted(120)).replace(rest, quoted(120) + quoted(120));
  assert.deepEqual(checkL10(long), []);
  fails(checkL10(long.replace(sign, '')), /^L10: save-point: \d{3} words with no picture \(limit 350\)/);
  // A letter of 360 words has no picture in it.
  fails(checkL10(good.replace(letter, quoted(120) + quoted(120) + quoted(120))), /^L10: save-point: 3\d\d words with no picture/);
});

test('the skeleton shows a drawn sign in each of the eight text sections', () => {
  const skeleton = openIssue();
  for (const id of PICTURE_SECTIONS) {
    assert.ok(sectionHtml(skeleton, id).includes('<figure class="spot sign-'), id);
  }
  assert.equal(PICTURE_SECTIONS.length, 8);
  // And one in each ad.
  for (const ad of sectionHtml(skeleton, 'retro-ads').split('<article class="ad">').slice(1)) {
    assert.ok(ad.includes('<figure class="spot sign-'), 'an ad of the skeleton has no sign');
  }
});

test('the skeleton that the writer copies passes the checks that need no tool', () => {
  const skeleton = openIssue();
  assert.deepEqual([...checkL1(skeleton), ...checkL3(skeleton), ...checkL4(skeleton), ...checkL7(skeleton), ...checkL8(skeleton), ...checkL9(skeleton), ...checkL10(skeleton)], []);
});

test('the gate: issues.js and the file must agree on the look', () => {
  const oldIssue = { slug: '021', published: true };
  const oldFile = '<html lang="en"><head></head><body></body></html>';
  assert.deepEqual(lookProblems(oldIssue, oldFile, allThere), [], 'an old issue has no new-look check');
  assert.deepEqual(lookProblems(ISSUE, good, allThere), []);
  fails(lookProblems(oldIssue, good, allThere), /^L1: issues\.js says the old look, but the file has data-look="89"$/);
  fails(lookProblems(ISSUE, oldFile, allThere), /^L1: issues\.js says look: '89', but the file does not have data-look="89"$/);
});
```

Create `test/look89-pipeline.test.mjs`:

```js
// The whole path of a new-look issue: the skeleton, then every injector of
// `npm run ship:issue` in its order, then the gate checks L1 to L10.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { lookProblems } from '../scripts/lib/look89-checks.mjs';
import { ISSUE } from './helpers/look89-fixture.mjs';
import { withRepo, inject, issueFile } from './helpers/look89-repo.mjs';

// The inject steps of scripts/ship-issue.mjs, in their order.
const STEPS = ['og', 'seo', 'top50link', 'reviewlinks', 'vslinks', 'subscribe', 'trust', 'tabhash', 'shell', 'look'];

function ship(root) {
  for (const name of STEPS) {
    const run = inject(root, name);
    assert.equal(run.status, 0, `inject:${name} failed:\n${run.stdout}\n${run.stderr}`);
  }
  return issueFile(root);
}

test('a new-look issue goes through every injector and passes the gate checks', () => withRepo((root) => {
  const html = ship(root);
  assert.deepEqual(lookProblems(ISSUE, html, { exists: (p) => existsSync(join(root, p)) }), []);
  assert.ok(html.includes('"@type": "ItemList"'), 'the Top 50 ItemList of inject:seo');
  assert.equal(ship(root), html, 'a second run changes nothing');
}));

test('the gate fails when the tools did not run', () => withRepo((root) => {
  const problems = lookProblems(ISSUE, issueFile(root), { exists: (p) => existsSync(join(root, p)) });
  assert.ok(problems.some((p) => p.startsWith('L2:')), problems.join(' | '));
  assert.ok(problems.some((p) => p.startsWith('L6:')), problems.join(' | '));
}));
```

- [ ] **Step 2: Run the tests to see them fail**

Run: `node --test test/look89-checks.test.mjs test/look89-pipeline.test.mjs`
Expected: FAIL with `Cannot find module` for `scripts/lib/look89-checks.mjs`, in both files.

- [ ] **Step 3: Write the checks**

Create `scripts/lib/look89-checks.mjs`:

```js
/**
 * The gate checks of a new-look issue, L1 to L10 (design section 7.6).
 * Each check takes the issue html and returns a list of problems. An empty
 * list means the check passed. `npm run verify` runs them.
 */
import {
  SECTIONS, MARKS, SHORT_MIN, SHORT_MAX, RUN_MAX, PICTURE_SECTIONS, PICTURE_MAX, YOB_ADDRESS, REVIEWED_BY,
  sectionHtml, hasLook89Attr, isLook89,
} from './look89.mjs';
import { textRuns, pictureRuns, bodyWords, PICTURE_TAGS } from './look89-text.mjs';
import { parseTop50 } from './top50-parse.mjs';

const count = (html, needle) => html.split(needle).length - 1;
// The notes for the writer go; the fence marks stay.
const noNotes = (html) => html.replace(/<!--(?! ctrlwatch:)[\s\S]*?-->/g, '');
const articles = (html, kind) =>
  [...html.matchAll(new RegExp(`<article class="${kind}[^"]*"([^>]*)>([\\s\\S]*?)</article>`, 'g'))]
    .map((m) => ({ attrs: m[1], inner: m[2] }));
const slugOf = (attrs) => /\bdata-slug="([^"]*)"/.exec(attrs)?.[1] ?? '';
const shortWords = (inner) => bodyWords(/<div class="short cols">([\s\S]*?)<\/div>/.exec(inner)?.[1] ?? '');

function shortLength(what, words) {
  return words < SHORT_MIN || words > SHORT_MAX
    ? [`${what}: the short text is ${words} words; the gate accepts ${SHORT_MIN} to ${SHORT_MAX}`]
    : [];
}

/** L1 — the file is marked as new look and has no style code of its own. */
export function checkL1(html) {
  const p = [];
  if (!hasLook89Attr(html)) p.push('L1: <html> has no data-look="89"');
  if (/<style\b/i.test(html)) p.push('L1: the file has a <style> block; a new-look issue has no style code of its own');
  return p;
}

const ONCE = [
  '<!-- ctrlwatch:og:start -->', '<!-- ctrlwatch:seo:start -->',
  '<!-- ctrlwatch:subscribe:start -->', '<!-- ctrlwatch:trust:start -->',
  '/issues/_look89.css?v=', '/issues/_look89.js?v=', 'cw-mode-v7',
  MARKS.fight[0], 'gc.zgo.at/count.js',
];
const NEVER = [
  '/issues/_shell.css', 'cw-mode-v6', '<!-- ctrlwatch:tabhash:start -->',
  '<!-- ctrlwatch:top50link:start -->', '<!-- ctrlwatch:reviewlinks:start -->',
  '<!-- ctrlwatch:vslink:start -->',
];

/** L2 — the fences and the markers. */
export function checkL2(html) {
  const p = [];
  for (const marker of ONCE) {
    const n = count(html, marker);
    if (n !== 1) p.push(`L2: expected exactly 1 × "${marker}", found ${n}`);
  }
  for (const marker of NEVER) {
    if (html.includes(marker)) p.push(`L2: "${marker}" belongs to the old look and must not be in a new-look issue`);
  }
  const open = articles(noNotes(html), 'profile').length;
  const filled = count(html, MARKS.profile[0]);
  if (open === 0) p.push('L2: no review block (<article class="profile">)');
  if (filled !== open) p.push(`L2: ${open} review block(s), ${filled} filled; run \`npm run inject:look\``);
  return p;
}

/** L3 — masthead and tabs first; the 11 sections in order, each with its sticker and its tab. */
export function checkL3(html) {
  const p = [];
  const body = noNotes(html);
  const mast = body.indexOf('<header class="mast"');
  const tabsAt = body.indexOf('<nav class="tabs"');
  const first = body.indexOf('<section');
  if (mast === -1 || tabsAt === -1 || !(mast < tabsAt && tabsAt < first)) {
    p.push('L3: the masthead and the tab bar must come before the first section, in that order');
  }
  const tabBar = tabsAt === -1 ? '' : body.slice(tabsAt, body.indexOf('</nav>', tabsAt));
  let last = -1;
  for (const s of SECTIONS) {
    const sec = sectionHtml(body, s.id);
    if (!sec) { p.push(`L3: section "${s.id}" is missing`); continue; }
    const at = body.indexOf(sec);
    if (at < last) p.push(`L3: section "${s.id}" is out of order`);
    last = at;
    if (!sec.includes(`class="sticker ${s.sticker}"`)) p.push(`L3: section "${s.id}" has no sticker (${s.sticker})`);
    if (!tabBar.includes(`href="#${s.id}"`)) p.push(`L3: the tab bar has no tab for "${s.id}"`);
  }
  return p;
}

/** L4 — the break rule: no run of text above RUN_MAX words. */
export function checkL4(html) {
  const p = [];
  for (const s of SECTIONS) {
    for (const run of textRuns(sectionHtml(html, s.id) ?? '')) {
      if (run.words > RUN_MAX) {
        p.push(`L4: ${s.id}: ${run.words} words with no break (limit ${RUN_MAX}), from "${run.startsWith}"`);
      }
    }
  }
  return p;
}

/** L5 — each review block: length, card file, review page, the "Reviewed by" line. */
export function checkL5(html, { exists }) {
  const p = [];
  for (const { attrs, inner } of articles(noNotes(html), 'profile')) {
    const slug = slugOf(attrs);
    if (!inner.includes(MARKS.profile[0])) continue; // L2 reports an empty block
    const what = `L5: review "${slug}"`;
    p.push(...shortLength(what, shortWords(inner)));
    const card = /<figure class="card"><img src="([^"]+)"/.exec(inner)?.[1];
    if (!card || !exists(`public${card}`)) p.push(`${what}: the card file public${card ?? ''} is missing`);
    if (!inner.includes(`href="/reviews/${slug}/"`) || !exists(`src/content/reviews/${slug}.md`)) {
      p.push(`${what}: no link to a review page that exists (/reviews/${slug}/)`);
    }
    if (!inner.includes(REVIEWED_BY)) p.push(`${what}: the line "${REVIEWED_BY}" is missing`);
  }
  return p;
}

/** L6 — the fight block: length and fight page. */
export function checkL6(html, { exists }) {
  const p = [];
  for (const { attrs, inner } of articles(noNotes(html), 'fight')) {
    const slug = slugOf(attrs);
    if (!inner.includes(MARKS.fight[0])) { p.push(`L6: the fight block "${slug}" is empty; run \`npm run inject:look\``); continue; }
    const what = `L6: fight "${slug}"`;
    p.push(...shortLength(what, shortWords(inner)));
    if (!inner.includes(`href="/vs/${slug}/"`) || !exists(`src/content/vs/${slug}.md`)) {
      p.push(`${what}: no link to a fight page that exists (/vs/${slug}/)`);
    }
  }
  return p;
}

/** L7 — the "Write to Yob" coupon. */
export function checkL7(html) {
  const sec = sectionHtml(html, 'save-point') ?? '';
  return sec.includes('class="coupon"') && sec.includes(`href="mailto:${YOB_ADDRESS}"`)
    ? []
    : [`L7: #save-point has no coupon with mailto:${YOB_ADDRESS}`];
}

/** L8 — the honest labels: "PARODY AD" on each ad, the fiction warning in each interview. */
export function checkL8(html) {
  const p = [];
  const ads = articles(sectionHtml(html, 'retro-ads') ?? '', 'ad');
  if (!ads.length) p.push('L8: #retro-ads has no ad (<article class="ad">)');
  ads.forEach((ad, i) => {
    if (!ad.inner.includes('>PARODY AD<')) p.push(`L8: ad ${i + 1} has no "PARODY AD" label`);
  });
  const talks = articles(sectionHtml(html, 'time-capsule') ?? '', 'interview');
  if (!talks.length) p.push('L8: #time-capsule has no interview (<article class="interview">)');
  talks.forEach((talk, i) => {
    if (!/⚠ SATIRICAL \/ FICTIONAL — [^<]+ did not participate in this Q&amp;A\./.test(talk.inner)) {
      p.push(`L8: interview ${i + 1} has no fiction warning`);
    }
  });
  return p;
}

/** L9 — the ranking table parses, and High Scores links to the live Top 50. */
export function checkL9(html) {
  const p = [];
  const rows = parseTop50(html).length;
  if (rows < 40) p.push(`L9: the ranking table does not parse to 40 rows or more (got ${rows})`);
  if (!(sectionHtml(html, 'high-scores') ?? '').includes('href="/top50/"')) {
    p.push('L9: #high-scores has no link to /top50/');
  }
  return p;
}

const PICTURE_TAG = new RegExp(`<(?:${[...PICTURE_TAGS].join('|')})\\b`);

/**
 * L10 — the picture rule: in a text section, no run of text above PICTURE_MAX
 * words with no picture. And each parody ad shows a picture: an ad is short,
 * so a word count does not find an ad that has none.
 */
export function checkL10(html) {
  const p = [];
  for (const id of PICTURE_SECTIONS) {
    for (const run of pictureRuns(sectionHtml(html, id) ?? '')) {
      if (run.words > PICTURE_MAX) {
        p.push(`L10: ${id}: ${run.words} words with no picture (limit ${PICTURE_MAX}), from "${run.startsWith}"`);
      }
    }
  }
  const ads = (sectionHtml(html, 'retro-ads') ?? '').split('<article class="ad">').slice(1);
  ads.forEach((part, i) => {
    const ad = part.split('</article>')[0];
    if (PICTURE_TAG.test(ad)) return;
    const name = (/<h3>([\s\S]*?)<\/h3>/.exec(ad)?.[1] ?? '').replace(/<[^>]+>/g, '').trim();
    p.push(`L10: retro-ads: ad ${i + 1} shows no picture ("${name}")`);
  });
  return p;
}

/** All the checks. `ctx.exists(path)` says if a file of the repo is there. */
export function checkLook89(html, ctx) {
  return [
    ...checkL1(html), ...checkL2(html), ...checkL3(html), ...checkL4(html),
    ...checkL5(html, ctx), ...checkL6(html, ctx), ...checkL7(html),
    ...checkL8(html), ...checkL9(html), ...checkL10(html),
  ];
}

/**
 * What `npm run verify` runs for each published issue. The mark in the file
 * and the entry in issues.js must agree. An old issue then has no more
 * checks here; a new-look issue gets L1 to L10.
 */
export function lookProblems(issue, html, ctx) {
  const inFile = hasLook89Attr(html);
  const inData = isLook89(issue);
  if (inFile !== inData) {
    return [`L1: issues.js says ${inData ? "look: '89'" : 'the old look'}, but the file ${inFile ? 'has' : 'does not have'} data-look="89"`];
  }
  return inData ? checkLook89(html, ctx) : [];
}
```

- [ ] **Step 4: Run the tests to see them pass**

Run: `node --test test/look89-checks.test.mjs test/look89-pipeline.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 25`, `pass 25`, `fail 0`.

- [ ] **Step 5: Put the checks into the gate**

Change `scripts/verify-pipeline.mjs`:

```diff
--- a/scripts/verify-pipeline.mjs
+++ b/scripts/verify-pipeline.mjs
@@ -19,6 +19,10 @@
  *     hero art when issues.js declares `hero`).
  *  4. Template contract for issues >= #014: required section ids present and
  *     the seo fence carries the ItemList JSON-LD.
+ *  5. New look: `look: '89'` in issues.js and `data-look="89"` in the file
+ *     agree, and a new-look issue passes the checks L1 to L10
+ *     (scripts/lib/look89-checks.mjs). A new-look issue has its own fence
+ *     set (L2), so check 2 skips it.
  */
 
 import { execFileSync } from 'node:child_process';
@@ -26,6 +30,8 @@ import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
 import { tmpdir } from 'node:os';
 import { join } from 'node:path';
 import { issues } from '../src/data/issues.js';
+import { isLook89 } from './lib/look89.mjs';
+import { lookProblems } from './lib/look89-checks.mjs';
 
 const problems = [];
 const ok = (msg) => console.log(`  ✔ ${msg}`);
@@ -85,6 +91,7 @@ for (const issue of published) {
     bad(`${file} missing for published issue`);
     continue;
   }
+  if (isLook89(issue)) continue; // a new-look issue has its own fence set: check 5 (L2)
   const html = readFileSync(file, 'utf8');
   for (const [marker, allowedMissing] of FENCES) {
     const count = html.split(marker).length - 1;
@@ -108,6 +115,10 @@ for (const issue of published) {
     for (const p of [`public/covers/${issue.slug}-splash.png`, `public/covers/${issue.hero}`]) {
       if (!existsSync(p)) { bad(`${p} missing for hero issue — run \`npm run covers\``); coversOk = false; }
     }
+    if (isLook89(issue)) {
+      const page = `public/covers/${issue.slug}-page.jpg`;
+      if (!existsSync(page)) { bad(`${page} missing for new-look hero issue — run \`npm run covers\``); coversOk = false; }
+    }
   }
 }
 if (coversOk) ok(`square+og PNGs present for all ${published.length} issues (splash+hero where declared)`);
@@ -132,6 +143,21 @@ for (const issue of published.filter((i) => Number(i.slug) >= 14)) {
 }
 if (contractOk) ok('all #014+ issues satisfy the template contract (section ids + parseable ranking table)');
 
+// ---------- 5. New look (issues with look: '89') ----------
+console.log('\n── New look (look: \'89\')');
+let lookOk = true;
+let lookCount = 0;
+for (const issue of published) {
+  const file = `public/issues/${issue.slug}/index.html`;
+  if (!existsSync(file)) continue; // check 2 reports a missing file
+  if (isLook89(issue)) lookCount++;
+  for (const problem of lookProblems(issue, readFileSync(file, 'utf8'), { exists: existsSync })) {
+    bad(`#${issue.slug}: ${problem}`);
+    lookOk = false;
+  }
+}
+if (lookOk) ok(`${lookCount} new-look issue(s) pass the checks L1 to L10; no old issue carries the new-look mark`);
+
 // ---------- verdict ----------
 if (problems.length) {
   console.error(`\n✖ verify-pipeline: ${problems.length} problem(s). Fix before shipping.\n`);
```

- [ ] **Step 6: Put the step into `ship:issue`**

Change `scripts/ship-issue.mjs`:

```diff
--- a/scripts/ship-issue.mjs
+++ b/scripts/ship-issue.mjs
@@ -31,7 +31,8 @@ const STEPS = [
   ['inject:subscribe', 'Subscribe banner above each issue footer'],
   ['inject:trust', 'Per-section trust legend in each issue footer'],
   ['inject:tabhash', 'Hash-based tab routing retrofit'],
-  ['inject:shell', '_shell.css link + mode script (content-hashed)'],
+  ['inject:shell', '_shell.css link + mode script (content-hashed); new look: _look89 tags'],
+  ['inject:look', 'New-look issues: review blocks, fight block, cover, card copies'],
   ['build:creators', 'creators.json from the continuity tracker'],
   ['build:search', 'Search index from issues + creators + tracker'],
   ['verify', 'Consistency gate (scripts/verify-pipeline.mjs)'],
```

- [ ] **Step 7: Run the gate and the dry run**

Run: `npm run verify 2>&1 | tail -5`
Expected:

```
── New look (look: '89')
  ✔ 0 new-look issue(s) pass the checks L1 to L10; no old issue carries the new-look mark

✔ verify-pipeline: all checks passed.
```

Run: `npm run ship:issue -- --dry 2>/dev/null | /usr/bin/grep -E "^── (inject:(shell|look)|build:creators)"`
Expected: three lines, in this order: `inject:shell`, `inject:look`, `build:creators`.

- [ ] **Step 8: Commit**

```bash
git add scripts/lib/look89-checks.mjs scripts/verify-pipeline.mjs scripts/ship-issue.mjs test/look89-checks.test.mjs test/look89-pipeline.test.mjs
git commit -m "feat(look89): the gate checks L1 to L10, and the ship step" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

---

### Task 11: The sample page

**Files:**
- Create: `test/fixtures/look89/reviews/simone-giertz.md`, `wintergatan.md`, `grandpa-amu.md`, `troom-troom.md`
- Create: `test/fixtures/look89/vs/mark-rober-vs-stuff-made-here.md`
- Create: `scripts/build-look-sample.mjs`
- Create (made by the script): `public/look89/sample/index.html`, `public/look89/sample/cover.jpg`, `public/look89/sample/cards/*.png` (six files)
- Modify: `package.json` (one script)
- Test: `test/look89-sample.test.mjs`

**Interfaces:**
- Consumes: `MARKS`, `SECTIONS`, `SIGNS`, `PICTURE_SECTIONS`, `sectionHtml`; `wordCount`, `pictureRuns`; `fillIssue` with `cardBase: '/look89/sample/cards/'`; `withLook89Head`; `subscribeHtml89`, `trustHtml89`; `pageCoverJpeg`; `checkLook89`; the skeleton; `public/issues/021/index.html` (read only); `public/cards/*.png`; `public/covers/018-splash.png`.
- Produces: `npm run look:sample`, and the page at `/look89/sample/`. The page has `noindex` and a canonical link to `/issues/021/`. It is not in the sitemap, it has no visit counter, and no page links to it. It is the page the Art Director scores and the page the owner opens on a phone (design 7.7).

**Temporary:** after issue #023 is live, delete `scripts/build-look-sample.mjs`, `public/look89/`, `test/fixtures/look89/`, `test/look89-sample.test.mjs` and the npm script `look:sample`.

Issue #021 has no painted cover. The sample shows the painted cover of #018 in the cover slot, with a caption that says so, so that the owner sees the slot filled.

- [ ] **Step 1: Make the five fixture files**

The fixtures are copies of the #021 content files with a cut mark. The rule: the leading paragraphs until there are 120 words or more above the mark; a heading between those paragraphs is dropped. The fight fixture also gets the field `pullQuote` (Task 9), with the pull quote that issue #021 prints in its Boss Fight section. One paragraph of the Grandpa Amu review has 165 words; the script cuts it in two at the end of a sentence (decision 24). The count line of that review still says 2 paragraphs, because the script counts the paragraphs of the source. The real files do not change.

Save this one-time script outside the repo, as `${TMPDIR:-/tmp}/make-look89-fixtures.mjs`. It is not committed.

```js
// One-time: copy the #021 content files into test/fixtures/look89/ with a cut mark.
// Rule: the leading paragraphs until there are 120 words or more; a heading between them is dropped.
// The fight also gets the pull quote that issue #021 prints in its Boss Fight section.
// One paragraph of 165 words (Grandpa Amu) is cut in two at a sentence end, so that the pull quote can break it. No word changes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const FILES = [
  ['reviews', 'simone-giertz'], ['reviews', 'wintergatan'], ['reviews', 'grandpa-amu'], ['reviews', 'troom-troom'],
  ['vs', 'mark-rober-vs-stuff-made-here'],
];
const FIGHT_QUOTE = 'Stuff Made Here is the conscience of engineering YouTube. Mark Rober is its ambassador. The genre survives on the first and grows on the second — and only one of those jobs wins a Boss Fight.';
const CUT_AFTER = 'before the nail got cheap.';
const count = (s) => (s.replace(/[*_`>#\[\]()]/g, ' ').match(/[\p{L}\p{N}]+(?:['’.,:%×–-][\p{L}\p{N}]+)*/gu) ?? []).length;
for (const [dir, slug] of FILES) {
  let src = readFileSync(`src/content/${dir}/${slug}.md`, 'utf8');
  if (dir === 'vs') src = src.replace('originatingIssue: "#021"\n', `originatingIssue: "#021"\npullQuote: "${FIGHT_QUOTE}"\n`);
  const end = src.indexOf('\n---', 3) + 4;
  const blocks = src.slice(end).trim().split(/\n{2,}/);
  const top = [];
  let words = 0;
  let i = 0;
  for (; i < blocks.length && words < 120; i++) {
    if (/^#{1,6} /.test(blocks[i])) continue; // a heading between the first paragraphs is dropped
    if (!/^[\p{L}\p{N}"“*_\[]/u.test(blocks[i])) break; // only plain paragraphs go above the mark
    top.push(blocks[i]);
    words += count(blocks[i]);
  }
  mkdirSync(`test/fixtures/look89/${dir}`, { recursive: true });
  writeFileSync(`test/fixtures/look89/${dir}/${slug}.md`,
    `${src.slice(0, end)}\n${top.join('\n\n').replace(`${CUT_AFTER} `, `${CUT_AFTER}\n\n`)}\n\n<!-- more -->\n\n${blocks.slice(i).join('\n\n')}\n`);
  console.log(`${dir}/${slug}: ${top.length} paragraph(s), ${words} words above the mark`);
}
```

Run, from the repo root: `node "${TMPDIR:-/tmp}/make-look89-fixtures.mjs"`
Expected:

```
reviews/simone-giertz: 1 paragraph(s), 131 words above the mark
reviews/wintergatan: 1 paragraph(s), 124 words above the mark
reviews/grandpa-amu: 2 paragraph(s), 268 words above the mark
reviews/troom-troom: 2 paragraph(s), 180 words above the mark
vs/mark-rober-vs-stuff-made-here: 2 paragraph(s), 174 words above the mark
```

Then run: `git status --short src/content/`
Expected: nothing. The real content files did not change.

If a word count is different, a content file of #021 changed after commit `1155c21`. That is fine when each count is between 120 and 320; the test of Step 5 is the judge.

- [ ] **Step 2: Write the failing test**

Create `test/look89-sample.test.mjs`:

```js
// The sample page of the new look (design section 7.7): it passes the gate
// checks, it is not indexed, and its words are the words of issue #021.
// TEMPORARY: delete this file with the sample page after issue #023 is live.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { checkLook89 } from '../scripts/lib/look89-checks.mjs';
import { SECTIONS, SIGNS, PICTURE_SECTIONS, sectionHtml } from '../scripts/lib/look89.mjs';
import { textRuns, pictureRuns, wordCount } from '../scripts/lib/look89-text.mjs';

const sample = readFileSync('public/look89/sample/index.html', 'utf8');
const issue021 = readFileSync('public/issues/021/index.html', 'utf8');
// Text with no tags and no spaces, so that a tag inside a sentence makes no difference.
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, '');

test('the sample page passes the gate checks', () => {
  // A sample page has no og block, no seo block and no visit counter. All other checks apply.
  const notForASample = /^L2: expected exactly 1 × "(<!-- ctrlwatch:(og|seo):start -->|gc\.zgo\.at\/count\.js)", found 0$/;
  const problems = checkLook89(sample, { exists: existsSync });
  assert.deepEqual(problems.filter((p) => !notForASample.test(p)), []);
  assert.equal(problems.length, 3);
});

test('the sample page is not indexed and points at the issue', () => {
  assert.ok(sample.includes('<meta name="robots" content="noindex">'));
  assert.ok(sample.includes('<link rel="canonical" href="https://ctrl-watch.xyz/issues/021/">'));
  assert.ok(!sample.includes('goatcounter'));
});

test('the text of the sample page is text of issue #021', () => {
  const printed = plain(issue021);
  // The review section and the fight section come from the content files; the tool tests cover them.
  for (const s of SECTIONS.filter((x) => !['player-profiles', 'boss-fight'].includes(x.id))) {
    const sec = sectionHtml(sample, s.id);
    const paras = [...sec.matchAll(/<(p|blockquote|h3|h4|li)\b([^>]*)>([\s\S]*?)<\/\1>/g)]
      // Not checked: the fixed labels of the skeleton, and the price burst (its " · " is taken out).
      .filter((m) => !/class="(?:label|intro|par|lbl|send|after|stars|price|k)\b/.test(m[2]))
      .map((m) => plain(m[3].replace(/<span class="who[^"]*">[\s\S]*?<\/span>/, '')));
    assert.ok(paras.length > 0, s.id);
    for (const text of paras) {
      if (!text || /^(WritetoYob|Lettersgototheaddressbelow\.|INTHISISSUE)$/.test(text)) continue;
      assert.ok(printed.includes(text), `${s.id}: not in issue #021: "${text.slice(0, 90)}"`);
    }
  }
});

test('the sample page shows each part of the design one time or more', () => {
  // A part that the page does not show is a part that nobody saw on a phone.
  const parts = {
    'the stand-in cover': '<figure class="cover"><img src="/look89/sample/cover.jpg"',
    'the "In this issue" tiles': '<a class="tile" href="#',
    'a number box': '<aside class="box numbox">',
    'an "On the screen" box': '<aside class="box onscreen">',
    'a pull quote': '<blockquote class="pq',
    'a pull quote in the fight': '<blockquote class="pq blue">Stuff Made Here is the conscience',
    'the coupon': '<aside class="coupon">',
  };
  for (const [name, mark] of Object.entries(parts)) assert.ok(sample.includes(mark), name);
  assert.ok(existsSync('public/look89/sample/cover.jpg'));
  const box = /<aside class="box onscreen"><b>ON THE SCREEN<\/b>([\s\S]*?)<\/aside>/.exec(sample)[1];
  assert.ok(plain(issue021).includes(plain(box)), 'the words in the "On the screen" box are words of issue #021');
  // The box shows its sentence. A pull quote with the same sentence shows it a third time.
  const quotes = [...sample.matchAll(/<blockquote class="pq[^"]*">([\s\S]*?)<\/blockquote>/g)].map((m) => plain(m[1]));
  assert.deepEqual(quotes.filter((q) => plain(box).includes(q)), []);
  assert.equal(new Set(quotes).size, quotes.length, 'a pull quote is on the page two times');
  // A quote that stands right above its own sentence reads as a printing fault.
  const above = [...sample.matchAll(/<blockquote class="pq[^"]*">([\s\S]*?)<\/blockquote>\s*<p[^>]*>(?:<span class="who[^"]*">[\s\S]*?<\/span>)?\s*([\s\S]*?)<\/p>/g)]
    .filter((m) => plain(m[2]).startsWith(plain(m[1]))).map((m) => plain(m[1]));
  assert.deepEqual(above, []);
});

test('the sample page follows the picture rule: a drawn sign in each item, entry and trend, and in a long text', () => {
  // Design section 6. A text section with no card and no table shows a picture about every 250 words.
  for (const [id, kind, count] of [['now-loading', 'item', 6], ['hidden-levels', 'level', 5], ['game-over', 'trend', 5]]) {
    const cards = [...sectionHtml(sample, id).matchAll(new RegExp(`<article class="${kind}[^"]*">([\\s\\S]*?)</article>`, 'g'))].map((m) => m[1]);
    assert.equal(cards.length, count, id);
    // One sign opens each card. A card above 250 words has one more.
    for (const card of cards) assert.ok(/^(?:\s*<(?:span|p) class="(?:num|tag|badge)">[^<]*<\/(?:span|p)>)*\s*<figure class="spot sign-/.test(card), `${id}: a sign opens each ${kind}`);
  }
  // Press Start ends with the sign-off and the tiles, which show no picture: the letter has a sign near its end.
  const letter = sectionHtml(sample, 'press-start').split('<p class="sign">')[0];
  const tail = letter.slice(letter.lastIndexOf('<figure class="spot sign-')).replace(/<blockquote[\s\S]*?<\/blockquote>/g, ' ').replace(/<[^>]+>/g, ' ');
  assert.ok(wordCount(tail) <= 150, `press-start: ${wordCount(tail)} words below the last sign`);
  // High Scores: the first note below the chart has a sign. Yob's Save Point: a long reply has one, a letter has none.
  const notes = [...sectionHtml(sample, 'high-scores').matchAll(/<article class="note">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  assert.ok(notes.length >= 2 && /^\s*<figure class="spot sign-/.test(notes[0]), 'high-scores: a sign opens the first note');
  const mail = sectionHtml(sample, 'save-point');
  for (const paper of [...mail.matchAll(/<div class="paper">([\s\S]*?)<\/div>/g)].map((m) => m[1])) {
    assert.ok(!paper.includes('class="spot'), 'save-point: a letter has no sign');
  }
  for (const reply of mail.split('<div class="reply">').slice(1).map((part) => part.split('<p class="stars">')[0].split('</article>')[0])) {
    const n = wordCount(reply.replace(/<blockquote[\s\S]*?<\/blockquote>/g, ' ').replace(/<[^>]+>/g, ' '));
    const signs = (reply.match(/<figure class="spot sign-/g) ?? []).length;
    if (n > 200) assert.ok(signs >= 1, `save-point: a reply of ${n} words has no sign`);
    if (n <= 120) assert.equal(signs, 0, `save-point: a reply of ${n} words has a sign`);
  }
  // Retro Ads: each ad has one sign, before its text, and no sign two times.
  const ads = sectionHtml(sample, 'retro-ads').split('<article class="ad">').slice(1);
  const adSigns = ads.map((ad) => [...ad.matchAll(/<figure class="spot sign-([a-z]+)" aria-hidden="true"><\/figure><p>/g)].map((m) => m[1]));
  assert.ok(ads.length >= 3, `${ads.length} ads`);
  assert.deepEqual(adSigns.map((names) => names.length), ads.map(() => 1), 'one sign in each ad');
  assert.equal(new Set(adSigns.flat()).size, ads.length, 'retro-ads: one sign two times');
  assert.deepEqual(adSigns.flat().filter((name) => !SIGNS.includes(name)), [], 'retro-ads: a sign with no drawing');
  for (const id of PICTURE_SECTIONS) {
    const sec = sectionHtml(sample, id);
    const long = pictureRuns(sec).filter((r) => r.words > 320).map((r) => `${r.words}: ${r.startsWith}`);
    assert.deepEqual(long, [], id);
    const signs = [...sec.matchAll(/<figure class="spot sign-([a-z]+)" aria-hidden="true"><\/figure>/g)].map((m) => m[1]);
    assert.ok(signs.length >= 2, `${id}: ${signs.length} sign(s)`);
    assert.deepEqual(signs.filter((name) => !SIGNS.includes(name)), [], `${id}: a sign with no drawing`);
    // No sign two times in one section. In Time Capsule: not two times in one interview.
    for (const part of id === 'time-capsule' ? sec.split('<article class="interview">').slice(1) : [sec]) {
      const names = [...part.matchAll(/<figure class="spot sign-([a-z]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(names).size, names.length, `${id}: one sign two times`);
      // An interview shows the gear of its shelf in the frame: no gear below it.
      if (id === 'time-capsule') assert.ok(names.length >= 2 && !names.includes('gear'), `${id}: the signs of an interview`);
    }
  }
});

test('the sample page follows the break rule: no run of text above about 150 words', () => {
  // Design section 6. The reviews and the fight come from content files of #021, written
  // before the rule; the gate checks them (L4, L5, L6).
  for (const s of SECTIONS) {
    const sec = sectionHtml(sample, s.id);
    const limit = 160;
    const long = textRuns(sec).filter((r) => r.words > limit).map((r) => `${r.words}: ${r.startsWith}`);
    assert.deepEqual(long, [], s.id);
    const intro = plain(/<p class="intro">([\s\S]*?)<\/p>/.exec(sec)?.[1] ?? '');
    assert.ok(intro.length < 600, `${s.id}: the intro is long`);
  }
});

test('the sample page links the style file and the script as they are now', () => {
  for (const name of ['_look89.css', '_look89.js']) {
    const hash = createHash('md5').update(readFileSync(`public/issues/${name}`)).digest('hex').slice(0, 8);
    assert.ok(sample.includes(`/issues/${name}?v=${hash}`), `${name} changed. Run \`npm run look:sample\`.`);
  }
});
```

- [ ] **Step 3: Run the test to see it fail**

Run: `node --test test/look89-sample.test.mjs`
Expected: FAIL with `ENOENT: no such file or directory, open 'public/look89/sample/index.html'`.

- [ ] **Step 4: Write the builder and add the npm script**

Create `scripts/build-look-sample.mjs`:

```js
#!/usr/bin/env node
/**
 * Build the sample page of the new look: public/look89/sample/index.html
 * (design section 7.7). It is the content of issue #021 in the skeleton.
 *
 * - The words come from public/issues/021/index.html. No word is changed.
 *   Issue #021 was written before the break rule (design section 6). So:
 *   where a run of text is above 150 words, this script adds a pull quote, a
 *   sentence of the same text; and an intro above 90 words keeps its first
 *   sentences, and the rest opens the section. In a real issue the writer
 *   picks the quotes and writes a short intro.
 * - One number box, one "On the screen" box and five "In this issue" tiles
 *   show these parts. Their words are words of issue #021 too.
 * - The drawn signs (the picture rule) are picked here, one list for each
 *   text section. In a real issue the writer picks them.
 * - The cover is the painted cover of issue #018: issue #021 has none.
 * - The four reviews and the fight come from test/fixtures/look89/ (copies of
 *   the #021 content files with a cut mark; one paragraph of 165 words is cut
 *   in two at a sentence end). The real files do not change.
 * - The page has `noindex` and a canonical link to /issues/021/.
 *
 * TEMPORARY. After issue #023 is live, delete this script, the folder
 * public/look89/, the folder test/fixtures/look89/, the test
 * test/look89-sample.test.mjs and the npm script `look:sample`.
 *
 * Run: `npm run look:sample`
 */
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import { issues } from '../src/data/issues.js';
import { MARKS, SECTIONS, SIGNS, sectionHtml } from './lib/look89.mjs';
import { wordCount } from './lib/look89-text.mjs';
import { fillIssue } from './lib/look89-fill.mjs';
import { withLook89Head } from './lib/look89-shell.mjs';
import { subscribeHtml89, trustHtml89 } from './lib/look89-blocks.mjs';
import { pageCoverJpeg } from './lib/cover-page.mjs';

const SOURCE = 'public/issues/021/index.html';
const SKELETON = '.claude/skill/ctrlwatch-html-generation/skeleton-89.html';
const FIXTURES = 'test/fixtures/look89';
const OUT = 'public/look89/sample';
const REVIEWS = ['simone-giertz', 'wintergatan', 'grandpa-amu', 'troom-troom'];
const FIGHT = 'mark-rober-vs-stuff-made-here';
const LIMIT = 150; // words in a row before this script adds a pull quote
const SMALLEST = 25; // words: the smallest part of a paragraph that this script leaves before or after a quote
const INTRO = 90; // an intro above this many words is cut: about INTRO_KEEPS words stay
const INTRO_KEEPS = 45;
const PICTURE_STEP = 250; // words in a row before this script adds a drawn sign to a long text
const REPLY_STEP = 150; // the same for a reply of Yob: it is a narrow column, so its text is long on a phone
const CLOSING = 150; // words below the last sign of Press Start before its last paragraph gets a sign
// The drawn signs, in page order. Now Loading, Hidden Levels and Game Over: one for each item, entry and trend,
// and one more in an entry above PICTURE_STEP words. Press Start, Cheat Codes and each interview: one for each
// PICTURE_STEP words. Time Capsule has one line for each interview: no sign two times in one interview.
// Press Start: one more beside the last paragraph when the text below the last sign is above CLOSING words.
// High Scores: the first note below the chart, and then one for each PICTURE_STEP words of the notes.
// Yob's Save Point: one near the middle of a reply above REPLY_STEP words, and one in a long notice.
const SIGNS_OF = {
  'press-start': ['hammer', 'book', 'camera'],
  'now-loading': ['chart', 'warning', 'clock', 'cash', 'robot', 'mail'],
  'time-capsule': [
    'heart', 'book', 'star', 'warning', 'cash', 'hammer',
    'eye', 'clock', 'warning', 'cash', 'hammer', 'star',
    'camera', 'key', 'bolt', 'eye', 'cash',
    'play', 'clock', 'camera', 'chart', 'heart',
    'hammer', 'camera', 'flask', 'chat', 'clock', 'star',
  ],
  'high-scores': ['star', 'clock'],
  'hidden-levels': ['gear', 'clock', 'screen', 'hammer', 'chat', 'bolt'],
  'cheat-codes': ['eye', 'cash', 'camera', 'chart', 'robot', 'key'],
  'game-over': ['bolt', 'clock', 'camera', 'hammer', 'skull'],
  'save-point': ['mail', 'gear', 'star', 'column', 'heart', 'hammer', 'eye', 'chat'],
  'retro-ads': ['clock', 'hammer', 'bolt', 'eye'], // one for each ad, before its text
};
// The number box and the "On the screen" box. Each text is a text of issue #021 (the script checks it).
const NUMBER = { n: '8,000', what: 'qualified public watch hours in the trailing year' };
const ON_SCREEN = 'Two thousand steel marbles, lifted and dropped onto instruments by hand-cranked wooden gears. It plays a song.';
const COVER = '<figure class="cover"><img src="/look89/sample/cover.jpg" width="720" height="960" alt="The painted cover of CTRL+WATCH issue #018"><figcaption>Stand-in: the painted cover of issue #018. Issue #021 has no painted cover.</figcaption></figure>';
const YOB_SAMPLE = "This is a sample page. In a real issue, Yob's second opinion goes here.";

// ---------- small html helpers ----------

/** The elements `<tag class="… cls …">` of `html`, each with its inner html. Nesting is handled. */
function elements(html, tag, cls) {
  const out = [];
  const open = new RegExp(`<${tag}\\b([^>]*)>`, 'g');
  let m;
  while ((m = open.exec(html))) {
    const classes = (/class="([^"]*)"/.exec(m[1])?.[1] ?? '').split(/\s+/);
    if (cls && !classes.includes(cls)) continue;
    const any = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
    any.lastIndex = open.lastIndex;
    let depth = 1;
    let c;
    while (depth && (c = any.exec(html))) depth += c[1] ? -1 : 1;
    const end = c ? c.index : html.length;
    out.push({ classes, inner: html.slice(open.lastIndex, end).trim() });
    open.lastIndex = c ? any.lastIndex : html.length;
  }
  return out;
}
const one = (html, tag, cls) => elements(html, tag, cls)[0]?.inner ?? '';

/** The top-level p, div, h3, h4 and ul elements of `html`, in order. */
function children(html) {
  const out = [];
  const re = /<(p|div|h3|h4|ul)\b([^>]*)>/g;
  let m;
  while ((m = re.exec(html))) {
    const tag = m[1];
    const any = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
    any.lastIndex = re.lastIndex;
    let depth = 1;
    let c;
    while (depth && (c = any.exec(html))) depth += c[1] ? -1 : 1;
    const end = c ? c.index : html.length;
    out.push({ tag, attrs: m[2], classes: (/class="([^"]*)"/.exec(m[2])?.[1] ?? '').split(/\s+/), inner: html.slice(re.lastIndex, end).trim() });
    re.lastIndex = c ? any.lastIndex : html.length;
  }
  return out;
}

/** The next drawn sign of a section. */
function spot(id) {
  const name = SIGNS_OF[id].shift();
  if (!SIGNS.includes(name)) throw new Error(`${id}: no sign is left in SIGNS_OF, or "${name}" has no drawing`);
  return `<figure class="spot sign-${name}" aria-hidden="true"></figure>`;
}

const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const words = (html) => wordCount(text(html));
const noStyle = (html) => html.replace(/ style="[^"]*"/g, '');

/** The places in `inner` where a sentence ends, outside any inline element. */
function sentenceEnds(inner) {
  const ends = [];
  let depth = 0;
  const re = /<(\/?)([a-zA-Z0-9]+)[^>]*>|([^<]+)/g;
  let m;
  while ((m = re.exec(inner))) {
    if (m[3] === undefined) {
      if (m[2].toLowerCase() !== 'br') depth += m[1] ? -1 : 1;
      continue;
    }
    if (depth !== 0) continue;
    const end = /[.!?]["”’)\]]*\s+(?=["“‘[(]?[A-Z0-9])/g;
    let e;
    while ((e = end.exec(m[3]))) ends.push(m.index + e.index + e[0].length);
  }
  return ends;
}

/** `inner` cut into pieces of at most about `limit` words, at sentence ends. */
function pieces(inner, limit = LIMIT) {
  const total = words(inner);
  if (total <= limit) return [inner];
  const target = total / Math.ceil(total / limit);
  const out = [];
  let from = 0;
  let lastEnd = 0;
  for (const end of sentenceEnds(inner)) {
    if (words(inner.slice(from, end)) > target && lastEnd > from) {
      out.push(inner.slice(from, lastEnd).trim());
      from = lastEnd;
    }
    lastEnd = end;
  }
  if (words(inner.slice(from)) > limit && lastEnd > from) {
    out.push(inner.slice(from, lastEnd).trim());
    from = lastEnd;
  }
  out.push(inner.slice(from).trim());
  return out.filter(Boolean);
}

/**
 * The sentences of `inner` that can stand as a pull quote: 8 to 40 words, a
 * whole sentence. A stage direction is not a word of the speaker: the text is
 * cut at each direction, and only a whole sentence of a part is used.
 * `first` and `last` say that the sentence opens or closes the text.
 */
function quotable(inner) {
  const clean = inner.replace(/<span class="(?:who|who s|yob-sign)">[\s\S]*?<\/span>/g, '').trim();
  const all = [];
  for (const part of clean.split(/<span class="dir">[\s\S]*?<\/span>/)) {
    let from = 0;
    for (const end of [...sentenceEnds(part), part.length]) {
      const sentence = text(part.slice(from, end));
      from = end;
      if (!sentence) continue;
      const n = wordCount(sentence);
      // The "On the screen" box shows its own sentence: a quote does not show it one more time.
      const good = n >= 8 && n <= 40 && /^["“‘]?[A-Z0-9]/.test(sentence) && /[.!?]["”’]?$/.test(sentence) && !ON_SCREEN.includes(sentence);
      all.push({ sentence, good, first: all.length === 0, last: false });
    }
  }
  if (all.length) all[all.length - 1].last = true;
  return all.filter((x) => x.good && !quoted.has(x.sentence));
}
const quoted = new Set();

/**
 * The pull quote for a break above the text `next`. A quote must not stand
 * right above or right below its own sentence. So the order is: the second
 * good sentence of `next`; a sentence of `after` (the text that follows
 * `next`); a sentence of `before` (the text above the break) that does not
 * close it. Each quote is used one time.
 */
function quoteFrom(next, after = '', before = '') {
  const here = quotable(next);
  const above = quotable(before);
  const pick = here[1]
    ?? here.find((x) => !x.first)
    ?? quotable(after)[0]
    ?? above.filter((x) => !x.last).pop()
    ?? here[0]
    ?? above.pop();
  if (!pick) throw new Error(`no sentence for a pull quote near: ${text(next).slice(0, 60)}`);
  quoted.add(pick.sentence);
  return pick.sentence;
}

/**
 * A run of blocks with a pull quote wherever the text would go above LIMIT.
 * `blocks` are { inner, open } for a paragraph (`open` is its start tag, and
 * `label` is html that only its first piece gets), or { html } for a break.
 * With `signs` (a section id), a drawn sign goes before the paragraph that
 * would take the text above `step` words with no picture.
 */
function flow(blocks, quoteClass, signs = null, step = PICTURE_STEP) {
  const out = [];
  let run = 0;
  let noPicture = 0; // the words of this flow since its last picture
  let above = ''; // the text of this flow that is on the page so far
  blocks.forEach((b, at) => {
    if (b.html !== undefined) { out.push(b.html); run = 0; return; }
    const after = blocks.slice(at + 1).find((x) => x.inner !== undefined)?.inner ?? '';
    // The quote is html text of the issue with its tags taken out: it needs no escaping.
    const quote = (next) => { out.push(`<blockquote class="${quoteClass}">${quoteFrom(next, after, above)}</blockquote>`); run = 0; };
    let rest = b.inner;
    let first = true;
    const put = (piece) => {
      if (signs && noPicture > 0 && noPicture + words(piece) > step) { out.push(spot(signs)); noPicture = 0; }
      out.push(`${first ? (b.open ?? '<p>') : '<p>'}${first ? (b.label ?? '') : ''}${piece}</p>`);
      first = false;
      run += words(piece);
      noPicture += words(piece);
      above += ` ${piece}`;
    };
    if (run > 0 && run + words(rest) > LIMIT) {
      // The paragraph does not fit in the run. Its first sentences fill the run, then comes the quote.
      let cut = 0;
      for (const end of sentenceEnds(rest)) {
        if (run + words(rest.slice(0, end)) > LIMIT) break;
        cut = end;
      }
      if (cut && words(rest.slice(0, cut)) >= SMALLEST && words(rest.slice(cut)) >= SMALLEST) {
        put(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      quote(rest);
    }
    for (const piece of pieces(rest)) {
      if (run > 0 && run + words(piece) > LIMIT) quote(piece);
      put(piece);
    }
  });
  return out;
}

/**
 * Press Start ends with the sign-off and the tiles, and they show no picture.
 * So the last paragraph of the letter gets a drawn sign when the text below
 * the last sign is above CLOSING words.
 */
function closingSign(parts, id) {
  const last = parts.findLastIndex((p) => p.startsWith('<p'));
  const sign = parts.findLastIndex((p) => p.startsWith('<figure class="spot'));
  const below = parts.slice(sign + 1).filter((p) => p.startsWith('<p')).reduce((n, p) => n + words(p), 0);
  if (last < 0 || sign > last || below <= CLOSING) return parts;
  return [...parts.slice(0, last), spot(id), ...parts.slice(last)];
}

/** A long intro as [its first sentences, the rest]. A short intro as [the intro, '']. */
function splitIntro(inner) {
  if (words(inner) <= INTRO) return [inner, ''];
  let cut = 0;
  for (const end of sentenceEnds(inner)) {
    if (cut && words(inner.slice(0, end)) > INTRO_KEEPS) break;
    cut = end;
  }
  return cut ? [inner.slice(0, cut).trim(), inner.slice(cut).trim()] : [inner, ''];
}

/** Old prose (p, h3, h4, .pull-quote) as new blocks. */
function prose(html, quoteClass, { lead = false, signs = null } = {}) {
  let first = lead;
  const blocks = [];
  for (const c of children(html)) {
    if (c.tag === 'h3' || c.tag === 'h4') blocks.push({ html: `<h3>${c.inner}</h3>` });
    else if (c.classes.includes('pull-quote')) blocks.push({ html: `<blockquote class="${quoteClass}">${c.inner}</blockquote>` });
    else if (c.tag === 'p') {
      blocks.push({ inner: noStyle(c.inner), open: first ? '<p class="lead">' : '<p>' });
      first = false;
    }
  }
  return flow(blocks, quoteClass, signs);
}

// ---------- the sections ----------

const old = (await readFile(SOURCE, 'utf8')).replace(/<!--[\s\S]*?-->/g, '');
const oldSection = (id) => sectionHtml(old, id);
const header = (sec) => one(sec, 'div', 'section-header');
const introOf = (sec) => noStyle(children(header(sec)).find((c) => c.tag === 'p')?.inner ?? '');
const titleOf = (sec) => text(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(header(sec))?.[1] ?? '');

const body = {};
const intro = {};
const headline = {};
const tiles = [];
const tile = (id, name, head, line) =>
  tiles.push(`<a class="tile" href="#${id}"><span class="k">${name}</span><span class="h">${text(head)}</span><span class="d">${text(line)}</span></a>`);
/** The rest of a long intro, as the text that opens the section. */
const opening = (rest, quoteClass) => (rest ? ['<div class="cols">', ...prose(`<p>${rest}</p>`, quoteClass), '</div>'] : []);
const mustBePrinted = (words021) => {
  if (!text(old).includes(words021)) throw new Error(`Not a text of issue #021: "${words021}"`);
};

{ // Press Start
  const sec = oldSection('press-start');
  headline['press-start'] = titleOf(sec);
  const kids = children(one(sec, 'div', 'prose'));
  const sign = kids.find((c) => c.tag === 'p' && text(c.inner).startsWith('— The Editor'));
  const letter = kids.filter((c) => c !== sign && !text(c.inner).includes('PRESS START'));
  const html = letter.map((c) => (c.classes.includes('pull-quote') ? `<div class="pull-quote">${c.inner}</div>` : `<p>${c.inner}</p>`)).join('\n');
  body['press-start'] = [
    '<div class="split">', '<div class="cols">', ...closingSign(prose(html, 'pq yellow', { lead: true, signs: 'press-start' }), 'press-start'), '</div>',
    MARKS.cover[0], MARKS.cover[1], // the tool empties this block (issue #021 has no cover); the stand-in goes in after the tool
    '</div>',
    `<p class="sign">${sign.inner}</p>`,
  ];
}

{ // Now Loading
  const sec = oldSection('now-loading');
  intro['now-loading'] = introOf(sec);
  mustBePrinted(`${NUMBER.n} ${NUMBER.what}`);
  body['now-loading'] = ['<div class="news">', ...elements(sec, 'div', 'news-item').flatMap((item, i) => {
    const words021 = one(item.inner, 'p', 'news-body');
    return [
      `<article class="item"><span class="num">${i + 1}</span><span class="tag">${one(item.inner, 'div', 'news-tag').replace(/^▶\s*/, '')}</span>`,
      spot('now-loading'),
      `<h3>${one(item.inner, 'div', 'news-headline')}</h3>`, ...flow([{ inner: words021 }], 'pq blue'), '</article>',
      ...(text(words021).includes(`${NUMBER.n} ${NUMBER.what}`)
        ? [`<aside class="box numbox"><p class="k">THE NUMBER</p><p class="n">${NUMBER.n}</p><p>${NUMBER.what}</p></aside>`] : []),
    ];
  }), '</div>'];
}

{ // Time Capsule
  const sec = oldSection('time-capsule');
  const [short, rest] = splitIntro(introOf(sec));
  intro['time-capsule'] = short;
  mustBePrinted(ON_SCREEN);
  const talks = elements(sec, 'div', 'tc-interview');
  tile('time-capsule', 'Time Capsule', one(talks[0].inner, 'div', 'tc-subject'), text(one(talks[0].inner, 'div', 'tc-meta')).split(' · ').slice(0, 2).join(' · '));
  body['time-capsule'] = [...opening(rest, 'pq green'), ...talks.flatMap((talk) => {
    // A speaker tag is not a break: the turns of a talk are one run of text.
    const turns = elements(talk.inner, 'div', 'tc-exchange').map((x) => {
      const speaker = elements(x.inner, 'div', 'tc-speaker')[0];
      const line = one(x.inner, 'div', 'tc-line').replace(/<span class="tc-stage">/g, '<span class="dir">');
      const who = `<span class="who${speaker.classes.includes('tc-subj') ? ' s' : ''}">${speaker.inner}</span>`;
      return { inner: line, label: who };
    });
    // The box goes after the answer to the question that has its words.
    const shown = turns.findIndex((t) => text(t.inner).includes(ON_SCREEN));
    if (shown !== -1) turns.splice(shown + 2, 0, { html: `<aside class="box onscreen"><b>ON THE SCREEN</b>${ON_SCREEN}</aside>` });
    return [
      '<article class="interview">',
      `<aside class="warn"><p>${one(talk.inner, 'div', 'tc-disclaimer')}</p></aside>`,
      '<header class="tc-head">',
      '<figure class="portrait"><div class="frame sign-gear" aria-hidden="true"></div><figcaption>The Engineers &amp; Inventors shelf.</figcaption></figure>',
      `<div><h3 class="tc-name">${one(talk.inner, 'div', 'tc-subject')}</h3><p class="tc-meta">${one(talk.inner, 'div', 'tc-meta')}</p></div>`,
      '</header>',
      '<div class="qa cols">', ...flow(turns, 'pq green', 'time-capsule').filter(Boolean), '</div>',
      `<blockquote class="pq green final">${one(talk.inner, 'div', 'tc-final')}</blockquote>`,
      '</article>',
    ];
  })];
}

{ // Player Profiles and Boss Fight: open blocks, as the writer leaves them
  const sec = oldSection('player-profiles');
  intro['player-profiles'] = introOf(sec);
  const kickers = [...sec.matchAll(/<strong style="[^"]*">([^<]+)<\/strong>/g)].map((m) => m[1].toUpperCase());
  body['player-profiles'] = REVIEWS.map((slug, i) =>
    `<article class="profile" data-slug="${slug}" data-kicker="${kickers[i]}">\n<p class="yob-says">${YOB_SAMPLE}</p>\n</article>`);
  const fight = oldSection('boss-fight');
  intro['boss-fight'] = one(fight, 'div', 'bf-subtitle');
  body['boss-fight'] = [`<article class="fight" data-slug="${FIGHT}"></article>`];
  tile('player-profiles', 'Player Profiles', one(sec, 'span', 'channel-name'), kickers[0]);
  const [fighters, category] = text(intro['boss-fight']).split(' · ');
  tile('boss-fight', 'Boss Fight', fighters, category);
}

{ // High Scores
  const sec = oldSection('high-scores');
  intro['high-scores'] = introOf(sec);
  const notes = children(one(sec, 'div', 'prose'));
  let noPicture = Infinity; // the words of the notes since the last drawn sign: the first note has one
  body['high-scores'] = [
    /<table class="top50-table">[\s\S]*?<\/table>/.exec(sec)[0],
    '<p class="after"><a class="go" href="/top50/"><span>See the live Top 50</span><small>ctrl-watch.xyz/top50/</small></a></p>',
    '<div class="notes">',
    `<h3>${notes.find((c) => c.tag === 'h4').inner}</h3>`,
    ...notes.filter((c) => c.tag === 'p').flatMap((c) => {
      const head = /^<strong>([\s\S]*?)<\/strong>\s*/.exec(c.inner);
      const rest = c.inner.slice(head[0].length);
      const sign = noPicture + words(rest) > PICTURE_STEP;
      noPicture = sign ? words(rest) : noPicture + words(rest);
      return ['<article class="note">', ...(sign ? [spot('high-scores')] : []), `<h4>${head[1]}</h4>`, ...flow([{ inner: rest }], 'pq blue'), '</article>'];
    }),
    '</div>',
  ];
}

{ // Hidden Levels
  const sec = oldSection('hidden-levels');
  const [short, rest] = splitIntro(introOf(sec));
  intro['hidden-levels'] = short;
  body['hidden-levels'] = [...opening(rest, 'pq green'), '<div class="levels">', ...elements(sec, 'div', 'hl-card').flatMap((card) => {
    const pick = card.classes.includes('yobs-pick');
    const paras = children(card.inner).filter((c) => c.tag === 'p').map((c) => `<p>${c.inner}</p>`).join('\n');
    return [
      `<article class="level${pick ? ' pick' : ''}">`,
      ...(pick ? [`<p class="badge">${one(card.inner, 'div', 'hl-pick-badge')}</p>`] : []),
      spot('hidden-levels'),
      `<h3>${one(card.inner, 'div', 'hl-name')}</h3>`,
      `<p class="meta">${one(card.inner, 'div', 'hl-meta')}</p>`,
      `<p class="handle">${one(card.inner, 'div', 'hl-handle')}</p>`,
      ...prose(paras, 'pq green', { signs: 'hidden-levels' }),
      '</article>',
    ];
  }), '</div>'];
}

{ // Cheat Codes
  const sec = oldSection('cheat-codes');
  headline['cheat-codes'] = titleOf(sec);
  intro['cheat-codes'] = introOf(sec);
  body['cheat-codes'] = ['<div class="cols">', ...prose(one(sec, 'div', 'prose'), 'pq', { lead: true, signs: 'cheat-codes' }), '</div>'];
  tile('cheat-codes', 'Cheat Codes', headline['cheat-codes'], text(intro['cheat-codes']).split(':')[0]);
}

{ // Game Over
  const sec = oldSection('game-over');
  intro['game-over'] = introOf(sec);
  tile('game-over', 'Game Over', one(elements(sec, 'div', 'go-trend')[0].inner, 'div', 'go-title'), intro['game-over']);
  body['game-over'] = ['<div class="trends">', ...elements(sec, 'div', 'go-trend').flatMap((trend, i) => {
    const paras = children(trend.inner).filter((c) => c.tag === 'p').map((c) => `<p>${c.inner}</p>`).join('\n');
    return [
      '<article class="trend">', `<span class="num">${i + 1}</span>`, spot('game-over'), `<h3>${one(trend.inner, 'div', 'go-title')}</h3>`,
      ...prose(paras, 'pq'),
      `<blockquote class="killshot">${one(trend.inner, 'div', 'go-killshot')}</blockquote>`,
      '</article>',
    ];
  }), '</div>'];
}

{ // Yob's Save Point
  const sec = oldSection('save-point');
  const [short, rest] = splitIntro(one(sec, 'div', 'yob-text').replace(/<span style="[^"]*">([\s\S]*?)<\/span>/g, '$1'));
  intro['save-point'] = short;
  const yobOpens = rest ? ['<article class="letter">', '<div class="reply">', ...flow([{ inner: rest }], 'pq', 'save-point', REPLY_STEP), '</div>', '</article>'] : [];
  const letters = elements(sec, 'div', 'letter').flatMap((letter) => {
    const reply = one(letter.inner, 'div', 'yob-reply').replace(/<span style="[^"]*">([\s\S]*?)<\/span>/g, '$1');
    // The big lines: the first sentences of the reply, up to three, until there are 12 words.
    const ends = sentenceEnds(reply);
    let cut = ends[0] ?? reply.length;
    for (let i = 1; i < 3 && words(reply.slice(0, cut)) < 12 && ends[i]; i++) cut = ends[i];
    const rating = one(letter.inner, 'span', 'star-rating');
    const empty = text(one(rating, 'span', 'star-empty')).length;
    const full = text(rating).length - empty;
    return [
      '<article class="letter">',
      `<p class="from">${one(letter.inner, 'div', 'letter-from')}</p>`,
      '<div class="paper">', ...flow([{ inner: one(letter.inner, 'div', 'letter-body') }], 'pq'), '</div>',
      '<div class="reply">',
      `<p class="punch">${reply.slice(0, cut).trim()}</p>`,
      ...flow([{ inner: reply.slice(cut).trim() }], 'pq', 'save-point', REPLY_STEP),
      `<p class="stars"><span class="s5">${'★'.repeat(full)}<i>${'★'.repeat(empty)}</i></span><span class="tagl">${one(letter.inner, 'span', 'verdict-tag')}</span></p>`,
      '</div>',
      '</article>',
    ];
  });
  const announce = one(sec, 'div', 'yob-announce');
  const announceParas = children(announce).filter((c) => c.tag === 'p').map((c) => `<p>${noStyle(c.inner)}</p>`).join('\n');
  body['save-point'] = [
    '<div class="letters">', '<div class="mail">', ...yobOpens, ...letters,
    '<div class="notice">', `<h3>${text(/<h4>([\s\S]*?)<\/h4>/.exec(announce)[1]).replace(/▌/g, '').trim()}</h3>`, ...prose(announceParas, 'pq', { signs: 'save-point' }), '</div>',
    '</div>',
    '<aside class="coupon">', '<h3>Write to Yob</h3>', '<p>Letters go to the address below.</p>',
    '<a class="addr" href="mailto:yob@ctrl-watch.xyz">yob@ctrl-watch.xyz</a>',
    '<p class="lbl">Dear Yob, you are wrong about</p><div class="line"></div><div class="line"></div>',
    '<p class="lbl">Review this channel next</p><div class="line"></div>',
    '<p class="send"><a class="go" href="mailto:yob@ctrl-watch.xyz"><span>Send it</span></a></p>',
    '</aside>', '</div>',
  ];
}

{ // Retro Ads
  const sec = oldSection('retro-ads');
  intro['retro-ads'] = introOf(sec);
  body['retro-ads'] = ['<div class="ads">', ...elements(sec, 'div', 'ad-box').flatMap((ad) => {
    const cta = one(ad.inner, 'div', 'ad-cta');
    const price = /^(£[\d.,]+)\s*(?:·\s*)?([\s\S]*)$/.exec(cta) ?? [null, cta, ''];
    return [
      '<article class="ad">', '<p class="par">PARODY AD</p>', '<div>',
      `<h3>${one(ad.inner, 'div', 'ad-name')}</h3>`, `<p class="tagline">${one(ad.inner, 'div', 'ad-tagline')}</p>`,
      spot('retro-ads') + `<p>${one(ad.inner, 'p', 'ad-body')}</p>`,
      `<ul>${elements(ad.inner, 'li').map((li) => `<li>${li.inner}</li>`).join('')}</ul>`,
      `<p class="fine">${one(ad.inner, 'p', 'ad-fineprint')}</p>`,
      '</div>',
      `<div class="price-wrap sh"><p class="price star-16"><b>${price[1]}</b><small>${price[2]}</small></p></div>`,
      '</article>',
    ];
  }), '</div>'];
}

for (const [id, left] of Object.entries(SIGNS_OF)) {
  if (left.length) throw new Error(`${id}: ${left.length} sign(s) of SIGNS_OF are not used: ${left.join(', ')}`);
}

// The "In this issue" tiles close Press Start, as in the skeleton.
body['press-start'].push('<nav class="inside" aria-label="In this issue">', '<h3>IN THIS ISSUE</h3>', '<div class="tiles">', ...tiles, '</div>', '</nav>');

// ---------- the page ----------

const issue = issues.find((i) => i.slug === '021');
let page = await readFile(SKELETON, 'utf8');

for (const s of SECTIONS) {
  const sec = sectionHtml(page, s.id);
  const headEnd = sec.indexOf('</header>') + '</header>'.length;
  let opener = sec.slice(0, headEnd);
  if (headline[s.id]) opener = opener.replace(/<h2 class="headline">[\s\S]*?<\/h2>/, `<h2 class="headline">${headline[s.id]}</h2>`);
  opener = opener.replace(/\s*<p class="intro">[\s\S]*?<\/p>/, intro[s.id] ? `\n    <p class="intro">${intro[s.id]}</p>` : '');
  page = page.replace(sec, `${opener}\n${body[s.id].join('\n')}\n</section>`);
}

page = page
  .replace(/<!--(?! ctrlwatch:)[\s\S]*?-->\n?/g, '') // the notes for the writer
  .replace(/<script data-goatcounter[\s\S]*?<\/script>\n/, '') // a sample page is not counted
  .replace(/<title>[\s\S]*?<\/title>/, '<title>CTRL+WATCH — sample of the new look (issue #021)</title>\n<meta name="robots" content="noindex">\n<link rel="canonical" href="https://ctrl-watch.xyz/issues/021/">')
  .replace('Issue #NNN<span class="long"> · £4.99 / $6.25 · MONTH YEAR</span>', `Issue ${issue.number}<span class="long"> · £4.99 / $6.25 · ${issue.date}</span>`)
  .replace('<p class="strap">THE THEME ISSUE</p>', `<p class="strap">${issue.title}</p>`)
  .replace('<p class="copy">© CTRL+WATCH YEAR — Issue #NNN — THE THEME ISSUE</p>',
    `<p class="copy">© CTRL+WATCH 2026 — Issue ${issue.number} — ${issue.title}. This is a sample page of the new look. The issue is at <a href="/issues/021/">/issues/021/</a>.</p>`);

const load = async (dir, slug) => {
  const file = `${FIXTURES}/${dir}/${slug}.md`;
  if (!existsSync(file)) return null;
  const { data, content } = matter(await readFile(file, 'utf8'));
  return { data, body: content };
};
const filled = await fillIssue(page, issue, {
  loadReview: (slug) => load('reviews', slug),
  loadFight: (slug) => load('vs', slug),
  hasCard: (slug) => existsSync(`public/cards/${slug}.png`),
  cardBase: '/look89/sample/cards/',
});
if (filled.problems.length) {
  for (const p of filled.problems) console.error(`✖ ${p}`);
  process.exit(1);
}

const hash = async (name) => createHash('md5').update(await readFile(`public/issues/${name}`)).digest('hex').slice(0, 8);
const emptyCover = `${MARKS.cover[0]}\n${MARKS.cover[1]}`;
if (!filled.html.includes(emptyCover)) throw new Error('The cover block of the sample is not empty after the fill.');
page = withLook89Head(filled.html.replace(emptyCover, `${MARKS.cover[0]}\n${COVER}\n${MARKS.cover[1]}`), await hash('_look89.css'), await hash('_look89.js'))
  .replace('<footer class="foot">', `<!-- ctrlwatch:subscribe:start -->\n${subscribeHtml89()}\n<!-- ctrlwatch:subscribe:end -->\n<footer class="foot">`)
  .replace('</footer>', `<!-- ctrlwatch:trust:start -->\n${trustHtml89('Fiction. The dead did not sit for interviews.')}\n<!-- ctrlwatch:trust:end -->\n</footer>`);

await mkdir(`${OUT}/cards`, { recursive: true });
for (const slug of filled.cards) await copyFile(`public/cards/${slug}.png`, `${OUT}/cards/${slug}.png`);
await writeFile(`${OUT}/cover.jpg`, await pageCoverJpeg(await readFile('public/covers/018-splash.png')));
await writeFile(`${OUT}/index.html`, page);
console.log(`+ ${OUT}/index.html (${Math.round(page.length / 1024)}KB, ${filled.cards.length} cards)`);
```

In `package.json`, add one line after the line `"inject:look": "node scripts/inject-issue-look.mjs",`:

```json
    "look:sample": "node scripts/build-look-sample.mjs",
```

- [ ] **Step 5: Build the sample and run the test**

Run: `npm run look:sample 2>/dev/null | tail -1`
Expected: `+ public/look89/sample/index.html (157KB, 6 cards)`. The size can differ by a few KB.

Run: `node --test test/look89-sample.test.mjs 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)"`
Expected: `tests 7`, `pass 7`, `fail 0`.

After any later change to `_look89.css` or `_look89.js`, run `npm run look:sample` again. The last test fails until you do.

- [ ] **Step 6: Take the screenshots**

Save this helper outside the repo, as `${TMPDIR:-/tmp}/cw-shot.mjs`. It is not committed. It drives headless Chrome at `/usr/bin/google-chrome`; change the path if Chrome is in another place.

```js
// Screenshot tool over the Chrome DevTools Protocol (no dependency).
// Usage: node shot.mjs <out.png> <url> [--mode=print|terminal] [--w=1280] [--h=800] [--mobile] [--full] [--wait=1500]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [out, url, ...rest] = process.argv.slice(2);
const opt = Object.fromEntries(rest.map((a) => {
  const m = a.match(/^--([a-z]+)(?:=(.*))?$/);
  return [m[1], m[2] ?? true];
}));
const W = Number(opt.w ?? 1280), H = Number(opt.h ?? 800);
const port = 9300 + Math.floor(Math.random() * 500);
const dir = mkdtempSync(join(process.env.SHOT_TMP ?? tmpdir(), 'cw-shot-'));
const chrome = spawn('/usr/bin/google-chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('chrome did not start');
}

try {
  const ws = new WebSocket(await target());
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const wait = new Map(); const events = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); }
    else if (m.method) events.push(m.method);
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: opt.mobile ? 2 : 1, mobile: !!opt.mobile });
  if (opt.mode) {
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `try{localStorage.setItem('ctrlwatch_mode',${JSON.stringify(opt.mode)});}catch(e){}` });
  }
  await send('Page.navigate', { url });
  for (let i = 0; i < 100 && !events.includes('Page.loadEventFired'); i++) await sleep(100);
  await sleep(Number(opt.wait ?? 1500));
  // --eager loads each lazy picture before the capture: a full-length picture is taken with no scroll, so a lazy picture stayed empty.
  if (opt.eager) { await send('Runtime.evaluate', { awaitPromise: true, expression: `(async () => { const im = [...document.images]; for (const i of im) i.loading = 'eager'; await Promise.all(im.map((i) => (i.complete && i.naturalWidth) ? null : new Promise((r) => { i.onload = r; i.onerror = r; setTimeout(r, 4000); }))); })()` }); await sleep(300); }
  let clip;
  if (opt.full) {
    const m = await send('Page.getLayoutMetrics');
    const s = m.result.cssContentSize;
    // --y=N starts the picture N css px below the top of the page. Past the end of the page: no picture, exit code 3.
    const y = Number(opt.y ?? 0);
    const h = Math.min(s.height - y, Number(opt.max ?? 6000));
    if (h <= 0) process.exitCode = 3;
    else clip = { x: 0, y, width: s.width, height: h, scale: 1 };
  }
  if (process.exitCode !== 3) {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!opt.full, ...(clip ? { clip } : {}) });
    writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
    console.log('wrote', out);
  }
  ws.close();
} finally {
  chrome.kill('SIGKILL');
  await sleep(200);
  try { rmSync(dir, { recursive: true, force: true }); } catch {}
}
```

Start a local server for the `public/` folder, in the background:

```bash
python3 -m http.server 8765 --directory public --bind 127.0.0.1 > /dev/null 2>&1 &
echo $! > "${TMPDIR:-/tmp}/cw-http.pid"
```

Take the four first-view screenshots, and one long screenshot of each section. A link to a section leaves the page at the top (decision 17), so each long screenshot starts with the masthead:

```bash
S="${TMPDIR:-/tmp}/cw-look89"; mkdir -p "$S"; U=http://127.0.0.1:8765/look89/sample/
node "${TMPDIR:-/tmp}/cw-shot.mjs" "$S/desktop-paper.png" "$U" --w=1280 --h=800
node "${TMPDIR:-/tmp}/cw-shot.mjs" "$S/desktop-dark.png"  "$U" --w=1280 --h=800 --mode=terminal
node "${TMPDIR:-/tmp}/cw-shot.mjs" "$S/phone-paper.png"   "$U" --w=390 --h=844 --mobile
node "${TMPDIR:-/tmp}/cw-shot.mjs" "$S/phone-dark.png"    "$U" --w=390 --h=844 --mobile --mode=terminal
for id in press-start now-loading time-capsule player-profiles boss-fight high-scores hidden-levels cheat-codes game-over save-point retro-ads; do
  node "${TMPDIR:-/tmp}/cw-shot.mjs" "$S/desktop-$id.png" "$U#$id" --w=1280 --h=3400 --wait=2500
  node "${TMPDIR:-/tmp}/cw-shot.mjs" "$S/phone-$id.png"   "$U#$id" --w=390 --h=3400 --mobile --wait=2500
done
```

Stop the server that you started: `kill "$(/bin/cat "${TMPDIR:-/tmp}/cw-http.pid")"`

- [ ] **Step 7: Look at the screenshots**

Open each PNG. Open the mockup (`docs/superpowers/specs/assets/2026-12-24-new-look-mockup.html`) beside it for the eight sections it shows. Check each line:

| Check | Where |
|---|---|
| The masthead (issue line, logo on the blue band, issue title on a black block, the burst) and the tab bar are in the first view | all four first-view files |
| The page is cream with black text in paper, and near-black with light text in dark | first-view files |
| On a phone the tabs are one row that scrolls sideways, and the issue line is one row | `phone-paper.png` |
| Each section shows its own sticker, in its own colour | the 11 `desktop-*.png` files |
| Text is in two columns on a desktop and one column on a phone; no text block is tilted | all |
| A review shows: kicker, the name in huge red letters with dots, the facts, the text, the pink quote, the black score box with five bars, the red star, the verdict stamp, the Player Card, Yob's bubble, the yellow button | `desktop-player-profiles.png` |
| On a phone a review shows the card first, then the text, then the score box, then Yob | `phone-player-profiles.png` |
| The fight shows a red corner and a blue corner with cards, the VS burst, the round table with the winner of each round in yellow, the winner block, the button | `desktop-boss-fight.png` |
| The Top 50 is a chart in two columns; ranks 1 to 3 have a yellow rank block; the new entry is a green row | `desktop-high-scores.png` |
| The interview has the hazard-stripe warning, the drawn sign in a green frame, the name in huge green letters, speaker tags | `desktop-time-capsule.png` |
| A letter is on lined paper; Yob's reply is a bubble with his drawing; the first lines are big; the stars and the verdict tag show; the coupon has a dashed edge | `desktop-save-point.png` |
| Each ad is a yellow box with the "PARODY AD" label and a pink price burst | `desktop-retro-ads.png` |
| A pull quote in a Hidden Levels card or a Game Over card stays inside its card | `desktop-hidden-levels.png`, `desktop-game-over.png` |
| On a phone the Player Card is in the middle, and the facts list below it is clear | `phone-player-profiles.png` |
| On a phone a long name of one word is whole, on one line (WINTERGATAN) | `phone-player-profiles.png` |
| On a phone the title of an ad is clear of the "PARODY AD" label and of the tagline | `phone-retro-ads.png` |
| Each "In this issue" tile has a label that is easy to read, in paper and in dark | `desktop-press-start.png`, and the same in dark |
| The fight shows a blue pull quote between its two paragraphs | `desktop-boss-fight.png` |
| The last Now Loading item sets its text in columns; the number box is in the middle of its row | `desktop-now-loading.png` |
| A mark has a space before its text ("★ Jump-Cut", "▲ Stand-in") | `desktop-retro-ads.png`, `desktop-press-start.png` |
| A long screenshot of a section starts with the masthead and the tabs; on a phone the tab of that section is in view | every `phone-*.png` |
| On a phone a long word of a headline is whole (FABRICATION), and so is a long name above an interview | `phone-cheat-codes.png`, `phone-time-capsule.png` |
| Press Start shows the cover with its caption, and five "In this issue" tiles | `desktop-press-start.png` |
| Now Loading shows the yellow number box; the first interview shows the blue "On the screen" box; a quote in an interview stays inside its column | `desktop-now-loading.png`, `desktop-time-capsule.png` |
| The name in the warning line of the first interview shows its long-mark letters in a clean shape | `phone-time-capsule.png` |
| No number circle and no "YOB'S PICK" badge is cut | `desktop-game-over.png`, `desktop-hidden-levels.png` |
| On a phone the price of an ad is inside its burst, and the subscribe button shows one arrow | `phone-retro-ads.png` |
| The foot shows the subscribe banner and the five boxes of the trust legend | the bottom of any long file |
| Each Now Loading item has a yellow sign on its top edge, at the right; the headline is clear of it | `desktop-now-loading.png`, `phone-now-loading.png` |
| Each Hidden Levels entry and each Game Over trend opens with a sign; the entry of Keith Fenner has a second sign | `desktop-hidden-levels.png`, `desktop-game-over.png` |
| The fifth card of Hidden Levels and of Game Over is as wide as the page, with its text in two columns; no column ends with a hole as high as one card | `desktop-hidden-levels.png`, `desktop-game-over.png` |
| Press Start, Cheat Codes and each interview show a sign about every 250 words; the text flows round it; no sign is cut and no sign covers text | `desktop-press-start.png`, `desktop-cheat-codes.png`, `desktop-time-capsule.png`, and the same on a phone |
| On a phone the long headline word (FABRICATION) has clean letters: its shadow is small | `phone-cheat-codes.png` |

The third and later Player Cards can show as an empty frame in a long screenshot, because the pictures load when the reader scrolls to them. That is not a fault.

If a check fails, repair `public/issues/_look89.css`, run `node --test test/look89-css.test.mjs`, run `npm run look:sample`, and take that screenshot again. Do not change the skeleton or a block builder for a style fault.

- [ ] **Step 8: Check the build**

Run: `npm run build 2>&1 | tail -1 && /bin/ls dist/look89/sample/ && /usr/bin/grep -c "look89" dist/sitemap-0.xml`
Expected: a line that ends with `[build] Complete!`, then `cards`, `cover.jpg`, `index.html`, then `0` (the sample is not in the sitemap; `grep -c` then ends with exit code 1, and that is correct).

- [ ] **Step 9: Commit**

```bash
git add package.json scripts/build-look-sample.mjs test/look89-sample.test.mjs \
  test/fixtures/look89/reviews/simone-giertz.md test/fixtures/look89/reviews/wintergatan.md \
  test/fixtures/look89/reviews/grandpa-amu.md test/fixtures/look89/reviews/troom-troom.md \
  test/fixtures/look89/vs/mark-rober-vs-stuff-made-here.md \
  public/look89/sample/index.html public/look89/sample/cover.jpg \
  public/look89/sample/cards/simone-giertz.png public/look89/sample/cards/wintergatan.png \
  public/look89/sample/cards/grandpa-amu.png public/look89/sample/cards/troom-troom.png \
  public/look89/sample/cards/mark-rober.png public/look89/sample/cards/stuff-made-here.png
git commit -m "feat(look89): the sample page, issue #021 in the new look" -m "Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
```

If Step 7 changed `public/issues/_look89.css`, add that file to the same commit.

---

### Task 12: The full check and the hand-over

**Files:** none are created. This task proves the "done" points of design section 10 and stops at the owner.

- [ ] **Step 1: All tests, the gate, the build**

Run: `node --test 2>&1 | /usr/bin/grep -E "^ℹ (tests|pass|fail)" && npm run verify 2>&1 | /usr/bin/grep "verify-pipeline:" && npm run build 2>&1 | tail -1`
Expected:

```
ℹ tests 248
ℹ pass 248
ℹ fail 0
✔ verify-pipeline: all checks passed.
<time> [build] Complete!
```

- [ ] **Step 2: `npm run ship:issue` changes no old issue (done point 2)**

Run: `npm run ship:issue > "${TMPDIR:-/tmp}/cw-ship.log" 2>&1; echo "exit $?"; git status --short`
Expected: `exit 0`. No line of `git status` names a file under `public/issues/`.

The run writes the cover files, the card files, `src/data/creators.json` and `public/search-index.json` again. If `git status` shows some of them as changed (a date inside the file, or picture bytes that differ on this machine), they are not part of this work. Read the list. When it holds only those files, put them back and commit nothing:

```bash
git restore --worktree -- public/covers public/cards public/og-default.png src/data/creators.json public/search-index.json
git status --short
```

Expected: the only line is `?? .drafts-018/`.

- [ ] **Step 3: The Art Director scores the sample page (done point 4)**

Take the screenshots of Task 11 Step 6 again if `_look89.css` changed after them. Then start the agent `ctrlwatch-art-director` with this prompt (put the real folder in place of `<S>`):

```
Mode: sample page review. Date: <today>.
Score the sample page of the new look against the seven points of docs/team/briefs/look-and-feel.md.
The page is public/look89/sample/index.html (issue #021 in the new look; design: docs/superpowers/specs/2026-12-24-new-look-design.md).
Screenshots, all PNG: <S>/desktop-paper.png, <S>/desktop-dark.png, <S>/phone-paper.png, <S>/phone-dark.png,
and for each of the 11 sections <S>/desktop-<section-id>.png and <S>/phone-<section-id>.png.
Known and not a fault: this is a sample; its pull quotes repeat a sentence of the text; the cover is the cover of #018; a Player Card low on a long screenshot can be an empty frame.
For each of the seven points give: matches, partly, or does not match, with the screenshot that shows it. Report only.
```

Expected: "matches" on all seven points. For a point that is "partly" or "does not match": if the cause is style, repair `_look89.css` as in Task 11 Step 7 and ask again. If the cause is the design itself, do not change the design; write the point down for the owner.

**The result in the first build (2026-12-24 and 2026-12-25).** The Art Director looked six times, and one more time at the ads.

- Rounds 1 to 3: "matches" on Paper, First view, Section identity, People and Readers; "partly" on Pictures and Short text. The faults of these rounds are repaired in this plan (see "How this plan was made"). Two points went to the owner: the design had no picture part for a long text section, and letters and ads sat in one column.
- The owner answered both (decisions 22 to 24, and the exception in the brief).
- Round 4: six points match. "Short text" matches. "Pictures" is "partly": the signs repaired five text sections on a desktop, but an interview had three screens with no picture, and a phone screen is too small for one sign about every 250 words.
- The faults of round 4 are repaired too (see "Repairs after the Art Director's fourth score"). One point went to the owner: how strict "every screen" is on a phone. The owner's answer: no more than about one and a half screens (D-050). A measurement of all eleven sections then found High Scores and Yob's Save Point above that limit; both got drawn signs (decision 26).
- Round 5, on full-length phone pictures: six points match. "Pictures" is "partly": on a phone the rule is met if the ranking chart counts as a picture; on a desktop the end of Press Start had 1.2 screens with no picture. The Art Director named three faults and said that with those repaired, and with the chart counted, it would score "matches".
- The three faults are repaired (decision 27). One point went to the owner: does the ranking chart count as a picture? The owner's answer: yes, a score graphic counts (D-051), and the brief lists what counts as a picture.
- Round 6, on new full-length pictures of all eleven sections, phone and desktop: six points match. "Pictures" is "partly": the owner's list names no price star, so Retro Ads shows no listed picture below its sticker.
- Each ad got one drawn sign (decision 28). The Art Director looked at the ads again: **all seven points match.** It reads "about one and a half screens" as met up to about 1.55 phone screens, and the two desktop stretches of 1.08 and 1.05 screens as small. If the owner reads the desktop rule as "a picture in view at every scroll position", point 2 is "partly".

Point 4 of the design's "done" list is met for this version of the page. Faults that stay, and that change no point: the Player Card of Grandpa Amu prints four empty boxes for the Chinese name (the card file itself, on the live site too; not a part of this plan); in Hidden Levels on a desktop the right column ends about half a screen above the wide card; in Yob's Save Point on a desktop the right third is empty below the coupon; on a desktop the sign of an ad stands close to its price star.

- [ ] **Step 4: Stop and report to the owner**

Do not push. Tell the owner, in a few short lines:

- what is built, and the results of Steps 1 to 3;
- each point that the Art Director did not score as "matches", with two options at most and a pick;
- that the branch `design/new-look-1989` is not pushed;
- that the next two actions need the owner's word: push the branch, and open the pull request.

- [ ] **Step 5: After the owner's word: push and open the PR**

Only after the owner says yes:

```bash
git push -u origin design/new-look-1989
```

Write the PR body with the `pr` skill template (Summary, Evidence, Merge Danger). Evidence: the test counts of Step 1, the empty `git status` of Step 2, and the four first-view screenshots. Merge danger: a two-way door; no old issue and no robot rule changes; the sample page is new, public and `noindex`. End the body with the line `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

The session does not merge the PR.

- [ ] **Step 6: The owner's phone check (done point 5)**

When the PR has a deploy preview, read its address from the PR checks (`gh pr checks <number>`) and give the owner that address with `/look89/sample/` at the end. With no deploy preview, the owner opens `https://ctrl-watch.xyz/look89/sample/` after the merge.

Ask the owner to open it on a real phone, to tap three tabs, and to tap TERMINAL and PAPER. The owner's "yes" closes done point 5. A "no" comes back as a list of faults; each one is a style repair as in Task 11 Step 7.

---

## What comes after this plan

- **PR 2 (design 7.8):** its own plan. Notes for it from this build: `SKILL.md` names the picture rule, its eight sections and the 23 signs; an interview needs a quote or a box about every 150 words and a sign about every 250 words; a reply of Yob above about 150 words needs a sign near its middle, and the first note below the chart needs one; no paragraph above a cut mark is longer than about 150 words; each parody ad needs one drawn sign before its text, and an ad stays below about 230 words, so that its sign and the next one are no more than about one and a half phone screens apart; a review, a reply and a Hidden Levels entry stay at the lengths of the sample or shorter, for the same reason. The brief says what counts as a picture from 2026-12-25 (D-051).
- **The window of PR 2:** not before the robot opens the PR of #022 on 2027-01-01; merged before 2027-02-01. That plan also reads the robot's cloud prompt and checks which copy of the skills the robot reads (design 13).
- **Issue #023** is the first new-look issue. Done point 6 of design 10 (its PR passes the gate and the fact-check, and the owner merges it) closes the piece.
- **After #023 is live:** delete the temporary files of Task 11.

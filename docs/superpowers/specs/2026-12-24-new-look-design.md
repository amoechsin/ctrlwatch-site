# CTRL+WATCH New Look — Design, piece 1: the issue page

**Date:** 2026-12-24
**Status:** Design approved section by section by the owner on 2026-12-24 (the look, then the build list). Sections 7.1 to 7.7 are built and merged (PR #18, merge commit `ebcb84d`, 2026-12-25, D-053; plan: `docs/superpowers/plans/2026-12-24-new-look-issue-page.md`). Section 7.8, the rules, has its own plan: `docs/superpowers/plans/2026-12-25-new-look-robot-rules.md`. Four answers of the owner came after the build: on 2026-12-24 the drawn signs in the text sections (D-048), the one column of letters and ads (D-049), and the limit of the picture rule on a phone (D-050); on 2026-12-25 the list of what counts as a picture (D-051).
**Next step:** the owner opens the sample page on a real phone. Then the plan of PR 2 (section 7.8).

---

## 1. Goal

Make a new issue of CTRL+WATCH look and read like the owner's 1989 magazine reference: bright paper, loud flat colours, pictures, a sticker logo for each section, short text.

Today an issue is a dark page with one long text column and 0 pictures. On 2026-12-23 the Art Director scored three pages against the 1989 checklist of `docs/team/briefs/look-and-feel.md`. None matched (`docs/team/reports/tests/art-director-2026-12-23.md`).

**Done means:** issue #023 ships in the new look, the Art Director scores it "matches" on all seven points of the checklist, and it reads well on a phone.

## 2. What the owner decided

| Date | Decision | Record |
|---|---|---|
| 2026-12-24 | The new look uses only the magazine's own pictures: Player Cards, painted covers, drawn art. No thumbnail or screenshot of a YouTube video. | D-045 |
| 2026-12-24 | Bright paper is the main look. The dark terminal stays as a button. A reader who chose a mode keeps it. Issue #022 keeps today's template. The first new-look issue is #023. | D-046 |
| 2026-12-24 | Direction "Loud 1989", not "Calm paper". | this file, section 4 |
| 2026-12-24 | Text is short where a full page exists: a review and a Boss Fight are about 250 words in the issue and link to their own page. The other sections keep their length. | this file, section 6 |
| 2026-12-24 | The full-page mockup of issue #021 "looks right" (paper and dark, desktop and phone). | this file, sections 4 and 5 |
| 2026-12-24 | The build list of section 7. | this file |
| 2026-12-24 | After the build: a text section with no card and no table shows small drawn signs, and the gate counts the words with no picture. | D-048; sections 4.3, 6 and 7.6 |
| 2026-12-24 | After the build: reader letters and parody ads stay in one column on a desktop. The checklist of the brief names this exception. | D-049; section 7.8 |
| 2026-12-24 | After the build: on a phone, a page shows no more than about one and a half screens with no picture. The checklist of the brief says so. | D-050; sections 6 and 7.6 |
| 2026-12-25 | After the build: a score graphic counts as a picture (the ranking chart, the round bars of a Boss Fight, a score box). The brief lists what counts as a picture. The list names no price star, so each parody ad shows one drawn sign. | D-051; sections 4.3, 6 and 7.6 |

The owner saw these choices in the mockup and accepted them:

- A review says "Reviewed by: the C+W desk" and has a short "Yob's second opinion". No reviewer persons are invented.
- Readers take part through a "Write to Yob" coupon with the address `yob@ctrl-watch.xyz`.
- A Time Capsule interview shows a drawn sign of its shelf. It does not show a picture of a person.
- The first lines of each Yob reply are set big and bold. The words do not change.
- Each parody ad carries a "PARODY AD" label.
- The dark button gives the same page with dark colours. It does not give the old terminal page.

## 3. Scope

The new look is four pieces. Each piece gets its own design, plan and PR.

| Piece | What | State |
|---|---|---|
| 1 | The issue page for new issues (#023 and later) | **this file** |
| 2 | The other pages: home, reviews, matchups, Top 50, archive. The default mode of those pages. | later; planned before 2027-02-01 |
| 3 | Old issues #001–#022, through `public/issues/_shell.css` only | later |
| 4 | Covers | later |

**2026-12-25:** the owner had issue #021 rebuilt in the new look. Design: `docs/superpowers/specs/2026-12-25-issue-021-new-look-design.md`. With that work the sample page of section 7.7 is gone, and the points below that name #021 or the sample hold for the other old issues only.

**Not in this piece:**

- No change to an issue in today's look. The files of #001 to #021, and of #022 when it exists, stay byte-identical.
- No change to an Astro page, to `src/styles/`, or to `public/issues/_shell.css`.
- No reviewer personas. No pages for Time Capsule pieces. No new painted art.
- No change to scores, to the rubric, or to the voice. The words and the rubric are the Editor-in-Chief's.

**Known gap until piece 2:** the home page stays dark by default while issue #023 is bright.

## 4. The look

The reference is the mockup the owner approved. Its values are fixed here.

### 4.1 Colours

| Token | Paper (default) | Dark (button) | Use |
|---|---|---|---|
| `--paper` | `#FBF8EF` | `#0A0A12` | page background |
| `--ink` | `#131313` | `#E6E6EE` | body text, outlines |
| `--panel` | `#FFFFFF` | `#171724` | boxes on the page |
| `--block` | `#131313` | `#000000` | black label blocks, the score box |
| `--red` | `#E5252A` | `#FF5A36` | logo, headlines, Press Start, Boss Fight |
| `--blue` | `#1397DD` | `#00D8F0` | Now Loading, High Scores |
| `--pink` | `#FF2D8E` | `#FF3DB4` | pull quotes, Cheat Codes, Save Point |
| `--yellow` | `#FFD400` | `#FFE600` | Player Profiles, Retro Ads, buttons |
| `--green` | `#19B24B` | `#39FF14` | Time Capsule, Hidden Levels, Yob |
| `--shadow` | `#131313` | `#3D3D5C` | hard shadows |

Rules:

- Small text on a colour block is always dark (`#131313` on paper, `#0A0A12` in dark). White text is used only on red blocks and black blocks, in the paper look.
- Body text on paper has a contrast above 7:1. Small text on a colour block has a contrast above 4.5:1.
- No glow. No scanlines. No rounded "app" cards. Circles and capsule shapes are part of the look.

### 4.2 Type

| Use | Font |
|---|---|
| Logo, headlines, labels, tabs, numbers | Archivo Black |
| Body text, captions, facts | Jost (400, 500, 700, italic) |

- Body text is 16px with a line height of 1.5 on a desktop, and 16.5px on a phone. No text is smaller than 11.5px.
- Both fonts load from Google Fonts with `display=swap`, as the fonts of today's issues do. Fallbacks: `Impact, 'Arial Black', sans-serif` and `Futura, system-ui, sans-serif`. Names in other scripts fall back to the system font.

### 4.3 The parts

| Part | What it is |
|---|---|
| Edge strip | A strip of colour blocks with halftone dots down the left edge. 40px on a desktop, 14px on a phone. |
| Masthead | A line with the issue number, the price, the date and the two mode buttons. The logo in red with a yellow and a black hard shadow, tilted, on a blue band. The issue title on a black block. One optional burst ("4 NEW REVIEWS"). |
| Tabs | One tab for each of the 11 sections. Each tab has the colour of its section. The active tab is filled and tilted. On a phone the tabs scroll sideways. |
| Section opener | The sticker of the section, a tilted label, and a short intro. |
| Text columns | Two columns on a desktop, one on a phone. Text blocks never tilt. Labels and boxes tilt at most 3 degrees. |
| Pull quote | A tilted colour block with a hard shadow, across both columns. |
| Boxes | A number box, an "On the screen" box, a facts list. Each one breaks a run of text. |
| Drawn sign | A small yellow block with a black drawn sign and a hard shadow in the colour of the section, tilted. 23 signs: a gear, a hammer, a clock, a camera and others. One in each Now Loading item, each Hidden Levels entry and each Game Over trend; one about every 250 words in Press Start, in Cheat Codes and in each interview, where the text flows round it. A smaller one in the first note below the chart, near the middle of a long reply of Yob, and in a long notice. One in each parody ad, before its text; there the block is white, because the ad is yellow. A pull quote starts below a sign, not beside it. |
| Review block | Kicker, the channel name in huge red letters with dots, facts, the short text, a pull quote, the score box, the Player Card, Yob's second opinion, a button to the full review. |
| Score box | A black box: five coloured bars, the overall number in a red star, the verdict as a stamp. |
| Fight block | Two corners (red and blue) with the Player Cards, a "VS" burst, a round-by-round table, the short text, the winner, a button to the full fight. |
| Chart | The Top 50 as a chart: a rank block, the channel, the score in a black block, the move. Two columns on a desktop. |
| Interview | The fiction warning in a hazard-stripe box, the name of the person in huge green letters, the drawn sign of the shelf, speaker tags. |
| Letters | A letter on lined paper. Yob's reply in a speech bubble with his drawing, his first lines big and bold, the star rating. The "Write to Yob" coupon with a dashed edge. |
| Parody ad | A yellow box with a "PARODY AD" label and a price burst. |
| Button | A yellow block with a black edge and a hard shadow. It shows the address it goes to. |
| Trust legend | Five small boxes at the foot of the page, one colour each. |

### 4.4 One identity for each section

| Section | `id` | Colour | Sticker |
|---|---|---|---|
| Press Start | `press-start` | red | a red block "PRESS START ►" on a yellow disc |
| Now Loading | `now-loading` | blue | a blue block with a loading bar, a pink triangle behind it |
| Time Capsule | `time-capsule` | green | a green-and-white capsule on a yellow square |
| Player Profiles | `player-profiles` | yellow | a yellow disc on a blue square, letters in five colours |
| Boss Fight | `boss-fight` | red | a yellow burst between a red block and a blue block |
| High Scores | `high-scores` | blue | three podium bars on a pink disc |
| Hidden Levels | `hidden-levels` | green | a green block with a keyhole |
| Cheat Codes | `cheat-codes` | pink | a pink block with four arrow keys |
| Game Over | `game-over` | black | a black block with white letters |
| Yob's Save Point | `save-point` | pink | Yob with a pink speech bubble |
| Retro Ads | `retro-ads` | yellow | a yellow burst on a black square |

The mockup showed eight of the eleven sections. Hidden Levels, Cheat Codes and Game Over use the same parts. The owner sees all eleven on the sample page (section 7.7) before #023.

### 4.5 Phone, dark, print, no script

- **Phone (720px and below):** one column. In a review, the Player Card comes first, then the text, then the score box, then Yob. The masthead and the tabs are in the first view at 390×844.
- **Dark:** the same page with the dark tokens of 4.1. The class is `html.mode-terminal`.
- **Print (`Cmd+P`):** paper colours, all sections one after the other, no tabs, no buttons.
- **No script:** all sections show one after the other. The page is readable.
- **Motion:** the look has no animation.

## 5. The page

### 5.1 Who writes what

| Part of the page | Written by |
|---|---|
| The words of each section, the "In this issue" tiles, Yob's second opinions | the robot (the writer), in the issue file |
| The full review and the full fight, each with a cut mark | the robot, in `src/content/reviews/` and `src/content/vs/` |
| The masthead, the tabs, the stickers | the robot copies them from the skeleton; the gate checks them |
| The review blocks, the fight block, the painted cover | the tool `inject:look`, from the content files and `src/data/issues.js` |
| The style link, the script link, the mode script | `inject:shell` |
| The subscribe banner, the trust legend, the SEO and OG blocks | the injectors of today |

The issue file has **no style code of its own**. Today the robot writes all the style code again in each issue.

### 5.2 The frame of the file

```html
<!DOCTYPE html>
<html lang="en" data-look="89">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CTRL+WATCH — Issue #023 — THE … ISSUE</title>
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Jost:ital,wght@0,400;0,500;0,700;1,400;1,500;1,700&display=swap" rel="stylesheet">
  <!-- inject:shell adds here: the mode script, /issues/_look89.css, /issues/_look89.js -->
</head>
<body>
<div class="page">
  <header class="mast"> … </header>
  <nav class="tabs" role="tablist"> … 11 tab buttons … </nav>
  <main>
    <section class="sec" id="press-start" role="tabpanel"> … </section>
    … one section for each id of 4.4, in that order …
  </main>
  <footer class="foot"> … </footer>
</div>
</body>
</html>
```

`data-look="89"` on `<html>` marks a new-look issue. The same issue has `look: '89'` in `src/data/issues.js`. The gate checks that the two agree.

### 5.3 The two blocks the robot leaves open

A review:

```html
<article class="profile" data-slug="simone-giertz" data-kicker="NEW ★ TOP 50 #30">
  <p class="yob-says">One or two sentences of opinion from Yob. No fact.</p>
</article>
```

The Boss Fight:

```html
<article class="fight" data-slug="mark-rober-vs-stuff-made-here"></article>
```

`inject:look` fills each one with a fenced block (section 7.4). The robot does not write a score, a card or a review text in the issue file.

### 5.4 The ranking table

High Scores stays a real table: `<table class="top50-table">` with the columns Rank, Channel, Score, Genre, Move and `<td class="rank">`. `scripts/lib/top50-parse.mjs` reads it for the Top 50 `ItemList`, and the gate depends on that. The chart look is style only.

## 6. The words

Length rules for #023 and later. "Same" means the rule of today's skill.

| Section | Today | New |
|---|---|---|
| Press Start | 500 words or more | same, plus up to five "In this issue" tiles |
| Now Loading | 6 items, 120 words each | same |
| Time Capsule | 8 to 12 exchanges for each interview | same |
| Player Profile | 700 words in the issue | **200 to 270 words in the issue.** The full review of 700 to 1,000 words is in the review file. |
| Boss Fight | 1,200 words in the issue | **200 to 270 words in the issue,** plus the round-by-round table. The full fight of 1,200 to 1,800 words is in the fight file. |
| High Scores | the full table and notes | same |
| Hidden Levels | 250 words for each entry | same |
| Cheat Codes | 800 words | same |
| Game Over | 5 trends, 180 words each | same |
| Yob's Save Point | 6 to 8 letters | same; the first one to three sentences of each reply are marked as the big lines |
| Retro Ads | 3 to 5 ads | same; each has the "PARODY AD" label |

- **Total:** about 14,000 to 19,000 words (today: 17,000 to 22,000).
- **Slack in the gate:** the writing rule for a review and a fight is 200 to 270 words. The gate accepts 120 to 320. The design said 200 to 300 at first. The plan of the rules (2026-12-25) made it 270: the longest short review of the sample page has 273 words, and it gives 1.55 phone screens with no picture, which is the owner's limit (D-050).
- **Upper limits (the plan of the rules, 2026-12-25):** the phone limit of D-050 needs an upper limit where the old rule had only a lower one. The gate cannot measure a screen, so the rule for the writer holds the numbers: the table "Lengths" in `.claude/skill/ctrlwatch-html-generation/SKILL.md`, which is their one home. They are the lengths of the sample page, which the Art Director scored. A length counts the running text of a part, its paragraphs; a headline, a label, a box, a pull quote and a kill shot are not counted.
- **The break rule:** in every section, no run of text is longer than about 150 words without a pull quote, a box, a picture or a heading. The gate fails a run above 200 words.
- **The picture rule (D-048, D-050, D-051):** in Press Start, Now Loading, Time Capsule, High Scores, Hidden Levels, Cheat Codes, Game Over and Yob's Save Point, no run of text is longer than about 250 words without a picture. The picture is a drawn sign of 4.3. In an interview the frame at its head is the first picture, and no sign shows a person. Press Start has one more sign beside its last paragraph when the text below the last sign is above about 150 words: the sign-off and the tiles below the letter show no picture. In High Scores the rule is for the notes below the chart: the first note has a sign. In Yob's Save Point a reply is a narrow column, so its text is long on a phone: a reply above about 150 words has one sign near its middle, and a reply above about 300 words has two. A letter has no sign. The gate fails a run above 350 words. For the gate, a reply of Yob starts with a picture (Yob's face), and the text of the chart is not counted. A picture is what the brief lists (D-051): a Player Card, a painted cover, a sticker, a drawn sign, Yob, and a score graphic (the ranking chart, the round bars of a Boss Fight, a score box). Player Profiles and Boss Fight have their own pictures: the Player Cards, the score boxes, the round-by-round bars. The list names no price star. So each parody ad shows one drawn sign, before its text, and the gate fails an ad that shows no picture. On a phone, the owner's limit is about one and a half screens with no picture (D-050); the rule for a desktop is a picture on every screen. Measured on the sample page, with only the pictures of that list counted: the longest stretch with no picture is about 1.1 screens on a desktop (1280×800; Now Loading at 1.08 and Hidden Levels at 1.05) and about 1.5 screens on a phone (390×844; the longest are Player Profiles at 1.55, Yob's Save Point at 1.54, Hidden Levels at 1.51 and Retro Ads at 1.51). High Scores and Yob's Save Point came into the rule after the owner's answer: the first measure had left them out, and on a phone they showed up to 1.9 screens with no picture.
- **The file-size rule of today** (140KB or more) goes away. The file has no style code, so its size says nothing.

### One text, one home

The robot writes a review one time, in its review file. The first 200 to 270 words are a complete short review: who the channel is, and the verdict with its reason. They are two or three paragraphs of about equal length, because the tool puts the pull quote between two paragraphs and the gate fails more than 200 words on one side of it. Then comes one line with the cut mark:

```
<!-- more -->
```

The rest of the review follows. The mark does not show on the review page.

`inject:look` copies the text above the mark into the issue. So the short review and the full review cannot say two different things, and the fact-check reads one text.

Above the mark, only paragraphs are allowed: no heading, no table, no list.

The Boss Fight file works the same way.

## 7. The build

**The way:** issues stay HTML files under `public/issues/NNN/`. The look moves into one shared style file. The other way, issues as Astro pages built from content files, would change every injector, the gate and the fact-fix tool before #023. It is not taken.

**Three things are new since the build list the owner saw in the chat:**

1. The new tool is named `inject:look`, not `inject:profiles`, because it also places the painted cover.
2. A painted cover gets a small page-size copy (7.4), so the page stays light on a phone.
3. The tab script is one shared file (7.2), not a copy in each issue. So one repair reaches every new-look issue.

### 7.1 `public/issues/_look89.css` (new)

All the style of the new look: the tokens of 4.1 for paper and for `html.mode-terminal`, the parts of 4.3, the stickers of 4.4, the phone rules, the print rules. Burst shapes are fixed `clip-path` values in the file. No script draws a shape.

It has no rule for an old issue. `_shell.css` has no rule for a new one. A new-look issue does not load `_shell.css`.

### 7.2 `public/issues/_look89.js` (new) and the mode script

`_look89.js` does two things:

1. **Tabs.** It shows one section at a time. With no hash on load it shows Press Start, does not write to the URL, and leaves the page at the top. With a hash it shows that section. A click writes the hash. Back and forward work. Arrow keys move between tabs.
2. **Mode buttons.** PAPER and TERMINAL set or remove `html.mode-terminal` and write the choice to the same two stores as today's script (`localStorage` and `sessionStorage`).

The mode script is a few lines in `<head>`, so the right look is there before the first paint:

| Stored `ctrlwatch_mode` | A new-look issue shows |
|---|---|
| nothing | paper |
| `print` | paper |
| `terminal` | dark |

The key and the values are the ones the rest of the site uses. So a choice made on the home page holds on the issue, and the other way round. The marker of this script is `cw-mode-v7`.

### 7.3 The skeleton (new)

`.claude/skill/ctrlwatch-html-generation/skeleton-89.html`: the frame of 5.2 with the masthead, the 11 tabs, the 11 section openers with their stickers, and one sample of each part of 4.3. The robot copies it and fills in the words. `SKILL.md` does not name the skeleton before PR 2 (section 11), so the robot run for #022 does not use it.

### 7.4 `npm run inject:look` (new tool, `scripts/inject-issue-look.mjs`)

It works only on issues with `look: '89'`. It fills three kinds of fenced block.

| Block | Source | What it writes |
|---|---|---|
| `ctrlwatch:profile` (one for each `<article class="profile">`) | `src/content/reviews/<slug>.md` | the kicker (from `data-kicker`), the name, "Reviewed by: the C+W desk · issue #NNN", the parts of the `dateline`, the text above the cut mark, the `pullQuote`, the score box from `axes`, `overall` and `verdict`, the Player Card, the button to `/reviews/<slug>/` |
| `ctrlwatch:fight` | `src/content/vs/<slug>.md` | the two corners with names, overall scores and cards, the round-by-round table from `scoresA` and `scoresB`, the text above the cut mark, the pull quote, the winner, the button to `/vs/<slug>/` |
| `ctrlwatch:cover` | `issue.hero` in `src/data/issues.js` | the painted cover in Press Start. With no `hero` it writes nothing and Press Start has no cover. |

Rules:

- **A copy, made once.** The profile and fight blocks are a snapshot of the issue as it shipped. A later run does not change a block that is there. So a new score next year does not rewrite an old issue. The Player Card is copied to `public/issues/NNN/cards/<slug>.png` for the same reason.
- **Before the merge:** `npm run inject:look -- --refresh=NNN` builds the blocks of one issue again, for example after the fact-check changed a review file on the PR branch.
- **After the merge:** a fact fix goes through `node scripts/apply-replacements.mjs`, with one entry for the review file and one for the issue file. The sentence is the same in both.
- **The cover** follows `issues.js` on each run, as `inject:og` does. For a new-look issue with a `hero`, `npm run covers` also writes a page-size copy of the painted cover (`public/covers/NNN-page.jpg`, 720px wide), because the splash file is above 1MB. The covers of old issues do not change.
- The markdown is turned into HTML with `@astrojs/markdown-remark`, the tool Astro uses for the review page. It is added to `package.json` by name.
- Two optional fields are added to the fight schema in `src/content.config.ts`: `pullQuote`, and `nickA` / `nickB` (a short name for each corner, such as "THE FACTORY"). The 21 fight files of today stay valid.

In `npm run ship:issue` the step runs after `cards` and before `verify`.

### 7.5 Changes to the injectors of today

| Injector | On a new-look issue |
|---|---|
| `inject:og`, `inject:seo` | no change |
| `inject:shell` | adds the mode script `cw-mode-v7`, `/issues/_look89.css?v=<hash>` and `/issues/_look89.js?v=<hash>`. It does not add `_shell.css` or the script `cw-mode-v6`. |
| `inject:subscribe`, `inject:trust` | the same block with class names and no colour in the markup. `_look89.css` gives it the look. |
| `inject:top50link`, `inject:reviewlinks`, `inject:vslinks`, `inject:tabhash` | skip it. The skeleton has the Top 50 button, `inject:look` writes the review and fight buttons, and `_look89.js` does the tab routing. |

On an old issue no injector changes what it writes. After `npm run ship:issue`, `git diff` shows no change in the folder of any old-look issue.

### 7.6 The gate: `npm run verify`

For an old issue the checks stay as they are. For an issue with `look: '89'`:

| # | Check | Checklist point |
|---|---|---|
| L1 | `look: '89'` in `issues.js` and `data-look="89"` in the file agree. The file has no `<style>` block. A new-look issue has the number 023 or higher, and an issue with the number 023 or higher is a new-look issue (D-046; added with the rules). | 1 Paper |
| L2 | The fences: `og`, `seo`, `subscribe`, `trust`, `_look89.css?v=`, `_look89.js?v=`, `cw-mode-v7`, one `fight` block, one `profile` block for each `<article class="profile">`. | — |
| L3 | The masthead and the tab bar come before the first section. All 11 section ids are there, each with its sticker. | 3 First view, 4 Section identity |
| L4 | No run of text above 200 words without a break (6, the break rule). | 2 Pictures, 5 Short text |
| L5 | Each review block: 120 to 320 words of text, a card file that exists, a link to a review page that exists, the "Reviewed by" line. | 5 Short text, 6 People |
| L6 | The fight block: 120 to 320 words of text, a link to a fight page that exists. | 5 Short text |
| L7 | `#save-point` has the coupon with `mailto:yob@ctrl-watch.xyz`. | 7 Readers |
| L8 | Each parody ad has the "PARODY AD" label. Each interview has the fiction warning. | honest labels |
| L9 | The ranking table parses to 40 rows or more (the check of today). `#high-scores` links to `/top50/`. | — |
| L10 | In Press Start, Now Loading, Time Capsule, High Scores, Hidden Levels, Cheat Codes, Game Over and Yob's Save Point: no run of text above 350 words without a picture (6, the picture rule). A reply of Yob starts with a picture; the text of the chart is not counted. In Retro Ads: each ad shows a picture. | 2 Pictures |

The gate cannot see a screen. Whether each screen shows a picture, and whether the page looks like 1989, stays the Art Director's judgment from screenshots.

### 7.7 The sample page

`npm run look:sample` builds `public/look89/sample/index.html` from a fixture: the content of issue #021 in the skeleton, with its four review files and its fight file copied to `test/fixtures/look89/` and given cut marks. The real content files of #021 do not change.

- It has `noindex` and a canonical link to `/issues/021/`. It is not in the sitemap. No page links to it.
- It shows all 11 sections. It is the test fixture for the gate checks, the page the Art Director scores, and the page the owner opens on a real phone.
- It is deleted after #023 is live.

### 7.8 The rules

| File | Change |
|---|---|
| `.claude/skill/ctrlwatch-html-generation/SKILL.md` | The new look for #023 and later: the skeleton, the parts, the length rules of section 6, the break rule, the checks before output. The old template text (own style code, the dark colours, the CRT overlay, the size check) is removed. The SEO/AEO block stays. |
| `.claude/skill/ctrlwatch-player-profile/SKILL.md` | The first 200 to 270 words are a complete short review. Then the cut mark. |
| `.claude/skill/ctrlwatch-boss-fight/SKILL.md` | The same for a fight. The two new optional fields. |
| `CLAUDE.md` | Design language, the pipeline list, Print Mode: the new look for new issues, `inject:look`, the look checks of the gate. |
| `PLATFORM_BRIEF.md` | A note at A6 (the tokens) and at P1-4 (the default mode): D-046 changed them for new issues. |
| `docs/team/briefs/look-and-feel.md` | How point 6 is met (the C+W desk and Yob). The limit "Print Mode exists" names the new look. The exception of point 5 for letters and ads (D-049) is in the brief from 2026-12-24, and the list of what counts as a picture (D-051) from 2026-12-25; they did not wait for PR 2. |
| `.claude/skill/ctrlwatch-top50-updater/SKILL.md` | Added by the plan of the rules: the table example gets the class names of the skeleton (`mv-up`, `mv-down`, `mv-flat`, `mv-new`). A note below the chart is 100 to 150 words. |
| `.claude/agents/ctrlwatch-writer.md` | Added by the plan of the rules: the one line about the issue page names the skeleton, not the old layout contract. |
| `.claude/commands/fact-check-issue.md` | Added by the plan of the rules: after a fix in a review file or a fight file of a new-look issue that is not merged, the command runs `npm run inject:look -- --refresh=NNN`. |
| `src/data/issues.js` | Added by the plan of the rules: the comment at the top explains `look: '89'`. |
| The gate | Added by the plan of the rules: the check of the first number (L1), both ways: no new-look issue below #023, and no old-look issue from #023 on. And a repair hint in the length fault of L5 and L6: change the content file, then run `--refresh`. |
| The robot's cloud prompt | The session reads it. If a line conflicts with the new skill, the session shows the owner the change and waits for a yes. |

## 8. How the data moves

```
the robot writes
  public/issues/023/index.html        words + open blocks, from the skeleton
  src/content/reviews/<slug>.md       full review, with the cut mark
  src/content/vs/<a>-vs-<b>.md        full fight, with the cut mark
  src/data/issues.js                  the entry of #023, with look: '89'

npm run ship:issue
  covers        cover PNGs (+ NNN-page.jpg when the issue has a hero)
  cards         public/cards/<slug>.png
  inject:og, inject:seo, inject:subscribe, inject:trust
  inject:shell  mode script v7 + _look89.css + _look89.js
  inject:look   review blocks + fight block + cover; copies the cards into the issue folder
  build:creators, build:search
  verify        the checks of today + L1 to L10

the reader's browser
  mode script   reads ctrlwatch_mode → paper or dark, before the first paint
  _look89.css   the look
  _look89.js    tabs, hash routing, mode buttons
```

## 9. When something is wrong

| Fault | What happens |
|---|---|
| A review block names a slug with no review file | `inject:look` stops with the slug. Nothing is written. |
| A review file or a fight file has no cut mark, or the text above it has a table, a list or a heading | `inject:look` stops with the file name. |
| The card file of a review is missing | `inject:look` stops and names `npm run cards`. |
| A fighter has no Player Card | The corner shows the name and the score with no card. This is not a fault. |
| The issue has no painted cover | Press Start has no cover. This is not a fault. |
| A text run is above 200 words, a review is above 320 words, the coupon is missing | `npm run verify` fails and names the issue, the section and the check. The fault shows on the PR, before the merge. |
| The browser has no script | All sections show one after the other. |
| A font does not load | The fallback fonts of 4.2 show. |

## 10. Tests and "done"

Unit tests (`node --test`), each written before its code:

- The text above the cut mark is found. A file with no mark, or with a table above it, is refused.
- A review block and a fight block are built from a fixture and match the expected HTML. The scores in the block are the scores of the file.
- A block that is there is not changed by a second run. `--refresh` changes it.
- Each gate check L1 to L10 passes on the sample and fails on a copy with that one fault.
- The mode table of 7.2. The tab rules of 7.2, in the style of `test/tabhash.test.mjs`.
- The new-look blocks of `inject:subscribe` and `inject:trust` have no colour in the markup.

The piece is done when:

1. `npm test` and `npm run verify` are green.
2. After `npm run ship:issue`, `git diff` shows no change in the folder of any old-look issue.
3. Screenshots of the sample page at 1280×800 and 390×844, in paper and in dark, show the masthead and the tabs in the first view.
4. The Art Director scores the sample page "matches" on all seven points.
5. The owner opens the sample page on a real phone and says yes.
6. The PR of issue #023 passes the gate and the fact-check, and the owner merges it.

## 11. Order and dates

| Step | What | When it can merge |
|---|---|---|
| PR 1 | Sections 7.1 to 7.7: the style file, the script, the skeleton, `inject:look`, the injector changes, the gate checks, the sample page, the tests | Any time. It does not touch an old issue or the robot. |
| PR 2 | Section 7.8: the rules | After the robot opens the PR of #022 on 2027-01-01, and before 2027-02-01 |

- If PR 2 merges before the robot run of 2027-01-01, issue #022 comes out in the new look. That is against D-046.
- If PR 2 is not merged on 2027-02-01, issue #023 comes out in today's look. Nothing breaks.

## 12. Risks

| Risk | What limits it |
|---|---|
| The robot does not follow the skeleton | The gate fails on the PR. The session repairs the file before the merge, as it repairs facts today. |
| Two looks at one time: a dark home page and a bright issue | Piece 2 is planned before 2027-02-01. |
| A fact fix after the merge must go to two files | The sentence is the same in both, so it is one entry copied. Today the two texts differ. |
| The short review reads as a cut-off text | The skill rule: the text above the mark is a complete short review. The Editor-in-Chief judges it on the PR. |
| Loud colours hurt reading on a phone | Text columns are black on cream, do not tilt, and are 16.5px. The owner checks the sample on a real phone. |

## 13. Not known yet

- The robot's cloud prompt was read on 2026-12-25. No line conflicts with the new rules. It is not changed. One optional sentence about `npm run inject:look -- --refresh=NNN` waits for the owner's answer; with a yes, it is added after the robot run of 2027-01-01, so that the run for #022 reads the prompt of today.
- Eight copies of the CTRL+WATCH skills exist in the owner's account. The robot does not read them: the log of its run of 2026-12-01 shows eight `Read` calls of `SKILL.md` files in `.claude/skill/` of the repo and no `Skill` tool call, and no account skill or plugin is attached to the task (checked 2026-12-25). The account copies do not get the changes of PR 2.
- The same log shows that the robot built the page of #021 from a copy of the page of #020. So the page skill says: start from the skeleton each time. And the gate fails an old-look issue with the number 023 or higher.
- A real phone has not shown the look. The mockup was tested in a desktop browser at phone size.
- Q-040 (a painted cover for #021 and later) is open. Until the owner answers it, a new issue has no painted cover, and the cover slot stays empty.

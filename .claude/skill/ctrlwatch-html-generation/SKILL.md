---
name: ctrlwatch-html-generation
description: "Builds the page of a CTRL+WATCH issue: public/issues/NNN/index.html. Read it before you write or change an issue page, one section of it, or the entry of an issue in src/data/issues.js. Issue #023 and later use the new look (Loud 1989): a skeleton to copy, no style code in the file, length limits, the break rule, the picture rule, and blocks that a tool fills. Also holds the SEO/AEO block of an issue page."
---

# CTRL+WATCH issue page

An issue page is one HTML file: `public/issues/NNN/index.html`. You write the words. One shared style file gives the look. Tools write the parts that hold scores.

## Which look

| Issue | Look | How its page is made |
|---|---|---|
| #023 and later | New look, "Loud 1989": bright paper | This file |
| #021, and each other old issue in the list `LOOK89_REBUILT` | New look. The owner had these old issues rebuilt (from 2026-12-25). | Each one is a shipped page: change it as "A tool block is a copy, made once" says. Do not copy one for a new issue. The tool of a rebuild is `scripts/rebuild-issue-look.mjs`. |
| #022 and lower, but for the rebuilt issues | Old look: dark terminal | The model is the old-look page of #020, with its structure and its style code: `public/issues/020/index.html`. That page keeps the old look until the pull request for issue #022 is open. After its rebuild the model is `git show 4fdee48:public/issues/020/index.html`. The rest of this file is for #023 and later. |

The gate (`npm run verify`) fails a new-look page with a number below 023, and an old-look page with the number 023 or higher. The rebuilt old issues are the one exception: the gate lists them (`LOOK89_REBUILT` in `scripts/lib/look89.mjs`). A rebuilt old issue prints the words of its old page, so the gate gives it two exceptions (owner decision D-057): its short text can have 60 to 320 words, and it shows the sections that its old page has. An issue from #023 on has no exception.

## Who writes what

| Part | Who |
|---|---|
| The words of each section, the "In this issue" tiles, Yob's second opinions | you, in the issue file |
| A review and a fight: the full text, with a cut mark | you, in `src/content/reviews/<slug>.md` and `src/content/vs/<a>-vs-<b>.md` (skills `ctrlwatch-player-profile` and `ctrlwatch-boss-fight`) |
| The masthead, the tabs, the stickers, the markup of each part | you copy them from the skeleton |
| The review blocks, the fight block, the painted cover | the tool `inject:look`, from the content files and `src/data/issues.js` |
| The style link, the script link, the mode script, the subscribe banner, the trust legend, the SEO and OG blocks | the other tools of `npm run ship:issue` |

So the issue file holds words and markup only. Style code, scripts, scores, Player Cards, review text and the legal line all come from the tools.

The SEO parts of the issue file come from the tools too. `inject:seo` writes the meta description (it is the `subtitle` in `src/data/issues.js`: one sentence, 155 characters or fewer), the canonical link and the ranking list. `inject:og` writes the social tags. You write the `<title>` in the form of the skeleton. The block of "Required SEO/AEO outputs" at the end of this file goes next to the page, in your report or the pull request body: write no JSON-LD into the issue file.

Links: the tiles of "In this issue" link to the tabs of this page. The links to `/reviews/` and `/vs/` are in the blocks that the tool fills. The link to `/top50/` is in the skeleton. In running text, a link to a page of the site is welcome where the text names that page: `/reviews/<slug>/`, `/vs/<a>-vs-<b>/`, `/concepts/<slug>/`, `/top50/`. Link only to a page that exists.

## Steps

1. **Read first.** The continuity tracker (`docs/continuity/CTRLWATCH_Continuity_Tracker.md`), then this file, then the skeleton with its notes: `.claude/skill/ctrlwatch-html-generation/skeleton-89.html`.
2. **Write the content files.** Each review of the issue has its file, and the fight has its file, each with the cut mark `<!-- more -->`. Done when `src/content/reviews/<slug>.md` exists for each review and `src/content/vs/<a>-vs-<b>.md` exists for the fight.
3. **Add the issue to `src/data/issues.js`** with `look: '89'` and `published: true`. Add `hero` only when the owner supplied a painted cover. With no `hero`, the place of the cover in Press Start stays empty: that is right.
4. **Copy the skeleton** to `public/issues/NNN/index.html`. Start from the skeleton each time, not from the page of the last issue: an old-look page has another markup and its own style code, and a shipped new-look page holds the filled blocks and the tool lines of its own issue. Put your words in the place of each line in capitals. Keep every tag, class name and id: the style file and the gate read them. To add a part, copy its sample in the skeleton. These labels are not samples and stay as they are: the words in the stickers, `IN THIS ISSUE`, `ON THE SCREEN`, `YOB'S PICK` and `PARODY AD`. `THE NUMBER` and `NOTABLE MOVEMENTS` stay, or change to fit.
5. **Player Profiles and Boss Fight.** For each review: one `<article class="profile" data-slug="<slug>" data-kicker="…">` that holds Yob's second opinion, `<p class="yob-says">`, one or two sentences of opinion. For the fight: one empty `<article class="fight" data-slug="<a>-vs-<b>"></article>`. `data-kicker` is the label over the channel name: up to five words in capitals that say why the channel is in this issue, such as `NEW ★ TOP 50 #30`, `FIRST REVIEW` or `RE-REVIEW`. A rank in it is the rank in the table of this issue. Write no score and no verdict in it (no number out of 100, no tier word such as EXCELLENT): the tool prints them.
6. **Hold the lengths, the break rule and the picture rule** (below) while you write each section.
7. **Delete the notes.** Each `<!-- … -->` note of the skeleton goes. The two `ctrlwatch:cover` lines and the `<!-- GoatCounter analytics -->` line stay.
8. **Run `npm run ship:issue`.** It fills the blocks, adds the links and runs the gate.
9. **Repair what the gate reports, then run it again.** A fault line names its check (L1 to L10), the section and the first words of the text. Done when the run prints `✔ verify-pipeline: all checks passed.`, its new-look line counts this issue, and `npm run build` and `npm test` pass. The run ends with a checklist for the person who ships; those two commands are on it.

## A tool block is a copy, made once

`inject:look` writes each review block and the fight block between two marks (`<!-- ctrlwatch:profile:start -->` to `<!-- ctrlwatch:profile:end -->`). A block is a snapshot of the issue as it shipped: a later run leaves it as it is, so a new score next year does not rewrite an old issue.

- To change the text of a block, change its content file above the cut mark. Then run `npm run inject:look -- --refresh=NNN` and `npm run verify`.
- The fact pass works the same way: after a change to a review file or the fight file of this issue, run `--refresh=NNN` before the pull request.
- After the issue is merged, a fact fix goes through `node scripts/apply-replacements.mjs`: one entry for the content file and one for the issue file, with the same sentence.

## Lengths

A length counts the running text of a part: its paragraphs. A word is what stands between two spaces. A headline, a tag, a meta line, a label, a box, a pull quote and a kill shot are not counted. The one exception is a parody ad.

| Section | In the issue file |
|---|---|
| Press Start | 500 to 800 words, plus up to five "In this issue" tiles |
| Now Loading | 6 items, 120 to 190 words each |
| Time Capsule | 8 to 12 exchanges for each interview; an exchange is one line of C+W with its answer (skill `ctrlwatch-time-capsule`) |
| Player Profiles | Yob's second opinion only. The short review is the text above the cut mark of the review file: 200 to 270 words. |
| Boss Fight | nothing. The short fight is the text above the cut mark of the fight file: 200 to 270 words. |
| High Scores | the full table of 50 rows, then the notes: up to 150 words each |
| Hidden Levels | 250 to 320 words for each entry, with one pull quote in it |
| Cheat Codes | 800 to 1,500 words |
| Game Over | 5 trends. Each one: 160 to 190 words, then its kill shot (up to 60 words) |
| Yob's Save Point | 6 to 8 letters. A letter: up to 170 words. A reply: up to 320 words; its first one to three sentences are the big lines (`p.punch`). Yob's intro: one or two sentences. |
| Retro Ads | 3 to 5 ads. The whole ad is counted, with its name, features, small print and price: up to 240 words. |

The upper limits are the phone limit: with a longer review, entry, reply or ad, a reader on a phone scrolls more than about one and a half screens with no picture (owner decision D-050). The gate cannot measure a screen, so these numbers do that work. The gate accepts 120 to 320 words for a short review and a short fight.

## The break rule and the picture rule

The notes at the top of `<main>` in the skeleton hold both rules in full, with the place of each sign. In short:

- **The break rule, in every section:** after about 150 words of text comes a pull quote, a box, a picture or a subhead. The gate (L4) fails a run above 200 words. About 150 is the target and 200 is the limit: a Now Loading item, or the text of a Game Over trend, is one run. In an interview a speaker tag is not a break.
- **The picture rule,** in Press Start, Now Loading, Time Capsule, High Scores, Hidden Levels, Cheat Codes, Game Over and Yob's Save Point: after about 250 words of text comes a drawn sign, `<figure class="spot sign-NAME" aria-hidden="true"></figure>`. The gate (L10) fails a run above 350 words. Each parody ad has one sign before its text, and the gate fails an ad with no picture.
- **The 23 signs:** star, gear, book, column, flask, note, screen, play, camera, eye, robot, chat, mail, heart, cash, chart, clock, bolt, hammer, key, pad, warning, skull. Take the sign that fits the subject. A sign appears one time in a section (in Time Capsule: one time in an interview). A sign shows a thing: an interview frame shows the sign of its shelf.
- **The pictures are the magazine's own:** Player Cards, the painted cover, stickers, drawn signs, Yob, score graphics (owner decisions D-045 and D-051).

## The masthead and the tabs

Copy the masthead and the tab bar from the skeleton. Change four things: the issue number, the month and year, the theme line, and the burst. The burst shouts one number of this issue, such as the count of new reviews; delete it when the issue has no such number. The 11 tabs, their order and their ids are fixed.

## The ranking table

High Scores is a real table: `<table class="top50-table">` with the five columns Rank, Channel, Score, Genre, Move, and `<td class="rank">` in each row. The tools read it for the Top 50 list. Row classes: `top3` for ranks 1 to 3, `new-entry` for a new channel. Move classes: `mv-up`, `mv-down`, `mv-flat`, `mv-new`. The numbers come from skill `ctrlwatch-top50-updater`.

## Honest labels

- Each interview opens with the warning: `⚠ SATIRICAL / FICTIONAL — FULL NAME did not participate in this Q&amp;A.`
- Each parody ad carries `<p class="par">PARODY AD</p>`.
- A review block prints "Reviewed by: the C+W desk". The tool writes it. The desk is the magazine's one reviewer.
- The trust legend and the subscribe banner come from the tools: the footer of the skeleton is complete as it is.

## Checks before the pull request

- [ ] `npm run ship:issue` prints `✔ verify-pipeline: all checks passed.`, and the new-look line counts this issue. `npm run build` and `npm test` pass.
- [ ] Each length is inside its limit in the table above.
- [ ] The file holds no note of the skeleton and no sample line in capitals from the skeleton.
- [ ] If a review file or the fight file changed after the first `npm run ship:issue`: `npm run inject:look -- --refresh=NNN` ran after the last change.
- [ ] `git status` shows no change in `public/issues/` for an older issue. If `npm run covers` wrote a cover of an older issue again (`public/covers/`), that file stays out of the commit.

## Required SEO/AEO outputs

Every output from this skill MUST include the following metadata block alongside the content. Outputs missing this block are incomplete. This is how CTRL+WATCH content becomes canonical, citable, and discoverable in both classical search and AI engines.

### Canonical URL

Recommend the canonical URL path using the convention in the per-skill mapping below. Slug rules: kebab-case, no year, no issue number unless the asset is intrinsically per-issue (Top 50 archive snapshots, issue pages themselves).

### Title tag (≤60 chars including ` | CTRL+WATCH` suffix)

Magazine voice intact. No clickbait. The brand suffix counts toward the limit. Use the per-skill format below.

### Meta description (≤155 chars)

One sentence, magazine voice, reads naturally as a SERP snippet. Includes the central claim or verdict where one exists. Avoid emoji, all-caps, exclamation marks.

### Schema (JSON-LD)

Use the schema type specified in the per-skill mapping below. Include the JSON-LD block in the output, ready to drop into the page `<head>`. Always include `@context: "https://schema.org"`.

### Internal link targets (3–7 URLs)

List the canonical URLs this page should link to outbound:
- Pillar/hub page for the asset type
- 2–4 related canonical pages (similar channels, prior matchups, related rankings)
- Originating issue (if applicable)
- 1–2 concept pages from `/concepts/` if the content invokes a framework

### Canonical separation from issues

Issues at `/issues/[NNN]/` contain reviews, boss fights, and concept references but ARE NOT the canonical home of those assets. Each Player Profile, Boss Fight, and Concept Page has its own canonical URL. Within an issue, each section must link OUT to its standalone canonical URL, not to an in-issue anchor. The issue page's `rel="canonical"` points to itself only for the issue as a whole.

### Per-skill mapping

| Skill | URL pattern | Schema type | Title tag format |
|---|---|---|---|
| player-profile | `/reviews/[channel-slug]/` | `Review` + `aggregateRating` (5-axis score) + `Person` (creator) + `creativeWorkReviewed` (channel as CreativeWork) | `[Channel] Review — Score N/100 \| CTRL+WATCH` |
| boss-fight | `/vs/[channel-a]-vs-[channel-b]/` (alphabetical) | `Article` with `about` referencing both channels; optionally `ComparativeArticle` if rendered | `[Channel A] vs [Channel B] — Boss Fight \| CTRL+WATCH` |
| time-capsule | `/criticism/time-capsule/[figure-slug]/` | `Article` + `CreativeWork`. Do NOT use `Person` schema — content is fictional and attributing fictional quotes to real figures via Person schema misrepresents authorship | `[Figure] on YouTube — Time Capsule \| CTRL+WATCH` |
| top50-updater | Live: `/top50/` (canonical, always-current). Archived: `/top50/history/[issue]/` with `rel="canonical"` pointing to `/top50/` | `ItemList` with `ListItem` entries, each `item` linking to the canonical Player Profile URL | `Top 50 YouTube Channels — [Month Year] \| CTRL+WATCH` |
| html-generation (issue pages) | `/issues/[NNN]/` | `Article` (the issue as a whole) + `hasPart` referencing the canonical URL of each section | `Issue #[NNN] — [Issue Title] \| CTRL+WATCH` |

### Validation before publish

- Schema validates at https://validator.schema.org/
- Title and meta description within character limits
- All internal link targets resolve (no dead canonical URLs)
- For Player Profiles: aggregateRating values match the 5-axis scores in the body
- For Top 50: every ListItem.item URL points to a real canonical Player Profile (or is noted as forthcoming)
- For issue pages: every section that has a canonical home elsewhere links OUT to that canonical, not to an in-issue anchor

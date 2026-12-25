---
name: ctrlwatch-boss-fight
description: Generates Boss Fight head-to-head comparison sections for CTRL+WATCH magazine. Use this skill whenever writing, structuring, or scoring a Boss Fight — including matchup selection, Tale of the Tape setup, round-by-round breakdowns, close-call editorial overrides, and final declarations. Must be read before writing any Boss Fight content. If the user asks to write a Boss Fight, select a matchup, or declare a winner between two channels, read this skill first.
---

# CTRL+WATCH — Boss Fight Skill

## What a Boss Fight Is

Two channels. Same broad territory. One winner declared — no draws, no hedging.

The Boss Fight is not a tie-breaker or a ranking exercise. It's a question: *if you could only watch one of these channels forever, which one would it be and why?* The answer must be argued, not calculated.

Total length: **1,200–1,800 words** plus dual scorecard.

---

## The Fight File (issue #023 and later)

A fight is written one time, in `src/content/vs/<a>-vs-<b>.md`, with the two slugs in alphabetical order. The issue page and the fight page both read that file.

- **Frontmatter:** the fields of the `bossFights` schema in `src/content.config.ts`. `scoresA` and `scoresB` hold the dual scorecard; `winner` is `A` or `B`. Two fields are for the issue: `pullQuote` (the quote that the issue prints) and `nickA` / `nickB` (a short name for each corner, such as "THE FACTORY"; optional).
- **The short fight, above the cut mark:** the first 200 to 270 words of the body are a complete short fight: what is at stake, who wins, and the reason. Write two or three paragraphs of about equal length, each of 135 words or fewer. Paragraphs only: a heading, a list, a table or a quote comes after the mark.
- **The cut mark:** one line, `<!-- more -->`, after the short fight. It appears one time in the file.
- **The full fight, below the mark:** the Tale of the Tape, the five rounds, The Decision and the Post-Fight. With the short fight it runs 1,200 to 1,800 words.

The tool `inject:look` builds the fight block of the issue from this file: the two corners with their Player Cards, the round-by-round table from the scores, the short fight with the pull quote, and the winner. The title card and the scorecard of the issue come from the tool. The gate fails a short fight below 120 or above 320 words, and more than 200 words on one side of the quote.

---

## Continuity Check — Used Matchups

Never repeat a pairing. **Read the continuity tracker → "Boss Fight — Used Matchups"** before selecting any matchup. The tracker holds the complete, current list of used matchups, used channels, and pre-approved safe matchups. Do not rely on any inline list — the tracker is the source of truth and this skill must not duplicate it.

---

## Matchup Selection Criteria

A good Boss Fight requires:

1. **Same territory, different approach** — two channels doing recognisably similar things in different ways. Not two channels that happen to share a genre.
2. **Both channels have genuine merit** — Boss Fights are not punching bags. The loser should be someone worth losing to.
3. **A real argument to be made** — if the winner is obvious, the fight is boring. The best matchups are ones where the magazine could be wrong.
4. **Theme connection** — the matchup should illuminate something about the issue's theme, not just fill the section.

**Avoid:**
- Mismatched fights (a 90-scored channel vs a 70-scored channel — the result is predetermined)
- Matchups where one channel has dramatically more output (unfair comparison)
- Repeating a channel that has already been in a Boss Fight (check tracker)

---

## Structure

### 1. Title Card
```
⚔ BOSS FIGHT ⚔
[CHANNEL A] vs [CHANNEL B]
Category: [What They're Competing In — e.g., "History Comedy", "Music Theory"]
```

### 2. The Short Fight (2–3 paragraphs, above the cut mark)
This text is the whole fight in the issue, so it names the winner and the reason. Why does this matchup matter? What does it reveal about YouTube, the issue theme, or the genre? This is not just setup — it's the argument the fight will prove or disprove. Don't just say "both channels are great." Say what's at stake.

### 3. Tale of the Tape
Quick-reference stats comparison. Presented as a two-column table or visual layout.

```
┌────────────────────────────┬────────────────────────────┐
│       [CHANNEL A]          │       [CHANNEL B]          │
├────────────────────────────┼────────────────────────────┤
│ Est: [year]                │ Est: [year]                │
│ Subs: ~[X]M                │ Subs: ~[X]M                │
│ Output: [frequency]        │ Output: [frequency]        │
│ Format: [description]      │ Format: [description]      │
│ Best known for: [video]    │ Best known for: [video]    │
│ Weakness: [honest]         │ Weakness: [honest]         │
└────────────────────────────┴────────────────────────────┘
```

The "Weakness" field is mandatory. It prevents the Tale of the Tape from becoming a PR sheet.

### 4. Five Rounds
One round per scoring category. Each round: 150–250 words. Declare a round winner.

**Round structure:**
- How does Channel A approach this category?
- How does Channel B approach this category?
- Where they differ specifically
- Round verdict: [CHANNEL A WINS] / [CHANNEL B WINS] / [DRAW — allowed in rounds only]

**Category order:**
1. Content Quality
2. Consistency
3. Replay Value
4. Community
5. X-Factor

**X-Factor round is the most important.** It should be the longest and the most argued. The X-Factor round often decides the fight.

### 5. Dual Scorecard

```
┌─────────────────────────────────────────────────────────────────┐
│                FINAL SCORECARD                                  │
├──────────────────────┬──────────────┬──────────────────────────┤
│ Category             │ [CHANNEL A]  │ [CHANNEL B]              │
├──────────────────────┼──────────────┼──────────────────────────┤
│ Content Quality      │ XX           │ XX                       │
│ Consistency          │ XX           │ XX                       │
│ Replay Value         │ XX           │ XX                       │
│ Community            │ XX           │ XX                       │
│ X-Factor             │ XX           │ XX                       │
├──────────────────────┼──────────────┼──────────────────────────┤
│ OVERALL              │ XX           │ XX                       │
└──────────────────────┴──────────────┴──────────────────────────┘
```

### 6. The Decision (2–3 paragraphs)
Declare the winner. This is not a summary — it's the argument's conclusion. Why does this channel win, specifically? What does winning mean in this context? What does the loser do that the winner can't?

The Decision should acknowledge the loser's best quality genuinely, then explain why it isn't enough.

### 7. Post-Fight (1 paragraph)
Top 50 implications. Does either channel enter, move, or get displaced? Does the winner earn a re-evaluation? Brief, factual.

---

## Scoring Guidance for Boss Fights

Boss Fight scores are independent of but consistent with Player Profile scores. A channel scored in a Boss Fight:
- May have been reviewed before (use prior score as reference — don't contradict it without reason)
- May not have been reviewed before (Boss Fight is their first formal score)
- Scores entered in Boss Fights count as official channel scores for Top 50 purposes

**Score drift rule:** A Boss Fight score should not differ from a prior Player Profile score by more than 5 points without editorial justification noted in the Decision section.

---

## The Editorial Override

When scores are close (within 3–5 points overall), the winner is not automatically the higher scorer. The editor can declare a winner on qualitative grounds — but must argue the case explicitly.

**When override is appropriate:**
- The higher-scoring channel wins on metrics but the lower-scoring channel is more irreplaceable
- X-Factor is significantly better on one side despite other categories being even
- One channel's weakness is in a category that the issue theme specifically values

**Override language:**
> "On the scorecard, [Channel A] has it by [X] points. But Boss Fights aren't scored on points. [Channel B] does something that [Channel A] cannot: [specific claim]. That's why [Channel B] wins."

The override must be used sparingly. If every close fight gets overridden, the scoring system loses meaning.

---

## Tone Calibration

**Both channels must be respected.** The loser of a Boss Fight is still worth watching. This is not a negative review — it's a comparison.

**The loser should feel honoured to have lost here.**

Common tone failure: the losing channel's review in the fight reads like a takedown. Fix: reread the loser's round descriptions and make sure each one acknowledges genuine strength before finding the limits.

**Avoid:**
- "Channel A is clearly better" — if it's that clear, the fight is boring
- Deciding the winner before writing the rounds (let the rounds discover the answer)
- Pretending the result surprised you when it didn't
- Generic praise ("both channels are great examples of...") — be specific

---

## Boss Fight and the Top 50

After every Boss Fight, update the Top 50:
- Winner: enters or moves up if score justifies
- Loser: enters or holds position based on score
- Neither channel is penalised for losing — the fight establishes their score, not their worth

**Check the continuity tracker → "Top 50"** for current rankings before and after writing any Boss Fight. Read movement and prior Boss Fight entries from the tracker — do not rely on any figures inlined in this skill.

---

## Quality Check

Before finalising any Boss Fight:

- [ ] Matchup not used before (check continuity tracker)
- [ ] Neither channel reviewed in a previous Boss Fight (check tracker)
- [ ] The short fight argues a real thesis — not just setup
- [ ] Tale of the Tape includes honest weakness for both channels
- [ ] Five rounds completed — all categories covered
- [ ] At least one draw in the rounds (makes the fight feel real)
- [ ] X-Factor round is the longest and most argued
- [ ] Dual scorecard complete with all five categories
- [ ] The text above the cut mark is a complete short fight: 200 to 270 words, two or three paragraphs, paragraphs only; `pullQuote` is filled
- [ ] Winner declared — no hedging, no draws at overall level
- [ ] Editorial override (if used) argued explicitly
- [ ] Loser acknowledged genuinely — not as a consolation, as a real point
- [ ] Top 50 implications noted in Post-Fight section
- [ ] Scores consistent with any prior Player Profile scores for these channels

---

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

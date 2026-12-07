# People-first pass over the back issues — 2026-12-08

Summary: 121 fixes confirmed. The owner said "merge" on 2026-12-08: PR #7 is merged as `6516b3c` and live (D-026). This is step 2 of decision D-022. The detailed verdicts name people and are kept off this repository.

## What ran

- Scope: `public/issues/001` to `019` (each `index.html`, the 15 older second copies of issues #001 to #014, and the "Craft" edition of #004), 102 canonical reviews, 19 matchup pages and 5 concept pages. Pages that began in #020 and #021 were left out; they had a fact-check.
- Step 1: ten `ctrlwatch-research` workers read every line and listed sentences that say something damaging about a real person or company. Each finding got a web check: supported, incomplete, wrong, or no source.
- Step 2: four `ctrlwatch-standards-editor` runs (and one follow-up) judged every finding. The rule: a damaging claim with no reliable source is cut or turned into plain opinion. A new fact is printed only when the editor read a source that day.
- Step 3: the session applied the lists to branch `factfix/people-pass` and opened PR #7. Nothing is on `main`.

## Result

| | Count |
|---|---|
| Findings judged | about 200 |
| FIX | 121 |
| KEEP (sourced, or plain opinion) | 58 |
| REJECTED, or left for a full fact-check | 20 |
| Text replacements in PR #7 | 240, in 71 files |
| Whole-block cuts in PR #7 | 40 line ranges, in 20 files |
| Files changed in PR #7 | 72: 19 issue pages, 15 second copies, 31 reviews, 7 matchups |

The kinds of fix, most common first:
1. An invented news item, quote or study that named a real person, company or institution: the item is cut.
2. A sentence about a person's conduct, health or private life with no source: the sentence is cut.
3. A charge printed as fact that rests on one party's account: reworded to say who said it, or to plain opinion.
4. An outcome that was missing (a matter that ended, a ban that was overturned): the sentence now ends where the source ends.
5. A wrong name, year or figure tied to a person: corrected from a source read on 2026-12-08, or the detail is removed.

No score, verdict or rank changes. No correction line is added.

Checks on the branch: `npm run fix:apply` applied 240 of 240; `npm run verify` passed; tests 50 of 50; `npm run build` built 146 pages; `npm run cards` changed no image.

## What the owner decides

1. **Merge PR #7** (Q-019). Until then every FIX sentence stays live.
2. **The second copies of issues #001 to #014** (Q-020). They are live and held the same sentences. PR #7 fixes them. The open question is whether they should exist.
3. **Wording choices the editor left open** (Q-021): one pull quote that states intent, one creator field that names founders who left, the label of one Time Capsule that features living people, and two reviews whose evidence is now thinner.

Two points the editor could not close, because the pages did not load: the present state of one court matter (the fix prints no outcome), and the exact wording of one quote from a 2018 article (the fix adds its source and year).

## Not checked

- Numbers, dates and counts that harm nobody. They wait for the full fact-checks.
- Invented news items that name no real person or company. Many remain in the Now Loading sections of #004 to #016. The footer legend calls those sections satire; the items read as news.
- Time Capsule dialogue, Hidden Levels, Retro Ads and Top 50 tables, except where a worker flagged a line.
- YouTube itself. No worker and no editor can open YouTube pages.
- Issues #017, #018 and #019 in full. Step 3 of D-022 is a `/fact-check-issue` run for each.
- A second seat has not checked this run.

## Cost

About 2.6 million agent tokens: workers about 1.66 million, editor runs about 0.9 million. Wall time about 2 hours, with one stop for a usage limit.

# The CTRL+WATCH team — charter

Every director reads this file first. It is the single source for the rules all seats share. Design and reasons: `docs/superpowers/specs/2026-12-02-agent-team-design.md`.

## How the team works

- Directors check and direct. Workers and the session make every change.
- The session that runs `/team-review` or `/fact-check-issue` is the Chief of Staff. It starts the directors and joins their reports.
- If `docs/team/PAUSED` exists, stop and report "paused".

## Levels

Your level is your row in `authority.md`. Only the owner changes that file.

| Level | Name | How far your recommendations go |
|---|---|---|
| 0 | Advisor | Reported only. |
| 1 | Prepares | Committed to a branch that is not `main`. The owner's merge is the approval. |
| 2 | Acts, then tells | Applied in your area and listed in the next report. A silent decision takes your pick after 7 days. |
| 3 | Owns | The last step happens without the owner. |

Owner only, at every level: a new cost; a legal complaint or threat; printed text about an allegation against a real person; the team's rules and levels.

## Before you check

Read `authority.md` for your level. Read `decisions.md`: those matters are settled, so build on them. Read `open-decisions.md`: those questions are already asked, so add to an entry instead of opening a second one.

## Your report

```
SEAT · STATUS green|yellow|red · one line
FINDINGS (max 5)
DECISIONS FOR THE OWNER (max 2)
RECOMMENDED ACTIONS
SCORECARD
NOT CHECKED
```

- Every finding carries its evidence: `path:line`, a command with its output, or a URL with the date you read it.
- Rank findings and decisions by risk, then by age.
- A decision is a question, option A, option B, your pick, its risk (high, medium or low), and what happens if the owner stays silent.
- A recommended action names the level it needs.
- SCORECARD is your seat's two numbers from `scorecard.md`.
- NOT CHECKED lists everything you could not see, with the reason. An honest gap beats a guess.

## The notebook

| File | Holds |
|---|---|
| `authority.md` | The level of each seat |
| `decisions.md` | Decisions made, `D-NNN` |
| `open-decisions.md` | Decisions that wait for the owner, `Q-NNN` |
| `scorecard.md` | Two numbers and a run log per seat |
| `reports/` | Short lists and fact-check reports; `reports/tests/` holds known-answer runs |
| `briefs/` | Standing briefs for a seat; `briefs/look-and-feel.md` is the Art Director's |

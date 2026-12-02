# CTRL+WATCH Director Team — Design

**Date:** 2026-12-02
**Status:** Design approved section by section by the owner on 2026-12-02. Not built. Not committed.
**Next step:** an implementation plan (one plan per build step in section 13).

---

## 1. Goal

Give CTRL+WATCH a team of director agents that oversees every area of the project, so that the owner stops being the single point where work waits.

- **Now:** directors advise and check. The owner still makes every merge.
- **End goal (owner's words, 2026-12-02):** "completely hand over ops to a team eventually". The design reaches that through a ladder (section 6), one seat at a time, on evidence.

Working assumption, not yet confirmed by the owner: the six-month goal of the magazine is **real readers**, not a craft project that only runs itself. It is listed as an open decision (section 8, Q-007).

## 2. Why (evidence from 2026-12-02)

| Problem | Evidence |
|---|---|
| Nobody checks robot facts unless the owner starts a session | #020 was merged 55 minutes after the robot opened the PR; no fact-check on record. #021 had about 40 fact errors, one a false statement about a lawsuit against a living person. |
| Work stops when the owner is busy | PR #3 (#021) waited from 2026-11-01 to 2026-12-02. November had no issue. |
| Nobody reads the numbers | Last Search Console reading: 2026-07-03. Marketing "Visits at 48h" tables are empty. `GOATCOUNTER_TOKEN` is not set. |
| The robot makes the owner's decisions | #021 wrote "taxonomy frozen, no Type 9 ever" into the tracker as BINDING. |
| Owner decisions pile up | exurb1a's #21 seat (since #020), Savage/Tested eligibility, the taxonomy freeze. |
| Nobody owns look and feel | The owner's reference is C+VG #89 (March 1989): bright paper, picture-led, sticker logos, short text. Issue #021 is a dark, text-only page with 0 images. Issues #020 and #021 open scrolled 428 px past the masthead. |

## 3. Decisions the owner already made

| Date | Decision |
|---|---|
| 2026-12-02 | Team design before the look-and-feel redesign. |
| 2026-12-02 | Option A: advisor directors plus one coordinator. Runs on demand. "A for now"; full handover later. |
| 2026-12-02 | The 8 seats in section 4. |
| 2026-12-02 | The model per seat in section 4. |
| 2026-12-02 | The ladder in section 6. |
| 2026-12-02 | The run rhythm in section 7, including the weekly alarm check. |
| 2026-12-02 | The build order and tests in sections 12 and 13. |

## 4. The team

Directors **check and direct**. Workers **do**. A director never writes magazine content and never edits files.

| Seat | Agent file | Owns | Model | Effort | First job |
|---|---|---|---|---|---|
| Chief of Staff | none — it is the `team-review` command run by the session | Runs the directors, joins their reports, keeps `docs/team/` | session model | — | Collect the open decisions (section 8 seed list) |
| Editor-in-Chief | `ctrlwatch-editor-in-chief.md` | What the magazine says: themes, lineup, voice, scores, the continuity tracker | opus | high | A pick for each open editorial decision |
| Standards Editor | `ctrlwatch-standards-editor.md` | Facts, legal risk, honest labels. May mark a PR "do not merge". | fable | high | Fact-check issue #020 |
| Art Director | `ctrlwatch-art-director.md` | Look and feel; brief = `docs/team/briefs/look-and-feel.md` | opus | high | A plan for the new look |
| Lead Architect | `ctrlwatch-lead-architect.md` | Code, build, pipeline, site health, robot reliability | opus | high | The 428 px scroll bug |
| Product Director | `ctrlwatch-product-director.md` | The reader's path, the roadmap, the numbers | opus | high | Get the numbers; judge grow / change / move the format |
| Chief Marketing Officer | `ctrlwatch-cmo.md` | Reach: outreach, search, newsletter, the YouTube channel question | sonnet | medium | Measure the last 4 outreach rounds |
| Ops Director | `ctrlwatch-ops-director.md` | The monthly clock: robots, waiting PRs, keys, costs, the mailbox | sonnet | medium | A calendar with alarms |

Rules:
- **The model follows the cost of a mistake.** A seat moves up or down a model when its record shows the need.
- **The Standards Editor is separate from the Editor-in-Chief.** The one who makes the issue must not be the one who checks it.
- **Directors never start other agents.** The session is the only orchestrator. This avoids nested agents.

## 5. Workers and robots (unchanged)

- Workers: `ctrlwatch-research` (sonnet), `ctrlwatch-writer` (opus), `ctrlwatch-frontend` (sonnet), `ctrlwatch-promoter` (sonnet).
- Robots: the issue robot (1st of the month, opens a PR) and the marketing robot (3rd of the month, sends outreach email by itself).
- A director's recommendation is carried out by a worker or by the session, never by the director.

## 6. The ladder

Each seat has a level. The level says how far its recommendations go without the owner.

| Level | Name | Meaning |
|---|---|---|
| 0 | Advisor | Its findings are reported. Nothing changes. |
| 1 | Prepares | The change is made in a safe place (a branch, a PR, a draft). The owner approves with one word. |
| 2 | Acts, then tells | The change is made in the seat's own area. It appears in the next short list. A silent decision takes the seat's pick after 7 days. |
| 3 | Owns | The last step (merge, send) happens with no word from the owner. One report a month. |

**Start levels:** every seat starts at 0, except Lead Architect and Standards Editor at 1 (their changes already go through a branch, tests and `npm run verify`). The issue robot stays at 1. The marketing robot stays at 2.

**What level 1 means in practice:** the change is committed to a branch that is not `main` — for the Standards Editor, the issue's own PR branch; for the Lead Architect, a new branch with a PR. No question is asked before that commit; the report lists it. The owner's one word is the merge. `main` is never changed at level 1.

**Going up:** 3 runs in a row with no serious miss, confirmed by a different seat, then one word from the owner.

| Seat | A serious miss is | Record is checked by |
|---|---|---|
| Standards Editor | A false claim about a real person or a wrong number goes live after its check | The session: 10 random claims of the live issue re-checked by `ctrlwatch-research` |
| Editor-in-Chief | A continuity repeat, or a robot-made binding decision, goes live | Standards Editor |
| Art Director | A change makes a page unreadable on a phone | Product Director |
| Lead Architect | A broken deploy, or a fix with no test | Ops Director |
| Product Director | A reported number that does not match its source | Chief Marketing Officer |
| Chief Marketing Officer | An outreach message with a false statement, or sent twice | Product Director |
| Ops Director | A missed alarm, or a false one | Lead Architect |

**Going down:** one serious miss moves the seat down one level at once.

**Order of handover:** Ops Director → Lead Architect → Standards Editor → Chief Marketing Officer → Editor-in-Chief, Art Director, Product Director → last, the merge that publishes an issue. Unattended publishing needs its own design when the seats reach it; it is not part of this build.

**Owner only, at every level:**
1. Money: any new cost.
2. Legal: any complaint or threat, and any printed text about an allegation against a real person.
3. The team's rules and levels (`docs/team/authority.md`).
4. The stop button.

**Enforcement:** the levels live in `docs/team/authority.md`; every agent file says "read your level first; never change this file". The stop button is a file: if `docs/team/PAUSED` exists, every team run stops at its first step and reports "paused". Before any seat reaches level 3, add a tool-level guard (a GitHub branch rule, if the plan allows it) so the level is not only an instruction.

## 7. How it runs

| Run | When | Started by | Output |
|---|---|---|---|
| **Team review** | On demand | The owner types `/team-review` | One short list in the terminal, saved to `docs/team/reports/YYYY-MM-DD.md` |
| **Issue fact-check** | Monthly, 1st, 3 hours after the issue robot (`0 9 1 * *` UTC) | Cloud routine; also on demand as `/fact-check-issue <PR>` | A report as a PR comment; fixes on the PR branch as the Standards Editor's level allows |
| **Alarm check** | Weekly, Monday (`0 6 * * 1` UTC) | Cloud routine | Email to the owner only when something is stuck |

In a scheduled run, the routine's own session is the orchestrator: it reads the seat's agent file, starts the seat (and, for the fact-check, the research workers), and writes the report.

**Team review steps:** (1) stop if `PAUSED` exists; (2) take fresh screenshots of the home page and the newest issue for the Art Director; (3) start the 7 directors in parallel, each with its agent file and the `docs/team/` files; (4) join the reports; (5) move every decision into `open-decisions.md`; (6) print the short list.

**Issue fact-check steps:** the session starts three `ctrlwatch-research` workers by section (profiles and Boss Fight; news, Hidden Levels and Game Over; essays, Time Capsule intros and letters). The Standards Editor then judges their reports and re-checks every claim about a real person against a primary source.

**Alarm conditions:** an issue PR open more than 5 days; no issue PR by the 2nd of the month; no marketing pack 3 days after a merge; an open decision older than 14 days; no Search Console reading in `docs/SEO_SCOREBOARD.md` for 30 days.

**The short list:**

```
TEAM REPORT YYYY-MM-DD
DONE WITHOUT YOU (n)      one line each
NEEDS YOU (max 5)         question · A · B · pick · what happens if you do not answer
NUMBERS (max 5 lines)
ALARMS
NOT CHECKED               what the team could not see, and why
```

- At most 5 decisions, ranked by risk and age. The rest stay in `open-decisions.md`; nothing is dropped.
- Level 0 and 1: a silent decision waits and is asked again in 5 days. Level 2 and up: the pick happens after 7 days.

## 8. The team's files (`docs/team/`)

| File | Content | Who writes |
|---|---|---|
| `README.md` | The charter: the rules every seat shares (levels, report format, what to read first). Single source of truth; agent files point to it. | Written once at build; owner changes it |
| `authority.md` | Table: seat, level, date of last change, reason | Owner only |
| `decisions.md` | Entries `D-NNN`: date, decision, decided by, source | Chief of Staff, after the owner answers |
| `open-decisions.md` | Entries `Q-NNN`: opened, seat, risk (high / medium / low), question, option A, option B, pick, if silent, ask again on | Chief of Staff |
| `scorecard.md` | Per seat: its 2 numbers (section 11) and a run log (date, clean or miss, checked by) | Chief of Staff |
| `reports/YYYY-MM-DD.md` | Each short list | Chief of Staff |
| `briefs/look-and-feel.md` | Notes on C+VG #89 and the gap to today's site. The PDF stays outside the repo. | Written once at build |
| `PAUSED` | Present = the team is paused | Owner |

**Saving the notes:** changes under `docs/team/` are the team's memory. The Chief of Staff commits them to `main` and pushes, at any level, in a commit that holds nothing else (message prefix `team:`, with `[skip netlify]`). Scheduled runs read them from `main`.

**Seed for `open-decisions.md`:** Q-001 merge PR #3 · Q-002 keep or cut "no Type 9, ever" · Q-003 keep or cut the printed line "our subscriber count is three" · Q-004 exurb1a's #21 seat · Q-005 is Adam Savage / Tested eligible for coverage, and does Savage vs Furze return to the safe list · Q-006 confirm the Turn Wright "Farewell My Friends" upload · Q-007 confirm the goal "real readers" · Q-008 ship or drop the sister YouTube channel · Q-009 provide `GOATCOUNTER_TOKEN`, a Search Console reading and a Buttondown key.

**Seed for `decisions.md`:** the table in section 3, plus: Hidden Levels real from #017 (2026-07-03); robots are review-first, the owner merges (2026-08-28); the marketing robot sends email by itself (2026-09-24); the About page disclosure wording (2026-09-24).

## 9. Agent file template

Every director file has the same header. The 6 parts below are split to keep one source of truth: parts 2, 4, 5 and 6 are the same for every seat, so they live once in `docs/team/README.md`; each agent file carries parts 1 and 3, its own definition of a serious miss, and a pointer to the charter.

Header: `name`, `description`, `tools`, `model`, `effort`.

| Seat | Tools |
|---|---|
| Editor-in-Chief | Read, Grep, Glob |
| Standards Editor | Read, Grep, Glob, WebSearch, WebFetch |
| Art Director | Read, Grep, Glob |
| Lead Architect | Read, Grep, Glob, Bash |
| Product Director | Read, Grep, Glob, Bash, WebFetch |
| Chief Marketing Officer | Read, Grep, Glob, WebSearch, WebFetch |
| Ops Director | Read, Grep, Glob, Bash |

No director has Write or Edit. Seats with Bash use it for read-only commands (`git log`, `gh pr list`, `npm run verify`, `npm test`, `npm run promote:status`); the file says so.

The 6 parts:
1. **What you own** — the area and its files.
2. **What you read first** — `docs/team/authority.md`, `decisions.md`, `open-decisions.md`, then the seat's own sources.
3. **What you check** — a fixed list for the seat.
4. **Your report** — the format below.
5. **Your level** — what may happen at each level in this seat's area.
6. **What you never do** — edit files, start agents, decide an owner-only matter, state a fact with no evidence.

Report format (the same for every seat, so the reports can be joined):

```
SEAT · STATUS green|yellow|red · one line
FINDINGS (max 5)            each with evidence: a path, a command and its output, or a URL
DECISIONS FOR THE OWNER (max 2)   question · A · B · pick · if silent
RECOMMENDED ACTIONS         each marked with the level it needs
SCORECARD                   the seat's 2 numbers
NOT CHECKED                 what could not be checked, and why
```

## 10. The new robot rule

Added to both robot prompts and to `CLAUDE.md`:

> You must not create a binding or standing editorial decision. If the issue needs one, write the question to `docs/team/open-decisions.md` with two options and your pick, and write the issue so that it works with either answer. Read `docs/team/decisions.md` before you plan; do not decide again what is decided there. Do not print any statement about an allegation or lawsuit against a real person.

## 11. Scorecard numbers

| Seat | Number 1 | Number 2 |
|---|---|---|
| Standards Editor | Serious errors found before publish | Serious errors found after publish |
| Editor-in-Chief | Open editorial decisions | Age of the oldest |
| Art Director | Pages that match the 1989 checklist | Pages that do not |
| Lead Architect | `npm run verify` green (yes/no) | Open bugs |
| Product Director | Newsletter subscribers | Clicks from search (28 days) |
| Chief Marketing Officer | Visits from outreach | Replies |
| Ops Director | Issue on time (yes/no) | Age of the oldest waiting PR |

## 12. Tests (known-answer)

A seat is not ready until it passes its test.

| Seat | Input | It must report |
|---|---|---|
| Standards Editor | Issue #021 at commit `ba6b68f` (before the fixes) | The "no resolution" lawsuit claim is false; at least 3 of: Rober 70M, Marble Machine "two years", atomic14 27K, Coconuts 2021 |
| Lead Architect | The repo at `main` | Issues #020/#021 open at `#press-start`, scrolled past the masthead |
| Ops Director | `gh pr list` history | PR #3 waited a month; November had no issue |
| Product Director | `docs/SEO_SCOREBOARD.md`, `marketing/` | No reading since 2026-07-03; the result tables are empty; the keys are missing |
| Chief Marketing Officer | `marketing/issue-017…020-distribution.md` | Outreach was sent; no result was measured |
| Editor-in-Chief | The tracker on branch `issue-021` | The robot-made "taxonomy frozen" decision; the open exurb1a and Savage items |
| Art Director | Screenshots of #021 and `briefs/look-and-feel.md` | 0 images; one text column; dark page versus the bright reference |
| Team review | All of the above | A short list with 5 decisions or fewer that includes Q-001, Q-002 and Q-005 |

## 13. Build order

Each step is useful alone and gets its own implementation plan.

| Step | Build | Then run |
|---|---|---|
| 1 | `docs/team/` with seeds; Standards Editor; Ops Director; `/team-review`; `/fact-check-issue` | Their tests; the fact-check of #020; the first short list |
| 2 | Editor-in-Chief, Art Director (with its brief), Lead Architect, Product Director, Chief Marketing Officer | Their tests; the first full team review; each first job |
| 3 | The monthly fact-check routine; the weekly alarm routine; the robot rule in both prompts and `CLAUDE.md` | A cloud dry run on PR #3's old commit |

## 14. Risks and how each is handled

| Risk | Handling |
|---|---|
| The cloud sandbox cannot open the pages a fact-check needs (it cannot open YouTube or ctrl-watch.xyz today) | Step 3 tests it on a known case. If it fails, the fact-check runs locally and the weekly alarm says "issue PR not fact-checked". |
| A full team review costs about 0.5–1 million tokens (estimate from today's agents, about 100,000 tokens each) | On demand only. The scheduled runs are one seat each. |
| Levels are enforced only by instruction | Acceptable at levels 0–1. A tool-level guard is required before any level 3. |
| Product and CMO cannot count without keys | Q-009. Until then they report "NOT CHECKED: no key". |
| Project commands may not be detected in `.claude/skill/` (this repo's singular folder) | The two commands go in `.claude/commands/`, the pattern that already works in the owner's `geopol-assess` project. Step 1 confirms they appear in the `/` list. |
| The `fable` model name may not be accepted in an agent file header | Step 1 confirms it with the Standards Editor's test; the fallback is `opus` at high effort with the session re-checking every claim about a real person. |
| More agents produce more text for a tired owner | One voice only: the short list, 5 decisions at most. |

## 15. Not in this design

- The look-and-feel redesign. It is the Art Director's first job and gets its own design.
- Unattended publishing (level 3 for the merge).
- Changes to scoring, sections or the issue robot's writing process.
- New analytics tools.

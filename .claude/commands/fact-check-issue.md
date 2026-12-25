---
description: Fact-check a CTRL+WATCH issue. Research workers find the errors, the Standards Editor judges them, and the fixes go to a branch.
argument-hint: "pr:<number> | issue:<NNN> | commit:<sha>:<NNN>  [report-only]"
---

You are the Chief of Staff, and you run a fact-check. Target: $ARGUMENTS

If `docs/team/PAUSED` exists, say "paused" and stop.

## 1. Make a working copy

| Target | Branch for the working copy | Fixes |
|---|---|---|
| `pr:<N>` | the PR's head branch (`gh pr view <N> --json headRefName,number,url`) | commit to that branch |
| `issue:<NNN>` (live on `main`) | a new branch `factfix/issue-<NNN>` from `origin/main` | commit, then open a PR |
| `commit:<sha>:<NNN>` | detached at `<sha>` | none: this target is always report-only |

Put the working copy outside the repo, in your scratchpad: `git worktree add <scratchpad>/factcheck-<NNN> <branch or sha>`. Link the packages, and keep the link out of every commit: `ln -sfn "$(git rev-parse --show-toplevel)/node_modules" <worktree>/node_modules`.

The files in scope are `public/issues/<NNN>/index.html`, each `src/content/reviews/*.md` and `src/content/vs/*.md` whose `originatingIssue` is `"#<NNN>"`, and this issue's entries in `docs/continuity/CTRLWATCH_Continuity_Tracker.md`. Get the line number of each section in the issue page with `/usr/bin/grep -n -o 'id="[a-z-]*"' <page>`.

## 2. Start three research workers

Start three `ctrlwatch-research` agents in one message, so they run in parallel:

- **A:** Player Profiles, Boss Fight, and the review and matchup files.
- **B:** Now Loading, Hidden Levels, Game Over.
- **C:** Press Start, Cheat Codes, the Time Capsule intros, Yob's Save Point.

Give each one the absolute paths, its line ranges, today's date, and this brief:

> Fact-check task, read-only. The text was drafted by a robot that cannot open YouTube, so it invents specifics: numbers, ranks, dates, quotes, who holds which job. List every checkable real-world claim in your sections. Verify each one on the web. Then do a staleness pass: what changed up to today that makes a printed statement wrong? Opinions and scores are outside your task. Fictional dialogue is outside your task; its intros and real biographical facts are inside it.
> Report: (1) FALSE or OUTDATED — file, line, the exact printed text, what is true, the source URL, and the smallest replacement that keeps the voice. (2) UNVERIFIABLE — the same, plus "soften" or "cut". (3) The count of claims you found TRUE, with the most important ones and their sources. (4) For Hidden Levels, a table: channel, exists, best subscriber count with source and date, under 200K, active this year. (5) Every page that did not load.
> Pages that load when YouTube and Social Blade do not: vidIQ, SponsorRadar, SocialCounts, CourtListener, Wikipedia.

## 3. Get the verdicts

Give all three reports and the file paths to one `ctrlwatch-standards-editor` agent, in "fact-check" mode. It returns its report and a JSON list of replacements.

## 4. Write the report

Save the Standards Editor's report, with a summary line on top (errors confirmed, red flags, owner decisions).
- `commit:` target: `docs/team/reports/tests/factcheck-<NNN>-<sha7>.md`
- other targets: `docs/team/reports/factcheck-<NNN>-<YYYY-MM-DD>.md`

Save it in the main checkout, not in the working copy. With `report-only` or a `commit:` target, go to step 7 now.

## 5. Apply the fixes

The Standards Editor is at level 1 or higher in `docs/team/authority.md`: its fixes go to the branch without a question. At level 0, stop after step 4 and ask the owner.

1. Save the JSON list as `<scratchpad>/fixes-<NNN>.json`.
2. `npm run fix:apply -- <scratchpad>/fixes-<NNN>.json --root <worktree> --dry`, then the same command without `--dry`. On a mismatch, read the printed text again, correct the entry, and run it again. Nothing is written until every entry matches.
3. A new-look issue (`look: '89'` in `src/data/issues.js`) that is not merged yet: if a fix changed a review file or a fight file, run `npm run inject:look -- --refresh=<NNN>` in the working copy. The review blocks and the fight block of the issue page are copies of those files, and this run makes them again. For a new-look issue that is merged, the list has one entry for the content file and one for the issue file, and `--refresh` is not run.
4. If the tracker changed and `public/issues/<NNN>/CTRLWATCH_Continuity_Tracker_VERIFIED_Post<NNN>.md` was a byte copy of it before your change (`cmp`), copy the tracker over it again. That snapshot is public. Only issues #014 to #021 have one; never create one (D-039).
5. In the working copy: `npm run build:creators && npm run build:search`. If the only change in `src/data/creators.json` or `public/search-index.json` is the `generatedAt` line, restore that file with `git checkout -- <file>`.
6. In the working copy: `npm run verify && npm test && npm run build`. All three must pass. If one fails, stop, keep the working copy, and report the failure with its output.

## 6. Commit, push, report on the PR

1. `git status --short` in the working copy. Stage each changed file by name. `node_modules` stays untracked.
2. Commit with the message `fix(issue-<NNN>): correct fact-check errors`, a body that lists the fixes by section, and the co-author line.
3. Push the branch. For an `issue:` target, open a PR with `gh pr create`.
4. Post the report as a PR comment with `gh pr comment`. If a red flag is open, the first line of the comment is `DO NOT MERGE`.
5. Wait for the preview with `gh pr checks <N>`. Then confirm that the preview serves a fix: `curl -s <preview-url>/issues/<NNN>/ | /usr/bin/grep -c "<one corrected phrase>"` must be 1 or more.

## 7. Save the notes and tell the owner

1. Add a line to the Standards Editor's run log in `docs/team/scorecard.md`: the date, the issue, the counts. Add each decision for the owner to `docs/team/open-decisions.md` as the next `Q-NNN`, in the format of the entries there.
2. `npm run verify:team` must print `OK`.
3. Save the notes. On `main`: commit only the files under `docs/team/`, with the message `team: fact-check <NNN> [skip netlify]`, and push. On another branch: commit them to that branch and do not push.
4. Tell the owner: what you did, whether it worked, what they do now. Short sentences. At most 2 options and your pick.

The fact-check is complete when every worker finding has a verdict, every confirmed error is fixed or listed as an owner decision, the three checks are green, and the PR carries the report.

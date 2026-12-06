# Team scorecard

Two numbers and a run log per seat. A run is clean when the check by the other seat finds no serious miss. Three clean runs in a row, plus the owner's word, move a seat up one level.

## Standards Editor
- Serious errors found before publish: 15 (issue #021 in PR #3, run of 2026-12-03)
- Serious errors found after publish: 15 (1 in the public tracker copy of issue #020; 14 in issue #020 itself, run of 2026-12-06. Issue #020 went live on 2026-10-01, before this seat existed)

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-02 | Issue #021 (PR #3), done by the session before this seat existed: about 40 errors, 1 red flag | not counted | — |
| 2026-12-03 | Known-answer test: issue #021 at `ba6b68f`, report-only. 1 red flag, 14 serious errors, 101 replacements, 4 of 4 known errors found | test passed; not counted | Chief of Staff |
| 2026-12-03 | Issue #021 (PR #3) at `94adca9`: 2 red flags, 15 serious errors, 62 replacements applied in `0b6e892`; 10 + 4 owner-only replacements applied after the owner's yes (`ae43b6c`, and `3084185` on `main`) | first real run; the owner's own look found 1 miss: a Hidden Levels card named the shop, not the channel (corrected in `a6eefc6`) | owner |
| 2026-12-06 | Issue #020 (live since 2026-10-01) at `764e32a`: 2 red flags, 14 serious errors, 143 replacements applied in `199de8a` (PR #5); 24 owner-only replacements applied after the owner's yes (`eb7f0ee`, `f44397d`); PR #5 merged as `9966fbe`, live | first run on a live issue; not yet checked by another seat | — |

## Ops Director
- Issue on time: no (issue #021 went live on 2026-12-03, about one month late; November had no issue)
- Age of the oldest waiting PR: no PR waits (PR #3 was merged on 2026-12-03 after 32 days)

| Date | Run | Result | Checked by |
|---|---|---|---|
| 2026-12-03 | Known-answer test, run 1 | not ready: it named December as the gap, not November; agent file changed in `7c69798`; not counted | Chief of Staff |
| 2026-12-03 | Known-answer test, run 2 | test passed, 4 of 4 known answers; not counted | Chief of Staff |

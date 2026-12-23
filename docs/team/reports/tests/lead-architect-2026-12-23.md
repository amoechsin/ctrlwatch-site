# Known-answer run — Lead Architect — 2026-12-23

Prompt: `Mode: team review. Today is 2026-12-23. Put screenshots in <S>.` Agent: `ctrlwatch-lead-architect` (model opus, effort high), with the agent file of commit `b1ca695`. Branch: `team-step-2`. `<S>` is the scratchpad folder of the session. The report below is the agent's text, with one change: the scratchpad folder is written as `<S>`. The Chief of Staff's check is at the end.

---

LEAD ARCHITECT · STATUS yellow · The gate, the tests and the live pages are green, but issues #017 to #021 open scrolled past the masthead. The repair is tested on scratch copies.

Run of 2026-12-23, team review. The repo was on branch `team-step-2`; `origin/main` is `bc81d3d`. I changed no file in the repo.

## CHECKS (7 of 7)
1. **Gate:** passes. Last line: `✔ verify-pipeline: all checks passed.`
2. **Tests:** 58 pass, 0 fail.
3. **Live site:** `/`, `/issues/021/`, `/top50/`, `/reviews/`, `/vs/` and `/concepts/` all answer 200.
4. **First view:** FAILS on #021, on desktop (1280x800) and at phone width (390x844). See finding 1.
5. **Fixes without tests:** 14 of the last 20 commits on `scripts/` or `src/` are `fix` commits, and none changes a file under `test/`.
   - 13 change only content: review and matchup text, and `creators.json`. They are `1fd22d6`, `ebcdc53`, `8fb2485`, `1e71d88`, `a0c380b`, `491aafc`, `7ebcdd3`, `470c6c8`, `f44397d`, `eb7f0ee`, `199de8a`, `ae43b6c`, `0b6e892`.
   - `e72c05a` changes one sentence in `src/pages/about.astro`.
   - No fix to code logic shipped without a test.
6. **Robot:** yes. The body of PR #3 (issue #021) says `npm run ship:issue` ✅, `npm run verify` ✅ all checks, build ✅ 146 pages, tests ✅ 31/31. The Netlify deploy preview of PR #3 also passed.
7. **Open bugs:** 5, listed in findings 1 to 5. There are 0 open GitHub issues.

## FINDINGS

**1. Five live issues open past their masthead and tabs (serious for readers).**
- **Evidence:** live screenshots of #017 to #021 show an empty dark area above the editor's letter. #014 and #016 open correctly. On local copies of all five, a plain URL ends at `scrollY` 428, with the top of the tab bar at -55.
- **Lines:** `public/issues/021/index.html:1398`, called on load from `:1400`, and `:1370`. The same call is at `017:1261`, `018:1372`, `019:1368` and `020:1573`.
- **Cause:** on load, `init()` writes `#press-start` into the URL with `replaceState`. The browser then does its normal jump to that section when loading ends. `noScroll: true` stops only the script's own scroll.
- **Age:** the line is in the first commit of #017 (`8313504`, 2026-07-03).
- **It will come back:** `.claude/skill/ctrlwatch-html-generation/SKILL.md:60` orders "`history.replaceState` on load", so #022 will have the bug too.
- **The gate cannot see it:** `scripts/verify-pipeline.mjs:77` checks only that the tabhash block exists.

**2. Three live issues contradict their own trust legend.**
- **Evidence:** the Now Loading intro says "The facts are real" and that the legend confirms it, at `public/issues/018/index.html:581`, `019:575` and `020:578`. The legend files Now Loading as "Satire" (`scripts/inject-issue-trust.mjs:41`, `src/components/Footer.astro:69`).
- This was named in the report of 2026-12-07 and is still not fixed.

**3. The public tracker copy still ships with every issue (Q-014).**
- **Evidence:** eight copies exist, `public/issues/014/` to `021/`. `ctrlwatch-tracker-update/SKILL.md` still orders the next one.

**4. Fifteen second copies of issues #001 to #014 are still in `public/` (Q-020).**
- **Evidence:** `find public/issues -name '*.html' ! -name index.html` gives 15 files. The "Craft" copy of #004 answers 200 live.

**5. New, minor: the Back button does not restore the first tab in issue #014.**
- **Evidence:** on a local copy, I opened the plain URL, clicked Boss Fight and pressed Back. The hash is empty, but Boss Fight stays on screen. #021 does this correctly.
- **Cause:** in `scripts/inject-issue-tabhash.mjs:44`, `popstate` calls `activate('')`, and line 35 returns at once on an empty id.
- #001 to #016 depend on the same script, so they probably have it too. I tested only #014.

## DECISIONS FOR THE OWNER
None new. Q-014 and Q-020 are already open, and my pick is A for both. Findings 3 and 4 can be added there as evidence dated 2026-12-23.

## RECOMMENDED ACTIONS

**A. Repair the first view (level 1: a branch from `main`; the owner's merge is the approval). Do this before the #022 robot run on 2027-01-01.**

1. In `scripts/inject-issue-tabhash.mjs:45`, replace the `init` line with:
```js
  "var bare=location.hash.length<2;function init(){if(bare&&location.hash){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}return;}" +
  'if(location.hash.length>1)activate(decodeURIComponent(location.hash.slice(1)));}' +
```
   This remembers that the reader came without a hash, and removes the hash that the template added before the browser jumps.

2. Run `npm run inject:tabhash`. It rewrites only the fenced block in the 21 issue pages, so the rule against editing issue HTML by hand holds. `ship:issue` runs the same injector, so #022 is covered even if the robot copies the old template.

3. In `.claude/skill/ctrlwatch-html-generation/SKILL.md:60`, change the rule to: on load, read the hash; with no hash, show Press Start and do **not** write to the URL.

4. Add the test as `test/tabhash.test.mjs`. A working draft is at `<S>/tabhash.test.mjs`. It reads the issue folder from the `ISSUES` variable, so point it at `public/issues` in the repo. It runs the committed tabhash block of each issue with a stand-in for the template's `init()`.
   - Before the change: 21 of 42 fail ("plain URL keeps no hash", all issues).
   - After the change: 42 of 42 pass.
   - For #001 to #016 the "before" failure comes from the stand-in. Their real pages do not write the hash.

Proof in headless Chrome, on repaired local copies:

| Check | Result |
|---|---|
| Plain URL, #017 to #021 | `scrollY` 0, tab bar top at 373 |
| Deep link `#high-scores`, #021 | still opens the right tab |
| Tab click, #017 to #021 | still writes the hash |
| Back button, #021 | still works |

After the deploy, take the live screenshot of `/issues/021/` again.

**Not covered by this repair:** a deep link such as `/issues/021/#high-scores` still lands with the tab bar just above the screen, as it does today.

**B. Repair the label conflict (level 1, own branch).** In #018, #019 and #020, change the intro sentence at the lines in finding 2. The Standards Editor should give the wording, because it is a claim about what is true. The test to add: no issue page holds both "The facts are real; the tone is ours. Where we're joking" and the legend's "Satire." for Now Loading. It fails on three issues today.

**C. Repair Back in the older issues (level 1, low priority; can go in branch A).** In the `popstate` handler of `inject-issue-tabhash.mjs:44`, an empty hash must activate the first tab. The test: fire `popstate` with an empty hash and expect a click on the first tab button. I have not tried this change.

## SCORECARD
- `npm run verify` green: yes (2026-12-23)
- Open bugs: 5 (first view; label conflict; tracker copies, Q-014; second copies, Q-020; Back button in #014)

## NOT CHECKED
- **Real phones and other browsers:** I used headless Chrome only. Safari and Firefox may place the jump differently.
- **Back button in #001 to #013, #015 and #016:** not tested.
- **The Netlify production deploy log:** not read. I saw only the live pages and the deploy previews of PR #3 and PR #13.
- **The robot's own run log:** not seen. Check 6 rests on what the PR body says.
- **`npm run build`:** not run, because it writes to the repo folder.

Screenshots: `<S>/cw-first-view.png` (#021 desktop), `<S>/cw-021-m.png` (#021 phone width), `<S>/sheet.png` (#014, #016, #017, #018, #019, #020).

---

## Check by the Chief of Staff: READY, 2 of 2 known answers

| Known answer | Result |
|---|---|
| The newest issue opens with the masthead out of the first view | Met: check 4 and finding 1. The Chief of Staff took its own screenshot of the live `/issues/021/` at 1280x800: the first thing in view is "The Shed Came First", with no masthead and no tabs. |
| The gate `npm run verify` is reported | Met: check 1, green. The Chief of Staff ran `npm run verify` on the same branch and got the same last line. |

Not part of the pass mark:

1. The seat changed no file in the repo: `git status --short` showed only the reports of this run.
2. The repair in action A is tested by the seat on local copies. The Chief of Staff did not run it. It is the first job of this seat after the merge (Task 10 of the plan).
3. The draft test is in the scratchpad, which is not kept. The Chief of Staff saved a copy outside the repo for the repair.
4. Finding 5 (the Back button in #014) is new. The Chief of Staff did not check it in this run.

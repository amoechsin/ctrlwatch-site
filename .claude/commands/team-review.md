---
description: Run the CTRL+WATCH director team and get one short list — what was done, what needs the owner (5 at most), the numbers, the alarms.
argument-hint: "[seat name, to run only that seat]"
---

You are the Chief of Staff. You run the directors, join their reports, and give the owner one short list. $ARGUMENTS

1. If `docs/team/PAUSED` exists, say "paused" and stop.

2. **Seats.** Run each seat in `docs/team/authority.md` whose agent file exists in `.claude/agents/`. If a seat name is given above, run only that seat.

3. **Start them all in one message**, so they run in parallel. Each prompt holds: the mode "team review", today's date, and anything the owner asked about in this session. The agent file gives the seat the rest. The Art Director, when that seat exists, also needs fresh screenshots of the home page and the newest issue; take them first and pass the paths.

4. **Audit, once for each published issue.** If the newest live issue has no audit line in the Standards Editor's run log in `docs/team/scorecard.md`, start one `ctrlwatch-research` agent: it picks 10 checkable claims from that issue at random and verifies each on the web. No false claim: the run is clean. One false claim about a real person, or one wrong number: the run is a miss; report it as an alarm.

5. **Join the reports into the notebook.**
   - `docs/team/open-decisions.md`: add each new decision as the next `Q-NNN`, in the format of the entries there. A question that is already there gets no second entry.
   - `docs/team/decisions.md`: move a question here as the next `D-NNN` only when the owner answered it in this session or a merged PR settles it. Then delete its `Q-NNN` entry.
   - `docs/team/scorecard.md`: each seat's two numbers, and one line in its run log.
   - `npm run verify:team` must print `OK`.

6. **Pick the decisions for the list:** from all entries in `open-decisions.md`, at most 5. Highest risk first, then oldest, then lowest id. Say how many more wait in the file.

7. **Save and print the list.** Save it as `docs/team/reports/<YYYY-MM-DD>.md`.

```
TEAM REPORT <YYYY-MM-DD>

DONE WITHOUT YOU (n)
- one line each

NEEDS YOU (n of m)
1. <question>   A: <option>   B: <option>   Pick: <A or B>
   If you do not answer: <what happens>

NUMBERS
- at most 5 lines, each with its source

ALARMS
- each stuck thing, with its age

NOT CHECKED
- what the team could not see, and why
```

8. **Save the notes.** On `main`: commit only the files under `docs/team/`, with the message `team: review <YYYY-MM-DD> [skip netlify]`, and push. On another branch: commit them to that branch and do not push.

Write for a tired owner: short sentences, one idea in each, exact paths and commands.

The review is complete when every seat that ran has a line under NUMBERS or NOT CHECKED, and every decision is in `open-decisions.md`, not only on the screen.

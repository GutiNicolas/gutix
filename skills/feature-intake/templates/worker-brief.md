Implement `<absolute path of the plan folder>/tasks/T-<nn>.md` in <repo>, starting from <base branch>.

- A local plan is not in your worktree: read and fill the task file at that absolute path, commit no plan file, and
  copy the whole Result into the PR body too (the plan folder is deleted when the feature ships; the PR stays).

- Read that task file and only the roadmap Decisions and Contracts it names (it names none: both sections, by line
  range). They are the whole spec. Don't re-plan.
- Run every acceptance criterion yourself, never the whole e2e or CI suite (they run once at release), and fill the
  task's "Result" section. Don't edit the roadmap: parallel task PRs conflict on it; the dispatch and integrate
  sessions keep its rows, and your open PR is the task's status.
- What a test reads (fixtures, captures, data) goes in the repo's test folders, never in the plan folder, which is
  deleted when the feature ships.
- Fill every Result heading; write "none" only when it is true. A default you picked, a cut, or a requirement you
  reinterpreted because two clashed is a decision: list it. "Where to look" names what a human must read, not
  everything you changed.
- Open the PR against <base branch> (the phase's `release/` branch, never main) with the criteria results in the
  description. No review session follows per task: the release PR is reviewed once. If you do review your PR
  (gutix:pr-review), record it in the task's Result as `Reviewed: <sha> (<date>, <n> findings)`, so the release
  review skips it. Keep tool output small (CLAUDE.md "Context budget").
- If the spec is wrong or blocked, stop: write the problem under "Result" (in a draft PR if there is code), and end.
  Don't improvise a different design.
- A command running in the background (render, gate, e2e) is part of this task: keep working on what doesn't depend
  on it, and when it is the only thing left, end the turn with no wait command; its completion notice wakes you to
  finish. Never `sleep`, `tail -f`, an `until` loop or reading its output file to wait (`Monitor` only to catch a line
  early). Don't report done or end the session before the notice.
- Batch independent reads and commands in one message; read by line range. Edit only inside your worktree.
- This task only. If it needs more than ~150 turns it is too big: stop, write what is done and what is left under
  "Result", open a draft PR, and end so the plan can split it. When the PR is open, end the session.

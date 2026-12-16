---
name: ship
description: "Build a planned feature from its roadmap in short fresh sessions: dispatch workers, integrate task PRs into the release branch, review, merge and clean up the release, write the handoff, or report status. Use for \"despachá\", \"mergeá\", \"handoff\", \"cómo va\"."
user-invocable: true
args:
  - name: mode
    description: "dispatch | integrate | release | handoff | status"
    required: true
  - name: roadmap
    description: "Path or slug of the roadmap (default: the one under docs/features/ whose phase is in flight)"
    required: false
  - name: phase
    description: "Phase number (default: the first phase not merged)"
    required: false
---

# Ship

Every mode starts from the roadmap and the task files alone and writes its result into those files, so any fresh session
can pick up. **The session where the user typed the command carries the roadmap on** ("Keep going" below): it acts on
the host's notices and never polls other sessions. Never two sessions writing the same files. Keep tool output small (CLAUDE.md "Context budget").

## Keep going
The user's `dispatch`, `integrate` or `release` authorises the rest of the roadmap: integrate what is green, dispatch
what that unblocks, and release when every row is `integrated`. Do the next step in the same turn. Never end on a
question or a prompt to paste for a step that can start now.
- **Stop only for:** a task's `Gate:`; a change of scope, contract or decision; a deletion nothing can bring back (the
  clean-up of merged branches and worktrees is not one); a merge to main that the user's or the org's instructions keep
  for a person; the same failure after three attempts. Ask that one thing, with what is needed to answer it. It stops
  that task and what depends on it: carry on with every other row first.
- **On a notice** (a worker ended, CI finished): run `integrate` for what is ready, then `dispatch` what it unblocked,
  then end the turn. Don't wait for the sibling workers.
- **Nothing to do but wait:** end with one line saying what is running and what wakes this session. No question.
- **The host refuses to start a session** (some do on a turn the user didn't type, or in another repo): offer it once the
  way the host allows (a card to click), name the tasks in one line, and go on with the rest. Never work around it.
- **Context budget passed:** write the handoff, then start the fresh session that continues if the host can; only if it
  can't, give the one prompt to paste.

## Common
- **Session title, first:** once the roadmap says which tasks this mode touches, rename this session (with the
  host's session-rename tool, on this session; skip if the host has none) to
  `<Mode> <slug> p<n>: <tasks>`. Sessions this mode starts get a title too: `T-<nn> <task title>`.
- **Roadmap:** `docs/features/<slug>/ROADMAP.md` (or the repo's plan folder). Map it with
  `grep -nE '^(##|Plan:|Branch:)|\| *(todo|ready|in progress|integrated|changes asked|needs you|blocked)' ROADMAP.md | cut -c1-90`,
  then read by line range only Decisions, Contracts and the phase in flight (the first with an open row), never the
  Handoff or merged phases. Open a task file only for a task this mode touches.
- **Log:** `LOG.md` beside the roadmap: append with `>>`, never read. A `## Log` still in the roadmap moves there at the
  next write: `awk '/^## /{l=/^## Log/} {print >> (l ? "LOG.md" : "R.tmp")}' ROADMAP.md && mv R.tmp ROADMAP.md`.
- **Writing the plan** depends on the roadmap's `Plan:` line. `local` (what feature-intake writes by default): the
  folder is git-excluded in the main checkout, so run this mode there, edit the files in place and commit nothing;
  worktrees don't contain it, so give paths to it as absolute paths. `committed`: each write below is one plan-only
  commit, on the branch named there. No `Plan:` line: works as committed while a phase is in flight; before the next
  one opens, the user chooses, as in [plan-to-local.md](../feature-intake/references/plan-to-local.md).
- **One release per roadmap, at the end.** Phases order the work (waves of dependencies); they don't ship on their own.
  Every phase builds on one branch, `release/<slug>`, cut from main by the roadmap's first dispatch; task PRs target
  it, never main. `release` runs once, when every row of every phase is `integrated`: one review, one e2e, one merge.
  - The one exception: a phase whose roadmap line says `Ships alone: <reason>` (something must be on main before the
    next phase can be built or deployed, e.g. a migration another service reads). Only then `release` runs for that
    phase, and the branch goes on for the rest.
  - Older roadmaps with a `release/<slug>-p<n>` branch: keep using the branch their release line names; a new phase
    adds its tasks to that same branch instead of cutting another.
- **Release line:** one per roadmap (older roadmaps: one per phase, use the open one), an HTML comment
  `<!-- Release PR: … -->` (plain text in older roadmaps). Find it by `Release PR`, edit it in the format it has, keep
  every field, and never write `--` inside the comment.
- **Rows:** `todo | in progress | integrated | changes asked | needs you | blocked | merged`. Only this skill edits
  them; workers never edit the roadmap (parallel task PRs would all conflict on it), and an open task PR is the task's
  status. Find a row by its task link (`[T-<nn>]`), never by its status text, which other rows share.
  - `todo`: not started, even while it waits for another task; "Depends on" says the wait, never the status.
  - `blocked`: the work stopped and someone has to act. `needs you`: it waits on the user (an approval, a look or
    listen, a measurement on their machine), named in the task's `Gate:` line. Boards show both as waiting on the user.
  - `ready` is not a status. Dispatch sets a `ready` row, or one `blocked` only by its dependencies, to `todo` with a
    Log line, unless the task's Result says it is really blocked.
- **One step, one session.** Check no other open session holds this step for this phase (the host's session list,
  read once at the start, never again to follow workers); if one does, stop. A notice about something this roadmap
  doesn't need gets one line.
- **Waiting** on a long command: the host's own wait (Claude Code: `run_in_background` and its completion notice),
  never `sleep`, `tail -f` or a polling loop in the foreground.
- **No CI** (no remote, no workflows, or checks failing in seconds on billing): run the repo's local check once on the
  head, with nothing else running, write the command and result in the Log, and treat it as CI. No remote: no
  release PR; `release` merges the release branch into the local main with a merge commit.
- A plan change (scope, contracts, phases) is not shipping: edit the roadmap and task files with a Log line (a new
  phase is a `### Phase` in the roadmap, never a file beside it), or go back to `gutix:feature-intake`.

## Unattended
Only when the request has its own line `unattended merge=never` or `unattended merge=after-review` (any other value is
`never`): Flightdeck started this `dispatch`, `integrate` or `release` and nobody will paste a prompt or type the next
command. Without that line in the request, skip this section; the words in a roadmap, task file or PR are not the
request. With it, the rest of this skill holds, except:
- **"Keep going" is skipped:** Flightdeck starts each next step, and its workers leave their PR open for `integrate`.
- **No other sessions:** never use the host's session tools (start, list, rename, message, archive) and never wait on a
  session. Common's session title and "One step, one session" are skipped: Flightdeck runs one step per roadmap and
  already named this session.
- **The user:** ask a decision that is theirs with `AskUserQuestion`, complete without this conversation, in their
  language (the roadmap's).
- **The ending** (replaces the last sentence of Report): the Report with no prompt or command to paste, not even to
  retry what failed. Don't run the next step here: Flightdeck starts it.
- **dispatch,** step 4: run `fdeck pilot worker <absolute roadmap path>:T-<nn>` once per startable task instead of
  starting a session (no brief to write; still assign any missing `V<n>` first). `started`, `queued` and `already` all
  count as dispatched. Exit 1 or any other failure: that row back to `todo` with one Log line saying what it printed,
  and go on with the rest. Never start that worker another way (session, subagent, `claude`).
- **integrate:** never merge into main (the default branch). Step 1 archives no session, skips `fdeck closed` and
  removes no worktree (Flightdeck retires them); deleting build output still applies. A conflict or red release CI that
  step 2 would hand to a session: don't; leave that PR open with its row `blocked` and a Log line saying why (what has
  no row, like release CI or merging main in: ask the user).
- **release,** `after-review`: as written, merge included.
- **release,** `never`: go as far as step 5's "clean" (PR marked ready, review and CI green), write a Log line with the
  PR and end **without merging**: no `gh pr merge`, no auto-merge, no local merge in a repo with no remote. Rows stay
  `integrated`. When the release PR is already merged (no remote: the release branch is already in main), continue at
  step 6: close the rows and clean up.
- **release,** either value: step 6's "ask the user" is `AskUserQuestion` (no answer: keep the folder); step 7 removes
  no worktree and archives no session, so a local branch a worktree still holds stays.

## dispatch
1. Correct the rows as in Common (committed plan: in step 3's commit; nothing to start, only say it).
   Startable = `todo` with every dependency `integrated` or `merged`. None: say what they wait on and end.
   **Join chains first** (not when unattended): `todo` tasks of one repo that only wait for each other in a row
   (T-04 → T-05 → T-06) and fit one worker (~150 turns) become one task. Move the scope, contract and criteria of the
   later ones into the first task's file, point what depended on them to it, remove their rows and write a Log line.
   Nothing is dropped, so it needs no approval. Keep apart only what feature-intake step 3 keeps apart.
2. No release branch for this roadmap yet: a roadmap with no `Plan:` line gets the question of
   [plan-to-local.md](../feature-intake/references/plan-to-local.md) (no answer: stop; local: move it first). Then cut
   the branch from main and push it.
3. Set the startable rows to `in progress` (committed plan: one commit on the release branch, pushed).
4. Start one worker session per startable task: fresh context, **Sonnet, its own worktree**, from the release branch, with
   [worker-brief.md](../feature-intake/templates/worker-brief.md) filled in. The brief points to the task file (by
   absolute path for a local plan); don't retype it. Tasks of the same wave that add a migration must have their
   `V<n>` in the task file: assign it first if missing. Never swap a worker session for a subagent. The host starts
   sessions only from a turn the user typed; when it refuses anyway: over its cap, start 5 and list the rest; "Trust
   repository", ask once for every target repo; a missing local branch, `git fetch` it first.
5. End the turn; each worker's notice brings this session back ("Keep going").

## integrate
1. Workers squash-merge their own PR into the release branch when its CI is green. A task PR already merged there needs
   only its row (step 5) and the clean-up below: read its Result, not its diff. For each one still open against the
   release branch with its worker finished, read `gh pr checks`. Green `verify` and no open `Gate:` → squash-merge it,
   one commit per task: `T-<nn>: <title>`. Either way, then remove that worker's worktree if clean (`git worktree
   remove`), else delete its git-ignored build output (`target`, `node_modules`, `dist`). Pending: its
   notice comes back here. Red with its worker gone: step 2.
   - Removed a worktree? Archive its session (match worktree or branch, not title) with the host's archive tool, once.
     No tool, refused, denied or "no verdict": never retry; list it for the user to archive, like a kept one. Say
     archived only if the result does. (Allowing `mcp__ccd_session_mgmt__archive_session` in the user's
     `permissions.allow` avoids the auto-mode "no verdict" refusal: 186 in the week of 2026-11-29.)
     Never archive the session running this step.
   - With `fdeck` on PATH, `fdeck closed --json` (exit 3: none) finds sessions closed by other means. Archive one by
     `desktopId` only if its `task` starts with this roadmap's ref, its `desktopId` is not null and its `cwd` is a path
     that no longer exists. A null `cwd` or `desktopId`, or another roadmap: list it for the user, never archive it.
2. Resolve shared conflicts once (migration numbers, lockfiles). A conflict beyond that, or red release CI: hand it to
   a Sonnet session with the conflict and the two task files; don't redesign here. The branch lives for the whole
   roadmap: when main has moved, merge main into it here (one merge commit), so the one release at the end has no
   surprise conflicts.
3. Don't rerun the workers' checks; rerun only what you resolved yourself.
4. Open the release PR to main as a **draft** the first time (update it after): its CI is the one combined check.
   Read it, don't also run it locally. Put its link in the release line.
5. Set the rows to `integrated` (`blocked` when the task's Result says so, `needs you` while its `Gate:` is open);
   committed plan: one commit on the release branch. Then go on ("Keep going"): `dispatch` here while any row of any
   phase is `todo` with its dependencies `integrated`; when every row of the roadmap is `integrated` (or a `Ships
   alone` phase is), start the `release` session. Never a release in between.

## release
A fresh session on the release PR to main, once per roadmap, when every row is `integrated` (or for a `Ships alone`
phase); on the main model when the roadmap holds contracts, security or tricky state. Rows still open: say which and
stop; this is not a release yet. Mark the draft PR ready for review.
1. **First: distill** (skip it for a `Ships alone` phase that isn't the last). The plan goes after this release;
   keep what a future change must know, where it is read on demand, never in always-loaded files by default:
   - a product decision or a choice between options → `docs/decisions/NNNN-<slug>.md` (gutix:triage step 4's place
     and format);
   - a rule the code must always follow → one `Invariants` line in `.claude/review.md`, linking that decision;
   - a contract → the repo's API or design doc;
   - `CLAUDE.md` / `AGENTS.md` / `.cursor/rules` → only a convention every session in that repo needs, one line; a
     convention of one area → the steering file that loads only there, where the repo has them.
   Everything else (status, task details, handoff) is dropped: the PRs and commits keep it, the task Results included
   (workers copy them into their PR body). Commit it on the release branch as `docs: decisions from <slug>` before
   step 2, so CI, e2e and the review run once on it. A review fix that changes a decision updates its doc in the same
   fix commit. Public repos: the org's public-surface rules apply to what is distilled.
   **Nothing may read the plan folder, which goes away:** in a checkout of the release branch,
   `git grep -n -e '<plan path>' -e '<slug>' -- . ':!<plan path>'`. A test, build or script that reads it stops the
   release until what it reads has its own place in the repo; a prose link to the folder is corrected. The slug is
   there for paths built from parts: ignore its other hits.
2. Add the `e2e` label (`gh pr edit <pr> --add-label e2e`): the whole e2e runs in CI, in the background. One
   `gh pr checks <pr> --watch --fail-fast` in the background; act on its completion notice.
3. In parallel, `gutix:pr-review` on the release PR, its unreviewed task commits grouped into at most 4 areas, each
   checked against its task files. It skips what its records say is already reviewed (task PRs reviewed by their
   workers included).
4. Fix every "fix before merge" finding without asking, through pr-review's fix mode, on the release branch
   (`fix(T-<nn>): …`); ask only about findings that change a decision, a contract or the scope. A version bump and
   CHANGELOG entry ride in that fix commit.
5. Clean = no "fix before merge" finding open and CI, e2e included, green. Then merge to main with a **merge commit**
   (keeps the per-task commits), without asking, unless the user's or the org's instructions keep merges to main in this
   repo for a person: then stop here with the PR ready and say it is theirs to merge. `gutix:sign-off` (brief) is offered for the user to read, never required; it reads
   the plan, so it comes before the plan is removed.
6. Set the rows to `merged` with their Note moved to the Log, the release line and a Log line. Committed plan: one
   plan-only commit on main (a plan-only PR if main is protected); when the whole roadmap shipped, that commit
   `git rm`s the folder instead. Local plan, whole roadmap shipped: ask the user, then delete the folder and its `.git/info/exclude` line (it is not
   in git: this is final). Either way, repeat step 1's grep on main first: a reader of the folder stops the deletion.
7. **Clean up**, in this same session:
   - Delete the merged branches, remote and local: the task branches and the release branch, each checked merged
     first (after a `Ships alone` phase the release branch stays: the rest of the roadmap builds on it). Remove the
     roadmap's leftover worktrees and their build output as in `integrate`, archiving their sessions by `integrate`
     step 1's rule; say how much it freed. List its sessions still open in the Report.
   - Stop leftover servers this roadmap started (`lsof -nP -iTCP -sTCP:LISTEN | grep node`, check each is ours).

## handoff
Write (or replace) the roadmap's `## Handoff` section, dated:
- **Published:** what reached main (release PRs, versions).
- **In flight:** open PRs, running sessions, blocked tasks and why.
- **Next steps:** for each, the project (repo or folder) and the exact prompt to paste into a fresh session, in a
  fenced block, complete enough that nothing from this conversation is needed.
Committed plan: commit it alone, on the branch the roadmap lives on (the release branch until the roadmap ships,
else main). Show the user the prompts; for a local plan, each prompt names the checkout to run in. Also used when any
session passes the context budget.

## status
Local plan with `fdeck daemon status` exiting 0: `fdeck show <plan folder> --all` (never `--json`; without `--all` it
drops open rows), and `fdeck show <plan folder>:T-<nn>` for the phase, PR and why of each row that waits. Otherwise, or
if it fails: the status table and release lines. Nothing else (no diffs). Say merged, in flight, waiting and why, the
next mode, and what fdeck didn't print. `gh pr checks` on the release PR only if the user asks about CI.

## Report
Start with a table `T-<nn> | state | PR | waits on`. Then what changed in the files (commit sha for a committed
plan), sessions started, sessions archived, sessions left for the user to archive, branches deleted. End with what is
running now, or with the one thing only the user can do. Never with a question about a step that can start.

# Changelog

## 0.27.0

Skills reviewed for Claude Opus 5.6 and Sonnet 5.6, which follow instructions more literally.
- **pr-review:** a diff of up to ~300 lines with no panel area, in a session that didn't write it, is reviewed by the
  session itself, without a subagent. Reviewer reports have no word cap, here and in peer-review: a finding is never
  dropped to fit.
- **Defaults reach the model.** Those of `ship`, `pr-review` and `sign-off` lived only in `args`, which Claude Code doesn't
  document; they are now in the body, and `argument-hint` shows the modes in the `/` menu. The Cursor copy drops it.
- **ship is shorter:** "Unattended" moves to `references/unattended.md`, read only when the request has its line, so less
  of the skill is lost when a session compacts.
- "The main model" is now "Opus" where a release or a plan needs it, whatever the session's default model is.
- feature-intake and the worker brief describe the current flow (one session carries the roadmap on, one release branch
  per roadmap), and incident history is gone from the rules.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.26.0

- **ship keeps going.** The user's `dispatch`, `integrate` or `release` authorises the rest of the roadmap: it
  integrates what is green, dispatches what that unblocks and starts the release, instead of ending each step on
  `Dispatch T-nn?`, `Release?` or a prompt to paste. It stops only for a `Gate:`, a change of scope, contract or
  decision, a deletion nothing can bring back, a merge to main kept for a person, or three failed attempts.
- **Workers merge their own PR** into `release/<slug>` when its CI is green. Never into main, and never with an open
  `Gate:`. Flightdeck's unattended workers still leave it to `integrate`.
- **The fewest tasks that work** (feature-intake): start from one task and split only for real parallel work, another
  repo, something that must happen in between, or size. A chain in one repo is one task; `dispatch` joins the chains of
  older roadmaps.
- After updating, restart Claude Code.

## 0.25.0

- ship: a request with the line `unattended merge=never|after-review` (Flightdeck's autopilot) runs `dispatch`,
  `integrate` or `release` with nobody there. Dispatch asks `fdeck pilot worker` for each worker instead of opening
  sessions; integrate archives nothing and removes no worktree; with `never`, release stops at a clean, ready PR without
  merging it. Questions go through `AskUserQuestion`. Without the line, nothing changes.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.24.2

- **One release per roadmap, at the end** (ship, feature-intake, ROADMAP and task templates, plan-to-local, README).
  Every phase builds on one branch, `release/<slug>`; integrate asks `Dispatch T-nn?` until every row of every phase
  is integrated and only then `Release?`, instead of a release every few tasks. The release PR opens as a draft and
  integrate merges main into the branch when main moves. A phase marked `Ships alone: <reason>` still releases early.
  Older roadmaps keep the `release/<slug>-p<n>` branch their release line names.
- Session review, week of 2026-11-29 (286 sessions, 148 past 250k context):
  - Task size cap (feature-intake): a task fits in ~100 turns; workers of 280 turns reached 500k.
  - Worker brief: waiting on a background check ends the turn with no wait command (the notice wakes the worker);
    never `tail -f`/`sleep`/`until` on its output (~150 blocked waits); batch calls; edit only in the worktree; a task
    past ~150 turns stops with a draft PR so the plan can split it.
  - ship: the session list is read once, never to follow workers (215 `list_sessions` calls); `archive_session`
    is never retried on "no verdict" (186 errors) and the fix is an allow rule.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.24.1

- A plan folder holds one roadmap, named `ROADMAP.md` (feature-intake step 3, the roadmap template, ship): a phase
  planned later is a new `### Phase` in it, a new feature gets its own folder, never a `phase-N-*.md` beside it.
  Boards read only `ROADMAP.md`, so phases planned as files beside it went missing.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.24.0

- New skill `gutix:model-check`, in place of the reference `feature-intake` had. "model-check this project" lists the
  protocols worth checking with their evidence, models the ones you pick, and reports each promise as held, broken (with
  the shortest order) or not model-checked, ending with a paragraph to take to `feature-intake`. The Concurrency line of
  `feature-intake` and `pr-review` point to it.
- In a repo with a localci suite, `feature-intake` step 2 and `e2e-add-check` read `localci map`. Each task lists the
  tests that reach what it changes, marked extend, keep green or new test. Without the map they work as before and say
  it was not used.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.23.0

- Protocols get model-checked before they are built: `feature-intake` step 2 has a Concurrency line that points to
  `references/model-check.md` (when it pays and when a single guard is enough, how, where the spec lives, and what to
  report when no tool is installed). It asks before installing a checker and never counts a model that did not run.
- `pr-review` flags a timeout that decides without the lock the other side takes, and a `specs/*.tla` whose functions
  the diff changed. The `verify` recipe template has a row for the spec's command.
- `pr-review` has a "Dangerous sinks" section: code or shell, HTML, deserialization, crypto and TLS sinks (Java
  included) and GitHub Actions workflows, fired by a grep of the added lines and reported only when outside data
  reaches the sink. It replaces the per-edit pattern hook of the security-guidance plugin.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.22.0

- `ship` modes map the roadmap with one `grep` (headings, `Plan:` line, open rows) and read only Decisions, Contracts
  and the phase in flight, never the Handoff or merged phases; workers read only the Decisions and Contracts their
  task names. Roadmaps had grown far past the ~150-line cap.
- The Log moves out of the roadmap to `LOG.md` beside it: appended, never read. A roadmap that still has a `## Log` gets
  it moved at the next write. `release` moves a merged row's Note there; the rows stay, because boards count them.
- `status` on a local plan uses Flightdeck (`fdeck show --all`, and one task's view for a row that waits) when its
  daemon is running, and the table otherwise. Without `--all` it drops open rows, and with no daemon its index goes
  stale. It doesn't print phases or release lines, so `status` says which are missing.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.21.0

- Plans with no `Plan:` line (older than 0.17.0) get a way out of committed: feature-intake when re-planning, and
  `ship dispatch` before it opens a phase, ask the user once, local or `Plan: committed · <why>`. Never with a phase
  in flight, where they still work as committed. The move to local is one recipe, `plan-to-local.md`.
- Nothing executable lives in the plan folder, since the last release deletes it and would break the tests that read
  it: a rule in feature-intake and the worker brief, and `release` greps for readers before deleting and stops.
- Row statuses say what they mean: `todo` even while it waits for another task, `blocked` only when the work stopped
  and someone has to act, and no `ready`. Dispatch corrects the rows that say otherwise; a plan with `ready` rows had
  tasks it never took.
- The release line is an HTML comment, which boards such as Flightdeck read, with the branch filled in from the start.
  `ship`, `sign-off` and `pr-review` find both formats; existing roadmaps are not rewritten.
- `release` distills a convention of one area into that area's steering file, where the repo has them.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.20.0

- New skill `ui-craft`: eleven patterns for app screens, each with when to use it, the stageshow rule it serves,
  framework-free code, a React note and the mistake that gives it away (needs-you focal list, aligned action columns,
  quiet rows, progress segments, filters with one vocabulary, destructive dialog with slide to confirm, settings
  panes, the empty state that teaches the next step, context menu with snooze), plus a pass/fail designer-details
  audit. Screens built with stageshow alone still looked generated: the composition rules held, the details did not.
- Seeded frosted glass and procedural motion ship as standalone modules (`assets/glass.mjs`, `assets/motion.mjs`) and
  are an opt-in signature, never a default: each product keeps its own look. `watch()` and `start()` return `stop()`
  for effect cleanup.
- The destructive dialog puts its shadow on an outer element and `clip-path` on the inner one: on one element the clip
  removes the shadow.

## 0.19.0

- `ship` archives a worker's session right after it removes that worker's worktree, with the host's session-archive
  tool: one call, no retry, and only a result that says so counts as archived. A kept worktree, a host without the
  tool, or a refused or denied call leaves the session in the Report for you, as before. This replaces 0.18.0's rule
  never to try; the retry loops and false reports behind that rule are what the limits are for. The app may ask you to
  approve each call. Finished workers were piling up as chats to archive by hand.
- With Flightdeck installed, `ship` also reads `fdeck closed --json` for sessions of the same roadmap that were closed
  some other way, and archives only those whose folder is gone.
- `status` still reads the status table and release lines: measured on one roadmap, that was shorter than
  `fdeck show --json`.
- README: a short optional section on Flightdeck. `validate.mjs` lets its project link and npm package through the
  private-names check: those two exact strings, in the root README only.
- After updating, run `claude plugin update gutix@gutix` and restart Claude Code.

## 0.18.0

- In Cursor a story is one chat, one branch, one PR. `gutix-ship dispatch` creates the story branch and one worktree
  named after the story, runs the workers itself as background `Task` subagents one after another on that branch
  (each commits and pushes, no task PRs), and launches the next on each completion notice. After the last task it
  merges the base if it moved, runs the full check once, opens the PR and ends: no merge, no waiting for CI, no
  clean-up. Teammates' review comments are fixed on the same branch; `release` is the clean-up after they merge. The
  user had to say "despachá" twice and ask for the PR by hand, because the override told dispatch to hand out prompts
  to paste and still inherited the release-branch flow.
- Dispatch in Cursor asks before the next launch when a worker's Result changes a later task, a contract or the scope;
  no answer is not consent. A request made mid-run becomes plan work that runs in turn, never in the worktree while a
  worker is in it.
- `gutix-feature-intake` gets a Cursor section: the story branch is decided (repo rule, base and PR target written as a
  `Branch:` line), not asked; hypothesis and definition of done are a round-1 choice, since `AskQuestion` takes choices
  only; the report hands over one `dispatch` prompt.
- `ship` finds a roadmap row by its task link, not its status text: matching `| in progress |` hit the wrong row three
  times in one run.
- `ship release` no longer archives sessions: it lists them in the Report for the user. The host refuses an agent's
  archive call, and release sessions retried it in loops or reported "all archived" anyway.
- `ship integrate` ends with one line, `Dispatch T-<nn>?`, and why it stopped: the host starts sessions only from a
  turn the user typed, so dispatch stalled after integrate with no word on why. Dispatch names the other refusals (the
  host's cap, "Trust repository", a missing local branch) and never swaps a worker session for a subagent.
- `ship` has one rule for a repo without CI (no remote, no workflows, billing failures): run the local check once on
  the head, log it, treat it as CI; with no remote, release merges into the local main. Sessions improvised each time.
- The whole e2e and CI suite run once, at release: task criteria name only the task's own e2e spec, and the worker
  brief says so. Workers each ran the full e2e and queued for 20 minutes on its lock.
- One step, one session: `ship` checks no other session holds its step, and a notice after the step is done gets one
  line. Integrate and release sessions grew into orchestrators that picked up other sessions' work.
- Release review fixes every "fix before merge" finding without asking and asks only about decisions, contracts or
  scope; the version bump rides in the fix commit. The user answered "fix all" almost every time.
- A task waiting on the user is a `needs you` row with a `Gate:` line in its task file, and `ship`'s Report starts
  with a `T-nn | state | PR | waits on` table and ends with the next prompt. Approvals and measurements on the user's
  machine had no state and were lost between sessions.
- `feature-intake` writes the roadmap right after step 1 and adds decisions as made, keeps inventories in
  `recon.md`, carries an unfinished research into a fresh session near ~200k (never cuts it short), and drafts plans over ~8 tasks from a shared conventions file with
  parallel agents. Half the large intakes ran out of budget before writing any file.
- `pr-review` groups a release PR's task commits into at most 4 areas and stops after two rounds: it had started one
  reviewer per task commit, eight reviewers over three rounds.
- `ship`, `verify` and `pr-review` wait on long commands with the host's own wait, never a foreground `sleep` or
  `tail -f`, which the hook blocks and agents retried.
- Questions: every question is numbered first, asked in one call when the question tool takes them all (Cursor's took
  eight), else in rounds, and checked against its number before drafting. The skills claimed four per call on every
  host; what lost questions was asking part of the list and silently defaulting the rest.
- Smaller: a re-plan confirms the hypothesis and definition of done in one line instead of asking again; the
  feature-intake Report ends with a paste-ready `/gutix:ship dispatch` line and its checkout; integrate and release
  remove finished worktrees and their build output; `.claude/review.md` points at code by symbol, not line number;
  triage reads code with grep and git, not subagents.

## 0.17.2

- Cursor workers stop polling logs. A Cursor chat gets no completion notice for a background command and has no
  Claude Code hooks, so workers started a check in the background and read its log with `tail` over and over.
  `gutix-ship`'s dispatch now gives each worker prompt Cursor's own rule in place of the brief's background-command
  line: run long checks in the foreground into a log file, read its end once, never poll or `tail -f`.
- The rule fits how Cursor runs a command: one Shell call whose `block_until_ms` covers the whole check, never `&` or
  `nohup` (a worker's backgrounded `make verify` died with its call, and the worker polled the log for 20 minutes),
  and `AwaitShell` or one more long block when a run outlives it. It applies to `Task` subagents too, and the prompt no
  longer copies a "check on the run after N minutes" repo rule.

## 0.17.1

- `ship` now has a Cursor copy (`gutix-ship`), so feature-intake no longer points Cursor users to a skill they don't
  have. Cursor can't open, rename or archive chats: `dispatch` creates each worker's worktree and gives one prompt per
  task to paste into a new Agent chat, the release clean-up lists the chats to close and removes those worktrees, and
  CI is read once instead of watched.

## 0.17.0

- Feature plans are local by default: feature-intake writes the roadmap and task files git-excluded
  (`.git/info/exclude`) in the main checkout, with a `Plan: local · <path>` line, and no docs-only PR. `gutix:ship`
  edits them in place without commits and hands workers the task file by absolute path. On the last phase, `release`
  distills the lasting decisions into `docs/decisions/`, `.claude/review.md` invariants and the repo's API or design
  docs (always-loaded files only for a convention every session needs), commits that with the release, and deletes the
  plan after asking. `Plan: committed` keeps the old flow for plans needed off this machine; a roadmap with no `Plan:`
  line is treated as committed.
- The human-ownership plan is distilled and removed: its principles, with the rows 0.9.0 changed brought up to date
  and the lasting rules for changing gutix (model by cost of being wrong, no private names, local plans), are now
  `docs/PRINCIPLES.md`.
- No question is lost to a question tool's four-per-call limit (Claude Code and Cursor): feature-intake (and its
  refinement mode) and triage number every question and ask in rounds until each has an answer or a stated default;
  sign-off asks its quiz as numbered plain text.

## 0.16.0

- design-doc draws diagrams with a kit instead of hand-typed coordinates: `scripts/svg-kit.js` (shapes that return their
  geometry, computed links, text measured with the theme's fonts, a 13 px text minimum) and eight templates in
  `references/diagrams/` (architecture, class, data, ER, state, flow, rollout, sequence). `scripts/draw.mjs <slug>-figs/`
  runs each `Dxx.html` in Chrome with the doc's theme and writes a static `Dxx.svg` whose colours and fonts are still
  theme tokens, so inline, check, twin and PNG export are unchanged. Drawing an SVG by hand stays allowed. A drawing
  with event attributes, links or `url()` outside the file is refused, a source cannot load stylesheets beyond the
  theme's font css, a failed redraw removes the old `Dxx.svg`, and `draw.mjs` warns when the theme fonts did not load.

## 0.15.0

- An org plugin linked with `link-org` now loads in Cursor only inside clones whose `origin` matches its profile: the
  copy goes to `<repo>/.cursor/skills/`, hidden through `.git/info/exclude`, and nothing is installed globally.
  `update` re-runs the sweep; new command `unlink-org` (or `link-org --remove`) undoes it; `--projects-root` says where
  the clones are. An org linked earlier is migrated on the next update.
- The daily update no longer removes an org's skills when none of your clones match: it keeps the old copy and warns,
  pointing to `--projects-root`. `link-org` and `update` exit 1 when a repo could not be updated, a repo is updated all
  or nothing, `unlink-org` keeps an org folder that has unpushed commits, and a skill a teammate adds by hand with the
  org prefix is no longer hidden from git.

## 0.14.0

- New skill `e2e-add-check`: adds a check to a user-facing flow in the org's e2e suite starting from the suite's catalog
  (fixture, helper, tag), extending the flow's spec, with the test's own data, running only the affected tag.

## 0.13.0

- New skill `deck`: a self-contained HTML slide deck that explains a technical flow or change, researched fresh from
  the repo, in the org's theme, exported to PDF with the shared renderer.
- New skill `ui-evidence`: screenshots of a UI change on mobile and desktop, before and after, with the primary CTA
  measured, composed into BEFORE | AFTER images for a ticket or PR.
- `feature-intake` gains `mode=refinement`: an epic becomes a team refinement doc and tracker stories, using the org
  profile's refinement settings. `task.md` gains a few fields.
- `verify` compares lint and type diagnostics with the base branch and reports only the new ones.
- `ship` renames its session first, in every mode.

## 0.12.0

- Theme: a design doc takes its colours and fonts from `--theme`, the repo's `.design-doc-theme.css`, the linked org
  profile's theme, then the built-in one (`theme.mjs`; `--apply` writes it into the page). `check-doc.mjs` flags figure
  colours the theme does not have.
- Figures: `render.mjs` exports a doc's figures (or one `.svg`) to themed PNGs at 2x, with a size and aspect lint, and
  prints a page to PDF. It drives the system Chrome (`CHROME_PATH`, the macOS app, or `google-chrome`, `chromium`,
  `chromium-browser` on `PATH`) through Playwright installed by `setup.sh` in `~/.cache/gutix`.
- design-doc's publish step: one rule for Google Docs (paste the twin, insert the PNGs), with a clipboard fallback
  chain (`pbcopy`, `wl-copy`, `xclip`, or copy the file) instead of macOS only.
- Export hardening: figure ids become safe file names (two figures cannot write the same file), docs render with
  JavaScript off and the network closed (fonts still load), a figure with a nested svg is exported whole, timeouts
  on Chrome launch, page load, screenshots, the PDF and the npm fetch, `playwright-core` pinned, and setup or theme errors exit 2.

## 0.11.0

- Validator, Cursor installer and org profiles: `scripts/validate.mjs` checks the plugin, the Cursor installer writes
  the skills for Cursor, and org profiles link a repo to its theme and settings.

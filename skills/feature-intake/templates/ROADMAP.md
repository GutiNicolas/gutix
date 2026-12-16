# <Feature>: roadmap

Plan: local · <absolute path of this folder>
<!-- Lives at docs/features/<slug>/ROADMAP.md (or the repo's own plan folder). One roadmap per folder, always named
     ROADMAP.md: a phase planned later is a new ### Phase here, a new feature gets its own folder, never a
     phase-N-*.md beside this file. Single source of truth: any fresh session resumes from this file alone. Keep it
     under ~150 lines; details go in the task files, the Log in LOG.md.
     `local` (default): git-excluded in the main checkout, edited in place, deleted after the roadmap ships, once
     its lasting decisions are distilled into docs/decisions and .claude/review.md (gutix:ship release).
     `committed · <why>`: in git, for plans people or sessions off this machine need; removed in the last release too.
     Nothing that a test, build or script reads lives in this folder. -->

## Goal
<Who gets what, in one or two sentences.>

## Hypothesis
<!-- The user's own words, written before Claude drafts: what they expect to change and why. "delegated" if they
     handed it over. -->

## Definition of done
<!-- The user's own words: what must be true to call this finished. -->

## Decisions
<!-- Settled choices, one line each, with the reason. Never re-open without the user. -->
- <decision> — <why>

## Contracts
<!-- API/event shapes and rules shared by more than one task. Link to API.md / design docs when they exist. -->

## Phases and tasks
<!-- Status: todo | in progress | integrated | changes asked | needs you | merged | blocked. One line per task,
     updated by gutix:ship: dispatch (in progress), integrate (integrated: squashed into release/<slug>; blocked
     when the task's Result says so; needs you while its Gate: waits on the user) and release (merged: the reviewed
     release PR reached main). Workers never edit this file. Task PRs target the release branch, never main.
     todo: not started, even while it waits for another task ("Depends on" says that). blocked: the work stopped and
     someone has to act. There is no "ready" status.
     The roadmap ships once, when every row is integrated: one release line for all phases, keep it a comment.
     Fewest rows that work: a chain of tasks in one repo is one task; a row that depends on another row of its repo
     says in Note why they are apart.
     Phases are the order of the work. A phase that must reach main before the next one gets a line under its title:
     `Ships alone: <reason>`. -->
<!-- Release PR: release/<slug> → main, — · last reviewed: — · last signed off: — · open: — -->

### Phase 1: <name>
| Task | Repo | Depends on | Status | PR | Note |
|---|---|---|---|---|---|
| [T-01](tasks/T-01.md) <title> | <repo> | — | todo | | |

## Open questions
- <question> — <who decides>

## Handoff
<!-- Written by gutix:ship handoff, replaced each time. Date; Published (what reached main); In flight (open PRs,
     running sessions, blocked tasks and why); Next steps: for each, the project and the exact prompt to paste. -->

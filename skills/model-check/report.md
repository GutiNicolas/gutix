# Model check: <repo> at <short sha>

Tool: <name and exact version, or "none: why"> · <date>

## <Protocol>
<shared state, actors with `file:line`, what a bad order costs>

| Promise | Verdict | Bounds, shortest order or why |
| --- | --- | --- |
| <one sentence> | held · broken · not model-checked | <actors, retries, states · step → step → step · reason> |

Files left: <paths, or none>

## Skipped
- <candidate>: <why, one line; the guard to test when a single one settles it>

## Take to feature-intake
<One paragraph: the repo and protocol, the promises that must hold, what breaks or is unchecked and in what order, the
files left. A broken promise in existing code: "write the red test first with gutix:bug-fix".>

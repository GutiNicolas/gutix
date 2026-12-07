# Moving a committed plan to local

For a roadmap with no `Plan:` line (plans older than 0.17.0). The user decides, asked once: move it to **local**
(recommended), or write `Plan: committed · <why>`. A public repo is only offered local. Plan files are not history:
committed, they only cost tokens to whoever reads them later; what must last goes to decision records and the repo's
docs. The `Plan:` line is the answer, so a roadmap that has one is never asked about.

**Never with a phase in flight.** Ask and move only when, after `git fetch --prune`, both are empty (no remote: the
first alone; a remote but no `gh`: don't ask yet):
- `git branch -a --no-merged <main> --list '*release/<slug>*'`
- `gh pr list --state open --limit 200 --json number,baseRefName,headRefName`, kept where base or head starts with
  `release/<slug>` (one branch per roadmap; older roadmaps: `release/<slug>-p<n>`)

Until then the plan works as committed and nothing is asked.

**Committed:** `Plan: committed · <why>` goes in above the first `##` with the next plan write (feature-intake's
docs-only PR, or dispatch's commit on the release branch).

**Local:**
1. **Copy first.** Pull main, then copy the plan folder outside the repo (e.g. `~/.cache/gutix/plans/<repo>-<slug>`):
   a checkout that receives step 3's commit deletes the folder.
2. In a worktree, on a branch from main, move everything tests, build or scripts read to its final place in the repo:
   `git grep -n -e '<plan path>' -e '<slug>' -- . ':!<plan path>'` (the slug catches paths built from parts; ignore
   its other hits). Run the repo's checks.
3. There, `git rm -r --cached <plan path>`. In `.git/info/exclude` of the main checkout (never `.gitignore`), the
   folder's line. In the copy, `Plan: local · <absolute path in the main checkout>` above the first `##`.
4. In the same branch, fix the references to the plan in `CLAUDE.md`, the README and `.claude/review.md`, and distill
   what the merged phases decided (`gutix:ship` release, step 1): nobody off this machine reads the plan from here.
   Run the checks again with the worktree's copy of the plan folder deleted: step 3 leaves it on disk.
5. Open the PR; the user merges it (no remote: merge it into the local main). Until then nothing edits the plan and
   no release branch is cut: it would be born with the plan inside.
6. Once merged, pull in the main checkout. Put the folder back from the copy, check `git status` doesn't list it,
   then delete the copy and the worktree.

Tell the user that from here the plan has no remote backup and that git's history keeps the version before the move.
If the session ends before step 6, its report gives the copy's path and the prompt that finishes it.

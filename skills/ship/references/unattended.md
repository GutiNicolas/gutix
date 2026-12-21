# Ship, unattended

The request has the line `unattended merge=never` or `unattended merge=after-review`: Flightdeck started this `dispatch`,
`integrate` or `release` and nobody will paste a prompt or type the next command. The rest of the ship skill holds, except:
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

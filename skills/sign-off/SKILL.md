---
name: sign-off
description: "Catch up on a release or PR, before a merge or after time away (\"where was I\", \"what changed since\"): expected vs built, the agents' decisions, the hunks to read, what the checks don't prove. Brief by default; a graded quiz (mode=gate) only on request."
user-invocable: true
argument-hint: "[PR|branch] [since=<sha>] [brief|gate]"
args:
  - name: target
    description: PR URL/number or branch (defaults to the current branch against its base)
    required: false
  - name: since
    description: "Commit to start from (default: the release line's last signed-off sha, else its last reviewed sha, else the merge base)"
    required: false
  - name: mode
    description: "brief (the default: sections 1-4, records nothing) or gate (sections 1-6 with the quiz, only when the user asks for it)"
    required: false
---

# Sign-off

The user stays able to explain what merges. The agent builds the map; the user reads it. By default (`brief`) that is
all: sections 1-4, nothing recorded. `gate` adds a quiz the user answers and the agent grades against the code; run it
only when the user asks for it. Neither mode is a merge condition. Output in the order below, short: a page, not a
report.
Write the page, the quiz and the grading in the user's language, the one they write in; code and `file:line` stay as is.

## 0. Inputs, cheapest first
- **Defaults:** target, the current branch against its base; `since`, the release line's last signed-off sha, else its
  last reviewed sha, else the merge base.
- **Roadmap:** the `docs/features/*/ROADMAP.md` (or the repo's plan folder; a local plan is git-excluded, so look in
  the main checkout, not the branch) whose phase line or release line names the target's head branch or PR. The
  default branch itself has no roadmap. Read its Hypothesis, Definition of done and
  release line (an HTML comment starting `Release PR`, plain text in older roadmaps): `last reviewed`,
  `last signed off`, `open`.
- **Human-read paths:** `## Human-read paths` in `.claude/review.md`; when missing, the default: auth/sessions/
  permissions, tenant scoping, crypto/keys/erasure, migrations and data scripts, transaction boundaries and locking,
  public API/event contracts, payments, infra and security config.
- **Collection on Haiku:** one Haiku subagent gathers the task Results (decisions, assumptions, not verified, where to
  look), `git diff <since>..<head> --stat` matched against the human-read paths, the pr-review report if one exists,
  and `gh pr checks`; it returns a short list, no hunks. `brief` may run entirely on Haiku.
- **This session** (Sonnet or the main model) reads the human-read hunks itself, flags undeclared decisions, writes
  the quiz and grades it: a mistake there looks right, so it is never delegated to a cheaper model.

## 1. Expected vs built
The Hypothesis and Definition of done against what the diff does: met, partly, not met, or built but not asked for.
Then what changed in how the system works since `since`, release over release, in a few lines.

## 2. Decisions and assumptions
From the task Results and the diff. A decision visible in the diff (a default, a cut, a reinterpretation, a new
dependency, a changed contract) that no Result lists is flagged **undeclared**.

## 3. Attention map
The hunks in human-read paths, plus the `Where to look` of `read`-tier tasks: `file:line` and one line why. The user
reads these now, before the quiz. Everything else is judged on evidence (section 4).

## 4. Checks
Each check (CI job, test suite, verify step, pr-review): what property it proves and what it doesn't (e.g. "unit
tests pass" proves the mapping, not the query against a real schema). Then what no check covers. `brief` stops here.

## 5. Quiz (gate only, when the user asked for it)
- First the **open areas** carried over from the release line: one new question on each.
- Then 3-5 questions (3 when every task is `evidence` tier): at least one per attention-map area and one "what happens
  when X fails". Each tied to a `file:line`, answerable from the hunk, not from the summary. No yes/no questions.
- Ask them all, numbered, as plain text in one message (a question tool offers options, which would hint the
  answer), then wait; grade only once every number has an answer. The agent **never answers its own
  quiz** and shows no answer or hint before the user has answered: expected answers stay out of every message and
  file until then.
- Grade each answer against the code: right, partly, or wrong, with the `file:line` that settles it. A partly or
  wrong answer gets the explanation, a deeper one if the user asks, and its area becomes (or stays) an **open area**.
- Pass = every question of this round right. An open area closes only when a later question on it is answered right.

## 6. Record (gate only)
- **Pass:** in the release line (inside its comment, if it is one),
  `last signed off: <reviewed head sha> (<date>, quiz <n>/<n>) · open: —` (every open area was answered right), and a
  line in the plan's `LOG.md`. The sha is the head that was reviewed, not the commit that writes
  the record. Commit the record alone (`sign-off: <sha>`) on the release branch: after it,
  `git diff --name-only <sha>..HEAD` must list only plan files. A later gate starts from `since=<sha>`.
- **Fail:** nothing is signed off. Record only the open areas (`open: <areas>`) and a `LOG.md` line
  (`sign-off <sha> failed, <k>/<n> right`), so the next sign-off starts from them.
- Merging never waits on this: a failed gate, or none, is simply not recorded as signed off.
- Never post on the PR without the user's yes: a comment publishes content.

## No roadmap
A bug-fix or one-off PR in human-read paths: intent comes from the PR description or the ticket; "no stated intent"
is itself a finding in section 1. Decisions come from the diff only, all marked undeclared. A gate's record goes in
the PR body with the user's yes, or else as a line in this session's report.

## Report
The four sections (six in `gate`), then one line: brief (nothing recorded), signed off `<sha>`, or failed (open areas).

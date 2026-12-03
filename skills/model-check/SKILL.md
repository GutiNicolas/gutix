---
name: model-check
description: "Model-check a project's protocols with TLA+: find where two actors can break a promise, model the ones you pick, report each verdict and the requirement for feature-intake. Use for model-check, TLA+, a race, two replicas claim the same job, leases, retries or timeouts that hand work over."
user-invocable: true
args:
  - name: target
    description: "A protocol, path, plan or review finding (default: look for protocols in the current repo)"
    required: false
---

# Model check

A model checker tries every order of steps in a small model of the design (TLA+, with everystate or TLC) and returns
the shortest order that breaks a promise. It checks the model, not the code: it earns its cost before the code exists,
or on a race no test reproduces.

## Entry
- **A user on a project** ("model-check this"): start at step 1.
- **feature-intake's "Concurrency" line:** the plan names the protocol. Check "When", then step 2.
- **A pr-review finding:** that protocol only. Check "When", then step 2.

## When
All three, otherwise skip it and say why in one line:
- Two or more actors (processes, replicas, requests, a timer) change the same state, in more than one step each.
- A bad order costs something real: done twice, lost, held for ever, over capacity.
- No single guard settles it. One conditional `UPDATE`, unique constraint or lock held across the whole step does:
  name it and test it instead.

Typical: leases, claims and heartbeats, a timeout that hands work to someone else, retries with side effects, outbox,
reservations, two versions live during a rollout. Not: CRUD, UI, a single writer, a pure function (property tests).

## 1. Find the protocols
- Search for the typical cases above (lease, claim, heartbeat, lock, retry, timeout, outbox, reserve) and for jobs and
  timers, then read only the code that changes the shared state.
- List the ones that pass "When", each with its evidence: the shared state, the actors and their steps (`file:line`),
  the bad order, what it costs and why no single guard settles it. One line for each one you skip.
- Ask which to model, and model only those. With no one to ask, model none and go to step 4.

## 2. Tool
Use what is installed (`everystate`, or TLC with Java), and its own skill when there is one. Installing either, or any
other download, brings in third-party code: ask the user first, once, pin an exact version, never an unpinned `npx`.
With no tool, write the orders that could break the promise as a short table, turn each into an acceptance criterion,
and report the design as **not model-checked**. Never report a model that did not run.

## 3. Model
1. One sentence per promise, taken from the code or the contract.
2. One action per indivisible step, with a comment naming the function it stands for. Deciding and acting are two
   actions unless one lock or transaction covers both. Include crash, lost message, late message, timeout and retry.
3. Smallest bounds that can show it: 2 or 3 actors, 1 to 3 retries. Over a few million states, or half a day of work:
   stop, report what was covered, and go on without it.
4. See it fail: a second config with the guard removed must break the promise. One that never failed proves nothing.
5. A counterexample in a plan changes the contract before any task is written. In existing code it is a finding: a
   red test first (`gutix:bug-fix`), the model is not the proof.
6. Never weaken a promise or drop a step to get a pass.

### What it leaves
- `specs/<Name>.tla`, `<Name>.cfg` and `<Name>Broken.cfg` in the repo that owns the protocol. While planning they live
  in `<plan>/model/`; the first task of the protocol has them in its scope and commits them under `specs/`, since the
  plan folder is deleted. Until then nothing reads them there.
- The spec's header: the functions each action stands for, the bounds, what it leaves out, and the commit it was last
  compared with.
- Its command in `.claude/verify.md`, and each promise as an acceptance criterion of the task that implements it.
- In a public repo, no model of a security mechanism (sessions, limits, detection): it documents how it is defended.

## 4. Report
Answer with [report.md](report.md) filled in, also when nothing was modelled. One verdict per promise:
- `held`: the model ran, the promise held within the stated bounds, and the `Broken` config failed.
- `broken`: the model ran and returned an order that breaks it; give the shortest.
- `not model-checked`: with why (not picked, no tool, over the bounds, the `Broken` config never failed, a security
  mechanism in a public repo). An order found by reading the code goes with the why, as not run.

It always ends with **Take to feature-intake**: the requirement in one paragraph, ready to paste into
`gutix:feature-intake` in a fresh session, readable without this one. A broken promise in existing code also names
`gutix:bug-fix` for the red test. When nothing needs building, the paragraph says so.

---
name: ui-craft
description: "Patterns and a designer-details audit for app screens, on top of stageshow's composition rules: needs-you focal lists, aligned action columns, quiet rows, progress segments, filters, destructive dialogs with slide to confirm, settings panes, teaching empty states, context menus, and an opt-in seeded glass and motion signature. Use when building, changing or reviewing a product screen that should look designed rather than generated."
user-invocable: true
args:
  - name: target
    description: "What to build or audit: a screen, a component or a diff (default: the screens the current diff touches)."
    required: false
---

# UI craft

stageshow owns composition: its five rules for real screens, the product floor and `references/craft.md`. Load it
first. This skill adds two things it does not have: **patterns** with working code for the screens apps keep needing,
and a **designer-details audit** that catches what makes an interface look generated. If stageshow is not installed,
say so once and go on with the patterns and the audit: they stand on their own.

## When to load it

- **Building or changing a screen.** After stageshow, before you write markup: pick the patterns the screen needs
  from the index below and adapt their code to the product's tokens and components.
- **Reviewing a screen or a UI diff.** Run [the audit](references/designer-details.md) on the built screen, in light
  and dark, and report each check as pass, fail or n/a.
- Not for marketing shots, faux UI or a new visual direction: those are stageshow's faux-UI workflow and
  `frontend-design`.

## Each product keeps its own look

The patterns are structure and behaviour, written against token names (`--accent`, `--surface`, `--ink2`), not
values. A product with its own established look keeps it: map the tokens to its palette, type and radii, and never
import another product's colours, fonts or copy. Seeded glass and procedural motion (patterns 6 and 7) are an
**opt-in signature**: use them only where the product chose them as its identity, never as a default.

## Patterns

All in [patterns.md](references/patterns.md), each with when to use it, the stageshow rule it serves, the code, a
React note and the common mistake:

1. **Needs-you focal list**: what waits on the user, as the screen's one focal element.
2. **Aligned action columns**: fixed tracks, so buttons and status words end on one edge.
3. **Quiet rows**: done and idle items in secondary ink at the end, no button.
4. **Per-item progress segments**: one segment per unit, so "4 to go" is visible.
5. **Filters**: title-bar button with a count, removable chips, a popover that teaches the search token.
6. **Seeded frosted glass** (opt-in): a colour field per item from its name. Code in `assets/glass.mjs`.
7. **Procedural motion** (opt-in): drifting glass on header bands. Code in `assets/motion.mjs`.
8. **Destructive dialog and slide to confirm**: focal amount, breakdown bar, what goes and what stays, result state.
9. **Settings panes**: sidebar, grouped rows, a sentence and one control per row, help in the row.
10. **The empty state that teaches the next step**: the empty screen is the setup guide.
11. **Context menu with a snooze submenu**: destructive last, shortcuts muted, rendered outside the clipped panel.

The two assets are standalone ES modules with no dependencies. Copy them into the product's UI code; don't import
them from this folder at runtime. `watch()` and `start()` return `stop()`, which is the React effect's cleanup.

## Where a pattern meets a stageshow rule

stageshow wins unless the pattern names why it is the exception:

- **Overlay ring.** Menus, popovers and dialogs carry a shadow plus a 0.5px ring. That is a border for separation on
  any ground, which "**No redundant tonal borders.**" allows.
- **Drifting glass.** The floor says motion conveys state, not decoration. Motion here is identity, opt-in, slow,
  off under Reduce Motion and only on header bands.
- **Frost.** It sits only over its own blob layer, so "**Nothing translucent overlaps.**" holds.
- **Destructive dialog.** "A modal is the last resort": an irreversible action is the case that rule allows.
- **Row hover.** Full-bleed fills in a panel that clips its corners, or "**Hover and selection fills are inset and
  rounded;**": pick one per product and use it everywhere.
- **Clipped panels.** A panel with `overflow: hidden` never holds its own menus or popovers: "Overlays escape their
  container".

## A worked example

One product's full identity, written with these patterns (principles, tokens with contrast ratios, glass and motion
constants, components): `$HOME/projects/flightdeck/docs/design/IDENTITY.md`. It exists only on the author's machine;
skip it if it is not there. Use it to see how the patterns become one consistent look, never as a palette to copy.

## Audit output

For a review, write one table per screen: check, result, where (`file:line` or the element), fix. Then fix the
failures in the product's own code, re-run the audit on the built screen, and say which checks you could not run
(for example, the WebKit-only corner leak in a Chromium-only browser).

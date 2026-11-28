# Designer details: the audit

These details separate a screen that looks designed from one that looks generated. Each line is a check that passes
or fails under any brand: it names what to look at, not a colour or a size of its own. Run it on the built screen in
the browser, in light and dark, with real copy, not on the code.

Report each check as **pass**, **fail** (with the screen, the element and `file:line`) or **n/a**. Fix failures in
the product's own tokens and components, and keep the product's look: the audit is about craft, not about restyling.

## Numbers and columns

- [ ] **Tabular numerals.** `font-variant-numeric: tabular-nums` on the body or the data: ages, counts and sizes line
  up in their column without per-column fixes.
- [ ] **Aligned action columns.** Buttons in repeated rows share one width and end on one straight edge. Status words
  share a fixed track.
- [ ] **One grid per list.** Every row of a list uses the same template with fixed tracks; a row with optional content
  keeps that track empty instead of collapsing it.
- [ ] **Ellipsis, never wrap, in rows.** Long titles end in "…" inside their track, and every row keeps its height.
- [ ] **Numbers read as people say them.** "15 of 19", "1.2 GB", "2 min ago", not "78.9%", "1234567 bytes" or an ISO
  timestamp.

## Hierarchy

- [ ] **One focal element per screen.** You can name it, and nothing else competes with it in size, weight or colour.
- [ ] **One big number.** At most one number is display-sized; the rest are body text.
- [ ] **One primary per region.** At most one filled accent button per row group, panel or dialog; in a list, only
  the first row's action is primary.
- [ ] **Hierarchy from weight and space.** No more than three weights (text, the thing you act on, headings); no size
  jumps or capitals to make a point. Sentence case everywhere.
- [ ] **Title over meta reads as one item.** About 2px between a row's title and its meta line; the air is in the
  row's padding.

## Status and colour

- [ ] **A status is said once.** Each state appears in one place, as a word on the thing it describes: no badge, icon
  or tinted row repeating it, and not again in the page title.
- [ ] **Colour only for status.** Each status colour means one state everywhere; the accent marks action, selection
  and "in progress". Everything else is ink.
- [ ] **No decorative badges, dots or icons.** A pill with a number appears only on a control (a filter count). Rows
  carry no icons unless the domain needs them (avatars for people, file types for files).
- [ ] **Quiet rows for what is done.** Done or idle items use the secondary ink at full opacity, lose their button,
  keep their track and sit at the end.
- [ ] **Hints are muted, content is not.** The faintest ink (under 4.5:1) holds only glyphs that repeat what is
  already said: shortcuts, chevrons. Anything you need to read is at least 4.5:1.
- [ ] **Text on a fill passes.** Labels on the accent and red fills reach 4.5:1 at their real size and weight in both
  themes. If a dark-theme fill fails, darken the fill, not the label.

## Surfaces and depth

- [ ] **Shadows in light, borders in dark.** In light a panel floats on a soft shadow with no border; in dark it
  sits on a lighter surface with a hairline and no shadow. Never a border under a wide soft shadow on the same panel.
- [ ] **Overlays hold their edge.** Menus, popovers and dialogs keep a shadow in both themes plus a hairline ring, so
  they read on any ground.
- [ ] **Hairlines between rows only.** No line above the first row or below the last; the panel clips its corners
  (`overflow: hidden`) so hover fills follow the radius.
- [ ] **Nested radii.** Outer radius = inner radius + padding (an 8px control with 2px padding holds 6px segments).
- [ ] **Shadow and clip on separate elements.** Any box with `clip-path` carries no `box-shadow`; the shadow is on an
  outer wrapper. Rounded boxes with `backdrop-filter` inside are clipped with `clip-path` so WebKit shows no square
  corners.
- [ ] **Overlays escape their container.** Menus and popovers are portals, `<dialog>` or the popover API, never
  children of a clipped panel; the last row's menu is not cut off.

## Controls and overlays

- [ ] **Every state exists.** Default, hover, focus-visible, active, disabled, loading and error for each interactive
  component; loading is a skeleton at the content's geometry.
- [ ] **The pressed trigger stays pressed.** A button whose popover or menu is open keeps its hover look while it is
  open.
- [ ] **Destructive is last, red, with an ellipsis.** In menus the destructive item is at the bottom after a hairline,
  and ends in "…" when it opens a dialog.
- [ ] **Irreversible actions confirm by sliding or typing, with a keyboard path.** The dialog shows what goes as its
  focal number and rows, its first focus is the safe choice, and the result state appears in the same dialog.
- [ ] **Filters say how to type them.** Active filters show as removable chips; the popover teaches the search token;
  search (and the CLI, if any) accept the same words.
- [ ] **Motion is quiet.** Hover fills appear at once; popovers and menus open without a bounce; nothing moves under
  Reduce Motion except what the user drags.

## Copy

- [ ] **States are sentences a person would say.** "Asked you a question", "Ready to merge", "No changes for 4 days",
  not "PENDING_INPUT" or "Status: 3".
- [ ] **A missing value says why.** "Opens when the first task merges", not "—", when the reason helps.
- [ ] **Settings explain in the row.** A 12px line under the setting it explains, no paragraph above the group, and
  no Save button for settings that apply at once.
- [ ] **Controls name their action** ("Merge", "Close workspace…"), and errors name the problem and the way out.

## Empty and edge states

- [ ] **No void under a list.** A short list does not float at the top of a tall empty pane; the container fits its
  content or ends.
- [ ] **The empty state teaches the next step.** It says the situation and lists the steps left, each with its one
  action; done steps are quiet.
- [ ] **Real copy at every width.** Long names, translations and big numbers fit at the narrowest supported width
  without overflow or wrapped rows.

## Identity (only if the product uses seeded glass)

- [ ] **Same item, same colours.** An item's glass is identical across reloads and machines; children of one group
  read as family.
- [ ] **Glass is the only ornament.** It appears on the item's cards and header band (and its destructive dialog),
  nowhere else, and secondary text on it is ink at reduced alpha, not gray.
- [ ] **Motion is cheap and optional.** An animated band changes only transform and opacity, has no blur or
  backdrop filter, caps its frame rate, pauses off screen and under Reduce Motion, and has a settings switch.

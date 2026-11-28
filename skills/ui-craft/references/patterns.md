# Patterns

Eleven patterns that make an app screen read as designed. Each one says when to use it, which stageshow rule it
serves, the code (plain HTML, CSS and JS; a React note where there is state), and the mistake that gives it away.

The code uses token names, not values. Map them to the product's own tokens before you copy anything:

| Token | Means |
| --- | --- |
| `--bg`, `--surface`, `--raised` | window ground; panels and cards; popovers, menus and dialogs |
| `--ink`, `--ink2`, `--ink3` | text; meta lines and quiet rows (at least 4.5:1); hints that repeat what is already said |
| `--accent`, `--on-accent`, `--accent-soft` | the one brand colour as a fill; text on it; selection and chips |
| `--green`, `--amber`, `--orange`, `--red` | status words, one state each; `--red` is also destructive |
| `--line`, `--line2`, `--hover` | hairlines and quiet control fills; their hover and overlay rings; row hover |
| `--shadow-menu`, `--shadow-dialog` | overlay elevation |

Sizes (13px body, 28px controls, 12px row padding) are a starting point from a calm desktop app. Keep the ratios and
use the product's own scale.

1. [Needs-you focal list](#1-needs-you-focal-list)
2. [Aligned action columns](#2-aligned-action-columns)
3. [Quiet rows](#3-quiet-rows)
4. [Per-item progress segments](#4-per-item-progress-segments)
5. [Filters: button, chips, popover, one vocabulary](#5-filters-button-chips-popover-one-vocabulary)
6. [Seeded frosted glass](#6-seeded-frosted-glass) (opt-in signature)
7. [Procedural motion](#7-procedural-motion) (opt-in signature)
8. [Destructive dialog and slide to confirm](#8-destructive-dialog-and-slide-to-confirm)
9. [Settings panes](#9-settings-panes)
10. [The empty state that teaches the next step](#10-the-empty-state-that-teaches-the-next-step)
11. [Context menu with a snooze submenu](#11-context-menu-with-a-snooze-submenu)

---

## 1. Needs-you focal list

**When:** the screen's job is "what is waiting on me": a board, an inbox, a queue, a dashboard home. The list of
things that need the user is the focal element; everything else on the screen is quieter.

**Serves:** stageshow's "One focal element per screen", "A status is said once" and "**Columns line up:**".

```html
<section aria-labelledby="waiting">
  <h2 id="waiting">Waiting on you <span class="count">3</span></h2>
  <div class="panel">
    <div class="row needs">
      <span class="state" style="color: var(--orange)">Asks for permission</span>
      <span class="what">
        <span class="title">Invoice export to CSV</span>
        <span class="meta">orders-service · feat/invoice-export</span>
      </span>
      <span class="who">Build agent</span>
      <span class="age">14 min</span>
      <button class="btn primary">Open</button>
    </div>
    <div class="row needs">
      <span class="state" style="color: var(--green)">Ready to merge</span>
      <span class="what">
        <span class="title">Retry failed webhooks</span>
        <span class="meta">orders-service · fix/webhook-retry</span>
      </span>
      <span class="who">Review agent</span>
      <span class="age">1 h</span>
      <button class="btn">Merge</button>
    </div>
  </div>
</section>
```

```css
h2 .count { color: var(--ink2); font-weight: 400; }
.panel { background: var(--surface); border-radius: 12px; overflow: hidden; }
.row.needs {
  display: grid; grid-template-columns: 150px minmax(0, 1fr) 150px 72px 104px;
  gap: 16px; align-items: center; padding: 12px 16px; min-height: 60px;
}
.row + .row { border-top: 1px solid var(--line); }        /* between rows only */
.row:hover { background: var(--hover); }
.state { font-weight: 600; }
.what { display: grid; gap: 2px; min-width: 0; }           /* title over meta reads as one item */
.title, .meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.title { font-weight: 500; }
.meta { font-size: 12px; color: var(--ink2); }
.age { text-align: right; color: var(--ink2); }
body { font-variant-numeric: tabular-nums; }
```

Order rows by urgency, then age. Only the first row's button is primary: the eye gets one place to start. The count
sits beside the heading in `--ink2`; it is not a badge. With nothing waiting, the section goes away or becomes one quiet
line ("Nothing waits on you"), never an empty panel.

**React:** render rows from data; pass `primary={i === 0}` to the button. Keep the grid template in one CSS class, not
in each row's style.

**Common mistake:** saying the state three times (a coloured word, a tinted row and an icon badge), or making every
row's button primary. Then nothing is focal.

## 2. Aligned action columns

**When:** any list where rows repeat a status word or an action. Buttons in a column share one width, so "Open",
"Merge" and "View PR" end on one straight edge; status words share a fixed track too.

**Serves:** "**Columns line up:**" (every row shares one grid template with fixed tracks; optional content keeps its
track empty).

```css
.row { display: grid; grid-template-columns: 150px minmax(0, 1fr) 104px; }
.row > .action { width: 100%; }                    /* the button fills its track */
.row > .action:empty { visibility: hidden; }      /* a row with no action keeps the track */
```

Size the action track to the widest label in the longest locale, plus the button's padding, then fix it. When rows
are separate components, use one class for the template, or `grid-template-columns: subgrid` under a parent grid.

**React:** never compute the template per row. A row with no action renders an empty `<span className="action" />`
so the columns hold.

**Common mistake:** `auto` tracks or `display: flex; justify-content: space-between`. Each button is then as wide as
its own label, and the right edge is ragged from row to row.

## 3. Quiet rows

**When:** done, past, idle or settled items that still belong on the screen: finished work under the active list, a
completed phase above the current one, an item with nothing pending.

**Serves:** "Quiet rows for what is done" and "**Quiet is not faint:**".

```html
<div class="row quiet">
  <span class="state">Merged</span>
  <span class="what"><span class="title">Retry failed webhooks</span><span class="meta">2 days ago</span></span>
  <span class="action"></span>
</div>
```

```css
.row.quiet { color: var(--ink2); }
.row.quiet .state, .row.quiet .title { font-weight: 400; }
.row.quiet:hover { background: none; }
```

Quiet rows sit at the end, lose their button (the track stays) and their colour, and keep full legibility. A long
run of them collapses into one summary row ("Phase 1 · 8 of 8 · released"), still quiet.

**React:** a `quiet` boolean on the row component; it drops the action and the status colour.

**Common mistake:** `opacity: 0.5`. It drops contrast under 4.5:1, washes out the hairlines with it and looks
disabled. Strikethrough and green check icons are the other giveaways.

## 4. Per-item progress segments

**When:** progress made of countable units (tasks, steps, checks) up to about 40. Above that, a bar with the count
written beside it.

**Serves:** "Keep the domain's signature content" and "**One number gets to be big;**": the count stays a line, and
the segments show what a percentage hides (15 of 19 is four units away).

```html
<div class="segs" role="img" aria-label="6 of 8 done, 1 in progress">
  <i class="done"></i><i class="done"></i><i class="done"></i><i class="done"></i>
  <i class="done"></i><i class="done"></i><i class="doing"></i><i></i>
</div>
<div class="segs-meta"><span>6 of 8</span><span>Phase 2 · UI</span></div>
```

```css
.segs { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2px; height: 6px; }
.segs > i { border-radius: 2px; background: var(--line2); }
.segs > i.done { background: var(--ink2); opacity: 0.55; }
.segs > i.doing { background: var(--accent); }
.segs > i.blocked { background: var(--amber); }
.segs-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--ink2); }
```

**React:** map the units to `<i className={unit.state} />` and build the `aria-label` from the same counts.

**Common mistake:** colouring done segments green. Green is a status word elsewhere on the screen, so a row of green
competes with the one thing that is actually ready. Done is the quietest colour on the bar.

## 5. Filters: button, chips, popover, one vocabulary

**When:** a list that can be narrowed by a few dimensions (owner, project, state).

**Serves:** "**A trigger with its popover open keeps its pressed look:**", "Overlays escape their container" and
"One vocabulary across screens".

A text button in the title bar ("Filter") shows the active count in an accent pill. Active filters show as chips with
a remove button. The popover groups options with a square check and a count; a long group ends in "5 more…". Its
footer teaches the search syntax, and the search field and the CLI take the same words: `owner:me` in search,
`--owner me` on the command line.

```html
<div class="chips">
  <button class="chip" aria-label="Remove filter: owner me">owner: me <span aria-hidden="true">×</span></button>
</div>
<button class="btn text" id="filter-btn" popovertarget="filters" aria-expanded="false">
  Filter <span class="pill">1</span>
</button>
<div id="filters" popover class="popover" role="dialog" aria-label="Filters">
  <fieldset><legend>Owner</legend>
    <label class="opt"><input type="checkbox" checked> Me <span class="n">12</span></label>
    <label class="opt"><input type="checkbox"> Anyone <span class="n">40</span></label>
  </fieldset>
  <footer>Also in search: <code>owner:me</code> <button class="btn text">Clear</button></footer>
</div>
```

```css
.btn.text { background: none; color: var(--ink2); }
.btn.text:hover, .btn.text[aria-expanded="true"] { background: var(--hover); }   /* pressed while open */
.pill { background: var(--accent); color: var(--on-accent); border-radius: 999px; padding: 0 6px; font-size: 11px; }
.chip { height: 24px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-weight: 500; }
.popover { margin: 0; inset: auto; border: 0; padding: 8px 12px; color: var(--ink);   /* reset [popover] */
  box-sizing: border-box; width: 300px; border-radius: 12px; background: var(--raised);
  box-shadow: var(--shadow-menu), 0 0 0 0.5px var(--line2); }
.popover fieldset { border: 0; margin: 0; padding: 4px 0; }
.popover legend { padding: 0; font-size: 12px; color: var(--ink2); }
.opt { display: grid; grid-template-columns: 16px 1fr auto; gap: 8px; align-items: center; min-height: 24px; }
.opt .n { color: var(--ink2); }
```

```js
const btn = document.getElementById('filter-btn');
const pop = document.getElementById('filters');
pop.addEventListener('beforetoggle', (e) => {       // place it under the trigger, right-aligned, before it shows
  if (e.newState !== 'open') return;
  const r = btn.getBoundingClientRect();
  pop.style.top = `${r.bottom + 6}px`;
  pop.style.left = `${Math.max(8, r.right - 300)}px`;   // 300 = the popover's width
});
pop.addEventListener('toggle', (e) => btn.setAttribute('aria-expanded', String(e.newState === 'open')));
```

Where CSS anchor positioning is available, `position-anchor` and `position-area: bottom span-left` replace the
script.

**React:** keep the filter state as the parsed search tokens (`[{ key: 'owner', value: 'me' }]`), so the chips, the
popover, the search field and the URL all read one source.

**Common mistake:** a filter vocabulary that exists only in the popover. Then search, saved links and the CLI each
need their own, and none of them teaches the others.

## 6. Seeded frosted glass

**Opt-in signature.** Use it only in a product that chose it as its look. A product with its own established look
keeps that look and skips this pattern and the next.

**When:** items the user must tell apart at a glance (projects, workspaces, accounts) get a colour field of their own,
seeded by their name, so an item looks the same on every machine and every load. It is the background of the item's
cards and of its header band, and the one ornament on the screen.

**Serves:** "**A gradient or glow serves the story or goes.**": the colour identifies the item, which is the story.
"**Nothing translucent overlaps.**": the frost sits only over its own blob layer, never over other content.

How it works (`assets/glass.mjs`): FNV-1a over the name seeds a small PRNG. The first draws pick a base hue and two
neighbours 35° to 85° away, so three related hues, never a rainbow. A child inside a group (a repo in a project) keeps
the group's palette and shifts the base hue by up to ±25°. Blobs have a fixed 190px radius and a wider surface gets
more of them, never bigger ones.

```css
.glass { position: relative; overflow: hidden; isolation: isolate; }
.glass::before {                                  /* blob layer, bled 40px so the blur has no soft edge */
  content: ""; position: absolute; inset: -40px; z-index: -2;
  background: var(--glass-blobs), var(--glass-base); filter: blur(14px);
}
.glass::after {                                   /* frost: text on glass reads as on a plain card */
  content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface) 58%, transparent),
                                      color-mix(in srgb, var(--surface) 72%, transparent));
  backdrop-filter: blur(20px) saturate(1.5); -webkit-backdrop-filter: blur(20px) saturate(1.5);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.75), inset 0 0 0 0.5px rgb(255 255 255 / 0.45);
}
:root[data-theme="dark"] .glass::after {
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface) 52%, transparent),
                                      color-mix(in srgb, var(--surface) 70%, transparent));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.14), inset 0 0 0 0.5px rgb(255 255 255 / 0.08);
}
.glass .secondary { color: color-mix(in srgb, var(--ink) 68%, transparent); }
.swatch { background: var(--glass-blobs), var(--glass-base); }   /* small swatch: blobs alone, no frost, no blur */
```

Repeat the dark rule under `@media (prefers-color-scheme: dark)` with `:root:not([data-theme="light"])` if the
product follows the OS. `paint()` writes the colours for the resolved theme only, and `watch()` repaints on theme
change.

```js
import { watch } from './glass.mjs';            // copy assets/glass.mjs into the product's UI code
const stop = watch(card, { seed: 'orders-service' });
const stopRepo = watch(repoCard, { seed: 'web', group: 'storefront' });
```

**React:** `useEffect(() => watch(ref.current, { seed: name, group }), [name, group]);` The effect returns `stop()`.

**Common mistakes:**
- **Random per load.** `Math.random()`, or a fixed list of six gradients picked by index: colours change between
  loads, or two items share one.
- **Bigger blobs on wider cards.** The glass looks stretched; keep the radius and add blobs.
- **No bleed.** The blur on a layer at `inset: 0` leaves soft, light edges inside the card.
- **Glass everywhere.** On buttons, rows and dialogs it stops identifying anything. Cards and the item's header band
  only (plus the destructive dialog's band, pattern 8).

## 7. Procedural motion

**Opt-in signature**, on top of pattern 6. Default: header bands drift, cards do not. A settings switch turns each on
or off and says that nothing moves under Reduce Motion.

**When:** a header band that carries an item's glass, on a screen people keep open.

**Serves:** stageshow's floor says motion conveys state, not decoration. This is the one exception, and it earns it by
staying slow, opt-in, off under Reduce Motion and never behind text the user reads closely.

How it works (`assets/motion.mjs`): each blob is its own element. Its x, y, scale and opacity follow two octaves of
seeded 1D value noise (a 256-point lattice with smoothstep). Noise never repeats, so the motion is endless rather
than a loop. Same seed and palette as the static glass, but the PRNG is drawn in a different order, so an item keeps
its colours and its blob layout differs from the static one. That is expected.

Performance rules:
- **Only transform and opacity per frame**, so the compositor does the work and nothing repaints.
- **No `filter: blur` and no `backdrop-filter` on the animated band.** The frost is a plain gradient, a little lighter
  than the static one.
- **30 fps cap.** It is plenty for drifting colour.
- **Skip frames** while the document is hidden, the band is off screen (IntersectionObserver) or Reduce Motion is on.

```css
.glass-band { position: relative; overflow: hidden; isolation: isolate; }
.glass-band .glass-field { position: absolute; inset: 0; z-index: -2; }
.glass-band .glass-blob { position: absolute; left: 0; top: 0; border-radius: 50%;
  will-change: transform, opacity; pointer-events: none; }
.glass-band::after { content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface) 50%, transparent),
                                      color-mix(in srgb, var(--surface) 66%, transparent));
  box-shadow: inset 0 -1px 0 var(--line); }
:root[data-theme="dark"] .glass-band::after {
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface) 46%, transparent),
                                      color-mix(in srgb, var(--surface) 64%, transparent)); }
```

```js
import { start } from './motion.mjs';
const stop = start(header, { seed: 'orders-service' });   // stop() cancels the loop, observers and nodes
```

**React:** `useEffect(() => start(ref.current, { seed: name }), [name]);` Start, stop and start again is clean, so
StrictMode's double effect is safe.

**Common mistake:** animating `background-position` or a blurred layer. Every frame repaints the whole band, and on a
laptop the fan says so. A CSS keyframe loop is the other giveaway: its period is visible after a minute.

## 8. Destructive dialog and slide to confirm

**When:** an action that deletes or frees something and cannot be undone: closing a workspace, deleting data, revoking
access.

**Serves:** "A modal is the last resort" (an irreversible action is the case it allows), "**One number gets to be
big;**" and "**Say it once.**".

Built top to bottom:
1. **A band with the context.** The item's name in 12px over a 20px title. In a product with seeded glass, the band
   carries the item's glass, so you know what you are deleting before you read a word.
2. **The amount as the focal number:** "380 MB freed", 40px, the unit beside it at 17px.
3. **A breakdown bar** under it: one `--red` segment per kind, sized by its share, at 85%, 50% and 30% opacity, with
   a legend.
4. **Kind and value rows** of what goes, names in mono when they are paths or branches, and one quiet row for what
   stays.
5. **Slide to confirm**, with "Cancel" as a text button under it.
6. **A result state in the same dialog:** the band grows and centres the number ("380 MB freed"), the rows say what
   happened ("deleted", "archived"), and one full-width primary button closes it: "Done".

```html
<dialog class="dlg-shell" aria-labelledby="dlg-title">
  <div class="dlg">
    <header class="dlg-band"><p class="ctx">orders-service</p><h2 id="dlg-title">Close workspace</h2></header>
    <div class="dlg-body">
      <p class="focal"><span class="num">380</span><span class="unit">MB</span> freed</p>
      <div class="breakdown" role="img" aria-label="Dependencies 352 MB, build 21 MB, code 7 MB">
        <i style="flex: 352; opacity: .85"></i><i style="flex: 21; opacity: .5"></i><i style="flex: 7; opacity: .3"></i>
      </div>
      <p class="legend">Dependencies 352 MB · build 21 MB · code 7 MB</p>
      <div class="kv">
        <div><span>Folder</span><code>~/work/orders-service</code></div>
        <div><span>Branch</span><code>feat/invoice-export</code></div>
        <div class="quiet"><span>Stays</span><code>main</code></div>
      </div>
      <div class="slide" data-state="idle">
        <span class="slide-label">Slide to close</span>
        <button class="slide-knob" type="button" aria-label="Close workspace. Press Enter to confirm.">›</button>
      </div>
      <button class="btn text cancel" autofocus>Cancel</button>
    </div>
  </div>
</dialog>
```

**The shadow and the clip go on two elements.** Rounded corners with `backdrop-filter` inside leak square corners in
WebKit unless the box is clipped with `clip-path`, and `clip-path` clips the box's own `box-shadow` too. So the outer
element carries the shadow and the inner one is clipped:

```css
.dlg-shell { width: 440px; padding: 0; border: 0; background: transparent; overflow: visible; color: var(--ink);
  border-radius: 16px; box-shadow: var(--shadow-dialog), 0 0 0 0.5px var(--line2); }   /* shadow: outer */
.dlg { clip-path: inset(0 round 16px); background: var(--raised); }                     /* clip: inner */
.dlg-shell::backdrop { background: color-mix(in srgb, var(--bg) 35%, transparent); backdrop-filter: blur(8px); }
.dlg-band { padding: 20px 24px 16px; }
.dlg-band .ctx { font-size: 12px; color: var(--ink2); margin: 0; }
.dlg-band h2 { font-size: 20px; font-weight: 600; margin: 2px 0 0; }
.dlg-body { padding: 20px 24px 24px; display: grid; gap: 16px; }
.focal { margin: 0; font-size: 17px; font-weight: 600; }
.focal .num { font-size: 40px; letter-spacing: -0.02em; margin-right: 4px; }
.breakdown { display: flex; gap: 2px; height: 8px; }
.breakdown > i { background: var(--red); border-radius: 2px; }
.legend { margin: -8px 0 0; font-size: 12px; color: var(--ink2); }
.kv > div { display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 12px; padding: 6px 0; }
.kv > div > span { color: var(--ink2); }
.kv > div.quiet { color: var(--ink2); }
.cancel { justify-self: center; }
```

### Slide to confirm

Every destructive action. Drag the knob past 90% of the track to confirm; let go before that and it springs back. A
tap animates the knob part of the way and back, to show what to do. The knob is a focusable button where Enter or →
confirms, so the slide is never the only way. Under Reduce Motion the hint is a highlight, not a movement. The
dialog's first focus goes to Cancel (`autofocus`), never to the knob, or an Enter meant for something else would
destroy at once.

```css
.slide { position: relative; height: 46px; border-radius: 999px; display: grid; place-items: center;
  background: color-mix(in srgb, var(--red) 12%, transparent); touch-action: none; user-select: none; }
.slide-label { color: var(--red); font-weight: 500; pointer-events: none; }
.slide-knob { position: absolute; left: 4px; top: 4px; width: 38px; height: 38px; border: 0; border-radius: 50%;
  background: var(--red); color: var(--on-accent); font-size: 20px; line-height: 1; cursor: grab; touch-action: none;
  transform: translateX(var(--x, 0px)); }
.slide-knob:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.slide[data-state="drag"] .slide-knob { cursor: grabbing; }
.slide[data-state="back"] .slide-knob { transition: transform 320ms cubic-bezier(0.3, 1.5, 0.5, 1); }
.slide[data-state="hint"] .slide-knob { animation: slide-hint 700ms ease-in-out; }
@keyframes slide-hint { 40% { transform: translateX(56px); } }
@media (prefers-reduced-motion: reduce) {
  .slide[data-state="back"] .slide-knob { transition: none; }
  .slide[data-state="hint"] .slide-knob { animation: none;
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--red) 30%, transparent); }
}
```

```js
// Wires one .slide track. onConfirm runs once. Returns a cleanup function.
export function slideToConfirm(track, onConfirm, { threshold = 0.9, tapSlop = 4 } = {}) {
  const knob = track.querySelector('.slide-knob');
  let x = 0, max = 0, startX = 0, dragging = false, moved = false, done = false, hintTimer = 0;
  const setX = (v) => { x = v; knob.style.setProperty('--x', `${v}px`); };
  const setState = (s) => { track.dataset.state = s; };
  const measure = () => { max = track.clientWidth - knob.offsetWidth - 2 * knob.offsetLeft; };

  function confirm() {
    if (done) return;
    done = true;
    measure(); setX(max); setState('done');
    knob.setAttribute('aria-disabled', 'true');
    onConfirm();
  }
  function hint() {
    setX(0); setState('idle');
    void knob.offsetWidth;                                  // reflow, so a repeated tap restarts the animation
    setState('hint');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => { if (!done) setState('idle'); }, 700);
  }
  function onDown(e) {
    if (done || e.button > 0) return;
    if (e.target !== knob) { hint(); return; }              // a tap on the track teaches too
    measure(); startX = e.clientX - x; dragging = true; moved = false;
    knob.setPointerCapture(e.pointerId); setState('drag');
  }
  function onMove(e) {
    if (!dragging) return;
    const v = Math.min(max, Math.max(0, e.clientX - startX));
    if (v > tapSlop) moved = true;
    setX(v);
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    if (x >= max * threshold) confirm();
    else if (!moved) hint();
    else { setState('back'); setX(0); }                    // spring back
  }
  function onCancel() { if (dragging) { dragging = false; setState('back'); setX(0); } }
  function onKey(e) {
    if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); confirm(); }
  }
  function onClick(e) { if (e.detail === 0) confirm(); }   // activation without a pointer: screen readers, Space

  track.addEventListener('pointerdown', onDown);
  knob.addEventListener('click', onClick);
  knob.addEventListener('pointermove', onMove);
  knob.addEventListener('pointerup', onUp);
  knob.addEventListener('pointercancel', onCancel);
  knob.addEventListener('keydown', onKey);
  return () => {
    clearTimeout(hintTimer);
    track.removeEventListener('pointerdown', onDown);
    knob.removeEventListener('click', onClick);
    knob.removeEventListener('pointermove', onMove);
    knob.removeEventListener('pointerup', onUp);
    knob.removeEventListener('pointercancel', onCancel);
    knob.removeEventListener('keydown', onKey);
  };
}
```

**React:** `useEffect(() => slideToConfirm(trackRef.current, onConfirm), [onConfirm]);` Keep `onConfirm` stable
(`useCallback`), or a re-render mid-drag rewires the track. The result state is the same dialog with a `done` flag,
not a second dialog or a toast.

**Common mistakes:**
- **Shadow and clip on one element.** `clip-path` and `box-shadow` on the same box: the shadow disappears, and the
  dialog sits flat on the scrim.
- **The slide as the only way.** Without a keyboard path the action is unreachable by keyboard and switch users.
- **Focus on the knob when the dialog opens.** An Enter meant for something else destroys at once.
- **No `touch-action: none`.** On a phone the page scrolls instead of the knob moving.
- **A confirm that fires twice.** A drag that ends past the threshold and a key press both reach `onConfirm`.

## 9. Settings panes

**When:** preferences in a desktop-style app, or any settings screen with more than one group.

**Serves:** "**Whitespace groups:**", "Copy is the product's language" and "**Say it once.**".

A sidebar (about 176px, on a ground slightly darker than the pane) lists the panes; the selected one is
`--accent-soft` with accent text, and the pane's title is in the title bar. Rows are grouped on a surface (radius 10)
under a small `--ink2` label. Each row is a sentence on the left and one control on the right: a switch, a stepper, a
button or a status word. Explanations go in the row's 12px meta line, never in a paragraph above the group. Changes
apply at once: no Save button.

```html
<p class="group-label">Notify me when</p>
<div class="group">
  <div class="setting">
    <span class="what">
      <span class="title">An agent asks a question</span>
      <span class="meta">If you answer it in the app first, the notification is not sent</span>
    </span>
    <button class="switch" role="switch" aria-checked="true" aria-label="An agent asks a question"></button>
  </div>
  <div class="setting">
    <span class="what"><span class="title">Remind me after</span></span>
    <span class="stepper"><button aria-label="Less">−</button><output>5 min</output><button aria-label="More">+</button></span>
  </div>
</div>
```

```css
.group-label { font-size: 12px; color: var(--ink2); margin: 20px 0 6px 12px; }
.group { background: var(--surface); border-radius: 10px; }
.setting { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; align-items: center;
  padding: 10px 12px; min-height: 44px; }
.setting + .setting { border-top: 1px solid var(--line); }
.switch { width: 38px; height: 22px; border-radius: 11px; border: 0; background: var(--line2); position: relative; }
.switch[aria-checked="true"] { background: var(--green); }
.switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%;
  background: #fff; box-shadow: 0 1px 2px rgb(0 0 0 / 0.2); transition: transform 150ms; }
.switch[aria-checked="true"]::after { transform: translateX(16px); }
```

**React:** one `<Setting title meta control />` component, so every row has the same grid; the switch toggles
`aria-checked` from state.

**Common mistake:** a paragraph of help above each group and labels ending in a colon ("Notifications:"). The
explanation belongs on the row it explains, and the label is a sentence.

## 10. The empty state that teaches the next step

**When:** a screen with nothing to show yet, especially on first run. The empty screen is the setup guide.

**Serves:** "No void under a list" (give the empty list a state that teaches the next action).

A column about 560px wide, centred in the window: a title that says the situation, one line on what the screen will
show, and the steps left as numbered rows, each with its one action. A step already done is quiet with its number
filled.

```html
<section class="empty">
  <h1>No tasks yet</h1>
  <p class="lede">Tasks show up here as they start, with what waits on you at the top.</p>
  <ol class="steps panel">
    <li class="row done"><span class="n">1</span><span class="title">Connect a repository</span><span class="action"></span></li>
    <li class="row"><span class="n">2</span><span class="title">Start your first task</span><button class="btn primary action">Start task</button></li>
    <li class="row"><span class="n">3</span><span class="title">Turn on notifications</span><button class="btn action">Turn on</button></li>
  </ol>
</section>
```

```css
.empty { max-width: 560px; margin: 12vh auto 0; }
.empty .lede { color: var(--ink2); }
.steps { list-style: none; padding: 0; }
.steps .row { display: grid; grid-template-columns: 24px minmax(0, 1fr) 104px; gap: 12px; align-items: center;
  padding: 12px 16px; }
.steps .n { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; font-size: 11px;
  box-shadow: inset 0 0 0 1px var(--line2); }
.steps .done { color: var(--ink2); }
.steps .done .n { background: var(--ink2); color: var(--surface); box-shadow: none; }
```

**React:** derive the steps from real state (is a repository connected?), so the page updates as the user goes; the
first step not done gets the primary button.

**Common mistake:** an illustration, "Nothing here yet" and a generic "Get started" button. It says nothing about the
situation and hides how many steps are left.

## 11. Context menu with a snooze submenu

**When:** actions on a row or card, on right-click and on a "…" button. Snooze applies to anything that waits on the
user.

**Serves:** "Overlays escape their container", "**Hover and selection fills are inset and rounded;**" and "**Say it
once.**".

About 236px wide, `--raised`, radius 10, 5px padding. Items are 24px tall with 10px side padding; the highlighted
item is a solid accent fill with `--on-accent` text. Groups are split by a hairline inset 8px. Shortcuts and submenu
arrows sit on the right in `--ink3`. The destructive item is last, in `--red`, and ends in an ellipsis because it
opens a dialog. "Snooze ›" opens a submenu: 1 hour, Tomorrow at 9:00, Monday at 9:00, Until it changes, a hairline,
then "Pick a date…". Snoozed items come back on their own; a "3 snoozed" text button opens their list.

```html
<div class="menu" role="menu" popover id="row-menu">
  <button role="menuitem">Open <kbd>↩</kbd></button>
  <button role="menuitem">Copy branch name <kbd>⌘C</kbd></button>
  <hr>
  <button role="menuitem" id="snooze-item" popovertarget="snooze-menu" aria-haspopup="menu">Snooze <span class="sub">›</span></button>
  <hr>
  <button role="menuitem" class="danger">Close workspace…</button>
</div>
<div class="menu" role="menu" popover id="snooze-menu">
  <button role="menuitem">1 hour</button>
  <button role="menuitem">Tomorrow at 9:00</button>
  <button role="menuitem">Monday at 9:00</button>
  <button role="menuitem">Until it changes</button>
  <hr>
  <button role="menuitem">Pick a date…</button>
</div>
```

```css
.menu { margin: 0; inset: auto; color: var(--ink);                                   /* reset [popover] */
  box-sizing: border-box; width: 236px; padding: 5px; border: 0; border-radius: 10px; background: var(--raised);
  box-shadow: var(--shadow-menu), 0 0 0 0.5px var(--line2); }
.menu [role="menuitem"] { display: flex; justify-content: space-between; align-items: center; width: 100%;
  height: 24px; padding: 0 10px; border: 0; border-radius: 5px; background: none; color: var(--ink); text-align: left; }
.menu [role="menuitem"]:is(:hover, :focus-visible) { background: var(--accent); color: var(--on-accent); outline: none; }
.menu [role="menuitem"]:is(:hover, :focus-visible) :is(kbd, .sub) { color: inherit; }
.menu kbd, .menu .sub { font: inherit; color: var(--ink3); }
.menu hr { border: 0; border-top: 1px solid var(--line); margin: 5px 8px; }
.menu .danger { color: var(--red); }
```

```js
const rowMenu = document.getElementById('row-menu'), snooze = document.getElementById('snooze-menu');
const item = document.getElementById('snooze-item');
function placeAt(menu, x, y) {                     // keep it inside the viewport: flip left or up near an edge
  const w = 236, h = menu.scrollHeight || 200;
  menu.style.left = `${x + w > innerWidth - 8 ? Math.max(8, x - w) : x}px`;
  menu.style.top = `${y + h > innerHeight - 8 ? Math.max(8, innerHeight - 8 - h) : y}px`;
}
row.addEventListener('contextmenu', (e) =>   /* row: the row element; a "…" button does the same on click */ { e.preventDefault(); placeAt(rowMenu, e.clientX, e.clientY); rowMenu.showPopover(); });
snooze.addEventListener('beforetoggle', (e) => {   // the submenu opens beside its item; popovertarget nests it,
  if (e.newState !== 'open') return;               // so opening it keeps the parent menu open
  const r = item.getBoundingClientRect();
  placeAt(snooze, r.right + 2, r.top - 5);
});
snooze.addEventListener('toggle', (e) => item.setAttribute('aria-expanded', String(e.newState === 'open')));
```

Keyboard: ↑↓ move, → opens the submenu and focuses its first item, ← and Esc close it, Enter activates, typing a
letter jumps to the item. A tested primitive (the platform's own menu, or an accessible menu library) is better than
hand-rolled focus handling.

**React:** render the menu in a portal or with the popover API, never as a child of the row: the row's panel clips
its corners with `overflow: hidden`.

**Common mistake:** the menu nested inside the clipped panel, so its bottom is cut off on the last rows. The other
giveaway is the destructive item in the middle of the list, or "Delete" without the ellipsis when it opens a dialog.

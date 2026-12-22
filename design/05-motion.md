# 05 · Motion

Status: **hypothesis**, revised once after the motion research came in (see "What the
research changed" at the end). Storyboards are on the board (03 press, 04 menu,
05 dialog) and the timings run for real in 07 Live specimen.

Evidence references point into `research/motion-and-perception.md` (M, with its
section number) and `research/base-ui-1.9.0.md` (B).

## 1. Rules

1. **Frequency decides.** What is used constantly appears in one frame: menus, select
   lists, highlights, anything from the keyboard. What interrupts occasionally may
   make an entrance: dialogs, popovers, drawers, toasts.
   *Apple's guidance is to avoid motion on frequent interactions; the Windows desktop
   guide allows about 100 ms for frequent operations; native menus on macOS are
   described as appearing with no animation. (M4)*
2. **Input is never eased.** Press-down, hover highlight and focus ring land in the
   same frame as the input. Only the recovery is animated.
   *Feedback should start within 50 ms and never later than 100 ms. Measured
   thresholds for noticing delay on a direct tap are around 69 ms. (M1)*
3. **Entrances come from the anchor.** When a surface does animate in, it grows from
   the thing that summoned it, starting at 97% size, never from nothing.
   *Radix Themes starts at 0.97 with 5px of travel; starting from scale 0 breaks the
   sense that the surface is a solid object. (M3) Base UI supplies the origin as
   `--transform-origin`. (B2)*
4. **What makes an entrance leaves faster than it came, and in place.** Exits are a short
   fade with no travel. A drawer is the exception: it goes back the way it came.
   *Published systems run exits at half to two-thirds of the entrance: Radix Themes
   dialogs 200 in, 100 out; Material 225 in, 195 out. (M2)*
5. **The keyboard gets no motion where Base UI says that it was the keyboard**: a menu, a
   popover or a tooltip opens and closes in one frame. Select, combobox, autocomplete and
   navigation menu open in one frame and fade on Escape. Dialogs, drawers, toasts, panels
   and switches move as they do for a pointer. (H11)
   *Expert guidance (M4), and Base UI already marks keyboard opens and dismissals
   with `data-instant` on Menu. (B, verified in `MenuRoot.tsx`)*
6. **Everything can be interrupted.** CSS transitions on `data-starting-style` and
   `data-ending-style`, never keyframes for enter and exit.
   *Base UI's handbook recommends transitions because they can be cancelled midway
   (B5.2). Interruptibility is the first principle of Apple's fluid-interfaces talk.
   (M3)*
7. **Nothing a finger or pointer is dragging has a transition on it.**
   *The threshold for noticing lag while dragging is around 11 ms, which only
   per-frame tracking can meet. (M1)*
8. **Reduced motion removes travel, not feedback.** Scale and translation go to
   zero. Opacity fades of 100 to 200 ms stay.
   *Apple: replace movement with fades. WCAG 2.3.3 does not count opacity as motion.
   (M5) Base UI leaves this entirely to the stylesheet. (B8)*
9. **No springs with bounce.** Damping is 1.0. The only exception is a drawer
   released with velocity.
   *Apple and Material both reserve overshoot for motion that carries momentum from a
   gesture. (M3)*

## 2. Timing

Entrance curve: `--briar-ease-out`, `cubic-bezier(0.23, 1, 0.32, 1)`. It also carries the
fade of a popover and a dialog on the way out. Every other fade, and backdrops: linear.
Internal motion: `ease` for the highlight, `ease-in-out` for the rest.

| Surface | Enter | Exit | Travel | Range the research supports |
| --- | --- | --- | --- | --- |
| Button press | 0 ms down | 120 ms up | 1px | feedback under 50 ms; micro-feedback 50 to 100 ms (M1, M2) |
| Menu item highlight | 0 ms | 0 ms | none | 0 ms (M4) |
| Focus ring | 0 ms | 0 ms | none | |
| Menu, context menu, select, combobox list | 0 ms | 100 ms fade | none | open 0 ms, close fade 100 to 150 ms (M4) |
| Chosen menu item (not built, H12) | blink: 60 ms off, 60 ms on | | none | sequence corroborated, durations not documented (M4) |
| Popover, preview card | 150 ms | 100 ms | scale 0.97 → 1 from the anchor. Exit: none | 100 to 150 in, 0 to 100 out (M2) |
| Tooltip, first | 600 ms wait, then 120 ms fade | 80 ms | none | wait 500 to 700 ms (M4) |
| Tooltip, next within 400 ms | 0 ms | 0 ms | none | 0 to 100 ms, no animation (M4, M9) |
| Tooltip on keyboard focus | 0 ms | 0 ms | none | 0 ms (M4) |
| Dialog popup | 200 ms | 140 ms | rise 8px, scale 0.98 → 1. Exit: none | 200 to 250 in, 100 to 200 out (M2) |
| Dialog backdrop | 250 ms | 200 ms | none | |
| Switch thumb | 160 ms | 160 ms | 12px slide. None under reduced motion | Base UI demo: 150 ms |
| Accordion, collapsible | 150 ms | 150 ms | height | Base UI demo: 150 ms ease-out |
| Tabs indicator | 150 ms | | slide | Base UI demo: 150 ms |
| Drawer | follows the finger, per frame; 350 ms when opened by a press | 250 ms, scaled by release speed | 1:1 | 250 to 400 in, 200 to 300 out; 500 is above what two sources call slow (M2) |
| Toast | 300 ms rise and fade | 150 ms fade in place, or onward in the direction of a flick | its own height | enter 240 to 400 ms (M2) |
| Scroll area bar | 0 ms | 200 ms fade, 400 ms after you stop | none | |
| Progress fill | 200 ms linear between steps | | width | Base UI demo: 500 ms |
| Navigation popup between titles | 0 ms (150 ms with internal motion) | 100 ms fade | none by default | Base UI demo: 350 ms |

For comparison, Base UI's own docs demos use 100 ms ease-out with scale 0.98 for every
popup in both directions, 150 ms for backdrops, and `transition: none` under
`[data-instant]` and for a select opened over its trigger (B7).

## 3. Storyboards

### A press (board 03)

| Moment | What changes | Duration |
| --- | --- | --- |
| Pointer arrives | Edge darkens one step | 0 ms |
| Pointer down | Sinks 1px, contact shadow removed, face darkens | 0 ms |
| Held | Nothing | |
| Release | Rises. The action fires at the start of the rise | 120 ms |
| Keyboard focus | Ring appears 2px outside the edge | 0 ms |

### A menu (board 04)

| Moment | What changes | Duration |
| --- | --- | --- |
| Pointer down on trigger | Trigger sinks and stays down. Menu is there, complete | 0 ms |
| Open | Left edges meet, 4px apart. Trigger text and item text share a vertical line | |
| Pointer over an item | Highlight moves with it | 0 ms |
| Item chosen (not built, H12) | Its highlight switches off, then on | 60 ms + 60 ms |
| Leaving | Menu fades in place. Trigger has already risen | 100 ms |
| By keyboard | Identical, first item highlighted, and no fade on close | 0 ms |

### A dialog (board 05)

| Moment | What changes | Duration |
| --- | --- | --- |
| Starting style | Backdrop clear. Popup at opacity 0, 8px low, scale 0.98 | 0 ms |
| Arriving | Popup rises and fades in. Backdrop dims on its own clock | 200 ms and 250 ms |
| Open | Focus is on the safe choice for destructive dialogs | |
| Leaving | Popup fades where it stands. Backdrop clears | 140 ms and 200 ms |

### Still to draw

Popover (the one surface that uses the grow-from-anchor entrance), tooltip group
timing, toast stack, drawer drag and release, accordion, tabs indicator, select over
its trigger.

## 4. How this maps to Base UI

| Need | Hook |
| --- | --- |
| Enter and exit styles | `[data-starting-style]`, `[data-ending-style]` on Popup and Backdrop |
| Grow from the anchor | `transform-origin: var(--transform-origin)` on the Popup |
| Which side the popup is on | `data-side`, `data-align` |
| Skip animation | `[data-instant]` on the Popup. Value names the reason: `click` (keyboard), `dismiss`, `focus`, `delay`, `trigger-change`, `group` |
| Select opened over its trigger | `data-side="none"` while `alignItemWithTrigger` is active |
| Trigger stays pressed while open | `data-popup-open` on the Trigger |
| Tooltip timing | Trigger `delay` (default 600), Provider `timeout` (default 400) |
| Panel height | `--accordion-panel-height`, `--collapsible-panel-height` |
| Tab indicator | `--active-tab-left`, `--active-tab-width` and the rest |
| Drawer drag | `--drawer-swipe-movement-y`, `--drawer-swipe-strength`, `data-swiping` |
| Toast stack | `--toast-index`, `--toast-offset-y`, `data-expanded`, `data-behind` |

Exit animations need no extra work. Base UI keeps a closing popup mounted until
`element.getAnimations()` reports every animation finished (B5.4).

## 5. Things that need a small amount of code

- **The blink.** Base UI closes a menu as soon as an item is clicked. The blink needs
  the chosen item marked (for example `data-briar-chosen`, set in the item's click
  handler) and the popup's fade delayed by 120 ms only in that case:
  `.Popup:has([data-briar-chosen])[data-ending-style] { transition-delay: 120ms }`.
  Not yet prototyped against Base UI itself.
- **Reduced motion.** Every distance and every duration of a movement is multiplied by
  `--briar-travel`, which `prefers-reduced-motion: reduce` sets to 0. Fades are not.
- **Coverage of `data-instant`.** Watched frame by frame with real keys: Menu, Menubar,
  Popover and Tooltip say when it was the keyboard. Select, Combobox, Autocomplete and
  Navigation Menu do not on Escape. Dialog, Drawer, Toast, Switch and the panels have
  nothing to go by.

## 6. Internal motion

Decided (D7): additive, off by default, one token. `--briar-internal-motion: 1` on the
root or on any subtree.

| What | Travels | Duration | Never travels |
| --- | --- | --- | --- |
| Menu and select highlight | from the row you left to the row you are on | 120 ms, `ease` | first appearance, return after leaving, arrow keys |
| Tabs indicator | to the chosen tab | 150 ms, `ease-in-out` | |
| Navigation popup | from one title to the next, and its size with it | 150 ms, `ease-in-out` | first appearance |

- Scope: every value derived from a token, these two durations among them, is declared
  again on every Briar part, so the token works on a subtree (H31). A portaled popup is
  outside any subtree; the token goes on its Positioner. (Before this, a subtree value
  was ignored: the durations were worked out once, on the root.)
- State changes at once. `data-highlighted`, focus and ARIA are never delayed; only the
  painted block moves.
- Under reduced motion nothing travels. On a device that cannot hover the highlight does
  not either; the line under a tab and the navigation popup do.
- Built as one block per popup moved by `translate` (H23); the combobox and
  autocomplete lists use the same block. Still to build: toggle group thumb, radio
  group.

Timing basis: `research/stability-and-internal-motion.md`, part B. The 120 ms figure
is derived from published neighbours (Radix Themes 100, Base UI 150, a 200 ms ceiling),
not taken from one source.

## 7. What the research changed

The first storyboard had every popup, menus included, scaling in over 150 ms. The
research does not support that for menus. Three independent kinds of source say
frequently used surfaces should not animate in: platform guidance (Apple, Windows),
observed native behaviour (macOS menus appear at once and fade out), and practitioners.
The menu storyboard was redrawn with no entrance, and the grow-from-anchor entrance
now belongs to popovers and preview cards only.

It also removed a number from the brief's vocabulary: the "400 ms Doherty threshold"
does not appear in the 1982 paper it is attributed to, so nothing here cites it.

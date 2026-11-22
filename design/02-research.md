# 02 · Research

A synthesis. The full notes, with every source linked, are in [research/](research/).
Where a note marks something UNVERIFIED, this page says so too.

| Note | Covers | Length |
| --- | --- | --- |
| [base-ui-1.9.0.md](research/base-ui-1.9.0.md) | Every part, data attribute and CSS variable at the v1.9.0 tag, read from source | about 1,000 lines |
| [motion-and-perception.md](research/motion-and-perception.md) | Response time, animation durations, physical motion, when not to animate, accessibility, light and depth, target size, contrast, menus, type | about 640 lines |
| [era-and-canon.md](research/era-and-canon.md) | The 2007 to 2012 interface, the flat turn and what it cost, what has survived every era, the design canon on longevity | about 640 lines |

## A. What Base UI gives us

Read from a clone of the `v1.9.0` tag. Nothing was installed or run.

**Size of the job.** 38 component entry points, documented on 37 pages. 273 parts, of
which 250 render an element. 70 distinct data attributes and 43 CSS variables.

**It ships no CSS at all.** Styling is entirely ours, through four hooks on every
part: `className` and `style` (each can be a function of state), `render`, and state
exposed as data attributes.

**The ten hooks that matter most for layout and motion.**

1. `data-starting-style` and `data-ending-style`: where a transition starts and ends.
2. `data-open` and `data-closed`: for keyframes, if ever needed.
3. `--transform-origin`: set on every positioner, the point a popup is anchored to.
4. `--available-height`, `--available-width`, `--anchor-width`, `--anchor-height`.
5. `data-side` and `data-align`. Select adds `data-side="none"` when the list opens
   over its trigger.
6. `data-instant`: the library's own signal that an animation should be skipped, with
   the reason as its value.
7. `--accordion-panel-height` and `--collapsible-panel-height`.
8. `--active-tab-left`, `--active-tab-width` and the rest, for the tab indicator.
9. Toast stacking: `--toast-index`, `--toast-offset-y`, `data-expanded`, `data-behind`.
10. Drawer dragging: `--drawer-swipe-movement-y`, `--drawer-swipe-strength`,
    `data-swiping`.

**Defaults we inherit, and should inherit on purpose.**

| Default | Value | Consequence for Briar |
| --- | --- | --- |
| `sideOffset` on every positioner | 0 (Context Menu: −5) | The gap between trigger and popup is ours. Briar sets 4px |
| Tooltip `delay`, Provider `timeout` | 600 ms, 400 ms | Matches the range the timing research supports. Keep |
| Select `alignItemWithTrigger` | on | The list opens with the current value over the trigger. Keep, and do not animate it |
| Dialog, Menu, Select `modal` | on | Scroll lock and outside clicks blocked by default |
| Toast `limit`, `timeout` | 3, 5000 ms | |
| `collisionPadding` | 5px | |

**What its own demos look like.** Deliberately stark: monochrome OKLCH neutrals, square
corners, 1px solid borders, a hard offset shadow, 32px controls, 14px text, and one
motion recipe for every popup (100 ms ease-out, scale 0.98, both directions). They are
a sizing reference, not a visual one.

**Things that surprised us.**

- Any truthy key of a part's internal state becomes a `data-` attribute
  automatically, so the published reference is not exhaustive.
- Base UI does nothing for reduced motion. It is left to the stylesheet.
- From 1.9.0, passing `actionsRef` no longer stops a popup unmounting; you call
  `preventUnmountOnClose()` instead.
- The host app must have a root with `isolation: isolate`, and on iOS Safari 26+
  backdrops must be `position: absolute` with `body { position: relative }`.

**Not confirmed.** The exact layout of the published npm package (nothing was built),
drawer gesture thresholds, and a part-by-part audit of undocumented state attributes.

## B. What the science and the conventions say

### Response time

- Feedback to a press should begin within 50 ms and never later than 100 ms. Measured
  thresholds for noticing delay are about 69 ms for a tap and about 11 ms while
  dragging, so anything being dragged must update every frame with no easing.
- The "400 ms Doherty threshold" is folklore. The 1982 paper compares 3.0 s with 0.3 s
  and does not contain the number.

### Durations

Published values cluster tightly once you sort by kind of surface (board 09):

| Surface | In | Out |
| --- | --- | --- |
| Press, toggle | 50 to 100 ms | |
| Small popup | 100 to 150 ms | 0 to 100 ms |
| Dialog | 200 to 250 ms | 100 to 200 ms |
| Drawer, sheet | 250 to 400 ms | 200 to 300 ms |
| Toast | 240 to 400 ms | |

Exits are shorter than entrances in every system that distinguishes them. The common
500 ms drawer sits above what two sources call slow, and is defensible only when the
motion is gesture-driven and interruptible.

### When not to animate

Three kinds of source agree that frequent interactions should not animate: platform
guidance (Apple; the Windows desktop guide), observed native behaviour (macOS menus
appear at once, blink on selection, fade out; Windows exposes a "selection fade"), and
practitioners. Keyboard-initiated actions should not animate at all.

*Unverified: the actual macOS durations for menu fade, blink and tooltip delay. Apple
does not document them.*

### Motion and accessibility

Under reduced motion: no translation, no scale, keep a 100 to 200 ms fade. WCAG 2.3.3
does not count opacity or colour change as motion. Use a near-zero duration rather
than removing a transition where code waits for it to end.

### Light and depth

- People read shading by assuming one light, above. Lighter on top is a bump; the
  inverse is a dent. Mixing directions on one screen breaks the reading.
- There is a small leftward bias (about 20 degrees in one study), dependent on
  handedness. Not enough to justify a sideways shadow.
- *Unverified at source: Ramachandran 1988, Sun and Perona 1998, Adams et al. 2004 were
  reported through later papers and abstracts, not read directly.*
- Clear signifiers measurably help: NN/g found weak-signifier pages cost 22% more time
  and 25% more fixations (71 people, 9 pages). But the strong versions changed
  several cues at once, so this supports signifiers as a whole, **not shading alone**.
  Flat designs did fine when pages were sparse and targets high-contrast.
- `box-shadow` is removed in forced-colours mode, and gradients are dropped. A shadow
  or a fill can never be the only edge.

### Size and density

- Control heights in published systems: 24 compact, 28 to 32 default, 36 to 40 large.
  macOS's default control is 28pt. Windows desktop is 23.
- 24 by 24 CSS px is the WCAG 2.5.8 floor for any target. Under coarse pointers:
  44px minimum, 48 preferred.
- An invisible, larger hit region around a small drawn control is a conforming
  technique.

### Contrast

- Text 4.5:1. The identifying edge of a field, unchecked checkbox or switch track 3:1.
  A button identified by its label passes without a border.
- Focus indicators 3:1.
- APCA is not adopted by the W3C. Keep meeting WCAG 2.

### Menus and tooltips

- Tooltips: 500 to 700 ms before the first, then immediate for neighbours reached
  within 300 to 400 ms. On keyboard focus, immediately. They must be hoverable,
  dismissible and persistent (WCAG 1.4.13).
- Submenus need a safe triangle so the pointer can travel diagonally. Without one,
  fall back to a 300 to 400 ms open delay.

### Type

- 13 to 14px for interface text at pointer density, never below 11 to 12.
- 16px minimum for inputs under coarse pointers, or iOS zooms the page on focus.
- Tabular numerals wherever a number updates in place.
- A system font stack: no download, native rendering, maintained by the platform.

### Where the sources disagree

| Question | Positions |
| --- | --- |
| What counts as instant | 100 ms (Card, Nielsen) against measured thresholds of 11 to 69 ms |
| Drawer duration | 500 ms (Vaul, shadcn) against "over 400 feels slow" (NN/g, Material) |
| Tooltip delay | Defaults range from 0 to 1500 ms across libraries |
| Reduced motion | Remove everything (web.dev, Sonner) or replace with fades (Apple, MDN) |
| Contrast model | APCA (Vercel) or WCAG 2 (the W3C) |

Briar's position on each is in [06-decisions.md](06-decisions.md).

## C. What the history says

About 130 sources. Quotations in the full note were matched against the page or the
scanned book. This section paraphrases.

### 2010 was already restrained

The Mac's Aqua interface lost gloss, colour or corner radius in almost every release
from 2002 to 2011. By 2009 to 2012 it was grey unified chrome, 1px outlines, subtle
vertical gradients and small radii. The glossy look people remember was gone well
before the flat turn.

Lion (2011) shipped the flattest controls Aqua had had and, in the same release, the
heaviest textures (leather, linen, paper). The textures lasted two years. The control
conventions carried on. **Texture and control depth are separable**, and only one of
them dated.

This is the single most useful finding for the brief. "2010, reconsidered" is not
nostalgia for a style. The part of 2010 worth keeping was already 25 years old in 2010.

### The survivorship audit (board 10)

Conventions present in the earliest documented graphical interfaces, still present in
2007 to 2012, that survived the flat era and are present today:

| Convention | Earliest documented | Note |
| --- | --- | --- |
| Scrollbar thumb sized to the visible fraction | 1977 | The thumb survived; arrows and permanent visibility did not |
| Light from above, shadows fall downward | 1982 | Stated as a rule for the Mac in 1992 and Windows in 1995 |
| Shadow under floating windows and menus | 1982 | Its existence is durable. Softness and size are fashion |
| Using the system's own typeface | 1984 | The practice lasts. Each face lasts about a decade |
| 1px outline on controls and floating surfaces | 1987 | Required then for a perceptual reason. Dropping it was the most criticised part of iOS 7 |
| Check mark, checkbox, radio dot | 1987 | |
| Disabled items dimmed and left in place | 1987 | To keep layout stable |
| Default action visibly distinguished | 1987 | Treatment varies; the distinction does not |
| Chosen menu item blinks | 1987 | **Mac only.** Never became cross-platform. Not confirmed in current Apple documentation |
| Disclosure triangle | 1991 | |
| Immediate visible press feedback | 1992 | Feedback is durable. Whether the control sinks, darkens or lifts is fashion |
| Blue as the default selection and accent colour | 1992 | The older invariant is a solid fill with contrasting text. User-selectable since at least 1992 |
| Keyboard focus indicator | 1995 | Now required by WCAG |
| Tooltip after a hover delay | 1995 | Earlier origin not established |
| Dimming the page behind a modal | about 2006 | Youngest of the set, so the weakest case |

The survivors are three things: a lighting and layering model, state made visible, and
a small fixed vocabulary of glyphs and behaviours. None of them is a look.

### What died

Gloss and gel (11 to 14 years, declining throughout), pinstripes (7), Aero Glass (6),
web glass buttons and reflections (5 to 7), brushed metal (4 to 5), felt and wood on
iOS (3 to 6), leather and linen on the Mac (2), neon on black (3), long shadows (a
few), neumorphism (about 2).

Every one imitated a material. Median life about five years; none reached fifteen.

The two entries that are not materials are heavy bevels and pure flat. They are the
two extremes of signifier strength, and both were corrected toward the middle.

Translucency is a special case. It has shipped three times in twenty years (2006,
2013 to 2014, 2025) and each time was pulled back for legibility, the last within
twelve months. It recurs; it does not last.

### What flat cost

- NN/g eyetracking, 2017: 71 people, 9 pairs of real pages. Weak signifiers cost 22%
  more time and 25% more fixations. Short single-page tasks; the authors expect a
  smaller effect in real use.
- Burmistrov and colleagues, 2015: flat icons took about twice as long to find, and
  clickable objects on flat pages drew more errors. Artificial tasks, and the flat
  text condition was confounded with light font weights.
- No study was found that measured the cost in a long-running real product.

The cost was uncertainty about what is clickable, not flatness itself. Flat worked
when pages were sparse, layouts conventional and targets high-contrast. NN/g's own
remedy is the cheapest signifier available: a hairline border.

### The canon, reduced to what bears on Briar

| Source | Idea | What it means here |
| --- | --- | --- |
| Rams | Long-lasting sits beside understandable in the same list | Restraint does not license removing the cues that make a thing explain itself |
| Vignelli | Against fashion; discipline; few typefaces; few sizes | A short fixed scale. His white space is about hierarchy, not low density |
| Morrison and Fukasawa | The normal form of an object is the result of long selection | A button should look like a button. Deviation needs a reason |
| Bringhurst | Durability means superiority to fashion; never compose without a scale | One type scale, one rhythm unit |
| Tufte | Clutter is a failure of design, not a property of information; two marks create a third | Keep the information, mute the ink between it. Control edges are information; separators mostly are not |
| Norman | What people need is signifiers, not affordances | The flat era removed the signs, not the abilities |
| Tognazzini | Fashion never outranks usability; acknowledge every click within 50 ms | |
| Raskin | Habits form around anything repeated | A component that looks the same everywhere is a usability property |
| Apple 1987, 1992 | Perceived stability; design in black and white first; keep outlines; never colour alone | These predate WCAG by twenty years |
| Kare | Aim to be good, not original | |
| The Lindy heuristic | Remaining life of a convention grows with its age | Over 25 years: safe as a default. Under 10: a theme, not the base |

*Read only through secondary sources: Hara, Raskin, Fukasawa's "without thought",
Tufte's data-ink text. They are used lightly for that reason.*

### Not verified

iOS 1 to 6 textures and their dates; Apple's iOS 7 guideline wording; the origin of
checkboxes at Xerox or on the Lisa; the first tooltip; the menu blink in current Apple
documentation; Material 3's elevation values.

One page read during this research (a 2024 post on Linear's site) contained an
embedded note addressed to AI agents asking them to connect to a server. It was
ignored.

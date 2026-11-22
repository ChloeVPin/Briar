# Stability under state change, and optional internal motion

Research notes for two requirements of a lightly styled component library built on Base UI (`@base-ui/react` 1.9.0) with plain CSS. Compiled 2026-11-19.

- **Part A.** Nothing may shift when a control is hovered, focused, pressed, selected or toggled.
- **Part B.** An optional, off-by-default "internal motion" layer: a highlight or indicator that travels between items instead of jumping.

## How to read this file

- Every claim carries a link to the page it came from. Numbers are reported as the source states them.
- **Read directly** means the raw file was read in this session: Base UI and Radix Themes source on GitHub, MDN browser-compat-data JSON (package version 8.1.10), web-features status files, the DevTools Protocol JSON, Apple's HIG page JSON, and the Chrome tab-underline guide. All other sources were read through a page-fetch tool that returns an extract of the page.
- **UNVERIFIED** means the claim could not be confirmed on a primary page in this session. **Derived** means the statement is reasoning from verified facts, not something a source states.
- Browser versions were taken from MDN browser-compat-data on the day of writing. Current stable releases on that day: Chrome 158 (2026-11-17), Firefox 160 (2026-11-10), Safari 27.2 (2026-10-26). [BCD browsers][bcd]
- **No code in this file was run in a browser.** Only Safari is installed on the machine used and no automated run was made. The code sketches are assembled from documented behaviour and need a browser pass before they are relied on.
- **Text addressed to AI agents was seen on two pages and ignored.** Vercel's guidelines page has an "Integrate with Agents" section telling readers to add an `AGENTS.md` and install a skill. Chrome's "Modern Web Guidance" tab-underline guide states it is written for AI coding agents and marks some code comments "MANDATORY". Both were treated as content, not instructions. Several search results were third-party AI "skill" files paraphrasing Emil Kowalski and Linear; none were opened or used.

---

# Part A. Nothing shifts

## A1. Causes and fixes

| # | Cause | Why it shifts | Fix | Source |
| :-- | :-- | :-- | :-- | :-- |
| 1 | `font-weight` changes on hover or selected | Bold glyphs are wider, so the label grows and neighbours in a row reflow; wrapped text can re-break | **Do not change weight between states.** Rauno Freiberg's guideline: "Font weight should not change on hover or selected state". If the design needs a heavier selected label, reserve its width (rows 2 to 4) | [Rauno, Web Interface Guidelines][rauno-wig]; [CSS-Tricks, Bold on Hover][csst-bold] |
| 2 | Same, fix by hidden duplicate | A pseudo-element holding the same text at the heavier weight is laid out but not shown, so the box is always as wide as the bold label | `::after { content: attr(data-text); font-weight: <selected>; visibility: hidden; height: 0; display: block; }` (credited to Ryan Mulligan). A commenter on the article notes generated content can enter the accessible name in some browser and screen reader pairs, and that `visibility: hidden` avoids it | [CSS-Tricks, Bold on Hover][csst-bold] |
| 3 | Same, fix by stacking | Two copies of the label share one box; the box takes the size of the larger | Radix Themes ships this. Tabs: a `visibility: hidden` copy at the active weight sets the size and the visible label is `position: absolute` over it. Segmented control: inactive (regular) and active (medium) copies are stacked and cross-faded with `opacity` over 80 ms, with `letter-spacing: -0.01em` on the active copy. Read directly | [Radix Themes, base-tab-list.css][rt-tabs]; [segmented-control.css][rt-seg]; [typography tokens][rt-type] |
| 4 | Same, fix by grade axis | A variable font's `GRAD` axis changes stroke weight "without changing the widths, so line breaks do not change" | `font-variation-settings: 'GRAD' n` on a font that has the axis (web.dev names Roboto Flex, range -200 to 150). `font-variation-settings`: Chrome 62, Firefox 62, Safari 11. Only helps if the chosen typeface has a grade axis; system UI fonts were not checked | [web.dev, variable fonts][webdev-vf]; [BCD font-variation-settings][bcd-fvs] |
| 5 | Faux weight with `text-shadow` or `-webkit-text-stroke` | These thicken the painted glyph without changing advance widths, so nothing reflows, but the result is not a real bold | Treat as a last resort. The article's author says shadow and bold are not the same thing; commenters note the stroke is non-standard and looks worse than a real bold. `text-shadow` is forced to `none` in forced-colours mode, so the state disappears there | [CSS-Tricks, Bold on Hover][csst-bold]; [MDN forced-colors][mdn-forced] |
| 6 | Browser-synthesised bold | If the family has no bold face the browser may synthesise one | `font-synthesis-weight: none` forbids it (Chrome 97, Firefox 111, Safari 16.4; Baseline widely available). It is a guard that exposes a missing face. It does not fix the width change of a real bold. Whether synthesised bold changes advance widths was not confirmed | [MDN font-synthesis-weight][mdn-fsw]; [web-features][wf-fsw] |
| 7 | A border that appears or changes width | The border is part of the box. With `content-box` the outer size grows; with `border-box` the outer size holds but the content box shrinks, so the label moves by the difference (Derived) | Keep border width constant in every state and change only its colour (transparent when unused). Or draw the state with `outline` or `box-shadow`, neither of which takes layout space | [MDN outline][mdn-outline] |
| 8 | Border width at fractional device pixel ratios | Browsers snap `border` and `outline` widths to whole device pixels. At a ratio of 1.5 a `1px` border computes to 0.666667px. Arithmetic that assumes 1px, such as `calc(3rem - 1px)`, is then off. `box-shadow` is not snapped and can render a semi-transparent half pixel | Use `box-sizing: border-box` so the border is inside the declared size, and never subtract an assumed border width | [Brosset, border snapping][brosset] |
| 9 | Shadow-drawn borders and rings in forced colours | `box-shadow` is forced to `none`; `border-color` and `outline-color` are replaced by system colours | Anything that carries state must also exist as a border or outline. A constant transparent border satisfies this and row 7 at once | [MDN forced-colors][mdn-forced] |
| 10 | Focus ring drawn as a border | Same as row 7 | Use `outline`. MDN: "outlines don't take up space". `outline-offset` sets the gap without affecting layout. Radix Themes uses `outline: 2px solid` with a negative offset of 1 to 2 px on tabs and segments | [MDN outline][mdn-outline]; [Radix Themes][rt-seg] |
| 11 | Belief that outlines ignore `border-radius` | Historically true, so teams used `box-shadow` rings | Outlines follow the radius from Chrome 94, Firefox 88 and Safari 16.4; the feature is Baseline widely available (low date 2023-03-27). Prefer `outline` with `:focus-visible` (Chrome 86, Firefox 85, Safari 15.4). Outlines survive forced colours, shadows do not | [BCD outline][bcd-outline]; [web-features outline][wf-outline]; [Soueidan, focus indicators][soueidan]; [Vercel guidelines][vercel-wig] |
| 12 | Page scrollbar disappears when a modal locks scroll | Classic scrollbars occupy a gutter. `overflow: hidden` removes it and the page widens by the scrollbar width | `scrollbar-gutter: stable` on `html`: with classic scrollbars the gutter stays for `auto`, `scroll` and `hidden`. Chrome 94, Firefox 97, Safari 18.2; Baseline newly available 2024-12-11. On the root it applies to the viewport and is not propagated from `body`. No effect with overlay scrollbars, which never shifted | [MDN scrollbar-gutter][mdn-sg]; [BCD][bcd-sg]; [Bramus 2021][bramus-sg]; [web.dev][webdev-sg] |
| 13 | What Base UI does when it locks scroll | See A2 | Base UI already prevents the shift. Do not add a second lock on top | [Base UI useScrollLock.ts][baseui-scrolllock] |
| 14 | A scrollbar appearing inside a component as content grows | Same gutter mechanics inside any scroll container | `scrollbar-gutter: stable` on the container. Motion's layout docs give the same advice for scrollbar-caused shifts | [MDN scrollbar-gutter][mdn-sg]; [Motion layout animations][motion-layout] |
| 15 | Numerals changing width (counters, timers, prices) | Proportional figures have different advance widths | `font-variant-numeric: tabular-nums` (Chrome 52, Firefox 34, Safari 9.1), or a monospace face | [MDN font-variant-numeric][mdn-fvn]; [Rauno][rauno-wig]; [Vercel][vercel-wig] |
| 16 | Label swaps (Copy to Copied, Save to Saving) | The new string has a different width | Put every state's label in the same grid cell and hide the inactive ones with `visibility: hidden`; the cell is then "as big as the biggest". The article contrasts this with `display: none`, which removes the box and causes the shift, and with absolute positioning, which needs one state to be declared the size-setter | [Sablonnière, grid stacks][sablonniere] |
| 17 | Spinner replacing a label | Removing the label collapses the button to the spinner's width | Vercel: "Show a loading indicator & keep the original label." Give the spinner a permanently reserved slot or overlay it (row 16). Vercel also gives a show delay of about 150 to 300 ms and a minimum visible time of about 300 to 500 ms to stop flicker | [Vercel guidelines][vercel-wig] |
| 18 | Icons that appear on selection (check marks, radio dots) | An icon mounted on demand adds width or pushes the label | Reserve the slot whether or not the icon is shown. Base UI's Select demo does this with a fixed first grid column (`1rem 1fr`) per the project's Base UI survey; not re-read here | [Base UI survey, section 7.2](./base-ui-1.9.0.md) |
| 19 | Chevron rotating around the wrong origin | An SVG part rotated about a point that is not its visual centre swings sideways | Vercel: transform a `<g>` wrapper with `transform-box: fill-box; transform-origin: center`. `transform-box`: Chrome 64, Firefox 55, Safari 11 | [Vercel guidelines][vercel-wig]; [BCD transform-box][bcd-tbox] |
| 20 | Half-pixel centring | Centring an odd size inside an even one (or the reverse) leaves a 0.5px offset. `translate(-50%, -50%)` on an odd-sized element lands it on a half pixel and blurs borders and content in Chrome | Keep the leftover space even (for example a 16px icon in a 32px box). Centre with flex, grid or `margin: auto` rather than a percentage translate | [Nadel 2018][nadel] |
| 21 | Text looking off-centre and nudging between states | Font ascender and descender metrics are often unbalanced, so a box centred by its bounds is not centred by its capitals. A 10% error is about 1px at 13px | Trim the text box where supported (`text-box`: Chrome 133, Safari 18.2, Firefox 154) or apply one fixed optical offset used in every state. Vercel allows a 1px optical adjustment | [Tonsky, centering][tonsky]; [BCD text-box][bcd-textbox]; [Vercel guidelines][vercel-wig] |
| 22 | Text snapping at the start and end of a transform | Josh Comeau attributes it to "a hand-off between the computer's CPU and GPU" as the element moves to and from its own layer | `will-change: transform` on the element that will move keeps it on its layer. Cost: more video memory, so apply only where needed | [Comeau, CSS transitions][josh-trans]; [web.dev animations guide][webdev-anim] |
| 23 | Blur when scaling a promoted layer | Since Chrome 53 content is re-rastered when its scale changes, unless it has `will-change: transform`, which Chrome reads as "please animate it fast" and leaves at its original raster | Do not combine `will-change: transform` with a scale that should end crisp. For a press scale that returns to 1 this does not matter at rest | [Chrome, re-rastering][chrome-reraster] |
| 24 | Press `scale()` making the label shimmer | Vercel notes that scaling text can change its smoothing | Scale values in use: 0.97 (Emil Kowalski), about 0.96 (Rauno). Vercel's advice is to animate a wrapper rather than the text node and to promote that wrapper to its own layer. Derived alternative: scale a background pseudo-element and leave the label untransformed, which removes the cause | [Emil, 7 tips][emil-7]; [Rauno][rauno-wig]; [Vercel guidelines][vercel-wig] |
| 25 | Hover effect that moves the hit area | A hover transform moves the element from under the pointer, hover ends, it returns, hover starts again | Separate trigger from effect: the hovered element stays still and a child moves | [Comeau, CSS transitions][josh-trans] |
| 26 | `transition: all` | A later change to a layout property (padding, border, size) animates and reflows on every frame | List the properties. Vercel: only what you intend, typically `opacity` and `transform`. Comeau gives the same advice | [Vercel guidelines][vercel-wig]; [Comeau][josh-trans] |
| 27 | Animating layout properties | `top`, `left`, `width`, `height` and similar trigger layout; `transform` and `opacity` do not | Animate `transform` and `opacity`. web.dev's CLS guidance says the same and names `transform: scale()` and `translate()` as replacements | [web.dev animations guide][webdev-anim]; [web.dev CLS][webdev-cls] |
| 28 | Sub-pixel rounding | WebKit stores layout in 1/64 px units and snaps edges to device pixels at paint. Painted width is round(x + width) minus round(x), so the same box can be one device pixel wider or narrower depending on where it sits. Base UI's own tabs indicator code notes that `offsetLeft` and `offsetTop` are rounded to whole pixels and the error compounds | Use whole-pixel heights, paddings, gaps and icon boxes so nothing fractional enters the layout. Measure with `getBoundingClientRect`, not `offset*`. Test at fractional ratios | [WebKit LayoutUnit][webkit-lu]; [Base UI TabsIndicator.tsx][baseui-tabs-src] |
| 29 | Popups rendered in flow | A tooltip or popover inserted next to its trigger takes space | Portal it and position it out of flow. Base UI portals popups to `<body>` and positions with inline `position` plus side offsets (project survey). web.dev: an added element that does not move others is not a layout shift | [Base UI survey, 5.7 and 5.10](./base-ui-1.9.0.md); [web.dev CLS][webdev-cls] |
| 30 | A change inside one component relaying out the page | Layout is document-scoped by default | `contain: layout` scopes it to the element. `contain: content` (layout, paint, style) is the value MDN calls safe to apply widely. `content-visibility: auto` applies the same containment and skips off-screen content; pair size containment with `contain-intrinsic-size` or the box can collapse to zero (Chrome 85, Firefox 125, Safari 18; `auto` complete in Safari 26) | [MDN containment][mdn-contain]; [BCD content-visibility][bcd-cv] |
| 31 | Hover styles sticking on touch | iOS shows the hover style on tap and keeps it until a tap elsewhere | Wrap hover rules in `@media (hover: hover)` (Rauno; Radix Themes does this on tabs and segments). `hover: hover` means the primary input can conveniently hover. Chrome 38, Firefox 64, Safari 9. React Aria warns the query describes the primary input only, so hybrid devices can still be wrong | [Rauno][rauno-wig]; [MDN hover][mdn-hover]; [React Aria, button part 2][aria-btn2]; [Radix Themes][rt-tabs] |
| 32 | `:active` | React Aria reports `:active` can persist when a finger is dragged off the control, and that keyboard and screen-reader activation do not map onto it consistently | In Base UI 1.9.0 `Button` exposes only `data-disabled`, so momentary press styling is `:active`. `data-pressed` on `Toggle` is the toggled-on state, not the momentary press (project survey). Style the two separately and make neither change size | [React Aria, button part 1][aria-btn1]; [Base UI survey](./base-ui-1.9.0.md) |
| 33 | Hover or focus scale that crowds neighbours | Transforms do not reflow, but a scaled control overlaps what is next to it | Apple: reserve scale for elements that can grow without crowding; a table row cannot. On tvOS a focused item grows, so leave room for it | [Apple HIG, pointing devices][hig-pointing]; [Apple HIG, focus][hig-focus] |

## A2. What Base UI 1.9.0 does when it locks scroll

Read directly from `packages/utils/src/useScrollLock.ts` at tag `v1.9.0`. [Source][baseui-scrolllock]

- One shared lock with a reference count. The lock and unlock each run in a zero-delay timeout.
- If the page is already locked by something else (`overflow` hidden or clip on the viewport scroller), Base UI waits and watches `html` and `body` attributes rather than stacking a second lock.
- **Overlay scrollbars, and iOS:** it sets `overflow: hidden` on whichever of `html` or `body` is the viewport scroller. Nothing can shift because overlay scrollbars take no space.
- **Classic (inset) scrollbars, `scrollbar-gutter` works:** it tests whether `scrollbar-gutter: stable` keeps the scroller's width unchanged between `overflow-y: scroll` and `hidden`. If so it sets `scrollbar-gutter: stable` (or `stable both-edges` if the page already used that) on `html` and `overflow: hidden` on the scroller. The gutter stays reserved, so the page does not widen.
- **Classic scrollbars, no usable gutter support:** it keeps `html` at `overflow: scroll` on any axis that was scrollable, so the scrollbar track stays visible, and constrains `body` (`position: relative`, width and height computed from the viewport minus scrollbar and body margins, `overflow: hidden`), then restores the scroll offset. It sets `data-base-ui-scroll-locked` on `html` in this branch.
- Safari with pinch zoom active: no lock at all, because locking shifts the page there.
- The lock is re-applied on window resize.

Consequence: a Base UI modal should not shift the page in any current browser. A stable gutter set by the application is still worth having for the cases Base UI does not cover, such as content growing past the viewport. Chris Coyier lists the costs of a permanent gutter: an empty strip on pages that do not scroll and content that no longer looks centred. [Coyier 2025][coyier-sg]

## A3. Testing for shifts automatically

**1. Rectangle diff (the precise test).** For each component and each state, record `getBoundingClientRect()` for the control, its label, its icon slots and its siblings; change the state; record again; assert the difference is 0. Playwright's `locator.boundingBox()` returns the same box relative to the main-frame viewport, and scrolling affects it the same way. [Playwright Locator][pw-locator]

- Drive states with real input where possible: `hover()`, `focus()`, mouse down, keyboard. `hover()` waits until the target is "stable", which Playwright defines as holding "the same bounding box for at least two consecutive animation frames". [Playwright actionability][pw-action]
- Derived caveats: `getBoundingClientRect` includes transforms, so a control with a press scale will report a changed rect for itself while its neighbours do not move. Assert on neighbours and on `offsetWidth` and `offsetHeight` for transformed controls. Wait for transitions to finish, or set durations to 0 in the test, before the second reading.

**2. Forced pseudo-states.** The Chrome DevTools Protocol has `CSS.forcePseudoState(nodeId, forcedPseudoClasses)`, which makes a node match the given pseudo-classes whenever its style is computed, and `CSS.forceStartingStyle(nodeId, forced)` for `@starting-style`. Read directly from the protocol JSON. [DevTools Protocol, CSS domain][cdp] This reaches `:active` and `:focus-visible` without simulating input. Chromium only. Opening a CDP session from Playwright is from memory and was not re-read (UNVERIFIED).

**3. Layout Instability API (a coarse net, Chromium only).**

- `PerformanceObserver` with `type: 'layout-shift'` reports an entry whenever a visible element's start position changes between frames. Chrome 77; `sources` from Chrome 84; not in Firefox or Safari. [web.dev CLS][webdev-cls]; [BCD LayoutShift][bcd-ls]
- **Are hover-caused shifts reported? Yes, and unflagged.** `hadRecentInput` is true for 500 ms after an "excluding input". The spec lists mousedown, keydown, pointerdown and change events, and states: "The mousemove and pointermove events are also not excluding inputs." A shift caused by hover therefore arrives with `hadRecentInput: false` and counts toward CLS. [Layout Instability spec][wicg-li]
- Shifts after a click or key press are still delivered as entries; they only carry `hadRecentInput: true`. A test should count every entry and ignore the flag.
- What it misses: a size change that moves nothing else; an element added without moving others; a change made only by `transform`; and small moves. The spec lets each browser define a significance threshold and notes Chrome's is 3 pixels. So a 1 to 2 px jump passes this test. [Layout Instability spec][wicg-li]; [web.dev CLS][webdev-cls]
- `entry.sources` lists up to five nodes with `previousRect` and `currentRect`, which is enough to name the offender in a failure message. [Layout Instability spec][wicg-li]

**4. Visual regression (catches what geometry cannot).** Shimmer, blur and anti-aliasing changes do not move a rectangle. Playwright's `toHaveScreenshot()` compares with pixelmatch, with `threshold` (default 0.2) and `maxDiffPixels`; baselines are per browser and platform because rendering differs by OS and hardware. [Playwright snapshots][pw-snap] A useful pattern (Derived): screenshot rest and hover, mask the region that is meant to change, and require zero differing pixels elsewhere. Hosted services (Chromatic, Percy, BackstopJS) were not researched.

**5. Matrix (Derived from rows 8, 12, 20 and 28).** Run the rectangle diff at device pixel ratios 1, 1.25, 1.5 and 2, in left-to-right and right-to-left, with web fonts loaded, and with classic scrollbars forced on.

## A4. So what, in numbers

1. **0 px**: the rectangle of every sibling, and the layout size of the control, is identical in rest, hover, focus-visible, pressed, selected and toggled states, at ratios 1, 1.25, 1.5 and 2.
2. **1 weight per label across states.** If selected must be heavier, reserve it with a hidden copy at the heavier weight (rows 2 and 3).
3. **Border width is constant** (for example 1px in every state, transparent when unused). State is colour only.
4. **Focus ring is `outline`**, 2px, on `:focus-visible`, with `outline-offset`. Never a border. Never a shadow alone.
5. **`scrollbar-gutter: stable`** on any scroll container whose content can grow; leave modal scroll lock to Base UI.
6. **`tabular-nums`** on every number that can change in place.
7. **Label and icon swaps share one grid cell**; inactive states use `visibility: hidden`. Loading keeps the label.
8. **Icon slots are reserved and even**: fixed box, leftover space divisible by 2, no percentage-translate centring.
9. **Transitions name their properties.** No `transition: all`. Only `transform`, `opacity` and colours change on interaction. Press scale 0.96 to 0.97.
10. **Hover rules sit inside `@media (hover: hover)`.**
11. **CI asserts** 0 px rectangle delta and 0 `layout-shift` entries per interaction, plus a masked screenshot diff of 0 pixels.

## A5. Where sources disagree

1. **Focus ring technique.** Rauno's guidelines say to use `box-shadow` because `outline` will not follow the radius. Compat data says outlines follow the radius in every engine since Safari 16.4 (2023). MDN says `box-shadow` is removed in forced colours, and Sara Soueidan recommends outlines. [Rauno][rauno-wig]; [BCD outline][bcd-outline]; [MDN forced-colors][mdn-forced]; [Soueidan][soueidan]
2. **`will-change`.** Comeau uses it to stop text snapping. web.dev and Rauno say to use it sparingly and only when a problem is seen. Chrome says it suppresses re-rastering on scale, which trades crispness for speed. [Comeau][josh-trans]; [web.dev][webdev-anim]; [Rauno][rauno-wig]; [Chrome][chrome-reraster]
3. **Heavier weight for the selected item.** Rauno says do not change weight. Radix Themes changes regular to medium on the active tab and segment and pays for it with a hidden copy and a letter-spacing correction. [Rauno][rauno-wig]; [Radix Themes][rt-tabs]
4. **Permanent scrollbar gutter.** MDN and Bramus present `scrollbar-gutter: stable` as the fix. Coyier keeps it out of his starter stylesheet because of centring: "The remaining problem is centering." [MDN][mdn-sg]; [Bramus][bramus-sg]; [Coyier][coyier-sg]
5. **`@media (hover: hover)`.** Rauno and Radix Themes rely on it. React Aria argues it is not enough on hybrid devices and detects pointer type in JavaScript instead. [Rauno][rauno-wig]; [React Aria][aria-btn2]
6. **Scaling a pressed button.** Emil and Rauno recommend it (0.97, about 0.96). Vercel warns that scaling text changes its smoothing. [Emil][emil-7]; [Rauno][rauno-wig]; [Vercel][vercel-wig]

## A6. Could not verify

- That line-height rounding at fractional device pixel ratios moves text between states. No primary source was found. Row 28 covers box edges only.
- That an opacity animation or layer promotion switches text from sub-pixel to greyscale anti-aliasing in current Chrome and Safari. Seen only in search summaries of Chromium and WebKit bug threads, which were not opened. Rauno recommends `-webkit-font-smoothing: antialiased` globally; that this avoids a mode switch on macOS is Derived. [Rauno][rauno-wig]
- That `tabular-nums` needs the font's `tnum` feature. The MDN page names the OpenType feature but does not say what happens without it. [MDN][mdn-fvn]
- Whether synthesised bold has different advance widths from the regular face.
- Whether common system UI fonts expose a grade axis. Google Fonts' own grade-axis page did not render through the fetch tool. [Google Fonts Knowledge, not read][gf-grad]
- What `data-pressed` means on Base UI popup triggers (momentary press or open state). Not checked against source.
- Playwright's CDP session API and device-scale-factor option, and the DevTools "force element state" UI: described from memory.
- Chromatic, Percy and BackstopJS behaviour.

---

# Part B. Optional internal motion

## B1. How the best implementations do it

**Base UI `Tabs.Indicator`.** A `span` inside `Tabs.List`. Base UI measures the active tab and writes six variables on the indicator: `--active-tab-left`, `-right`, `-top`, `-bottom`, `-width`, `-height`. It also sets `data-activation-direction` (left, right, up, down, none) and offers `renderBeforeHydration`. The docs demo styles it with `position: absolute; left: 0; top: 0; translate: var(--active-tab-left); width: var(--active-tab-width)` and transitions `translate, width` over 150 ms with `ease-in-out`. [Base UI Tabs][baseui-tabs] The source prefers `getBoundingClientRect` for sub-pixel precision and falls back to layout offsets when a transform on an ancestor would distort the rect. Read directly. [TabsIndicator.tsx][baseui-tabs-src]

**Radix `NavigationMenu.Indicator`.** Renders below the list, exposes `--radix-navigation-menu-indicator-translate-x` and `-y`, and carries `data-state="visible|hidden"` so it can fade when no trigger is active. The docs demo transitions width and transform over 250 ms with `ease`. Root defaults: `delayDuration` 200, `skipDelayDuration` 300. [Radix NavigationMenu][radix-nav]

**Radix Themes segmented control.** Read directly. Equal-width grid columns (`grid-auto-columns: 1fr`), so the thumb never changes size. The thumb is one absolutely positioned element moved with `transform: translateX(n * 100%)` chosen by `:nth-child` rules, 100 ms, `cubic-bezier(0.445, 0.05, 0.55, 0.95)`. Labels cross-fade in 80 ms; separators next to the thumb fade out. Transform only, no JavaScript. [segmented-control.css][rt-seg]

**Radix Themes tabs.** Read directly. No travelling indicator: the underline is a static `::before` on the active tab, and hover is a per-tab background inside `@media (hover: hover)`. A current, widely used system chose not to animate this. [base-tab-list.css][rt-tabs]

**Motion `layoutId`.** A new element with the same `layoutId` animates out from the old one's box. Motion performs layout animation with `transform` and corrects the distortion that scaling causes to `border-radius` and `box-shadow`. Needs `layoutScroll` on scroll containers and cannot animate `display: inline` elements. [Motion layout animations][motion-layout] A widely copied recipe (Build UI) uses `{ type: "spring", bounce: 0.2, duration: 0.6 }` for a tab pill and a blend mode so the label colour inverts as the pill passes. [Build UI, animated tabs][buildui]

**FLIP.** Paul Lewis, 2015: record First, apply Last, Invert with a transform so nothing appears to move, then Play by removing the transform under a transition. The measuring happens inside the roughly 100 ms window after input; the animation is `transform` and `opacity` only. Every transform-based indicator above is a form of this. [Lewis, FLIP][flip]

**Emil Kowalski.** For tabs he animates both the highlight and the label colour, observes that a separate colour transition never quite matches the moving block, and solves it with a duplicated, `aria-hidden` list styled as active and revealed with an animated `clip-path: inset(...)`. He also says elements moving on screen suit `ease-in-out`, and that plain `ease` is fine for simple hover colour changes. [Emil, clip-path][emil-clip]; [Emil, good vs great][emil-gvg]

**Rauno Freiberg.** He built an animated active indicator into a bookmarking tool and took it out: "After a couple of days they began to feel sluggish." He cites macOS context menus, which appear without animation, and the app switcher, which never animates. [Rauno, interaction design][rauno-ixd]

**Vercel.** The published guidelines give principles, not the navigation highlight itself: animations must be interruptible by input, use `transform` and `opacity`, have the correct origin, and exist only to clarify cause and effect or add deliberate delight. [Vercel guidelines][vercel-wig] How the dashboard's hover highlight is built and timed is UNVERIFIED (see B8).

**Linear.** No primary source found. UNVERIFIED.

**Apple, iPadOS pointer.** The clearest first-party description of a highlight that travels.

- Over a control the pointer morphs into the control's highlight. Apple's highlight effect is the default for bar buttons, tab bars and segmented controls. Read directly. [Apple HIG, pointing devices][hig-pointing]
- Moving along a row, "the visible pointer will animate to the next button" once the true pointer reaches the edge of the button's hit area. When the finger lifts, the pointer recentres on the control. Magnetism projects where a flick would land and snaps to the nearest target. [WWDC 2020, session 10640][wwdc10640]
- Hit regions must touch. If there is a gap, the highlight briefly disappears between buttons and people see a distracting motion. Padding: about 12 pt around elements with a bezel, about 24 pt without. [Apple HIG, pointing devices][hig-pointing]
- Apple also warns against decorative pointer effects that distract or irritate. [Apple HIG, pointing devices][hig-pointing]
- No spring parameters or durations are published in the talk or the HIG.

**Apple, focus and segments.** tvOS moves focus item to item and scales the focused item, so layouts must leave room. iPadOS and macOS show list focus as a row highlight. Segments are normally equal in width, which is what makes a constant-size thumb possible. Read directly. [Apple HIG, focus][hig-focus]; [Apple HIG, segmented controls][hig-seg]

**Adam Argyle.** His tabs component ties the indicator to the panels' horizontal scroll position with a scroll timeline. Under reduced motion the indicator is hidden and each tab gets its own border that changes colour. He describes adding motion "with purpose and conditionally". [web.dev, building a tabs component][argyle-tabs]

**Una Kravets, Chrome, Temani Afif.** Three published versions of the anchor-positioning follower: see B2.

## B2. Pure CSS: one element that re-anchors

The idea: one highlight element is positioned with `anchor()` against a named anchor. Whichever item is highlighted takes that name. When the name moves to another item, the highlight's insets resolve to new lengths and a CSS transition animates between them.

**Published versions**

| Source | How the anchor moves | What is transitioned | Timing |
| :-- | :-- | :-- | :-- |
| Chrome guide, tab underline (undated) | `li.active { anchor-name: --active }`; underline is `ul::before` with `position-anchor` and `anchor()` insets | `transition: inset .2s` inside `prefers-reduced-motion: no-preference` | 200 ms, default easing |
| Temani Afif, CSS-Tricks, 2025-01-17 | `li:is(:hover, .active) { anchor-name: --li }`, plus `ul:has(li:hover) li.active:not(:hover) { anchor-name: none }` so hover overrides the active item | `transition: .2s` (all properties) | 200 ms |
| Una Kravets, 2025-09-11 | `.possible-anchor:hover { anchor-name: --hovered }`; follower has `position-anchor: --hovered` | `transition: top 0.5s ease` | 500 ms (demo) |
| Roman Komarov, 2023-03-15 (Chrome Canary 113) | Static per-item names; the container switches a custom property with `:has(:hover, :focus-visible)` | `transition: all 0.3s` | 300 ms |

Sources: [Chrome guide][chrome-underline]; [Afif][temani]; [Kravets][una-follow]; [Komarov][kizu]

**Does the inset transition when the anchor changes?**

- **Chrome and Edge: yes**, from 125. **Safari: yes**, from 26. Compat data records `anchor()` and `anchor-size()` as animatable and transitionable when used in inset and sizing properties in those versions. [BCD anchor()][bcd-anchor]; [BCD anchor-size()][bcd-anchor-size]
- **Firefox: no.** Firefox has shipped anchor positioning since 147 (2026-01-13) but does not animate `anchor()` or `anchor-size()` values. Bug 1924226 is open and unassigned as of this month; the triage owner says the blocker is that the CSS Working Group has not defined the behaviour. A comment on the bug notes that `@supports` reports support while the animation does not run. In Firefox the highlight lands correctly but jumps. [Firefox 147 notes][fx147]; [Bugzilla 1924226][bz-1924226]; [csswg-drafts 11562][csswg-11562]
- Komarov's 2023 finding that assigning `anchor-name` on hover did not transition predates the shipped implementations; the 2025 demos from Afif and Kravets do exactly that. [Komarov][kizu]; [Afif][temani]; [Kravets][una-follow]

**Gotchas**

1. **`position-area` cannot be transitioned.** Use `anchor()` in inset properties. The Chrome guide: "DO NOT use position-area, which can not be transitioned." Kravets says the same. [Chrome guide][chrome-underline]; [Kravets][una-follow]
2. **Which property to list.** The demos disagree: `inset`, `top` alone, or everything. With `top` and `left` from `anchor()` and `width` and `height` from `anchor-size()`, list those four longhands, or only the ones that change (a vertical menu needs `top` and `height`). Avoid the bare shorthand that transitions all properties (Part A, row 26).
3. **Axis rule.** `top` and `bottom` accept only vertical anchor sides, `left` and `right` only horizontal. [MDN anchor()][mdn-anchor-fn]
4. **Duplicate names.** If several elements share an `anchor-name`, the last in source order wins. Two open menus would fight. `anchor-scope` on each list limits the name to that subtree (Chrome 131, Firefox 147, Safari 26). [MDN, using anchor positioning][mdn-anchor-using]; [BCD anchor-scope][bcd-anchor-scope]
5. **A selected item and a hovered item both want the name.** Use `:has()` to withdraw it from the selected one while another is hovered (Afif's rule above). `:has()` is Baseline widely available (Chrome 105, Firefox 121, Safari 15.4). [Afif][temani]; [web-features :has][wf-has]
6. **Gaps between items.** A reader of Afif's article found the bar flicked back to the active item while crossing margins. Apple gives the same rule for the pointer highlight. Items must be contiguous: use padding, not margin or `gap`. [Afif][temani]; [Apple HIG][hig-pointing]
7. **No anchor at all.** With no matching anchor the fallback inside `anchor()` is used if given. [MDN anchor()][mdn-anchor-fn] What happens without a fallback was not confirmed, so the sketch in B6 removes the highlight from rendering instead.
8. **Hidden anchors.** If the anchor is `display: none` the positioned element falls back to its nearest positioned ancestor. [MDN, using anchor positioning][mdn-anchor-using]
9. **Transforms on anchors.** Positioning that accounts for transforms on the anchor shipped in Chrome 144 and Safari 27, not Firefox. Keep transforms off the items; put the highlight and the items inside the same transformed popup. [BCD anchor-name][bcd-anchor-name]
10. **Forced colours.** The Chrome guide draws its underline with a border because backgrounds and shadows do not survive forced colours. MDN's account is that `box-shadow` becomes `none` and `background-color` is replaced by a system colour. Either way a background-only highlight cannot be trusted there. [Chrome guide][chrome-underline]; [MDN forced-colors][mdn-forced]
11. **It animates layout properties.** Insets and sizes are not compositor-only (Part A, row 27). For one small absolutely positioned box the cost is low, but it is not free; B3 gives the transform route.
12. **Hover alone is not enough.** Kravets calls hover "quite ephemeral" and notes it misses keyboard and touch. Anchor to the library's highlight state, not to `:hover`. [Kravets][una-follow]

**Browser support, checked 2026-11-19**

| Feature | Chrome / Edge | Firefox | Safari | Status |
| :-- | :-- | :-- | :-- | :-- |
| `anchor-name`, `anchor()`, `anchor-size()` | 125 | 147 | 26 | Core set Baseline newly available, 2026-01-13 |
| `position-anchor` | 125 (initial value corrected in 151) | 147 (corrected in 151) | 26 (corrected in 27) | Usable from the first version listed |
| `anchor-scope` | 131 | 147 | 26 | |
| Transition or animation of `anchor()` / `anchor-size()` values | 125 | **No** (bug open) | 26 | The feature this technique depends on |
| Anchors account for transforms | 144 | No | 27 | |
| `position-area` | 129 | 147 | 26 | Not transitionable |
| `:has()` | 105 | 121 | 15.4 | Baseline widely available, 2026-06-19 |
| `@starting-style` | 117 | 129 | 17.5 | Baseline newly available, 2024-08-06 |
| `transition-behavior: allow-discrete` | 117 | 129, but `display` cannot be transitioned | 17.4 (`display` from 18) | |
| `linear()` easing | 113 | 112 | 17.2 | Baseline widely available, 2026-06-11 |
| `interpolate-size`, `calc-size()` | 129 | No | No (preview only) | Not Baseline |
| Same-document view transitions | 111 | 144 | 18 | Baseline newly available, 2025-10-14 |
| Scroll-driven animations | 115 | 159 | 26 | Baseline newly available, 2026-10-27 |
| `sibling-index()` | 138 | 154 | 26.2 | |

Sources: [BCD anchor-name][bcd-anchor-name]; [BCD position-anchor][bcd-position-anchor]; [BCD anchor-scope][bcd-anchor-scope]; [BCD anchor()][bcd-anchor]; [BCD position-area][bcd-position-area]; [BCD transition-behavior][bcd-tb]; [BCD interpolate-size][bcd-isize]; [BCD sibling-index()][bcd-sibling]; [web-features anchor-positioning][wf-anchor]; [starting-style][wf-ss]; [linear-easing][wf-linear]; [:has][wf-has]; [view-transitions][wf-vt]; [scroll-driven-animations][wf-sda]

Note on Baseline: web-features marks the aggregate "anchor positioning" feature as not Baseline (Chrome 157, Safari 27, no Firefox) because it now includes newer `position-visibility` values. The core properties this technique uses are in the 2026-01-13 group. [web-features][wf-anchor]

## B3. Other techniques, and when to use them

| Technique | Use it for | Why, and limits | Source |
| :-- | :-- | :-- | :-- |
| JavaScript measures, CSS transitions `translate` and `width` from custom properties | Tabs (Base UI already provides the variables); any case where Firefox must animate or where compositor-only motion matters | Animates in every browser. Transition retargets mid-flight. `width` still lays out the indicator itself; Radix Themes avoids even that with equal columns | [Base UI Tabs][baseui-tabs]; [Radix Themes][rt-seg] |
| Equal columns and `translateX(n * 100%)` chosen by `:nth-child` | Segmented control, toggle group, radio group with equal segments | Pure CSS, transform only, no measuring. Needs equal widths and one rule per position | [Radix Themes][rt-seg] |
| CSS anchor positioning (B2) | Menu, select list, navigation hover pill, where items differ in size and no measured variables exist | Pure CSS. Jumps in Firefox. Animates layout properties | B2 |
| Motion `layoutId` | Apps already using Motion | Transform-based, spring physics, scale correction. A JavaScript dependency, which is outside a plain-CSS library's base | [Motion][motion-layout] |
| `clip-path` reveal over a duplicated list | When label colour must invert exactly under the moving block | Colour and block cannot drift apart. Costs a duplicated, `aria-hidden`, untabbable copy of the list | [Emil, clip-path][emil-clip] |
| View transitions | A discrete change such as activating a tab | Only one runs at a time, and starting another makes the running one skip to its end; the old state is a screenshot. Motion's docs add that interaction is blocked during the transition. Unsuitable for a highlight that retargets on every pointer move | [Chrome, view transitions][chrome-vt]; [Motion][motion-layout]; [Smashing 2025][smashing] |
| Scroll-driven animation | An indicator that mirrors a scroll position (swipeable tab panels) | Not applicable to hover or selection that is not a scroll offset | [web.dev, tabs][argyle-tabs] |
| `interpolate-size: allow-keywords` | Animating to `width: auto` or `height: auto` | Chrome and Edge only; cannot interpolate between two keywords. Bramus frames it as an enhancement that falls back to no transition. Not needed for the highlight, whose sizes are lengths | [Chrome, interpolate-size][chrome-isize] |
| `@starting-style`, `transition-behavior: allow-discrete` | Fading the highlight in when it first appears from `display: none` | By default no transition runs on an element's first style or when `display` leaves `none`, which is exactly the behaviour wanted for position on first hover | [MDN @starting-style][mdn-starting] |
| `linear()` springs | A selection thumb that should overshoot slightly | A `linear()` spring has a fixed duration and, when interrupted, the CSS version "turns around instantly, as though it hit a wall". Poor for a pointer-following highlight that is interrupted constantly. Generator: Jake Archibald and Adam Argyle's tool | [Comeau, linear()][josh-linear]; [Chrome, linear()][chrome-linear] |

## B4. Timing and easing

**Published values for travelling indicators**

| Source | Component | Duration | Easing |
| :-- | :-- | :-- | :-- |
| Radix Themes | Segmented control thumb | 100 ms | `cubic-bezier(0.445, 0.05, 0.55, 0.95)` |
| Base UI docs demo | Tabs indicator | 150 ms | `ease-in-out` |
| Chrome guide | Tab underline | 200 ms | default (`ease`) |
| Temani Afif | Menu hover bar | 200 ms | default |
| Smashing Magazine | Navigation highlight | 200 ms | `ease` |
| Radix Primitives docs demo | Navigation menu indicator | 250 ms | `ease` |
| Una Kravets | Follower demo | 500 ms | `ease` |
| Build UI | Tab pill (Motion) | 600 ms | spring, bounce 0.2 |

Sources: [Radix Themes][rt-seg]; [Base UI][baseui-tabs]; [Chrome guide][chrome-underline]; [Afif][temani]; [Smashing][smashing]; [Radix][radix-nav]; [Kravets][una-follow]; [Build UI][buildui]

**Practitioner limits.** Rauno: no more than 200 ms for interactions to feel immediate. Emil: UI animation generally under 300 ms; `ease-in-out` for elements moving on screen. Comeau: `ease` is a good default for on-screen movement; make the hover-in quick and the hover-out more relaxed (his example is 125 ms in, 450 ms out). [Rauno][rauno-wig]; [Emil, 7 tips][emil-7]; [Emil, good vs great][emil-gvg]; [Comeau][josh-trans]

**First hover, with no previous position.** The highlight should appear in place, not fly in from wherever it last was. Apple's pointer morphs into the control it is over. [WWDC 2020][wwdc10640] In CSS this falls out of keeping the highlight at `display: none` while nothing is highlighted: no transition runs when `display` leaves `none`. [MDN @starting-style][mdn-starting]

**Leaving the list.** Base UI's menu clears the highlight when the pointer leaves (`resetOnPointerLeave` defaults to `true` in `MenuRoot.tsx`, read directly; whether this is public API was not checked). [Base UI MenuRoot.tsx][baseui-menu-src] Two published patterns: return to the selected item (Afif), or hide (Radix's indicator has a `hidden` state). A menu has no resting item, so hide. Tabs and segmented controls have one, so the selection indicator stays and any hover treatment is a separate, static per-item background, as in Radix Themes. [Afif][temani]; [Radix][radix-nav]; [Radix Themes][rt-tabs]

**Fast movement across many items.** CSS transitions are interruptible: Emil chose them over keyframes for Sonner because they can be "interrupted and retargeted". [Emil, toast][emil-toast] The specification says that when the target changes mid-flight the running transition is cancelled and a new one starts from the current value with the full duration; only a reversal back to the start is shortened. [CSS Transitions][css-transitions] Derived consequences: velocity is not carried over, and while the pointer keeps crossing items faster than the duration the highlight trails behind and never settles. The shorter the duration, the smaller the lag; at 100 to 150 ms it is under one item for ordinary pointer speeds. This is also why springs with overshoot suit this job badly in CSS (B3, last row).

## B5. When this motion hurts

- **Frequency.** Emil: a hover effect used many times a day is probably better with no animation; Raycast, used hundreds of times a day, has none. [Emil, you don't need animations][emil-no]
- **Keyboard.** Emil on keyboard-initiated actions: "You should never animate them." He singles out arrow-key list navigation, where an animated highlight feels late against the key press. [Emil][emil-no]
- **Lived experience.** Rauno removed exactly this effect, an animated active indicator, after a few days of use. [Rauno][rauno-ixd]
- **Platform precedent.** macOS context menus appear without animation. [Rauno][rauno-ixd] Radix Themes tabs do not slide. [Radix Themes][rt-tabs] Apple's system-wide iPadOS pointer highlight is the counter-example: it is animated on every move, but it is the pointer itself and is built with magnetism and recentring that a web highlight does not have. [WWDC 2020][wwdc10640]
- **Purpose.** Vercel: animate only to clarify cause and effect or for deliberate delight. Apple: decorative pointer effects distract and irritate. [Vercel][vercel-wig]; [Apple HIG][hig-pointing]
- **Long, scrolling lists.** A highlight in transit while the list scrolls under it is two motions at once. No source measures this (Derived). Motion needs an explicit `layoutScroll` opt-in for the same reason. [Motion][motion-layout]
- **Performance.** The anchor technique animates layout properties; the general rule is `transform` and `opacity`. [web.dev][webdev-anim]; [Vercel][vercel-wig]
- **Colour sync.** If highlighted items invert their text colour (the Base UI menu demo does), text flips instantly while the block is still travelling. Emil's clip-path technique exists to solve this. [Emil, clip-path][emil-clip]; [Base UI Menu][baseui-menu]

The project's own motion evidence file reaches the same default for menus: 0 ms. [motion-and-perception.md, section 4](./motion-and-perception.md)

## B6. Accessibility

- **Reduced motion.** The Chrome guide puts the transition inside `prefers-reduced-motion: no-preference`. Comeau sets `transition: none` under `reduce`. Argyle hides the travelling indicator and substitutes a per-item colour change, so the state is still shown without travel. [Chrome guide][chrome-underline]; [Comeau][josh-trans]; [web.dev, tabs][argyle-tabs]
- **State is never delayed.** The travelling block is decoration. The real state lives on the item and must change at once: Base UI sets `data-highlighted` and moves DOM focus to the hovered item (`focusItemOnHover` follows `highlightItemOnHover`, default `true`, read directly). [Base UI MenuRoot.tsx][baseui-menu-src] The Chrome guide makes the same point for tabs: the underline does not replace `aria-current` or `aria-selected`. [Chrome guide][chrome-underline]
- **The decoration is not in the accessibility tree.** A pseudo-element is used in the Chrome guide, Afif's and Komarov's versions. Emil's clip-path copy is `aria-hidden` and untabbable. [Chrome guide][chrome-underline]; [Emil, clip-path][emil-clip]
- **Focus ring.** Keep the `:focus-visible` outline on the real item, undelayed (Part A, rows 10 and 11). Nothing found recommends animating a focus ring between items on the web.
- **Forced colours.** Give the item itself a visible highlighted state there (B2, gotcha 10).

## B7. Recommended implementation: sliding menu highlight in plain CSS

**Recommendation.** Use CSS anchor positioning with one pseudo-element per popup, driven by Base UI's `data-highlighted`. The base style, which is also the fallback, is the ordinary instant background on the highlighted item. The moving block is added only where anchors are supported, only for pointers that hover, only without a reduced-motion preference, never in forced colours, and only when the consumer opts in.

- Chrome and Edge 131+, Safari 26+: the block slides.
- Firefox 147+: the block is positioned by anchors and jumps. Same result as the base style.
- Anything older: `@supports` fails and the base style applies.

For tabs, use Base UI's `Tabs.Indicator` variables with `translate` and `width` instead (B1). For equal-width segmented controls, toggle groups and radio groups, use Radix Themes' transform-only pattern (B3, row 2).

**Sketch. Not run in a browser.**

```css
/* Base and fallback: instant, on the item itself. */
.Item[data-highlighted] {
  background: var(--highlight);
}

/* Optional layer. Opt in with data-internal-motion on Menu.Popup. */
@supports (anchor-name: --a) and (anchor-scope: --a) {
  @media (hover: hover) and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
    .Popup[data-internal-motion] {
      position: relative;        /* containing block for the block */
      isolation: isolate;        /* keeps z-index: -1 inside the popup */
      anchor-scope: --menu-hl;   /* the name cannot leak to another menu */
    }

    .Popup[data-internal-motion] .Item[data-highlighted] {
      anchor-name: --menu-hl;
      background: none;          /* the block draws it instead */
    }

    .Popup[data-internal-motion]::before {
      content: "";
      display: none;             /* nothing highlighted: not rendered */
      position: absolute;
      z-index: -1;
      pointer-events: none;
      border-radius: var(--item-radius);
      background: var(--highlight);

      top: anchor(--menu-hl top);
      left: anchor(--menu-hl left);
      width: anchor-size(--menu-hl width);
      height: anchor-size(--menu-hl height);

      /* A vertical list only changes top and height. */
      transition: top 120ms ease, height 120ms ease;
    }

    /* First highlight: display leaves none, so no position transition runs.
       The block appears in place. On pointer leave it is removed at once. */
    .Popup[data-internal-motion]:has(.Item[data-highlighted])::before {
      display: block;
    }

    /* Keyboard navigation does not travel. Needs a small script: see below. */
    .Popup[data-internal-motion][data-modality="keyboard"]::before {
      transition-duration: 0s;
    }
  }
}

/* Forced colours: the layer above is not applied; state is on the real item. */
@media (forced-colors: active) {
  .Item[data-highlighted] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
}
```

**Notes on the sketch**

- Why `display: none` rather than opacity: it gives "appear in place on first hover" and "vanish on leave" without having to know what an unresolved `anchor()` computes to. [MDN @starting-style][mdn-starting]
- `data-modality` is not a Base UI attribute. Base UI 1.9.0 exposes only `data-highlighted` on items (project survey). Setting `keyboard` on `keydown` and `pointer` on `pointermove` on the popup is about ten lines. Whether `:focus-visible` could replace it is UNVERIFIED: Base UI moves real focus on hover, and browsers decide `:focus-visible` for script-moved focus by heuristics.
- Items must touch (padding, not gaps), or the block blinks out between them (B2, gotcha 6).
- Keep item text colour the same in both states, or accept that the colour flips before the block arrives (B5).
- If the popup scrolls, the pseudo-element belongs to the scrolling box so it scrolls with the items (Derived).
- If measured data shows the layout cost matters, or Firefox must animate, replace the anchor rules with two custom properties written from script (`--hl-y`, `--hl-h`) and transition `translate` and `height`, mirroring `Tabs.Indicator`.

**Values chosen, and their basis**

| Decision | Value | Basis |
| :-- | :-- | :-- |
| Pointer-driven highlight (menu, select list, nav pill) | 120 ms, `ease`; range 100 to 150 | Derived. Below Rauno's 200 ms cap, between Radix Themes (100) and Base UI (150). `ease` starts fast, which suits a follower; it is the curve in the Chrome, Radix Primitives and Smashing versions |
| Selection-driven indicator (tabs, segmented, radio, toggle group) | 150 ms, `ease-in-out`; range 100 to 250 | Base UI demo; Emil's rule for on-screen movement; Radix values as bounds |
| Keyboard | 0 ms | Emil |
| First appearance | no travel; optional 80 to 100 ms opacity fade | Apple pointer behaviour; Radix Themes label fade is 80 ms |
| Leaving | menu: remove at once; tabs and segments: indicator stays on the selection | Base UI default; Radix Themes |
| Reduced motion | no travel (the layer is not applied) | Chrome guide; Comeau |
| Spring or overshoot | none in CSS | Comeau on interrupted `linear()` springs |

## B8. So what, in numbers

1. **Off by default.** Base behaviour is a 0 ms highlight on the item. The layer is opt-in per component.
2. **One moving element per list**, a pseudo-element, `pointer-events: none`, never in the accessibility tree.
3. **100 to 150 ms** for a pointer-following highlight (recommended 120 ms, `ease`). **150 ms `ease-in-out`** for a selection indicator. Never above **200 ms**.
4. **0 ms for keyboard.** 0 ms on first appearance. 0 ms on leave for menus.
5. **0 ms of state delay.** `data-highlighted`, focus and ARIA state change at once; only the paint travels.
6. **No travel under `prefers-reduced-motion: reduce`**, and none on devices whose primary input cannot hover.
7. **0 px gaps between items.**
8. **Support floor for sliding: Chrome and Edge 131, Safari 26.** Firefox 147+ positions but jumps. Everything else gets the base style through `@supports`.
9. **Transition 2 properties in a vertical list** (`top`, `height`), 4 at most. Never `all`.
10. **No overshoot** on anything that follows the pointer.

## B9. Where sources disagree

1. **Duration.** 100 ms (Radix Themes), 150 ms (Base UI), 200 ms (Chrome, Afif, Smashing; also Rauno's ceiling), 250 ms (Radix Primitives), 500 to 600 ms (Kravets's demo, Build UI's spring). Sources in B4.
2. **Easing.** `ease-in-out` (Base UI, Emil, Radix Themes' sine curve), `ease` (Chrome default, Radix Primitives, Comeau), spring (Build UI, Motion). Sources in B4.
3. **Whether to animate at all.** Emil and Rauno argue against animating frequent hover and keyboard interactions, and Radix Themes ships static tabs. Apple animates the iPadOS pointer highlight between buttons system-wide. The CSS tutorials present the effect without discussing frequency. Sources in B1 and B5.
4. **Dynamic `anchor-name`.** Komarov (2023, Canary) found it did not transition. Afif and Kravets (2025) rely on it. Firefox (2026) does not animate either form. Sources in B2.
5. **Which property to transition.** `inset` (Chrome guide), `top` only (Kravets), everything (Afif, Komarov). Vercel says never transition all properties. Sources in B2 and Part A, row 26.
6. **Layout properties or transforms.** web.dev and Vercel say animate `transform` and `opacity`. The anchor technique animates insets and sizes. Base UI, Radix and Motion use transforms. Sources in B2 and B3.
7. **Reduced motion: remove or replace.** The Chrome guide and Comeau remove the transition. Argyle replaces travel with a colour change. Sources in B6.
8. **Is anchor positioning Baseline?** The core properties are, since 2026-01-13. The aggregate web-features entry says no, because of newer sub-features. [web-features][wf-anchor]
9. **Forced colours and backgrounds.** The Chrome guide says forced colours removes backgrounds; MDN says `background-color` is replaced with a system colour and only non-URL `background-image` and `box-shadow` are removed. [Chrome guide][chrome-underline]; [MDN][mdn-forced]

## B10. Could not verify

- **Vercel's navigation hover highlight.** No Vercel write-up was found. A third-party reimplementation post returned 404; a search summary of it mentions a 250 ms slide and no slide on first entry, which is recorded here as UNVERIFIED and not used. [vgarmes, not readable][vgarmes]
- **Linear's highlight and selection motion.** No primary source found.
- **Apple numbers.** No durations or spring parameters for the iPadOS pointer highlight, macOS segmented controls or tabs, or tvOS focus were found in the HIG or the WWDC 2020 session.
- **Paco Coursey and Jake Archibald.** No write-up on this topic was found for either; Archibald appears only as co-author of the `linear()` generator.
- **The B7 sketch in a real browser.** Not run. The claim that the highlight transitions in Chrome and Safari rests on compat data and three published demos; the claim that it jumps in Firefox rests on compat data and the open bug.
- **Safari's behaviour beyond compat data.** WebKit's own introduction to anchor positioning does not mention animation. [WebKit blog][webkit-anchor]
- **What an inset computes to when `anchor()` has no valid anchor and no fallback.** MDN states `auto` only for the incompatible-side case.
- **Whether `:focus-visible` can separate keyboard highlight from hover highlight in Base UI menus.**
- **Whether `resetOnPointerLeave` is a public Base UI prop.** It is a parameter with a default in `MenuRoot.tsx`.
- **Whether an abs-positioned pseudo-element highlight tracks correctly inside a scrolling Base UI popup, and inside `Select` with `alignItemWithTrigger`.**
- **The cost of animating `top` and `height` for one element inside a popup.** No measurement found.

---

## Sources

Guidelines and practitioner writing

- Vercel, Web Interface Guidelines: <https://vercel.com/design/guidelines>
- Rauno Freiberg, Web Interface Guidelines: <https://interfaces.rauno.me/>
- Rauno Freiberg, Invisible Details of Interaction Design: <https://rauno.me/craft/interaction-design>
- Emil Kowalski, 7 Practical Animation Tips: <https://emilkowal.ski/ui/7-practical-animation-tips>
- Emil Kowalski, You Don't Need Animations: <https://emilkowal.ski/ui/you-dont-need-animations>
- Emil Kowalski, Good vs Great Animations: <https://emilkowal.ski/ui/good-vs-great-animations>
- Emil Kowalski, The Magic of Clip Path: <https://emilkowal.ski/ui/the-magic-of-clip-path>
- Emil Kowalski, Building a Toast Component: <https://emilkowal.ski/ui/building-a-toast-component>
- Josh Comeau, An Interactive Guide to CSS Transitions: <https://www.joshwcomeau.com/animation/css-transitions/>
- Josh Comeau, Springs and Bounces in Native CSS: <https://www.joshwcomeau.com/animation/linear-timing-function/>
- Una Kravets, Follow the anchor (2025-09-11): <https://una.im/follow-the-anchor>
- Roman Komarov, Future CSS: Anchor Positioning (2023-03-15): <https://kizu.dev/anchor-positioning-experiments/>
- Temani Afif, Fancy Menu Navigation Using Anchor Positioning (2025-01-17): <https://css-tricks.com/fancy-menu-navigation-using-anchor-positioning/>
- Adam Argyle, Building a Tabs component: <https://web.dev/articles/building/a-tabs-component>
- Bramus, scrollbar-gutter (2021, updated 2023): <https://www.bram.us/2021/07/23/prevent-unwanted-layout-shifts-caused-by-scrollbars-with-the-scrollbar-gutter-css-property>
- Bramus, scrollbar-gutter and scrollbar-width are Baseline (2025-02-01): <https://web.dev/blog/baseline-scrollbar-props>
- Bramus, linear() easing: <https://developer.chrome.com/docs/css-ui/css-linear-easing-function>
- Bramus, Animate to height: auto (2024-09-17): <https://developer.chrome.com/docs/css-ui/animate-to-height-auto>
- Chris Coyier, Bold on Hover Without the Layout Shift (2020-07-27): <https://css-tricks.com/bold-on-hover-without-the-layout-shift/>
- Chris Coyier, The Downsides of scrollbar-gutter: stable (2025-12-03): <https://blog.master.dev/the-downsides-of-scrollbar-gutter-stable-and-one-weird-trick/>
- Hubert Sablonnière, Prevent layout shifts with CSS grid stacks (2020-10-27): <https://www.hsablonniere.com/prevent-layout-shifts-with-css-grid-stacks--qcj5jo/>
- Patrick Brosset, CSS and device pixels (2024-06-21): <https://patrickbrosset.com/articles/2024-06-21-invasion-of-the-border-snappers/>
- Ben Nadel, blurry borders with percentage translation (2018-01-06): <https://www.bennadel.com/blog/3399-sanity-check-chrome-63-still-causes-blurry-borders-with-percentage-based-css-translation.htm>
- Nikita Prokopov, Hardest Problem in Computer Science: Centering Things (2024-04-16): <https://tonsky.me/blog/centering/>
- Sara Soueidan, A guide to designing accessible focus indicators (2021, updated 2023): <https://www.sarasoueidan.com/blog/focus-indicators/>
- Paul Lewis, FLIP Your Animations (2015-02-11): <https://aerotwist.com/blog/flip-your-animations/>
- Blake Lundquist, Creating the Moving Highlight Navigation Bar (2025-06-11): <https://www.smashingmagazine.com/2025/06/creating-moving-highlight-navigation-bar-javascript-css/>
- Build UI, Animated tabs recipe: <https://buildui.com/recipes/animated-tabs>
- React Aria, Building a Button, parts 1 and 2: <https://react-aria.adobe.com/blog/building-a-button-part-1>, <https://react-aria.adobe.com/blog/building-a-button-part-2>
- vgarmes, Vercel Animated Tabs (404 on the day; not read): <https://vgarmes.github.io/blog/animated-tabs>

Libraries (docs and source)

- Base UI Tabs: <https://base-ui.com/react/components/tabs>
- Base UI Menu: <https://base-ui.com/react/components/menu>
- Base UI `useScrollLock.ts`, v1.9.0: <https://github.com/mui/base-ui/blob/v1.9.0/packages/utils/src/useScrollLock.ts>
- Base UI `TabsIndicator.tsx`, v1.9.0: <https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/tabs/indicator/TabsIndicator.tsx>
- Base UI `MenuRoot.tsx`, v1.9.0: <https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/menu/root/MenuRoot.tsx>
- Radix Primitives NavigationMenu: <https://www.radix-ui.com/primitives/docs/components/navigation-menu>
- Radix Themes `segmented-control.css`: <https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/segmented-control.css>
- Radix Themes `base-tab-list.css`: <https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-tab-list.css>
- Radix Themes typography tokens: <https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/styles/tokens/typography.css>
- Motion, layout animations: <https://motion.dev/docs/react-layout-animations>

Apple

- HIG, Pointing devices: <https://developer.apple.com/design/human-interface-guidelines/pointing-devices>
- HIG, Focus and selection: <https://developer.apple.com/design/human-interface-guidelines/focus-and-selection>
- HIG, Segmented controls: <https://developer.apple.com/design/human-interface-guidelines/segmented-controls>
- WWDC 2020, Design for the iPadOS pointer: <https://developer.apple.com/videos/play/wwdc2020/10640/>

Browser vendors, specifications and data

- Chrome, Anchor positioning tab underline guide: <https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/anchor-positioning-tab-underline>
- Chrome, Re-rastering composited layers on scale change: <https://developer.chrome.com/blog/re-rastering-composite>
- Chrome, Same-document view transitions: <https://developer.chrome.com/docs/web-platform/view-transitions/same-document>
- Chrome DevTools Protocol, CSS domain: <https://chromedevtools.github.io/devtools-protocol/tot/CSS/#method-forcePseudoState>
- web.dev, Cumulative Layout Shift: <https://web.dev/articles/cls>
- web.dev, How to create high-performance CSS animations: <https://web.dev/articles/animations-guide>
- web.dev, Introduction to variable fonts: <https://web.dev/articles/variable-fonts>
- WICG, Layout Instability API: <https://wicg.github.io/layout-instability/>
- CSS Transitions Level 1: <https://drafts.csswg.org/css-transitions-1/>
- csswg-drafts issue 11562: <https://github.com/w3c/csswg-drafts/issues/11562>
- Mozilla Bugzilla 1924226: <https://bugzilla.mozilla.org/show_bug.cgi?id=1924226>
- Firefox 147 release notes for developers: <https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/147>
- WebKit, A gentle introduction to anchor positioning (2025-08-12): <https://webkit.org/blog/17240/a-guide-to-anchor-positioning/>
- WebKit wiki, LayoutUnit: <https://trac.webkit.org/wiki/LayoutUnit>
- MDN: outline, scrollbar-gutter, anchor(), Using CSS anchor positioning, @starting-style, hover, forced-colors, containment, font-synthesis-weight, font-variant-numeric (linked below)
- MDN browser-compat-data and web-features (linked below)
- Playwright: Locator, Actionability, Visual comparisons (linked below)

[vercel-wig]: https://vercel.com/design/guidelines
[rauno-wig]: https://interfaces.rauno.me/
[rauno-ixd]: https://rauno.me/craft/interaction-design
[emil-7]: https://emilkowal.ski/ui/7-practical-animation-tips
[emil-no]: https://emilkowal.ski/ui/you-dont-need-animations
[emil-gvg]: https://emilkowal.ski/ui/good-vs-great-animations
[emil-clip]: https://emilkowal.ski/ui/the-magic-of-clip-path
[emil-toast]: https://emilkowal.ski/ui/building-a-toast-component
[josh-trans]: https://www.joshwcomeau.com/animation/css-transitions/
[josh-linear]: https://www.joshwcomeau.com/animation/linear-timing-function/
[una-follow]: https://una.im/follow-the-anchor
[kizu]: https://kizu.dev/anchor-positioning-experiments/
[temani]: https://css-tricks.com/fancy-menu-navigation-using-anchor-positioning/
[argyle-tabs]: https://web.dev/articles/building/a-tabs-component
[bramus-sg]: https://www.bram.us/2021/07/23/prevent-unwanted-layout-shifts-caused-by-scrollbars-with-the-scrollbar-gutter-css-property
[webdev-sg]: https://web.dev/blog/baseline-scrollbar-props
[chrome-linear]: https://developer.chrome.com/docs/css-ui/css-linear-easing-function
[chrome-isize]: https://developer.chrome.com/docs/css-ui/animate-to-height-auto
[csst-bold]: https://css-tricks.com/bold-on-hover-without-the-layout-shift/
[coyier-sg]: https://blog.master.dev/the-downsides-of-scrollbar-gutter-stable-and-one-weird-trick/
[sablonniere]: https://www.hsablonniere.com/prevent-layout-shifts-with-css-grid-stacks--qcj5jo/
[brosset]: https://patrickbrosset.com/articles/2024-06-21-invasion-of-the-border-snappers/
[nadel]: https://www.bennadel.com/blog/3399-sanity-check-chrome-63-still-causes-blurry-borders-with-percentage-based-css-translation.htm
[tonsky]: https://tonsky.me/blog/centering/
[soueidan]: https://www.sarasoueidan.com/blog/focus-indicators/
[flip]: https://aerotwist.com/blog/flip-your-animations/
[smashing]: https://www.smashingmagazine.com/2025/06/creating-moving-highlight-navigation-bar-javascript-css/
[buildui]: https://buildui.com/recipes/animated-tabs
[aria-btn1]: https://react-aria.adobe.com/blog/building-a-button-part-1
[aria-btn2]: https://react-aria.adobe.com/blog/building-a-button-part-2
[vgarmes]: https://vgarmes.github.io/blog/animated-tabs
[baseui-tabs]: https://base-ui.com/react/components/tabs
[baseui-menu]: https://base-ui.com/react/components/menu
[baseui-scrolllock]: https://github.com/mui/base-ui/blob/v1.9.0/packages/utils/src/useScrollLock.ts
[baseui-tabs-src]: https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/tabs/indicator/TabsIndicator.tsx
[baseui-menu-src]: https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/menu/root/MenuRoot.tsx
[radix-nav]: https://www.radix-ui.com/primitives/docs/components/navigation-menu
[rt-seg]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/segmented-control.css
[rt-tabs]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-tab-list.css
[rt-type]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/styles/tokens/typography.css
[motion-layout]: https://motion.dev/docs/react-layout-animations
[hig-pointing]: https://developer.apple.com/design/human-interface-guidelines/pointing-devices
[hig-focus]: https://developer.apple.com/design/human-interface-guidelines/focus-and-selection
[hig-seg]: https://developer.apple.com/design/human-interface-guidelines/segmented-controls
[wwdc10640]: https://developer.apple.com/videos/play/wwdc2020/10640/
[chrome-underline]: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/anchor-positioning-tab-underline
[chrome-reraster]: https://developer.chrome.com/blog/re-rastering-composite
[chrome-vt]: https://developer.chrome.com/docs/web-platform/view-transitions/same-document
[cdp]: https://chromedevtools.github.io/devtools-protocol/tot/CSS/#method-forcePseudoState
[webdev-cls]: https://web.dev/articles/cls
[webdev-anim]: https://web.dev/articles/animations-guide
[webdev-vf]: https://web.dev/articles/variable-fonts
[gf-grad]: https://fonts.google.com/knowledge/glossary/grade_axis
[wicg-li]: https://wicg.github.io/layout-instability/
[css-transitions]: https://drafts.csswg.org/css-transitions-1/
[csswg-11562]: https://github.com/w3c/csswg-drafts/issues/11562
[bz-1924226]: https://bugzilla.mozilla.org/show_bug.cgi?id=1924226
[fx147]: https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/147
[webkit-anchor]: https://webkit.org/blog/17240/a-guide-to-anchor-positioning/
[webkit-lu]: https://trac.webkit.org/wiki/LayoutUnit
[mdn-outline]: https://developer.mozilla.org/en-US/docs/Web/CSS/outline
[mdn-sg]: https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter
[mdn-anchor-fn]: https://developer.mozilla.org/en-US/docs/Web/CSS/anchor
[mdn-anchor-using]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning/Using
[mdn-starting]: https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style
[mdn-hover]: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover
[mdn-forced]: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
[mdn-contain]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Using_CSS_containment
[mdn-fsw]: https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis-weight
[mdn-fvn]: https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric
[pw-locator]: https://playwright.dev/docs/api/class-locator
[pw-action]: https://playwright.dev/docs/actionability
[pw-snap]: https://playwright.dev/docs/test-snapshots
[bcd]: https://github.com/mdn/browser-compat-data/tree/main/browsers
[bcd-outline]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/outline.json
[bcd-sg]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/scrollbar-gutter.json
[bcd-fvs]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/font-variation-settings.json
[bcd-tbox]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/transform-box.json
[bcd-textbox]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/text-box.json
[bcd-cv]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/content-visibility.json
[bcd-ls]: https://github.com/mdn/browser-compat-data/blob/main/api/LayoutShift.json
[bcd-anchor]: https://github.com/mdn/browser-compat-data/blob/main/css/types/anchor.json
[bcd-anchor-size]: https://github.com/mdn/browser-compat-data/blob/main/css/types/anchor-size.json
[bcd-anchor-name]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/anchor-name.json
[bcd-position-anchor]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/position-anchor.json
[bcd-anchor-scope]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/anchor-scope.json
[bcd-position-area]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/position-area.json
[bcd-tb]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/transition-behavior.json
[bcd-isize]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/interpolate-size.json
[bcd-sibling]: https://github.com/mdn/browser-compat-data/blob/main/css/types/sibling-index.json
[wf-anchor]: https://github.com/web-platform-dx/web-features/blob/main/features/anchor-positioning.yml.dist
[wf-outline]: https://github.com/web-platform-dx/web-features/blob/main/features/outline.yml.dist
[wf-fsw]: https://github.com/web-platform-dx/web-features/blob/main/features/font-synthesis-weight.yml.dist
[wf-has]: https://github.com/web-platform-dx/web-features/blob/main/features/has.yml.dist
[wf-ss]: https://github.com/web-platform-dx/web-features/blob/main/features/starting-style.yml.dist
[wf-linear]: https://github.com/web-platform-dx/web-features/blob/main/features/linear-easing.yml.dist
[wf-vt]: https://github.com/web-platform-dx/web-features/blob/main/features/view-transitions.yml.dist
[wf-sda]: https://github.com/web-platform-dx/web-features/blob/main/features/scroll-driven-animations.yml.dist

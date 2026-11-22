# 06 · Decisions

Each entry is a claim, the evidence for it, and what would change our mind.

- **Decided** means you have agreed to it.
- **Hypothesis** means it is drawn on the board and written into the system, and is
  waiting for a yes, a no, or a test.

## Decided

| # | Decision | Source |
| --- | --- | --- |
| D1 | The library is called Briar | You |
| D2 | It mirrors Base UI v1.9.0: same components, parts and props | You |
| D3 | It is lightly styled and must not look tied to a year | You |
| D4 | It takes its cues from interfaces of around 2010, reconsidered | You |
| D5 | Relief is a variable anyone can adjust, and it ships at 20% | You, 2026-11-19. `--briar-relief: 0.2` |
| D6 | Everything is concentric by default, and that can be switched off | You. `--briar-concentric: 1`; radius derives from `--briar-radius` |
| D7 | Motion has two layers. Base motion (enter, exit, press) belongs to every component. Internal motion (a highlight or indicator that follows you) is additive and opt-in | You. `--briar-internal-motion: 0` |
| D8 | Nothing may shift when a control is hovered, focused, pressed or toggled | You. Enforced by `packages/briar/scripts/stability.ts` |
| D9 | All controls share one height band, 28px by default | You |
| D10 | Default icons are from IconMCP, and the user can always replace them | You. Every icon part takes children |
| D11 | The site is set in Allo and built from Briar's own components | You |
| D12 | The press and menu behaviour from the storyboards stand as drawn | You |

## Hypotheses

### H1 · Wrap `@base-ui/react`, do not fork it

Briar is a styled layer with an identical API: `import { Dialog } from 'briar'` gives
the same parts, pre-styled, with `className`, `style` and `render` passed through.

- **Evidence.** Base UI is MIT. Its styling contract is complete: every part takes
  `className` and `style` (both can be functions of state) and `render`, exposes state
  as data attributes (70 of them) and measurements as CSS variables (43). Nothing in
  sections 04 or 05 needs a change to Base UI's internals. The two things that need
  code (the menu blink, marking the chosen item) fit in a wrapper.
  (`research/base-ui-1.9.0.md`, sections 1, 2 and 5.)
- **Cost of the alternative.** A fork means owning 273 parts of focus management,
  positioning and accessibility for good.
- **Would change our mind.** A behaviour Briar needs that cannot be reached through
  props, `render`, or event details.

### H2 · Four postures, one light

Raised, recessed, floating, flush. State is a change of posture. See 04-system.md.

- **Evidence, history.** Downward shadows under floating surfaces and 1px edges on
  controls are the oldest visual devices still in use (1982 and 1987), and both came
  through the flat era. The audit's own summary of what lasted is a lighting and
  layering model, visible state, and a few glyphs, which is what the four postures
  encode. It also recommends at most three elevations: resting, floating, modal.
  (`research/era-and-canon.md`, part 2 and section 4.)
- **A difference from history.** The 1992 Mac and 1995 Windows guidelines put the
  light at the upper left, which gave the hard right-and-bottom shadow. Briar puts it
  straight above. The perception research supports that: the leftward bias is small.
- **Evidence, light.** People resolve ambiguous shading by assuming a single light
  from above: lighter on top reads as a bump, the inverse as a dent. The known
  leftward bias is small (about 20 degrees in one study) and varies with handedness,
  so it does not justify a sideways shadow. The original papers were not read
  directly; this is from later papers and abstracts.
  (`research/motion-and-perception.md`, section 6.)
- **Evidence, affordance.** In NN/g's eyetracking study (71 people, 9 pages in two
  versions) weak signifiers cost 22% more time and 25% more fixations. That study
  changed several cues at once, so it supports clear signifiers as a whole and does
  **not** prove shading on its own. Flat held up when pages were sparse and targets
  high-contrast. (Same file, section 6.)
- **Evidence, borders.** `box-shadow` is removed in forced-colours mode, so a shadow
  can never be the only edge. Every part keeps a real 1px border.
- **Would change our mind.** A Base UI part that fits none of the four. Board 08
  sorted all 37 components without one.

### H3 · Relief is one number, default 0.2

- **Evidence.** Board 01. At 0 the library is still complete, because borders and
  fills carry every boundary. 20% is the lowest step where raised and recessed read
  differently at a glance. Judged by eye, on one display.
- **Would change our mind.** A quick test with people who have not seen it: can they
  point to what is pressable at 10%, 20% and 35%? Also checking on a low-contrast
  laptop panel and a phone outdoors.

### H4 · Neutrals have no hue

- **Evidence.** Thin. A warm or cool cast is a way a neutral palette dates, and
  chroma 0 is the only value that is not a taste, but that is an argument and not a
  finding. One data point: Linear's 2024 redesign deliberately limited how much brand
  colour tints its neutrals in order to look more neutral.
- **Would change our mind.** If pure grey reads as lifeless next to real content.
  The fallback is a chroma of about 0.004, exposed as a token.

### H5 · Fields get a 3:1 border, buttons do not need one

- **Evidence.** WCAG 1.4.11 asks for 3:1 on the visual information needed to identify
  a control. A field is identified by its boundary; a button by its label. `#868686`
  on `#f3f3f3` is 3.28:1. This matches the light model, where the lip of a well is its
  darkest line.
- **Would change our mind.** An accessibility review that reads 1.4.11 as applying to
  button boundaries too. Then `edge` darkens to the same value.

### H6 · One accent, a plain blue, and it is the selection colour

`#156cdd`. Used for selection, checked state, primary action and focus ring.

- **Evidence.** Blue has been the default for selected and active states since
  Windows 3.1 (1992) and for links since 1993. The older invariant is that selection
  is a solid fill with contrasting text, and the colour has been the user's to change
  since at least 1992. So: solid fill, blue by default, one token. White on `#156cdd`
  is 4.98:1. (`research/era-and-canon.md`, part 2, row 4.)
- **Would change our mind.** A decision to inherit the operating system's accent
  (`AccentColor`) instead, once browser support is checked.

### H7 · Radii nest: 6, 4, 8, 10

Control 6. Item 4. Popup 8 = item 4 + padding 4. Dialog 10.

- **Evidence for the nesting rule.** Board 06. It is geometry, not taste.
- **Evidence for the value 6.** None. The audit classes corner radius as fashion:
  no particular value has lasted. 6 is a judgement, chosen to sit between square
  (Base UI's demos) and pill. It must stay a token.
- **Would change our mind.** Anything. The Live specimen has a radius tweak from 0
  to 10.

### H8 · A 28px band and 13px text

- **Evidence.** Pointer-density control heights in published systems cluster at 24
  (compact), 28 to 32 (default) and 36 to 40 (large); macOS regular controls are 28
  and its text 13px. 24px is the WCAG 2.5.8 floor for any target. Base UI's own demos
  use 32px and 14px. (`research/motion-and-perception.md`, sections 7 and 10.)
- **Follows from the research.** Under `pointer: coarse` the hit area grows to 44px
  (48 preferred) even if the drawn control does not, and inputs render at 16px so iOS
  does not zoom the page on focus.
- **Would change our mind.** 13px reading as too small on Windows and Android, where
  14 is the convention. Then the default moves to 32 and 14.

### H9 · System font stack, no bundled typeface

- **Evidence.** Using the system's own typeface is a 42-year practice, but each face
  lasts about a decade (Chicago 13 years, Helvetica Neue on the Mac one). Naming a
  typeface dates a library; deferring to the system does not.
  (`research/era-and-canon.md`, part 2, row 10.)
- **Would change our mind.** Baseline differences between platforms that break the
  one-band alignment rule badly enough to need a fixed face.

### H10 · Frequency decides whether something animates

Menus, selects and lists open in one frame and fade out over 100 ms. Popovers enter
in 150 ms and dialogs in 200 ms, from the anchor, and leave in 100 to 140 ms without
travelling.

- **Evidence.** Revised once. The first version animated menus in over 150 ms; the
  research does not support that. Apple's guidance is to avoid motion on frequent
  interactions, the Windows desktop guide allows about 100 ms for them, and native
  macOS menus are described as appearing instantly and fading out. Published ranges:
  small popups 100 to 150 ms in and 0 to 100 out; dialogs 200 to 250 in and 100 to 200
  out. (`research/motion-and-perception.md`, sections 2 and 4.)
- **Would change our mind.** Instant menus feeling abrupt next to animated popovers
  in a real layout. Then both move to a 100 ms fade with no scale.

### H11 · The keyboard gets no motion

- **Evidence.** Base UI already encodes this for Menu: a keyboard click sets
  `data-instant="click"`, a dismissal sets `data-instant="dismiss"`
  (`packages/react/src/menu/root/MenuRoot.tsx`, v1.9.0), and the docs demos answer
  with `transition: none`.
- **Would change our mind.** Nothing found so far.

### H12 · A chosen menu item is acknowledged before the menu leaves

One blink, 60 ms off and 60 ms on, then the fade. Switchable with a token.

- **Evidence.** Weaker than first assumed. The blink is documented on the Mac from
  1987 and described on current macOS by third parties, but it never became a
  cross-platform convention and is not confirmed in current Apple documentation.
  Windows has its own version of the same idea, a "selection fade" where the chosen
  item lingers. What is shared is the function: confirm the choice registered. The
  blink itself is one platform's idiom. (`research/era-and-canon.md`, part 2, row 5;
  `research/motion-and-perception.md`, section 4.)
- **Would change our mind.** If it cannot be built cleanly on Base UI's close
  behaviour, if 120 ms is noticeable in heavy menu use, or if it reads as a Mac
  affectation to people on other platforms.

### H13 · Nothing is blurred

- **Evidence.** Translucency has shipped three times in twenty years (2006, 2013 to
  2014, 2025) and been pulled back each time for legibility, the last within twelve
  months. It recurs but does not last. (`research/era-and-canon.md`, sections 1.10
  and 2.2.)
- **Would change our mind.** A translucent default surviving five years on a major
  platform without added opacity controls.

### H14 · Tooltips are the same material as every other floating part

Light surface, hairline, shadow. Not an inverted dark pill.

- **Evidence.** Consistency of the posture model: floating is one material.
- **Would change our mind.** If tooltips are confused with popovers in real layouts.

### H15 · Disabled parts lie flush

- **Evidence.** Disabled items have been dimmed and left in place, never removed,
  since the 1987 guidelines, to keep layout stable. Lying flush is Briar's way of
  dimming. No opacity trick, so text contrast stays measurable (`ink-3` is 4.53:1 on
  the page).
- **Would change our mind.** If disabled and flush-by-design parts are confused.

### H16 · Plain CSS, custom properties, one cascade layer

Tokens as `--briar-*`. All rules in `@layer briar`, so any consumer rule wins without
a specificity fight.

- **Evidence.** No dependency on a styling framework, which is itself a date stamp.
- **Would change our mind.** A need for per-component style isolation that layers do
  not give.

### H17 · A pressed button sinks

- **Evidence.** Only half supported. Immediate visible press feedback is durable
  (documented 1992, target of 50 ms). The direction is not: history has buttons that
  invert, darken, sink and, in Material, lift. Sinking is chosen because it follows
  from the posture model, and the travel is one pixel.
- **Would change our mind.** A preference for darkening only, with no movement.

### H18 · Radii scale with size and grow outward

Control radius is 5, 6, 7px at 24, 28, 32px. A 24px row is 5px, a 16px box 3px. A
container's radius is what it holds plus the gap: a menu is 5 + 4 (padding) + 1 (border)
= 10px.

- **Evidence.** The concentric rule (outer = inner + gap, border included) is stated by
  Apple and by several web write-ups; deriving outward avoids the negative values and
  floors the inward form needs. Keeping one ratio (about 0.21 of height) across sizes
  follows the same sources' point that smaller parts need proportionally smaller
  radii. (`research/geometry.md`, section 1.)
- **Our addition.** `min(inner + gap, inner × 3)`, so a square theme stays square
  instead of gaining rounded popups. Not from a source.
- **Would change our mind.** `inherit()` or `corner-shape` shipping everywhere, which
  would let nesting work at any depth without naming each level.

### H19 · Icons are 16px with a 1.5px stroke

- **Evidence.** 16px is the size design systems pair with 13 to 14px text. At that
  size 1.5px is the stroke that matches regular text stems, and 1.25px is the floor
  (Octicons, Atlassian, Polaris). IconMCP's own default is 1.25px, so Briar draws its
  glyphs heavier than their source. Icon to label gap is 4px at 24 and 28px, 8px at
  32px (Primer, Radix). (`research/icon-rules.md`.)
- **Would change our mind.** Seeing 1.5px read as heavy beside Allo at weight 420.

### H20 · Marks sit in a leading column

A check or dot goes before the text, in a column reserved on every row of any list
that can show one.

- **Evidence.** Leading check marks in menus are documented from 1987. Reserving the
  column is what makes D8 hold when a mark appears.
- **Would change our mind.** A preference for trailing marks, which is the more common
  web habit today.

### H21 · The focus ring has two bands

A 2px accent outline, 2px off the control, with the gap filled in the page colour.

- **Evidence.** A real outline follows the radius in every current engine, survives
  forced colours and never affects layout; a second band makes the ring visible on
  any background. (`research/geometry.md`, section 4.)
- **Would change our mind.** A surface whose colour is not the page colour, where the
  gap band would show as a halo. `--briar-focus-gap` is the token to set there.
- **Since.** Briar's own floating surfaces are such a surface, and set the token
  themselves: inside a dialog the gap was the page colour, a dark band in the dark
  scheme. Measured after: the gap is the dialog's own `#242424`.

### H22 · Touch grows the hit area, not the control

Under a coarse pointer every control responds within a 44px square while being drawn
at its normal size. Rows in menus have no gap to grow into, so they grow to 44px.

- **Evidence.** WCAG 2.5.8 and 2.5.5, Apple's 44pt, and the split between systems that
  overlay a hit area (Primer) and ones that resize (Polaris, Material).
  (`research/geometry.md`, section 3.)
- **Would change our mind.** Overlapping hit areas causing wrong taps in dense rows.

### H23 · The travelling highlight is measured, not anchored

Internal motion for menus and selects publishes the highlighted row's box as four
custom properties and moves one block with `translate`.

- **Evidence.** The first build used CSS anchor positioning, as the research
  recommended. In Chrome 156 the block was positioned correctly but no transition was
  ever created for it inside the real menu, although the same CSS transitioned in an
  isolated test. The measured version creates a `translate` transition, interpolates
  (observed mid-flight), and also works in Firefox, which does not animate anchors.
- **Cost.** About 60 lines of script in the popup wrapper, running only when the token
  is on.
- **Would change our mind.** Finding why the anchored version failed. It needs no
  script.

### H24 · An outgoing tab panel leaves the flow at once

- **Evidence.** Measured: Base UI keeps the outgoing panel mounted beside the incoming
  one, and in flow that made the tabs 119px tall instead of 75.5px until the next
  frame. Hiding `[data-ending-style]` panels holds it at 75.5px throughout.
- **Would change our mind.** Wanting animated panel transitions, which need the panels
  stacked instead.

### H25 · Disclosure marks lead, and turn a quarter

- **Claim.** Accordion and Collapsible put a chevron before the label and turn it 90
  degrees when open.
- **Evidence.** The platform's own `<details>` element does this, as have outline and
  tree views since 1984. It also agrees with H20 (marks lead). The chevron turns inside
  a fixed 16px box, so the label never moves.
- **Would change our mind.** Evidence that a trailing mark is found faster in a
  full-width list of headings.
- **Not from a source.** The 150 ms height is Base UI's demo value; nothing was measured.

### H26 · Toasts stand in a column and do not stack

- **Claim.** Each toast is whole and visible. There is no collapsed pile that expands
  on hover.
- **Evidence.** D8: nothing may move under the pointer. An expanding stack moves every
  toast when the pointer arrives. A column also passes the named-style test; the
  peeking stack is identifiable to one library and one period.
- **Measured.** Two toasts sit 8px apart; the older one moves up by exactly the newer
  one's height plus the gap.
- **Would change our mind.** Products that routinely show more than three at once,
  where a column covers too much of the page.

### H27 · Titles that open on hover do not sink

- **Claim.** Menubar titles and Navigation Menu triggers are quiet and keep still when
  pressed or open.
- **Evidence.** D8. The pointer runs along these bars and each title opens in turn; a
  1px dip on each would read as text shifting. Toggle Group and Number Field segments
  keep still for a second reason: they share edges.
- **Would change our mind.** Nothing found yet.

### H28 · One well, however many parts

- **Claim.** In Combobox and Autocomplete the group is the recessed well. The input
  inside gives up its own edge; clear and open are 24px squares whose radius is the
  well's minus the 2px around them.
- **Evidence.** Concentric by default (D6, H18). 24px is the hit-area floor (H22).
  Measured: one focus ring, text at the 12px inset, squares 24 by 24 at radius 4.
- **Open.** The list's rows carry a leading mark column, so row text starts 20px right
  of the field's text. Select solves this by opening over its trigger; a combobox
  cannot.

### H29 · A navigation popup jumps by default and travels with internal motion

- **Claim.** With `--briar-internal-motion: 0` the shared popup is placed and sized in
  one frame. With 1, its position and size move over 150 ms and content cross-fades.
- **Evidence.** H10 (frequent surfaces do not animate in) and D7 (internal motion is
  additive). Measured: transitions run on `left`, `width`, `height`, and on the
  content's `opacity` and `translate`, only when the token is 1.

### H30 · A drawer has no transition while it is held

- **Claim.** 350 ms in on `cubic-bezier(0.32, 0.72, 0, 1)`, 250 ms out scaled by
  Base UI's swipe strength, 0 ms while `data-swiping`. Under reduced motion it fades.
- **Evidence.** Motion rule 7 (drag lag is noticed at about 11 ms) and the 250 to
  400 ms range in `research/motion-and-perception.md`. Base UI's demo uses 450 ms,
  which two sources call slow.
- **Not verified.** Only dragged with a mouse. No touch device, no snap points, no
  nested drawers.

### H31 · A token set on a subtree reaches everything inside it

Every value worked out from a knob (the nested radii, the contact shadow, each duration,
the row inset) is declared on the root and again on every Briar part, with
`[class*='briar-']`. A size sets `--briar-radius-scale`, which is inherited, instead of a
radius computed on whichever element carries `data-size`.

- **Evidence.** A custom property is computed where it is declared. Measured on the Button
  demo with the knob set on the demo's wrapper: `--briar-radius: 0px` left the corner at
  6px, `--briar-motion: 0` left the release at 120 ms, and `--briar-relief: 0` left the
  contact shadow at 6%. The site had three separate workarounds for it. After the change
  the same three read 0px, 0 s and 0%. At the defaults nothing moved: 175 parts on the 37
  demo pages were compared before and after, property by property.
- **Cost.** A derived token set on the root is recomputed on each part and no longer wins
  there. To pin one, set it on the part (`.briar-popup { --briar-radius-popup: 0px }`).
- **Would change our mind.** Someone needing to override a derived token app-wide often
  enough that naming the part is a burden. Then use sites read a private alias with the
  public token as its first choice.

### H32 · A floating surface runs under its own hairline

- **Claim.** The 14% edge is laid over the surface's own colour, not over whatever is
  behind the popup.
- **Evidence.** Measured in pixels. A select opens over its trigger with their right edges
  together, and the trigger's edge showed through the popup's as a dark tick: `#878787`
  for the height of the trigger where the rest of the edge was `#c8c8c8`. In the dark
  scheme over a dimmed page the edge came out darker than the surface and was not there
  at all. Both follow from principle 5: an edge that shows what is behind it is a
  translucent surface one pixel wide.
- **Would change our mind.** A popup that has to sit on photographs, where an edge that
  darkens what is behind it is the more reliable one.

### H33 · The focus ring has no width until it is needed

- **Claim.** At rest a part's outline is `0 solid`. Focus gives it its width.
- **Evidence.** A transparent outline is painted in forced colours. With the earlier
  `2px solid transparent` every control on the page wore a ring all the time, and focus
  could only be told apart by hue. Seen on every component, and on the site's own links.
- **Also found while fixing it.** The shared focus rule for Checkbox, Radio and Switch
  stood before Switch's own `outline` declaration, so a focused switch never showed a ring
  in any mode. The same order problem hid the ring on a focused tab panel. Both now show.
- **Would change our mind.** Nothing found.

### H34 · In forced colours, selection is the system's Highlight

The one default action, a pressed toggle, an open trigger, a checked box and a slider's
filled length all take `Highlight`.

- **Evidence.** "Default action visibly distinguished" is on the survivors list (1987).
  With the fill forced away, Save and Cancel were drawn identically, and a slider's value
  could only be read from where its thumb stood.
- **Would change our mind.** A reading of forced colours in which a filled default button
  is confused with a selected one.

### H35 · A pressed face is a tint laid over the face

`--briar-press`: black at 7% in the light scheme, 40% in the dark.

- **Evidence.** The earlier 7% of black on the face moved a dark face from `#2e2e2e` to
  `#2b2b2b`, which could not be told from unpressed in a row of joined toggles. Measured
  after: `#191919` pressed beside `#292929` raised. The light scheme is unchanged.
- **Would change our mind.** 40% reading as a hole on low-contrast panels.

### H36 · A slider answers to the 44px band

- **Claim.** Under a coarse pointer the slider's control responds within 44px of height
  while being drawn 28px tall, as every other control does (H22).
- **Evidence.** The control had no hit area of its own: 28px on a phone. Checked by
  applying the coarse-pointer rules in a desktop browser and hit-testing 20px above and
  below the track.
- **Not verified.** On a touch device.

### H37 · The mark is a briar rose: five circles and a hole

Five circles of radius 6.5 on a ring of radius 7.5, one at the top, and an eye of radius 4,
on a 32-unit grid. It replaces a six-pointed rosette that was a 200-point polyline, lay on
its side, and was green in the tab and ink in the header.

- **Evidence.** A briar is a wild rose and a wild rose has five petals. Five lobes round a
  pierced centre is the form the rose has had in heraldry and tracery since the thirteenth
  century, which is the survivorship argument applied to the mark itself. Design in black
  and white first (Apple, 1987). Aim to be good, not original (Kare).
- **Tested.** Five candidates were drawn at 16, 20, 24, 32 and 48px and read at pixel size.
  A version with thorns between the petals was the most distinctive at 96px and a cog at
  16px, where the mark is used most, so it was dropped. Wider petals (6.5 against 6) keep
  the notches open at 16px. The eye is 4px across at 16px and the top petal lands on a
  whole pixel.
- **One source.** `site/content/brand.ts` holds the three numbers. `bun run --cwd site
  brand` writes the tab icon (ink on a light strip, paper on a dark one), `favicon.ico`,
  the home-screen and maskable icons, and the downloads. The header, the share images and
  the Brand page draw from the same path.
- **Would change our mind.** You preferring the earlier rosette: it is in
  `.snapshots/retired/site/public`. A trademark search, which has not been done. Five
  round petals round a centre is a common figure.

### H38 · Contrast is a lint, and a dark field's edge is `#707070`

`packages/briar/scripts/contrast.ts` works out every pair that carries information, in
both schemes, and fails the build when one falls short.

- **Evidence.** The first run found one. In the dark scheme the edge of a field inside a
  dialog or a popover was `#696969` on `#242424`: 2.83:1, under the 3:1 that H5 asks for.
  The system page had only ever measured it against the page and against the well.
  `#707070` is 3.13:1 there, 3.65:1 on the page and 3.92:1 on a well. Every figure
  already written in 04-system.md was reproduced by the script to two places.
- **Would change our mind.** Nothing found.

### H39 · In the dark scheme the lip of a well keeps the edge's colour

- **Claim.** Relief darkens the top edge of a recessed part in the light scheme only.
- **Evidence.** Darker is more contrast on a light page and less on a dark one. At relief
  0.2 the dark lip was 5% darker than the edge, which took it under 3:1 on a floating
  surface; at relief 1 it was about 1.9:1, and a field read as open at the top. The edge is
  what identifies a field (H5), so shading may not take it below its floor. The shadow
  inside the well still says recessed.
- **Would change our mind.** Dark wells reading as flat at high relief.

### H40 · More contrast, when the reader has asked for it

Under `prefers-contrast: more` a button's edge reaches 3:1, a field's edge 4.5:1 and the
two quieter inks 7:1. Seven tokens move. No size does, so nothing shifts (D8).

- **Evidence.** The brief's platform test names contrast beside scheme and motion, and
  principle 8 says the reader's contrast setting is inherited. Only forced colours was
  handled, and "Increase contrast" on a Mac does not turn forced colours on. H5 already
  said what would happen to a button's edge if it had to identify the button. The lint
  measures this set too.
- **Not verified.** On a machine with the setting on. The values are arithmetic.

### H41 · Icons are 16px in the 24px band as well

- **Claim.** `data-size="sm"` no longer shrinks an icon to 14px.
- **Evidence.** H19, the Icons page and the research all say one size, 16px, in every
  band, 4px from the edge of a 24px square, and never a glyph scaled off the grid it was
  drawn on. The stylesheet said 14px, which put a 1.5px stroke at 1.31px. The code was
  the odd one out.
- **Would change our mind.** 16px reading as crowded beside 12px text.

### H42 · A slider's reading stays on one line

- **Evidence.** "0.0 EV" broke after the number in WebKit, which made the slider under it
  move down by a line. `white-space: nowrap` on `Slider.Value`. D8.

## What the research changed

| Before | After | Why |
| --- | --- | --- |
| Every popup scaled in over 150 ms | Menus, selects and lists open in one frame | Frequent surfaces should not animate (H10) |
| The menu blink was "the oldest confirmation in interfaces" | It is one platform's idiom for a shared function | Mac only, never cross-platform (H12) |
| "Small radii are the long-lived range" | No radius value has any evidence behind it | The audit classes radius as fashion (H7) |
| Shading helps people find controls | Clear signifiers do. Shading alone is unproven | The key study changed several cues at once (H2) |
| The 400 ms Doherty threshold | Not cited anywhere | The number is not in the paper it is attributed to |
| Contrast figures were written down once | They are worked out on every build | The first run found a pair nobody had measured (H38) |
| Only forced colours counted as "the reader's contrast setting" | `prefers-contrast: more` is answered too | The brief's own platform test (H40) |

## Open questions for you

1. ~~Relief.~~ Decided: a variable, 20% by default (D5).
2. **Accent.** Fixed blue, the user's system accent, or no colour at all (ink as the
   accent)?
3. **Density.** 28px and 13px is desktop-dense. Base UI's demos sit at 32px and 14px.
4. **Dark scheme.** Designed alongside light from the start, or after light settles?
5. **Packaging.** An npm package people install, a copy-in registry in the style of
   shadcn, or both?
6. **React only?** Base UI is React. Is Briar's CSS meant to be usable without it?
7. **The menu blink.** On by default, opt-in, or dropped? The research makes it an
   idiom, not a universal (H12).
8. **Does a pressed button move?** One pixel down, or darken only (H17)?
9. **Package name.** `@briar-ui/react` is a placeholder that mirrors `@base-ui/react`.
10. **Allo's roundness.** The site sets it to 0 (sharp). Its own default is 50.
11. **Leading or trailing marks** in menus and selects (H20).
12. **IconMCP.** Its glyphs are drawn by AI agents and have no versions, so Briar holds
    a dated snapshot. Keep it as the default, or move to a versioned set?
13. **The mark.** A five-petalled rose in place of the six-pointed rosette (H37). Keep it,
    or go back?
14. **Where the site lives.** Canonical links, the sitemap and llms.txt need the site's
    address. Set `SITE_URL` when it has one. Until then they say `localhost`.
15. **A security contact.** `/.well-known/security.txt` answers 404 until
    `SECURITY_CONTACT` is set. The site does not invent an address.

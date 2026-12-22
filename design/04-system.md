# 04 · System

Status: **hypothesis**. Everything here is drawn on the board (01 Relief scale, 02 Three
postures, 06 Lining up, 07 Live specimen, 08 Component map) and nothing is committed until
it has a line in [06-decisions.md](06-decisions.md).

## 1. The material model

### One light

Light comes from straight above the screen. Never from a corner, never from the pointer,
never animated. Every highlight is on a top edge and every shadow falls straight down.

### Four postures

Every visible part sits in one of four positions relative to the page.

| Posture | Says | Cues, in order of importance | Typical parts |
| --- | --- | --- | --- |
| Raised | Press me | Border; lighter face than the page; bottom edge darkest; 1px contact shadow | Button, Toggle, every Trigger, Switch.Thumb, Slider.Thumb |
| Recessed | Fill me | Border at 3:1 against the page; top edge darkest; inner shadow from the top lip; brightest floor | Input, Field.Control, Checkbox.Root, Radio.Root, Switch.Root, every Track |
| Floating | I am temporary | Hairline edge all round; tight shadow plus wide shadow | Every Popup, Toast.Root |
| Flush | I am the page | No edge treatment; type and hairline rules only | Accordion, Tabs, Separator, Field.Label |

The full sorting of all 37 Base UI components is on board 08.

### State is a change of posture

This is the rule that keeps the system small. No state gets its own decoration.

| State | What happens | Base UI hook |
| --- | --- | --- |
| Pressed | Raised part sinks 1px, loses its contact shadow, face darkens | `:active` |
| On (Toggle) | The pressed state, kept | `data-pressed` |
| Popup open | Trigger stays pressed for as long as its popup is open | `data-popup-open` |
| Checked | The well is filled with the accent and becomes raised | `data-checked` |
| Disabled | Loses its posture and lies flush, in the page colour | `data-disabled` |
| Focused by keyboard | 2px accent ring, 2px outside the edge | `:focus-visible` |
| Invalid | Edge takes the danger colour. Posture does not change | `data-invalid` |

### Relief is one number

`--briar-relief` runs from 0 to 1 and multiplies the shading, and only the shading.

| Cue | At relief `r` |
| --- | --- |
| Fill gradient on raised faces | bottom is `r × 11%` darker than top |
| Light inside the top edge of a raised face | white at `r × 40%` |
| Edge shading | raised: bottom edge `r × 22%` darker. Recessed, in the light scheme (H39): top edge `r × 25%` darker |
| Contact shadow under raised parts | `0 1px 1px` black at `r × 30%` |
| Well shadow inside recessed parts | `inset 0 1px 2px` black at `r × 25%` |
| A filled part (primary, danger, checked) | edge `r × 35%` darker than the fill, sheen at the top white at `r × 22%` and never over 7% (H45), gradient 12% in place of 11%, light 35% in place of 40% |
| A pressed face | `inset 0 1px 2px` black at `r × 45%` up to the default, then 3% and `r × 30%` |
| The thumb of a slider or a switch | `0 1px 1px` black at `r × 70%` up to the default, then 8% and `r × 30%` |

Borders, fills, sizes and the shadows under floating parts do **not** depend on relief.
The one light holds in every state: the darkest edge is the bottom one of a part that
stands up, and the top one of a part that is pressed in (H44).
At `r = 0` Briar is a correct flat library. That is the degradation test from the brief,
built into the token model, and it is also the answer to "what if tastes change": turn
one number down.

The default is `0.2`. Board 01 shows 0, 10, 20, 35, 50, 75 and 100% side by side. The
reasoning for 20%: it is the lowest step at which a raised button and a recessed field
are told apart at a glance without reading their borders. That claim is a judgement
made by eye on one display and needs testing on others (see open questions).

## 2. Colour

Neutral ramp is achromatic (chroma 0). A warm or cool cast is a fashion signal, and a
product can add one by overriding the ramp.

All values computed from OKLCH and checked with the WCAG 2.x contrast formula.

### Light

| Token | Value | Used for | Contrast |
| --- | --- | --- | --- |
| `page` | `#f3f3f3` | The surface everything sits on | |
| `raised` | `#ffffff` | Faces of raised parts | |
| `well` | `#ffffff` | Floors of recessed parts | |
| `float` | `#ffffff` | Floating surfaces | |
| `edge` | `#cacaca` | Borders of raised parts, rules | 1.48 on page (decorative) |
| `edge-strong` | `#b5b5b5` | Raised edge on hover and press | |
| `well-edge` | `#868686` | Borders of recessed parts | 3.28 on page, 3.64 on well |
| `float-edge` | black at 14% | Hairline round floating parts | |
| `ink` | `#161616` | Text | 16.31 on page |
| `ink-2` | `#555555` | Secondary text, and the placeholder of a select (H45) | 6.72 on page |
| `ink-3` | `#6f6f6f` | Placeholder in a field, disabled | 4.53 on page, 5.02 on white |
| `accent` | `#156cdd` | Selection, checked, primary, focus | white on it: 4.98. As a ring on the page: 4.48 |
| `accent-ink` | `#0267c7` | Accent-coloured text and links | 5.02 on page |
| `danger` | `#c9342b` | Destructive actions, invalid | white on it: 5.24. On page: 4.72 |

Why the two edge colours differ: a button is identified by its label, so its border is
reinforcement. A field is identified by its boundary, so its border must reach 3:1 on
its own (WCAG 1.4.11). This is also what the light model predicts, since the lip of a
well is its darkest line.

### Dark

| Token | Value | Contrast |
| --- | --- | --- |
| `page` | `#161616` | |
| `raised` | `#2e2e2e` | |
| `well` | `#0d0d0d` | |
| `float` | `#242424` | |
| `edge` | `#454545` | |
| `well-edge` | `#707070` | 3.65 on page, 3.92 on well, 3.13 on a floating surface |
| `float-edge` | white at 14% | |
| `ink` | `#eeeeee` | 15.60 on page |
| `ink-2` | `#a4a4a4` | 7.26 on page |
| `ink-3` | `#8c8c8c` | 5.38 on page |

In the dark scheme raised parts are lighter than the page and wells are darker than it,
so posture survives without any shadow. The lip of a well is not darkened there (H39):
darker is closer to the surface round it, and the edge is what identifies a field. Shadows under floating parts need roughly four
times the opacity to register (45% against 10%).

### Checked by a lint

`bun run --cwd packages/briar contrast` reads `tokens.css` and works out every pair above
with the WCAG 2 formula, in both schemes, as shipped and under `prefers-contrast: more`
(H38, H40). It fails if text falls under 4.5:1 or an identifying edge under 3:1. The site's
Colour page prints the same figures from the same code.

### More contrast

Under `prefers-contrast: more` seven tokens move and nothing else does (H40).

| Token | Light | Dark | Reaches |
| --- | --- | --- | --- |
| `edge` | `#868686` | `#707070` | 3:1 on the page. A button's edge now identifies it |
| `edge-strong` | `#6f6f6f` | `#8c8c8c` | |
| `well-edge` | `#666666` | `#909090` | 4.5:1 on the page, a well and a floating surface |
| `float-edge` | black at 45% | white at 40% | 3:1 on the floating surface |
| `rule` | black at 25% | white at 25% | |
| `ink-2` | `#3b3b3b` | `#c8c8c8` | 7:1 on every surface |
| `ink-3` | `#525252` | `#afafaf` | 7:1 on every surface |

## 3. Shape

Decided: concentric by default, switchable (D6). Values below are H18.

| Thing | Radius at the default | Rule |
| --- | --- | --- |
| Control, 28px | 6px | `--briar-radius`, the one knob |
| Control, 24px and 32px | 5px, 7px | the same ratio of height, rounded to a pixel |
| Row inside a popup, 24px | 5px | as a 24px control |
| Checkbox, 16px | 3px | the same ratio, and 5px at most: any rounder, it is taken for a radio |
| Popup | 10px | row 5 + padding 4 + border 1 |
| Dialog | 10px | control + 4 |
| Switch, slider thumb, radio | half their height | |

- Containers grow outward from what they hold. Outer = inner + gap, and the gap
  includes the border.
- `--briar-concentric: 0` gives a container the radius of what it holds.
- A radius of 0 stays 0 everywhere: outer radii are capped at three times the inner.

## 4. Size and space

- One band per size. Default control height is 28px. Checkbox (16), switch (18) and
  slider thumb (16) centre inside the band.
- Text is 13px in controls. Published systems cluster at 24 / 28 to 32 / 36 to 40 for
  control height and 13 to 14px for text (`research/motion-and-perception.md`,
  sections 7 and 10), so 28 and 13 sit at the dense end of the normal range.
- Under `pointer: coarse` the hit area grows to 44px, or as far as the next control, and
  inputs render at 16px, which stops iOS zooming the page on focus. The drawn control
  stays small: an invisible hit region is extended around it. A text field cannot carry
  one, and answers as it is drawn.
- A 4px grid for padding and gaps.
- Popup padding 4px. Row height 24px.
- One inset: text starts 12px from the outer edge of every control. Inside a popup
  that is 1 (border) + 4 (padding) + 7 (row padding), so trigger text and row text
  share a vertical line.
- Icons are 16px with 1.5px strokes in every band, the 24px one included (H41), 4px from
  their label (8px in the 32px band).
- Marks (check, dot) sit in a leading column reserved on every row of a list that can
  show one.
- Gap between trigger and popup is 4px. Base UI's `sideOffset` defaults to 0 on every
  positioner except Context Menu, so this gap is entirely Briar's to set.

## 5. Shadows under floating parts

Two layers, both straight down. The tight one says "not touching", the wide one says
"how far above".

| Part | Shadow (light scheme) |
| --- | --- |
| Tooltip | `0 1px 2px` 6%, `0 4px 10px` 8% |
| Menu, select, popover | `0 2px 4px` 6%, `0 8px 20px` 10% |
| Dialog | `0 4px 8px` 8%, `0 16px 40px` 18% |

Nothing is blurred behind a floating part. Backdrop blur is a named style, costs
frames, and reduces the contrast of whatever is in front of it.

## 6. What Briar needs from the host app

From `research/base-ui-1.9.0.md`, section 5.10:

- A root element with `isolation: isolate`, so portaled popups sit above page content.
- `body { position: relative }` for iOS Safari 26+, where backdrops must be
  `position: absolute` to cover the visual viewport.
- `dir="rtl"` set by the app. Base UI's `DirectionProvider` changes behaviour only.
- Reduced motion is not handled by Base UI. Briar's stylesheet has to do it.

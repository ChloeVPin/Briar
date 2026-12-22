# 07 · Invariants

What Briar relies on or promises, whether or not anyone had written it down. Each is a test
in `packages/briar/test` or `site/test`. It runs on what ships, and again with the rule
broken on purpose, when it has to fail.

Of the 64 that can be run on the library as it was before this search, 32 fail. The last
column says how.

**How far a proof goes.** Nothing here is checked by a proof assistant, and all of it is the
stylesheet as Chrome reads it.

- *Every case*: the cases can be counted, and each one was tried.
- *Ends*: a value is continuous. An argument, written beside the test, leaves a few points
  to measure.
- *Text*: it follows from the stylesheet or the source alone.
- *Examples*: the site's 37 examples, with real keys or a real pointer. Evidence, not proof.

## The same as Base UI, and yours to change

| What holds | Proof | Before |
| --- | --- | --- |
| Everything Base UI exports is here, by the same name and the same path | Every case: 1,288 names | 993 were missing from the root: `DirectionProvider`, `CSPProvider`, `useRender`, `mergeProps`, four more functions, and the names of the attributes and variables |
| Each part is Base UI's own part of that name | Every case | Held |
| What you pass to a part reaches Base UI and wins over Briar. Passing `undefined` is the same as passing nothing | Every part, with a prop of each kind | Held |
| What is called and not rendered can be called on a server | Text | Held |
| The `ref` of a list that opens may return a clean-up, as React 19 allows | Every case | The clean-up was never called |
| Any rule of yours wins: every rule is in a layer, and none is `!important` | Text | Held |
| A hover style is only for a pointer that can hover | Text | One rule of the toggle group was for a finger too |
| Every class in the stylesheet is on a part, and every token changes something | Text | Two of each did nothing |
| A token set around a part does what it does on the root (H31) | Every case | The focus ring ignored a local accent and a local page colour |

## Nothing moves, and things line up

| What holds | Proof | Before |
| --- | --- | --- |
| No state changes the size or place of anything (D8) | Every case: each part in each state, in three sizes, for a mouse and a finger, by everything the browser computes that is not paint | Held |
| A button does not sink because its tooltip is showing (H43) | Every case | It did |
| An open list presses the button that opened it, and no other | Every case | The button that clears it looked pressed too |
| Changing tabs is never taller than the taller panel (H24). A closed panel has no height. A reading stays on one line (H42) | Every case | Held |
| A control is as tall as its band: 24, 28 or 32px (D9) | Every case | Held |
| Sizes grow with the reader's font size | Ends: a size is some `rem` and some `px`, so two font sizes give both | The buttons in a combobox kept the browser's 13.3px |
| A menu's text starts where its trigger's does, and so does a select's over its trigger | Three sizes, three insets | Held |
| One line of text stands in the middle of what it names, however tall a finger makes it | Every case | A link in a navigation menu's popup stood at the top of its row |
| A list that hangs from its field starts and ends where the field does (H47) | Every case: three kinds, three sizes, both directions | A select was 10 to 12px off |
| A submenu's first row is level with the row that opened it | Three font sizes, both directions | 1px off at 20px text, 4px at 32px |
| What stands in a well nests in its corner | Every case | 2px off in the 24px and 32px bands |
| Read from right to left, every component is its own mirror image | Examples, with each popup open | Dialogs stood 384px off centre. The line under a tab was off the page |
| A part told to stand upright does | Every case Base UI tells the stylesheet about | Tabs and Slider lay down |
| A slider's fill stays inside the edge of its track | Both directions, six values | 1px over |

## Shape and light

| What holds | Proof | Before |
| --- | --- | --- |
| A popup's corner runs parallel to its rows' (H18) | Three paddings, every quarter pixel of radius from 0 to 20 | Held |
| At radius 0 everything is square that is not round by nature | Every case | The link of a preview card kept 2px |
| At relief 0 nothing is shaded but what floats (H3, H44) | Every case | Thumbs and pressed faces were |
| The light comes from above in every state (H2, H44) | Ends: an edge is a share of the relief darker than the rest | A filled button under the pointer was lit from below |
| Surfaces are opaque, and no shadow falls to a side | Text | Held |
| Every shape of an icon is drawn with its one stroke (H19) | Text | The dots in two of them were filled, and thinner than the lines |
| Nothing behind a floating surface shows through it or its edge (H32) | Every case, in pixels | The edge of a navigation menu's popup was drawn round the outside of it |

## Motion

| What holds | Proof | Before |
| --- | --- | --- |
| What a press or a pointer changes, changes at once | Every case | Held |
| Nothing leaves more slowly than it came | Every case | Held |
| Nothing that is being dragged has a transition | Every case | Held |
| No curve overshoots | Text: a Bézier is an average of its four points | Held |
| `--briar-motion` multiplies every duration | Ends: a duration is a number times the token | A progress bar of unknown length divided by it, so 0.5 made it slower |
| At motion 0 nothing moves | Every case | That bar still pulsed under reduced motion |
| Under reduced motion nothing travels, turns or changes size over time | Every case | A toast and a drawer still slid out |
| Internal motion is off until it is asked for (D7) | A menu, a select and the line under a tab | Held |
| The travelling highlight is right after any sequence of events, however long | Every case: 20 states can be reached, and all 180 steps between them were taken | Held. The rewrite also gave the same answer as the original on 9,330 sequences |

## Read, and seen

| What holds | Proof | Before |
| --- | --- | --- |
| Text reaches 4.5:1 on the pixels behind it, and quiet text 7:1 when more is asked for (H45) | Every text in every state, three sizes, three surfaces, both schemes. Relief by its ends | A select's placeholder was 4.04:1. A white label fell to 4.12:1 at high relief. A disabled row under the highlight was 1.01:1 |
| The edge of a field reaches 3:1, and when more is asked for every edge does (H5, H40) | Arithmetic, in a lint | The edge of a menu was 2.85:1 when more was asked for |
| Every state shows, in light, in dark, with more contrast and in forced colours (H46) | Every case, side by side, in pixels | 36 pairs of 288 looked the same |
| Every kind of field shows that it is disabled, and that it is wrong (H46) | 14 kinds, in the same four settings | 33 of 112 looked as they do at rest |
| A tab, a row and a heading in a disabled fieldset look disabled | Every case | They did not |
| At rest nothing wears a ring (H33). Every stop of the Tab key wears one | Every case, and examples | Held there. A toast, which no example shows at rest, had none |
| In forced colours every surface has an edge, and what is chosen can be told from what is not (H34) | Every case | The mark in an open select or navigation menu stayed grey on the highlight |

## Under a finger

| What holds | Proof | Before |
| --- | --- | --- |
| A press on the face of a control is that control's | Every kind of control beside its neighbour | A neighbour took 44% of a radio, 25% of a checkbox and 18% of a toolbar's button |
| A finger 22px from the middle of a control finds it, or the one beside it (H22) | Every kind of control | Tabs, links in a toolbar or a navigation menu, headings that open and the buttons in a combobox answered only as drawn |
| The text of a field is at least 16px, so iOS does not zoom the page | Every case | Held |
| A finger that moves across a slider scrolls the page (H36) | Both directions | It moved nothing but the slider |
| The gap between two small buttons answers to the first of them | Both directions | It answered to neither |

## The site

Every page: reports no error, fits a phone 320px wide with its margins, opens on its own
heading, fetches one small font, in Safari too, and does not fetch the pages it links to,
the print studio, or what its header opens. On the home page the photograph waits until
someone is near. The keyboard goes on from a page that was just
opened, and every control has a name. A table wider than the screen fades where it goes on.
The theme button works against the system. Each demo runs as it is shown. Every component has a drawing, made only of the library's classes (H51), and is
found by its name and by the other names it goes by. Every accent on offer can be read (H52).
The print studio gives the pixels that the plain sums give. The numbers in the docs are the
ones in the stylesheet.

## Where it does not hold

- **Safari and Firefox.** The tests drive Chrome. A copy of them was run once in WebKit,
  the engine of Safari, on 21 December 2026. It found that a list's bullet fetched the big
  font there, which is fixed. The rest held, but for the six it cannot be asked: it has no
  forced colours, its Tab key passes over buttons unless told not to, and it cannot be told
  that nothing hovers. Firefox has not been tried.
- **A text field under a finger** answers as it is drawn, 29px tall. An `<input>` cannot
  carry the area that other controls have around them.
- **The label and the description of a disabled field** look as they do at rest.
- **A swipe that begins on a slider** scrolls the page, and moves the thumb as well (H36).
- **A navigation menu told to stand upright** lies down. Base UI puts nothing on it to say so.
- **The keyboard** gets no motion only where Base UI says that it was the keyboard (H11).
- **An accent of your own** has to reach the figures on the site's Colour page. Nothing
  checks it for you.

# Geometry: concentric radii, text centring, hit areas, focus rings and hairlines

Research notes for the geometry specification of a lightly styled React component library in plain CSS (custom properties, cascade layers). Working assumptions used for every worked number: control heights 24 / 28 / 32 CSS px with 28 as the default band, 13 px text, 6 px control radius, 4 px popup padding. Compiled 2026-11-19.

## How to read this file

- Every claim carries a link to the page it came from. Reference links are collected under [Sources](#sources).
- **Browser versions** come from the MDN browser-compat-data repository (package version 8.1.10, read as raw JSON on 2026-11-19), cross-checked against vendor release notes where a feature is recent. On that date the data lists the current stable releases as Chrome 158 (2026-11-17), Firefox 160 (2026-11-10) and Safari 27.2 (2026-10-26), with Safari 27.3 in beta (released 2026-11-16). [BCD browsers][bcd-browsers], [Safari 27.3 beta notes][saf273]
- **Read as source** means raw text was read directly (spec HTML, raw CSS from a repository, Apple documentation markdown, JSON). Other pages were read through a fetch tool that returns an extract; facts were checked against that extract, not against a rendered page. Apple HIG pages were read through Apple's JSON data endpoints for those pages.
- **Search summary only**: eleven sources were not opened; what is reported from them comes from a search engine's summary of the page. They are: Cloud Four's limitation post, the DEV concentric-rule post, the Apple forum thread, the blink-dev intent, Ahmad Shadeed's `cap` article, ICS Media, the two Piccalilli posts other than the radius one, Clare Bee, and WebKit bugs 151150 and 63952. Treat claims that rest only on these as weaker.
- **Tested here** means a first-hand measurement made in this session in one engine only: Chromium 156 (the desktop app's embedded browser), macOS, device pixel ratio 1, `system-ui` resolving to San Francisco. Nothing was tested in Firefox, Safari, Windows or Android.
- **Derived** means arithmetic on verified numbers, not a number a source states.
- **UNVERIFIED** means the claim could not be confirmed on a primary page in this session. A consolidated list is in [Could not verify](#could-not-verify).
- Two pages contained text aimed at AI coding agents; see the note at the top of [Could not verify](#could-not-verify). Nothing in any page was treated as an instruction.

---

## 1. Concentric corner radii

### The rule and who documents it

- **The rule.** Two nested rounded rectangles look parallel when their corner arcs share a centre. That happens when inner radius = outer radius minus the gap between the two edges.
- **Apple, WWDC25 "Get to know the new design system".** The session names three shape types: fixed (constant radius), capsule (radius is half the container height) and concentric. It states that "concentric shapes calculate their radius by subtracting padding from the parent's", and recommends a concentric shape with a fallback radius so the concentric value applies when nested and the fallback applies when the component stands alone. It also says capsules support concentricity naturally, and that on macOS the mini, small and medium control sizes keep rounded rectangles while large controls use capsules. [WWDC25 356][wwdc356]
- **Apple, WWDC25 "Build a SwiftUI app with the new design".** Calls the effect corner concentricity, gives the example of a button at the bottom of a sheet sharing a corner centre with the sheet, and shows `.background(.tint, in: .rect(corner: .containerConcentric))`. It also says macOS mini, small and medium controls keep a rounded-rectangle shape to preserve horizontal density, and that most macOS controls became slightly taller. [WWDC25 323][wwdc323]
- **Apple, SwiftUI `ConcentricRectangle`** (read as source; iOS, iPadOS, macOS, tvOS, visionOS, watchOS 26.0 and later). A corner is concentric when its radius shares a centre with the container shape's corner. The container is the device or any view that sets `containerShape(_:)` with a shape conforming to `RoundedRectangularShape`. When a corner is far from the container's corner the calculated radius may be zero and the corner is square. Uniform variants compute each corner then use the largest radius. [ConcentricRectangle][apple-cr]
- **Apple, `Edge.Corner.Style.concentric(minimum:)`** (read as source). The system computes "the container shape's corner radius minus the distance between corners"; if the result is below the minimum you pass, the minimum is used. [concentric(minimum:)][apple-cmin]
- **Apple, "Adopting Liquid Glass"** (read as source). Says hardware shape informs the curvature of nested interface elements and recommends shapes concentric to their containers, pointing to `ConcentricRectangle`, `Shape.rect(corners:isUniform:)` and UIKit's `UICornerConfiguration`. [Adopting Liquid Glass][apple-alg]
- **Apple Human Interface Guidelines.** The HIG Layout page as read contains no concentricity or corner-radius text; the guidance lives in the three sources above. [HIG Layout][hig-layout]
- **Third-party SwiftUI write-up.** Confirms the default per-corner behaviour, `isUniform`, and that `.concentric(minimum:)` supplies the radius when padding exceeds the container radius. [Nil Coalescing][nilco]
- **Web write-ups.** Cloud Four (Paul Hebert, 2022) states outer radius minus gap equals inner radius and expresses it with `calc()` on custom properties. [Cloud Four][cloudfour] Andy Bell (2023) builds outward instead: outer = inner + padding. [Piccalilli][picc-radius] Jakub Krehel gives the same outward form. [jakub.kr][jakub] Vercel's guidelines: "Child radius ≤ parent radius & concentric so curves align." [Vercel guidelines][vercel]
- **CSS Working Group.** Adam Argyle's 2022 issue proposes a `border-radius` keyword that makes the browser subtract the parent's padding from the parent's radius. It is still open with no resolution; the last comment read is from July 2025. Participants raised border width, margins, unequal padding (which needs elliptical radii) and which ancestor counts. Tab Atkins suggested the simple form: look at the parent, subtract its padding, floor at zero. [csswg #7707][csswg7707]

### When the gap is larger than the outer radius

- **CSS already clamps to zero.** In CSS Backgrounds 3 (read as source) the padding-edge radius is the outer radius minus the border thickness, and the content-edge radius is that minus the padding; when the subtraction goes negative "the inner radius is zero". [css-backgrounds-3][bg3]
- **Apple offers both.** Default is zero (square corner); `concentric(minimum:)` substitutes a floor. [ConcentricRectangle][apple-cr], [concentric(minimum:)][apple-cmin]
- **In `calc()` you must clamp yourself.** A negative `border-radius` is invalid, so wrap the subtraction in `max()`; the zero needs a unit. [DEV: concentric rule][dev-concentric]
- **Shipping systems do not follow the rule strictly.** Radix Themes (read as source) gives a small menu a 6 px content radius, 4 px padding and a 3 px item radius (the rule gives 2), and a medium menu 8 px radius, 8 px padding and a 4 px item radius (the rule gives 0). In effect it uses a floor that scales with size. [Radix base-menu.css][radix-menu], [Radix radius.css][radix-radius], [Radix space.css][radix-space]
- **Concentricity is only meaningful near the corner.** An Apple forum answer notes the concept applies when the bounds of the corner and its parent's corner region intersect. CSS has no geometry query for this, so a CSS system must decide per component whether a child sits against the edge. [Apple forum 794685][apple-forum]

### How borders factor in

- `border-radius` describes the outer border edge. The padding-edge curve is the outer radius minus the border width on that side, so a 1 px border consumes 1 px of radius before padding does. [css-backgrounds-3][bg3]
- So the gap in the rule is border width plus padding (plus any child margin): inner = outer − border − padding. Radix Themes does exactly this for the card's inner layer and for the text field's input. [Radix base-card.css][radix-card], [Radix text-field.css][radix-tf]
- A ring drawn with `box-shadow: 0 0 0 1px` sits outside the border box and grows the visible outer radius by the spread instead. The spec adds the spread to the border-box radii, with an adjustment that sharpens the corner when the radius is smaller than the spread. [css-backgrounds-3][bg3]
- Adjacent radii that sum to more than a side are scaled down proportionally, which is why a very large radius yields a pill. [css-backgrounds-3][bg3]

### Expressing it in CSS

| Mechanism | Chrome | Firefox | Safari | Notes |
| --- | --- | --- | --- | --- |
| Custom properties with `calc()` / `max()` | yes | yes | yes | Long-standing; no table needed |
| `@property` with `inherits` | 85 | 128 | 16.4 | [BCD @property][bcd-property] |
| Container style queries on custom properties | 111 | 151 | 18 | Safari: the root element cannot be a container. [BCD @container][bcd-container], [Firefox 151 notes][fx151] |
| `inherit()` function | no | no (Nightly 162 behind `layout.css.inherit-function.enabled`) | 27.3 beta | [BCD inherit()][bcd-inherit], [Safari 27.3 beta notes][saf273], [Firefox bug 2091710][fxbug-inherit], [Chrome status][chromestatus-inherit] |
| `corner-shape`, `superellipse()` | 139 | Nightly only (on by default in Nightly since 158) | 27.3 beta | [BCD corner-shape][bcd-corner], [Firefox experimental features][fx-exp], [Safari 27.3 beta notes][saf273] |
| `overflow: clip` | 90 | 81 | 16 | [BCD overflow][bcd-overflow] |
| `overflow-clip-margin` | 90, partial (both axes must clip); box keywords 104 | 102; box keywords 148 | no | [BCD overflow-clip-margin][bcd-ocm] |
| `if()` | 137 | no | 27.3 beta | [BCD if()][bcd-if] |
| `@function` | 139 | no | 27.3 beta | [BCD @function][bcd-function] |

- **Custom properties, `calc()` and `max()`.** The portable mechanism. A container computes the concentric value from its own radius, border and padding and publishes it as an inherited custom property; children consume it with a fallback. [Cloud Four][cloudfour]
- **The self-reference limit.** A custom property cannot be defined in terms of its own inherited value: `--r: calc(var(--r) - 4px)` is a dependency cycle. That is why a single decrementing variable cannot give arbitrary nesting depth. [Cloud Four: limitation][cloudfour-limit]
- **`inherit()`.** Reads the parent's computed value of a custom property, which removes that limit (for example a per-level depth counter driving the radius). Roman Komarov's November 2025 write-up had it only in Chrome Canary behind the experimental flag, and notes it works for custom properties only. [kizu: inherit()][kizu-inherit] As of November 2026 it has not shipped in Chrome (status "Proposed", intent to prototype October 2025), is on by default in Firefox Nightly 162 only, and is in the Safari 27.3 beta. [Chrome status][chromestatus-inherit], [blink-dev][blinkdev-inherit], [Firefox bug 2091710][fxbug-inherit], [Safari 27.3 beta notes][saf273]
- **Container style queries.** Komarov's 2024 workaround alternates two sets of variables using `@container style()` so each level reads the other set from its parent; it has no depth limit but repeats the calculation in both branches. He called it not production-ready at the time because only Chrome had style queries. [kizu: self-modifying variables][kizu-smv] Style queries on custom properties are now in all three engines (Firefox since 151, May 2026). [BCD @container][bcd-container], [Firefox 151 notes][fx151]
- **`@property`.** Registering the radius as a `<length>` lets it animate and makes the inherited value a computed length rather than a token stream. It does not remove the self-reference limit. [BCD @property][bcd-property]
- **`overflow: clip` with `overflow-clip-margin: content-box`.** Suggested in the CSSWG thread as a way to make a container clip its children to its own content-edge curve, which is concentric by construction. `overflow-clip-margin` is absent from Safari, so this is not portable. [csswg #7707][csswg7707], [BCD overflow-clip-margin][bcd-ocm]
- **`corner-shape` and squircles.** `corner-shape` reshapes the corner inside the area `border-radius` defines; `squircle` is `superellipse(2)`, `round` is `superellipse(1)`. Backgrounds, borders, outlines, shadows and overflow clipping follow the shape; it has no effect when the radius is zero. [MDN corner-shape][mdn-corner] Chrome shipped it in 139 (August 2025); Blink renders borders and shadows by offsetting along the curve normal. [Chrome: corner-shape internals][chrome-corner] It is in the Safari 27.3 beta and Firefox Nightly, so in November 2026 it is still a Chromium-only feature on stable channels. [BCD corner-shape][bcd-corner], [Safari 27.3 beta notes][saf273], [Firefox experimental features][fx-exp]

### How design systems expose radius

- **Radix Themes** (read as source). Six steps `--radius-1` to `--radius-6` with base values 3, 4, 6, 8, 12, 16 px, each multiplied by `--scaling` and `--radius-factor`. The theme `radius` prop sets the factor: none 0, small 0.75, medium 1, large 1.5, full 1.5. `--radius-full` is 0 px except for `full`, where it is 9999 px, and components take `max(var(--radius-N), var(--radius-full))` so one flag turns them into pills. Checkbox never goes fully round so it stays distinct from a radio. [Radix radius.css][radix-radius], [Radix base-button.css][radix-button], [Radix radius docs][radix-docs]
- **Radix scales radius with control size.** Button heights 24 / 32 / 40 / 48 px use radius steps 1 / 2 / 3 / 4 (3 / 4 / 6 / 8 px at factor 1). The checkbox radius is `--radius-1` multiplied by 0.875, 1 or 1.25 by size. [Radix base-button.css][radix-button], [Radix base-checkbox.css][radix-checkbox]
- **shadcn/ui.** One `--radius` token, default 0.625 rem, with the scale derived by multiplication: sm 0.6, md 0.8, lg 1, xl 1.4, up to 4xl 2.6. [shadcn theming][shadcn]
- **Material 3 (Material Web tokens, read as source).** A fixed scale: none 0, extra-small 4, small 8, medium 12, large 16, extra-large 28 px, full 9999 px. [Material Web shape tokens][mw-shape]
- **Open question raised by Cloud Four.** Whether a system should store separate inner and outer radius tokens or one token plus `calc()`; the author leans toward `calc()`. [Cloud Four][cloudfour]

### Pills inside rounded containers

- A capsule's radius is half its height. Insetting a capsule by a gap gives a child whose concentric radius is half the child's height, so a pill inside a pill is automatically concentric. Apple states that the capsule's geometry supports concentricity. [WWDC25 356][wwdc356]
- In CSS a pill is a radius larger than half the box (Radix and Material both use 9999 px) and the overlap rule scales it down. Subtracting a gap from 9999 px still yields a pill. [Radix radius.css][radix-radius], [Material Web shape tokens][mw-shape], [css-backgrounds-3][bg3]
- Apple's layout advice: on phones use a capsule with extra margin near the screen edge; on iPad and Mac use a concentric shape aligned to the window edge. [WWDC25 356][wwdc356]

### Optical corrections

- **Smaller elements take smaller radii.** Evidence is conventional, from shipping systems: Radix's per-size radius steps above, and Apple keeping rounded rectangles for the smaller macOS control sizes. [Radix base-button.css][radix-button], [WWDC25 323][wwdc323]
- **Pinched or flared corners.** Apple's session describes mismatched nested corners as feeling too pinched or flared, and says views are mathematically centred when that works and offset when it does not. [WWDC25 356][wwdc356]
- **Continuous curvature.** SwiftUI's `RoundedCornerStyle.continuous` is documented only as continuous-curvature corners (available since iOS 13 / macOS 10.15). [Apple: continuous][apple-continuous] Figma's analysis (Daniel Furse, 2018) explains the reason: a circular arc meeting a straight edge has an abrupt jump in curvature, a squircle ramps curvature gradually, and the smoothing consumes more of the straight edge than the nominal radius (a smoothing value of 0.6 in Figma's scheme approximates the iOS shape). [Figma squircles][figma]
- **Consequence for the subtraction rule.** The rule is exact for circular arcs. Whether nested `corner-shape: squircle` corners at outer-minus-gap look parallel was not established by any source read. UNVERIFIED.

### So what, in numbers

All figures are Derived from the rule and the working assumptions unless a source is cited.

- **Popup around items.** Item radius 6, popup padding 4, no border (edge drawn by a shadow ring): popup radius 6 + 4 = **10 px**. With a 1 px border inside the box: 6 + 4 + 1 = **11 px**. If the popup radius is fixed at 8 instead, items become 8 − 4 = 4 px (3 px with a 1 px border).
- **Field with an inner button.** Field radius 6, 1 px border, button inset 2 px from the padding edge: 6 − 1 − 2 = **3 px**. Inset 3 px: 2 px. Flush with the padding edge: 5 px.
- **Floor.** Use 2 px as the minimum radius for anything that is still meant to read as rounded. The CSS spec's own floor is 0; Apple's API exposes a caller-chosen minimum; Radix's effective floor is 3 to 4 px. [css-backgrounds-3][bg3], [concentric(minimum:)][apple-cmin], [Radix base-menu.css][radix-menu]
- **Size scaling.** Keeping the 6 / 28 ratio gives 5 px at 24 and 7 px at 32 (ratio 0.21). Radix's ratio is lower, 0.125 to 0.17. A 16 px checkbox at the same ratio is 3.4 px; Radix uses 3 px. [Radix base-checkbox.css][radix-checkbox]
- **Large containers.** A card with radius 12 and padding 16 computes −5; a control inside it should use its own standalone radius (Apple's fallback-radius idea), not the floor. [WWDC25 356][wwdc356]
- **Do not rely on yet:** `inherit()` (Safari beta only), `corner-shape` (Chromium only on stable), `overflow-clip-margin` (no Safari).

Recommended pattern. One level of hand-off works in every browser; each surface either publishes the concentric value for children that sit against its edge or resets it.

```css
@layer tokens {
  :root {
    --radius-control: 6px;  /* 28 px band; 5px at 24, 7px at 32 */
    --radius-min: 2px;      /* floor when border + padding eat the radius */
    --hairline: 1px;
  }
}

@layer components {
  /* Edge-hugging surface: popup, menu, field, segmented group. */
  .popup {
    --_gap: 4px;
    --_bw: var(--hairline);
    /* Grown outward from the item: 6 + 4 + 1 = 11px. */
    --_r: calc(var(--radius-control) + var(--_gap) + var(--_bw));
    padding: var(--_gap);
    border: var(--_bw) solid var(--border);
    border-radius: var(--_r);
    /* Published for children. May be negative; consumers clamp. */
    --radius-inner: calc(var(--_r) - var(--_bw) - var(--_gap));
  }

  /* Roomy surface: children are nowhere near the corner. */
  .card { --radius-inner: initial; }

  /* Consumers: concentric when a parent published a value, standalone otherwise. */
  .item, .button, .field {
    border-radius: max(var(--radius-min), var(--radius-inner, var(--radius-control)));
  }

  /* A consumer that is also an edge-hugging surface publishes under a second name. */
  .field {
    --_bw: var(--hairline);
    --_gap: 2px;
    --radius-inner-2: calc(max(var(--radius-min), var(--radius-inner, var(--radius-control))) - var(--_bw) - var(--_gap));
  }
  .field > .button { border-radius: max(var(--radius-min), var(--radius-inner-2)); }
}
```

Notes on the sketch (untested as a whole):

- Every surface must set `--radius-inner`, to a value or to `initial`, or the value leaks to deep descendants.
- A component cannot read `--radius-inner` and republish the same name on itself (dependency cycle), hence the second name. For arbitrary depth the options are: alternate two names by nesting parity, driven by a data attribute from React context or by style queries; or `inherit()` once it ships beyond Safari. [Cloud Four: limitation][cloudfour-limit], [kizu: self-modifying variables][kizu-smv], [kizu: inherit()][kizu-inherit]
- Future form, for reference only: `--r: max(var(--radius-min), inherit(--r, 10px) - inherit(--gap, 0px))`. Syntax per the write-up; not tested here. [kizu: inherit()][kizu-inherit]

---

## 2. Vertical metrics and optical centring of text in a fixed-height control

### Why text looks off-centre

- **Content area and half-leading.** A font's ascent and descent define the content area; `line-height` minus that is the leading, split half above and half below, so the content area is what gets centred, not the letters. [css-inline-3][inline3], [De Oliveira][vdo]
- **Ascent, descent and cap height are unrelated numbers.** If ascent minus cap height does not equal descent, capitals sit off-centre inside a perfectly centred box. Tonsky's 2024 survey of misaligned buttons ("we, as a civilization, forgot how to center things") recommends fonts be built so those two are equal, and names SF Pro Text and Inter as examples that are. [Tonsky][tonsky]
- **`line-height: normal`** adds the font's line gap and, when several fonts are used on a line, takes all of them into account. With any other `line-height`, layout bounds come only from the first available font, ignoring glyphs from fallback fonts. [css-inline-3][inline3]
- **Which metrics.** The spec recommends OS/2 sTypoAscender and sTypoDescender, falling back to hhea. De Oliveira's 2017 tests found browsers using hhea values on macOS and OS/2 win values on Windows, which can differ for the same font. [css-inline-3][inline3], [De Oliveira][vdo]
- **Platform effect.** Mozilla's own tracking bug says Firefox UI text sits low on Windows because Segoe UI's ascent and descent are not balanced around the cap height, that macOS and Linux UI fonts are closer to balanced, that `line-height` cannot fix it, and that the fix is `text-box-trim`. [Firefox bug 2068630][fxbug-align]
- **Matthias Ott (2020)** gives the history: CSS split leading above and below so paragraph backgrounds look balanced, and uneven-margin workarounds break with fallback and system fonts. [Matthias Ott][ott] No write-up by Ethan Marcotte on this topic was found; the article often attributed that way is by Ethan Wang. UNVERIFIED beyond a search summary.

Derived table. Metrics are from the Capsize collection, version 4.5.0 (read as source). Offset = (ascent − descent − capHeight) ÷ 2, scaled to 13 px; positive means capitals sit below the box centre when the content area is centred. Browsers round ascent and descent to whole pixels, so real offsets differ by a few tenths.

| Font (platform) | ascent / descent / capHeight / unitsPerEm | Cap height at 13 px | Offset at 13 px |
| --- | --- | --- | --- |
| San Francisco, `-apple-system` (macOS, iOS) | 1980 / 432 / 1443 / 2048 | 9.16 px | +0.33 px (low) |
| Segoe UI (Windows) | 2210 / 514 / 1434 / 2048 | 9.10 px | +0.83 px (low) |
| Roboto (Android, ChromeOS) | 1900 / 500 / 1456 / 2048 | 9.24 px | −0.18 px (high) |
| Noto Sans (Linux, Android fallback) | 1069 / 293 / 714 / 1000 | 9.28 px | +0.40 px (low) |
| Ubuntu (Linux) | 932 / 189 / 693 / 1000 | 9.01 px | +0.33 px (low) |
| Arial | 1854 / 434 / 1467 / 2048 | 9.31 px | −0.15 px (high) |
| Inter | 1984 / 494 / 1490 / 2048 | 9.46 px | 0 |
| Geist | 1005 / 295 / 710 / 1000 | 9.23 px | 0 |
| Noto Sans JP (Latin capitals) | 1160 / 288 / 733 / 1000 | 9.53 px | +0.90 px (low) |
| Noto Sans Thai | 1061 / 450 / 714 / 1000 | 9.28 px | −0.67 px (high) |
| Noto Sans Arabic | 1374 / 738 / 714 / 1000 | 9.28 px | −0.51 px (high) |

Source for all rows: [Capsize metrics][capsize]. The Segoe UI row is the classic face, not Segoe UI Variable. Tested here: an untrimmed 13 px San Francisco label in a 28 px button measured 0.42 px low in Chromium 156, consistent with the +0.33 px figure plus integer rounding.

### `text-box-trim` and `text-box-edge`

| Feature | Chrome | Firefox | Safari | Source |
| --- | --- | --- | --- | --- |
| `text-box-trim`, `text-box-edge`, `text-box` | 133 (2025-02-04) | 154 (2026-08-18) | 18.2 (2024-12-11) | [BCD text-box-trim][bcd-tbt], [Firefox 154 notes][fx154] |
| `cap`, `ex`, `text`, `alphabetic` edges | 133 | 154 | 18.2 | [BCD text-box-edge][bcd-tbe] |
| `ideographic`, `ideographic-ink` edges | no | 154 | no | [BCD text-box-edge][bcd-tbe] |
| Trimming on inline boxes | no (per data; see below) | 154 | 26.5, partial (fails in vertical writing modes) | [BCD text-box-trim][bcd-tbt] |

- **Status.** Baseline Newly available since August 2026, when Firefox 154 joined Safari 18.2 and Chrome 133. [web.dev August 2026][webdev-aug], [Firefox 154 notes][fx154] caniuse, as extracted, lists Edge from 132, Firefox for Android from 160, and global usage of 87.94%. [caniuse text-box][caniuse-tb]
- **What it does.** `text-box-trim` chooses which edges to trim (`trim-start`, `trim-end`, `trim-both`); `text-box-edge` chooses the metric (over edge `text`, `cap` or `ex`; under edge `text` or `alphabetic`). `text-box: trim-both cap alphabetic` shrinks the box to cap height and baseline. [MDN text-box-edge][mdn-tbe], [MDN text-box-trim][mdn-tbt]
- **Not inherited.** Both MDN pages list the properties as not inherited; the spec table and prose contradict each other for `text-box-edge`. Apply the declaration to the text element itself. [MDN text-box-edge][mdn-tbe], [css-inline-3][inline3], [Chrome guidance][chrome-pta]
- **Applies to block containers and inline boxes only.** The spec notes the property does not apply to or propagate through flex, grid or table formatting contexts, and has no effect if there is no first or last formatted line or if padding or a border intervenes. [css-inline-3][inline3]
- **Tested here (Chromium 156):**
  - On a `<button>` with default display, `text-box: trim-both cap alphabetic` centred the cap-height band exactly (9.42 px above and below a 9.16 px band in a 28 px box).
  - On a button with `display: inline-flex` it did nothing. On a `div` with `display: flex` it did nothing.
  - On a `<span>` inside that flex button it worked: the span's box became exactly 9.16 px tall and flex centring centred it. A flex item is blockified, so it qualifies.
  - On an inline `<span>` in normal flow the box also shrank to 9.16 px, which disagrees with the compatibility data's "no" for Chrome inline boxes.
  - On `<input>` it clipped descenders (the text "Hxgjy" lost the tails of g, j and y). On `<textarea>` the first line shifted up. Do not apply it to text fields.
  - With `overflow: hidden` and `text-overflow: ellipsis` on a trimmed label, descenders and the ring of "Å" were clipped. With `overflow-x: clip; overflow-y: visible` the ellipsis still worked and nothing was clipped. The spec says trimmed overflow is handled like any other overflow. [css-inline-3][inline3]
- **Fallback fonts and system stacks.** Trimming uses the metrics of the box's root inline box, that is, the first available font; missing metrics must be synthesised by the browser. [css-inline-3][inline3] Because the edge is read from whichever font actually renders, the same declaration normalises different fonts. [Chrome: text-box-trim][chrome-tbt] For CJK text the cap edge is a Latin metric and glyphs can protrude slightly. [ICS Media][ics]
- **Known bugs and differences, November 2026.**
  - Firefox: `text-box: none text` rendered differently from `trim-both text` and trimmed past the text edges; a fix landed in Nightly (bug 2055372). Firefox does not yet trim `line-clamp`ed boxes. Open items include trim propagation into independent block formatting contexts and negative leading. [Firefox bug 2050141][fxbug-ship], [Firefox bug 1816038][fxbug-impl]
  - Safari: 27.0 fixed the `ex` edge misplacing a propagated underline. The older bug about nested trimmed elements shifting text upward was closed in August 2026 as not reproducible. [Safari 27 notes][saf27], [WebKit bug 252161][wkbug-252161]
  - Descenders, diacritics and underlines fall outside a cap-to-alphabetic box by design. [CSS-Tricks text-box][csstricks-tb], [Piccalilli text-box][picc-tb]
- **Progressive use.** Unsupporting browsers ignore the declaration and keep default leading, so it degrades to "slightly off-centre". Chrome's guidance says to use it on headings, buttons and labels, not long-form body text, and always to state both edges. [Chrome guidance][chrome-pta], [WebKit: Safari 18.2][webkit182]

### Units and font-metric controls

| Feature | Chrome | Firefox | Safari | Source |
| --- | --- | --- | --- | --- |
| `lh` | 109 | 120 | 16.4 | [BCD length][bcd-length] |
| `rlh` | 111 | 120 | 16.4 | [BCD length][bcd-length] |
| `cap` | 118 | 97 | 17.2 | [BCD length][bcd-length] |
| `rcap`, `rex` | 118, 111 | 147 | 17.2 | [BCD length][bcd-length] |
| `ex` | 1 | 1 | 1 | [BCD length][bcd-length] |
| `font-size-adjust` | 127 | 3 (two-value 92, `from-font` 118) | 16.4 (two-value and `from-font` 17) | [BCD font-size-adjust][bcd-fsa] |
| `ascent-override`, `descent-override`, `line-gap-override` | 87 | 89 | no (preview only) | [BCD @font-face][bcd-fontface] |
| `size-adjust` descriptor | 92 | 92 | 17 | [BCD @font-face][bcd-fontface] |
| `baseline-source` | 111 | 115 | no | [BCD baseline-source][bcd-bs] |
| `align-items: last baseline` | 108 | 52 | 16.2 | [BCD align-items][bcd-ai] |

- **`font-size-adjust`.** Scales the used font size so a chosen metric (x-height by default, or `cap-height`, `ch-width`, `ic-width`, `ic-height`) is a fixed proportion of `font-size`; `from-font` takes the ratio from the first available font. It normalises apparent size across fallbacks; it does not re-centre a font whose ascent and descent are unbalanced. Baseline since July 2024. [MDN font-size-adjust][mdn-fsa]
- **`ascent-override` and friends.** `@font-face` descriptors that replace a font's metrics; they work with `local()` sources, so a system font can be wrapped and rebalanced. Safari still lacks them outside preview builds, so they cannot be the only mechanism. [MDN ascent-override][mdn-ao], [BCD @font-face][bcd-fontface]
- **`lh` and `rlh`.** Usable in all three engines. Safari 27.0 fixed both resolving with double zoom when `line-height` is a number. [BCD length][bcd-length], [Safari 27 notes][saf27]
- **System fonts.** A 2022 write-up found `font-family: system-ui` on Windows 11 does not resolve to Segoe UI Variable, and that the variable font must be requested by its optical-size names. Whether that changed by 2026 is UNVERIFIED. [Tiger Oakes][oakes]

### Icons and cap height

- `1cap` is the cap height of the element's font, so an icon can be sized or positioned from it. [css-values-4][values4], [Ahmad Shadeed: cap][shadeed-cap]
- Roman Komarov's inline technique: `vertical-align: middle` plus `margin-block-start: calc(1ex - 1cap)`, or for a known size `vertical-align: calc(0.5cap - 0.5 * var(--size))`. The margin form breaks inside a flex container with `align-items: center`. He suggests an `@supports (height: 1cap)` fallback variable. [kizu: cap-height align][kizu-cap]
- With a trimmed label in a centring flex row, the icon's centre and the cap-height centre coincide without any calculation; this is Chrome's recommended text-with-icon pattern. [Chrome guidance][chrome-pta]
- Tonsky advises against icon fonts and for images with explicit width and height. [Tonsky][tonsky]

### Baseline alignment across mixed controls

- **Flex container baseline.** It comes from the first item participating in baseline alignment, else the first item with a baseline, else is synthesised from the first item's border edges; an empty flex container has none and one is synthesised by its context. [css-flexbox-1][flex1]
- **Synthesis edges differ by context.** Inline-level boxes synthesise from margin edges, flex and grid items from border edges. [css-align-3][align3]
- **Fallback alignment.** `first baseline` falls back to safe start, `last baseline` to safe end. [css-align-3][align3]
- **Tested here (Chromium 156), a flex row with `align-items: baseline`, 28 px controls:**
  - Text button, `inline-flex` text button, input with value, empty input, input with placeholder and select all shared one baseline.
  - An empty `<button>` sat 9 px higher (its bottom border edge was placed on the shared baseline).
  - An icon-only `inline-flex` button containing a 16 px SVG sat 3 px higher (the SVG's bottom edge was used).
  - Adding a zero-width-space pseudo-element (`::before { content: "\200b" }`) restored both to the shared baseline.
- **Mixing trimmed and untrimmed text.** Tested here: under `align-items: center`, a trimmed label's baseline was 0.42 px above an untrimmed one in the same row (San Francisco). Derived: on Segoe UI the gap would be about 0.8 px, enough to round to a visible pixel. Inputs cannot be trimmed (see above), so a trimmed button next to an input carries this offset.
- **`baseline-source`** selects first or last baseline for inline-level boxes; not in Safari. [BCD baseline-source][bcd-bs]
- Safari 27.0 fixed several baseline cases, including the inline-block baseline falling back to the bottom margin edge when there are no in-flow lines. [Safari 27 notes][saf27]

### So what, in numbers

- **Target.** 13 px text has a cap height of about 9.1 to 9.5 px. In a 28 px control the ideal is about 9.4 px above the capitals and 9.4 px below the baseline (24: 7.4; 32: 11.4). Derived from [Capsize metrics][capsize].
- **Error without trimming.** About +0.3 px on macOS, +0.8 px on Windows (reads as 1 px low), −0.2 px on Android. Derived.
- **Support today.** `text-box` is in Chrome 133+, Safari 18.2+ and Firefox 154+; about 88% of global usage per caniuse. Use it now behind `@supports`; the unsupported fallback is the error above. [BCD text-box-trim][bcd-tbt], [caniuse text-box][caniuse-tb]
- **Set an explicit `line-height`** (16 px for 13 px text) so fallback fonts, emoji and tall scripts cannot change the line box. [css-inline-3][inline3]
- **Icons.** 16 px icon in 28 px: 6 px above and below; centre on the box, which is the cap centre once the label is trimmed.
- **Rows of controls.** Prefer `align-items: center` for same-height controls, and add the zero-width strut to empty and icon-only buttons so `baseline` alignment also works.

Recommended pattern for progressively enhanced centring:

```css
@layer components {
  .control {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    box-sizing: border-box;
    block-size: var(--control-h, 28px);
    font-size: 13px;
    line-height: 16px;            /* explicit: fallback fonts cannot grow the line */
  }

  /* The label is a flex item, so a block container: text-box applies here,
     not on the inline-flex control itself. */
  .control__label { min-inline-size: 0; white-space: nowrap; }

  @supports (text-box: trim-both cap alphabetic) {
    .control__label { text-box: trim-both cap alphabetic; }
    /* Truncation must not clip descenders of a trimmed box. */
    .control__label[data-truncate] {
      overflow-x: clip;
      overflow-y: visible;
      text-overflow: ellipsis;
    }
  }
  @supports not (text-box: trim-both cap alphabetic) {
    .control__label[data-truncate] { overflow: hidden; text-overflow: ellipsis; }
  }

  /* Baseline strut for empty and icon-only controls. */
  .control:where(:empty, [data-icon-only])::before { content: "\200b"; inline-size: 0; }

  /* Never on text fields: trimming clips descenders inside <input>. */
}
```

The `overflow-x: clip; overflow-y: visible` truncation was tested in Chromium 156 only.

---

## 3. One height band with dense visuals and generous hit areas

### Requirements and platform conventions

- **WCAG 2.5.8 Target Size (Minimum), AA.** Targets are "at least 24 by 24 CSS pixels" unless an exception applies: spacing, equivalent, inline, user agent control, essential. The spacing exception: a 24 px diameter circle centred on each undersized target's bounding box must not intersect another target or another such circle. Overlapping parts of targets do not count toward size unless both do the same thing. [WCAG 2.5.8][wcag258]
- **WCAG 2.5.5 Target Size (Enhanced), AAA.** 44 by 44 CSS px, with equivalent, inline, user-agent and essential exceptions. [WCAG 2.5.5][wcag255]
- **Apple.** A button needs "a hit region of at least 44x44 pt" (60 pt in visionOS). The accessibility page lists default and minimum control sizes: iOS and iPadOS 44 pt default, 28 pt minimum; macOS 28 pt default, 20 pt minimum; and about 12 pt of padding around bezelled controls, 24 pt around unbezelled ones. Default text is 17 pt on iOS and 13 pt on macOS. [HIG Buttons][hig-buttons], [HIG Accessibility][hig-a11y]
- **Material.** Minimum touch target 48 dp. Material components pad themselves to 48 dp only when interactive; Compose also expands the touch target outside a small element's bounds; `minimumInteractiveComponentSize` reserves 48 dp of layout space while keeping the drawn size. [Android Compose defaults][compose]
- **Vercel guidelines.** If the visual target is under 24 px expand the hit target to at least 24 px; on mobile the minimum is 44 px. [Vercel guidelines][vercel]

### Techniques for enlarging the hit area without changing layout

- **Pseudo-element expansion.** An absolutely positioned `::before` or `::after` larger than the element extends its hit area; the element needs `position: relative`. [Ahmad Shadeed: target size][shadeed-target]
- **Centred minimum-size form.** GitHub Primer's mixin positions the pseudo-element at 50% / 50% with `width: 100%; height: 100%`, a `min-height` (and optional `min-width`) and a −50% translate, so it works for any control size. Primer ViewComponents applies it to buttons at 48 px by 48 px inside `@media (pointer: coarse)`. [Primer CSS mixin][primer-mixin], [Primer ViewComponents button][primer-vc]
- **Oversized native input.** Material Web's checkbox makes the invisible `<input>` itself 48 px by 48 px, absolutely positioned over an 18 px visual, and offers a mode that adds margin of `max(0px, (48px − size) / 2)` so layout reserves the space. [Material Web checkbox][mw-checkbox]
- **Line-height as hit area.** Radix Themes sets the checkbox root's height to the surrounding text's line height and draws the 16 px box as a pseudo-element inside it. [Radix base-checkbox.css][radix-checkbox]
- **Labels.** Associating a label with `for`/`id` and giving it block padding makes the text part of the target. [Ahmad Shadeed: target size][shadeed-target]
- **No dead zones.** Items in a list should have no gaps between them; use padding rather than margin. [Rauno][rauno]
- **`touch-action: manipulation`** on controls prevents double-tap zoom. [Vercel guidelines][vercel] Supported in Chrome 36, Firefox 52, Safari 13 (iOS 9.3). [BCD touch-action][bcd-ta]
- **Tested here (Chromium 156).** A button with `::after { inset: -8px }` was hit 5 px outside its border and not 12 px outside. The same button inside an `overflow: hidden` wrapper was not hit outside the wrapper: clipping ancestors cut the hit area.
- **Overlap.** Expanded areas of neighbours overlap when the expansion exceeds half the gap; the later-painted element wins the overlap and, for WCAG, the overlapping part does not count. [WCAG 2.5.8][wcag258]

### Change the drawn size under `pointer: coarse`, or only the hit area?

| System | What changes on touch | Evidence |
| --- | --- | --- |
| Radix Themes | Nothing in size. Adds a translucent outline on `:active` under `pointer: coarse` as a tap highlight | [Radix base-button.css][radix-button] |
| GitHub Primer | Hit area only: 48 px pseudo-element under `pointer: coarse`. Inputs switch font size by viewport, not pointer | [Primer ViewComponents button][primer-vc], [Primer React TextInput][primer-ti] |
| Shopify Polaris | Drawn size, by breakpoint not pointer: medium button min-height 32 px below the `md` breakpoint and 28 px above; input text 16 px below and 13 px above | [Polaris Button][polaris-button], [Polaris TextField][polaris-tf], [Polaris size scale][polaris-size] |
| Material | Layout space: 48 dp reserved around a smaller visual | [Android Compose defaults][compose], [Material Web checkbox][mw-checkbox] |
| Apple | Different platform defaults: 44 pt on iOS, 28 pt on macOS | [HIG Accessibility][hig-a11y] |

`pointer` and `any-pointer` are supported in Chrome 41, Firefox 64, Safari 9. [BCD @media][bcd-media] Rauno's guidelines add: hide hover states on touch with `@media (hover: hover)`, and do not autofocus inputs on touch devices. [Rauno][rauno]

### Input font size and iOS zoom

- Safari on iOS zooms the page when a focused input's font size is 15 px or less; 16 px or more does not zoom. [CSS-Tricks 16px][csstricks-16], [Vercel guidelines][vercel], [Rauno][rauno]
- Disabling zoom in the viewport meta tag is an accessibility regression and is reported as ignored by recent iOS. [CSS-Tricks 16px][csstricks-16]
- **Keeping desktop size.** Primer CSS scopes 16 px to iOS with `@supports (-webkit-touch-callout: none)` and returns to body size at its `md` breakpoint. Primer React's comment reads "Ensures inputs don't zoom on mobile but are body-font size on desktop". Polaris uses a breakpoint. [Primer CSS form-control][primer-fc], [Primer React TextInput][primer-ti], [Polaris TextField][polaris-tf]
- A scale transform (16 px font scaled down) is mentioned in comments on the CSS-Tricks article; not evaluated here. [CSS-Tricks 16px][csstricks-16]

### Edge cases for a fixed band

- **Long labels.** WCAG 1.4.4 (AA) requires text to resize to 200% without loss of content or function; truncation is acceptable only if the full content is available on focus or activation and the user is told there is more; clipping on resize is a documented failure. [WCAG 1.4.4][wcag144]
- **Multi-line buttons.** Primer's wrapping variant switches `height` to `min-height` at the same token. Josh Comeau gives the same advice in general. [Primer React Button][primer-button], [Comeau][comeau]
- **`rem` versus `px`.** Comeau: font sizes in `rem` so the user's default font size applies; borders in `px`; horizontal padding usually `px`; browser zoom scales everything, the default-font-size setting scales only `rem`/`em`. A band fixed in `px` with text in `rem` will overflow at large default sizes; test at 32 px and 48 px root size. [Comeau][comeau]
- **Tall and dense scripts.** With an explicit `line-height`, glyphs from fallback fonts do not change the line box, so they overflow it rather than grow the control. [css-inline-3][inline3] Derived from [Capsize metrics][capsize]: at 13 px, Noto Sans Thai's ascent plus descent is 19.6 px and Noto Sans Arabic's is 27.5 px, against 15.3 px for San Francisco, so marks will overflow a 16 px line and can touch the edges of a 24 px control. Material's guidance that tall scripts (Arabic, Hindi, Thai, Vietnamese) and dense scripts (CJK) need extra line height is known only from a search summary; UNVERIFIED on the primary page. [Material language support][m2-lang]
- **Trimming and non-Latin text.** `cap alphabetic` is a Latin metric; Firefox alone supports the ideographic edges. [BCD text-box-edge][bcd-tbe], [ICS Media][ics]
- **Fractional pixels and Windows scale factors.** Border, outline and column-rule widths are snapped: a width between 0 and 1 device pixel becomes 1 device pixel, anything larger is rounded down to whole device pixels. [css-values-4][values4] At a device pixel ratio of 1.5 a 1 px border computes to 0.667 px (one device pixel) and a 5 px border to 7 device pixels, while a 5 px inset shadow stays 7.5 with a half-transparent row; heights are not snapped the same way, so `calc(3rem - 1px)` layouts can drift, and `box-sizing: border-box` avoids that. [Brosset][brosset] Safari 27.0 made this snapping consistent for all `border-width` value types. [Safari 27 notes][saf27]
- **Emoji.** Covered by the same first-available-font rule: with explicit `line-height` they cannot grow the line. [css-inline-3][inline3] Vertical position of emoji relative to cap height per platform was not researched. UNVERIFIED.

### So what, in numbers

Derived unless cited.

- **Fine pointers.** 24, 28 and 32 px controls already meet 24 px. A 16 px checkbox needs +4 px per side: `inset: -4px`.
- **Coarse pointers, 44 px.** Per-side block expansion: 24 px control 10 px, 28 px control 8 px, 32 px control 6 px, 16 px checkbox 14 px.
- **Neighbours.** Expansion per side must not exceed half the gap. Controls 28 px tall stacked with an 8 px gap have a 36 px pitch; a 44 px pitch needs a 16 px gap. Menu items with no gap cannot be expanded at all: raise the drawn row height instead (Polaris and Material change drawn or reserved size; Primer and Radix do not). [Polaris Button][polaris-button], [Android Compose defaults][compose]
- **Recommendation.** Keep drawn size on standalone controls and expand the hit area under `pointer: coarse`; for stacked rows (menus, lists, tabs) grow the row itself under `pointer: coarse`.
- **Inputs.** 13 px on desktop, 16 px wherever iOS can zoom.
- **Scale factors.** 28 px is 35, 42 and 49 device pixels at 125%, 150% and 175%. A 1 px border is one device pixel at all three (0.8, 0.667, 0.571 CSS px). A 2 px outline is 2, 3 and 3 device pixels. A 16 px icon centred in 28 px starts at 6 CSS px, which is 7.5 device pixels at 125%: a half-pixel position worth checking for blur (24 and 32 px controls land on whole pixels).

Sketch:

```css
@layer components {
  .control { position: relative; touch-action: manipulation; }

  /* 16px checkbox to 24px on any pointer. */
  .checkbox::after { content: ""; position: absolute; inset: -4px; }

  @media (pointer: coarse) {
    /* Standalone controls: hit area only, centred, at least 44 x 44. */
    .control::after {
      content: "";
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: 50%;
      inline-size: 100%;
      block-size: 100%;
      min-inline-size: 44px;
      min-block-size: 44px;
      translate: -50% -50%;
    }
    /* Stacked rows: grow the row instead. */
    .menu-item { min-block-size: 44px; }
    /* iOS focus zoom. */
    .field input { font-size: max(16px, 1em); }
  }
}
```

The `max(16px, 1em)` form and the `pointer: coarse` scoping for the font size are this document's suggestion, not taken from a source; the sourced alternatives are the `@supports (-webkit-touch-callout: none)` and breakpoint forms above. Ancestors with `overflow: hidden` or `clip` cut the expanded area (tested here).

---

## 4. Focus rings and hairlines

### Requirements

- **2.4.7 Focus Visible (AA)** requires a visible indicator; **2.4.13 Focus Appearance** defines how visible. [WCAG 2.4.13][wcag2413]
- **2.4.13 is Level AAA in WCAG 2.2.** The indicator must cover an area at least that of a 2 CSS px thick perimeter of the unfocused component and have a contrast ratio of "at least 3:1 between the same pixels in the focused and unfocused states". Exceptions: the user agent draws it and the author cannot adjust it, or the author has not modified it or its background. Only the part of the indicator that changes by 3:1 counts, so a two-colour indicator is fine. An inset indicator must be thicker than 2 px. Shadow and glow outside the component do not count toward the perimeter. [WCAG 2.4.13][wcag2413]
- **2.4.11 is not Focus Appearance.** In final WCAG 2.2 it is Focus Not Obscured (Minimum), AA: a focused component is "not entirely hidden due to author-created content" such as sticky headers or non-modal dialogs. [WCAG 2.4.11][wcag2411]
- **1.4.11 Non-text Contrast (AA)** is what requires the indicator to contrast 3:1 with adjacent colours; 2.4.13 is a change-of-contrast test. [WCAG 2.4.13][wcag2413], [MDN :focus-visible][mdn-fv]
- **Technique C40, two-colour indicator.** A light band and a dark band, each at least 2 CSS px thick, with at least 9:1 between them, so one of them reaches 3:1 against any solid background. The technique's example is an inner 2 px light outline with zero offset plus a 4 px dark box-shadow. It warns that `box-shadow` alone is often suppressed in forced-colours modes. [WCAG C40][c40]
- **Sara Soueidan's guide** adds the arithmetic: a solid 2 px outline meets the perimeter area; an inner (inset) outline needs 3 px; dashed needs 4 px. Her two-colour form is a 3 px outline plus a 6 px shadow in the opposite colour. [Soueidan][soueidan]

### A ring that follows the radius, at an offset, without shifting layout

| Feature | Chrome | Firefox | Safari | Source |
| --- | --- | --- | --- | --- |
| `outline` follows `border-radius` | 94 | 88 | 16.4 | [BCD outline][bcd-outline] |
| `outline-offset` | 1 | 1.5 | 1.2 | [BCD outline-offset][bcd-oo] |
| `outline-offset: inset` | no | no | 27.3 beta | [BCD outline-offset][bcd-oo], [Safari 27.3 beta notes][saf273] |
| `:focus-visible` | 86 | 85 | 15.4 | [BCD :focus-visible][bcd-fv] |
| `forced-colors` media feature | 89 | 89 | 16, never matches `active` | [BCD @media][bcd-media] |
| `forced-color-adjust` | 89 | 113 | no | [BCD forced-color-adjust][bcd-fca] |
| `contrast-color()` | 147 | 146 | 26 | [BCD color][bcd-color] |
| `light-dark()` | 123 | 120 | 17.5 | [BCD color][bcd-color] |

- **Outlines never affect layout.** The spec says an outline does not influence the position or size of any box, so showing or hiding it does not reflow. [css-ui-4][ui4]
- **Shape is not specified exactly.** The spec "does not define the exact position or shape of the outline"; it should follow the border-radius curve and corner-shape; negative offsets shrink it into the box; `outline-width` is ignored for `outline-style: auto`, which lets the browser draw a platform ring. [css-ui-4][ui4]
- **Tested here (Chromium 156).** With `border-radius: 8px`, `outline-offset: 32px` and a 16 px outline, the outline's inner edge matched a 40 px radius and its outer edge a 56 px radius: outline radius = border radius + offset, exactly concentric. A square box kept square outline corners. A negative offset reduced the radius by the same amount. A `box-shadow` spread of 48 px on the same 8 px box was visibly sharper at the corners than radius + spread, as the spec's adjustment for radius smaller than spread predicts. [css-backgrounds-3][bg3]
- **Firefox and Safari geometry at an offset** were not tested. Safari 27.0 fixed outline radii for non-auto styles, auto outlines following border radii more closely, the offset being too large for `outline: auto` on macOS, and `outline-width` being ignored with `auto`; the 27.3 beta snaps the computed `outline-offset` as a line width. [Safari 27 notes][saf27], [Safari 27.3 beta notes][saf273]
- **Outline or box-shadow?** Rauno's guideline says "Box shadow should be used for focus rings, not outline", with a footnote that the reason was Safari before 16.4 not rounding outlines. Safari 16.4 shipped in March 2023, so the reason has largely lapsed. [Rauno][rauno], [BCD outline][bcd-outline]
- **Shipping recipes (read as source).**
  - Radix Themes: `outline: 2px solid` in the focus colour with `outline-offset: 2px` on solid buttons and `-1px` on soft, outline and surface variants. [Radix base-button.css][radix-button]
  - GitHub Primer: `outline: 2px solid` with `outline-offset: -2px` and `box-shadow: none`; on emphasis-coloured buttons it adds `box-shadow: inset 0 0 0 3px` in the on-emphasis colour, a two-colour inset ring. Under forced colours it sets a 1 px transparent outline on `:focus`. [Primer focus mixins][primer-focus], [Primer React Button][primer-button]
  - IBM Carbon: `outline: 2px solid` focus colour at `outline-offset: -2px`, switching to a dotted style under `prefers-contrast`; its shadow-based variant pairs `box-shadow: 0 0 0 3px` with `outline: 1px solid transparent`. [Carbon focus-outline][carbon]

### Forced colours

- In forced-colours mode `box-shadow` is forced to `none`; `border-color` and `outline-color` are replaced with system colours at paint time. [MDN forced-colors][mdn-fc]
- So a shadow-only ring disappears. Keeping a real outline, or a transparent one that the mode repaints in a system colour, preserves it. [WCAG C40][c40], [Carbon focus-outline][carbon], [Piccalilli transparent outlines][picc-hc]
- Safari implements the media feature but it never matches `active`, because Apple platforms have no forced-colours mode. [BCD @media][bcd-media]

### `:focus-visible` heuristics

The Selectors 4 suggestions (non-normative, read as source): always indicate if the user has asked for it; indicate if the element supports keyboard input (any element that would raise a virtual keyboard, such as a text input); indicate after keyboard or other non-pointer interaction; do not indicate when a pointer focuses an element that does not support keyboard input; on script-driven focus moves, inherit the previous element's state; a newly displayed element that takes focus automatically (a dialog's default button) should indicate. [selectors-4][sel4]

- Consequence: text inputs match `:focus-visible` on mouse click, buttons do not. [selectors-4][sel4], [MDN :focus-visible][mdn-fv]
- Safari 27.0 fixed programmatic focus after keyboard interaction not matching, and a false match after `focus()` triggered by clicking a button with child elements; the 27.3 beta fixes it showing after `focus()` inside an already focused ancestor. [Safari 27 notes][saf27], [Safari 27.3 beta notes][saf273]
- Vercel: prefer `:focus-visible` over `:focus`, and use `:focus-within` for grouped controls. [Vercel guidelines][vercel]

### Hairlines on high-density displays

- **Snapping makes sub-pixel widths safe.** By the css-values-4 algorithm a `0.5px` border is one device pixel at 1x and 2x, and one device pixel (0.33 CSS px) at 3x. `outline-width` is snapped the same way. [css-values-4][values4], [css-ui-4][ui4]
- **History.** Older reports describe 0.5 px borders disappearing on non-retina screens and in collapsed tables, which is why resolution media queries were used as a guard. Those reports are from roughly 2014 to 2016 and were read only as a search summary. UNVERIFIED for current engines beyond the spec text. [WebKit bug 151150][wkbug-151150]
- **`resolution` media feature.** Chrome 29, Firefox 8, Safari 16. [BCD @media][bcd-media]
- **`border-width: thin`** is defined as exactly 1 px (medium 3 px, thick 5 px); it is not a hairline. [css-backgrounds-3][bg3]
- **A `hairline` keyword is specified but not shipped.** The CSSWG resolved on 2026-03-04 to add `hairline` to `<line-width>` (the thinnest recognisable width, snapped to device pixels) and to add `<line-width>` to `gap`, `text-decoration-thickness` and `stroke-width`. The compatibility data has no entry for it. [csswg #3720][csswg3720], [BCD border-width][bcd-bw]
- **A shipping hairline token.** Polaris defines `border-width-0165` as 0.66 px and uses it for inset shadow borders. Derived: 0.66 px is one device pixel at every ratio from 1 to 3 when used as a border width. [Polaris size scale][polaris-size], [Polaris Checkbox][polaris-checkbox]

### Translucent borders and shadows as edges

- **`background-clip: padding-box`.** By default the background paints under the border, so a translucent border shows the element's own fill. Clipping the background to the padding box lets the border blend with whatever is behind the element instead. [Clare Bee][clarebee], [BCD background-clip][bcd-bgclip]
- **Why practitioners add a shadow.** Vercel: combine borders and shadows, and semi-transparent borders improve edge clarity; use at least two shadow layers. [Vercel guidelines][vercel] Jakub Krehel's recipe replaces the border with three layers: a 1 px spread ring at 6% black, plus `0 1px 2px -1px` at 6% and `0 2px 4px` at 4%; dark mode uses a 1 px ring at 8% white; a translucent edge adapts to any backdrop. For images he uses a 1 px outline at 10% with `outline-offset: -1px`. [jakub.kr][jakub]
- **The trade-off.** Borders and outlines are snapped to whole device pixels and stay crisp at fractional scale factors; `box-shadow` is not snapped and is antialiased at 1.25x and 1.5x. Shadows never take layout space; borders do. [Brosset][brosset], [css-backgrounds-3][bg3]
- **Old WebKit caveat.** A long-standing bug report describes the background showing at rounded corners when `border-radius`, `background-clip: padding-box`, an rgba border and a `box-shadow` are combined. Current status not checked. UNVERIFIED. [WebKit bug 63952][wkbug-63952]

### So what, in numbers

- **Ring geometry.** Control radius 6, 2 px gap, 2 px ring: ring inner radius 8, outer radius **10 px** (Derived; rule tested in Chromium only). At 24 and 32 px controls with radii 5 and 7: 9 and 11 px.
- **Thickness.** 2 px solid outside the control meets the 2.4.13 perimeter; an inset ring needs 3 px. [WCAG 2.4.13][wcag2413], [Soueidan][soueidan]
- **Contrast.** Two bands, each at least 2 px, 9:1 between them. [WCAG C40][c40]
- **Shadow rings on small radii.** For spread 4 px on radius 2 px the spec's adjustment gives 5.5 px instead of 6 (Derived from the formula in the spec's change notes); for radius at least equal to spread it is exactly radius + spread. Negligible for a 6 px control. [css-backgrounds-3][bg3]
- **Scale factors.** A 2 px outline is 2, 3, 3 device pixels at 125%, 150%, 175% (Derived from [css-values-4][values4]).
- **Hairline.** `1px` everywhere is one device pixel at 100% to 175%; use `0.5px` only if a thinner line at 2x and 3x is wanted.

Recipe:

```css
@layer components {
  .control:focus-visible {
    /* Dark band: a real outline, so it survives forced colours and follows the radius. */
    outline: 2px solid var(--focus-outer);       /* dark */
    outline-offset: 2px;
    /* Light band: fills the 2px gap between control and outline. 9:1 against the dark band. */
    box-shadow: var(--control-shadow, 0 0 #0000), 0 0 0 2px var(--focus-inner);
  }

  /* Text fields match :focus-visible on click; keep the same ring. */

  @media (forced-colors: active) {
    .control:focus-visible { outline-color: Highlight; }
  }

  /* Edges: crisp translucent border plus a soft shadow for depth. */
  .surface {
    border: 1px solid var(--border-translucent);
    background-clip: padding-box;
    box-shadow: 0 1px 2px -1px rgb(0 0 0 / 0.06), 0 2px 4px rgb(0 0 0 / 0.04);
  }
}
```

Never set `outline: none` without a replacement; where a component must use a shadow-only ring, keep `outline: 2px solid transparent`. [css-ui-4][ui4], [WCAG C40][c40]

---

## Edge cases to test

Concentric radii

- [ ] Popup at 10 px (shadow edge) and 11 px (1 px border) with 6 px items: arcs parallel at 100%, 125%, 150%, 200%.
- [ ] Field with inner button at inset 0, 2 and 3 px: radii 5, 3, 2.
- [ ] Gap larger than radius: floor applies, no negative `border-radius`, no square corner where one is not wanted.
- [ ] Control inside a roomy card keeps its standalone 6 px radius (published value reset).
- [ ] Three levels of nesting (group in field in popup): second-name hand-off holds.
- [ ] Theme radius factor of 0 and "full": pills stay pills, checkboxes stay distinct from radios.
- [ ] `corner-shape: squircle` in Chrome 139+: nested corners still look parallel; outline and shadow follow.
- [ ] Clipped media inside a rounded surface: no background bleed at corners in Safari.

Text centring

- [ ] macOS (San Francisco), Windows 11 at 100%, 125%, 150% (Segoe UI), Android (Roboto), Linux (Noto Sans, Ubuntu, Cantarell): capitals centred within 0.5 px with `text-box`, and the fallback error without it.
- [ ] Firefox 153 or earlier, Safari 18.1 or earlier, Chrome 132 or earlier: fallback path looks acceptable.
- [ ] Label as flex item is trimmed; `inline-flex` control itself is not relied on.
- [ ] Truncated trimmed label with "g", "y", "Å", "Ç": nothing clipped in Chrome, Firefox and Safari.
- [ ] `<input>`, `<textarea>`, `<select>`: no `text-box` applied; text not clipped.
- [ ] Button next to input, `align-items: center`: baseline difference at most 1 device pixel on Windows.
- [ ] Row with `align-items: baseline`: empty button, icon-only button, empty input, placeholder-only input, select.
- [ ] Web font swap: trimmed label does not jump when the font changes.
- [ ] CJK, Thai, Arabic, Devanagari, Vietnamese labels in 24, 28 and 32 px controls: marks not clipped by any overflow rule.
- [ ] Emoji in a label: line box unchanged, emoji not clipped.
- [ ] Icon plus label: icon centre equals cap-height centre.

Hit areas

- [ ] 16 px checkbox: 24 px target on mouse; 44 px on touch.
- [ ] Two 28 px buttons 8 px apart on touch: expanded areas do not overlap, or overlap resolves predictably.
- [ ] Menu and list rows on touch: 44 px rows, no dead zones.
- [ ] Control inside `overflow: hidden`, a scroll container, or a dialog edge: expanded area clipped or not.
- [ ] Hybrid devices (touch laptop, iPad with trackpad): `pointer` versus `any-pointer`.
- [ ] iOS Safari: focusing each text field does not zoom; pinch zoom still allowed.
- [ ] Root font size 20, 24, 32 px: labels wrap or truncate with full text reachable; nothing clipped.
- [ ] Browser zoom 200% and 400%.
- [ ] Multi-line button: `min-block-size` variant grows, radius still sensible.

Focus rings and hairlines

- [ ] Ring concentric at offset in Chrome, Firefox and Safari 16.4+, for radii 0, 3, 6 and pill.
- [ ] Ring on white, on the darkest surface, on the accent colour, over an image.
- [ ] Windows contrast themes (forced colours): ring visible, uses a system colour, shadows gone.
- [ ] Mouse click on a text field shows the ring; mouse click on a button does not; keyboard shows both.
- [ ] Ring not clipped by `overflow: hidden` ancestors, scroll containers or popup edges.
- [ ] Ring on a control that already has a box-shadow: both layers present.
- [ ] 1 px borders at 125%, 150%, 175%: uniform thickness on all four sides, no doubled lines between adjacent controls.
- [ ] Translucent border over light, dark and image backdrops, with and without `background-clip: padding-box`.
- [ ] `outline: auto` not accidentally used (width ignored, platform ring).

---

## Where sources disagree

- **Outline or box-shadow for focus rings.** Rauno's guidelines say box-shadow because outlines ignore radius; the compatibility data shows outlines following radius in all engines since Safari 16.4, and Radix, Primer and Carbon all ship outline-based rings. WCAG C40 and MDN warn that box-shadow disappears in forced colours. [Rauno][rauno], [BCD outline][bcd-outline], [WCAG C40][c40]
- **Strict concentricity or a scaled floor.** Apple and the web write-ups state the subtraction rule; Radix Themes ships item radii above what the rule gives (3 px where the rule gives 2; 4 px where it gives 0). [WWDC25 356][wwdc356], [Radix base-menu.css][radix-menu]
- **Direction of derivation.** Cloud Four and Apple derive inward (inner = outer − gap); Andy Bell and Jakub Krehel derive outward (outer = inner + gap). Same geometry; different token ownership. [Cloud Four][cloudfour], [Piccalilli][picc-radius], [jakub.kr][jakub]
- **Is `text-box-edge` inherited?** The spec's property table says yes; the spec's prose and MDN say no. [css-inline-3][inline3], [MDN text-box-edge][mdn-tbe]
- **Does Chrome trim inline boxes?** The compatibility data says no; an inline span measured here in Chromium 156 shrank to cap height. [BCD text-box-trim][bcd-tbt]
- **Firefox bug status versus release.** The implementation bug for `text-box-trim` is still open with a behind-pref flag, while the release notes and the enabling bug show it shipped in 154. [Firefox bug 1816038][fxbug-impl], [Firefox 154 notes][fx154]
- **Touch: resize or overlay.** Polaris and Material change drawn or reserved size; Primer overlays a larger hit area; Radix changes nothing. Polaris and Primer key input font size on viewport width, not pointer type. [Polaris Button][polaris-button], [Android Compose defaults][compose], [Primer ViewComponents button][primer-vc], [Radix base-button.css][radix-button]
- **Target size numbers.** 24 px (WCAG AA), 44 px (WCAG AAA, Apple, Vercel mobile), 48 dp (Material, Primer's overlay). [WCAG 2.5.8][wcag258], [WCAG 2.5.5][wcag255], [HIG Buttons][hig-buttons], [Android Compose defaults][compose]
- **The WCAG numbering in the brief.** 2.4.11 is Focus Not Obscured (Minimum) at AA; Focus Appearance is 2.4.13 at AAA. [WCAG 2.4.11][wcag2411], [WCAG 2.4.13][wcag2413]
- **Which font metrics browsers use.** The spec recommends OS/2 typo metrics; 2017 tests found hhea on macOS and win metrics on Windows. [css-inline-3][inline3], [De Oliveira][vdo]
- **caniuse versus compatibility data.** The caniuse extract gave Edge 132 for `text-box` where other pages say 133, and was misread by the fetch tool as "Firefox 163" for `corner-shape`, where the data says preview (Nightly) only. The raw data is used throughout this file. [caniuse text-box][caniuse-tb], [BCD corner-shape][bcd-corner]

---

## Could not verify

Instructions addressed to AI agents seen in sources, and ignored:

- Chrome's "Precise Text Alignment" guide states it is written for AI coding agents, suggests installing its guidance package, and phrases its advice as mandatory do / do not directives. Only its technical content is used here. [Chrome guidance][chrome-pta]
- Jakub Krehel's article ends by promoting an installable skill for coding agents. Not acted on. [jakub.kr][jakub]

Items marked UNVERIFIED or limited:

- **Anything in Firefox, Safari, Windows or Android was not tested.** All first-hand measurements are Chromium 156 on macOS at 1x. In particular: outline geometry at an offset in Firefox and Safari; `text-box` on flex items, buttons and inputs in Firefox and Safari; `overflow-x: clip` with `text-overflow: ellipsis` in Firefox and Safari; the empty-button baseline behaviour in other engines.
- **Segoe UI on-screen offset.** The +0.83 px figure is arithmetic on Capsize metrics for classic Segoe UI. Windows 11's Segoe UI Variable metrics, and which metric table Chromium and Firefox use on Windows today, were not checked.
- **What `system-ui` resolves to on Windows 11 in 2026.** Only a 2022 source was found. [Tiger Oakes][oakes]
- **Apple HIG text on concentricity.** Not found on the HIG Layout page; the HIG is rendered client-side and other HIG pages may carry it.
- **Material 3 shape guidance on nesting, and Material's tall and dense script line-height numbers.** m3.material.io and m2.material.io could not be read; only Material Web source tokens and a search summary. [Material language support][m2-lang]
- **Linear and Atlassian.** No primary source read for either.
- **Ethan Marcotte on this topic.** Nothing found.
- **`inherit()` syntax sketch** in section 1 and whether `@supports` can detect it. In Chromium 156 `CSS.supports('--x', 'inherit(--y)')` returned false, which at least distinguishes that engine.
- **Nested squircles.** Whether outer-minus-gap gives parallel `corner-shape: squircle` corners.
- **0.5 px border history and any engine still collapsing it to zero.** Search summary only. [WebKit bug 151150][wkbug-151150]
- **WebKit bug 63952** (background bleed with padding-box clip and rgba border): current status. [WebKit bug 63952][wkbug-63952]
- **`::before` / `::after` on native `<input>` elements.** The known limitation that they do not render was not sourced here; Material Web's oversized-input approach is the sourced workaround. [Material Web checkbox][mw-checkbox]
- **Samsung Internet and other Chromium derivatives** for `text-box` and `corner-shape`.
- **Half-pixel icon blur at 125%** for the 28 px band: derived concern, not observed.
- **caniuse usage percentages** (87.94% for `text-box`, 72.56% for `corner-shape`) come from a fetch extract. [caniuse text-box][caniuse-tb], [caniuse corner-shape][caniuse-corner]

---

## Sources

Specifications

- Editor's drafts, all read as source: [css-backgrounds-3], [css-inline-3], [css-values-4], [css-ui-4], [css-align-3], [css-flexbox-1], [selectors-4].
- CSSWG issues: [csswg #7707] (nested radii keyword proposal) and [csswg #3720] (`hairline` keyword).
- WCAG 2.2 Understanding pages: [2.5.8][wcag258], [2.5.5][wcag255], [2.4.11][wcag2411], [2.4.13][wcag2413], [1.4.4][wcag144]; technique [C40][c40].

Browser data and release notes

- MDN browser-compat-data 8.1.10, raw JSON, linked per feature in the tables.
- [Safari 27.3 beta notes][saf273], [Safari 27 notes][saf27], [Firefox 154 notes][fx154], [Firefox 151 notes][fx151], [Firefox experimental features][fx-exp], [web.dev August 2026][webdev-aug], [Chrome status: inherit()][chromestatus-inherit], [blink-dev intent][blinkdev-inherit].
- Bugs: [Firefox 2050141][fxbug-ship], [1816038][fxbug-impl], [2068630][fxbug-align], [2091710][fxbug-inherit]; [WebKit 252161][wkbug-252161], [151150][wkbug-151150], [63952][wkbug-63952].

Apple

- [WWDC25 356][wwdc356], [WWDC25 323][wwdc323], [ConcentricRectangle][apple-cr], [concentric(minimum:)][apple-cmin], [RoundedCornerStyle.continuous][apple-continuous], [Adopting Liquid Glass][apple-alg], [HIG Layout][hig-layout], [HIG Buttons][hig-buttons], [HIG Accessibility][hig-a11y], [Apple forum thread][apple-forum].

Design-system source code

- Radix Themes: [radius.css][radix-radius], [space.css][radix-space], [base-button.css][radix-button], [base-checkbox.css][radix-checkbox], [base-card.css][radix-card], [base-menu.css][radix-menu], [text-field.css][radix-tf], [radius docs][radix-docs].
- GitHub Primer: [CSS mixin][primer-mixin], [CSS form-control][primer-fc], [ViewComponents button][primer-vc], [React Button][primer-button], [React TextInput][primer-ti], [focus mixins][primer-focus].
- Shopify Polaris: [Button][polaris-button], [TextField][polaris-tf], [Checkbox][polaris-checkbox], [size scale][polaris-size].
- IBM Carbon: [focus-outline][carbon]. Material Web: [shape tokens][mw-shape], [checkbox][mw-checkbox]. [Android Compose defaults][compose]. [shadcn theming][shadcn]. [Capsize metrics][capsize].

Practitioners

- [Vercel guidelines][vercel], [Rauno Freiberg][rauno], [Jakub Krehel][jakub], [Cloud Four][cloudfour], [Cloud Four: limitation][cloudfour-limit], [Andy Bell][picc-radius], Roman Komarov ([inherit()][kizu-inherit], [self-modifying variables][kizu-smv], [cap-height align][kizu-cap]), [Figma][figma], [Chrome: corner-shape internals][chrome-corner], [Chrome: text-box-trim][chrome-tbt], [Chrome guidance][chrome-pta], [WebKit: Safari 18.2][webkit182], [CSS-Tricks text-box][csstricks-tb], [CSS-Tricks 16px][csstricks-16], [Vincent De Oliveira][vdo], [Tonsky][tonsky], [Matthias Ott][ott], Ahmad Shadeed ([cap][shadeed-cap], [target size][shadeed-target]), [Sara Soueidan][soueidan], [Josh Comeau][comeau], [Patrick Brosset][brosset], [Tiger Oakes][oakes], [Nil Coalescing][nilco], [Piccalilli text-box][picc-tb], [Piccalilli transparent outlines][picc-hc], [ICS Media][ics], [Clare Bee][clarebee], [DEV: concentric rule][dev-concentric].

[bg3]: https://drafts.csswg.org/css-backgrounds-3/
[inline3]: https://drafts.csswg.org/css-inline-3/
[values4]: https://drafts.csswg.org/css-values-4/#snap-a-length-as-a-border-width
[ui4]: https://drafts.csswg.org/css-ui-4/#outline-props
[align3]: https://drafts.csswg.org/css-align-3/#baseline-rules
[flex1]: https://drafts.csswg.org/css-flexbox-1/#flex-baselines
[sel4]: https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo
[css-backgrounds-3]: https://drafts.csswg.org/css-backgrounds-3/
[css-inline-3]: https://drafts.csswg.org/css-inline-3/
[css-values-4]: https://drafts.csswg.org/css-values-4/
[css-ui-4]: https://drafts.csswg.org/css-ui-4/
[css-align-3]: https://drafts.csswg.org/css-align-3/
[css-flexbox-1]: https://drafts.csswg.org/css-flexbox-1/
[selectors-4]: https://drafts.csswg.org/selectors-4/
[csswg7707]: https://github.com/w3c/csswg-drafts/issues/7707
[csswg #7707]: https://github.com/w3c/csswg-drafts/issues/7707
[csswg3720]: https://github.com/w3c/csswg-drafts/issues/3720
[csswg #3720]: https://github.com/w3c/csswg-drafts/issues/3720
[wcag258]: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
[wcag255]: https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
[wcag2411]: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
[wcag2413]: https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
[wcag144]: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
[c40]: https://www.w3.org/WAI/WCAG22/Techniques/css/C40

[bcd-browsers]: https://github.com/mdn/browser-compat-data/tree/main/browsers
[bcd-property]: https://github.com/mdn/browser-compat-data/blob/main/css/at-rules/property.json
[bcd-container]: https://github.com/mdn/browser-compat-data/blob/main/css/at-rules/container.json
[bcd-inherit]: https://github.com/mdn/browser-compat-data/blob/main/css/types/inherit.json
[bcd-corner]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/corner-shape.json
[bcd-overflow]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/overflow.json
[bcd-ocm]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/overflow-clip-margin.json
[bcd-if]: https://github.com/mdn/browser-compat-data/blob/main/css/types/if.json
[bcd-function]: https://github.com/mdn/browser-compat-data/blob/main/css/at-rules/function.json
[bcd-tbt]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/text-box-trim.json
[bcd-tbe]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/text-box-edge.json
[bcd-length]: https://github.com/mdn/browser-compat-data/blob/main/css/types/length.json
[bcd-fsa]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/font-size-adjust.json
[bcd-fontface]: https://github.com/mdn/browser-compat-data/blob/main/css/at-rules/font-face.json
[bcd-bs]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/baseline-source.json
[bcd-ai]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/align-items.json
[bcd-ta]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/touch-action.json
[bcd-media]: https://github.com/mdn/browser-compat-data/blob/main/css/at-rules/media.json
[bcd-outline]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/outline.json
[bcd-oo]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/outline-offset.json
[bcd-fv]: https://github.com/mdn/browser-compat-data/blob/main/css/selectors/focus-visible.json
[bcd-fca]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/forced-color-adjust.json
[bcd-color]: https://github.com/mdn/browser-compat-data/blob/main/css/types/color.json
[bcd-bw]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/border-width.json
[bcd-bgclip]: https://github.com/mdn/browser-compat-data/blob/main/css/properties/background-clip.json

[saf273]: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes
[saf27]: https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes
[fx154]: https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/154
[fx151]: https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/151
[fx-exp]: https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Experimental_features
[webdev-aug]: https://web.dev/blog/web-platform-08-2026
[chromestatus-inherit]: https://chromestatus.com/feature/5996914579472384
[blinkdev-inherit]: https://groups.google.com/a/chromium.org/g/blink-dev/c/nCUNGmfAOMU
[fxbug-ship]: https://bugzilla.mozilla.org/show_bug.cgi?id=2050141
[fxbug-impl]: https://bugzilla.mozilla.org/show_bug.cgi?id=1816038
[fxbug-align]: https://bugzilla.mozilla.org/show_bug.cgi?id=2068630
[fxbug-inherit]: https://bugzilla.mozilla.org/show_bug.cgi?id=2091710
[wkbug-252161]: https://bugs.webkit.org/show_bug.cgi?id=252161
[wkbug-151150]: https://bugs.webkit.org/show_bug.cgi?id=151150
[wkbug-63952]: https://bugs.webkit.org/show_bug.cgi?id=63952
[caniuse-tb]: https://caniuse.com/css-text-box-trim
[caniuse-corner]: https://caniuse.com/mdn-css_properties_corner-shape

[mdn-corner]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/corner-shape
[mdn-tbe]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-edge
[mdn-tbt]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-trim
[mdn-fsa]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size-adjust
[mdn-ao]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/ascent-override
[mdn-fc]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors
[mdn-fv]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible

[wwdc356]: https://developer.apple.com/videos/play/wwdc2025/356/
[wwdc323]: https://developer.apple.com/videos/play/wwdc2025/323/
[apple-cr]: https://developer.apple.com/documentation/swiftui/concentricrectangle
[apple-cmin]: https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric(minimum:)
[apple-continuous]: https://developer.apple.com/documentation/swiftui/roundedcornerstyle/continuous
[apple-alg]: https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
[apple-forum]: https://developer.apple.com/forums/thread/794685
[hig-layout]: https://developer.apple.com/design/human-interface-guidelines/layout
[hig-buttons]: https://developer.apple.com/design/human-interface-guidelines/buttons
[hig-a11y]: https://developer.apple.com/design/human-interface-guidelines/accessibility

[radix-radius]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/styles/tokens/radius.css
[radix-space]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/styles/tokens/space.css
[radix-button]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-button.css
[radix-checkbox]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-checkbox.css
[radix-card]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-card.css
[radix-menu]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/_internal/base-menu.css
[radix-tf]: https://github.com/radix-ui/themes/blob/main/packages/radix-ui-themes/src/components/text-field.css
[radix-docs]: https://www.radix-ui.com/themes/docs/theme/radius
[primer-mixin]: https://github.com/primer/css/blob/main/src/support/mixins/misc.scss
[primer-fc]: https://github.com/primer/css/blob/main/src/forms/form-control.scss
[primer-vc]: https://github.com/primer/view_components/blob/main/app/components/primer/beta/button.pcss
[primer-button]: https://github.com/primer/react/blob/main/packages/react/src/Button/ButtonBase.module.css
[primer-ti]: https://github.com/primer/react/blob/main/packages/react/src/internal/components/TextInputWrapper.module.css
[primer-focus]: https://github.com/primer/react/tree/main/packages/postcss-preset-primer/src/mixins
[polaris-button]: https://github.com/Shopify/polaris/blob/main/polaris-react/src/components/Button/Button.module.css
[polaris-tf]: https://github.com/Shopify/polaris/blob/main/polaris-react/src/components/TextField/TextField.module.css
[polaris-checkbox]: https://github.com/Shopify/polaris/blob/main/polaris-react/src/components/Checkbox/Checkbox.module.css
[polaris-size]: https://github.com/Shopify/polaris/blob/main/polaris-tokens/src/size.ts
[carbon]: https://github.com/carbon-design-system/carbon/blob/main/packages/styles/scss/utilities/_focus-outline.scss
[mw-shape]: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-shape.scss
[mw-checkbox]: https://github.com/material-components/material-web/blob/main/checkbox/internal/_checkbox.scss
[compose]: https://developer.android.com/develop/ui/compose/accessibility/api-defaults
[shadcn]: https://ui.shadcn.com/docs/theming
[capsize]: https://www.npmjs.com/package/@capsizecss/metrics
[m2-lang]: https://m2.material.io/design/typography/language-support.html

[vercel]: https://vercel.com/design/guidelines
[rauno]: https://interfaces.rauno.me/
[jakub]: https://jakub.kr/writing/details-that-make-interfaces-feel-better
[cloudfour]: https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/
[cloudfour-limit]: https://cloudfour.com/thinks/an-interesting-limitation-of-css-custom-properties/
[picc-radius]: https://piccalil.li/blog/relative-rounded-corners
[picc-tb]: https://piccalil.li/blog/why-im-excited-about-text-box-trim-as-a-designer/
[picc-hc]: https://piccalil.li/blog/use-transparent-borders-and-outlines-to-assist-with-high-contrast-mode/
[kizu-inherit]: https://blog.kizu.dev/play-with-inherit-function/
[kizu-smv]: https://kizu.dev/self-modifying-variables/
[kizu-cap]: https://blog.kizu.dev/cap-height-align/
[figma]: https://www.figma.com/blog/desperately-seeking-squircles/
[chrome-corner]: https://developer.chrome.com/blog/implementing-corner-shape
[chrome-tbt]: https://developer.chrome.com/blog/css-text-box-trim
[chrome-pta]: https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/precise-text-alignment
[webkit182]: https://webkit.org/blog/16301/webkit-features-in-safari-18-2/
[csstricks-tb]: https://css-tricks.com/two-css-properties-for-trimming-text-box-whitespace/
[csstricks-16]: https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/
[vdo]: https://iamvdo.me/en/blog/css-font-metrics-line-height-and-vertical-align
[tonsky]: https://tonsky.me/blog/centering/
[ott]: https://matthiasott.com/notes/the-thing-with-leading-in-css
[shadeed-cap]: https://ishadeed.com/article/css-cap-unit/
[shadeed-target]: https://ishadeed.com/article/target-size/
[soueidan]: https://www.sarasoueidan.com/blog/focus-indicators/
[comeau]: https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/
[brosset]: https://patrickbrosset.com/articles/2024-06-21-invasion-of-the-border-snappers/
[oakes]: https://tigeroakes.com/posts/segoe-ui-variable/
[nilco]: https://nilcoalescing.com/blog/ConcentricRectangleInSwiftUI
[ics]: https://ics.media/en/entry/250319/
[clarebee]: https://clarebee.github.io/css-experiments/css/2018/12/31/borders.html
[dev-concentric]: https://dev.to/sgbp/the-concentric-border-radius-rule-why-nested-rounded-corners-look-slightly-wrong-3hog

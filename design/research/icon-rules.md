# Icon rules: the evidence base

Research notes for the icon specification of a web component library (React, SVG icons) whose controls are 24, 28 and 32 CSS px tall with 13 to 14 px text. The goal is icons that never look thin, heavy, blurry, pixelated or misaligned next to text, at any size, on 1x and 2x displays, in light and dark schemes. Compiled 2026-11-19.

## How to read this file

- Every claim carries a link to the page it came from. Numbers are reported as the source states them.
- **Read as raw text** means the page's own text was read directly (page data, rendered page text, or a source file in the project's repository). Other pages were read through a fetch tool that returns an extract; for those, the key phrases were then string-matched against the raw page markup.
- **Measured from source** means the number was read off the geometry of one glyph in the set's own SVG source (usually the plus or search glyph), because the set publishes no written spec for it. It is evidence about that glyph, not a published rule.
- **Derived** means arithmetic on verified numbers, not something a source states.
- **UNVERIFIED** means the claim could not be confirmed on a primary page in this session. A consolidated list is in [Could not verify](#could-not-verify).
- Direct quotations are limited to one short phrase per source. Everything else is paraphrase.
- Text addressed to AI agents was seen on four sources and was not acted on: the Lucide documentation pages carry a line inviting language models to read a Markdown copy of the page instead; the Vercel Geist pages have a section telling agents to append `.md` to URLs or send a Markdown `Accept` header, and mention a designer skill file; the footer of Sara Soueidan's article asks that her content not be used to train language models (a rights notice, respected here by paraphrasing only); the Fluent icons repository lists an `AGENTS.md` file, which was not opened. None of these tried to change the task.

---

## Comparison of icon systems

| System | Grid and sizes drawn | Padding / live area | Stroke | Caps and joins | Corners | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Apple SF Symbols | Not a pixel grid. 9 weights x 3 scales (small, medium, large); scales set relative to SF cap height; every weight drawn by hand | Per-configuration side margins (can be negative) | Matches the SF text weight at the same point size; no px value published | Not published | Not published | [HIG][hig-sf], [WWDC19][wwdc206] |
| Google Material Symbols | 24 dp grid; optical sizes 20, 24, 40, 48 dp; variable axes weight 100 to 700, fill 0 to 1, grade, optical size | 20 dp live area, 2 dp padding; keylines: square 18, circle 20, rectangles 16 x 20 | 2 dp at weight 400 on 24 dp; weight 200 is the floor at 24 dp | Squared terminals (outlined style) | 2 dp exterior, square interior; none on shapes 2 dp wide or less; rounded and sharp (0 dp) styles exist | [M3 designing][m3-design], [M3 applying][m3-apply] |
| Phosphor | README says designed at 16 x 16; source viewBox is 256; six weights (thin, light, regular, bold, fill, duotone) | Not published | Measured from source: 8 / 12 / 16 / 24 units per 256 for thin / light / regular / bold, i.e. 0.5 / 0.75 / 1 / 1.5 px at 16 px | Round / round (source attributes) | Not published | [README][phosphor], [source][phosphor-src] |
| Lucide | 24 x 24 | At least 1 px (22 px live area) | 2 px, centred | Round / round | 2 px for shapes 8 px or larger, 1 px below; min 2 px gaps | [Design guide][lucide-design] |
| Feather | 24 x 24 | Not published | 2 (default attribute) | Round / round (default attributes) | Not published | [README][feather] |
| Heroicons | 24 outline, 24 solid, 20 solid, 16 solid, each drawn separately | Not published | Outline 1.5 px on 24. Measured from source: the solid plus has 1.5 px bars at 16 and at 20 | Round / round (outline source) | Not published | [v2 release][heroicons-v2], [README][heroicons], [16 px post][heroicons-micro], [source][heroicons-src] |
| Tabler | 24 x 24; outline and filled | Not published | 2 px, drawn to tolerate other widths | Round / round (source attributes) | Not published | [README][tabler], [source][tabler-src] |
| Radix Icons | 15 x 15 | Measured from source: 2 px on the search glyph | Outlined paths; measured from source: 1 px ring on the search glyph | Outlined paths | Not published | [Site][radix-icons], [source][radix-src] |
| GitHub Octicons | 16 and 24 drawn separately; 12 only for special cases | Not published | 1.5 px at both 16 and 24 | Round / round | 1 px; 0.25 px on small filled parts; 1 px gap between overlapping objects, 1.5 px around modifiers | [Design guidelines][octicons-design] |
| IBM Carbon | 32 px master scaled linearly to 24, 20, 16 (repository has 16, 20, 24, 32 folders) | 2 / 1.5 / 1.25 / 1 px padding; 28 / 21 / 17.5 / 14 px live area | 2 / 1.5 / 1.25 / 1 px at 32 / 24 / 20 / 16 | Square caps; square arrow tips | 2 px at 32 (scales with size); 45 degree angles, otherwise 15 degree steps | [IBM design][ibm-design], [IBM usage][ibm-usage], [repository][carbon-src] |
| Microsoft Fluent System Icons | 12, 16, 20, 24, 28, 32, 48 drawn separately; regular and filled (light at 32) | Not published | Measured from source (Add glyph): 1 px at 12, 16, 20; 1.5 px at 24, 28; 2 px at 32; 2.5 px at 48 | Rounded ends (source) | Not published | [Repository][fluent-repo], [source][fluent-src], [Fluent 2][fluent2] |
| Remix Icon | 24 x 24; line and fill | Not published | Measured from source: 2 px bars on add-line | Square ends (source) | Not published | [README][remix], [source][remix-src] |
| Vercel Geist icons | 16 x 16 viewBox (page markup) | Not published | Measured from source: 1.5 px ring on the search glyph | Outlined paths | Not published | [Geist icons][geist-icons] |
| Atlassian | 16 x 16 box; 12 px small size is a downscale of the 16 | Not published in text | 1.5 px | Squared-off ends | Not published in text | [Iconography][atlassian] |
| Shopify Polaris | 20 x 20 container | 16 x 16 safe area | 1.5 px; 1.25 px when used as a cut-out inside a filled shape | Round terminals and joins | 1 to 3 px; minimum 1 px gap | [Creating icons, 2024 archive][polaris] |

Two patterns to notice (**Derived** from the table):

- Sets that draw each size separately keep the line near a constant pixel width instead of a constant proportion: Octicons 1.5 px at 16 and 24, Heroicons 1.5 px at 16, 20 and 24, Fluent 1 px from 12 to 20. Only IBM states that it scales one master linearly (2 px at 32 becomes 1 px at 16).
- At a 16 px rendered size the industry splits into a 1 px camp (IBM, Fluent, Radix at 15, Phosphor regular) and a 1.5 px camp (Octicons, Atlassian, Geist, Heroicons solid, and Polaris with a 16 px safe area in a 20 px box).

---

## 1. Stroke weight and its relation to text weight

### Apple SF Symbols

- Nine symbol weights, ultralight to black, each corresponding to a weight of the San Francisco system font, so a symbol can be weight-matched to adjacent text. Three scales: small, medium (default) and large. Read as raw text. [HIG SF Symbols][hig-sf]
- The scales are "defined relative to the cap height" of the system font. Changing scale changes emphasis without breaking weight matching at the same point size. [HIG SF Symbols][hig-sf]
- Scales are not linear resizes: the stroke thickness is adjusted to the text weight at each scale, every weight was drawn manually, and using scales leaves the symbol "optically vertically-centered to the cap height". [WWDC19 session 206][wwdc206]
- Symbols carry a baseline. Apple's layout guidance is to align a symbol to a label by first baseline; a symbol's baseline can sit outside its bounds (the transcript gives a chevron as the case). [Apple, symbol images][apple-symbol-images], [WWDC19 session 206][wwdc206]
- Side margins are part of each symbol and are not necessarily equal; custom symbols may use negative side margins so badged and unbadged symbols still align horizontally. [WWDC19 session 206][wwdc206], [HIG SF Symbols][hig-sf]
- Optical sizing: the system fonts merge discrete optical sizes and weights into one continuous design so each glyph is adapted to its point size, and because symbols use equivalent weights they match text at any size. Read as raw text. [HIG Typography][hig-type]
- The general rule for any interface icon, system or custom: "match the weights of interface icons and adjacent text" unless you intend to emphasise one over the other. [HIG Icons][hig-icons]
- Apple also advises against the light text weights (ultralight, thin, light) at small sizes because they are hard to see. By weight matching, the same applies to symbols. [HIG Typography][hig-type]

### Google Material Symbols

Read as raw text from the rendered Material 3 pages.

- Four axes: weight, fill, grade, optical size. [M3 applying icons][m3-apply]
- **Weight** is the stroke weight, 100 (thin) to 700 (bold). At the standard 24 dp size the minimum should be 200, and excessive weight should be used with care. Do not mix weights. [M3 applying icons][m3-apply]
- "The recommended stroke weight for icons is 2dp", which is the regular weight (400). [M3 designing icons][m3-design]
- **Fill** runs 0 to 1 and is meant for state (unselected to selected). [M3 applying icons][m3-apply]
- **Grade** changes thickness more finely than weight and with less effect on the symbol's size. It can be matched to a text font's grade. It also compensates for what Material calls visual bleed: the default is 0 for a dark icon on a light background and "-25 for a light icon on a dark background". Positive grade is for emphasis such as an active state. [M3 applying icons][m3-apply]
- **Optical size** runs 20 to 48 dp, with four named sizes: 20, 24, 40, 48. Its purpose is to change stroke thickness automatically as the symbol is resized; Material says icons enlarged from a 24 dp source become too heavy. Use 20 dp for dense desktop layouts and 40 to 48 dp for highlighted primary actions. [M3 applying icons][m3-apply], [M3 designing icons][m3-design]
- Pairing with type: use the same size and the same optical weight for symbol and text, and shift the symbol's baseline down by about 11.5% of the text size. [M3 applying icons][m3-apply]
- The developer guide gives the same axis descriptions and recommends a low grade to reduce glare for light symbols on dark backgrounds; its example font request uses a grade range of -50 to 200. [Material Symbols guide][ms-guide]
- Google's glossary defines grade as changing stroke thickness without changing width, spacing or kerning, so nothing reflows: "Negative grade makes the style lighter, while positive grade makes it heavier." Units are the same as the weight axis. Read as raw text. [Google Fonts, grade axis][gf-grade]
- The actual stroke width in dp at optical sizes 20, 40 and 48 is not published. UNVERIFIED.

### The open-source sets

- **Lucide.** "Strokes must be 2 pixels wide." Canvas 24 x 24, at least 1 px padding, strokes centred on the path, round joins, round caps on open paths. Corner radius 2 px for shapes at least 8 px wide or tall and 1 px for smaller shapes; diagonals meeting at a right angle usually need about 2.41 px. Distinct elements need at least 2 px of visual spacing and most inner gaps should be at least 2 px. Symmetrical icons stay geometrically centred; asymmetrical ones may need a small optical adjustment. Icons should stay sharp on low-density displays, so coordinates and arc centres go on the pixel grid where possible. [Lucide design guide][lucide-design]
- **Feather.** Each icon is "designed on a 24x24 grid with an emphasis on simplicity", and the default attributes are no fill, stroke `currentColor`, stroke width 2, round caps, round joins. [Feather README][feather]
- **Tabler.** 24 x 24 grid, 2 px stroke; the README says each path is drawn so that it also "renders well at other stroke widths", and invites changing `stroke-width` for lighter or bolder variants. [Tabler README][tabler]
- **Heroicons.** Version 2 redrew the outline set with a 1.5 px stroke in a 24 px view box, added a 24 px solid set and a 20 px solid set. A 16 px solid set followed for dense interfaces. [Heroicons v2 release][heroicons-v2], [Heroicons README][heroicons]
- **Phosphor.** Six weights. The README's only size statement is "Designed at 16 x 16px". Stroke widths are not written down; measured from source they are 8, 12, 16 and 24 units on a 256 unit canvas for thin, light, regular and bold, with round caps and joins. [Phosphor README][phosphor], [Phosphor source][phosphor-src]
- **Phosphor's designer on technical rules.** Helena Zhang lists the rules of the earlier Phosphor for Android family as a 48 px canvas, 1.5 px centred stroke, rounded end caps, 15 degree angle increments, keylines of a 28 px circle, 25 px square and 28 x 22 px rectangles, and a 6 px trim area. These are that earlier family's rules, not the current library's. Read as raw text. [Zhang, grids and keylines][zhang-grids]
- **Radix Icons.** "A crisp set of 15×15 icons." Paths are outlined, not stroked. Why 15 was chosen is not stated on the site. [Radix Icons][radix-icons]
- **Octicons.** Always draw a 16 px and a 24 px version; 12 px only where 16 cannot be used. A "stroke width of 1.5px" applies at both sizes. Round caps and joins, 1 px corner radius, outer edges on pixel boundaries where possible. [Octicons design guidelines][octicons-design]
- **IBM Carbon.** "Use a 2px stroke for all icons to maintain uniformity." That is on the 32 px master; the published size table scales everything linearly (see the comparison table). Square caps, a consistent 2 px corner radius that can grow in multiples of two, no perspective, 45 degree angles for even anti-aliasing. Read as raw text. [IBM design][ibm-design], [IBM usage][ibm-usage]
- **Fluent.** Regular is the default, wayfinding theme; filled is for selected states and small moments needing more weight. The repository holds a separately drawn file for each size. [Fluent 2 iconography][fluent2], [Fluent source][fluent-src]
- **Remix.** Outlined and filled styles on a 24 x 24 grid. [Remix README][remix]
- **Atlassian.** 1.5 px stroke in a 16 px box with squared ends; 16 px is the default and 12 px is a downscale to be used sparingly. [Atlassian iconography][atlassian]
- **Polaris.** 1.5 px stroke, rounded terminals, 20 px container with a 16 px safe area. Read as raw text from a 2024 archive. [Polaris creating icons][polaris]

### So what, in numbers

- Icon weight should equal text weight unless emphasis is intended (Apple, Material). For a library with regular-weight labels, the icon set is a regular-weight set.
- Published stroke proportions: 2 px on 24 (8.3% of the box: Lucide, Feather, Tabler, Material at weight 400, Remix measured), 1.5 px on 24 (6.25%: Heroicons outline, Octicons 24, IBM at 24), 1.5 px on 16 (9.4%: Octicons, Atlassian, Geist measured, Heroicons solid measured), 1 px on 16 (6.25%: IBM, Fluent measured, Phosphor regular measured).
- Never go below Material's weight 200 at 24 dp, and avoid Apple's light weights at small sizes. Neither source gives a px value for that floor.
- Dark scheme default per Material: grade -25 relative to a weight of 400.

---

## 2. Rendered size versus stroke

### What happens to a 24 grid, 2 px icon at 16 px

**Derived** from the Lucide rules above. Scaling 24 to 16 multiplies every dimension by two thirds:

| Property on the 24 grid | At 24 px | At 20 px | At 18 px | At 16 px | At 12 px |
| --- | --- | --- | --- | --- | --- |
| 2 px stroke | 2.00 | 1.67 | 1.50 | 1.33 | 1.00 |
| 1.5 px stroke (Heroicons outline) | 1.50 | 1.25 | 1.13 | 1.00 | 0.75 |
| 2 px minimum gap | 2.00 | 1.67 | 1.50 | 1.33 | 1.00 |
| 1 px padding | 1.00 | 0.83 | 0.75 | 0.67 | 0.50 |
| Whole grid unit lands on a whole device pixel at 1x | every unit | every 6th | every 4th | every 3rd | every 2nd |
| Same, at 2x | every unit | every 3rd | every 2nd | every 3rd | every unit |

So at 16 px the stroke is 1.33 px, and only one grid line in three sits on a pixel boundary at either 1x or 2x. The pixel-grid alignment the designer built in at 24 px is lost; the shape is rendered entirely by anti-aliasing.

### Why systems draw separate small sizes

- Heroicons drew a 16 px set because the 20 px icons felt slightly too large and unbalanced next to 14 px text, and chose to redraw instead of scale because icons come out "a lot sharper when you design them for the exact size". Detail was trimmed icon by icon. [Heroicons 16 px post][heroicons-micro]
- Octicons: "Resizing icons should be avoided." Enlarging a 16 px icon makes the stroke too thick and shrinking makes it too thin. [Octicons usage][octicons-usage]
- IBM: "Be sure to use icons at their originally produced size." [IBM usage][ibm-usage]
- Material built the optical size axis for the same reason: a fixed source scaled up looks too heavy, so stroke must change with size. [M3 applying icons][m3-apply]
- Apple's scales adjust stroke to the text weight and are explicitly not linear scaling. [WWDC19 session 206][wwdc206]
- The counter-view, from Phosphor's designer after a rendering test across seven devices and three browsers: resizing SVGs in code gave unpredictable sharpness (a 24 px render with a 1 px stroke was not always sharper than a 32 px render with a 1.33 px stroke), SVGs were forgiving of imperfect snapping, and one master that scales is a reasonable trade for flexibility. Read as raw text. [Zhang, pixel-snapping test][zhang-snap]

### `vector-effect: non-scaling-stroke`

- Definition: the stroke outline is computed in the host coordinate space instead of user space, so stroke width no longer depends on the element's transforms (including non-uniform scale) or zoom level. Other `vector-effect` values are unimplemented. [MDN vector-effect][mdn-vector-effect], [SVG 2 painting][svg2-painting]
- Lucide exposes this as a `nonScalingStroke` prop; with it a 48 px icon keeps a 2 px stroke. By default Lucide strokes scale with `size`. [Lucide stroke width][lucide-stroke]
- Trade-offs (**Derived** unless linked):
  - The geometry still scales, only the stroke does not, so counters and gaps close up. Lucide's 2 px minimum gap implies stroke centrelines 4 units apart; at 16 px that is 2.67 px. With a scaled stroke the gap is 1.33 px. With a fixed 2 px stroke it is 0.67 px, which fills in. With a fixed 1.5 px stroke it is 1.17 px.
  - It does not fix pixel alignment: path coordinates still land on thirds of a pixel at 16 px.
  - It only works for sets that ship real strokes (Lucide, Feather, Tabler, Heroicons outline, Phosphor's raw sources). Sets that ship outlined paths (Octicons, Radix, Fluent, Carbon, Remix, Geist, Heroicons solid) have no stroke to hold constant.
  - Because the stroke ignores transforms, a scale animation applied to the icon will not thicken or thin the line with it. UNVERIFIED in browsers; this follows from the specification text only.
- The same visual result without `vector-effect` is to set `stroke-width` in grid units to target px x grid / rendered px. For a 24 grid at 16 px: 1.5 px needs 2.25, 1.25 px needs 1.875. **Derived.**

### What stroke at 16 px next to 13 to 14 px regular text

- The one published table that ties icon size, stroke and type size together is IBM's: 16 px icon, 1 px stroke, paired with 14 pt type; 20 px icon, 1.25 px stroke, paired with 16 pt type. [IBM usage][ibm-usage]
- Product systems that set 13 to 14 px text and drew for it chose heavier: Octicons 1.5 px at 16, Atlassian 1.5 px at 16, Polaris 1.5 px with a 16 px safe area, Geist 1.5 px at 16 (measured), Heroicons 16 px solid with 1.5 px bars (measured). [Octicons][octicons-design], [Atlassian][atlassian], [Polaris][polaris], [Geist][geist-icons], [Heroicons source][heroicons-src]
- Typical stem thickness. Roboto Flex's published axis metadata gives a default thick-stroke (XOPQ) value of 96, uppercase height (YTUC) 712 and lowercase height (YTLC) 514 at weight 400. Google describes XOPQ as the weight of thick strokes such as stems and says parametric values are absolute. Read as raw text. If those values are thousandths of an em (the unit is not stated on the pages read: UNVERIFIED), a regular stem is 0.096 em: 1.25 px at 13 px and 1.34 px at 14 px; cap height is 9.3 px and 10.0 px. **Derived.** [Roboto Flex metadata][roboto-flex-meta], [Google Fonts, XOPQ][gf-xopq], [Google Fonts, parametric axes][gf-parametric]
- Stem thickness for Inter, SF Pro, Segoe UI or other faces was not measured. UNVERIFIED.

### So what, in numbers

- A 24 grid, 2 px set rendered at 16 px gives a 1.33 px line, which happens to match a regular 14 px stem (about 1.25 to 1.35 px by the Roboto Flex inference), but with no pixel alignment.
- Defensible stroke window at 16 px next to 13 to 14 px regular text: 1.25 to 1.5 px. 1 px (IBM, Fluent, Radix, Phosphor regular) reads lighter than the text stem; 1.5 px (Octicons, Atlassian, Geist, Polaris) reads slightly heavier and survives 1x anti-aliasing better.
- To hit 1.5 px at 16 px from a 24 grid stroke set, use `stroke-width="2.25"`; to hit 1.25 px use 1.875. Check that the tightest gap in the set stays at or above 1 px (Polaris's minimum).
- Prefer a set drawn at 16 px when one exists; do not render a set at a size it was not produced for (Octicons, IBM, Heroicons).
- Phosphor at 16 px: regular gives 1 px, bold gives 1.5 px (measured). At 20 px regular gives 1.25 px.

---

## 3. Pixel fitting

### Why edges blur

- A coordinate names the edge between two pixels, not a pixel. A 1 unit line centred on an integer coordinate covers half of the pixel on each side, so both pixels are drawn at about half strength: the line looks 2 px wide and grey. Centring the path on a pixel centre (a .5 coordinate) fills exactly one pixel column. Read as raw text. [MDN, drawing shapes][mdn-canvas-shapes]
- The same page's companion chapter notes that it is the odd-integer line widths that fail to look crisp on integer coordinates. [MDN, applying styles][mdn-canvas-styles]
- **Derived** rule for centred strokes: odd stroke widths (1, 3) want path coordinates on half pixels; even widths (2, 4) want whole pixels. A 1.5 px stroke can only ever have one edge on a pixel boundary at 1x.
- Polaris states that last case as a rule: with a 1.5 px stroke, "one side of the stroke should always be aligned with the pixel grid", with optical exceptions allowed in 0.25 px steps. [Polaris][polaris]
- Octicons' source shows the same choice: the 16 px plus has bars from 7 to 8.5, one edge on the grid. Measured from source. [Octicons source][octicons-src]
- At 2x, half a CSS pixel is one device pixel, so 1.5 px strokes (3 device px) and .5 coordinates are exact. **Derived.**

### What the systems require

- Carbon's production guide: whole pixel values only for coordinates and sizes, snap to the pixel grid from the start, expand strokes to outlines, and avoid centred borders and the line tool because both put vectors on half pixels. [Carbon v10 contribute][carbon-v10-contribute]
- IBM: align elements and arrow points to the grid, keep at least one point of an angled cap on the grid, avoid arbitrary decimals. [IBM design][ibm-design]
- Material: draw at 100% scale and position icons on pixel. [M3 designing icons][m3-design]
- Lucide: align coordinates and arc centres to the grid when possible; avoid off-grid diagonals. [Lucide design guide][lucide-design]
- The measured view: "Pixel-snapping is preferred, but don’t obsess." Snapping to 1 px or 0.5 px gave the best results overall; lower-resolution displays punished unsnapped art most; 0.5 px snapping was the fuzziest variant on one 1x external monitor; device and operating system mattered more than browser; non-integer browser zoom changed which variant looked sharper. Snapping to 1 px is the safest. [Zhang, pixel-snapping test][zhang-snap]

### `shape-rendering`

- `auto` (the default) already weights geometric precision above speed and crisp edges. `geometricPrecision` asks for precision over both. `crispEdges` asks for contrast between clean edges: the browser may turn off anti-aliasing for all lines and curves or only near-vertical and near-horizontal ones, and may move line positions and change line widths to fit device pixels. `optimizeSpeed` may also turn off anti-aliasing. [MDN shape-rendering][mdn-shape-rendering], [SVG 2 painting][svg2-painting]
- Consequences (**Derived**): `geometricPrecision` rarely changes an icon because `auto` already favours it. `crispEdges` helps only glyphs made of horizontal and vertical lines on a 1x display (plus, minus, menu, grid, checkbox box); on curves and diagonals it produces stair-steps, and its licence to change widths means two strokes of the same nominal width can render differently. Do not set it globally.

### Layout position

- WebKit lays out in 1/64 px units and snaps to integer pixels at paint time; the documentation says layout values "should always be pixel snapped before being drawn" and that painting off pixel boundaries causes unwanted anti-aliasing. [WebKit LayoutUnit][webkit-layoutunit]
- Chromium: "Bluriness can happen when drawings are not aligned to screen pixels." It tries to align drawings to screen pixels at almost every rendering stage. [Chromium paint README][chromium-paint]
- Chrome re-rasters content when a transform scale changes unless `will-change: transform` is set, in which case the old bitmap is kept and can stay blurry; it does not distinguish scale from translation for this purpose. [Chrome, re-rastering][chrome-reraster]
- **Derived** consequences for icons:
  - Centring a box of size s in a box of size h puts it at (h - s) / 2. A 16 px icon in 24, 28 and 32 px controls sits at 4, 6 and 8 px: whole numbers. A 15 px icon (Radix) sits at 4.5, 6.5 and 8.5 px: at 1x the box is snapped half a pixel off centre; at 2x it is exact. The reverse case is the same: an even icon in an odd-height box.
  - Snapping protects boxes positioned by layout. A fractional `transform` (for example `translate(-50%, -50%)` on an odd-sized box, or a mid-animation scale) is not layout, so the icon can be rasterised between pixels.
  - Line height matters too: with an even control height and an even icon, an odd line height can push the text and icon half a pixel apart at 1x.
- How current browsers snap SVG content under fractional transforms was not tested. UNVERIFIED.

### So what, in numbers

- Icon sizes: even numbers only (12, 16, 20, 24). Control heights 24, 28, 32 are all even, so offsets are whole pixels.
- Strokes: 1 px strokes centred on .5 coordinates, 2 px strokes on whole coordinates, 1.5 px strokes with one edge on a whole coordinate.
- Optical nudges: 0.25 px steps at most (Polaris), 0.5 px preferred for 1x safety (Zhang).
- `shape-rendering`: leave at `auto`. `crispEdges` only on rectilinear glyphs, never on a whole set.
- No fractional transforms on icons at rest; no `will-change: transform` left on after an animation.
- Only 24, 12 and 48 px keep a 24 grid on device pixels at 1x. Rendering a 24 grid at 16 or 20 px gives up alignment.

---

## 4. Sizing next to text

### Icon size relative to type

| System | Icon size | Paired text | Ratio | Source |
| --- | --- | --- | --- | --- |
| IBM Carbon | 16 px (default) | 14 px IBM Plex | 1.14 | [Carbon usage][carbon-usage], [IBM usage][ibm-usage] |
| IBM Carbon | 20 px | 16 px IBM Plex | 1.25 | same |
| Heroicons | 16 px drawn for 14 px text; 20 px judged slightly too big | 14 px | 1.14 (1.43 rejected) | [Heroicons 16 px post][heroicons-micro] |
| Material Symbols in text | Same size as the text, same optical weight | any | 1.0 | [M3 applying icons][m3-apply] |
| Material buttons | 18 px icon in a 40 px container (Material Web tokens) | label-large | not computed | [Material Web tokens][mweb-button] |
| Font Awesome | 1 em, inherits font size | any | 1.0 | [Font Awesome sizing][fa-size] |
| Atlassian | 16 px default for body text; 12 px with small text | body | not stated | [Atlassian][atlassian] |
| Primer | Octicons only at 12, 16, 24; controls are 24, 28, 32, 40, 48 px | body | not stated | [Octicons usage][octicons-usage], [Primer size tokens][primer-size] |
| Radix Themes | IconButton examples: 15 px icon in a 24 px button, 18 in 32, 22 in 40 | none (icon only) | 0.56 to 0.63 of height | [Radix IconButton][radix-iconbutton], [Radix base button CSS][radix-base-button-css], [Radix spacing][radix-spacing] |
| shadcn/ui | 16 px default in 32, 36 and 40 px buttons; 12 px in the 24 px button | small text | not stated | [shadcn button source][shadcn-button] |
| Geist | 16 px viewBox | not stated | not stated | [Geist icons][geist-icons] |
| SF Symbols | Scale relative to cap height; no ratio published | SF at the same point size | UNVERIFIED | [HIG SF Symbols][hig-sf] |

Carbon adds: "Don't alter the icon-text size ratio." [Carbon usage][carbon-usage]

Against the Roboto Flex inference in section 2, a 16 px icon is about 1.6 to 1.7 times the cap height of 13 to 14 px text. **Derived**, unit UNVERIFIED.

### Vertical alignment

- Apple: baseline alignment, with symbols optically centred on the cap height by design. [Apple, symbol images][apple-symbol-images], [WWDC19 session 206][wwdc206]
- Material: do not share the text baseline; drop the symbol's baseline by about 11.5% of the text size (1.5 px at 13 px, 1.6 px at 14 px, **Derived**). [M3 applying icons][m3-apply]
- Carbon: centre-align icons next to text; do not baseline-align. [Carbon usage][carbon-usage]
- Primer's stylesheet aligns inline octicons with `vertical-align: text-bottom`. Read as raw text. [Primer CSS][primer-css-octicon]
- Font Awesome's SVG stylesheet uses `height: 1em` with `vertical-align: -0.125em`. Read as raw text. [Font Awesome CSS][fa-css]
- IBM: icons are optically centred inside their own box so that box-centring works in rows; centre where the visual weight is heaviest. [IBM usage][ibm-usage]

### Gap between icon and label

| System | Control height | Gap | Source |
| --- | --- | --- | --- |
| Primer | 24 px (xsmall) | 4 px | [Primer size tokens][primer-size] |
| Primer | 28 px (small) | 4 px | same |
| Primer | 32 px (medium), 40, 48 | 8 px | same, [Primer button CSS][primer-button-css] |
| Radix Themes | 24 px (size 1) | 4 px | [Radix button CSS][radix-button-css], [Radix spacing][radix-spacing] |
| Radix Themes | 32 px (size 2) | 8 px | same |
| shadcn/ui | 24 px (xs) | gap-1 | [shadcn button source][shadcn-button] |
| shadcn/ui | 32 px (sm) | gap-1.5 | same |
| shadcn/ui | 36 px (default) | gap-2 | same |
| Material Web | 40 px | 8 px | [Material Web button styles][mweb-shared] |

All read as raw text. On Tailwind's default scale gap-1, gap-1.5 and gap-2 are 4, 6 and 8 px (not re-verified here). Radix also dims the icon slightly inside a text button with `opacity: 0.9`.

### Icon-only buttons

- Radix Themes: width equals height (24, 32, 40, 48). [Radix icon button CSS][radix-iconbutton-css]
- shadcn/ui: square at 24, 32, 36, 40 px; 12 px icon in the 24 px square, 16 px otherwise. [shadcn button source][shadcn-button]
- Material: 24 px icon, 40 px state layer, 48 dp target; with mouse and keyboard a 20 dp symbol may use a 40 dp target. [Material Web tokens][mweb-iconbutton], [M3 applying icons][m3-apply]
- WCAG 2.2 SC 2.5.8 (AA): pointer targets "at least 24 by 24 CSS pixels", or smaller with enough spacing that 24 px circles centred on each target do not intersect. A row of 20 px icon buttons with no gap fails; with 4 px gaps it passes. [WCAG 2.5.8][wcag-258]
- Carbon asks for 44 px touch targets; Primer's tokens set a 16 px minimum for fine pointers and 44 px for coarse. [Carbon usage][carbon-usage], [Primer size tokens][primer-size]

### Optical corrections

- Apple: asymmetric icons look off-centre when centred geometrically. Shift the glyph slightly and bake the shift into the asset as padding, so that centring the asset centres the glyph optically. The adjustments are small. [HIG Icons][hig-icons]
- Zhang's worked example is a play triangle centred in a circle: the wide side looks heavier, so the triangle is shifted toward its point. Her rule: "don’t simply trust the numbers; use your eye to check your work". No offset is given. [Zhang, 7 principles][zhang-7]
- Geometry of that case (**Derived**, not from a source): a triangle's centroid is one third of the way from base to point, its bounding-box centre is half way, so centring on the centroid moves the triangle one sixth of its width toward the point (1.33 px for an 8 px wide triangle, in practice 1 px).
- Lucide: symmetrical icons stay geometrically centred, asymmetrical ones may need a small adjustment. [Lucide design guide][lucide-design]
- Polaris: centre in the container and adjust optically, in 0.25 px increments. [Polaris][polaris]
- Chevrons: Atlassian's rule is "always use 12px chevrons", one step below the 16 px default. [Atlassian][atlassian]
- Material allows a thinner stroke as an optical correction in complex glyphs: 1.5 dp instead of 2 dp where curves crowd. [M3 designing icons][m3-design]

### So what, in numbers

- Icon size for 13 to 14 px text: 16 px (ratio 1.14 to 1.23). This is Carbon's, Heroicons' and Atlassian's choice. 20 px is too large for 14 px text (Heroicons).
- One icon size, 16 px, fits all three control heights: padding 4, 6 and 8 px in an icon-only square. A 12 px icon is the precedent for a 24 px control when 16 px feels tight (shadcn) and for chevrons (Atlassian).
- Gap: 4 px in 24 and 28 px controls, 8 px (or 6 px) in 32 px controls.
- Icon-only button: square, side equal to control height. The 24 px control sits exactly on the WCAG AA minimum, so adjacent 24 px icon buttons are compliant without spacing; anything smaller needs spacing.
- Alignment: centre the icon box on the label's cap-height centre. In a flex row with centre alignment and an even line height this needs no nudge; with font-based or inline icons expect a correction of about 0.115 to 0.125 em.
- Optical offsets live inside the icon's own box, not in component CSS.

---

## 5. Colour and contrast

- WCAG 2.2 SC 1.4.11 (AA): graphical objects needed to understand content, and UI component states, need a "contrast ratio of at least 3:1 against adjacent color(s)". No rounding: 2.999:1 fails. A standalone status icon needs 3:1; a down-arrow beside a menu label still needs it because it conveys that the control opens. Exempt: inactive (disabled) components, purely decorative graphics, logos, and graphics whose information is also given in text. [WCAG 1.4.11][wcag-1411]
- The same document warns that very thin lines may be rendered much fainter than their declared colour because of anti-aliasing. Conformance is judged on declared colours, but authors are encouraged to avoid very thin lines or exceed the ratio. [WCAG 1.4.11][wcag-1411]
- This connects to section 3: a stroke edge covering half a pixel is drawn at about half strength. [MDN, drawing shapes][mdn-canvas-shapes]
- Carbon is stricter: icons are a single solid colour and must meet the same ratio as text, 4.5:1. [Carbon usage][carbon-usage], [IBM usage][ibm-usage]
- Primer: non-decorative icons need at least 3:1; use the functional foreground colours; keep status meanings fixed (success, danger, attention, accent). [Octicons usage][octicons-usage]
- `currentColor`: Feather, Lucide and Tabler ship `stroke="currentColor"`; Radix and Remix ship `fill="currentColor"`; Primer's stylesheet sets `fill: currentColor` on octicons; Mantine recommends `currentColor` for custom icons. Not every set does: Fluent's raw SVGs hard-code a dark grey fill and Heroicons' sources hard-code a dark stroke (their packages replace it). Read as raw text. [Feather][feather], [Lucide source][lucide-src], [Tabler source][tabler-src], [Radix source][radix-src], [Remix source][remix-src], [Primer CSS][primer-css-octicon], [Mantine][mantine-icons], [Fluent source][fluent-src], [Heroicons source][heroicons-src]
- Lower-emphasis conventions:
  - Carbon has a primary and a secondary icon token; in the white theme they are #161616 and #525252. The secondary is about 7.8:1 on white (**Derived**). [Carbon colour tokens][carbon-color]
  - Material uses the on-surface-variant role for standard icon buttons and for outlined button icons and labels. [M3 icon buttons][m3-icon-buttons], [M3 buttons][m3-buttons]
  - Radix Themes renders an SVG inside a text button at 90% opacity. [Radix button CSS][radix-button-css]
  - Atlassian offers icon-specific colour tokens and allows text tokens when icon and text should match. [Atlassian][atlassian]
- Dark schemes and apparent weight:
  - The irradiation illusion: a light area looks larger than an identical dark one; named by Helmholtz, partly caused by light scattering in the eye. [Wikipedia, irradiation illusion][irradiation]
  - Adobe's type team calls the screen version halation and says light type on dark appears to bloat: "Grade helps keep light text on dark backgrounds from looking heavier than it should". Their worked example uses a strongly negative grade on one typeface. [Adobe Design][adobe-grade]
  - Material's icon guidance makes -25 grade the default for light icons on dark. [M3 applying icons][m3-apply]
  - web.dev's adaptive typography example reduces grade slightly under the dark colour scheme to account for the perceptual difference. [web.dev][webdev-type]
  - Material's own study (184 participants, Roboto Flex) found no effect of grade on reading speed in dark mode and concluded that at the default grade "there is no need to modify grade between light and dark modes" for readability. The compensation is therefore about matching appearance, not legibility. Read as raw text. [Material, adjusting grade for mode][m3-grade-research]

### So what, in numbers

- Meaningful icons: at least 3:1 against the adjacent colour (WCAG AA). For strokes of 1.5 px and under, aim for the text threshold of 4.5:1 (Carbon), since anti-aliasing dilutes thin lines.
- Decorative icons beside a label, disabled controls and logos are exempt from 3:1.
- Default colour: `currentColor`, so the icon tracks the label. Force it in CSS for sets that hard-code a colour.
- Lower emphasis: a secondary icon colour that still clears 4.5:1, or about 90% opacity inside a button. Do not drop opacity so far that a meaningful icon falls under 3:1.
- Dark scheme: lighter by the equivalent of Material's -25 on a 400 weight. That is 6.25% of the weight value; applied proportionally to a 1.5 px stroke it is about 1.4 px. **Derived**, and a weak inference, since grade units are not stroke units. Treat as optional and appearance-only.

---

## 6. Accessibility and implementation

### Decorative versus informative

- A decorative image adds no information; an image whose content is already given by adjacent text gets an empty alternative. [WAI, decorative images][wai-decorative]
- For an image that is a link or button, the alternative should "convey the action that will be initiated", not describe the picture (a printer icon is labelled with the print action). An icon that adds information beside a label, such as an opens-in-new-window mark, gets its own alternative. [WAI, functional images][wai-functional]
- Lucide ships every icon with `aria-hidden="true"` and says that for icon buttons the accessible label should usually be "applied to the button itself". [Lucide accessibility][lucide-a11y]
- Primer: omit the label and the icon is hidden from assistive technology; give it a label and it is exposed as an image. [Octicons usage][octicons-usage]
- Radix Themes strongly recommends `aria-label` or `aria-labelledby` on IconButton. Geist requires an `aria-label` on icon-only buttons, wants the label to name the action and its object, and warns against `aria-label` on a button that already has visible text. [Radix IconButton][radix-iconbutton], [Geist button][geist-button]
- Sara Soueidan's review of techniques: hide the SVG with `aria-hidden`, add `focusable="false"` so old Internet Explorer does not give the button a second tab stop, and name the button with visually hidden text, `aria-labelledby` or `aria-label`. Putting the label on the SVG itself fails in some browser and screen reader pairs. Whether `focusable="false"` still matters in current browsers is UNVERIFIED. [Soueidan][soueidan]
- Material: below 20 dp, complex or essential symbols should carry a text label. [M3 applying icons][m3-apply]

### Delivery format

- GitHub moved Octicons from an icon font to inline SVG because font icons rendered poorly on 1x displays, text sub-pixel rendering made them worse, and SVG renders as an image, "locking nicely to whole pixel values". Also: no flash while the font loads, icons survive user font overrides, and each size can have its own artwork. [GitHub engineering][gh-blog]
- Cloud Four's list of icon font failures: read aloud by screen readers, broken by dyslexia-friendly font overrides, collisions with emoji, and silent failure when the font does not load. "They fail all the time." [Cloud Four][cloudfour]
- CSS-Tricks (2014): inline SVG wins on sharpness, styling, positioning and accessibility. "It can be frustrating to position a font icon." [CSS-Tricks][csstricks]
- Sprites with `<use>`: browsers may refuse cross-origin `href` targets and there is no way to set a cross-origin policy; cloned content is not exposed to normal CSS selectors, and attributes on `<use>` are ignored where the referenced element already sets them. [MDN use][mdn-use]
- Lucide and Feather both offer sprite and font builds alongside inline components. [Lucide static][lucide-static], [Feather README][feather]
- Material Symbols is the notable exception to the no-font rule: it ships as a variable font, which is how it delivers the weight, fill, grade and optical size axes. [Material Symbols guide][ms-guide]

### CSS and markup details

- `overflow: visible`: set by Primer on `.octicon` and by Font Awesome on its inline SVGs. Neither page states the reason; the likely one is that round caps and anti-aliasing at the viewBox edge are otherwise clipped. Read as raw text. [Primer CSS][primer-css-octicon], [Font Awesome CSS][fa-css]
- Fixed px versus `1em`: Font Awesome sizes at 1 em so the icon follows font size. Octicons, IBM and Heroicons say to use icons only at the size they were drawn. Material sizes symbols with the text but changes optical size with it. [Font Awesome sizing][fa-size], [Octicons usage][octicons-usage], [IBM usage][ibm-usage], [M3 applying icons][m3-apply]
- `flex-shrink: 0`: shadcn/ui applies it, with `pointer-events: none` and a 16 px default size, to every SVG inside a button. Read as raw text. [shadcn button source][shadcn-button]
- Explicit `width` and `height`: GitHub notes old Internet Explorer needed them on the `svg` element. [GitHub engineering][gh-blog]
- `display: inline-block` and `vertical-align` for inline icons: see section 4. [Primer CSS][primer-css-octicon]

### Right-to-left mirroring

Read as raw text from Apple and Material.

- Mirror:
  - Back and forward navigation arrows and chevrons; next and previous. [HIG right to left][hig-rtl], [Material bidirectionality][m2-bidi]
  - Icons showing forward or backward motion (a speaker's sound waves, a moving bicycle). [HIG right to left][hig-rtl], [Material bidirectionality][m2-bidi]
  - Icons that represent text or reading direction (aligned bars, lists, indents, chat bubbles with ragged lines). [HIG right to left][hig-rtl], [Material bidirectionality][m2-bidi]
  - Sliders, progress and the icons at their two ends; a volume icon attached to a slider. [HIG right to left][hig-rtl], [Material bidirectionality][m2-bidi]
- Never mirror:
  - "Don’t flip logos or universal signs and marks." The checkmark is Apple's example. [HIG right to left][hig-rtl]
  - Circular time: "Clocks still turn clockwise for RTL languages." Refresh and history arrows stay as drawn. [Material bidirectionality][m2-bidi]
  - Media playback controls and media progress, which follow tape direction. [Material bidirectionality][m2-bidi]
  - Real-world objects and right-handed tools: camera, keyboard, headset, the search magnifier, a cup. [HIG right to left][hig-rtl], [Material bidirectionality][m2-bidi]
  - Slashes for off states, numbers, and controls that point at a real direction or screen area. [Material bidirectionality][m2-bidi], [HIG right to left][hig-rtl]
- Judgement calls: undo and redo combine a horizontal and a circular direction, so pick one. For a compound icon, consider whether a badge or tool should flip with the base or stay put. [Material bidirectionality][m2-bidi], [HIG right to left][hig-rtl]
- Fluent records this per icon as metadata: a direction type of unique (separate RTL and LTR drawings) or mirror (safe to flip). [Fluent repository][fluent-repo]

### So what, in numbers

- Default every icon to `aria-hidden="true"`. An icon-only button must have an accessible name on the button; the name is the action.
- Inline SVG, not an icon font and not a cross-origin sprite.
- On the SVG: fixed width and height in px from the size scale, `flex-shrink: 0`, `overflow: visible`, `pointer-events: none` inside controls, colour from `currentColor`.
- Size scale in px, not `em`: 12, 16, 20, 24, matching the sizes sets are actually drawn at.
- RTL: mirror only an explicit allow-list (directional arrows and chevrons, text-direction glyphs, motion). Everything else, and always checkmarks, clocks, refresh, media controls, search and logos, stays unmirrored.

---

## 7. Consistency when mixing sets

- Apple: whether icons are custom, system or mixed, all of them need a consistent size, level of detail, stroke weight and perspective. Custom symbols should match the system's detail, optical weight, alignment, position and perspective. [HIG Icons][hig-icons], [HIG SF Symbols][hig-sf]
- Material: keep one visual style in a set, do not mix weights, do not use inconsistent corner radii or mix stroke terminals. [M3 designing icons][m3-design], [M3 applying icons][m3-apply]
- IBM: no icon should look heavier or lighter than another at the same size and no icon should mix stroke weights. Third-party icons must not be redrawn but should be visually balanced against the set and aligned to its grid and padding as far as possible. [IBM design][ibm-design], [IBM usage][ibm-usage]
- Zhang: an icon's visual weight comes from fill, stroke thickness, size and shape; keeping those the same across a set is what makes it consistent. [Zhang, 7 principles][zhang-7]
- Why mixing looks wrong, from the comparison table (**Derived**): the sets differ on every one of those parameters at once. At 16 px the line is 1 px in some and 1.5 px in others; ends are round in Lucide, Tabler, Heroicons, Phosphor, Octicons and Polaris but square in Material outlined, Carbon, Atlassian and Remix; corner radii run from 0 to 3 px; live areas run from 14 px in a 16 px box (Carbon) to 22 px in a 24 px box (Lucide), so two icons at the same nominal size are different optical sizes.

### Letting consumers swap the set

- Mantine: "You can use any icon library with Mantine components." Its docs use Phosphor, and it recommends that custom icons be React components that take colour from `currentColor`. [Mantine icons][mantine-icons]
- Tabler says its paths tolerate other stroke widths; Lucide exposes `size`, `strokeWidth` and a non-scaling option; Phosphor exposes discrete weights. [Tabler README][tabler], [Lucide stroke width][lucide-stroke], [Phosphor README][phosphor]
- What a library can and cannot hold constant (**Derived**):
  - Size, colour, gap, alignment and accessibility can be owned by the library for any set: an icon slot that fixes the box, sets `currentColor`, hides the SVG and prevents shrinking.
  - Weight can be owned only for stroke-based sets, through a stroke token. For outlined-path sets the weight is whatever was drawn, so the consumer must pick the set's native size (Octicons 16, Fluent 16 or 20, Carbon 16 or 20, Radix 15, Geist 16).
  - A swap guide therefore needs two numbers per set: the native grid to render at, and the stroke value that produces the library's target line.

| Set | Render at | To get about 1.5 px | To get about 1.25 px |
| --- | --- | --- | --- |
| Lucide, Feather, Tabler (24 grid, stroke 2) | 16 px | `stroke-width` 2.25 | `stroke-width` 1.875 |
| Heroicons outline (24 grid, stroke 1.5) | 16 px | `stroke-width` 2.25 | `stroke-width` 1.875 |
| Phosphor | 16 px | bold weight | no exact weight (regular is 1 px) |
| Phosphor | 20 px | no exact weight | regular weight |
| Octicons, Geist, Heroicons 16 solid, Atlassian | 16 px | native | not available |
| Carbon, Fluent | 16 px | not available (native is 1 px) | 20 px size gives 1.25 px (Carbon) |
| Radix | 15 px | not available (native is 1 px) | not available |

All values **Derived** from the measured and published strokes above.

### So what, in numbers

- One family per product. If a second family is unavoidable, match stroke within 0.25 px, match cap style, and match live area, in that order.
- Publish the icon contract as: box 16 px (12 for chevrons), stroke target 1.5 px (1.25 to 1.5 acceptable), `currentColor`, and a table like the one above for supported sets.
- Do not accept a set at a non-native size if it ships outlined paths.

---

## Defensible icon rules

| Rule | Value | Source |
| --- | --- | --- |
| Match icon weight to label weight | Regular text gets a regular-weight icon set | [HIG Icons][hig-icons], [M3 applying icons][m3-apply] |
| Icon size next to 13 to 14 px text | 16 px | [Carbon usage][carbon-usage], [Heroicons 16 px post][heroicons-micro], [Atlassian][atlassian] |
| Do not change the icon-to-text ratio between components | One ratio (16 to 13 or 14) | [Carbon usage][carbon-usage] |
| Stroke at 16 px | 1.5 px target, 1.25 px floor; 1 px only with a set drawn that way | [Octicons][octicons-design], [Atlassian][atlassian], [Polaris][polaris], [IBM usage][ibm-usage] |
| Stroke for a 24 grid set at 16 px | `stroke-width` 2.25 for 1.5 px (default 2 gives 1.33 px) | Derived from [Lucide design guide][lucide-design] |
| Use icons at the size they were drawn | No arbitrary scaling; prefer a native 16 px set | [Octicons usage][octicons-usage], [IBM usage][ibm-usage], [Heroicons 16 px post][heroicons-micro] |
| Minimum weight | Not below Material weight 200 at 24 dp; no light weights at small sizes | [M3 applying icons][m3-apply], [HIG Typography][hig-type] |
| Icon sizes are even | 12, 16, 20, 24 px | Derived from [WebKit LayoutUnit][webkit-layoutunit] |
| Centring offsets are whole pixels | 16 px icon in 24 / 28 / 32 px gives 4 / 6 / 8 px | Derived |
| Pixel-fit strokes | 1 px on .5 coordinates, 2 px on whole coordinates, 1.5 px with one edge on the grid | [MDN, drawing shapes][mdn-canvas-shapes], [Polaris][polaris] |
| Optical nudge increment | 0.5 px preferred, 0.25 px minimum | [Zhang, pixel-snapping test][zhang-snap], [Polaris][polaris] |
| `shape-rendering` | `auto`; `crispEdges` only on rectilinear glyphs | [MDN shape-rendering][mdn-shape-rendering] |
| No fractional transforms on resting icons | Integer offsets; remove `will-change` after animating | [Chromium paint README][chromium-paint], [Chrome, re-rastering][chrome-reraster] |
| Padding inside the icon box | At least 1 px on 24 (Lucide); 1 px on 16 (IBM); 2 px on 20 to 24 (Polaris, Material) | [Lucide design guide][lucide-design], [IBM usage][ibm-usage], [Polaris][polaris], [M3 designing icons][m3-design] |
| Minimum internal gap | 1 px rendered | [Polaris][polaris], [Octicons][octicons-design] |
| Icon to label gap | 4 px in 24 and 28 px controls; 8 px in 32 px | [Primer size tokens][primer-size], [Radix button CSS][radix-button-css] |
| Icon-only button | Square, side equals control height; never under 24 x 24 without spacing | [Radix icon button CSS][radix-iconbutton-css], [WCAG 2.5.8][wcag-258] |
| Chevrons and other small affordances | 12 px | [Atlassian][atlassian] |
| Vertical alignment | Icon centre on cap-height centre; in flex rows centre-align, not baseline | [WWDC19 session 206][wwdc206], [Carbon usage][carbon-usage] |
| Optical centring | Bake the offset into the asset; asymmetric glyphs only | [HIG Icons][hig-icons], [Lucide design guide][lucide-design] |
| Contrast for meaningful icons | At least 3:1; 4.5:1 for thin strokes | [WCAG 1.4.11][wcag-1411], [Carbon usage][carbon-usage] |
| Colour | `currentColor`; enforce in CSS for sets that hard-code colour | [Feather][feather], [Primer CSS][primer-css-octicon], [Mantine][mantine-icons] |
| Dark scheme weight | Optional: one small step lighter (Material grade -25 on 400) | [M3 applying icons][m3-apply], [Material, adjusting grade for mode][m3-grade-research] |
| Filled variants | For selected or active state; use for emphasis is disputed (Polaris forbids, Fluent allows) | [M3 applying icons][m3-apply], [Polaris][polaris], [Fluent 2][fluent2] |
| Decorative icons | `aria-hidden="true"` by default | [Lucide accessibility][lucide-a11y], [WAI, decorative images][wai-decorative] |
| Icon-only buttons | Accessible name on the button, naming the action | [WAI, functional images][wai-functional], [Radix IconButton][radix-iconbutton], [Geist button][geist-button] |
| Delivery | Inline SVG; no icon fonts | [GitHub engineering][gh-blog], [Cloud Four][cloudfour], [CSS-Tricks][csstricks] |
| SVG CSS | Fixed px size, `flex-shrink: 0`, `overflow: visible`, `pointer-events: none` in controls | [shadcn button source][shadcn-button], [Primer CSS][primer-css-octicon], [Font Awesome CSS][fa-css] |
| RTL | Mirror directional arrows, chevrons, motion and text-direction glyphs; never checkmarks, clocks, refresh, media controls, search, logos | [HIG right to left][hig-rtl], [Material bidirectionality][m2-bidi] |
| One icon family | Same stroke, caps, corners, perspective, live area | [HIG Icons][hig-icons], [M3 designing icons][m3-design], [IBM design][ibm-design] |

---

## Where sources disagree

- **Stroke at 16 px.** 1 px (IBM's table, Fluent, Radix, Phosphor regular) versus 1.5 px (Octicons, Atlassian, Polaris, Geist, Heroicons solid). No source argues the case against the other.
- **Scale one master or redraw.** IBM scales a 32 px master linearly and Zhang argues one scalable SVG is a fair trade; Heroicons, Octicons, Fluent, Apple and Material (through optical size) change the drawing or the stroke per size.
- **Stroke ends.** Round (Lucide, Feather, Tabler, Heroicons, Phosphor, Octicons, Polaris) versus square (Material outlined, Carbon, Atlassian, Remix).
- **How strict pixel snapping must be.** Carbon allows no decimals at all; Polaris allows 0.25 px optical steps; Lucide says when possible; Zhang's test says prefer it but do not sacrifice the shape.
- **Icon size against text.** Material says same size as the text; Carbon, Heroicons and Atlassian put a 16 px icon with 14 px text; Material's own button uses an 18 px icon.
- **Vertical alignment.** Apple aligns baselines; Material shifts the baseline by 11.5%; Carbon says centre and never baseline.
- **Contrast.** WCAG and Primer ask 3:1 for meaningful icons; Carbon asks 4.5:1 for all icons.
- **Dark-scheme compensation.** Material's icon guidance defaults to -25 grade on dark and Adobe describes a real bloating effect; Material's own experiment found no readability reason to change grade at the default.
- **Filled icons.** Fluent allows filled for moments needing more weight; Polaris forbids filled for emphasis and reserves it for navigation and semi-permanent states; Apple notes fill adds emphasis and suits selection.
- **Icon fonts.** GitHub, Cloud Four and CSS-Tricks reject them; Material Symbols still ships as a variable font to deliver its axes, and Lucide and Feather still offer font builds.
- **Sizing unit.** Font Awesome uses 1 em; Octicons, IBM and Heroicons say fixed native sizes only.
- **Odd or even grid.** Radix draws at 15 px; every other set here uses an even grid.
- **Target size.** WCAG AA 24 px, Material 48 dp (40 dp for mouse), Carbon 44 px, Primer 16 px fine and 44 px coarse.
- **Small sizes.** Atlassian downscales its 12 px icons from 16; Octicons draws 12 px icons separately and only for special cases.

---

## Could not verify

- SF Symbols: the numeric size of the small, medium and large scales relative to cap height, and the margin values. Apple states the relationship, not the numbers.
- Material Symbols: stroke width in dp at optical sizes 20, 40 and 48; the grade axis range (the developer guide's example requests -50 to 200; other ranges circulate).
- Material 2's system icons page was not read; the Material 3 pages were used instead.
- Radix Icons: the reason for the 15 px grid. Stroke and padding are measured from one glyph only.
- Geist icons: no written grid, stroke or padding spec was found. The 16 px viewBox and 1.5 px line come from page markup and one glyph. Geist button heights are not stated on the page read.
- Phosphor: no written stroke spec; the widths are read from four source files. The 48 px canvas and 1.5 px stroke in Zhang's articles describe the earlier Android family.
- Fluent: stroke per size is measured from the Add glyph only; the Fluent 2 page read gives no stroke, padding or corner numbers.
- Remix: 2 px line and square ends are measured from one glyph; no design guideline was read.
- Heroicons: the 1.5 px bars at 16 and 20 px are measured from the plus glyph; the 16 px post does not discuss stroke.
- Feather, Tabler, Remix, Phosphor, Heroicons: padding or live area is not published.
- Carbon: the current contribute page returned not found; the v10 page was used for production rules.
- Polaris: read from a 2024 archive because the live site now redirects elsewhere.
- Typography: the unit of Roboto Flex's parametric axes (assumed thousandths of an em), and stem thickness for any other UI face.
- Tailwind's default spacing scale (gap-1 as 4 px and so on) was not re-read.
- `focusable="false"`: whether any current browser still needs it.
- `vector-effect: non-scaling-stroke` under CSS transforms and browser zoom: not tested; described from the specification only.
- How Chromium, WebKit and Gecko snap inline SVG under fractional transforms: only general statements were found.
- A published numeric offset for optically centring a play triangle or chevron. The one-sixth figure is geometry, not a source.
- shadcn/ui's configurable icon library option: not found on the page read.
- web.dev's exact dark-mode grade value: the fetch extract reported -25 but the literal string was not matched in the raw page; the sentence about a slightly reduced grade was.
- The irradiation explanation rests on a Wikipedia summary; Helmholtz was not read.

---

## Sources

Icon systems

- [Apple HIG, SF Symbols][hig-sf]
- [Apple HIG, Icons][hig-icons]
- [Apple HIG, Right to left][hig-rtl]
- [Apple HIG, Typography][hig-type]
- [Apple, Configuring and displaying symbol images][apple-symbol-images]
- [Apple WWDC19 session 206, Introducing SF Symbols][wwdc206]
- [Material 3, Icons: applying icons][m3-apply]
- [Material 3, Icons: designing icons][m3-design]
- [Google, Material Symbols guide][ms-guide]
- [Material 2, Bidirectionality][m2-bidi]
- [Material, Adjusting grade for mode][m3-grade-research]
- [Material 3, Buttons specs][m3-buttons]
- [Material 3, Icon buttons specs][m3-icon-buttons]
- [Material Web, filled button tokens][mweb-button]
- [Material Web, icon button tokens][mweb-iconbutton]
- [Material Web, button shared styles][mweb-shared]
- [Lucide, icon design guide][lucide-design]
- [Lucide, stroke width][lucide-stroke]
- [Lucide, accessibility][lucide-a11y]
- [Lucide, static package][lucide-static]
- [Lucide, plus.svg][lucide-src]
- [Feather README][feather]
- [Tabler Icons README][tabler]
- [Tabler, plus.svg][tabler-src]
- [Heroicons README][heroicons]
- [Heroicons v2.0.0 release notes][heroicons-v2]
- [Tailwind Labs, Heroicons 16 px set][heroicons-micro]
- [Heroicons source][heroicons-src]
- [Phosphor README][phosphor]
- [Phosphor core source][phosphor-src]
- [Radix Icons][radix-icons]
- [Radix Icons, magnifying-glass.svg][radix-src]
- [Octicons design guidelines][octicons-design]
- [Octicons usage guidelines][octicons-usage]
- [Octicons source][octicons-src]
- [IBM Design Language, UI icons: design][ibm-design]
- [IBM Design Language, UI icons: usage][ibm-usage]
- [Carbon, icons usage][carbon-usage]
- [Carbon v10, contributing icons][carbon-v10-contribute]
- [Carbon icons source][carbon-src]
- [Carbon, colour tokens][carbon-color]
- [Fluent System Icons repository][fluent-repo]
- [Fluent System Icons, Add glyph sources][fluent-src]
- [Fluent 2, Iconography][fluent2]
- [Remix Icon README][remix]
- [Remix Icon, add-line.svg][remix-src]
- [Vercel Geist, icons][geist-icons]
- [Vercel Geist, button][geist-button]
- [Atlassian, Iconography][atlassian]
- [Shopify Polaris, Creating icons (2024 archive)][polaris]

Practitioner writing

- [Helena Zhang, 7 principles of icon design][zhang-7]
- [Helena Zhang, Pixel-snapping in icon design][zhang-snap]
- [Helena Zhang, Icon grids and keylines demystified][zhang-grids]
- [GitHub engineering, Delivering Octicons with SVG][gh-blog]
- [Cloud Four, Seriously, don't use icon fonts][cloudfour]
- [CSS-Tricks, Inline SVG vs icon fonts][csstricks]
- [Sara Soueidan, Accessible icon buttons][soueidan]
- [Adobe Design, Keeping type consistent in changing conditions][adobe-grade]
- [web.dev, Adapting typography to user preferences with CSS][webdev-type]

Standards, browsers and type

- [WCAG 2.2, Understanding 1.4.11 Non-text Contrast][wcag-1411]
- [WCAG 2.2, Understanding 2.5.8 Target Size (Minimum)][wcag-258]
- [W3C WAI, Decorative images][wai-decorative]
- [W3C WAI, Functional images][wai-functional]
- [SVG 2, Painting][svg2-painting]
- [MDN, shape-rendering][mdn-shape-rendering]
- [MDN, vector-effect][mdn-vector-effect]
- [MDN, use element][mdn-use]
- [MDN, Canvas tutorial: drawing shapes][mdn-canvas-shapes]
- [MDN, Canvas tutorial: applying styles and colours][mdn-canvas-styles]
- [WebKit, LayoutUnit][webkit-layoutunit]
- [Chromium, paint README][chromium-paint]
- [Chrome for Developers, re-rastering composited layers][chrome-reraster]
- [Google Fonts Knowledge, grade axis][gf-grade]
- [Google Fonts Knowledge, parametric thick stroke axis][gf-xopq]
- [Google Fonts Knowledge, introducing parametric axes][gf-parametric]
- [Google Fonts, Roboto Flex metadata][roboto-flex-meta]
- [Wikipedia, Irradiation illusion][irradiation]

Component libraries

- [Primer CSS, octicons.scss][primer-css-octicon]
- [Primer primitives, size tokens][primer-size]
- [Primer React, button CSS][primer-button-css]
- [Radix Themes, IconButton][radix-iconbutton]
- [Radix Themes, spacing][radix-spacing]
- [Radix Themes, typography][radix-type]
- [Radix Themes, base button CSS][radix-base-button-css]
- [Radix Themes, button CSS][radix-button-css]
- [Radix Themes, icon button CSS][radix-iconbutton-css]
- [shadcn/ui, button source][shadcn-button]
- [Mantine, icons guide][mantine-icons]
- [Font Awesome, sizing][fa-size]
- [Font Awesome, SVG stylesheet][fa-css]

[hig-sf]: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
[hig-icons]: https://developer.apple.com/design/human-interface-guidelines/icons
[hig-rtl]: https://developer.apple.com/design/human-interface-guidelines/right-to-left
[hig-type]: https://developer.apple.com/design/human-interface-guidelines/typography
[apple-symbol-images]: https://developer.apple.com/documentation/uikit/configuring-and-displaying-symbol-images-in-your-ui
[wwdc206]: https://developer.apple.com/videos/play/wwdc2019/206/
[m3-apply]: https://m3.material.io/styles/icons/applying-icons
[m3-design]: https://m3.material.io/styles/icons/designing-icons
[ms-guide]: https://developers.google.com/fonts/docs/material_symbols
[m2-bidi]: https://m2.material.io/design/usability/bidirectionality.html
[m3-grade-research]: https://m3.material.io/blog/readability-research
[m3-buttons]: https://m3.material.io/components/buttons/specs
[m3-icon-buttons]: https://m3.material.io/components/icon-buttons/specs
[mweb-button]: https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-comp-filled-button.scss
[mweb-iconbutton]: https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-comp-icon-button.scss
[mweb-shared]: https://raw.githubusercontent.com/material-components/material-web/main/button/internal/_shared.scss
[lucide-design]: https://lucide.dev/guide/design/icon-design-guide
[lucide-stroke]: https://lucide.dev/guide/react/basics/stroke-width
[lucide-a11y]: https://lucide.dev/guide/react/advanced/accessibility
[lucide-static]: https://lucide.dev/guide/packages/lucide-static
[lucide-src]: https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/plus.svg
[feather]: https://github.com/feathericons/feather
[tabler]: https://github.com/tabler/tabler-icons
[tabler-src]: https://raw.githubusercontent.com/tabler/tabler-icons/main/icons/outline/plus.svg
[heroicons]: https://github.com/tailwindlabs/heroicons
[heroicons-v2]: https://github.com/tailwindlabs/heroicons/releases/tag/v2.0.0
[heroicons-micro]: https://tailwindcss.com/blog/heroicons-micro
[heroicons-src]: https://github.com/tailwindlabs/heroicons/tree/master/src
[phosphor]: https://github.com/phosphor-icons/homepage
[phosphor-src]: https://github.com/phosphor-icons/core/tree/main/raw
[radix-icons]: https://www.radix-ui.com/icons
[radix-src]: https://raw.githubusercontent.com/radix-ui/icons/master/packages/radix-icons/icons/magnifying-glass.svg
[octicons-design]: https://primer.style/octicons/design-guidelines/
[octicons-usage]: https://primer.style/octicons/usage-guidelines/
[octicons-src]: https://github.com/primer/octicons/tree/main/icons
[ibm-design]: https://www.ibm.com/design/language/iconography/ui-icons/design/
[ibm-usage]: https://www.ibm.com/design/language/iconography/ui-icons/usage/
[carbon-usage]: https://carbondesignsystem.com/elements/icons/usage/
[carbon-v10-contribute]: https://v10.carbondesignsystem.com/guidelines/icons/contribute
[carbon-src]: https://github.com/carbon-design-system/carbon/tree/main/packages/icons/src/svg
[carbon-color]: https://carbondesignsystem.com/elements/color/tokens/
[fluent-repo]: https://github.com/microsoft/fluentui-system-icons
[fluent-src]: https://github.com/microsoft/fluentui-system-icons/tree/main/assets/Add/SVG
[fluent2]: https://fluent2.microsoft.design/iconography
[remix]: https://github.com/Remix-Design/RemixIcon
[remix-src]: https://raw.githubusercontent.com/Remix-Design/RemixIcon/master/icons/System/add-line.svg
[geist-icons]: https://vercel.com/geist/icons
[geist-button]: https://vercel.com/geist/button
[atlassian]: https://atlassian.design/foundations/iconography
[polaris]: https://web.archive.org/web/20241004072829/https://polaris.shopify.com/design/icons/creating-icons
[zhang-7]: https://uxdesign.cc/7-principles-of-icon-design-e7187539e4a2
[zhang-snap]: https://uxdesign.cc/pixel-snapping-in-icon-design-a-rendering-test-6ecd5b516522
[zhang-grids]: https://minoraxis.medium.com/icon-grids-keylines-demystified-5a228fe08cfd
[gh-blog]: https://github.blog/engineering/architecture-optimization/delivering-octicons-with-svg/
[cloudfour]: https://cloudfour.com/thinks/seriously-dont-use-icon-fonts/
[csstricks]: https://css-tricks.com/icon-fonts-vs-svg/
[soueidan]: https://www.sarasoueidan.com/blog/accessible-icon-buttons/
[adobe-grade]: https://adobe.design/ideas/keeping-type-consistent-in-changing-conditions
[webdev-type]: https://web.dev/articles/adapting-typography-to-user-preferences-with-css
[wcag-1411]: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
[wcag-258]: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
[wai-decorative]: https://www.w3.org/WAI/tutorials/images/decorative/
[wai-functional]: https://www.w3.org/WAI/tutorials/images/functional/
[svg2-painting]: https://www.w3.org/TR/SVG2/painting.html
[mdn-shape-rendering]: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering
[mdn-vector-effect]: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/vector-effect
[mdn-use]: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/use
[mdn-canvas-shapes]: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Drawing_shapes
[mdn-canvas-styles]: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Applying_styles_and_colors
[webkit-layoutunit]: https://trac.webkit.org/wiki/LayoutUnit
[chromium-paint]: https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/core/paint/README.md
[chrome-reraster]: https://developer.chrome.com/blog/re-rastering-composite
[gf-grade]: https://fonts.google.com/knowledge/glossary/grade_axis
[gf-xopq]: https://fonts.google.com/knowledge/glossary/xopq_axis
[gf-parametric]: https://fonts.google.com/knowledge/using_type/introducing_parametric_axes
[roboto-flex-meta]: https://fonts.google.com/metadata/fonts/Roboto%20Flex
[irradiation]: https://en.wikipedia.org/wiki/Irradiation_illusion
[primer-css-octicon]: https://raw.githubusercontent.com/primer/css/main/src/base/octicons.scss
[primer-size]: https://raw.githubusercontent.com/primer/primitives/main/src/tokens/functional/size/size.json5
[primer-button-css]: https://raw.githubusercontent.com/primer/react/main/packages/react/src/Button/ButtonBase.module.css
[radix-iconbutton]: https://www.radix-ui.com/themes/docs/components/icon-button
[radix-spacing]: https://www.radix-ui.com/themes/docs/theme/spacing
[radix-type]: https://www.radix-ui.com/themes/docs/theme/typography
[radix-base-button-css]: https://raw.githubusercontent.com/radix-ui/themes/main/packages/radix-ui-themes/src/components/_internal/base-button.css
[radix-button-css]: https://raw.githubusercontent.com/radix-ui/themes/main/packages/radix-ui-themes/src/components/button.css
[radix-iconbutton-css]: https://raw.githubusercontent.com/radix-ui/themes/main/packages/radix-ui-themes/src/components/icon-button.css
[shadcn-button]: https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/v4/registry/new-york-v4/ui/button.tsx
[mantine-icons]: https://mantine.dev/guides/icons/
[fa-size]: https://docs.fontawesome.com/web/style/size
[fa-css]: https://raw.githubusercontent.com/FortAwesome/Font-Awesome/6.x/css/svg-with-js.css

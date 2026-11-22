# Briar website review

## Current local site: the fledging pass

The studio pass made the site worth opening. This one made it complete: an identity that is drawn from numbers, everything a site owes a browser, a search engine and a language model, a reference that does not send you elsewhere, the reasoning published, and four corrections to the library that came out of reading the research against the code.

### What is new

| Area | What there is now |
| --- | --- |
| The mark | A briar rose: five circles and a hole, three numbers in `site/content/brand.ts`. One script writes the tab icon (ink on a light strip, paper on a dark one), `favicon.ico` at 16, 32 and 48px, the 180px home-screen icon, 192 and 512px icons, a maskable icon, and SVG and PNG downloads of the mark and the lockup. The lockup's "Briar" is Allo at weight 620 as outlines. H37 |
| Share images | 56 images, one a page, drawn at build time: the lockup, the page's name and a row of Briar's own parts at the library's colours and default relief |
| For browsers and search | Canonical link, description, Open Graph and Twitter card on every page; a web manifest; `theme-color` for both schemes; `robots.txt`; `sitemap.xml`; structured data (a site, the library, and an article with its trail on every docs page); a 404 page and an error page |
| For programs | `/llms.txt`, `/llms-full.txt` (every page, 665 KB), and every docs page as Markdown at its own address with `.md`, linked from the page's head and from a copy button beside its heading. `/humans.txt`. `/.well-known/security.txt` once a contact is set |
| Component pages | Anatomy, and a reference for every part: 270 parts, 1,550 props, 851 data attributes and 109 CSS variables, read at build time from the reference Base UI ships inside its own package |
| Guides | Postures (the four, live, and the relief scale at 0, 0.2, 0.5 and 1), Colour (every token, and every pair's measured contrast), Principles (the six tests, what lasted, what did not, the ten principles, what is only a judgement), Accessibility (with what has and has not been checked), Brand |
| Existing guides | Tokens gained the relief table and the focus tokens. Motion gained the rest of the timing table and where the numbers come from. Icons gained the gallery of all seventeen, `size` and `stroke`, and the licence. Quick start shows the two host rules as CSS, and no longer mentions a "View code" button that was removed in the studio pass |
| One description, two drawings | Fourteen pages are data (`site/content/docs`), drawn once as the page and once as Markdown, so the two cannot disagree |
| Footer | The lists of pages, the text files, credits |
| Print | A docs page prints as its article, black on white, with link addresses written out |

### Captures

Drawn by WebKit through Quick Look from the server's markup, with scripts removed, so a tab indicator that is placed by script is absent and shadows are heavier than a browser draws them.

| Surface | Capture |
| --- | --- |
| Home | [Light](captures/fledge-pass-home-webkit-light.png) |
| Brand | [Light](captures/fledge-pass-brand-webkit-light.png) |
| Postures | [The four, light](captures/fledge-pass-postures-webkit-light.png) · [The relief scale, dark](captures/fledge-pass-relief-scale-webkit-dark.png) |
| Colour | [Light](captures/fledge-pass-colour-webkit-light.png) |
| Dialog, the reference | [Light](captures/fledge-pass-dialog-reference-webkit-light.png) |
| A page that is not there | [Light](captures/fledge-pass-not-found-webkit-light.png) |
| Share images | [Home](captures/fledge-pass-share-image-home.png) · [Dialog](captures/fledge-pass-share-image-dialog.png) |
| Icons | [Home-screen, maskable, the three sizes in favicon.ico, the tab icon, the lockup](captures/fledge-pass-icons.png) |

### What changed in the library

Recorded as H38 to H42 in [the decision log](../06-decisions.md).

| Found | By | Fixed |
| --- | --- | --- |
| In the dark scheme a field's edge inside a dialog measured 2.83:1, under the 3:1 the system claims | A new contrast lint, on its first run | `well-edge` in the dark scheme is `#707070`: 3.13:1 there |
| At any relief above zero the dark scheme darkened the top edge of a well, lowering the contrast of the one line that identifies a field. At relief 1 it was about 1.9:1 | Following the same token through `postures.css` | The lip is darkened in the light scheme only |
| The reader's contrast setting was inherited only as forced colours. "Increase contrast" on a Mac was ignored | The brief's platform test, read against the stylesheet | `prefers-contrast: more` moves seven tokens. The lint measures them |
| `data-size="sm"` scaled icons to 14px, putting a 1.5px stroke at 1.31px. The Icons page, H19 and the research all say 16px in every band | Reading the Icons page against `tokens.css` | 16px in every band |
| "0.0 EV" broke onto two lines in WebKit and pushed the exposure slider down | The first render of the home page in WebKit | A slider's reading does not wrap |

### Verification of this pass

- `bun run check` passes: typecheck of the library and the site, the stability lint (64 state-dependent rules), the contrast lint (92 pairs: 23 pairs, two schemes, as shipped and with more contrast), and the build (172 static routes, no warnings).
- `bun run --cwd site links` against the production build: 183 addresses answered and 5,344 links followed from 58 pages, with every `#fragment` checked against the ids on the page it points to.
- The nine pages that were rewritten as data were compared with their earlier output, line of text by line of text. Nothing was lost; every difference is an addition listed above.
- Every figure in the system page's contrast tables was reproduced by the lint to two decimal places before it was trusted to find a new one.
- The production stylesheet still holds `light-dark()` (three uses kept, as before) and now holds the `prefers-contrast` rule.
- Drawn with WebKit through Quick Look, in both schemes: home, Postures, Colour, Icons, Principles, Brand, the Dialog reference, the footer and the 404 page. This is the first time anything here has been drawn in WebKit. It found the slider reading above, and that `light-dark()` and a `color-scheme` set on one element both work there.
- The mark was read at 16, 20, 24, 32 and 48px, enlarged without smoothing, before its proportions were fixed.

### Not verified

- **Anything that needs a running browser.** The in-app browser timed out on every call during this pass. The Quick Look renders are the server's markup with scripts removed, at one width. So: the copy-as-Markdown button, the new pages at 320 and 390px, hover and focus on the new links, and the print stylesheet have not been exercised. The markup, the styles and the routes behind them have.
- `prefers-contrast: more` on a machine with the setting on. The values are arithmetic.
- The share images as a network draws them. They were read as files.
- A trademark search on the mark.
- Everything the studio pass listed: a touch device, Firefox, a screen reader, forced colours on Windows.

### Still open, from the research

- Internal motion for Toggle Group and Radio Group, and the menu's blink (H12). Both are motion and neither should be built without being watched.
- `text-box-trim` for centring labels, which the geometry note recommends behind `@supports`. It moves text by fractions of a pixel and wants checking on three platforms.
- The site has no address. `SITE_URL` is read at build time; until it is set the canonical links and the sitemap say `localhost`.


## Earlier pass: the studio

The home page is one working tool. A short statement, then the print studio at full width, then the two numbers that set the finish, the studio's imports, and the 37 components sorted by posture. The wall of small demos, its phone screenshot, the `/examples` page and the repeated calls to action are gone. `/examples` redirects to the studio's page.

**Why the studio.** It was tried in the running site beside the wall, the rosette press and the two workspace recipes. It is the only one that produces something to keep, and its sliders show what the finish is for: input that is answered in the same frame, readouts that do not move, and raised, recessed and floating parts on one surface. The wall gave eleven cards the same weight and nothing on a phone but a picture of itself. The studio now uses Briar's own accent. Its stylesheet places things, sizes the film strip and draws the tone sliders' fill from zero; every face, edge, focus ring and pressed state is the library's. The earlier version recoloured the controls green and black, which showed a theme and not the library.

| Surface | Before this pass | After, light | After, dark |
| --- | --- | --- | --- |
| Desktop home, 1440 × 960 | [Wall](captures/studio-pass-before-home-1440-light.png) | [Studio](captures/studio-pass-after-home-1440-light.png) | [Studio](captures/studio-pass-after-home-1440-dark.png) |
| Phone home, 390 × 844 | [Picture of the wall](captures/studio-pass-before-home-390-light.png) | [Studio](captures/studio-pass-after-home-390-light.png) | [Studio](captures/studio-pass-after-home-390-dark.png) |
| Desktop Button article | [Before](captures/studio-pass-before-docs-button-1440-light.png) | [After](captures/studio-pass-after-docs-button-1440-light.png) | [After](captures/studio-pass-after-docs-button-1440-dark.png) |
| Phone Button article | [Before](captures/studio-pass-before-docs-button-390-light.png) | [After](captures/studio-pass-after-docs-button-390-light.png) | [After](captures/studio-pass-after-docs-button-390-dark.png) |
| Button article at 320px | [Before](captures/studio-pass-before-docs-button-320-light.png) | [After](captures/studio-pass-after-docs-button-320-light.png) | |
| Component index | [Before](captures/studio-pass-before-catalog-1440-light.png) | [Desktop](captures/studio-pass-after-catalog-1440-light.png) · [Phone](captures/studio-pass-after-catalog-390-light.png) | |
| Studio's own page | [Before](captures/studio-pass-before-studio-page-1440-light.png) | [Desktop](captures/studio-pass-after-studio-page-1440-light.png) · [Phone](captures/studio-pass-after-studio-page-390-light.png) | [Phone](captures/studio-pass-after-studio-page-390-dark.png) |
| Theme toggle pressed on a light system | [Nothing changed but the scrollbars](captures/studio-pass-before-theme-toggle-clicked-on-light-system.png) | [Dark](captures/studio-pass-after-theme-toggle-clicked-on-light-system.png) | |

### What the earlier notes got wrong

Each claim below was checked against the running site before anything was edited.

| Earlier note | What actually ran |
| --- | --- |
| Journeys passed "in light and dark" | Dark only worked when the system was dark. The build rewrote `light-dark()` into a media-query fallback that cannot see `color-scheme` set on an element, so the theme toggle stored `dark`, set the property, and the page stayed light. The same rewrite broke the Tokens page's own `.always-dark` example. Fixed with `browserslist` in `site/package.json`. |
| Tokens can be set "on any element to change only what is inside it" | True for the fill gradient only. Radius, motion and the contact shadow were computed once on the root. Fixed in the library (H31). |
| Keyboard checks covered focus | A focused Switch showed no ring at all, in any mode. A rule order problem in the library. Fixed (H33). |
| Docs fit a phone | They fit, and at 320px still do. But below 768px there was no docs navigation: the rail was hidden and the header menu held seven top-level links. Internal motion and the four examples could not be reached. The menu now holds every page and opens on the current one. |
| Hydration warnings on the home page inputs | Not reproduced. |
| The demo source strips `'use client'` | Not reproduced. The line is there and is copied. |
| Production requests a missing favicon | Not reproduced. |

### What changed in the library

Recorded as H31 to H36 in [the decision log](../06-decisions.md). In short: tokens reach a subtree; a floating surface's edge no longer shows what is behind it; the focus gap inside a dialog is the dialog's colour; nothing wears a focus ring in forced colours until it is focused; the default action, a slider's fill and a pressed toggle survive forced colours; a pressed toggle can be told from an unpressed one in the dark scheme; a slider answers to 44px under a coarse pointer; a switch does not slide under reduced motion. At the defaults, 175 parts across the 37 demo pages were compared before and after, property by property: nothing but the resting outline moved.

### Verification of this pass

- `bun run typecheck`, `bun run build` and `bun run --cwd packages/briar stability` pass. 52 static pages. 64 state-dependent rules.
- In the production build, with the pointer: an exposure drag, the monochrome switch and a typed title gave "Unsaved changes."; Save gave "Saved in this browser." and wrote storage; a reload restored all three. Export, Reset, Undo and a reset followed by Save were then triggered by script in the same build: a 1200 × 812 PNG named for the photograph, Undo offered and honoured, storage left empty. Copy was exercised in the development server: a 1200 × 812 PNG reached the clipboard, and with the clipboard refused the studio said so.
- A studio opened in a tab that is not being shown used to stay on its placeholder, because the photograph was decoded through an image element and that waits for a paint. It is fetched and decoded off the main thread now.
- No control in the studio changes its box on hover, press, focus or selection. A pressed button moves one pixel down by `translate`, as decided (D12).
- Keyboard: skip link, then the header, the film strip, both sliders, the switch, the select, the title and the buttons, each with a 2px ring. Escape closes the select, the menu, the search and a dialog, and focus returns to what opened them.
- 320px: 41 docs pages and the home page have no horizontal overflow, and no demo leaves its stage.
- Reduced motion: travel is 0, the tab indicator is 0 s with internal motion on, the switch thumb is 0 s, a dialog opens without rising.
- Forced colours and relief at 0 and at 1 were captured and read. At relief 0 every edge and state is still present.
- Console: no site warnings, errors or failed requests on the production pages checked. The docs rail, the index and the search results no longer prefetch every page, which had been preloading stylesheets that were never used.

### Not verified

- A touch device. The coarse-pointer rules were applied in a desktop browser and hit-tested.
- Safari and Firefox. Everything was run in Chromium 150.
- Forced colours on Windows. It was emulated.
- A screen reader. The status line is a live region; how it is spoken was not heard.
- The download itself. The anchor was intercepted and the file inspected, so a real save dialog was never shown.

## Earlier pass: the reference layout

The current design follows the layout of [shadcn’s homepage](https://ui.shadcn.com/) and [component documentation](https://ui.shadcn.com/docs/components/base/button). The homepage uses a compact header, centered introduction, two primary paths and four columns of working Briar examples. On phones, a light- or dark-mode image of the same wall links to the full-size examples. The component reference places a live demo and expandable React source between a navigation rail and an article outline.

At 1440px wide, the reference gallery began at 439px and Briar’s at 440px. At 390px wide, both Button article headings began at 80px. Briar retains Allo, its existing controls, keyboard behavior and demos. The print studio remains available in the examples.

| Surface | Earlier pass | Current light | Current dark |
| --- | --- | --- | --- |
| Desktop home | [Print studio](captures/print-studio-desktop.png) | [Homepage](captures/reference-pass-home-1440-light.png) | [Homepage](captures/reference-pass-home-1440-dark.png) |
| Phone home | [Print studio](captures/print-studio-phone.png) | [Homepage](captures/reference-pass-home-390-light.png) | [Homepage](captures/reference-pass-home-390-dark.png) |
| Phone docs | [Earlier Button article](captures/after-phone-docs.png) | [Button article](captures/reference-pass-docs-390-light.png) | [Button article](captures/reference-pass-docs-390-dark.png) |

## Earlier design exploration

The local site now gives a React developer a complete path from trying a control to running its source. Open the homepage, change the rosette’s petals and paper, export the SVG, then follow **View source**. **Browse components** opens 37 searchable demos. **Run locally** explains how to try one in a fresh Next.js route.

## Before and after

| Surface | Before | After |
| --- | --- | --- |
| Desktop home, 1440 × 960 | [Original](captures/before-desktop-home.png) | [Light](captures/after-desktop-home.png) · [Dark](captures/after-desktop-dark-home.png) |
| Phone home, 390 × 844 | [Original](captures/before-phone-home.png) | [Light](captures/after-phone-home.png) · [Dark](captures/after-phone-dark-home.png) |
| Phone Button article, direct visit | [Navigation before the article](captures/before-phone-docs.png) | [Article and demo in view](captures/after-phone-docs.png) |
| Desktop Button article | [Original](captures/before-desktop-docs.png) | [Revised](captures/after-desktop-docs.png) |
| Component index | Both Components links opened Button | [Desktop](captures/after-desktop-catalog.png) · [Phone](captures/after-phone-catalog.png) |

## What determined the direction

Three things got in the way on the first visit. Saving a project name produced no acknowledgement. Finding a component meant discovering the sidebar on Button. Quick start led with a future registry command. Copying the old Toast example into an App Router page produced a server error because its client directive had been removed.

I built two interactive openings and tried both in Chrome. The workspace supported edits, discard and save. It made conventional form states easy to judge. The press made a change legible from across the screen and produced a file worth taking away. I chose the press and kept a small form below it to show the benefit a developer can reproduce with a single relief token. The press takes more code to explain, so its drawing and layout have a dedicated source page. The component reference still gives the shortest route to an individual part. [Workspace prototype](captures/direction-workspace.png) · [Press prototype](captures/direction-press.png)

The typography pairs Allo’s oblique with its upright display face. Technical labels use small monospaced type, while actions keep readable mixed-case labels. The print responds directly to the slider, and the library handles popup dismissal, focus return and state transitions. The relief comparison reserves the same footprint for the input and button at every setting. These choices follow the agreed 28px band, 20% default relief, opt-in internal motion, stable state geometry and use of Briar controls. The visual board stopped at Claude’s browser verification screen. [Decision log](../06-decisions.md) · [Motion specification](../05-motion.md)

## Research that changed the implementation

| Observation | Decision |
| --- | --- |
| Changing radius on the Radix Themes playground changed the live theme. Base UI’s Slider example puts its React and CSS sources next to the control. [Radix playground](https://www.radix-ui.com/themes/playground) · [Base UI Slider](https://base-ui.com/react/components/slider) | Put the relief selector, affected controls and copyable CSS together. Link the hero to the actual source of the tool on screen. |
| In the Inter lab, a keyboard step changed the size control from 22 to 23. Ciechanowski introduces the watch with a slider that reveals its mechanism, ahead of the detailed explanation. [Inter lab](https://rsms.me/inter/lab/) · [Mechanical Watch](https://ciechanow.ski/mechanical-watch/) | Let visitors alter a drawing on first contact. Give them the visual result immediately and leave the implementation within reach. |
| shadcn offers free composed blocks with preview, code and installation. Tailwind Plus bundles blocks, templates and a React kit. Untitled UI documents a paid path for adding complete example pages and their dependencies. [shadcn login blocks](https://ui.shadcn.com/blocks/login) · [Tailwind Plus](https://tailwindcss.com/blog/tailwind-plus) · [Untitled UI CLI](https://www.untitledui.com/react/docs/cli) | Ship a working, transferable composition now. The commercial hypothesis is that Briar can save enough integration and state-polish work on a real application screen to earn repeat use. These offers establish competition. Briar’s demand still needs measurement. |

## Verification

- The production journeys passed in desktop Chrome at 1440 × 960 and phone emulation at 390 × 844, in light and dark. Keyboard checks covered the skip link, slider, paper select, code tabs, dialog editing, Escape and focus return. Touch checks covered selecting paper, changing the slider, exporting and leaving the token guide. The four journeys produced zero console warnings, runtime errors or failed resource responses.
- Changing paper and petal count produced a well-formed SVG with the selected paper fill, the corresponding title and 40 references to its embedded curve. The relief preview handled empty, edited and saved values. Clipboard success and denial both had visible feedback.
- On a direct phone visit, the Button heading moved from 1,404px to 181px below the viewport top. The homepage, component index, all 37 component articles, guides and recipe fit a 320px viewport, including the Navigation Menu preview.
- The motion comparison’s optional tab indicator measured 150ms with motion enabled and 0ms under reduced motion. The default indicator measured 0ms in both modes.
- I ran the documented Toast and two-file press examples in fresh routes, exercised them at both widths, then removed the temporary routes. The tested consumer was the included Next.js workspace. Phone checks used Chromium emulation. Physical iOS behavior and standalone package compatibility remain unverified.
- `bun run typecheck`, `bun run build` and `bun run --cwd packages/briar stability` passed. The build generated 49 static pages. The stability check inspected 64 state-dependent rules.

## Investment test

Recruit five React developers who already use Base UI. Give each two comparable edit-and-confirm flows, one with their usual setup and one with Briar. Alternate the order and task assignment. Require working save, cancel, visible keyboard focus, dark mode and focus return. Record time to the same acceptance checks, custom CSS written, and every place someone has to leave the docs.

My proposed threshold for a second recipe is four of five completing the Briar task unaided, a median time saving of at least 25%, and two developers choosing to use it on a real branch within a week. Ask those adopters to name the next screen, the work they expect to save and who would approve spending on it. A successful trial would support a follow-up budget conversation. Willingness to pay remains a separate hypothesis.

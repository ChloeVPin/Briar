# Briar website handoff for Astra

**One direction worth testing is to build the site around a usable example of what Briar adds to Base UI.** A developer could change a setting, feel the response, inspect the code, and understand how to get the same finish in their own app. The working audience hypothesis is a React developer who wants a polished starting point and control over the result.

> Astra, use this previous review as background. Reproduce the findings that could change your direction, do your own research, and decide which changes best serve Briar. The numbered priorities below document one proposed direction. Start with the brief, system, motion specification, and decision log in `design/` for the project's established decisions.

## What you’re inheriting

| Area | Entry points and constraints |
| --- | --- |
| Site | `site/app/page.tsx`, `site/app/globals.css`, `site/components/header.tsx`, `site/components/specimen.tsx`, `site/components/knobs.tsx`. Next.js App Router, React 19, local Allo font, Briar’s own controls. |
| Docs | `site/app/docs/layout.tsx`, `site/components/sidebar.tsx`, `site/content/components.ts`, `site/app/docs/components/[slug]/page.tsx`. One metadata array and 37 demo files drive 37 static component pages. `DemoFrame` and `CodeBlock` give you live previews and server-highlighted code. `/lab` and `/lab/more` are internal test surfaces. |
| Library | `packages/briar` wraps Base UI 1.9.0. `src/styles/tokens.css`, `postures.css`, and component styles supply the finish in the `briar` cascade layer. The package has generated wrappers and selective overrides. Favor site edits and composed examples. |
| Design | Keep Allo on the site, one light from above, visible edges, opaque surfaces, a shared control band, concentric geometry, and stable interaction states. Relief defaults to 20%. Internal motion is opt-in. Consult the decision log for commitments and the motion spec for the difference between keyboard and pointer input. |

The local checkout was on an unborn `main` with no remote during review. A checkout copied from a commit would miss the current files. The design index links a visual board in Claude. That board was unavailable to this review, so the written decisions and running site are the references used here. [Design index](README.md) · [Decision log](06-decisions.md)

## What the current site showed

| Priority | Evidence | Implication |
| --- | --- | --- |
| High | At 320px, 42 links render before the docs article, placing its title about 1,400px below the top of the viewport. Both header and hero “Components” links go straight to Button. | It takes too long to get from a shared link to the requested demo or to see the breadth of the library. |
| High | The hero’s form uses actual Briar controls. Save prevents the submit and gives no visible acknowledgement. | The first demo has the right ingredients but fails to demonstrate the polish of a finished interaction. |
| High | Set Relief to 0%, follow the Docs link, then click the wordmark. Computed relief is still 0, while the remounted slider announces 20%. | Demo state and displayed values need one source of truth. |
| High | The quick start offers a future npm command and no runnable onboarding path in that page. The public registry returned 404 for the provisional package name on review. The workspace’s Next config transpiles the library’s raw TS/TSX exports. | Present the actual preview path. Installing from npm and downstream bundler compatibility require independent release verification. |
| Medium | At 1440px, the heavy left column faces an unframed settings form. The next sections use similar rows of isolated demos, and the knobs sit well below the example they could explain. | Move the design argument into a single composition where the effects are visible while adjusting them. |
| Medium | Next dev emitted React attribute hydration warnings for the homepage inputs, with a server/client `caret-color` style difference. In the production build the focused Name input had a visible caret, keyboard Select opened, and Escape closed the alert and restored focus. The production homepage requested a missing favicon. | Reproduce the warning on the new specimen and isolate it before reaching for a library change. Preserve the working keyboard flow and ship a Briar favicon with the refreshed site. |

## 1. Make the homepage a product demo

- **Hero.** Keep “Base UI, lightly finished.” if it fits the composition. Follow with one plain sentence, such as “Styled React components built on Base UI, with one stylesheet and a few tokens to make them yours.” Use a clear “Try the demo” path to the specimen and a secondary “Browse components” link to the catalog. Surface the prerelease status beside the preview or setup path. Keep the historical rationale within reach via the design guide.
- **Live project settings.** Build a believable workspace settings panel using the existing `Specimen` and Briar parts. Stage it on one opaque framed surface with a clear title, aligned field labels, an inset text field and a menu or select that shows floating depth on demand. Keep the local project state real. A valid change saves and announces a result, cancel restores the saved values, and the destructive confirmation demonstrates a safe local result or is left out of the hero. Use realistic strings and a clear saved state without a backend. Preserve popup focus return and keyboard interaction.
- **One memorable designer touch.** Put a `0% / 20%` relief comparison immediately next to the specimen, with the live controls changing in place. The controls, text, and boundaries should remain readable at 0%. Make the pressed edge, recessed field lip and floating popup shadow visible in the same scene. Keep the footprint and focus position stable while switching. Offer the other existing tokens in a compact customization area with Reset and a copyable CSS snippet. Scope preview settings deliberately, including any portals that render outside the specimen. Derive the controls, applied styles, and copy output from one state. If settings are intended to persist, restore the UI from the same state on navigation.
- **Visual direction.** Use Allo display type, an editorial left edge, one quiet neutral field, one accent for action and selection, and one deliberate seam around the work surface. Align labels, inputs, and actions to the same grid. Use tabular values for changing measurements. Let the product carry the visual interest. On mobile, stack the same specimen and pair the comparison control directly with it. Keep visible focus and legible contrast in both schemes.
- **Page below the fold.** Follow the specimen with a short import example and a link to the real quick start, a curated component sampler that links to the catalog, and the design reasoning. Reuse the internal-motion guide for the detailed comparison. Consolidate duplicate isolated demo rows once the hero makes their points. Describe compatibility as keeping Base UI’s component API and allowing Briar defaults. The wrappers already make documented choices about styling, icons, offsets, and motion.

## 2. Make docs feel like part of the product

- Add `/docs/components` as a real catalog backed by `site/content/components.ts`. Point both Components links there. Offer an alphabetical or task-grouped index with names and short summaries. A simple component filter is enough if you add search.
- Make a direct link open on the named article or its heading. Use compact, labeled on-demand navigation below the desktop breakpoint, a skip link, and current-page state. Keep the desktop sidebar and give the article a reliable title, live preview, source, and upstream API rhythm. Check that sticky chrome leaves keyboard focus and anchored headings visible.
- Give the checked-out repo an executable Quick start today. Make the local Bun steps explicit, then show a copyable import and stylesheet example. Say where the example runs. Test copying a stateful demo into a fresh Next App Router page or a client component from that page. The current source reader strips `'use client'`, which matters for demos with client hooks or event handlers. Keep the code a single source of truth where possible and give copy a visible, announced success or failure state.
- Keep published installation and broader compatibility dependent on a real package smoke test in a separate consumer project. Leave npm publication, hosting, and changes to pricing for a release decision.

## 3. Give people a reason to spend

The first candidate is a **copyable Workspace Settings recipe**, with a populated form, validation, permission-sensitive state, confirmation, and feedback. Build it from the same demo source if practical. A developer should be able to take the code and replace sample data easily. That is also a useful way to test Briar’s claim that its controls hold up inside real products. If this earns interest, follow with one complementary workflow such as a member-management surface, with documented states and overrides.

Treat paid recipes or a starter kit as a hypothesis. Tailwind Plus demonstrates an offer built around usable application blocks, while shadcn’s free blocks establish a strong baseline for copyable compositions. Before spending on a larger pack or pricing page, watch a few React developers try the demo, explain the difference from Base UI, find a component, and put the recipe into a project. Ask where it saved time, what they would still have to write, and whether they would pay for a second specific workflow. Repeated reuse or a credible request for more is a stronger signal than praise for the landing page. [Tailwind Plus application blocks](https://tailwindcss.com/plus/ui-blocks/application-ui) · [shadcn blocks](https://ui.shadcn.com/blocks) · [GOV.UK moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)

## Research translated into decisions

| Source | Apply it to Briar |
| --- | --- |
| [Base UI quick start](https://base-ui.com/react/overview/quick-start) and [styling handbook](https://base-ui.com/react/handbook/styling) | Keep setup, composition and API expectations familiar. Demonstrate what the added finish buys and link to the official API. |
| [Radix Themes customization](https://www.radix-ui.com/themes/docs/theme/overview) | A working theme panel is an established interaction. Make Briar’s version specific to relief, and let users copy the exact CSS behind what they see. |
| [NN/g signifier study](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/) and [authors’ follow-up](https://www.nngroup.com/articles/response-criticisms-flat-design/) | The study varied multiple cues. Keep borders, labels, focus and selection useful with relief at zero. Test whether depth reinforces these signals. |
| [Linear’s redesign writeup](https://linear.app/now/how-we-redesigned-the-linear-ui) | Establish hierarchy through quieter chrome and test a strong visual direction with actual content, dense states and both color schemes. |
| [W3C reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow) and [focus visibility under overlays](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum) | Test 320 CSS pixels and narrow zoom, plus keyboard focus around the sticky header and navigation overlay. |

## What counts as done

- Capture before and after for the homepage and a component page on desktop and at 390px in light and dark. At 320px, the direct-link docs title and demo are immediately reachable and the page has no horizontal scroll. Code may have its own scroll region. Check a representative dense demo, long labels, wide code and zoom.
- With keyboard alone, enter the specimen, change visibility and relief, submit, dismiss the alert, switch Preview/Code, navigate to a component and return. Compare visible and announced results. With touch, check tap targets and that menus fit. At 0% relief, with reduced motion and in forced colors, verify the key controls and states still read and work.
- Run `bun run typecheck`, `bun run build`, and `bun run --cwd packages/briar stability`. All three passed on this baseline. Smoke-test the built site and investigate hydration or console errors. A cold desktop Chromium run of the production homepage recorded 347 KB of encoded JS resources and 449 KB of font data around network idle. Use those local figures for a like-for-like comparison. Keep Allo and measure the impact of any font subsetting or changes to what the hero hydrates. [Web Vitals](https://web.dev/articles/vitals)
- Give Chloe a short changelog, the before/after captures, and an honest account of anything that still needs a release decision or user testing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Working on this site

Learned while working here. Everything below this line is ours; Next only rewrites the block above.

### Commands

Run from the repository root. Bun is the package manager and script runner; do not introduce another.

| Command | What it checks |
| --- | --- |
| `bun run dev` | The site on port 3000. `.claude/launch.json` starts it on 4317 |
| `bun run typecheck` | The library, then the site |
| `bun run build` | A production build of the site. `bun run --cwd site start` serves it |
| `bun run --cwd packages/briar stability` | Fails if a state rule in the stylesheet could change layout |
| `bun run --cwd packages/briar contrast` | Fails if text falls under 4.5:1 or an identifying edge under 3:1, in either scheme, as shipped or with more contrast asked for |
| `bun run lint` | Both of the above |
| `bun run test` | Every bug there has been and every promise the docs make, in a headless Chrome. The site's tests read the last build |
| `bun run check` | Typecheck, both lints, the build, then the tests |
| `bun run --cwd site links [address]` | Against a running site: follows every link from the sitemap and fails on a dead one or a missing heading. Defaults to port 3000 |
| `bun run --cwd site showcase [address] [names]` | Writes the pages of `showcase/`. With the address of a running site it takes the pictures too, or only the ones named |
| `bun run --cwd site brand` | Rewrites the tab icon, `favicon.ico`, the home-screen icons and `public/brand` from `content/brand.ts` |

After deleting or renaming a route, run `./node_modules/.bin/next typegen` in `site/` before `typecheck`. The
generated route types in `.next/types` still name the old file until then. After adding a layout, `typecheck` can
report that `LayoutRoutes` in `.next/dev/types` and `.next/types` disagree when the two files are identical: the
incremental cache is stale. Delete `site/tsconfig.tsbuildinfo` and run it again.

### Where things are

- **A page of the docs is data.** `content/docs/*.tsx` describes each one as blocks (`content/doc.ts`), and
  `components/doc-page.tsx` draws it. The same description is served as Markdown at the page's address with `.md`
  (`lib/markdown.ts`, `app/md/[...route]`, and a rewrite in `next.config.ts`), and goes into `/llms-full.txt`. Write
  a new page as a `Doc`, add it to `content/docs/pages.ts` and `content/docs/index.ts`; the rail, the search, the
  footer, the sitemap, `llms.txt` and its share image follow. Text takes four marks: `` `code` ``, `**strong**`,
  `*emphasis*` and `[a link](/somewhere)`. The page of a component is one as well: `content/docs/component.ts` fills it
  from `content/notes.ts` and Base UI's reference.
- **`content/docs/pages.ts` is the only part of a page that reaches the browser.** The rail and the search are
  client components and import it through `content/navigation.ts`. The pages themselves read files. Importing
  `content/docs` from a client component fails the build with "does not support external modules (node:fs)".
- **The styles are one file to an area** in `app/styles/`, imported by `app/globals.css`. `base.css` has the type
  scale, the spaces and the three surfaces: the page, a tray (`--site-tray`) for a component on show, and paper
  (`--site-code`) for code. None of them has an outline; a hairline only separates rows. The `@font-face` rules stay in
  `globals.css`, where a test reads them.
- **The rose** (`components/rose.tsx`, `styles/rose.css`) is the mark drawn from the raised and recessed recipes. It
  has no image and no script, and answers every knob. A petal by itself is `<i className="disc" data-posture="Raised">`.
- **A plate** is a drawing of one component at its real size, made of the library's own classes (`components/plates/`,
  by slug). It is markup only, inside a link, so it holds no control, id or handler. A new component needs one, and
  `test/plates.test.ts` says so.
- **The knobs** (`components/finish-store.ts`) set Briar's tokens on the root element. The home page, the header's
  Finish button and the tokens page share them. A new accent has to pass `test/claims.test.ts`.
- **Code is coloured on the server.** `components/code-block.tsx` says of each word what kind it is, and `code.css` has
  the colours. A long file has thousands of words: with a colour on each, the print studio's page was 1MB of HTML.
- **The header is only buttons** (`components/header-tools.tsx`). The search, the finish popup and the menu are fetched
  when someone reaches for their button. Import one of them anywhere else, and every page carries it again.
- **The search** (`lib/search.ts`) looks at names first, then at the other names people use for a thing (`also` in
  `content/navigation.ts`), then at the sentence about it. `test/search.test.ts` has what people ask for.
- **The showcase** (`showcase/`) is the docs again as pages of the repository, for people on GitHub. It is written, never
  edited: the words come from `lib/markdown.ts` through `scripts/showcase/pages.ts`, and `test/showcase.test.ts` fails
  when they are old. It cannot tell when a picture is. After a change to a demo or the stylesheet, build, start the
  site and take them again. What happens in each recording is in `scripts/showcase/scenes.ts`.
- **A recording is on a clock of its own** (`scripts/showcase/film.ts`). Timers and animations stand still while a frame
  is taken. Do not wait with real time in a scene.
- **The API reference is Base UI's own**, read at build time from `docs/react/components/*.md` inside the installed
  `@base-ui/react` (`content/api.ts`). Nothing is copied into the repository, so it cannot describe another release.
- **The site's address** is `https://briar.vercel.app`, the `home` constant in `content/site.ts`. A production
  build uses it for canonical links, the sitemap, `robots.txt`, `llms.txt` and the share images; `SITE_URL`
  overrides it, and in development it is `localhost`.
- **Deploying:** the Vercel project is `briar`, root directory `site`. It is connected to GitHub: a push to
  `main` publishes the site, and any other branch gets a preview. By hand it is `npx vercel deploy --prod` from the
  repository root. `.vercelignore` keeps `design/`, `showcase/` and the snapshots out of the upload.
- **`/.well-known/security.txt`** answers 404 until `SECURITY_CONTACT` is set at build time.
- **Share images** are drawn by `lib/og.tsx` with the static Allo instances in `assets/fonts` (see its README).
  The renderer cannot read the variable WOFF2 the pages use.
- **The mark** is three numbers in `content/brand.ts`. Change them there and run `bun run --cwd site brand`.

### Things that are easy to break

- **`browserslist` in `site/package.json` is load-bearing.** Briar's stylesheet uses `light-dark()`. At Next's
  default targets Lightning CSS rewrites it into a media-query fallback that cannot see `color-scheme` set on an
  element, and then the theme toggle does nothing unless it agrees with the system. Check a built stylesheet with
  `rg -c 'light-dark\(' site/.next/static/chunks/*.css`: it must not be zero.
- **A focus rule must come after the base rule it completes.** At rest a part has `outline: 0 solid`; focus adds
  the width. Both rules have the same specificity, so a base declared later takes the ring away. This hid the
  ring on Switch and on Tabs.Panel.
- **Derived tokens are declared on every Briar part** (`[class*='briar-']` in `tokens.css`), so a knob set on a
  subtree works. A new derived token goes in that block, not in `:root` alone.
- **A character outside the small Allo file costs a page the big one**, 448KB. `assets/fonts/README.md` has the list
  of what is in it. A test names the page.
- **The site stands on `--briar-page`.** A surface of another colour that holds controls sets
  `--briar-focus-gap` to its own colour, or focus rings show a band of the page colour. A tray also needs darker inks:
  add a new kind of tray to the rule for them in `base.css`.
- **Next does not move the focus to a page it opens.** `components/arrival.tsx` does. A dialog that leads to a page has
  to call its `arrive()` as well, from `finalFocus`, or the focus goes back to the button.
- **A link that looks like a button is not a `Button`.** Base UI would announce it as one. Use `LinkButton`.
- **The page's colour is painted by `.root`, and the colour of `html` shows only round it:** in the gutter that a
  scrollbar leaves when a dialog opens, which `base.css` dims with the page. The browser paints nothing there but the
  colour of the root element. Headless Chrome shows it if it is started without `--hide-scrollbars`.

### Checking the look

- Emulated media does not carry from one browser call to the next. Set viewport, scheme, reduced motion and
  forced colours in the same call that reads or captures.
- `packages/briar/test/page.ts` opens the library, or any address, in a headless Chrome with touch, forced colours,
  more contrast or reduced motion emulated, and reads its pixels. Use it to measure instead of judging by eye.
- A new bug gets a test in `packages/briar/test` or `site/test` that fails with the bug put back. `holds()` checks both.
- `/lab` puts most components on one page. It is for testing and is not linked.
- In `next` 16 an `error.tsx` is handed `retry`, not `reset`.
- `new Bun.WebView({ backend: 'webkit' })` is the engine of Safari. It cannot emulate media or touch: set
  `color-scheme` for dark, and rewrite the media queries of the stylesheet for the rest. The tests have been run
  that way once, from a copy of `page.ts`. Do it again after a change to the fonts: Safari picks them differently.
- Files retired from the site are kept in `.snapshots/retired/`, which is not committed, and the tree as it was before the studio pass is
  in `.snapshots/` and at the git ref `refs/briar/snapshots/20261121-pre-design-pass`.

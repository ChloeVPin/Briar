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
| `bun run check` | Typecheck, both lints, then the build |
| `bun run --cwd site links [address]` | Against a running site: follows every link from the sitemap and fails on a dead one or a missing heading. Defaults to port 3000 |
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
  `*emphasis*` and `[a link](/somewhere)`.
- **`content/docs/pages.ts` is the only part of a page that reaches the browser.** The rail and the search are
  client components and import it through `content/navigation.ts`. The pages themselves read files. Importing
  `content/docs` from a client component fails the build with "does not support external modules (node:fs)".
- **The API reference is Base UI's own**, read at build time from `docs/react/components/*.md` inside the installed
  `@base-ui/react` (`content/api.ts`). Nothing is copied into the repository, so it cannot describe another release.
- **The site's address** is `https://briar.vercel.app`, the `home` constant in `content/site.ts`. A production
  build uses it for canonical links, the sitemap, `robots.txt`, `llms.txt` and the share images; `SITE_URL`
  overrides it, and in development it is `localhost`.
- **Deploying:** the Vercel project is `briar`, root directory `site`. `npx vercel deploy --prod` from the
  repository root. `.vercelignore` keeps `design/` and the snapshots out of the upload.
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
- **The site stands on `--briar-page`.** A surface of another colour that holds controls sets
  `--briar-focus-gap` to its own colour, or focus rings show a band of the page colour.

### Checking the look

- Emulated media does not carry from one browser call to the next. Set viewport, scheme, reduced motion and
  forced colours in the same call that reads or captures.
- There is no touch device here. The rules under `@media (pointer: coarse)` can be applied in a desktop browser by
  copying them out of the style sheets into an unconditional `<style>`, which is enough to measure hit areas.
- `/lab` and `/lab/more` put most components on one page each. They are for testing and are not linked.
- In `next` 16 an `error.tsx` is handed `retry`, not `reset`.
- When no browser can be driven, Quick Look will draw a saved page with WebKit: fetch the HTML, inline the
  stylesheets and the font as data, strip the scripts, and run `qlmanage -t -s 1600 -o . page.html`. It shows the
  server's markup at one width, with no scripts, and its shadows come out heavier than a browser's. It is a check
  on layout and colour, and the only one so far made in WebKit.
- Files retired from the site are kept in `.snapshots/retired/`, and the tree as it was before the studio pass is
  in `.snapshots/` and at the git ref `refs/briar/snapshots/20261121-pre-design-pass`.

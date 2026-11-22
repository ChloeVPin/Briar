# Briar

Base UI, lightly finished. The same components, parts and props as
[Base UI](https://base-ui.com) 1.9.0, with a visual layer built only from conventions
that have already lasted.

Pre-release. Not yet on npm. The site is at [briar.vercel.app](https://briar.vercel.app).

```bash
bun install
```

```bash
bun run dev
```

| Path | What |
| --- | --- |
| `packages/briar` | The library (`@briar-ui/react`, provisional name) |
| `site` | The documentation site, built from the library. Its home page is a working print studio |
| `design` | The reasoning: brief, research, principles, system, motion, decisions |

From the root:

| Command | What it does |
| --- | --- |
| `bun run dev` | Runs the site |
| `bun run build` | Builds the site for production |
| `bun run typecheck` | Typechecks the library, then the site |
| `bun run lint` | Runs the library's two lints: stability and contrast |
| `bun run check` | Typecheck, both lints, then the build |

Inside `packages/briar`:

| Command | What it does |
| --- | --- |
| `bun run generate` | Rebuilds the wrapper modules from Base UI's export list |
| `bun run stability` | Fails if any state rule could change layout |
| `bun run contrast` | Fails if text falls under 4.5:1 or an identifying edge under 3:1 |
| `bun run typecheck` | Typechecks the library |

Inside `site`:

| Command | What it does |
| --- | --- |
| `bun run brand` | Rewrites the icons and the brand files from `content/brand.ts` |
| `bun run links [address]` | Follows every link of a running site and fails on a dead one |

The site is deployed to Vercel as the project `briar`, with `site` as its root directory:
`npx vercel deploy --prod` from the repository root. A production build writes its canonical links, sitemap,
`robots.txt`, `llms.txt` and share images for `https://briar.vercel.app`; set `SITE_URL` to build for another host. Set `SECURITY_CONTACT` to publish `/.well-known/security.txt`.

## Credits

- Behaviour and accessibility: Base UI, MIT.
- Default icons: IconMCP, MIT, Copyright (c) 2026 UI8. See `packages/briar/LICENSES`.
- Site typeface: Allo by Josh Puckett, SIL Open Font License 1.1. See
  `site/public/fonts/allo/OFL.txt`. `site/assets/fonts` holds two static instances cut from it
  for the share images, under the same licence.
- Component reference on the site: Base UI's own, read from the installed package, MIT.

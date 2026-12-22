<img src="site/public/brand/briar-mark.svg" alt="Briar" width="64">

# Briar

Base UI, lightly finished. The same components, parts, and props as [Base UI](https://base-ui.com) 1.9.0, with a visual layer built only from conventions that have already lasted.

<a href="showcase/README.md"><picture><source media="(prefers-reduced-motion:reduce) and (prefers-color-scheme:dark)" srcset="showcase/media/rose-still-dark.webp"><source media="(prefers-reduced-motion:reduce)" srcset="showcase/media/rose-still.webp"><source media="(prefers-color-scheme: dark)" srcset="showcase/media/rose-dark.webp"><img src="showcase/media/rose.webp" width="800" alt="The Briar rose, five discs about a sixth. A pointer drags Relief, and the discs rise and go flat. It drags Radius, and they turn into squares and back. It chooses another accent."></picture></a>

**[Open the showcase](showcase/README.md)** to see all 37 components in use and set the finish, without leaving GitHub.

Pre-release. Not on npm yet. The site is at [briar.vercel.app](https://briar.vercel.app).

## Run

```sh
bun install
bun run dev
```

| Path | What |
| --- | --- |
| `packages/briar` | The library (`@briar-ui/react`, provisional name) |
| `site` | The documentation site, built from the library |
| `showcase` | The same docs as pages of this repository, with every component recorded |
| `design` | The reasoning: brief, research, principles, system, motion, decisions |

## Checks

```sh
bun run check   # typecheck, both lints, the build, then the tests
```

The root, `packages/briar`, and `site` each define more scripts in their `package.json`. The two lints fail on layout-shifting state rules and on text under 4.5:1 contrast. The tests need Chrome, and skip what they cannot run without it.

## Deploy

A push to `main` publishes the site, and any other branch gets a preview. For a host of your own, `site` is the Vercel root directory. Set `SITE_URL` to build canonical links for another host, and `SECURITY_CONTACT` to publish `/.well-known/security.txt`.

## Credits

Behaviour and accessibility come from Base UI, MIT. Default icons are IconMCP, MIT. The site is set in Allo by Josh Puckett, SIL OFL 1.1. The component reference is Base UI's own, read from the installed package.

## License

[MIT](LICENSE)

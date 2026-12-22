<img src="site/public/brand/briar-mark.svg" alt="Briar" width="64">

# Briar

Base UI, lightly finished. The same components, parts, and props as [Base UI](https://base-ui.com) 1.9.0, with a visual layer built only from conventions that have already lasted.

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
| `design` | The reasoning: brief, research, principles, system, motion, decisions |

## Checks

```sh
bun run check   # typecheck, both lints, the build, then the tests
```

The root, `packages/briar`, and `site` each define more scripts in their `package.json`. The two lints fail on layout-shifting state rules and on text under 4.5:1 contrast. The tests need Chrome, and skip what they cannot run without it.

## Deploy

`npx vercel deploy --prod` from the repository root, with `site` as the Vercel root directory. Set `SITE_URL` to build canonical links for another host, and `SECURITY_CONTACT` to publish `/.well-known/security.txt`.

## Credits

Behaviour and accessibility come from Base UI, MIT. Default icons are IconMCP, MIT. The site is set in Allo by Josh Puckett, SIL OFL 1.1. The component reference is Base UI's own, read from the installed package.

## License

[MIT](LICENSE)

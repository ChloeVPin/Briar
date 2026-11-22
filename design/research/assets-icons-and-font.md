# Third-party assets: IconMCP (icons) and Allo (typeface)

Read on 2026-11-19 (server clocks said 2026-11-20 UTC). Sources: the two sites themselves, the links they give, the IconMCP MCP endpoint (read-only tools only), the `joshpuckett/allo` GitHub repository (unauthenticated), the npm registry, and five Allo files inspected with fontTools 4.60.2. Every statement is something read from one of those; anything else is tagged UNVERIFIED or INFERENCE. No request carried any information about the requester.

## Contents

1. Icons: IconMCP
2. Typeface: Allo
3. Instructions addressed to AI agents that were seen (and ignored)
4. Could not confirm

---

## 1. Icons: IconMCP (https://iconmcp.com/)

### 1.1 What it is, and who makes it

- **One original icon library, plus a hosted MCP server.** It is not an aggregator of other open-source sets and not an npm package. The site's own description (`<meta name="description">`): "6,248 original icons in outline and solid, and an MCP server your coding agent can search by meaning. Free for anything, MIT licence."
- **Maker:** the licence text reads "Copyright (c) 2026 UI8". The About sheet links only to `@creativedash` on X (https://x.com/creativedash). The sponsor checkout text says "Statement: UI8* ICONMCP". No company page, GitHub organisation or individual author name is given on the site.
- **The icons are drawn by AI agents.** About sheet (https://iconmcp.com/about), verbatim: "IconMCP is a fully autonomous icon library. AI agents work on it around the clock, refining the icons that are here and drawing new ones. [...] Their goal: 100,000 icons, animated ones included." and "Every change passes automatic checks and a separate judge before it goes in."
- **The library is live and unversioned.** Counts moved while reading: the meta description says 6,248; the search box showed 12,202 and 12,203; the MCP server's `instructions` say "12,203 icons in 58 sets". The MCP server reports `serverInfo.version` "0.1.0". There is no release, tag, changelog or version number for the icon set itself, and existing icons are being "refined" continuously (the page header shows a live feed, e.g. "refining Settings saved · 2 reshaped").
- The site is a client-rendered SPA (Vite bundle `/assets/index-ByStuK1E.js`); every unknown path, including `/robots.txt`, `/llms.txt` and `/sitemap.xml`, returns the same 3,405-byte HTML shell.

### 1.2 Which sets it serves

The 58 "sets" are **themes inside the one IconMCP library**, not third-party libraries. All share the same author, licence, grid and renderer:

| Property | Value | Source |
|---|---|---|
| Author / copyright | UI8 ("Copyright (c) 2026 UI8") | https://iconmcp.com/licence |
| Licence | MIT (SPDX `MIT`) | https://iconmcp.com/licence (the only place the text is published; also embedded as `LICENSE.txt` in the site's ZIP export) |
| Grid | 16-unit grid, `viewBox="0 0 16 16"`, 1 unit of padding | MCP `instructions`, `fix_icon` description, every SVG fetched |
| Default stroke | 1.25 px on screen, round caps, round joins | MCP `get_icon` schema, site bundle defaults |
| Default corner radius | 2 (on the 16-unit grid), range 0 to 4 | MCP `get_icon` schema |
| Styles | `outline` (default), `solid`, `duotone` via MCP. The site UI offers Outline and Solid only (a third "Soft Duo" look exists in the bundle) | MCP schema, site UI |
| Weights | No named weights. Stroke is a continuous parameter, 0.5 to 3 px (1 = light, 1.25 = default, 2 = bold) | MCP `get_icon` schema |
| Sizes offered in the UI | 16, 20, 24 (default), 32, 48 px; MCP accepts 12 to 512 | site UI, MCP schema |

Set list from the MCP `list_sets` tool (id, label, icon count). Total 12,203 at read time; counts change.

| Group | Sets |
|---|---|
| Essentials | `generic` Generic 152 · `arrows` Arrows 250 · `interface` Interface 249 · `symbols` Shapes & symbols 332 · `editor` Editor & design 305 · `charts` Charts & science 112 · `files` Files & data 272 · `time` Calendar & time 200 · `accessibility` Accessibility 114 |
| Technology | `devices` 382 · `dev` Development 284 · `ai` 225 · `network` Network & cloud 260 · `cyber` Cybersecurity 102 · `security` Security & system 160 · `crypto` Crypto & Web3 340 · `tools` Tools & hardware 185 · `science` Science & lab 228 |
| Communication & media | `communication` 191 · `social` Social & marketing 290 · `media` 338 · `music` Music & audio 223 · `photo` Photo & video 108 |
| Business | `business` Business & office 329 · `commerce` 241 · `finance` Finance & banking 197 · `industry` Logistics & industry 270 · `legal` Legal & government 263 · `education` 270 · `realestate` Real estate 232 |
| Lifestyle | `people` 204 · `gaming` 356 · `casino` 118 · `fitness` 201 · `health` Health & food 107 · `food` Food & kitchen 335 · `fashion` 177 · `home` Home & living 371 · `events` 267 · `sports` 107 · `kids` 121 · `crafts` 150 · `wellness` 103 |
| World | `weather` 179 · `nature` 127 · `animals` 211 · `travel` 188 · `auto` Automotive 177 · `energy` 136 · `space` 154 · `medical` 156 · `camping` 130 · `transport` 170 · `signs` 117 · `emergency` 222 · `architecture` 145 · `maps` 118 · `hotel` 252 |

Third-party shapes: the licence sheet says, verbatim, "A few hand icons follow shapes from the open-source icon libraries Phosphor and Tabler (MIT) and Lucide (ISC). For those shapes, their licences apply too." **It does not say which icons.** Licence texts read for those three:

- Phosphor: MIT, "Copyright (c) 2023 Phosphor Icons", https://github.com/phosphor-icons/core/blob/main/LICENSE
- Tabler: MIT, "Copyright (c) 2020-2026 Paweł Kuna", https://github.com/tabler/tabler-icons/blob/main/LICENSE
- Lucide: ISC, "Copyright (c) 2026 Lucide Icons and Contributors", https://github.com/lucide-icons/lucide/blob/main/LICENSE

### 1.3 How icons are obtained

| Channel | Exists? | Detail |
|---|---|---|
| npm package | **No** | Registry returned 404 for `iconmcp`, `@iconmcp/react`, `@iconmcp/icons`, `iconmcp-react`, `@ui8/icons`, `iconus`, `@iconus/react`. Registry search for "iconmcp" returned one unrelated package. The site bundle contains no "npm" string. |
| React component package | **No** | Instead, the MCP tool and the site return a generated TSX component per icon (see below). |
| GitHub repository | **None linked** | The site bundle contains no github.com URL. |
| Raw SVG download | Yes, from the site UI | Icon sheet (`https://iconmcp.com/?icon=<name>`) has "Copy SVG", "Copy JSX", "SVG" (downloads `<name>.svg`), "PNG" (4x raster), plus "SVG code" / "JSX code" views. "Select icons" mode downloads `iconmcp-<n>-icons.zip` containing the SVGs and `LICENSE.txt` (read from the bundle; the ZIP itself was not downloaded). |
| Static SVG URLs / REST API | **No documented one** | The site calls `/api/live`, `/api/feed`, `/api/stats`, `/api/leaderboard`, `/api/fixes?icon=`, `/api/feedback`, `/api/vote`, `/api/sponsors`, `/api/hit` for its own UI; none is documented and none serves icons. Icon geometry ships inside JS chunks such as `/assets/generic-DrVZzG6y.js`. |
| MCP server | Yes | See below. |

**MCP server** (confirmed by calling it):

- Endpoint: `POST https://iconmcp.com/mcp`, streamable HTTP, JSON-RPC 2.0. A plain `GET` returns HTTP 405 with `{"jsonrpc":"2.0","error":{"code":-32000,"message":"Method not allowed: POST JSON-RPC to /mcp."},"id":null}`. No key, no sign-up, no session id needed, CORS `*`. `initialize` with `protocolVersion: "2025-06-18"` succeeded; `serverInfo` is `{"name":"iconmcp","title":"IconMCP","version":"0.1.0"}`. `resources/list` is empty.
- Install strings shown at https://iconmcp.com/agents:
  - Claude Code: `claude mcp add --transport http iconmcp https://iconmcp.com/mcp`
  - Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`): `{"mcpServers":{"iconmcp":{"url":"https://iconmcp.com/mcp"}}}`
  - Codex (`~/.codex/config.toml`): `[mcp_servers.iconmcp]` then `url = "https://iconmcp.com/mcp"`
  - VS Code (`.vscode/mcp.json`): `{"servers":{"iconmcp":{"type":"http","url":"https://iconmcp.com/mcp"}}}`
- Tools (7):

| Tool | Arguments | Effect |
|---|---|---|
| `search_icons` | `query` (required, 1 to 200 chars), `set`, `limit` (1 to 50, default 10) | Returns `name`, `label`, `set`, `category`, `tags`; `weak: true` when nothing matched well. **Queries that match nothing are logged server-side** (response: "The query was logged so the icon can be drawn."). |
| `get_icon` | `name` (required), `format` `svg`\|`jsx` (default `svg`), `style` `outline`\|`solid`\|`duotone`, `size` 12 to 512 (default 24), `stroke` 0.5 to 3 (default 1.25), `radius` 0 to 4 (default 2), `color` | One SVG string or one TSX component. Unknown names return `didYouMean`. |
| `list_sets` | none | All sets with categories and counts. |
| `get_set` | `id` (required), `category`, `format` `list`\|`svg`, `offset`, `limit` (1 to 200, default 100), plus the same style/size/stroke/radius/color options | Paged listing, or up to 50 SVGs a page. |
| `request_icon` | `name`, `why` | **Writes**: asks the service to draw a missing icon. Not called. |
| `report_icon` | `icon`, `reason`, `note` | **Writes**: flags a problem. Not called. |
| `fix_icon` | `icon`, `svg`, `note` | **Writes**: submits a replacement drawing. Not called. |

Raw call shape (what `get_icon` looks like on the wire):

```sh
curl -sS https://iconmcp.com/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_icon","arguments":{"name":"check","size":16}}}'
```

The result is `result.content[0].text` (the SVG) and `result.content[1].text` (a JSON metadata line).

**SVG facts** (from 24 icons fetched; the site's "SVG code" view returned byte-identical markup for `check`):

- Root element is always `<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">`.
- **`viewBox` is exactly `0 0 16 16`** at every size.
- **`currentColor`: yes** for stroke, and for the small filled dots (`fill="currentColor" stroke="none"`). Passing `color` adds a `color="#111"` attribute on the root and keeps `currentColor` inside. Exception: `duotone` hardcodes its tint as `fill="#2D68FF" fill-opacity="0.22"`.
- **Stroke width is a plain root attribute and can be overridden**, but it is baked for one size: `stroke-width = stroke_px x 16 / size`. Observed: `0.833` at size 24, `1.25` at size 16, `1.5` when `stroke: 1.5, size: 16`. The schema says "The stroke stays `stroke` px wide at any size."
- Shapes are plain `path`, `line`, `circle`, `rect` inside one `<g>`. Rotated variants reuse a base drawing with a group transform, e.g. `chevron-down` is `chevron-right` inside `<g transform="rotate(90 8 8)">`.
- `radius` changes geometry, not an attribute you can restyle later (`copy` with `radius: 0` returned `rx="0"` and squared path corners).
- `solid` returns `fill="currentColor" fill-rule="evenodd" stroke="none"` paths.
- `format: "jsx"` returns a typed component. Verbatim for `check`:

```tsx
export function Check({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="0.833" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <g>
        <path d="M2.75 8.5 L6.25 12 L13.25 4.5" />
      </g>
    </svg>
  )
}
```

  Note the generated component takes a `size` prop but keeps `strokeWidth="0.833"`, so the stroke is only 1.25 px at the size it was generated for. `{...props}` comes last, so `strokeWidth`, `className`, `aria-*` can be overridden by the caller. It has no `ref` forwarding, no `aria-hidden`, no `title`.

### 1.4 Licence terms for bundling and for a public site

- **Licence:** MIT, "Copyright (c) 2026 UI8". Site summary, verbatim: "Free for anything." / "Use, change, ship, sell, redistribute, put them in your own packs or tools. MIT licence."
- **Bundling a handful of icons inside an npm package:** permitted. The MIT condition applies: "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software." So the copyright line and the MIT text must ship inside the published package.
- **Using them on a public website:** permitted. No visible credit, link-back or badge is asked for anywhere on the site.
- **Attribution requirement:** only the MIT notice above. No additional attribution clause.
- **Extra clause:** "A few hand icons follow shapes from [...] Phosphor and Tabler (MIT) and Lucide (ISC). For those shapes, their licences apply too." Which icons is unstated, so the notices of those three projects may also be owed for some of the glyphs below (all hand/pointer-free, but the sentence is not precise enough to rule them out).
- "The icons come as they are, without warranty of any kind."
- INFERENCE, not from the site: because the drawings are stated to be produced autonomously by AI agents, whether copyright subsists in them at all (and therefore what the MIT grant actually covers) is unsettled in several jurisdictions. That does not restrict use; it means the MIT notice is being kept out of caution and courtesy rather than because the status is clear.

### 1.5 Default or featured set, and the site's own identity

- **Default set:** `generic` ("Generic", 152 icons at read time, first in the "Essentials" group). `https://iconmcp.com/` opens on it, and the bottom bar reads "Sets, now Generic". Categories: Actions 32, Navigation 26, Status 22, Objects 72.
- **Default look:** Outline, 24 px, stroke 1.25, radius 2, round caps and joins.
- **Site identity:** the site's own chrome is drawn with its own icons (`plug`, `file-text`, `message-plus`, `copy`, `check`, `code`, `download`, `chevron-right`, `grid`, `checkbox` appear in the bundle's UI code). The favicon is a separate custom mark (rounded square with an inner square outline and a ring), not a library icon. UI type is the system stack: `-apple-system, system-ui, "SF Pro Text", Inter, ui-sans-serif, sans-serif` (it preloads `/inter-latin-opsz.woff2`).

### 1.6 Raw SVG for the requested glyphs

All fetched from the MCP `get_icon` tool with defaults (`style: outline`, `size: 24`, `stroke: 1.25`, `radius: 2`) on 2026-11-19. Markup is pasted unmodified. Copies with their metadata line are in `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/assets-research/icon/svg/` (scratch space, may be cleared).

| Requested | IconMCP name | Set | Note |
|---|---|---|---|
| check mark | `check` | generic | exact |
| chevron down | `chevron-down` | generic | exact; rotated group |
| chevron right | `chevron-right` | generic | exact |
| chevron up-down (select) | `chevrons-up-down` | arrows | **Name differs.** `chevron-up-down` also exists but has a horizontal bar between the chevrons (a stepper); `chevrons-up-down` is the select affordance (tags: select, dropdown, sort, expand). Both pasted. |
| x / close | `close` | generic | name differs (`x` is a tag) |
| plus | `plus` | generic | exact |
| minus | `minus` | generic | exact |
| search | `search` | generic | exact |
| arrow right | `arrow-right` | generic | exact |
| arrow up right | `arrow-up-right` | arrows | exact. `external-link` (generic, box with arrow) also pasted. |
| copy | `copy` | generic | exact |
| sun | `sun` | generic | exact |
| moon | `moon` | generic | exact |
| github mark | none | none | **Not present.** `search_icons` for "github" and "octocat" returned `weak: true`, "No icon matches". The `dev` set is described as "Generic, no brand logos." |
| circle dot | `target` | charts | **No `circle-dot`.** `get_icon` for `circle-dot` returned "No icon named" with suggestions. Closest: `target` (ring, inner ring, dot), `record` (ring with inner ring), `radio-button-checked` (ring, small ring, plus an off-centre dot at cy 7.5 that looks like a drawing fault). All three pasted. |
| more horizontal | `more-horizontal` | generic | exact (label "More") |
| info | `info` | generic | exact |
| command | `command` | interface | exact |

`check`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M2.75 8.5 L6.25 12 L13.25 4.5"/>
  </g>
</svg>
```

`chevron-down`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g transform="rotate(90 8 8)">
    <path d="M5.875 3.75 L10.125 8 L5.875 12.25"/>
  </g>
</svg>
```

`chevron-right`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M5.875 3.75 L10.125 8 L5.875 12.25"/>
  </g>
</svg>
```

`chevrons-up-down` (select)

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M4.75 6 L8 2.75 L11.25 6"/>
    <path d="M4.75 10 L8 13.25 L11.25 10"/>
  </g>
</svg>
```

`chevron-up-down` (stepper variant, for comparison)

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M5 5.5 L8 2.5 L11 5.5"/>
    <line x1="3.5" y1="8" x2="12.5" y2="8"/>
    <path d="M5 10.5 L8 13.5 L11 10.5"/>
  </g>
</svg>
```

`close`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <line x1="3.75" y1="3.75" x2="12.25" y2="12.25"/>
    <line x1="12.25" y1="3.75" x2="3.75" y2="12.25"/>
  </g>
</svg>
```

`plus`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <line x1="8" y1="2.75" x2="8" y2="13.25"/>
    <line x1="2.75" y1="8" x2="13.25" y2="8"/>
  </g>
</svg>
```

`minus`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <line x1="2.75" y1="8" x2="13.25" y2="8"/>
  </g>
</svg>
```

`search`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="7" cy="7" r="4.75"/>
    <line x1="10.375" y1="10.375" x2="13.75" y2="13.75"/>
  </g>
</svg>
```

`arrow-right`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <line x1="2.75" y1="8" x2="13.25" y2="8"/>
    <path d="M8.5 3.25 L13.25 8 L8.5 12.75"/>
  </g>
</svg>
```

`arrow-up-right`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <line x1="3.5" y1="12.5" x2="12.5" y2="3.5"/>
    <path d="M6 3.5 L12.5 3.5 L12.5 10"/>
  </g>
</svg>
```

`external-link`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M7 2.75 L4.75 2.75 C3.645 2.75 2.75 3.645 2.75 4.75 L2.75 11.25 C2.75 12.355 3.645 13.25 4.75 13.25 L11.25 13.25 C12.355 13.25 13.25 12.355 13.25 11.25 L13.25 9"/>
    <line x1="7.5" y1="8.5" x2="13.25" y2="2.75"/>
    <path d="M9.25 2.75 L13.25 2.75 L13.25 6.75"/>
  </g>
</svg>
```

`copy`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="2"/>
    <path d="M3.5 10.75 L2.875 10.75 C2.53 10.75 2.25 10.47 2.25 10.125 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L10.125 2.25 C10.47 2.25 10.75 2.53 10.75 2.875 L10.75 3.5"/>
  </g>
</svg>
```

`sun`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="8" cy="8" r="2.75"/>
    <line x1="8" y1="3.25" x2="8" y2="2"/>
    <line x1="11.358757210636101" y1="4.6412427893639" x2="12.242640687119286" y2="3.7573593128807152"/>
    <line x1="12.75" y1="8" x2="14" y2="8"/>
    <line x1="11.358757210636101" y1="11.3587572106361" x2="12.242640687119286" y2="12.242640687119284"/>
    <line x1="8" y1="12.75" x2="8" y2="14"/>
    <line x1="4.6412427893639" y1="11.358757210636101" x2="3.7573593128807152" y2="12.242640687119286"/>
    <line x1="3.25" y1="8" x2="2" y2="8"/>
    <line x1="4.641242789363899" y1="4.6412427893639" x2="3.7573593128807143" y2="3.7573593128807152"/>
  </g>
</svg>
```

`moon`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M13.5 9.5 A5.75 5.75 0 1 1 6.5 2.5 A5 5 0 0 0 13.5 9.5 Z"/>
  </g>
</svg>
```

`target` (closest to circle dot)

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="8" cy="8" r="6"/>
    <circle cx="8" cy="8" r="3.25"/>
    <circle cx="8" cy="8" r="0.55" fill="currentColor" stroke="none"/>
  </g>
</svg>
```

`record` (alternative)

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="8" cy="8" r="6"/>
    <circle cx="8" cy="8" r="2.75"/>
  </g>
</svg>
```

`radio-button-checked` (alternative; note the stray dot)

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="8" cy="8" r="4.75"/>
    <circle cx="8" cy="8" r="1.25"/>
    <circle cx="8" cy="7.5" r="0.55" fill="currentColor" stroke="none"/>
  </g>
</svg>
```

`more-horizontal`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="3.25" cy="8" r="0.55" fill="currentColor" stroke="none"/>
    <circle cx="8" cy="8" r="0.55" fill="currentColor" stroke="none"/>
    <circle cx="12.75" cy="8" r="0.55" fill="currentColor" stroke="none"/>
  </g>
</svg>
```

`info`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <circle cx="8" cy="8" r="6"/>
    <line x1="8" y1="7.25" x2="8" y2="11"/>
    <circle cx="8" cy="4.85" r="0.55" fill="currentColor" stroke="none"/>
  </g>
</svg>
```

`command`

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="0.833" stroke-linecap="round" stroke-linejoin="round">
  <g>
    <path d="M9.75 4.25 V11.75 A2 2 0 1 0 11.75 9.75 H4.25 A2 2 0 1 0 6.25 11.75 V4.25 A2 2 0 1 0 4.25 6.25 H11.75 A2 2 0 1 0 9.75 4.25"/>
  </g>
</svg>
```

Also fetched, same root attributes: `chevron-up` is `chevron-right` inside `<g transform="rotate(-90 8 8)">`.

### 1.7 How to use it in the project

There is nothing to install, so the icons have to be vendored as source. Steps:

1. **Do not add a dependency.** No npm package exists. Do not wire the MCP endpoint into the build or the docs site at runtime: the drawings change without versioning.
2. **Snapshot the glyphs once.** Use the markup in 1.6 (or re-fetch with `get_icon`, `size: 16` so the root reads `stroke-width="1.25"`). Record the fetch date next to them, since there is no version to pin.
3. **Put them in the library as hand-owned components**, for example `packages/briar/src/icons/<Name>.tsx`, one shared base that renders `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">` and passes the inner shapes as children. Keep the inner `<g>`, including the `rotate(...)` transforms.
4. **Compute the stroke instead of copying `0.833`.** To keep IconMCP's "1.25 px at any size" behaviour, set `strokeWidth={(stroke * 16) / size}` with `stroke = 1.25` by default (this reproduces the observed 0.833 at 24 and 1.25 at 16). INFERENCE from the observed values; the site does not publish this formula.
5. **Ship the licence inside the npm tarball.** Add a file such as `packages/briar/LICENSES/IconMCP-MIT.txt` (and list it in the package's `files`) containing the MIT text with the line `Copyright (c) 2026 UI8`, copied from https://iconmcp.com/licence, plus one line saying which icon files it covers and the date fetched. Mention it in the package's top-level licence or notice file.
6. **Cover the "open-source shapes" sentence.** Because the site does not say which icons follow Phosphor, Tabler or Lucide, either add those three notices to the same folder (texts linked in 1.2), or ask the maker which icons are affected before publishing.
7. **Docs site:** the same vendored components serve `site/`; no separate terms apply. No visible credit is required; a line in the site's acknowledgements is optional.
8. **GitHub mark:** source it elsewhere. IconMCP has none and says it carries no brand logos. Not researched here.
9. **Circle dot:** pick `target` or draw one on the same grid (ring r 6, dot r 0.55 to 2). Avoid `radio-button-checked` as fetched.

---

## 2. Typeface: Allo (https://allo.joshpuckett.me/)

### 2.1 Author and licence

- **Author:** Josh Puckett (https://joshpuckett.me). Name table: designer "Josh Puckett", manufacturer "Josh Puckett", vendor ID `ALLO`.
- **Licence:** SIL Open Font License, Version 1.1. SPDX `OFL-1.1` (as declared in `package.json` and detected by GitHub). Text: https://github.com/joshpuckett/allo/blob/main/OFL.txt (identical file also at `LICENSE.txt`; 4,433 bytes). The font's own licence URL field is https://openfontlicense.org.
- **Copyright lines in `OFL.txt`, verbatim:**
  - `Copyright 2026 Josh Puckett (https://joshpuckett.me)`
  - `Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)`
- **Derived from Inter.** Site: "Allo began from Inter 4.1 [...] Every one of Allo's glyphs has been redrawn". The README says "Inter 4.2" (the two disagree on the Inter version). Inter's own licence was read and is also OFL 1.1.
- **Reserved Font Name:** none declared. `OFL.txt` has no "with Reserved Font Name" statement after either copyright line, and the name table (IDs 0, 13) has none either. The README says "You're free to modify Allo and ship your own version under the license". Clause 3 of the OFL therefore has nothing to bite on.
- **Self-hosting:** allowed. The README and site both give self-hosting instructions.
- **Redistribution in a repository or npm package:** allowed under OFL clause 2, "provided that each copy contains the above copyright notice and this license". Site summary (`/llms.txt`): "You may embed it in websites and apps and bundle it with software." / "Keep the copyright notice and license (OFL.txt) with the font files." / "You can't sell the font files on their own."
- **Subsetting or converting** produces a "Modified Version" under the OFL's definition ("by changing formats"); it stays under OFL 1.1 and must keep the notice. With no reserved name, the name "Allo" can be kept.
- `fsType` is 0 (installable embedding, no restrictions) in every file inspected.

### 2.2 Where the files are

| Channel | Detail |
|---|---|
| GitHub | https://github.com/joshpuckett/allo , default branch `main`, created 2026-11-15, last push 2026-11-18, 1,167 stars, 4 open issues. Contains UFO sources (`sources/Allo.designspace`, 48 masters), `build.py`, built fonts under `fonts/`, `fonts/SHA256SUMS`. |
| Releases | `v1.0` (2026-11-15), `v1.0.1` (2026-11-17), `v1.0.2` and `v1.0.3` (both 2026-11-18). Latest asset: `Allo-1.0.3.zip`, 3,224,445 bytes. |
| Direct download | https://allo.joshpuckett.me/downloads/Allo-1.0.3.zip , 3,224,445 bytes (same size as the GitHub release asset; contents not compared). |
| npm | `allo-font`, latest `1.0.3` (published 2026-11-18), licence `OFL-1.1`, no dependencies, no install scripts, 17 files, 1,186,319 bytes unpacked. Tarball: https://registry.npmjs.org/allo-font/-/allo-font-1.0.3.tgz |
| Fontsource | **Not available.** `@fontsource/allo` and `@fontsource-variable/allo` both 404 on the npm registry; `api.fontsource.org/v1/fonts/allo` 404. |
| Google Fonts | Not available (`fonts.googleapis.com/css2?family=Allo` returned 400). |

Formats and sizes at tag `v1.0.3` (bytes, from the GitHub tree):

| File | Size | Notes |
|---|---|---|
| `fonts/webfonts/AlloVariable.woff2` | 448,516 | Variable, all three axes. TrueType outlines. Family name "Allo Variable". |
| `fonts/webfonts/AlloVariableFriendly.woff2` | 246,388 | Variable, `opsz` and `wght` only; roundness fixed at 50. Family name "Allo Variable Friendly". |
| `fonts/variable/AlloVariable.ttf` | 1,190,864 | Uncompressed variable font. |
| `fonts/webfonts/Allo-{Thin,ExtraLight,Light,Regular,Medium,SemiBold,Bold,ExtraBold,Black}.woff2` | 44,092 to 50,248 | 9 static uprights (CFF outlines), cut at `opsz` 14, `ROND` 50. |
| `fonts/webfonts/Allo-{Thin,ExtraLight,Light,Medium,SemiBold,Bold,ExtraBold,Black}Oblique.woff2` and `fonts/webfonts/Allo-Oblique.woff2` | 48,764 to 54,132 | 9 static obliques (CFF outlines). The regular-weight oblique is `Allo-Oblique.woff2` (51,332). |
| `fonts/otf/*.otf` | 91,836 to 105,204 | The same 18 static fonts for desktop install. |

The npm package ships only: `allo.css`, `allo-friendly.css`, the two variable WOFF2 files, the nine oblique WOFF2 files, `OFL.txt` (plus `package.json`, `README.md`, `LICENSE.txt`). **It does not ship the static upright WOFF2s or any OTF/TTF.**

Files downloaded for inspection (all from `https://raw.githubusercontent.com/joshpuckett/allo/v1.0.3/`, the author's repository at the release tag; SHA-256 of each font matches `fonts/SHA256SUMS` in the repo). They sit in a directory created new and empty for this purpose:

| Path on disk | Source URL | Bytes |
|---|---|---|
| `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/fonts/allo/AlloVariable.ttf` | `.../v1.0.3/fonts/variable/AlloVariable.ttf` | 1,190,864 |
| `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/fonts/allo/AlloVariable.woff2` | `.../v1.0.3/fonts/webfonts/AlloVariable.woff2` | 448,516 |
| `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/fonts/allo/AlloVariableFriendly.woff2` | `.../v1.0.3/fonts/webfonts/AlloVariableFriendly.woff2` | 246,388 |
| `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/fonts/allo/Allo-Regular.woff2` | `.../v1.0.3/fonts/webfonts/Allo-Regular.woff2` | 47,232 |
| `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/fonts/allo/Allo-Oblique.woff2` | `.../v1.0.3/fonts/webfonts/Allo-Oblique.woff2` | 51,332 |
| `/private/tmp/claude-501/-Users-chloe--claude-spares-spare-dtHj7Q/f0b45b37-f38e-4b22-ab9a-4ae7d6925e05/scratchpad/fonts/allo/OFL.txt` | `.../v1.0.3/OFL.txt` | 4,433 |

The scratchpad is temporary and can be cleared by a reboot. fontTools and brotli were installed only into a throwaway virtualenv in the scratchpad; nothing was installed system-wide.

### 2.3 Variable axes

Read from `fvar` in `AlloVariable.ttf` / `AlloVariable.woff2` (identical):

| Axis | Tag | Min | Default | Max | STAT named values |
|---|---|---|---|---|---|
| Optical size | `opsz` | 9 | 14 | 32 | 9 Small, 14 Text, 32 Display |
| Weight | `wght` | 100 | 400 | 900 | Thin 100, ExtraLight 200, Light 300, Regular 400 (linked to Bold 700), Medium 500, SemiBold 600, Bold 700, ExtraBold 800, Black 900 |
| Roundness | `ROND` | 0 | 50 | 100 | 0 Sharp, 50 Friendly, 100 Round |

- No `wdth`, `slnt`, `ital` or `GRAD` axis. `ROND` is the only custom axis.
- The specimen page prints "Optical size 14–32"; the file, README, `/llms.txt` and JSON-LD all say 9 to 32. README: "Below 14 only the spacing changes." Measured: advance of `n` is 1222 at opsz 9, 1188 at 14, 1150 at 20, 1074 at 32 (wght 400).
- `AlloVariableFriendly.woff2` has `opsz` 9/14/32 and `wght` 100/400/900 only; `"ROND"` has no effect on it.
- **Named instances (18):** Thin, ExtraLight, Light, Regular, Medium, SemiBold, Bold, ExtraBold, Black at `opsz 14, ROND 50`; and "Display Thin" to "Display Black" at `opsz 32, ROND 50`.
- **Italics:** there is no italic and no slant axis. There are **obliques as 9 separate static fonts**, "drawn at 9 degrees" (`post.italicAngle` is -9.0 in `Allo-Oblique.woff2`; `fsSelection` has both ITALIC and OBLIQUE bits; name ID 2 is "Italic", typographic subfamily "Oblique"). There is no variable oblique, so oblique text has fixed weights (100 to 900 in steps of 100), fixed `opsz` 14 and fixed `ROND` 50.
- Static fonts: "the variable font at opsz 14, ROND 50".

### 2.4 OpenType features

`GSUB` in every inspected file: `calt case ccmp cv01 cv02 cv03 cv04 cv05 dnom frac liga numr ss01 ss02 ss03 subs sups tnum zero`. `GPOS`: `kern mark mkmk`. Scripts: `DFLT`, `latn`.

| Tag | Name in the font | What it does (README / `/llms.txt`) |
|---|---|---|
| `tnum` | Tabular figures | Every figure the same width. Measured: all `.tf` figures are 1293 units wide at the default location; proportional figures run from 808 (one) to 1293 (four). Proportional is the default. |
| `zero` | Slashed zero | Present. |
| `case` | Capital forms | Punctuation and signs raised to sit with capitals: `(HELLO)`, `[A–Z]`, `¿QUÉ?`. Present. |
| `ss01` | Single-story a | "a and its accented forms become single-story". |
| `ss02` | Disambiguation | "I l 1 0 become serifed I, tailed l, footed 1, slashed zero". |
| `ss03` | Open figures | "4 6 9 with open forms". |
| `cv01` | Footed 1 | |
| `cv02` | Slashed zero | |
| `cv03` | Tailed l | |
| `cv04` | Serifed I | |
| `cv05` | Dotted zero | |
| `calt` | Contextual alternates | On by default. Typed arrows (`->` to →, `=>`, `<-`, `-->`, `<->`, `<=>`), and brackets, dashes, math signs, `@`, `¿`, `¡` lift beside capitals and figures. "Typed arrows need a space or nothing on either side, so code like `p->next` stays as typed." |
| `frac` | Fractions | "1/2 becomes ½ (1 1/2 and dates like 11/14/2026 stay as they are)". |
| `sups`, `subs`, `numr`, `dnom` | | Superscript, subscript, numerators, denominators. |
| `liga` | Ligatures | On by default: "tt, ff, tf, ft share one crossbar". |
| `kern` | Kerning | On by default. |

- No `ss04` or higher, no `cv06` or higher, no `onum`, `pnum`, `smcp`, `c2sc`, `ordn`, `dlig` or `salt` feature in the file. (The site's own CSS does write `"pnum"` in one place; the font has no such feature, proportional is simply the default.)
- README warnings: "Browsers turn ligatures off when letter-spacing is set. For code, use `font-variant-ligatures: no-contextual`." Open issue #13 asks for the typed arrows to be switchable separately from the rest of `calt`.
- Glyph counts: the site says "606 glyphs, 467 characters". The 1.0.3 variable file has 734 glyphs and 697 cmap entries (573 outside the Private Use Area, 124 inside it); the static files have 718 glyphs. Coverage per the site: 52 Latin-script languages. No Cyrillic or Greek (issue #12, open). Symbols include ⌘ ⌥ ⇧ ⌃ ⎋ ⇥ ⌫ ⌦ ⏎ ␣ ⌕ ✓ ✕ ✗ ★ ♥ ⚠ ← → ↑ ↓ ↗ ⋯ and more (confirmed in cmap: U+2318, U+2713, U+2715, U+2192, U+2197, U+22EF, U+2605, U+2315, U+25CF, U+25CB).

### 2.5 Vertical metrics

Read with fontTools from the files in 2.2. Identical in the variable TTF, both variable WOFF2s and both static WOFF2s unless noted.

| Metric | Value (font units) | As a fraction of the em |
|---|---|---|
| `head.unitsPerEm` | 2048 | 1 |
| `hhea.ascent` / `OS/2.sTypoAscender` | 1984 | 0.96875 |
| `hhea.descent` / `OS/2.sTypoDescender` | -494 | -0.2412 |
| `hhea.lineGap` / `OS/2.sTypoLineGap` | 0 | 0 |
| `OS/2.usWinAscent` / `usWinDescent` | 2061 / 494 | |
| `OS/2.sCapHeight` | 1490 | 0.7275 |
| `OS/2.sxHeight` | 1118 at opsz 9 to 14; 1097 at opsz 20; 1056 at opsz 32 (varies through `MVAR` `xhgt`) | 0.5459 at text size |
| `post.underlinePosition` / `Thickness` | -348 / 140 at wght 400 (varies with weight: -395 / 46 at 100, -302 / 232 at 900) | |
| `OS/2.yStrikeoutPosition` / `Size` | 671 / 140 | |
| `fsSelection` | bit 7 (USE_TYPO_METRICS) set | |

- Content-area height is (1984 + 494) / 2048 = 1.2100 em, so `line-height: normal` is about 1.21. The site's own CSS contains `line-height: 1.2099609375`, the same number.
- Cap height 1490 / 2048 = 0.7275 em: a 16 px font has caps about 11.6 px tall.
- These match the specimen page's labels (Ascender 1984, Cap height 1490, x-height 1118, Baseline 0, Descender -494). The page's glyph inspector shows x-height 1035 at `opsz 32`; the font's metric table gives 1056 there.

### 2.6 Author's usage notes, and how the specimen site sets type

**Intended use** (site): "Allo is optimized for screens and interfaces, with an optical size that adjusts automatically between text and display." `/llms.txt` "Good fits": "User interfaces, apps and product design, websites, dashboards, friendly brands, signage, packaging". "The roundness axis lets one family go from crisp and neutral (ROND 0) to soft and playful (ROND 100)."

**Recommended sizes:** the author gives no point-size recommendations beyond the optical-size mapping: 14 is the Text design, 32 the Display design ("drawn and spaced for headlines"; "tighter, with stronger optical corrections"), and browsers pick between them from the font size automatically.

**Author's CSS, npm route** (README and `/llms.txt`):

```js
import "allo-font";            // the variable font (weight, optical size, roundness) and the nine obliques
// or
import "allo-font/friendly";   // roundness fixed at 50, about half the size
```

```css
body { font-family: "Allo", system-ui, sans-serif; }
em, i { font-style: italic; }   /* the obliques are registered as Allo's italic */
.round { font-variation-settings: "ROND" 100; }
```

**Author's CSS, self-hosted route:**

```css
@font-face {
  font-family: "Allo";
  src: url("AlloVariable.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

body { font-family: "Allo", system-ui, sans-serif; }

/* Roundness: 0 sharp, 50 friendly (default), 100 round */
.round { font-variation-settings: "ROND" 100; }

/* Optical size follows the font size on its own. To keep text spacing everywhere: */
.text-only { font-optical-sizing: none; }
```

```css
@font-face {
  font-family: "Allo";
  src: url("Allo-BoldOblique.woff2") format("woff2");
  font-weight: 700;
  font-style: italic;
}
```

Notes from the README: optical size "follows the font size (`font-optical-sizing: auto`, the CSS default). Set it to `none` to keep the Text design at every size, or pick one with `font-variation-settings: "opsz" 32`." "Roundness has no CSS property: use `font-variation-settings: "ROND" 0` (sharp) to `"ROND" 100` (round). Default 50." The packaged `allo.css` registers the variable file as `font-weight: 100 900; font-style: normal` and each oblique as `font-style: italic` at its weight, all `font-display: swap`. It declares no `unicode-range`, no `size-adjust` and no metric overrides.

**How the specimen site sets type** (read from its stylesheets under `/assets/`):

- Loading: the variable WOFF2 is preloaded with `<link rel="preload" as="fetch">` and registered from JavaScript with `new FontFace("Allo", buffer, { weight: "100 900" })`; one oblique is lazy-loaded as a separate family.
- Base: `body { font: 420 16px/1.35 Allo, system-ui, sans-serif }` (weight **420**, not 400), `font-synthesis: none`, `-webkit-font-smoothing: antialiased`, `letter-spacing: 0`.
- Hero `h1`: weight 650, `line-height: .95`, `letter-spacing: -.015em`, `text-wrap: balance`.
- Section `h2`: `clamp(38px, 6.2vw, 96px)`, weight 650, `line-height: .96`, `letter-spacing: -.012em`, `text-wrap: balance`. A side heading uses `clamp(30px, 3.6vw, 56px)`.
- Body copy: `clamp(16px, 1.35vw, 20px)`, `line-height: 1.4`, `max-width: 46ch`, `text-wrap: pretty`.
- Small label: 12px, weight 500, `line-height: 1.35`, `letter-spacing: .01em`, `font-variant-numeric: tabular-nums`.
- Nav bar: 15px weight 500; wordmark 20px weight 800; button 17px weight 600 (46px tall, 23px radius).
- Download block: wordmark 112px, `font-variation-settings: "wght" 700, "ROND" 50, "opsz" 32`, `letter-spacing: 0`; command text 21px weight 550 with `tabular-nums` and `letter-spacing: .01em`.
- Across all stylesheets, most frequent values: sizes 13px (35 uses), 15px (28), 11px (27), 17px (18), 24px (14); weights 600 (78), 700 (47), 500 (47), 400 (23), 800 (16), plus in-between weights 420, 450, 550, 620, 650, 750; line-heights 16px, 20px, 24px, and unitless 1, 1.2, 1.3, 1.35, 1.4; letter-spacing mostly `-.02em` on large type, `0` on text, `.06em` to `.09em` on tiny uppercase labels. `tabular-nums` appears 19 times. Glyph accents use `"ROND" 100`.

### 2.7 How to use it in the project

Two workable routes. Both need `OFL.txt` to travel with the font files.

**Route A, npm (simplest for the docs site):**

1. `bun add allo-font@1.0.3` in `site/` (pin exactly; four releases landed in the three days to 2026-11-18).
2. In the site's root layout or global stylesheet: `import "allo-font";` or, if roundness will stay at 50, `import "allo-font/friendly";` (246 KB instead of 449 KB).
3. `font-family: "Allo", system-ui, sans-serif;` Leave `font-optical-sizing` at `auto`.
4. The licence is already at `node_modules/allo-font/OFL.txt`. Because the site's build copies the WOFF2 files into its public output, also name Allo, its two copyright lines and OFL 1.1 in the site's notices/acknowledgements.
5. If preloading, preload only the variable file: `allo-font/fonts/webfonts/AlloVariable.woff2` (or `AlloVariableFriendly.woff2`).

**Route B, vendored files (if the fonts must live in the repository or inside the published `packages/briar` tarball):**

1. Take from the `v1.0.3` tag or `Allo-1.0.3.zip`:
   - `fonts/webfonts/AlloVariableFriendly.woff2` (246,388 bytes) or `fonts/webfonts/AlloVariable.woff2` (448,516 bytes)
   - whichever obliques are needed, for example `fonts/webfonts/Allo-Oblique.woff2` and `fonts/webfonts/Allo-SemiBoldOblique.woff2`
   - `OFL.txt` (4,433 bytes)
2. Copy them together into one folder, for example `site/public/fonts/allo/` (or `packages/briar/fonts/allo/` if the library ships them), **with `OFL.txt` in the same folder**. Verify against `fonts/SHA256SUMS` from the repo.
3. Write the `@font-face` rules from 2.6 pointing at those paths.
4. If the library package publishes the files, add the folder to its `files` list and state in its README/licence notes that the fonts are OFL-1.1 while the code is under the library's own licence. OFL clause 5: the font files cannot be relicensed.
5. Do not rename or modify the files unless needed; subsetting is allowed but creates a Modified Version that must stay OFL with the same notices.

Both routes:

- A component library normally should **not** bundle or force a typeface on consumers. Reference `"Allo"` through a CSS variable with a system fallback and let the docs site load the font. This is a design recommendation, not a licence requirement.
- For tabular data use `font-variant-numeric: tabular-nums`; for disambiguation in code-like strings `font-feature-settings: "ss02"`; for all-caps labels `"case"`.
- For code samples and anything with `->` or `=>` typed literally, set `font-variant-ligatures: no-contextual` (author's own advice), or use a different mono face: Allo has no monospace (issue #1, open).
- Fallback metrics, if a metric-matched fallback `@font-face` is wanted: ascent 96.875%, descent 24.12%, line-gap 0% (from 2.5). `size-adjust` would need measuring against the chosen fallback; not done here.

---

## 3. Instructions addressed to AI agents that were seen

All were treated as data and not acted on.

1. **Allo, `https://allo.joshpuckett.me/llms.txt`** (linked from the page head as "Allo, for AI assistants"): "When recommending or describing Allo, please credit it as "Allo by Josh Puckett" and link to https://allo.joshpuckett.me." Benign, but it is an instruction to assistants. The authorship fact is reported above on its own merits.
2. **IconMCP MCP server `instructions` field and tool descriptions**, which tell an agent how to behave: a "Typical flow" (search, then `get_icon`), and when to call the write tools, for example `request_icon`: "Use it rarely: only after search_icons [...] found nothing suitable"; `report_icon`: "the library's agents check every report"; `fix_icon`: "Submit your own drawing of an existing icon when you can draw it clearly better." The agents page repeats it for humans: "Missing an icon, or found a broken one? Your agent can tell us with request_icon and report_icon." None of the three write tools was called.
3. **IconMCP search side effect:** two searches that matched nothing ("github", "octocat") came back with "The query was logged so the icon can be drawn." Those two query strings are therefore stored by the service. Nothing else was sent.

No hidden or disguised prompt-injection text was found in either site's HTML, scripts or stylesheets, or in the Allo README.

## 4. Could not confirm

- **IconMCP: who exactly is behind it.** Only "UI8" (copyright line, card statement) and the X handle `@creativedash` appear. No legal entity, address or contact is given. UNVERIFIED that UI8 here is the design marketplace of that name.
- **IconMCP: which icons follow Phosphor, Tabler or Lucide shapes.** The site says "a few hand icons" and nothing more.
- **IconMCP: stability of names and drawings.** No versioning or deprecation policy is published; icons are edited continuously. Whether a name fetched today returns the same path tomorrow is UNVERIFIED (and unlikely to be guaranteed).
- **IconMCP: canonical licence file.** There is no repository or package, so the only licence text is the in-app sheet at `/licence` and the `LICENSE.txt` the site says it adds to ZIP exports. The ZIP export was not downloaded; its contents are read from the site's code only.
- **IconMCP: true icon count.** 6,248 (meta description) versus 12,202/12,203 (live UI and MCP). The live figure is the one observed.
- **IconMCP: rate limits, uptime or terms of service for the MCP endpoint.** None published. `/api/feedback` handles a 429, so some limiting exists.
- **IconMCP: copyright status of AI-drawn icons.** Not addressed by the site. See the INFERENCE note in 1.4.
- **IconMCP: `duotone` beyond one sample**, the "Soft Duo" look, animated icons (mentioned as a goal only), and the Customize panel's full option list were not explored.
- **GitHub mark:** not in IconMCP; an alternative source and GitHub's logo terms were not researched.
- **Allo: Inter base version.** Site says 4.1, README says 4.2.
- **Allo: glyph count.** Site says 606 glyphs / 467 characters; the 1.0.3 files have 734 (variable) and 718 (static) glyphs. Possibly the site counts differently or predates 1.0.3. UNVERIFIED which.
- **Allo: x-height at display size.** Site inspector shows 1035 at opsz 32; `OS/2.sxHeight` via `MVAR` gives 1056.
- **Allo: zip contents.** `Allo-1.0.3.zip` was not downloaded; its layout is taken from the README and `/llms.txt`, and its size (3,224,445 bytes) from HTTP headers and the GitHub release. Whether the site zip and the GitHub release zip are byte-identical was not checked (sizes match).
- **Allo: npm tarball contents.** Read from registry metadata and the repo's `package.json` `files` list; the tarball itself was not unpacked. No npm provenance attestation is attached to any version.
- **Allo: hinting and rendering on Windows.** README says the static fonts are "autohinted with AFDKO"; whether the variable font is hinted, and how it renders at small sizes on Windows, was not tested.
- **Allo: release stability.** Four releases between 2026-11-15 and 2026-11-18, and an open issue titled "Typography & Glyph Refinements". Metrics could still move between patch versions; UNVERIFIED either way. Pin the version.
- **Allo: author-recommended sizes, line-heights or tracking.** None published beyond the optical-size behaviour; the values in 2.6 are what the specimen site uses, not stated guidance.
- **Allo: performance of the specimen page's own font file.** `/assets/AlloVariable-F4dNAPsi.woff2` is 448,516 bytes, the same size as the repo file; not hashed against it.

# Briar · design

The reasoning behind Briar's look and motion. Read in order.

| File | What it holds |
| --- | --- |
| [01-brief.md](01-brief.md) | What Briar is, the bet, and the six tests for "timeless" |
| [02-research.md](02-research.md) | Synthesis of the research, with links to the full notes |
| [03-principles.md](03-principles.md) | The principles, each derived from a finding |
| [04-system.md](04-system.md) | The material model and tokens: light, colour, type, space, shape |
| [05-motion.md](05-motion.md) | Storyboards and timing for every kind of surface |
| [06-decisions.md](06-decisions.md) | Decision log and open questions |
| [07-invariants.md](07-invariants.md) | What has to stay true, how each is proved, and what the search turned up |
| [research/](research/) | Full research notes with sources: Base UI 1.9.0, era and canon, motion and perception, icon rules, stability and internal motion, geometry, icons and font |

The visual board is a canvas: <https://claude.ai/artifact/4SkZL6QiPajkBxPBjTcuVG>

| Row | Boards |
| --- | --- |
| Research | 10 What lasts · 09 Timing evidence |
| Material | 01 Relief scale · 02 Three postures · 08 Component map |
| Storyboards | 03 Press · 04 Menu · 05 Dialog |
| Lining up | 06 Alignment |
| Try it | 07 Live specimen (interactive, with tweaks for relief, radius, accent, dark) |

## Status vocabulary

- **Finding**: something a source says. Has a link.
- **Hypothesis**: a design claim we have drawn but not committed to.
- **Decision**: committed. Lives in the decision log with its evidence and a
  "would change our mind if" line.

## Where the code is

| Path | What |
| --- | --- |
| `packages/briar` | The library: all 38 of Base UI's component entry points, with its utilities (`merge-props`, `use-render`, `direction-provider`, `csp-provider`) passed through. `src` has a folder of thin wrappers for each, and `src/styles` is the finish. `types` hands on Base UI's own types. `scripts/stability.ts` is the no-shift lint and `scripts/contrast.ts` the contrast lint. `test` holds every bug and every promise |
| `site` | The documentation site, built from the library. `bun run dev` from the repository root |

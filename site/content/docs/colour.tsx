import { roleRows, Swatches } from '@/components/swatches';
import { measured, measuredMore } from '@/lib/colour';
import { code, h2, live, p, table, ul, type Doc } from '../doc';
import { page } from './pages';

const ratio = (value: number) => `${(Math.floor(value * 100) / 100).toFixed(2)}:1`;

type Results = typeof measured;
const key = (result: Results[number]) => `${result.scheme} ${result.fore} on ${result.back}`;
const shipped = new Map(measured.map((result) => [key(result), result]));

/** One row to a pair: what it is, the two tokens, and what it measures in each scheme. */
function rows(results: Results, keep: (result: Results[number]) => boolean = () => true) {
  const dark = results.filter((result) => result.scheme === 'dark');
  return results
    .filter((result) => result.scheme === 'light')
    .map((result) => [result, dark.find((other) => other.fore === result.fore && other.back === result.back)!] as const)
    .filter(([light, twin]) => keep(light) || keep(twin))
    .map(([light, twin]) => [
      light.what,
      `\`${light.fore}\` on \`${light.back}\``,
      ratio(light.ratio),
      ratio(twin.ratio),
      `${light.needs}:1`,
    ]);
}

/** What asking for more contrast changes: a pair that measures differently, or is held to more. */
const changed = (result: Results[number]) => {
  const before = shipped.get(key(result))!;
  return before.ratio !== result.ratio || before.needs !== result.needs;
};

export const colour: Doc = {
  ...page('colour'),
  description:
    'Briar’s colours are twenty tokens with no hue in the neutrals. Each pair that carries information holds a measured contrast in both schemes, checked by a lint.',
  lede: 'Twenty tokens, in a light and a dark scheme. The neutrals have no hue. Every pair that carries information holds a contrast that is measured, and checked by a lint.',
  blocks: [
    h2('tokens', 'The tokens'),
    live(
      <Swatches />,
      [
        '| Token | Light | Dark | Used for |',
        '| --- | --- | --- | --- |',
        ...roleRows.map((row) => `| \`--briar-${row.token}\` | ${row.light.written} | ${row.dark.written} | ${row.use} |`),
      ].join('\n'),
    ),
    p('A button and a field have different edges on purpose. A button is identified by its label, so its border is reinforcement. A field is identified by its boundary, so its border reaches 3:1 on its own. That is also what one light from above predicts: in the light scheme the lip of a well is its darkest line.'),

    h2('contrast', 'What each pair holds'),
    p('Text is held to 4.5:1. An edge or a fill that is the only thing identifying a control, and the focus ring, are held to 3:1. The figures are worked out from the stylesheet with the WCAG 2 formula and are not rounded up.'),
    table(['What it is', 'Pair', 'Light', 'Dark', 'Needs'], rows(measured, (result) => result.needs > 1)),
    p('The same arithmetic runs as a lint, which fails if a pair falls short.'),
    code('bash', 'bun run --cwd packages/briar contrast'),
    p('It found one: in the dark scheme a field inside a dialog had an edge at 2.82:1, and the token was moved.'),

    h2('accent', 'Changing the accent'),
    p('One token colours selection, the checked state, the primary button and the focus ring. A solid fill with contrasting text has meant “selected” since inverse video, and the colour has been the user’s to choose since at least 1992. Blue is the default because it has been the default for thirty years.'),
    code(
      'css',
      `
:root {
  --briar-accent: #8556e8;
  /* Text on the accent. It has to reach 4.5:1 against it. */
  --briar-on-accent: #ffffff;
  /* The accent as text, which has to reach 4.5:1 against the page. */
  --briar-accent-ink: light-dark(#6a32bd, #b794f6);
}
`,
    ),
    ul(
      'Against the page and against a floating surface, in both schemes, the accent has to reach 3:1, or a checked box and the focus ring cannot be told from their surroundings. The one above measures 4.21:1 on the light page and 3.32:1 on a dark dialog, with white on it at 4.67:1.',
      'To use the ink as the accent, set `--briar-accent: var(--briar-ink)` and `--briar-on-accent: var(--briar-page)`.',
    ),

    h2('cast', 'A warm or a cool cast'),
    p('The neutrals are achromatic. A cast is one of the ways a neutral palette dates, and no hue is the only value that is not a taste. A product that wants one overrides the ramp.'),
    code(
      'css',
      `
:root {
  --briar-page: light-dark(#f5f3ef, #171614);
  --briar-raised: light-dark(#ffffff, #2f2d2a);
  --briar-float: light-dark(#ffffff, #252320);
}
`,
    ),

    h2('dark', 'The dark scheme'),
    p('In the dark scheme raised parts are lighter than the page and wells are darker than it, so posture survives without any shadow. Shadows under floating parts take three to five times the opacity to register. A pressed face is a tint laid over the face, 7% in the light scheme and 40% in the dark, because a dark face starts close to the page.'),
    p('Colours follow the standard `color-scheme` property. [Light and dark](/docs/tokens#scheme) says how to force one.'),

    h2('more', 'More contrast'),
    p('When the reader has asked the system for more contrast, Briar gives it: `prefers-contrast: more` moves seven tokens and nothing else. A button’s edge reaches 3:1, a field’s edge 4.5:1, and the two quieter inks 7:1. No size changes, so nothing moves.'),
    table(['What it is', 'Pair', 'Light', 'Dark', 'Needs'], rows(measuredMore, changed)),

    h2('forced', 'Forced colours'),
    p('In forced colours the system replaces every colour, removes every shadow and drops every gradient. Briar lets it. Each part has a real border for the system to paint, and state that was carried by a fill takes a system colour.'),
    table(
      ['What', 'System colour'],
      [
        ['The edge of every raised, recessed and floating part', '`ButtonBorder`'],
        ['A disabled part, its label and its edge', '`GrayText`'],
        ['The primary button, a pressed toggle, an open trigger, a checked box, a slider’s filled length', '`Highlight`, with `HighlightText` on it'],
        ['The focus ring', '`Highlight`'],
      ],
    ),
  ],
};

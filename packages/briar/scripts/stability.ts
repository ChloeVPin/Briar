/**
 * Stability lint.
 *
 * Briar's rule: nothing may shift when a control is hovered, focused, pressed, checked,
 * selected or disabled. This reads the stylesheets and fails if any rule that depends on
 * such a state sets a property that can change layout. It is a static check, so it holds
 * for every component at once and runs without a browser.
 *
 * Run: bun run scripts/stability.ts
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rules } from './lib/css';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'styles');

/** Selectors that describe a state a user can put a control into. */
const STATE =
  /:hover|:active|:focus-visible|:focus-within|:focus\b|:disabled|:checked|\[aria-invalid|\[data-(?:pressed|popup-open|panel-open|checked|unchecked|indeterminate|highlighted|active|selected|disabled|invalid|valid|focused|touched|dirty|filled|placeholder|dragging|briar-keyboard)\b/;

/** Properties that paint or move a layer without touching layout. */
const SAFE = new Set([
  'color',
  'background',
  'background-color',
  'background-image',
  'background-origin',
  'background-clip',
  'border-color',
  // An outline never takes part in layout, whatever its width.
  'outline',
  'outline-color',
  'outline-offset',
  'outline-width',
  'box-shadow',
  'opacity',
  'translate',
  'rotate',
  'scale',
  'z-index',
  'cursor',
  'transition',
  'transition-duration',
  'transition-delay',
  'forced-color-adjust',
  'anchor-name',
  'visibility',
  'text-decoration-color',
]);

/** Deliberate exceptions. Each one says why it cannot move anything. */
const EXEMPT: Array<{ selector: RegExp; property: string; why: string }> = [
  {
    selector: /briar-checkbox-(?:dash|check)|briar-checkbox-indicator/,
    property: 'display',
    why: 'swaps two glyphs inside a fixed 16px box that centres its content',
  },
  {
    selector: /:has\(\[role='menuitemcheckbox'\]/,
    property: 'padding-inline-start',
    why: 'depends on which rows exist, not on a state the user changes',
  },
  {
    selector: / »&:where\(\[data-invalid/,
    property: 'border-style',
    why: 'solid to dashed, at the same width',
  },
  {
    selector: /briar-progress-indicator/,
    property: 'inline-size',
    why: 'the segment of an indeterminate bar, inside a track of fixed size that clips it',
  },
  {
    selector: /briar-progress-indicator/,
    property: 'block-size',
    why: 'fills the fixed height of its track',
  },
  {
    selector: /briar-progress-indicator/,
    property: 'animation',
    why: 'moves the segment by translate (or opacity under reduced motion) inside its track',
  },
];

/** What a rule for a state sets that could change layout. `state` rules are counted, so none is passed over in silence. */
export function shifts(css: string) {
  const state = rules(css).filter((rule) => STATE.test(rule.selector));
  const problems = state.flatMap(({ selector, declarations }) =>
    declarations
      .filter(([property]) => !property.startsWith('--') && !SAFE.has(property))
      .filter(([property]) => !EXEMPT.some((entry) => entry.property === property && entry.selector.test(selector)))
      .map(([property]) => `"${selector}" sets ${property}`),
  );
  return { checked: state.length, problems };
}

if (import.meta.main) {
  const files = readdirSync(dir).filter((name) => name.endsWith('.css'));
  const { checked, problems } = shifts(files.map((file) => readFileSync(join(dir, file), 'utf8')).join('\n'));
  if (problems.length) {
    console.error(`Stability lint failed. ${problems.length} state rule(s) can change layout:\n`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`Stability lint passed: ${checked} state-dependent rules, none can change layout.`);
}

/**
 * Reads Briar's colour tokens and works out the contrast between the pairs that have to
 * hold one. Used by the contrast lint, and by the site's Colour page, so the numbers that
 * are published are the numbers that are checked.
 */

export type Scheme = 'light' | 'dark';
export type Rgba = { r: number; g: number; b: number; a: number };

/** Splits `a, b` at the comma that is not inside brackets. */
function splitTop(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (char === '(') depth++;
    else if (char === ')') depth--;
    else if (char === ',' && depth === 0) {
      parts.push(text.slice(start, index).trim());
      start = index + 1;
    }
  }
  parts.push(text.slice(start).trim());
  return parts;
}

/** Replaces every `light-dark(a, b)` with the side the scheme takes. */
function choose(value: string, scheme: Scheme): string {
  let result = value;
  for (;;) {
    const at = result.indexOf('light-dark(');
    if (at === -1) return result;
    let depth = 0;
    let end = at + 'light-dark'.length;
    for (; end < result.length; end++) {
      if (result[end] === '(') depth++;
      else if (result[end] === ')' && --depth === 0) break;
    }
    const [light, dark] = splitTop(result.slice(at + 'light-dark('.length, end));
    result = result.slice(0, at) + (scheme === 'light' ? light : dark) + result.slice(end + 1);
  }
}

/** The text between the braces that open at `from`. */
function block(css: string, from: number) {
  let depth = 0;
  for (let index = from; index < css.length; index++) {
    if (css[index] === '{') depth++;
    else if (css[index] === '}' && --depth === 0) return css.slice(from + 1, index);
  }
  throw new Error('Unclosed block');
}

const declarations = (css: string) => css.matchAll(/(--briar-[\w-]+)\s*:\s*([^;]+);/g);
const tidy = (value: string) => value.replace(/\s+/g, ' ').trim();

/**
 * Every `--briar-*` custom property declared in the stylesheet, by name, as written.
 * With `moreContrast`, as a reader who has asked the system for more contrast gets them.
 */
export function readTokens(css: string, { moreContrast = false } = {}): Map<string, string> {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const tokens = new Map<string, string>();
  for (const match of declarations(source)) {
    // The first declaration is the default. Later ones are sizes and media queries.
    if (!tokens.has(match[1])) tokens.set(match[1], tidy(match[2]));
  }
  if (moreContrast) {
    const query = source.indexOf('@media (prefers-contrast: more)');
    if (query === -1) throw new Error('The stylesheet has no rule for prefers-contrast: more');
    for (const match of declarations(block(source, source.indexOf('{', query)))) tokens.set(match[1], tidy(match[2]));
  }
  return tokens;
}

/** A token's value in one scheme, with references to other tokens followed. */
export function resolve(tokens: Map<string, string>, name: string, scheme: Scheme): string {
  const raw = tokens.get(name);
  if (raw === undefined) throw new Error(`No token ${name}`);
  return choose(raw, scheme).replace(/var\((--briar-[\w-]+)\)/g, (_, inner: string) => resolve(tokens, inner, scheme));
}

export function parseColour(value: string): Rgba {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (hex) {
    const digits = hex[1].length === 3 ? hex[1].replace(/./g, '$&$&') : hex[1];
    const number = Number.parseInt(digits, 16);
    return { r: number >> 16, g: (number >> 8) & 255, b: number & 255, a: 1 };
  }
  const rgb = /^rgb\(\s*(\d+)\s+(\d+)\s+(\d+)\s*(?:\/\s*([\d.]+%?))?\s*\)$/.exec(value.trim());
  if (rgb) {
    const alpha = rgb[4] === undefined ? 1 : rgb[4].endsWith('%') ? Number.parseFloat(rgb[4]) / 100 : Number(rgb[4]);
    return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]), a: alpha };
  }
  throw new Error(`Cannot read the colour ${value}`);
}

/** A colour that lets the one behind it through, as the colour that is seen. */
export function over(front: Rgba, back: Rgba): Rgba {
  const mix = (a: number, b: number) => Math.round(a * front.a + b * (1 - front.a));
  return { r: mix(front.r, back.r), g: mix(front.g, back.g), b: mix(front.b, back.b), a: 1 };
}

export const toHex = ({ r, g, b }: Rgba) => `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;

/** Relative luminance, as WCAG 2 defines it. */
function luminance({ r, g, b }: Rgba) {
  const linear = (channel: number) => {
    const share = channel / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

/** The WCAG 2 contrast ratio between two opaque colours. Not rounded: 4.499 fails 4.5. */
export function contrast(a: Rgba, b: Rgba) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

export interface Pair {
  /** The token that is drawn. */
  fore: string;
  /** The token it is drawn on, or beside. */
  back: string;
  /** The ratio it has to reach. */
  floor: number;
  /** The ratio it has to reach when the reader has asked for more contrast. */
  floorMore: number;
  /** What the pair is, in the interface. */
  what: string;
}

const pair = (floor: number, floorMore: number) => (fore: string, back: string, what: string): Pair => ({
  fore,
  back,
  floor,
  floorMore,
  what,
});

/** Text that is read: 4.5:1 (WCAG 1.4.3). */
const text = pair(4.5, 4.5);
/** Text that is quieter than the text around it: 4.5:1, and 7:1 when more is asked for (WCAG 1.4.6). */
const quiet = pair(4.5, 7);
/** An edge that is the only thing identifying a control: 3:1 (WCAG 1.4.11), and 4.5:1 when more is asked for. */
const edge = pair(3, 4.5);
/** A fill or a ring that carries a state: 3:1. */
const state = pair(3, 3);
/** An edge that reinforces a label. No floor of its own, until more contrast is asked for. */
const reinforcing = pair(1, 3);

/** The pairs that carry information. */
export const pairs: Pair[] = [
  text('ink', 'page', 'Text on the page'),
  text('ink', 'raised', 'A label on a button'),
  text('ink', 'well', 'Text typed into a field'),
  text('ink', 'float', 'Text in a menu or a dialog'),
  quiet('ink-2', 'page', 'Secondary text on the page'),
  quiet('ink-2', 'raised', 'A quiet label on a button'),
  quiet('ink-2', 'float', 'Secondary text in a menu or a dialog'),
  quiet('ink-3', 'page', 'A disabled label'),
  quiet('ink-3', 'well', 'A placeholder in a field'),
  quiet('ink-3', 'float', 'A disabled row in a menu'),
  text('accent-ink', 'page', 'A link on the page'),
  text('accent-ink', 'float', 'A link in a popover'),
  text('danger-ink', 'page', 'An error under a field'),
  text('danger-ink', 'float', 'An error in a dialog'),
  text('on-accent', 'accent', 'A label on the primary button, and a selected row'),
  text('on-danger', 'danger', 'A label on a destructive action'),
  edge('well-edge', 'page', 'The edge of a field on the page'),
  edge('well-edge', 'well', 'The edge of a field against its own floor'),
  edge('well-edge', 'float', 'The edge of a field in a dialog'),
  state('danger-ink', 'page', 'The edge of an invalid field'),
  state('accent', 'page', 'The focus ring, and a checked box, on the page'),
  state('accent', 'float', 'The focus ring, and a checked box, in a dialog'),
  reinforcing('edge', 'page', 'The edge of a button'),
  reinforcing('float-edge', 'float', 'The edge of a menu or a dialog'),
];

export interface Measured extends Pair {
  scheme: Scheme;
  /** True when measured as a reader who asked for more contrast gets it. */
  more: boolean;
  foreColour: string;
  backColour: string;
  ratio: number;
  needs: number;
  passes: boolean;
}

/** Every pair in both schemes, with what it measures. */
export function measure(css: string, { moreContrast = false } = {}): Measured[] {
  const tokens = readTokens(css, { moreContrast });
  return (['light', 'dark'] as const).flatMap((scheme) =>
    pairs.map((item) => {
      const back = parseColour(resolve(tokens, `--briar-${item.back}`, scheme));
      const fore = over(parseColour(resolve(tokens, `--briar-${item.fore}`, scheme)), back);
      const ratio = contrast(fore, back);
      const needs = moreContrast ? item.floorMore : item.floor;
      return {
        ...item,
        scheme,
        more: moreContrast,
        foreColour: toHex(fore),
        backColour: toHex(back),
        ratio,
        needs,
        passes: ratio >= needs,
      };
    }),
  );
}

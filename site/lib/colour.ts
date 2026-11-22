import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  measure,
  over,
  parseColour,
  readTokens,
  resolve,
  toHex,
  type Measured,
  type Scheme,
} from '../../packages/briar/scripts/lib/contrast';

/** Briar's tokens, read from the stylesheet the library ships. */
const css = readFileSync(path.join(process.cwd(), '../packages/briar/src/styles/tokens.css'), 'utf8');
const tokens = readTokens(css);

/** A colour token as the hex that is seen in one scheme, laid over the page if it is translucent. */
export function tokenColour(name: string, scheme: Scheme) {
  const page = parseColour(resolve(tokens, '--briar-page', scheme));
  return toHex(over(parseColour(resolve(tokens, `--briar-${name}`, scheme)), page));
}

/** A token's value as written, with `light-dark()` taken to one side. */
export const tokenValue = (name: string, scheme: Scheme) => resolve(tokens, `--briar-${name}`, scheme);

/** The contrast every information-carrying pair measures, as shipped and with more contrast asked for. */
export const measured: Measured[] = measure(css);
export const measuredMore: Measured[] = measure(css, { moreContrast: true });

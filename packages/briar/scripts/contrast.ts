/**
 * Contrast lint.
 *
 * Briar's rule: text reaches 4.5:1, and an edge that is the only thing identifying a
 * control reaches 3:1, in both schemes. A reader who asks the system for more contrast
 * gets 7:1 for quiet text, 4.5:1 for a field's edge and 3:1 for a button's. This reads
 * the tokens and fails if a pair that carries information falls short. It is arithmetic
 * on the stylesheet, so it holds for every component at once and runs without a browser.
 *
 * Run: bun run scripts/contrast.ts
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { measure } from './lib/contrast';

const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'styles', 'tokens.css');
const css = readFileSync(file, 'utf8');
const results = [...measure(css), ...measure(css, { moreContrast: true })];

for (const result of results) {
  const line = `${result.scheme.padEnd(5)} ${result.more ? 'more' : '    '}  ${result.fore.padEnd(11)} on ${result.back.padEnd(7)} ${result.foreColour} on ${result.backColour}  ${result.ratio.toFixed(2).padStart(5)}:1  needs ${String(result.needs).padEnd(3)}  ${result.what}`;
  console.log(result.passes ? `  ${line}` : `✗ ${line}`);
}

const failures = results.filter((result) => !result.passes);
if (failures.length) {
  console.error(`\n${failures.length} of ${results.length} pairs fall short.`);
  process.exit(1);
}
console.log(`\nContrast lint passed: ${results.length} pairs hold, in both schemes, as shipped and with more contrast asked for.`);

/**
 * The print studio works its tones out once for each colour, to keep up with a slider. The
 * print and its histogram have to be the ones that the plain sums give, pixel by pixel.
 */
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const file = readFileSync(join(import.meta.dir, '../recipes/print-studio/print-studio.tsx'), 'utf8');
const sums = file.slice(file.indexOf('function read('), file.indexOf('function Adjustment('));
const studio = (source: string) => new Function(`${new Bun.Transpiler({ loader: 'ts' }).transformSync(source)}; return { read, develop }`)();

function plain(from: Uint8ClampedArray, exposure: number, contrast: number, monochrome: boolean) {
  const to = new Uint8ClampedArray(from.length);
  const bins = new Array(64).fill(0);
  const lut = Uint8ClampedArray.from({ length: 256 }, (_, i) => (i * 2 ** exposure - 128) * (1 + contrast / 100) + 128);
  for (let i = 0; i < from.length; i += 4) {
    const [r, g, b] = [lut[from[i]], lut[from[i + 1]], lut[from[i + 2]]];
    const luminance = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
    to.set(monochrome ? [luminance, luminance, luminance, 255] : [r, g, b, 255], i);
    bins[luminance >> 2]++;
  }
  const peak = Math.max(1, ...bins);
  return { to, histogram: `M0 40 ${bins.map((n, i) => `L${i * 4} ${(40 - 38 * Math.sqrt(n / peak)).toFixed(1)}`).join(' ')} L252 40 Z` };
}

// The same photographs and settings on every run.
let seed = 1;
const random = (top: number) => ((seed = Math.imul(seed, 48271) % 0x7fffffff), Math.abs(seed) % top);

/** Small photographs of one colour and of many, and one of full size with hardly two pixels alike. */
const photographs = [
  ...Array.from({ length: 200 }, () => {
    const palette = Array.from({ length: 1 + random(300) }, () => random(1 << 24));
    return Uint32Array.from({ length: 1 + random(400) }, () => palette[random(palette.length)] | 0xff000000);
  }),
  Uint32Array.from({ length: 1200 * 650 }, () => random(1 << 24) | 0xff000000),
];

function wrong({ read, develop }: ReturnType<typeof studio>) {
  seed = 1;
  return photographs.filter((photograph) => {
    const [exposure, contrast, monochrome] = [random(31) / 10 - 1.5, random(101) - 50, random(2) === 1];
    const source = new Uint8ClampedArray(photograph.buffer);
    const print = { data: new Uint8ClampedArray(source.length) };
    const histogram = develop(read({ data: source }), print, exposure, contrast, monochrome);
    const right = plain(source, exposure, contrast, monochrome);
    return histogram !== right.histogram || Buffer.compare(print.data, right.to) !== 0;
  }).length;
}

test('the print studio prints what the plain sums do, whatever the photograph and the settings', () => {
  expect(wrong(studio(sums))).toBe(0);
  // Counting colours instead of pixels, and taking two colours in one slot for the same one.
  for (const [from, to] of [['+= counts[i]', '+= 1'], [/while \(slots\[slot\].*\n/, '\n']] as const) {
    expect(sums.replace(from, to)).not.toBe(sums);
    expect(wrong(studio(sums.replace(from, to)))).toBeGreaterThan(0);
  }
});

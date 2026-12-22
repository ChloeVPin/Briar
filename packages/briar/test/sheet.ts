/** The library's sources as text, and what can be read from them without a browser. */
import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export { rules } from '../scripts/lib/css';

export const root = join(import.meta.dir, '../../..');
export const read = (file: string) => readFileSync(join(root, file), 'utf8');

/** The library's stylesheet as one file. */
export const css = ['index', 'tokens', 'postures', 'components']
  .map((name) => read(`packages/briar/src/styles/${name}.css`))
  .join('\n')
  .replace(/@import [^;]+;/g, '');

const POSTURES: Record<string, string> = {
  RAISED: 'briar-control briar-raised',
  RECESSED: 'briar-control briar-recessed',
};

/** The class list of every part, read from the wrappers. */
export const parts = [
  ...new Set(
    readdirSync(join(root, 'packages/briar/src')).flatMap((name) => {
      const file = `packages/briar/src/${name}/parts.tsx`;
      if (!existsSync(join(root, file))) return [];
      return [...read(file).matchAll(/styled\([\w.]+, ['`]([^'`]+)['`](?:, \{\s*posture: '?([\w -]+))?/g)].map(
        ([, own, posture]) =>
          (posture ? `${posture.trim()} ${own}` : own).replace(/\$?\{?\b(RAISED|RECESSED)\b\}?/g, (_, name) => POSTURES[name]),
      );
    }),
  ),
].sort();

/** The parts that carry a class. */
export const withClass = (...names: string[]) =>
  parts.filter((part) => names.some((name) => part.split(' ').includes(name)));

/** As `holds` in page.ts, for what can be seen in the text alone. */
export function holdsInText(name: string, text: string, breakIt: (text: string) => string, check: (text: string) => string[]) {
  test(name, () => {
    expect(check(text), 'as shipped').toEqual([]);
    const broken = breakIt(text);
    expect(broken, 'there is nothing left to break').not.toBe(text);
    expect(check(broken), 'when broken').not.toEqual([]);
  });
}

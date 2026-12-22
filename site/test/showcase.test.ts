/**
 * The showcase is written from the docs and kept in the repository. It goes out of date when
 * they change and it is not written again, so that is looked for here.
 */
import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { components } from '../content/components';
import { scenes } from '../scripts/showcase/scenes';

const root = join(import.meta.dir, '../../showcase');
const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((file) => /\.\w+$/.test(file) && !file.endsWith('.DS_Store'));

// The site reads its own files from where it is run.
const from = process.cwd();
process.chdir(join(import.meta.dir, '..'));
const now = await (await import('../scripts/showcase/pages')).pages();
process.chdir(from);

test('the showcase says what the docs say', () => {
  const old = Object.keys(now).filter((file) => !files.includes(file) || readFileSync(join(root, file), 'utf8') !== now[file]);
  expect(old, 'write it again with `bun run --cwd site showcase`').toEqual([]);
  expect(files.filter((file) => file.endsWith('.md') && !(file in now)), 'no page is left over').toEqual([]);
});

test('every picture and page it points to is there, and no picture is left over', () => {
  const used = new Set<string>();
  const missing = Object.entries(now).flatMap(([file, text]) => {
    // Code is not followed: a demo's own pictures are the site's.
    const drawn = text.replace(/^```[^]*?^```/gm, '');
    const targets = [...drawn.matchAll(/(?:src|srcset|href)="([^"]+)"|\]\(([^)\s]+)\)/g)].map(([, quoted, linked]) => quoted ?? linked);
    return targets
      .filter((target) => !/^(https:|#)/.test(target))
      .map((target) => normalize(join(dirname(file), target.replace(/#.*/, ''))))
      .filter((target) => (used.add(target), !existsSync(join(root, target))))
      .map((target) => `${file} points to ${target}`);
  });
  expect(missing).toEqual([]);
  expect(files.filter((file) => file.endsWith('.webp') && !used.has(file)), 'nothing shows these').toEqual([]);
});

test('every component has a scene, and says what happens in it', () => {
  expect(Object.keys(scenes).sort()).toEqual(components.map(({ slug }) => slug).sort());
  for (const [slug, { alt }] of Object.entries(scenes)) expect(alt, slug).toMatch(/^[A-Z][^"<>]+\.$/);
});

test('what GitHub would take for a tag is written as code', () => {
  const loose = Object.entries(now).flatMap(([file, text]) =>
    text
      .replace(/^```[^]*?^```/gm, '')
      .replace(/`[^`\n]+`/g, '')
      .replace(/<\/?(?:a|picture|source|img|table|tr|td|details|summary)\b[^>]*>/g, '')
      .split('\n')
      .filter((line) => /<\/?[a-z]/i.test(line))
      .map((line) => `${file}: ${line.slice(0, 120)}`),
  );
  expect(loose).toEqual([]);
});

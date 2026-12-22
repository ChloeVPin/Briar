/**
 * Writes `showcase/`, the docs as pages of the repository.
 *
 *   bun run --cwd site showcase                          the pages
 *   bun run --cwd site showcase http://localhost:3000    and the pictures, from a running site
 *   bun run --cwd site showcase http://localhost:3000 menu rose     only these pictures
 *
 * The pictures need Chrome, and a site that is built: `bun run --cwd site start`.
 */
import { mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pages } from './showcase/pages';

const root = join(import.meta.dir, '../../showcase');
const [origin, ...names] = process.argv.slice(2);

for (const folder of ['components', 'finish']) await rm(join(root, folder), { recursive: true, force: true });
const written = Object.entries(await pages());
for (const [file, text] of written) await Bun.write(join(root, file), text);
console.log(`${written.length} pages`);

if (origin) {
  const { shootAll } = await import('./showcase/shoot');
  await mkdir(join(root, 'media'), { recursive: true });
  await shootAll(origin.replace(/\/+$/, ''), join(root, 'media'), names);
}
process.exit(0);

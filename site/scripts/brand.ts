/**
 * Writes every drawing of the mark that is a file: the favicon, the home-screen icons and
 * the downloads on the Brand page. All of them come from the geometry in content/brand.ts,
 * so the mark is changed there and nowhere else.
 *
 *   bun run --cwd site brand
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { brandColours, LOCKUP, MARK_GRID, MARK_PATH, markGeometry, WORDMARK_PATH } from '../content/brand';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { ink, paper, inkOnDark } = brandColours;

/* The petals reach 14 units up from the eye and 12.57 down, so a mark centred on its eye
   sits high in a square. On a tile it is moved down by half the difference. */
const lowest = markGeometry.reach * Math.cos(Math.PI / markGeometry.petals) + markGeometry.petal;
const OPTICAL_DROP = (markGeometry.reach + markGeometry.petal - lowest) / 4;

const svg = (width: number, height: number, viewBox: string, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}">${body}</svg>\n`;

/** The mark alone, on its own grid. */
const markSvg = (fill: string, size = MARK_GRID) =>
  svg(size, size, `0 0 ${MARK_GRID} ${MARK_GRID}`, `<path fill="${fill}" d="${MARK_PATH}"/>`);

/** The mark and the wordmark. */
const lockupSvg = (fill: string, height: number = LOCKUP.height) =>
  svg(
    (height * LOCKUP.width) / LOCKUP.height,
    height,
    `0 0 ${LOCKUP.width} ${LOCKUP.height}`,
    `<path fill="${fill}" d="${MARK_PATH}"/><path fill="${fill}" d="${WORDMARK_PATH}"/>`,
  );

/**
 * The mark on a square of paper. `scale` is the share of the square the mark's grid takes;
 * `radius` rounds the square, as a share of its side.
 */
function tileSvg(size: number, { scale, radius = 0 }: { scale: number; radius?: number }) {
  const grid = MARK_GRID / scale;
  const offset = (grid - MARK_GRID) / 2;
  return svg(
    size,
    size,
    `0 0 ${grid} ${grid}`,
    `<rect width="${grid}" height="${grid}" rx="${grid * radius}" fill="${paper}"/>` +
      `<path fill="${ink}" transform="translate(${offset} ${offset + OPTICAL_DROP})" d="${MARK_PATH}"/>`,
  );
}

const png = (source: string) => sharp(Buffer.from(source)).png({ compressionLevel: 9 }).toBuffer();

/** An .ico that holds PNGs, which every browser that still asks for one can read. */
async function ico(sizes: number[]) {
  const images = await Promise.all(sizes.map((size) => png(tileSvg(size, { scale: 0.86, radius: 0.22 }))));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((image, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(sizes[index] === 256 ? 0 : sizes[index], entry);
    header.writeUInt8(sizes[index] === 256 ? 0 : sizes[index], entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });
  return Buffer.concat([header, ...images]);
}

/* The tab icon follows the browser's scheme: ink on a light strip, paper on a dark one. */
const tabIcon = svg(
  MARK_GRID,
  MARK_GRID,
  `0 0 ${MARK_GRID} ${MARK_GRID}`,
  `<style>path{fill:${ink}}@media (prefers-color-scheme:dark){path{fill:${inkOnDark}}}</style><path d="${MARK_PATH}"/>`,
);

const files: [string, string | Buffer][] = [
  ['app/icon.svg', tabIcon],
  ['app/favicon.ico', await ico([16, 32, 48])],
  // iOS rounds the corners itself and wants no transparency.
  ['app/apple-icon.png', await png(tileSvg(180, { scale: 0.66 }))],
  ['public/icons/icon-192.png', await png(tileSvg(192, { scale: 0.66 }))],
  ['public/icons/icon-512.png', await png(tileSvg(512, { scale: 0.66 }))],
  // A maskable icon may be cut to a circle 80% of its width. The mark stays inside it.
  ['public/icons/icon-maskable-512.png', await png(tileSvg(512, { scale: 0.5 }))],
  ['public/brand/briar-mark.svg', markSvg(ink)],
  ['public/brand/briar-mark-reversed.svg', markSvg(inkOnDark)],
  ['public/brand/briar-mark.png', await png(markSvg(ink, 512))],
  ['public/brand/briar-mark-reversed.png', await png(markSvg(inkOnDark, 512))],
  ['public/brand/briar-lockup.svg', lockupSvg(ink)],
  ['public/brand/briar-lockup-reversed.svg', lockupSvg(inkOnDark)],
  ['public/brand/briar-lockup.png', await png(lockupSvg(ink, 384))],
  ['public/brand/briar-lockup-reversed.png', await png(lockupSvg(inkOnDark, 384))],
];

for (const [name, contents] of files) {
  const file = path.join(root, name);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, contents);
  console.log(`${name}  ${Buffer.byteLength(contents)} bytes`);
}

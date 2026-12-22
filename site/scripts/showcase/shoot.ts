/** Takes every picture of the showcase. The names are the ones `pages.ts` asks for. */
import { join } from 'node:path';
import { accents, declarations } from '../../components/finish-store';
import { components } from '../../content/components';
import { moving, still, take, type Film, type Scheme } from './film';
import { finishes, rows, slugOf } from './pages';
import { only, scenes, WIDTH } from './scenes';

const schemes: Scheme[] = ['light', 'dark'];
const suffix = (scheme: Scheme) => (scheme === 'dark' ? '-dark' : '');

/** The frame that is looked at longest, leaving out how it begins and ends: what the scene is about. */
const telling = (film: Film) => film.frames.slice(1, -1).reduce((best, frame) => (frame.ms > best.ms ? frame : best), film.frames.at(-1)!.ms ? film.frames[1] : film.frames[0]);

export async function shootAll(origin: string, media: string, names: string[]) {
  const wanted = (name: string) => names.length === 0 || names.includes(name);
  let total = 0;
  const save = async (name: string, data: Buffer) => {
    total += data.length;
    await Bun.write(join(media, `${name}.webp`), data);
    return data.length;
  };
  const film = async (name: string, scheme: Scheme, taken: Film, quality?: number | 'exact') => {
    const size = await save(name + suffix(scheme), await moving(taken.frames, quality));
    if (taken.frames.length > 1) await save(`${name}-still${suffix(scheme)}`, await still(telling(taken), quality === 'exact' ? undefined : quality));
    taken.close();
    console.log(`${name}${suffix(scheme)}: ${taken.frames.length} frames, ${Math.round(size / 1024)}K`);
  };

  for (const scheme of schemes) {
    for (const [slug, scene] of Object.entries(scenes)) {
      if (!wanted(slug)) continue;
      const taken = await take(origin, { path: `/docs/components/${slug}`, width: WIDTH, height: scene.height, scheme, only: only(scene), pointer: Boolean(scene.act) });
      await scene.act?.(taken);
      await film(`components/${slug}`, scheme, taken, scene.quality);
    }

    if (wanted('rose')) await film('rose', scheme, await rose(origin, scheme), 'exact');
    if (wanted('studio')) await film('studio', scheme, await studio(origin, scheme), 80);

    if (wanted('plates')) {
      const page = await take(origin, {
        path: '/docs/components', width: 1100, height: 900, scheme, pointer: false,
        only: 'html { clip-path: none !important; block-size: auto !important; overflow: visible !important } .root { background: none !important } .plates { grid-template-columns: repeat(3, 256px) !important; gap: 16px !important } .plate { padding: 0 6px 10px 0; border-radius: 0 } .plate-name > :not(:first-child) { display: none }',
      });
      for (const { slug } of components) await save(`plates/${slug}${suffix(scheme)}`, await page.cut(`.plate[href$="/${slug}"]`));
      page.close();
      console.log(`plates${suffix(scheme)}`);
    }

    if (wanted('keys')) {
      const page = await take(origin, { path: '/docs/components', width: 700, height: 400, scheme, pointer: false, only: 'html { clip-path: none !important; block-size: auto !important; overflow: visible !important }' });
      const list = rows.flatMap(({ set, options }) => options.map(({ key, name }) => ({ key, name, colour: set === 'accent' ? accents.find((accent) => accent.name === name)!.rule : null })));
      await page.page.run((list) => {
        document.body.innerHTML = list
          .flatMap(({ key, name, colour }) => ['', '-down'].map((down) => {
            const style = colour ? Object.entries(colour).map(([property, value]) => `${property}: ${value}`).join('; ') : '';
            const inside = colour ? `<i class="knobs-swatch" style="${style}; inline-size: 16px; block-size: 16px"></i>` : name;
            return `<span id="${key}${down}" style="display: inline-block; padding: 2px"><button class="briar-control briar-raised briar-toggle" data-size="lg" ${down && 'data-pressed'} style="inline-size: ${colour ? 32 : 60}px; block-size: 36px; padding: 0; justify-content: center">${inside}</button></span>`;
          }))
          .join(' ');
      }, list);
      for (const { key } of list) for (const down of ['', '-down']) await save(`keys/${key}${down}${suffix(scheme)}`, await page.cut(`[id="${key}${down}"]`));
      page.close();
      console.log(`keys${suffix(scheme)}`);
    }

    if (wanted('finish')) {
      const page = await take(origin, {
        path: '/docs/postures', width: 760, height: 362, scheme, pointer: false,
        only: '.posture-board { position: fixed; inset: 0; z-index: 9; margin: 0 !important; border-radius: 0 }',
      });
      await page.page.run(() => document.querySelectorAll<HTMLElement>('.posture-board .specimen-row :is([role=checkbox], [role=switch])').forEach((control) => control.click()));
      for (const finish of finishes) {
        await page.page.run((rule) => (document.documentElement.removeAttribute('style'), Object.entries(rule).forEach(([name, value]) => document.documentElement.style.setProperty(name, value))), declarations(finish));
        await page.wait(400);
        await save(`finish/${slugOf(finish)}${suffix(scheme)}`, await still(page.frames.at(-1)!));
      }
      page.close();
      console.log(`finish${suffix(scheme)}`);
    }
  }
  console.log(`${(total / 1024 / 1024).toFixed(1)}MB`);
}

/** The panel of the home page, worked by hand. */
export async function rose(origin: string, scheme: Scheme) {
  const film = await take(origin, {
    path: '/', width: 860, height: 480, scheme, start: [800, 440],
    only: `
      .section, .hero-text { display: none }
      .hero-rose { position: fixed !important; inset: 0; container-type: normal !important; justify-self: stretch !important; inline-size: auto !important }
      .hero-rose .rose { position: absolute; inset: 22px auto auto 72px; inline-size: 436px; translate: none !important }
      .hero-knobs { position: absolute !important; inset: 50% 64px auto auto !important; translate: 0 -50% !important; inline-size: 272px !important; margin: 0 !important }
    `,
  });
  const thumb = (which: number) => film.page.run((which) => (window as any).film.find(`.hero-knobs .briar-slider-thumb@${which}`, 0.5, 0.5) as { x: number; y: number }, which);
  const drag = async (which: number, stops: [number, number][]) => {
    const { x, y } = await thumb(which);
    await film.move(x, y);
    await film.wait(150);
    await film.down();
    for (const [by, ms] of stops) {
      await film.move(x + by, y, ms);
      await film.wait(350);
    }
    await film.up();
    await film.wait(300);
  };
  await drag(0, [[190, 700], [-60, 700], [0, 300]]);
  await drag(1, [[-120, 700], [0, 500]]);
  await film.press('.hero-knobs [aria-label="Rose"]', 600);
  await film.press('.hero-knobs [aria-label="Green"]', 600);
  await film.press('Reset', 900);
  return film;
}

async function studio(origin: string, scheme: Scheme) {
  const film = await take(origin, {
    path: '/docs/print-studio', width: 800, height: 692, scheme, start: [420, 660],
    only: `
      .rail, .article-contents, .article > :not([aria-label="Print studio"]) { display: none !important }
      [aria-label="Print studio"] { position: fixed !important; inset: 24px 24px auto; margin: 0 !important }
    `,
  });
  const stage = '[aria-label="Print studio"]';
  const { x, y } = await film.page.run((name) => (window as any).film.find(name, 0.5, 0.5) as { x: number; y: number }, `${stage} .briar-slider-thumb`);
  await film.move(x, y);
  await film.down();
  await film.move(x - 34, y, 500);
  await film.wait(300);
  await film.move(x + 22, y, 600);
  await film.wait(300);
  await film.move(x, y, 400);
  await film.up();
  await film.press(`${stage} .briar-switch`, 1000);
  await film.press('Lena', 1300);
  await film.press('Severny', 1300);
  return film;
}

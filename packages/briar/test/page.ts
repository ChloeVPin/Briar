/**
 * A page for the tests to look at: React, the library, every demo of the site and the
 * stylesheet, in a headless Chrome of its own. It is bundled in memory, so nothing is
 * written to the repository.
 */
import { afterAll, beforeAll, expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { css, root } from './sheet';

/**
 * The same stylesheet, in which `data-is-hover`, `-active`, `-focus` and `-disabled` hold
 * an element in that state. `:is()` takes the specificity of what it holds, so the cascade
 * is the one that ships.
 */
const holdable = (text: string) =>
  text.replace(
    /:(hover|active|focus-visible|disabled)\b/g,
    (state, name: string) => `:is(${state}, [data-is-${name.replace('-visible', '')}])`,
  );

type Media = 'light' | 'dark' | 'reduced' | 'contrast' | 'forced' | 'touch';
const FEATURES: Record<Media, Record<string, string>> = {
  light: { 'prefers-color-scheme': 'light' },
  dark: { 'prefers-color-scheme': 'dark' },
  reduced: { 'prefers-reduced-motion': 'reduce' },
  contrast: { 'prefers-contrast': 'more' },
  forced: { 'forced-colors': 'active' },
  touch: {},
};

export type Page = Awaited<ReturnType<typeof openPage>>;

/**
 * `loading="lazy"` starts 1250 pixels away in Chrome, and 3000 away in the Chrome that is only
 * for tests. Either can be the one that is found, so both are given the first.
 */
const lazy = ['Unknown', '4G'].map((network) => `lazyLoadingImageMarginPx${network}=1250`).join();
const backend = { type: 'chrome', url: false, argv: [`--blink-settings=${lazy}`] } as const;

/** A headless Chrome of our own, on one address. Any tab that is already open is left alone. */
export async function openView(address: string, { width = 1000, height = 800 } = {}) {
  const view = new Bun.WebView({ width, height, backend });
  await view.navigate(address);
  return {
    view,
    evaluate: (code: string): Promise<any> => view.evaluate(code),
    /** Runs a function in the page. It sees the page, not this file: pass what it needs. */
    run: <A extends unknown[], R>(body: (...given: A) => R, ...given: A): Promise<Awaited<R>> =>
      view.evaluate(`(async () => (${body})(...${JSON.stringify(given)}))()`) as Promise<Awaited<R>>,
    async media(...names: Media[]) {
      const features = Object.assign({}, ...names.map((name) => FEATURES[name]));
      await view.cdp('Emulation.setEmulatedMedia', {
        features: Object.entries(features).map(([name, value]) => ({ name, value })),
      });
      const touch = names.includes('touch');
      await view.cdp('Emulation.setTouchEmulationEnabled', { enabled: touch, maxTouchPoints: touch ? 5 : 1 });
      await view.cdp('Emulation.setEmitTouchEventsForMouse', { enabled: touch, configuration: touch ? 'mobile' : 'desktop' });
    },
    /** The page's pixels, row by row, as [r, g, b]. */
    async pixels(): Promise<(x: number, y: number) => number[]> {
      return decode(Buffer.from(await view.screenshot({ encoding: 'buffer' })));
    },
    close: () => view.close(),
  };
}

/** Files to read differently, by the end of their path. For putting a bug back. */
export type Edits = Record<string, (source: string) => string>;

const demos = readdirSync(join(root, 'site/demos'))
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => file.slice(0, -4));

async function bundle(edits: Edits) {
  const entry = join(root, 'site/briar-test-entry.tsx');
  const files: Record<string, string> = {
    [entry]: `
      import * as React from 'react';
      import { createRoot } from 'react-dom/client';
      import { flushSync } from 'react-dom';
      import * as Briar from '@briar-ui/react';
      import { follow } from '../packages/briar/src/internal/modality';
      ${demos.map((name, index) => `import D${index} from './demos/${name}';`).join('\n')}
      let root;
      Object.assign(window, {
        React, Briar, follow, h: React.createElement, flushSync,
        demos: { ${demos.map((name, index) => `'${name}': D${index}`).join(', ')} },
        host: document.getElementById('host'),
        async mount(node) {
          if (root) flushSync(() => root.unmount());
          // React reports an error in a render and carries on. Here it has to fail the test.
          let failed;
          root = createRoot(host, { onUncaughtError: (error) => void (failed ??= error) });
          flushSync(() => root.render(node));
          await frame();
          await frame();
          if (failed) throw failed;
        },
        frame: () => new Promise((done) => requestAnimationFrame(done)),
        /** Every demo of the site on one page, each in a section of its own. */
        everything: () => Object.entries(demos).map(([name, Demo]) => React.createElement('section', { key: name, id: name, style: { margin: 40 } }, React.createElement(Demo))),
        /** The markup of one element of a part, with a word and an icon in it. */
        html(classes, attributes = '') {
          const is = (names) => !/group/.test(classes) && new RegExp('(^| )briar-(' + names + ')( |$)').test(classes);
          const open = (tag) => '<' + tag + ' data-part class="' + classes + '" ' + attributes;
          if (is('input')) return open('input') + ' value="Aa">';
          const tag = is('control|disclosure|tabs-tab|input-action|combobox-chip-remove') ? 'button' : 'div';
          return open(tag) + '>Aa<svg class="briar-icon" viewBox="0 0 16 16"><path d="M3 8h10" /></svg></' + tag + '>';
        },
        /** One element of each part, in whatever is around it. '@' marks its place. */
        each(list, attributes, around = '@') {
          host.innerHTML = list.map((classes) => around.replace('@', html(classes, attributes))).join('');
          return [...host.querySelectorAll('[data-part]')];
        },
        part: (classes, attributes, around) => each([classes], attributes, around)[0],
      });`,
  };
  for (const [suffix, edit] of Object.entries(edits)) {
    const file = join(root, suffix);
    const source = readFileSync(file, 'utf8');
    files[file] = edit(source);
    expect(files[file], `there is nothing left to break in ${suffix}`).not.toBe(source);
  }
  const built = await Bun.build({
    entrypoints: [entry],
    files,
    target: 'browser',
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  return built.outputs[0].text();
}

/** Reads a PNG as Chrome writes them: 8 bits a channel, not interlaced. */
function decode(png: Buffer) {
  const [width, height, step] = [png.readUInt32BE(16), png.readUInt32BE(20), png[25] === 6 ? 4 : 3];
  const packed: Buffer[] = [];
  for (let at = 8, size; at < png.length; at += size + 12) {
    size = png.readUInt32BE(at);
    if (png.toString('latin1', at + 4, at + 8) === 'IDAT') packed.push(png.subarray(at + 8, at + 8 + size));
  }
  const data = inflateSync(Buffer.concat(packed));
  const row = width * step;
  const out = new Uint8Array(row * height);
  for (let y = 0, from = 0, at = 0; y < height; y++) {
    // Each row says how it was guessed from its neighbours, and holds what the guess was off by.
    const kind = data[from++];
    for (let x = 0; x < row; x++, at++) {
      const left = x < step ? 0 : out[at - step];
      const up = y ? out[at - row] : 0;
      const corner = x < step || !y ? 0 : out[at - row - step];
      const [a, b, c] = kind === 4 ? [Math.abs(up - corner), Math.abs(left - corner), Math.abs(left + up - 2 * corner)] : [0, 0, 0];
      out[at] = data[from++] + [0, left, up, (left + up) >> 1, a <= b && a <= c ? left : b <= c ? up : corner][kind];
    }
  }
  return (x: number, y: number) => [0, 1, 2].map((channel) => out[(y * width + x) * step + channel]);
}

export async function openPage({ edits = {}, sheet = css }: { edits?: Edits; sheet?: string } = {}) {
  const script = await bundle(edits);
  const server = Bun.serve({
    port: 0,
    routes: {
      '/app.js': new Response(script, { headers: { 'content-type': 'text/javascript' } }),
      '/*': new Response(
        `<!doctype html><meta charset="utf-8"><style id="briar"></style>
         <style>body { margin: 60px; font: 13px/1.25 system-ui; background: var(--briar-page); color: var(--briar-ink) }</style>
         <div id="host"></div><script type="module" src="/app.js"></script>
         <script>/* A link or a form in a demo must not take the page, and its stylesheet, away. */
         for (const type of ['click', 'submit']) addEventListener(type, (event) => (type === 'submit' || event.target.closest?.('a')) && event.preventDefault())</script>`,
        { headers: { 'content-type': 'text/html' } },
      ),
    },
  });
  const view = await openView(server.url.href);
  const page = {
    ...view,
    sheet: (text: string) => view.evaluate(`(document.getElementById('briar').textContent = ${JSON.stringify(holdable(text))}, 0)`),
    close() {
      view.close();
      server.stop(true);
    },
  };
  await view.evaluate(`new Promise((done) => { const wait = () => (window.mount ? done(0) : setTimeout(wait, 5)); wait(); })`);
  await page.sheet(sheet);
  await page.media('light');
  return page;
}

/** Chrome is found the way Bun finds it. Without one, the tests that need a page are skipped. */
export const chrome = await (async () => {
  try {
    const view = new Bun.WebView({ width: 100, height: 100, backend });
    await view.navigate('about:blank');
    view.close();
    return true;
  } catch {
    console.warn('No Chrome was found, so the tests that need a page are skipped.');
    return false;
  }
})();

/** One page for a whole file of tests. */
export function usePage(): { page: Page } {
  const shared = {} as { page: Page };
  if (chrome) {
    beforeAll(async () => void (shared.page = await openPage()), 60_000);
    afterAll(() => shared.page?.close());
  }
  return shared;
}

/**
 * Something that is true of what ships. `check` returns the cases where it is not, and
 * must return none. Then it is made false, in the stylesheet or in the source, and `check`
 * must find that: a test that cannot fail is not a test.
 */
export function holds(
  name: string,
  shared: { page: Page },
  breakIt: ((css: string) => string) | Edits,
  check: (page: Page) => Promise<string[]>,
) {
  const run = async () => {
    const { page } = shared;
    await page.media('light');
    expect(await check(page), 'as shipped').toEqual([]);
    await page.media('light');
    if (typeof breakIt === 'function') {
      const broken = breakIt(css);
      expect(broken, 'there is nothing left to break').not.toBe(css);
      await page.sheet(broken);
      try {
        expect(await check(page), 'when broken').not.toEqual([]);
      } finally {
        await page.sheet(css);
      }
    } else {
      const other = await openPage({ edits: breakIt });
      try {
        expect(await check(other), 'when broken').not.toEqual([]);
      } finally {
        other.close();
      }
    }
  };
  test.skipIf(!chrome)(name, run, 30_000);
}

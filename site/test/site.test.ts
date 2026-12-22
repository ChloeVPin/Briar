/**
 * The built site: every bug it has had, and what its pages promise. Needs `next build` to
 * have run, and a Chrome. The site is served through a door that can change what comes
 * through it, so a bug is put back without building the site again.
 */
import { afterAll, beforeAll, expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chrome, openView } from '../../packages/briar/test/page';

const site = join(import.meta.dir, '..');
const built = existsSync(join(site, '.next/BUILD_ID'));
if (!built) console.warn('The site is not built, so its tests are skipped. Run `bun run build` first.');

/** What comes through the door instead. A file of which nothing is left is not there. */
type Edit = (path: string, text: string) => string;
const asItIs: Edit = (_, text) => text;
let edit = asItIs;
let server: Bun.Subprocess<'ignore', 'pipe', 'inherit'>;
let door: Bun.Server<undefined>;
let phone: Awaited<ReturnType<typeof openView>>;
let origin = '';
let paths: string[] = [];

/** What a page reports as an error, from its first script on. */
const LISTEN = `<script>window.errors=[];addEventListener('error',(e)=>errors.push(e.message||'failed: '+(e.target.src||e.target.href)),true);addEventListener('unhandledrejection',(e)=>errors.push(String(e.reason)));console.error=(...a)=>errors.push(a.join(' '))</script>`;

beforeAll(async () => {
  if (!built || !chrome) return;
  server = Bun.spawn(['./node_modules/.bin/next', 'start', '-p', '0'], { cwd: site, stdin: 'ignore', stdout: 'pipe', stderr: 'inherit' });
  let said = '';
  for await (const part of server.stdout) {
    said += new TextDecoder().decode(part);
    if (/Ready/.test(said)) break;
  }
  const behind = /http:\/\/localhost:\d+/.exec(said)![0];
  door = Bun.serve({
    port: 0,
    async fetch(request) {
      const { pathname, search } = new URL(request.url);
      const response = await fetch(behind + pathname + search, { headers: request.headers, redirect: 'manual' });
      const headers = new Headers(response.headers);
      for (const name of ['content-encoding', 'content-length', 'transfer-encoding']) headers.delete(name);
      const type = headers.get('content-type') ?? '';
      if (!/html|css|javascript/.test(type)) return new Response(response.body, { status: response.status, headers });
      headers.set('cache-control', 'no-store');
      const text = edit(pathname, await response.text());
      if (!text) return new Response(null, { status: 404 });
      return new Response(type.includes('html') ? text.replace('<head>', `<head>${LISTEN}`) : text, { status: response.status, headers });
    },
  });
  origin = door.url.origin;
  paths = Array.from((await (await fetch(`${origin}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]).pathname);
  phone = await openView(origin);
  // A window cannot be this narrow, but a page can be told that it is.
  await phone.view.resize(320, 568);
}, 60_000);

afterAll(() => {
  phone?.close();
  door?.stop(true);
  server?.kill();
});

/** True of the site as built, on every page, and noticed when it is made false on one. */
function holds(name: string, breakIt: Edit, check: (pages: string[]) => Promise<string[]>, one = '/docs/components/tooltip') {
  test.skipIf(!built || !chrome)(name, async () => {
    expect(await check(paths), 'as built').toEqual([]);
    edit = breakIt;
    visits = new Map();
    try {
      expect(await check([one]), 'when broken').not.toEqual([]);
    } finally {
      edit = asItIs;
      visits = kept;
      await phone.view.resize(320, 568);
    }
  }, 120_000);
}

/** What someone uses, by the role it is announced with. */
const USED = /^(button|link|textbox|searchbox|combobox|checkbox|radio|switch|slider|spinbutton|menuitem|tab|option|listbox|dialog|navigation)$/;

/** What a screen reader is given that says too little: something to use without a name, or a link that is called a button. */
async function unclear() {
  const { nodes } = (await phone.view.cdp('Accessibility.getFullAXTree')) as { nodes: { ignored: boolean; role?: { value: string }; name?: { value: string } }[] };
  const nameless = nodes.filter(({ ignored, role, name }) => !ignored && USED.test(role?.value ?? '') && !name?.value.trim()).map(({ role }) => `a ${role!.value} has no name`);
  return [...nameless, ...(await phone.run(() => Array.from(document.querySelectorAll('a[href][role=button]'), (link) => `the link ${link.textContent} is called a button`)))];
}

/** One look at a page on the smallest phone: what it reports, asks for and shows. */
async function look(path: string) {
  await phone.media('touch', 'light');
  await phone.view.navigate(origin + path);
  const seen = await phone.run(async () => {
    const idle = () => new Promise((done) => requestIdleCallback(done, { timeout: 500 }));
    await document.fonts.ready;
    await idle();
    await idle();
    const top = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().bottom ?? Infinity;
    return {
      errors: (window as any).errors as string[],
      // The page and each piece of text on it: a word that runs into the margin is too long, even where the page still fits.
      over: Math.max(...Array.from(document.querySelectorAll('html, main :is(h1, h2, h3, p, li, dt, dd):not(.demo *, .sr-only)'), (box) => box.scrollWidth - box.clientWidth)),
      heading: top('h1'),
      headings: Array.from(document.querySelectorAll('.article > h2'), (heading) => heading.textContent!),
      links: Array.from(document.querySelectorAll('a'), (link) => [link.textContent!, link.getAttribute('href')!]),
      demo: document.querySelector('.demo pre')?.textContent ?? '',
      // Safari draws a list's bullet with the font. Chrome does not, so it is asked whether it could.
      bullet: document.fonts.check(`1em ${getComputedStyle(document.body).fontFamily}`, '•'),
      // Everything it asked for, whether or not the browser had it already.
      asked: performance.getEntriesByType('resource').map(({ name }) => new URL(name).pathname),
    };
  });
  return { ...seen, path, unclear: await unclear() };
}

type Look = Awaited<ReturnType<typeof look>>;
const kept = new Map<string, Look>();
let visits = kept;
async function each(pages: string[], judge: (seen: Look) => string[]) {
  const found: string[] = [];
  for (const path of pages) {
    if (!visits.has(path)) visits.set(path, await look(path));
    found.push(...judge(visits.get(path)!).map((problem) => `${path}: ${problem}`));
  }
  return found;
}

const inCss = (from: string | RegExp, to: string): Edit => (path, text) => (path.endsWith('.css') ? text.replace(from, to) : text);
const inHtml = (from: string | RegExp, to: string): Edit => (path, text) => (/\.\w+$/.test(path) ? text : text.replace(from, to));
const inScript = (from: string | RegExp, to: string): Edit => (path, text) => (path.endsWith('.js') ? text.replaceAll(from, to) : text);
const moreCss = (rule: string) => inHtml('</head>', `<style>${rule}</style></head>`);

/* ── Every page ─────────────────────────────────────────────────────────────── */

holds('no page reports an error, and the browser agrees with what the server sent', inHtml(/<h1[^>]*>/, '$&Not '), (pages) => each(pages, ({ errors }) => errors));

holds('every page fits a phone 320px wide, margins and all', moreCss('.article p code { white-space: nowrap !important }'), (pages) => each(pages, ({ over }) => (over > 0 ? [`${over}px too wide`] : [])), '/docs/components/navigation-menu');

holds('a page opens on its own heading, not on navigation', moreCss('.doc-nav { display: block !important }'), (pages) => each(pages, ({ heading }) => (heading > 568 ? [`the heading ends ${Math.round(heading)}px down`] : [])));

holds('a page fetches one font, an eighth of its original', inHtml(/(<p class="lede">)/, '$1Ж'), (pages) => each(pages, ({ asked }) => {
  const fonts = asked.filter((path) => /\.woff2/.test(path));
  return fonts.length === 1 && /Allo-Basic/.test(fonts[0]) ? [] : [`fetches ${fonts}`];
}));

holds('a list’s bullet is in that font, where Safari looks for it', (path, text) => inCss('U+2022,', '')(path, inCss('U+2023-', 'U+2022-')(path, text)), (pages) => each(pages, ({ bullet }) => (bullet ? [] : ['a bullet needs the big font'])));

holds('a page does not fetch the pages it links to, past the few in its header', inHtml('</body>', `${Array.from({ length: 12 }, (_, index) => `<img src="/docs/components/x${index}">`).join('')}</body>`), (pages) => each(pages, ({ asked }) => {
  const others = new Set(asked.filter((path) => path.startsWith('/docs')));
  return others.size > 4 ? [`fetches ${[...others]}`] : [];
}));

/* One route draws every guide, and a header links to it. What runs on one guide must not come with the others. */
const STUDIO = built ? readdirSync(join(site, '.next/static/chunks')).filter((file) => file.endsWith('.js') && readFileSync(join(site, '.next/static/chunks', file), 'utf8').includes('briar-print-studio')) : [];
holds('the print studio is only fetched by the two pages it is on', inHtml('</head>', `<script async src="/_next/static/chunks/${STUDIO[0]}"></script></head>`), (pages) => each(pages, ({ path, asked }) => (['/', '/docs/print-studio'].includes(path) || !asked.some((one) => STUDIO.some((file) => one.endsWith(file))) ? [] : ['fetches the studio'])));

/* The dialog, the list of every page and the knobs are for the few who open them. */
const LATE = built ? readdirSync(join(site, '.next/static/chunks')).filter((file) => file.endsWith('.js') && /finder-results|"site-menu"|"finish-popup"/.test(readFileSync(join(site, '.next/static/chunks', file), 'utf8'))) : [];
holds('what the header opens is not fetched before it is reached for', inHtml('</head>', `<script async src="/_next/static/chunks/${LATE[0]}"></script></head>`), (pages) => each(pages, ({ asked }) => (LATE.length && !asked.some((one) => LATE.some((file) => one.endsWith(file))) ? [] : ['fetches it'])));

holds('whatever can be used has a name, and a link is a link', inHtml(/ aria-label="[^"]*"/g, ''), (pages) => each(pages, ({ unclear }) => unclear));

holds('what is called Components leads to the list of them', inHtml(/href="\/docs\/components"/g, 'href="/docs/components/button"'), (pages) => each(pages, ({ links }) => links.filter(([text, href]) => /^(all |browse )?components$/i.test(text) && href !== '/docs/components').map(([text, href]) => `${text} leads to ${href}`)));

/* ── What the site does ─────────────────────────────────────────────────────── */

const settle = (time = 60) => new Promise((done) => setTimeout(done, time));

/** Presses a button in the header, and waits for what it opens: that is only fetched then. */
const opens = (button: string, popup: string) =>
  phone.run(async (button, popup) => {
    document.querySelector<HTMLElement>(button)!.click();
    for (let wait = 0; wait < 60 && !document.querySelector(popup); wait++) await new Promise((next) => setTimeout(next, 50));
    await new Promise((next) => setTimeout(next, 400));
  }, button, popup);

/** Follows the link to a page in the rail, as opposed to loading that page. */
const go = (path: string) =>
  phone.run(async (path) => {
    document.querySelector<HTMLElement>(`.doc-nav a[href="${path}"]`)!.click();
    for (let wait = 0; wait < 60 && location.pathname !== path; wait++) await new Promise((next) => setTimeout(next, 50));
    await new Promise((next) => setTimeout(next, 100));
  }, path);

/*
 * The stylesheet is written with light-dark(). At other build targets it is rewritten into
 * a media query, which follows the system and cannot see the button.
 */
holds('the button for light and dark works against the system, and is remembered', inCss(/light-dark\(((?:[^(),]|\([^()]*\))+),((?:[^(),]|\([^()]*\))+)\)/g, '$1'), async () => {
  const found: string[] = [];
  for (const system of ['light', 'dark'] as const) {
    await phone.view.resize(1000, 700);
    await phone.media(system);
    await phone.view.navigate(`${origin}/docs/tokens`);
    const shade = () => phone.run(() => getComputedStyle(document.querySelector('.root')!).backgroundColor);
    /** The colour the browser gives its own bar: that of the first tag that applies. */
    const bar = () =>
      phone.run(() => {
        const probe = document.body.appendChild(document.createElement('i'));
        probe.style.color = Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')).find(({ media }) => matchMedia(media).matches)!.content;
        return getComputedStyle(probe).color;
      });
    const press = () => phone.run(() => document.querySelector<HTMLElement>('[aria-label^="Switch between light"]')!.click());
    await phone.run(() => localStorage.clear());
    await phone.view.navigate(`${origin}/docs/tokens`);
    await settle();
    const before = await shade();
    await press();
    const after = await shade();
    if (before === after) found.push(`on a ${system} system the page stays ${before}`);
    await go('/docs/motion');
    if ((await bar()) !== after) found.push(`on a ${system} system the browser’s bar is ${await bar()}, and the page ${after}`);
    await phone.view.navigate(`${origin}/docs/colour`);
    await settle();
    for (const colour of [await shade(), await bar()]) if (colour !== after) found.push(`on a ${system} system the next page is ${colour}`);
    await phone.run(() => localStorage.clear());
  }
  return found;
});

holds('the knobs in the header turn every page, until the site is loaded again', moreCss('.finish-trigger { display: none }'), async () => {
  await phone.view.resize(1200, 800);
  await phone.media('light');
  await phone.view.navigate(`${origin}/docs/tokens`);
  await settle();
  const found = await phone.run(async () => {
    const until = async (done: () => unknown) => {
      for (let wait = 0; wait < 60 && !done(); wait++) await new Promise((next) => setTimeout(next, 50));
      return done();
    };
    const button = document.querySelector<HTMLElement>('.finish-trigger');
    if (!button?.offsetWidth) return ['there is no button'];
    const corner = () => getComputedStyle(button).borderTopLeftRadius;
    const radius = () => document.querySelectorAll<HTMLInputElement>('.finish-popup input[type=range]')[1];
    button.click();
    if (!(await until(radius))) return ['the button opens no knobs'];
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(radius(), '0');
    radius().dispatchEvent(new Event('change', { bubbles: true }));
    if (corner() !== '0px') return [`at a radius of 0 a button's corner is ${corner()}`];
    document.querySelector<HTMLElement>('.doc-nav a[href="/docs/colour"]')!.click();
    await until(() => location.pathname === '/docs/colour');
    return corner() === '0px' ? [] : [`on the next page it is ${corner()}`];
  });
  await phone.view.navigate(`${origin}/docs/colour`);
  if (await phone.run(() => document.documentElement.hasAttribute('style'))) found.push('it is still there when the site is loaded again');
  return found;
});

holds('on a phone the menu lists every page and opens on the one you are on', moreCss('.menu-trigger { display: none }'), async () => {
  const found: string[] = [];
  for (const path of ['/docs/internal-motion', '/docs/examples/checklist', '/docs/components/tooltip']) {
    await phone.media('touch', 'light');
    await phone.view.navigate(origin + path);
    await settle();
    const seen = await phone.run(async () => {
      const button = document.querySelector<HTMLElement>('.menu-trigger');
      if (!button?.offsetWidth) return null;
      button.click();
      for (let wait = 0; wait < 60 && !document.querySelector('.site-menu'); wait++) await new Promise((done) => setTimeout(done, 50));
      await new Promise((done) => setTimeout(done, 300));
      const menu = document.querySelector('.site-menu')!;
      const [box, here] = [menu, menu.querySelector('[aria-current]')!].map((element) => element.getBoundingClientRect());
      const list = menu.querySelector('.doc-links')!;
      list.scrollTop = 0;
      Array.from(menu.querySelectorAll('button')).at(-1)!.click();
      let jumped = 0;
      for (let frame = 0; frame < 4; frame++) jumped = Math.max(jumped, await new Promise<number>((done) => requestAnimationFrame(() => done(list.scrollTop))));
      return { links: Array.from(menu.querySelectorAll('a'), (link) => link.getAttribute('href')), shown: here.top >= box.top && here.bottom <= box.bottom, jumped };
    });
    if (!seen) found.push(`${path}: there is no menu`);
    else {
      found.push(...paths.filter((page) => page !== '/' && !seen.links.includes(page)).map((page) => `${path}: the menu leaves out ${page}`));
      if (!seen.shown) found.push(`${path}: the menu does not open on it`);
      if (seen.jumped) found.push(`${path}: the list jumps by ${seen.jumped}px as the menu closes`);
    }
  }
  return found;
});

/* The router leaves the focus on the link, which can be fifty stops before the page it led to. */
holds('the keyboard goes on from the page that a link led to', inScript('getElementById("content")', 'getElementById("nothing")'), async () => {
  await phone.view.resize(1200, 800);
  await phone.media('light');
  await phone.view.navigate(`${origin}/docs/tokens`);
  await settle(200);
  const found: string[] = [];
  const at = () => phone.run(() => document.activeElement!.id || document.activeElement!.localName);
  await go('/docs/colour');
  if ((await at()) !== 'content') found.push(`from the rail it is on ${await at()}`);
  await opens('.finder-trigger', '.finder');
  await phone.run(() => document.querySelector<HTMLElement>('.finder a[href="/docs/motion"]')!.click());
  await settle(1000);
  if ((await at()) !== 'content') found.push(`from the search it is on ${await at()}`);
  return found;
});

/* A page left open while the site is published again asks for a search that is gone. Pressing the button did nothing. */
holds('a page older than the site is loaded again when it needs a file that is gone', inScript('fetch(location.href,{method:"HEAD",cache:"no-store"})', 'Promise.reject()'), async () => {
  const site = edit;
  const loaded = () => phone.run(() => performance.timeOrigin);
  await phone.view.resize(1200, 800);
  await phone.view.navigate(`${origin}/docs/tokens`);
  await settle(200);
  const before = await loaded();
  edit = (path, text) => (LATE.some((file) => path.endsWith(file)) ? '' : site(path, text));
  await phone.run(() => document.querySelector<HTMLElement>('.finder-trigger')!.click());
  await settle(1500);
  edit = site;
  if ((await loaded()) === before) return ['nothing happens'];
  await opens('.finder-trigger', '.finder');
  return (await phone.run(() => Boolean(document.querySelector('.finder')))) ? [] : ['it is loaded again, and the search still does not open'];
});

test.skipIf(!built || !chrome)('an address that is cut short, or an old one, leads to a page', async () => {
  for (const path of ['/docs', '/docs/examples', '/examples']) {
    const { status, url } = await fetch(origin + path);
    expect([path, status, paths.includes(new URL(url).pathname)]).toEqual([path, 200, true]);
  }
});

/* It is two screens down, and was fetched before anything on the screen had been. */
holds('the photograph on the home page waits until someone is near', inHtml('src="/earth-studies/dunes.webp" alt="" loading="lazy"', 'src="/earth-studies/dunes.webp" alt=""'), async () => {
  await phone.view.resize(1280, 800);
  await phone.media('light');
  await phone.view.navigate(origin);
  await settle(600);
  return phone.run(async () => {
    if (performance.getEntriesByType('resource').some(({ name }) => name.endsWith('/dunes.webp'))) return ['it is fetched at once'];
    document.getElementById('studio')!.scrollIntoView();
    const print = document.querySelector('[aria-label="Print studio"] canvas')!;
    for (let wait = 0; wait < 60; wait++) {
      if (getComputedStyle(print).visibility === 'visible') return [];
      await new Promise((next) => setTimeout(next, 50));
    }
    return ['it is never drawn'];
  });
});

holds('a button that disables itself keeps the focus', inScript('focusableWhenDisabled:!0', 'focusableWhenDisabled:!1'), async () => {
  await phone.view.resize(1200, 800);
  await phone.view.navigate(`${origin}/docs/tokens`);
  await settle(200);
  await phone.run(() => document.querySelector<HTMLElement>('.finish [aria-label=Green]')!.click());
  await settle();
  const at = await phone.run(async () => {
    const reset = Array.from(document.querySelectorAll<HTMLElement>('.finish button')).find(({ textContent }) => textContent === 'Reset')!;
    reset.focus();
    reset.click();
    await new Promise((next) => setTimeout(next, 100));
    return document.activeElement!.textContent;
  });
  return at === 'Reset' ? [] : ['the focus is lost'];
});

/* The two lists beside a page scroll by themselves. What was below the window took the focus, and the page went there. */
holds('the lists beside a page end where the window does', moreCss('.toc { box-sizing: content-box !important }'), async () => {
  await phone.view.resize(1440, 700);
  await phone.media('light');
  await phone.view.navigate(`${origin}/docs/components/combobox`);
  await settle(200);
  return phone.run(() =>
    ['.doc-nav', '.toc'].flatMap((list) => {
      const over = document.querySelector(list)!.getBoundingClientRect().bottom - innerHeight;
      return over > 0 ? [`${list} ends ${over}px under it`] : [];
    }),
  );
});

/* The tray is darker than the page, and two of the inks are only just dark enough for the page. */
holds('every ink can be read on a tray', inCss(/--briar-danger-ink:light-dark\(#c4322a,\s*#f0776d\);?/, ''), async () => {
  const found: string[] = [];
  for (const scheme of ['light', 'dark'] as const) {
    await phone.media(scheme);
    await phone.view.navigate(`${origin}/docs/components/form`);
    found.push(...(await phone.run((scheme) => {
      const tray = document.querySelector<HTMLElement>('.demo-stage')!;
      const probe = tray.appendChild(document.createElement('i'));
      const light = (colour: string) => {
        probe.style.color = colour;
        const text = getComputedStyle(probe).color;
        const [r, g, b] = text.match(/[\d.]+/g)!.map((part) => Number(part) / (text.startsWith('color') ? 1 : 255)).map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05;
      };
      const ground = light('var(--site-tray)');
      return ['ink', 'ink-2', 'ink-3', 'accent-ink', 'danger-ink'].flatMap((ink) => {
        const ratio = Math.max(light(`var(--briar-${ink})`) / ground, ground / light(`var(--briar-${ink})`));
        return ratio >= 4.5 ? [] : [`${scheme}: ${ink} is ${ratio.toFixed(2)}:1`];
      });
    }, scheme)));
  }
  return found;
});

holds('a copy that fails says so where it can be read', moreCss('.copy { position: relative !important }'), async () => {
  const found: string[] = [];
  for (const width of [320, 390, 1200]) {
    await phone.view.resize(width, 700);
    for (const [path, button] of [['/', '.knobs .copy button'], ['/docs/tokens', '.knobs .copy button'], ['/docs/components/navigation-menu', '.page-tools button']]) {
      await phone.view.navigate(origin + path);
      await settle(200);
      const over = await phone.run(async (button) => {
        navigator.clipboard.write = navigator.clipboard.writeText = () => Promise.reject(new Error('no'));
        document.querySelector<HTMLElement>(button)!.click();
        await new Promise((next) => setTimeout(next, 300));
        const note = document.querySelector('.copy-note')!.getBoundingClientRect();
        return Math.max(-note.left, note.right - innerWidth);
      }, button);
      if (over > 0) found.push(`${path} at ${width}px: ${Math.round(over)}px of it are off the screen`);
    }
  }
  return found;
});

/* The edge of the screen fell between two columns, and nothing said that there were more. */
holds('a table that goes on past the screen fades there', moreCss('.table-scroll { animation: none !important }'), async () => {
  await phone.media('touch', 'light');
  const found: string[] = [];
  for (const path of ['/docs/colour', '/docs/tokens', '/docs/postures']) {
    await phone.view.navigate(origin + path);
    await settle(200);
    found.push(...(await phone.run(async () => {
      const plain = (table: HTMLElement) => getComputedStyle(table).maskPosition === '0px 0px';
      const wide = Array.from(document.querySelectorAll<HTMLElement>('.table-scroll')).filter((table) => table.scrollWidth > table.clientWidth);
      const before = wide.filter(plain).length;
      for (const table of wide) table.scrollLeft = table.scrollWidth;
      await new Promise((next) => setTimeout(next, 200));
      const after = wide.filter((table) => !plain(table)).length;
      return [...(before ? [`${before} of ${wide.length} do not`] : []), ...(after ? [`${after} of ${wide.length} still do at the end`] : [])];
    })).map((problem) => `${path}: ${problem}`));
  }
  return found;
});

/** Writes in a field as a hand does, as far as React can tell. */
const write = (selector: string, text: string) =>
  phone.run((selector, text) => {
    const field = document.querySelector<HTMLInputElement>(selector)!;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, text);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  }, selector, text);

/* Eleven components have no other name, and "undefined" was written into what is said of them. */
holds('the list of components is narrowed to what was asked for', inHtml(/(performs an action\. raised )/g, '$1undefined'), async () => {
  await phone.view.navigate(`${origin}/docs/components`);
  await settle(200);
  const found: string[] = [];
  for (const [typed, names] of Object.entries({ undefined: '', form: 'Form', otp: 'OTP Field', modal: 'Alert Dialog,Dialog' })) {
    await write('#index-query', typed);
    await settle();
    const shown = await phone.run(() => `${Array.from(document.querySelectorAll('.plate strong'), (name) => name.textContent)}`);
    if (shown !== names) found.push(`${typed} finds ${shown || 'nothing'}`);
  }
  return found;
});

/* In Japanese or Chinese the first Enter ends a word. */
holds('in the search, the Enter that ends a word does not open a page', inScript('.nativeEvent.isComposing', '.nativeEvent.nothing'), async () => {
  await phone.view.resize(1000, 700);
  await phone.media('light');
  await phone.view.navigate(`${origin}/docs/motion`);
  await settle(200);
  await opens('.finder-trigger', '.finder');
  await phone.run(() => document.querySelector('.finder input')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, isComposing: true })));
  await settle(600);
  const place = await phone.run(() => location.pathname);
  return place === '/docs/motion' ? [] : [`it opens ${place}`];
});

/* The list is longer than any window. */
holds('the rail shows the page you are on', moreCss('.doc-nav { overflow: clip !important }'), async () => {
  await phone.view.resize(1200, 700);
  await phone.media('light');
  const found: string[] = [];
  for (const path of ['/docs/tokens', '/docs/components/dialog', '/docs/components/tooltip']) {
    await phone.view.navigate(origin + path);
    await settle(200);
    const shown = await phone.run(() => {
      const rail = document.querySelector('.doc-nav')!;
      const [box, here] = [rail, rail.querySelector('[aria-current]')!].map((element) => element.getBoundingClientRect());
      return here.top >= box.top && here.bottom <= box.bottom;
    });
    if (!shown) found.push(`${path} is out of sight in it`);
  }
  return found;
});

/* Nothing but the colour of the root element is painted where the scrollbar was. */
holds('an open dialog dims the gutter of the scrollbar as well', inCss(/html:has\(\.briar-backdrop-dim[^{]*\{[^}]*\}/, ''), async () => {
  await phone.view.resize(1000, 700);
  await phone.media('light');
  await phone.view.navigate(`${origin}/docs/tokens`);
  await settle(200);
  await opens('.finder-trigger', '.finder');
  const [root, page] = await phone.run(() => [document.documentElement, document.querySelector('.root')!].map((element) => getComputedStyle(element).backgroundColor));
  return root === page ? [`it stays ${root}`] : [];
});

holds('dark chosen here still prints black on white', inCss('color-scheme:light!important', 'color-scheme:light'), async () => {
  await phone.view.navigate(`${origin}/docs/tokens`);
  await phone.run(() => void (document.documentElement.style.colorScheme = 'dark'));
  await phone.view.cdp('Emulation.setEmulatedMedia', { media: 'print' });
  const ink = await phone.run(() => getComputedStyle(document.querySelector('.article p')!).color);
  await phone.media('light');
  return Math.max(...ink.match(/\d+/g)!.map(Number)) < 100 ? [] : [`the text is ${ink}`];
});

/* The reader's own setting. The header is the widest thing that cannot be made narrower. */
holds('a phone holds the page in text twice as large', inCss(/(\.header-row\{[^}]*)flex-wrap:wrap;?/, '$1'), async () => {
  await phone.view.resize(390, 844);
  await phone.media('touch', 'light');
  await phone.view.cdp('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } });
  const found: string[] = [];
  for (const path of ['/', '/docs/icons', '/docs/components', '/docs/components/toolbar', '/docs/examples/members', '/docs/print-studio']) {
    await phone.view.navigate(origin + path);
    await settle(200);
    const over = await phone.run(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) found.push(`${path}: ${over}px too wide`);
  }
  await phone.view.cdp('Page.setFontSizes', { fontSizes: { standard: 16, fixed: 13 } });
  return found;
});

holds('the search button is the same width whichever shortcut it names', inCss('min-inline-size:2.25rem', 'min-inline-size:0'), async () => {
  await phone.view.resize(1000, 700);
  await phone.media('light');
  await phone.view.navigate(`${origin}/docs/tokens`);
  await settle();
  const widths = await phone.run(() => ['Ctrl K', '⌘K'].map((name) => ((document.querySelector('.finder-trigger kbd')!.textContent = name), document.querySelector<HTMLElement>('.finder-trigger')!.getBoundingClientRect().width)));
  return widths[0] === widths[1] ? [] : [`${widths}`];
});

/* Pasted into a page of an app, a demo that keeps state or hands over a function fails without 'use client'. */
const NEEDS_CLIENT = /\buse[A-Z]\w*\(|\bon[A-Z]\w*=\{|=\{\(?[\w{} ,]*\)? =>|>\s*\{\(/;
holds('a demo is shown whole, and runs as it stands', inHtml(/&#x27;use client&#x27;|'use client'/g, ''), async (pages) => {
  const demos = readdirSync(join(site, 'demos')).map((file) => ({ file, text: readFileSync(join(site, 'demos', file), 'utf8') }));
  const found = demos.filter(({ text }) => NEEDS_CLIENT.test(text) && !text.startsWith("'use client';")).map(({ file }) => `${file} has no 'use client'`);
  return found.concat(await each(pages.filter((path) => path.startsWith('/docs/components/')), ({ path, demo }) => {
    const source = demos.find(({ file }) => file === `${path.split('/').at(-1)}.tsx`)!.text;
    return demo.trim() === source.trim() ? [] : [`shows ${demo.length} characters of ${source.length}`];
  }));
});

/* A finger leaves the last thing it touched hovered. */
holds('nothing is drawn as hovered where nothing hovers', moreCss('.toc a:hover { color: red }'), async () => {
  await phone.view.navigate(`${origin}/docs/tokens`);
  return phone.run(() => {
    const found: string[] = [];
    const walk = (rules: CSSRuleList, held: boolean) => {
      for (const rule of rules as unknown as Iterable<any>) {
        const here = held || (rule instanceof CSSMediaRule && /\(hover:\s*hover\)|\(any-hover:\s*hover\)/.test(rule.conditionText));
        if (!here && /:hover/.test(rule.selectorText ?? '')) found.push(rule.selectorText);
        if (rule.cssRules) walk(rule.cssRules, here);
      }
    };
    for (const sheet of document.styleSheets) walk(sheet.cssRules, false);
    return found;
  });
});

/* A tab that is not looked at gets no frames, and an image in it is not decoded until it does. */
const UNSEEN = '<script>window.requestAnimationFrame=()=>0;HTMLImageElement.prototype.decode=()=>new Promise(()=>{});</script>';
holds('a studio opened in a tab that is not looked at is ready when it is', inHtml('</head>', `${UNSEEN}<script>window.createImageBitmap=()=>new Promise(()=>{})</script></head>`), async () => {
  const before = edit;
  edit = (path, text) => inHtml('</head>', `${UNSEEN}</head>`)(path, before(path, text));
  await phone.view.navigate(`${origin}/docs/print-studio`);
  for (let wait = 0; wait < 40; wait++) {
    const ready = await phone.run(() => getComputedStyle(document.querySelector('canvas')!).visibility === 'visible');
    if (ready) return [];
    await settle(50);
  }
  return ['the photograph never appears'];
});

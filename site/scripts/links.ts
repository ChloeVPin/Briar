/**
 * Link check.
 *
 * Starts from the sitemap of a running site, reads every page in it, and follows every
 * link that stays on the site: pages, files, the Markdown twins and the share images. It
 * fails if one does not answer, or if a link points at a heading that is not on the page
 * it points to.
 *
 *   bun run --cwd site start          (in one terminal, after a build)
 *   bun run --cwd site links          (in another; pass an address to check a different server)
 */
export {};

const origin = (process.argv[2] ?? 'http://localhost:3000').replace(/\/+$/, '');

type Page = { status: number; type: string; ids: Set<string>; links: string[] };
const seen = new Map<string, Promise<Page>>();

function read(path: string): Promise<Page> {
  const known = seen.get(path);
  if (known) return known;
  const page = (async (): Promise<Page> => {
    const response = await fetch(origin + path, { redirect: 'manual' });
    const type = response.headers.get('content-type') ?? '';
    if (response.status >= 300 && response.status < 400) {
      const to = new URL(response.headers.get('location') ?? '/', origin + path);
      return to.origin === origin ? read(to.pathname) : { status: response.status, type, ids: new Set(), links: [] };
    }
    if (!type.includes('text/html')) return { status: response.status, type, ids: new Set(), links: [] };
    const html = await response.text();
    const head = html.slice(0, html.indexOf('</head>'));
    const body = html.slice(html.indexOf('<body'));
    return {
      status: response.status,
      type,
      ids: new Set(Array.from(body.matchAll(/\sid="([^"]+)"/g), (match) => match[1])),
      links: [
        ...Array.from(body.matchAll(/<a\s[^>]*?href="([^"]+)"/g), (match) => match[1]),
        // What the head points at: icons, the manifest, the Markdown twin, the share image.
        ...Array.from(head.matchAll(/<(?:link|meta)\s[^>]*?(?:href|content)="((?:\/|https?:\/\/)[^"]+)"/g), (match) => match[1]),
      ].map((link) => link.replace(/&amp;/g, '&')),
    };
  })();
  seen.set(path, page);
  return page;
}

const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
const start = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]).pathname);
if (!start.length) throw new Error(`No pages in ${origin}/sitemap.xml`);

const problems: string[] = [];
const queue = [...start, '/llms.txt', '/llms-full.txt', '/humans.txt', '/robots.txt', '/manifest.webmanifest'];
const queued = new Set(queue);
let links = 0;

while (queue.length) {
  const path = queue.shift()!;
  const page = await read(path);
  if (page.status !== 200) problems.push(`${path} answered ${page.status}`);
  for (const link of page.links) {
    const url = new URL(link, origin + path);
    // The build writes whole addresses with the site's own URL, which may not be this server.
    const local = url.origin === origin || link.startsWith('/') || /^https?:\/\/localhost(:\d+)?\//.test(link);
    if (!local || url.protocol === 'mailto:') continue;
    links++;
    const target = url.pathname + url.search;
    const there = await read(target);
    if (there.status !== 200) problems.push(`${path} links to ${target}, which answered ${there.status}`);
    else if (url.hash && there.type.includes('text/html') && !there.ids.has(decodeURIComponent(url.hash.slice(1)))) {
      problems.push(`${path} links to ${target}${url.hash}, and that page has nothing with that id`);
    }
    if (there.type.includes('text/html') && !queued.has(url.pathname)) {
      queued.add(url.pathname);
      queue.push(url.pathname);
    }
  }
}

for (const problem of problems) console.error(`✗ ${problem}`);
if (problems.length) {
  console.error(`\n${problems.length} problems in ${seen.size} addresses.`);
  process.exit(1);
}
console.log(`Link check passed: ${seen.size} addresses answered, ${links} links followed from ${queued.size} pages.`);

import { absolute, site } from '@/content/site';
import { markdownRoutes, pageMarkdown } from '@/lib/markdown';

export const dynamic = 'force-static';

/** Every page of the docs in one file, each under the address it came from. */
export async function GET() {
  const pages = await Promise.all(
    markdownRoutes().map(async (route) => `<!-- ${absolute(`/docs/${route.join('/')}`)} -->\n\n${await pageMarkdown(route)}`),
  );
  const head = `# ${site.name}\n\n> ${site.description}\n\nEvery page of the documentation, one after another. A map of them is at ${absolute('/llms.txt')}.`;
  return new Response([head, ...pages].join('\n\n---\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

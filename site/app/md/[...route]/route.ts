import { markdownRoutes, pageMarkdown } from '@/lib/markdown';

/*
 * Every page of the docs as Markdown. A rewrite in next.config.ts serves this at the
 * page's own address with `.md` on the end: /docs/tokens.md.
 */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownRoutes().map((route) => ({ route }));
}

export async function GET(_: Request, { params }: { params: Promise<{ route: string[] }> }) {
  const markdown = await pageMarkdown((await params).route);
  if (markdown === null) return new Response('Not found\n', { status: 404 });
  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      // The page for people is the one a search engine should list.
      'X-Robots-Tag': 'noindex',
    },
  });
}

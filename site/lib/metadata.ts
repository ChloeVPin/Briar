import type { Metadata } from 'next';
import { absolute, site } from '@/content/site';

/**
 * What a page tells a search engine and a share card about itself: its own address as
 * the canonical one, its Markdown twin, and a title and sentence of its own. A page's
 * Open Graph block replaces the layout's whole, so every field is given here.
 */
export function pageMetadata({
  title,
  description,
  path,
  markdown = path.startsWith('/docs/'),
}: {
  title: string;
  description: string;
  path: string;
  /** Whether the page is also served as Markdown at the same address with `.md`. */
  markdown?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: markdown ? { 'text/markdown': `${path}.md` } : undefined,
    },
    openGraph: {
      type: 'article',
      siteName: site.name,
      locale: 'en',
      title: `${title} · ${site.name}`,
      description,
      url: path,
    },
    twitter: { card: 'summary_large_image', creator: site.author.handle, title: `${title} · ${site.name}`, description },
  };
}

/** A breadcrumb trail and an article, in the vocabulary search engines read. */
export function articleJsonLd({ title, description, path, trail }: { title: string; description: string; path: string; trail: [name: string, path: string][] }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: title,
        description,
        url: absolute(path),
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: site.name, url: absolute('/') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [...trail, [title, path] as [string, string]].map(([name, item], index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
          item: absolute(item),
        })),
      },
    ],
  };
}

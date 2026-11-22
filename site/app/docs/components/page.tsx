import { ArticleHead } from '@/components/article-head';
import { Catalog } from '@/components/catalog';
import { components } from '@/content/components';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Components',
  description: `All ${components.length} components of Base UI ${site.baseUi}, finished by Briar. Each has a working example over its source, what Briar decides for it, and the reference for every part.`,
  path: '/docs/components',
});

export default function ComponentIndex() {
  return (
    <>
      <ArticleHead title="Components" path="/docs/components" />
      <p className="lede">
        All {components.length} entry points of Base UI {site.baseUi}. Each page has a live example over the file that
        renders it, what Briar decides for that component, and the reference for every part.
      </p>
      <Catalog items={components.map(({ slug, name, summary, posture }) => ({ slug, name, summary, posture }))} />
    </>
  );
}

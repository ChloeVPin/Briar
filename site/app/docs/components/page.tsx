import { ArticleHead } from '@/components/article-head';
import { ComponentIndex } from '@/components/component-index';
import { Plate } from '@/components/plate';
import { components } from '@/content/components';
import { also } from '@/content/navigation';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Components',
  description: `All ${components.length} components of Base UI ${site.baseUi}, finished by Briar. Each has a working example over its source, what Briar decides for it, and the reference for every part.`,
  path: '/docs/components',
});

export default function Components() {
  return (
    <main id="content" tabIndex={-1} className="article">
      <ArticleHead title="Components" path="/docs/components" />
      <p className="lede">
        All {components.length} of Base UI {site.baseUi}. Each has a live example over its source, what Briar decides
        for it, and the reference for every part.
      </p>
      <ComponentIndex
        items={components.map((component) => ({
          slug: component.slug,
          text: `${component.summary} ${component.posture} ${also[component.slug] ?? ''}`.toLowerCase(),
          plate: <Plate component={component} />,
        }))}
      />
    </main>
  );
}

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ApiReference } from '@/components/api-reference';
import { ArticleHead } from '@/components/article-head';
import { CodeBlock } from '@/components/code-block';
import { DemoFrame } from '@/components/demo-frame';
import { JsonLd } from '@/components/json-ld';
import { Rich } from '@/components/rich';
import { getApi } from '@/content/api';
import { components, getComponent, importName, internalMotion } from '@/content/components';
import { site } from '@/content/site';
import { demos } from '@/demos';
import { articleJsonLd, pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return components.map((component) => ({ slug: component.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const component = getComponent((await params).slug);
  if (!component) return {};
  return pageMetadata({
    title: component.name,
    description: `${component.summary} ${component.notes[0]}`.replace(/`/g, ''),
    path: `/docs/components/${component.slug}`,
  });
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const component = getComponent(slug);
  const Demo = demos[slug];
  if (!component || !Demo) notFound();

  const source = (await readFile(path.join(process.cwd(), 'demos', `${slug}.tsx`), 'utf8')).trim();
  const reference = `https://base-ui.com/react/components/${component.base}`;
  const name = importName(component);
  const api = getApi(component.base, name);
  const position = components.indexOf(component);
  const previous = components[position - 1];
  const next = components[position + 1];
  const address = `/docs/components/${slug}`;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: component.name,
          description: component.summary,
          path: address,
          trail: [
            [site.name, '/'],
            ['Components', '/docs/components'],
          ],
        })}
      />
      <ArticleHead title={component.name} path={address} />
      <p className="lede">{component.summary}</p>

      <DemoFrame preview={<Demo />} code={<CodeBlock code={source} bare />} source={source} filename={`${slug}.tsx`} />

      <h2 id="anatomy">Anatomy</h2>
      <p>
        The parts and props are those of Base UI’s <code>{`@base-ui/react/${component.base}`}</code>. Change the package
        name and the finish comes with it.
      </p>
      <CodeBlock code={api?.anatomy ?? `import { ${name} } from '${site.package}/${component.base}';`} />

      <h2 id="decides">What Briar decides</h2>
      <ul>
        {component.notes.map((note) => (
          <li key={note}>
            <Rich text={note} />
          </li>
        ))}
      </ul>

      {internalMotion[slug] ? (
        <>
          <h2 id="internal-motion">Internal motion</h2>
          <p>
            Off by default. With <code>--briar-internal-motion: 1</code>: {internalMotion[slug]}{' '}
            <Link href="/docs/internal-motion">See it off and on</Link>.
          </p>
        </>
      ) : null}

      {component.additions ? (
        <>
          <h2 id="additions">Beyond Base UI</h2>
          <p>Everything here is optional. Whatever you pass yourself wins.</p>
          <ul>
            {component.additions.map((addition) => (
              <li key={addition}>
                <Rich text={addition} />
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {api?.parts.length ? (
        <>
          <h2 id="api">API reference</h2>
          <p>
            Every part, with its props, the data attributes it carries and the CSS variables it sets. This is Base UI{' '}
            {site.baseUi}’s own reference, read from the installed package, because the parts are Base UI’s.{' '}
            <a href={reference}>The same component on base-ui.com</a>
          </p>
          <ApiReference api={api} />
        </>
      ) : null}

      <nav className="pager" aria-label="Neighbouring components">
        {previous ? (
          <Link href={`/docs/components/${previous.slug}`}>
            <small>Previous</small>
            {previous.name}
          </Link>
        ) : null}
        {next ? (
          <Link href={`/docs/components/${next.slug}`}>
            <small>Next</small>
            {next.name}
          </Link>
        ) : null}
      </nav>
    </>
  );
}

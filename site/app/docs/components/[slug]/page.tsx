import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ApiReference, partsOf } from '@/components/api-reference';
import { CodeBlock } from '@/components/code-block';
import { Demo } from '@/components/demo';
import { DemoFrame } from '@/components/demo-frame';
import { DocPage } from '@/components/doc-page';
import { Plate } from '@/components/plate';
import { getApi } from '@/content/api';
import { components, getComponent, importName } from '@/content/components';
import { live } from '@/content/doc';
import { componentDoc } from '@/content/docs/component';
import { notes } from '@/content/notes';
import { pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return components.map((component) => ({ slug: component.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const component = getComponent((await params).slug);
  if (!component) return {};
  return pageMetadata({
    title: component.name,
    description: `${component.summary} ${notes[component.slug].notes[0]}`.replace(/`/g, ''),
    path: `/docs/components/${component.slug}`,
  });
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const component = getComponent((await params).slug);
  if (!component) notFound();

  const { slug, posture } = component;
  const source = (await readFile(path.join(process.cwd(), 'demos', `${slug}.tsx`), 'utf8')).trim();
  const api = getApi(slug, importName(component));
  const doc = componentDoc(component, api, {
    example: live(
      <DemoFrame
        preview={<Demo slug={slug} />}
        posture={posture}
        code={<CodeBlock code={source} bare />}
        lines={source.split('\n').length}
        filename={`${slug}.tsx`}
      />,
    ),
    reference: live(<ApiReference api={api} />),
  });

  const position = components.indexOf(component);
  const beside = { Previous: components[position - 1], Next: components[position + 1] };
  const pager = live(
    <nav className="pager" aria-label="Neighbouring components">
      {Object.entries(beside).map(([side, neighbour]) => (
        <div key={side}>
          {neighbour ? (
            <>
              <p aria-hidden="true">{side}</p>
              <Plate component={neighbour} before={side} />
            </>
          ) : null}
        </div>
      ))}
    </nav>,
  );

  return (
    <DocPage
      trail={[['Components', '/docs/components']]}
      parts={partsOf(api)}
      doc={{ ...doc, blocks: [...doc.blocks, pager] }}
    />
  );
}

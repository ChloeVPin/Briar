import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '@/components/doc-page';
import { docs, getDoc } from '@/content/docs';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

const PREFIX = 'examples/';

export const dynamicParams = false;

export function generateStaticParams() {
  return docs.filter((doc) => doc.slug.startsWith(PREFIX)).map((doc) => ({ slug: doc.slug.slice(PREFIX.length) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc(PREFIX + (await params).slug);
  return doc ? pageMetadata({ title: doc.title, description: doc.description, path: `/docs/${doc.slug}` }) : {};
}

export default async function Example({ params }: Props) {
  const doc = getDoc(PREFIX + (await params).slug);
  if (!doc) notFound();
  return <DocPage doc={doc} />;
}

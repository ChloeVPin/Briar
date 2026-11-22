import { docs, getDoc } from '@/content/docs';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = `An example built with ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return docs.filter((doc) => doc.slug.startsWith('examples/')).map((doc) => ({ slug: doc.slug.slice('examples/'.length) }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getDoc(`examples/${(await params).slug}`);
  if (!doc) notFound();
  return ogImage({ kicker: doc.section, title: doc.title, summary: doc.hint });
}

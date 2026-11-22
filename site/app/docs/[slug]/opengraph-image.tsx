import { docs, getDoc } from '@/content/docs';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = `A page of the ${site.name} documentation`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return docs.filter((doc) => !doc.slug.includes('/')).map((doc) => ({ slug: doc.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getDoc((await params).slug);
  if (!doc) notFound();
  return ogImage({ kicker: doc.section, title: doc.title, summary: doc.hint });
}

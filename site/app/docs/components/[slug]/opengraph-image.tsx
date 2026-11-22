import { components, getComponent } from '@/content/components';
import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = `A component of ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return components.map((component) => ({ slug: component.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const component = getComponent((await params).slug);
  if (!component) notFound();
  return ogImage({
    kicker: `Component · ${component.posture}`,
    title: component.name,
    summary: component.summary,
  });
}

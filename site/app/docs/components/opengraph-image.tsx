import { components } from '@/content/components';
import { site } from '@/content/site';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = `The components of ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: 'Components', summary: `All ${components.length} in Base UI, each with a working example.` });
}

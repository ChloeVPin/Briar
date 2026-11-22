import { components } from '@/content/components';
import { site } from '@/content/site';
import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = `The components of ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    kicker: 'Guides',
    title: 'Components',
    summary: `All ${components.length} entry points of Base UI ${site.baseUi}, each with a working example and its source.`,
  });
}

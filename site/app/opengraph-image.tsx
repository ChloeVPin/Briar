import { site } from '@/content/site';
import { ogContentType, ogCover, ogSize } from '@/lib/og';

export const alt = `${site.name}. ${site.tagline}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCover();
}

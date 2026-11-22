import type { MetadataRoute } from 'next';
import { components } from '@/content/components';
import { docs } from '@/content/docs';
import { absolute } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/docs/components',
    ...docs.map((doc) => `/docs/${doc.slug}`),
    ...components.map((component) => `/docs/components/${component.slug}`),
  ].map((path) => ({ url: absolute(path) }));
}

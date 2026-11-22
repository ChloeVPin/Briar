import type { MetadataRoute } from 'next';
import { absolute } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // /lab is a test bench and /md is where the .md addresses are served from.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/lab', '/md/'] }],
    sitemap: absolute('/sitemap.xml'),
  };
}

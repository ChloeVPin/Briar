'use client';

import dynamic from 'next/dynamic';
import { components } from '@/content/components';

/**
 * A component's demo, by name. Each is fetched on its own: imported by a server component,
 * all of them would be sent with every page.
 */
const demos = Object.fromEntries(components.map(({ slug }) => [slug, dynamic(() => import(`@/demos/${slug}`))]));

export function Demo({ slug }: { slug: string }) {
  const Live = demos[slug];
  return <Live />;
}

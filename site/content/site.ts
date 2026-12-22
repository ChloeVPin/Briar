import briar from '../../packages/briar/package.json';
import { components } from './components';

/**
 * Where the site is served from. Canonical links, the sitemap, robots.txt, llms.txt and the
 * share images all need a whole address, and none of them can find it out for themselves.
 * A production build is for `home`, wherever it is built; previews point back to it too.
 * SITE_URL overrides it for another host. In development the address is the local server's.
 */
const home = 'https://briar.vercel.app';
const address =
  process.env.SITE_URL ?? (process.env.NODE_ENV === 'production' ? home : `http://localhost:${process.env.PORT ?? 3000}`);

export const site = {
  name: 'Briar',
  tagline: 'Base UI, lightly finished.',
  description: `A React component library: the ${components.length} components of Base UI ${briar.dependencies['@base-ui/react']}, with the same parts and props, finished by one stylesheet.`,
  url: address.replace(/\/+$/, ''),
  /** The name the library is imported by. Provisional until it is published. */
  package: briar.name,
  version: briar.version,
  /** The Base UI release Briar mirrors, read from the library's own dependency. */
  baseUi: briar.dependencies['@base-ui/react'],
  /** Where the source is. Until the package is on npm, this is also how you get it. */
  repository: 'https://github.com/ChloeVPin/Briar',
  /** Who made it, and where to find her. */
  author: { handle: '@chloevalesquez', url: 'https://x.com/chloevalesquez' },
} as const;

/** A path on this site as a whole address. */
export const absolute = (path = '/') => `${site.url}${path === '/' ? '' : path}`;

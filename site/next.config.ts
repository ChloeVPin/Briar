import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@briar-ui/react'],
  redirects: () => [
    // Nothing links to these two, but an address gets shortened by hand.
    { source: '/docs', destination: '/docs/quick-start', permanent: false },
    { source: '/docs/examples', destination: '/docs/print-studio', permanent: false },
    // The examples used to have a page of their own. They are in the docs now, each with its source.
    { source: '/examples', destination: '/docs/print-studio', permanent: false },
    // The mark moved in with the rest of the brand files.
    { source: '/briar-mark.svg', destination: '/brand/briar-mark.svg', permanent: false },
  ],
  // Every page of the docs is also Markdown, at its own address with `.md` on the end.
  rewrites: () => [{ source: '/docs/:route(.+)\\.md', destination: '/md/:route' }],
};

export default config;

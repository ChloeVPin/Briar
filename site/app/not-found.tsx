import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@briar-ui/react/button';
import { Mark } from '@/components/mark';
import { components } from '@/content/components';

export const metadata: Metadata = { title: 'Not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main id="content" tabIndex={-1} className="wrap lost">
      <Mark />
      <h1>There is nothing at this address.</h1>
      <p>
        The page may have moved, or the link may have been mistyped. Every page can be found by name with the search
        in the header.
      </p>
      <div className="lost-ways">
        <Button variant="primary" nativeButton={false} render={<Link href="/" />}>
          Home
        </Button>
        <Button nativeButton={false} render={<Link href="/docs/components" />}>
          All {components.length} components
        </Button>
        <Button nativeButton={false} render={<Link href="/docs/quick-start" />}>
          Quick start
        </Button>
      </div>
    </main>
  );
}

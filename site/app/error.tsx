'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@briar-ui/react/button';
import { Mark } from '@/components/mark';

export default function Failed({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="content" tabIndex={-1} className="wrap lost">
      <Mark />
      <h1>This page did not load.</h1>
      <p>Something went wrong while it was being drawn. Trying again is usually enough.</p>
      <div className="lost-ways">
        <Button variant="primary" onClick={() => retry()}>
          Try again
        </Button>
        <Button nativeButton={false} render={<Link href="/" />}>
          Home
        </Button>
      </div>
    </main>
  );
}

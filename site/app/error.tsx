'use client';

import { useEffect } from 'react';
import { Button } from '@briar-ui/react/button';
import { FallenRose } from '@/components/fallen-rose';

export default function Failed({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="content" tabIndex={-1} className="wrap lost">
      <div className="lost-text">
        <h1>This page did not load.</h1>
        <p>Trying again is usually enough.</p>
        <div className="actions">
          <Button variant="primary" size="lg" onClick={() => retry()}>
            Try again
          </Button>
          {/* A whole request, not a route change: the router may be what failed, and from the
              home page it would go nowhere. */}
          <a href="/" className="briar-control briar-raised briar-button" data-size="lg">
            Home
          </a>
        </div>
      </div>
      <FallenRose />
    </main>
  );
}

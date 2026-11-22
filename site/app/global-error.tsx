'use client';

import { useEffect } from 'react';
import '@briar-ui/react/styles.css';
import './globals.css';
import { Button } from '@briar-ui/react/button';
import { Mark } from '@/components/mark';

/* Shown in place of the whole document when the layout itself fails, so it brings its own. */
export default function GlobalFailed({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <title>This page did not load · Briar</title>
        <div className="root">
          <main id="content" className="wrap lost">
            <Mark />
            <h1>This page did not load.</h1>
            <p>Something went wrong before any of it could be drawn. Trying again is usually enough.</p>
            <div className="lost-ways">
              <Button variant="primary" onClick={() => retry()}>
                Try again
              </Button>
              {/* A whole request, not a route change: the router may be what failed. */}
              <Button nativeButton={false} render={<a href="/" />}>
                Home
              </Button>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}

'use client';

import { useLayoutEffect, type ComponentProps } from 'react';
import '@briar-ui/react/styles.css';
import './globals.css';
import { Mark } from '@/components/mark';
import Failed from './error';

/* Shown in place of the whole document when the layout itself fails, so it brings its own. */
export default function GlobalFailed(props: ComponentProps<typeof Failed>) {
  // The scheme someone chose was set on the document this one replaces.
  useLayoutEffect(() => {
    try {
      document.documentElement.style.colorScheme = localStorage.getItem('briar-scheme') ?? '';
    } catch {}
  }, []);

  return (
    <html lang="en">
      <body>
        <title>This page did not load · Briar</title>
        <div className="root">
          <header className="wrap header-row">
            <a href="/" className="wordmark">
              <Mark />
              Briar
            </a>
          </header>
          <Failed {...props} />
        </div>
      </body>
    </html>
  );
}

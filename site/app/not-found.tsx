import type { Metadata } from 'next';
import { FallenRose } from '@/components/fallen-rose';
import { LinkButton } from '@/components/link-button';

export const metadata: Metadata = { title: 'Not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main id="content" tabIndex={-1} className="wrap lost">
      <div className="lost-text">
        <h1>This page is missing.</h1>
        <p>The link may be old, or the address mistyped.</p>
        <div className="actions">
          <LinkButton primary href="/">
            Home
          </LinkButton>
          <LinkButton href="/docs/components">All components</LinkButton>
        </div>
      </div>
      <FallenRose />
    </main>
  );
}

import type { ReactNode } from 'react';
import Link from 'next/link';

/**
 * A link that looks like a button. It is still announced as a link, which `Button` would not
 * do: Base UI keeps that for buttons, so the library's classes are put on the link itself.
 */
export function LinkButton({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="briar-control briar-raised briar-button"
      data-variant={primary ? 'primary' : undefined}
      data-size="lg"
    >
      {children}
    </Link>
  );
}

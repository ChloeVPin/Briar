'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { primary } from '@/content/primary';

/** Components is current anywhere under it; Docs is current for the rest of the docs. */
function isCurrent(href: string, pathname: string) {
  const inComponents = pathname.startsWith('/docs/components');
  return href === '/docs/components' ? inComponents : pathname.startsWith('/docs') && !inComponents;
}

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      {primary.map((place) => (
        <Link href={place.href} key={place.href} aria-current={isCurrent(place.href, pathname) ? 'page' : undefined}>
          {place.label}
        </Link>
      ))}
    </nav>
  );
}

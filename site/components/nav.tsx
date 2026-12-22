'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { primary } from '@/content/primary';

/** Components stands for every page under it as well, and Docs for the rest of the docs. */
function current(href: string, pathname: string) {
  if (href === pathname) return 'page';
  const inComponents = pathname.startsWith('/docs/components');
  const within = href === '/docs/components' ? inComponents : pathname.startsWith('/docs') && !inComponents;
  return within ? 'true' : undefined;
}

export function Nav({ repository }: { repository: string }) {
  const pathname = usePathname();
  return (
    <nav className="nav" aria-label="Main">
      {primary.map((place) => (
        <Link href={place.href} key={place.href} aria-current={current(place.href, pathname)}>
          {place.label}
        </Link>
      ))}
      <a href={repository}>GitHub</a>
    </nav>
  );
}

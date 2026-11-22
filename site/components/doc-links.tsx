'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sections } from '@/content/navigation';

/** Every page of the docs. The desktop rail and the phone's menu both show this list. */
export function DocLinks({ onNavigate, label }: { onNavigate?: () => void; label: string }) {
  const pathname = usePathname();
  return (
    <nav className="doc-links" aria-label={label}>
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <ul>
            {section.places.map((place) => (
              <li key={place.href}>
                {/* Every page of the docs is on screen at once. Prefetching each would fetch
                    them all, and preload stylesheets that are never used. */}
                <Link
                  href={place.href}
                  prefetch={false}
                  aria-current={pathname === place.href ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  {place.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}

'use client';

import { useId } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sections } from '@/content/navigation';

/**
 * Every page of the docs. The desktop rail and the phone's menu both show this list. It comes
 * before the page, so its titles are not headings: they are the names of the lists.
 */
export function DocLinks({ onNavigate, label }: { onNavigate?: () => void; label: string }) {
  const pathname = usePathname();
  const id = useId();
  return (
    <nav className="doc-links" aria-label={label}>
      {sections.map((section, index) => (
        <div key={section.title}>
          <p id={id + index}>{section.title}</p>
          <ul aria-labelledby={id + index}>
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
        </div>
      ))}
    </nav>
  );
}

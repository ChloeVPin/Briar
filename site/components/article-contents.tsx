'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/** The headings of the article on screen. Read from the page, so no article lists its own. */
export function ArticleContents() {
  const pathname = usePathname();
  const [sections, setSections] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => {
    const headings = document.querySelectorAll<HTMLElement>('.article > h2[id]');
    setSections(Array.from(headings, (heading) => ({ id: heading.id, title: heading.textContent ?? '' })));
  }, [pathname]);
  if (sections.length < 2) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <strong>On this page</strong>
      {sections.map((section) => (
        <a key={section.id} href={`#${section.id}`}>
          {section.title}
        </a>
      ))}
    </nav>
  );
}

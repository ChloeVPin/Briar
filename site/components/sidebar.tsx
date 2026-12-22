'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { keepInSight } from '@/lib/keep-in-sight';
import { DocLinks } from './doc-links';

/** The list is longer than a window. It opens at the page you are on. */
export function Sidebar() {
  const rail = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useLayoutEffect(() => keepInSight(rail.current, 0, 2), [pathname]);

  return (
    <div ref={rail} className="doc-nav">
      <DocLinks label="Documentation" />
    </div>
  );
}

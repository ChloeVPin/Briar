'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** A page is read from its start, or from the place on it that was asked for. */
export function arrive() {
  const place = document.getElementById(location.hash.slice(1)) ?? document.getElementById('content');
  if (!place) return;
  place.tabIndex = -1;
  place.focus({ preventScroll: true });
}

/**
 * The router leaves the focus on the link that was followed, which can be fifty presses of
 * Tab before the page it led to. This moves it there, as when a browser loads a page.
 */
export function Arrival() {
  const pathname = usePathname();
  const from = useRef(pathname);

  useEffect(() => {
    if (from.current === pathname) return;
    from.current = pathname;
    arrive();
  }, [pathname]);

  return null;
}

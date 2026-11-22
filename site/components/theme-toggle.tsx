'use client';

import { Button } from '@briar-ui/react/button';
import { MoonIcon, SunIcon } from '@briar-ui/react/icons';

/**
 * Flips `color-scheme` on the root element. Both glyphs are always rendered in the same
 * cell and coloured with `light-dark()`, so the button never changes size and the
 * server and client render the same markup.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current =
      root.style.colorScheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.style.colorScheme = next;
    try {
      localStorage.setItem('briar-scheme', next);
    } catch {}
  }

  return (
    <Button data-icon-only aria-label="Switch between light and dark" onClick={toggle}>
      <span className="theme-glyphs" aria-hidden="true">
        <SunIcon className="theme-sun" />
        <MoonIcon className="theme-moon" />
      </span>
    </Button>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { MoonIcon, SunIcon } from '@briar-ui/react/icons';

let bar: HTMLMetaElement | undefined;

/** The browser paints its own bar for the system's scheme. It takes the first colour it finds, so the page's goes first. */
function paintBar() {
  bar ??= Object.assign(document.createElement('meta'), { name: 'theme-color' });
  bar.content = getComputedStyle(document.querySelector('.root')!).backgroundColor;
  document.head.prepend(bar);
}

/**
 * Flips `color-scheme` on the root element. Both glyphs are always rendered in the same
 * cell and coloured with `light-dark()`, so the button never changes size and the
 * server and client render the same markup.
 */
export function ThemeToggle() {
  const [said, say] = useState('');

  useEffect(() => {
    if (document.documentElement.style.colorScheme) paintBar();
  }, []);

  function toggle() {
    const root = document.documentElement;
    const current =
      root.style.colorScheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.style.colorScheme = next;
    paintBar();
    say(`The page is ${next}`);
    try {
      localStorage.setItem('briar-scheme', next);
    } catch {}
  }

  return (
    <>
      <Button data-icon-only aria-label="Switch between light and dark" onClick={toggle}>
        <span className="theme-glyphs" aria-hidden="true">
          <SunIcon className="theme-sun" />
          <MoonIcon className="theme-moon" />
        </span>
      </Button>
      <span className="sr-only" role="status">
        {said}
      </span>
    </>
  );
}

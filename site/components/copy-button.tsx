'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { CheckIcon, CopyIcon } from '@briar-ui/react/icons';

type State = 'idle' | 'copied' | 'failed';

/**
 * Copies `text`. The glyph turns to a check for two seconds when the clipboard took it.
 * When it did not, the button says so beside itself instead of pretending.
 *
 * With children it is a button with a face and a label. Without, a quiet square that
 * is named by `label`.
 */
export function CopyButton({
  text,
  label = 'Copy',
  children,
}: {
  /** What to copy, or a way to fetch it when it is asked for. */
  text: string | (() => Promise<string>);
  label?: string;
  children?: ReactNode;
}) {
  const [state, setState] = useState<State>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: State = 'copied';
    try {
      if (typeof text === 'string') {
        await navigator.clipboard.writeText(text);
      } else if (typeof ClipboardItem === 'function') {
        // The clipboard is given a promise in the same tick as the press. A browser that
        // only allows a write straight after a press would refuse one made after a fetch.
        const blob = text().then((value) => new Blob([value], { type: 'text/plain' }));
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
      } else {
        await navigator.clipboard.writeText(await text());
      }
    } catch {
      next = 'failed';
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), next === 'copied' ? 2000 : 5000);
  }

  const glyph = state === 'copied' ? <CheckIcon /> : <CopyIcon />;
  return (
    <span className="copy">
      <span className={state === 'failed' ? 'copy-note' : 'sr-only'} role="status">
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Not copied. Select the text instead.' : ''}
      </span>
      {children ? (
        <Button onClick={copy}>
          {glyph}
          {children}
        </Button>
      ) : (
        <Button variant="ghost" size="sm" data-icon-only aria-label={label} onClick={copy}>
          {glyph}
        </Button>
      )}
    </span>
  );
}

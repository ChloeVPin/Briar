'use client';

import type { MouseEvent, ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { CheckIcon, CopyIcon } from '@briar-ui/react/icons';
import { useCopy } from '@/lib/use-copy';

/**
 * Copies `text`, or without it the code it stands beside. The glyph turns to a check when the
 * clipboard took it. When it did not, the button says so beside itself instead of pretending.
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
  text?: string | (() => Promise<string>);
  label?: string;
  children?: ReactNode;
}) {
  const { copied, copy } = useCopy();

  const press = ({ currentTarget }: MouseEvent) =>
    copy(() => {
      if (typeof text !== 'function') {
        const beside = currentTarget.closest('.source, .code-plain');
        return navigator.clipboard.writeText(text ?? beside!.querySelector('pre')!.textContent);
      }
      // What is still to be fetched is given as a promise, because the write itself cannot wait.
      const blob = text().then((value) => new Blob([value], { type: 'text/plain' }));
      return navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
    });

  const glyph = copied ? <CheckIcon /> : <CopyIcon />;
  // Code can be selected where it stands, and beside a page's Markdown is a link to it.
  const instead = text === undefined ? 'Select the text instead.' : typeof text === 'string' ? 'Try again.' : 'Open the link instead.';
  return (
    <span className="copy">
      <span className={copied === false ? 'copy-note' : 'sr-only'} role="status">
        {copied === undefined ? '' : copied ? 'Copied' : `Not copied. ${instead}`}
      </span>
      {children ? (
        <Button onClick={press}>
          {glyph}
          {children}
        </Button>
      ) : (
        <Button variant="ghost" size="sm" data-icon-only aria-label={label} onClick={press}>
          {glyph}
        </Button>
      )}
    </span>
  );
}

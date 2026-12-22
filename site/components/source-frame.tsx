'use client';

import { useId, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@briar-ui/react/button';
import { CopyButton } from './copy-button';

/** The longest file that is shown whole. Cut after sixteen lines, it would hide fewer than ten. */
const WHOLE = 25;

/**
 * One file: its name, a way to copy all of it, and its lines. A long file is cut short
 * until it is asked for, and copying always takes the whole file.
 */
export function SourceFrame({ filename, lines, code }: { filename: string; lines: number; code: ReactNode }) {
  const id = useId();
  const frame = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const long = lines > WHOLE;

  function toggle() {
    flushSync(() => setOpen(!open));
    // Closed from half way down, a long file would leave the reader somewhere below it.
    if (open) frame.current?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <div ref={frame} className="source" data-open={open ? '' : undefined}>
      <div className="code-bar">
        <span>{filename}</span>
        <span className="code-tools">
          {long ? (
            <Button variant="ghost" size="sm" aria-expanded={open} aria-controls={id} onClick={toggle}>
              <span>
                {open ? (
                  'Show less'
                ) : (
                  <>
                    Show all {lines}
                    <span className="code-unit"> lines</span>
                  </>
                )}
                <span className="sr-only"> of {filename}</span>
              </span>
            </Button>
          ) : null}
          <CopyButton label={`Copy ${filename}`} />
        </span>
      </div>
      <div id={id} className={long ? 'code-clip' : undefined} data-open={open ? '' : undefined}>
        {code}
      </div>
    </div>
  );
}

'use client';

import { useId, useState, type ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { CopyButton } from './copy-button';

/** Lines shown before a file is asked for in full. */
const SCREENFUL = 16;

/**
 * One file: its name, a way to copy all of it, and its lines. A long file is cut to a
 * screenful until it is asked for, and copying always takes the whole file.
 */
export function SourceFrame({ filename, source, code }: { filename: string; source: string; code: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const lines = source.split('\n').length;
  const long = lines > SCREENFUL;
  return (
    <div className="source">
      <div className="code-bar">
        <span>{filename}</span>
        <span className="code-tools">
          {long ? (
            <Button variant="ghost" size="sm" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
              {open ? (
                'Show less'
              ) : (
                <>
                  Show all<span className="code-count"> {lines} lines</span>
                </>
              )}
            </Button>
          ) : null}
          <CopyButton text={source} label={`Copy ${filename}`} />
        </span>
      </div>
      <div id={id} className={long ? 'code-clip' : undefined} data-open={open ? '' : undefined}>
        {code}
      </div>
    </div>
  );
}

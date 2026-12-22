'use client';

import type { ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { CheckIcon, CloseIcon } from '@briar-ui/react/icons';
import { useCopy } from '@/lib/use-copy';

/** A name that is copied when it is pressed. The button says for a while whether it was. */
export function CopyName({ name, children }: { name: string; children: ReactNode }) {
  const { copied, copy } = useCopy();
  const answer = copied === undefined ? '' : copied ? 'Copied' : 'Not copied';
  return (
    <>
      <Button variant="ghost" className="copy-name" onClick={() => copy(() => navigator.clipboard.writeText(name))}>
        <span>
          {children}
          {name}
        </span>
        {answer && (
          <span aria-hidden="true">
            {copied ? <CheckIcon /> : <CloseIcon />}
            {answer}
          </span>
        )}
      </Button>
      <span className="sr-only" role="status">
        {answer}
      </span>
    </>
  );
}

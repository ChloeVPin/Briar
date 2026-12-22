'use client';

import { useRef } from 'react';
import { Dialog } from '@briar-ui/react/dialog';
import { arrive } from './arrival';
import { DocLinks } from './doc-links';
import type { Opened } from './header-tools';

/** The list is long. It opens on the page you are on, not at the top. */
const here = () => document.querySelector<HTMLElement>('.site-menu [aria-current]');
const show = () => here()?.scrollIntoView({ block: 'center' });

/** The list that is in the rail on a wider screen. */
export function SiteMenu({ button, open, onOpenChange }: Opened) {
  const left = useRef(false);

  function change(next: boolean, leaves = false) {
    left.current = leaves;
    onOpenChange(next);
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => change(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup
          ref={show}
          className="site-menu"
          initialFocus={here}
          finalFocus={() => (left.current ? arrive() : button.current)}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <DocLinks label="All pages" onNavigate={() => change(false, true)} />
          <Dialog.Close data-size="lg">Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

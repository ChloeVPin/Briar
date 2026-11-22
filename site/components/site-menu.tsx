'use client';

import { useState } from 'react';
import { Dialog } from '@briar-ui/react/dialog';
import { DocLinks } from './doc-links';

/** Below the width where the rail fits, the same list opens from the header. */
export function SiteMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="menu-trigger">Menu</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup
          className="site-menu"
          // The list is long. It opens on the page you are on, not at the top.
          ref={(popup) => popup?.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' })}
        >
          <div className="sheet-head">
            <Dialog.Title>Menu</Dialog.Title>
            <Dialog.Close data-size="sm">Close</Dialog.Close>
          </div>
          <DocLinks label="All pages" onNavigate={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

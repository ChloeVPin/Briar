'use client';

import { Popover } from '@briar-ui/react/popover';
import type { Opened } from './header-tools';
import { Knobs } from './knobs';

/** The knobs, from any page. */
export function FinishPopup({ button, open, onOpenChange }: Opened) {
  return (
    <Popover.Root
      // It has no trigger of its own, so Tab would leave it for the top of the page.
      modal="trap-focus"
      open={open}
      onOpenChange={(next, { event }) => {
        // A press on the button is not a press outside: the button closes what it opened.
        if (!next && event.target instanceof Node && button.current?.contains(event.target)) return;
        onOpenChange(next);
      }}
    >
      <Popover.Portal>
        <Popover.Positioner anchor={button} align="end">
          <Popover.Popup className="finish-popup" aria-label="Finish" finalFocus={button}>
            <Knobs />
            <Popover.Close className="finish-close">Close</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

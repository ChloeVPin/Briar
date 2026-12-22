'use client';

import { InfoIcon } from '@briar-ui/react/icons';
import { Popover } from '@briar-ui/react/popover';

export default function PopoverDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/dunes-thumb.webp" alt="" width={100} height={64} />
      <div>
        <strong>Autumn</strong>
        <div>Printed on 90 gsm paper</div>
      </div>
      <Popover.Root>
        <Popover.Trigger data-icon-only aria-label="What is 90 gsm?">
          <InfoIcon />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup>
              <Popover.Title>90 gsm</Popover.Title>
              <Popover.Description>
                Grams to the square metre. Office paper is 80.
              </Popover.Description>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

'use client';

import { Drawer } from '@briar-ui/react/drawer';
import { Button } from '@briar-ui/react/button';

export default function DrawerDemo() {
  return (
    <Drawer.Root>
      <Drawer.Trigger>Open sheet</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Title>Share this project</Drawer.Title>
              <Drawer.Description>
                Anyone with the link can view it. Drag the sheet down, or press Escape, to put it away.
              </Drawer.Description>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginBlockStart: '0.75rem' }}>
                <Drawer.Close>Cancel</Drawer.Close>
                <Drawer.Close render={<Button variant="primary" />}>Copy link</Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

'use client';

import { Drawer } from '@briar-ui/react/drawer';

export default function DrawerDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/delta-thumb.webp" alt="" width={125} height={80} />
      <div>
        <strong>Rivers, seen from orbit</strong>
        <div>A bend can become a lake.</div>
        <Drawer.Root>
          <Drawer.Trigger style={{ marginTop: 8 }}>What is an oxbow?</Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Viewport>
              <Drawer.Popup>
                <Drawer.Content>
                  <Drawer.Title>Oxbow</Drawer.Title>
                  <Drawer.Description>
                    A bend that the river has cut off and left behind, as a lake. Drag
                    the sheet down, or press Escape, to put it away.
                  </Drawer.Description>
                  <Drawer.Close style={{ marginTop: 12 }}>Done</Drawer.Close>
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </div>
  );
}

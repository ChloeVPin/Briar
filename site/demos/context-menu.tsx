'use client';

import { ContextMenu } from '@briar-ui/react/context-menu';

export default function ContextMenuDemo() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 'min(18rem, 100%)' }}>
      <ContextMenu.Root>
        <ContextMenu.Trigger
          tabIndex={0}
          render={
            <img
              src="/earth-studies/dunes-small.webp"
              alt="The Namib Desert, from orbit"
              width="100%"
            />
          }
        />
        <ContextMenu.Portal>
          <ContextMenu.Positioner>
            <ContextMenu.Popup aria-label="Picture">
              <ContextMenu.Item>Copy</ContextMenu.Item>
              <ContextMenu.Item>Replace…</ContextMenu.Item>
              <ContextMenu.Item>Crop</ContextMenu.Item>
              <ContextMenu.Separator />
              <ContextMenu.Item>Remove</ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
      Right-click the picture, hold a finger on it, or press the menu key.
    </div>
  );
}

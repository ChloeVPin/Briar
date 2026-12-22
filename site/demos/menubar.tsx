'use client';

import { Menu } from '@briar-ui/react/menu';
import { Menubar } from '@briar-ui/react/menubar';

const menus = {
  File: ['New issue', 'Open…', 'Save', 'Export…'],
  Page: ['Insert…', 'Move…', 'Rotate'],
  View: ['Zoom in', 'Zoom out', 'Whole page'],
  Help: ['How to fold a page', 'About'],
};

export default function MenubarDemo() {
  return (
    <div style={{ width: 'min(20rem, 100%)' }}>
      <Menubar aria-label="Editor">
        {Object.entries(menus).map(([title, items]) => (
          <Menu.Root key={title}>
            <Menu.Trigger>{title}</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  {items.map((item) => (
                    <Menu.Item key={item}>{item}</Menu.Item>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        ))}
      </Menubar>
      <div style={{ display: 'flex', gap: 16, padding: 12 }}>
        <img src="/earth-studies/fans-thumb.webp" alt="" width={100} height={64} />
        <div>
          <strong>Above the tree line</strong>
          <div>Up by the stream, and home along the wall.</div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Menubar } from '@briar-ui/react/menubar';
import { Menu } from '@briar-ui/react/menu';

const menus = [
  { title: 'File', items: ['New', 'Open…', 'Save', 'Export…'] },
  { title: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
  { title: 'View', items: ['Zoom in', 'Zoom out', 'Actual size'] },
];

export default function MenubarDemo() {
  return (
    <Menubar>
      {menus.map((menu) => (
        <Menu.Root key={menu.title}>
          <Menu.Trigger>{menu.title}</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                {menu.items.map((item) => (
                  <Menu.Item key={item}>{item}</Menu.Item>
                ))}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))}
    </Menubar>
  );
}

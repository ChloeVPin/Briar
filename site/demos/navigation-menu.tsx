'use client';

import { NavigationMenu } from '@briar-ui/react/navigation-menu';

const menus = {
  Tools: { 'Print studio': '/docs/print-studio', 'Rosette press': '/docs/rosette' },
  About: { Principles: '/docs/principles', Accessibility: '/docs/accessibility' },
};

export default function NavigationMenuDemo() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 'min(20rem, 100%)' }}>
      <NavigationMenu.Root aria-label="Magazine">
        <NavigationMenu.List>
          {Object.entries(menus).map(([title, links]) => (
            <NavigationMenu.Item key={title}>
              <NavigationMenu.Trigger>
                {title}
                <NavigationMenu.Icon />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                {Object.entries(links).map(([name, href]) => (
                  <NavigationMenu.Link key={name} href={href}>
                    {name}
                  </NavigationMenu.Link>
                ))}
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner>
            <NavigationMenu.Popup aria-label="Links">
              <NavigationMenu.Viewport />
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
      <img src="/earth-studies/dunes-small.webp" alt="" width="100%" />
    </div>
  );
}

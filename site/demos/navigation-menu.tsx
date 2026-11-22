'use client';

import { NavigationMenu } from '@briar-ui/react/navigation-menu';

const sections = [
  {
    title: 'Guides',
    links: [
      { href: '/docs/quick-start', label: 'Quick start', hint: 'Run a local example' },
      { href: '/docs/tokens', label: 'Tokens', hint: 'The handful of knobs' },
      { href: '/docs/motion', label: 'Motion', hint: 'What moves, and for how long' },
    ],
  },
  {
    title: 'Components',
    links: [
      { href: '/docs/components/button', label: 'Button', hint: 'A raised control' },
      { href: '/docs/components/menu', label: 'Menu', hint: 'A list of actions' },
    ],
  },
];

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu.Root>
      <NavigationMenu.List>
        {sections.map((section) => (
          <NavigationMenu.Item key={section.title}>
            <NavigationMenu.Trigger>
              {section.title}
              <NavigationMenu.Icon />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <ul>
                {section.links.map((link) => (
                  <li key={link.href}>
                    <NavigationMenu.Link href={link.href}>
                      <div style={{ fontWeight: 500 }}>{link.label}</div>
                      <div style={{ color: 'var(--briar-ink-2)' }}>{link.hint}</div>
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
        <NavigationMenu.Item>
          <NavigationMenu.Link href="/docs/icons">Icons</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner>
          <NavigationMenu.Popup>
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

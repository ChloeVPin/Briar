'use client';

import * as React from 'react';
import { Menu } from '@briar-ui/react/menu';
import { NavigationMenu } from '@briar-ui/react/navigation-menu';
import { Switch } from '@briar-ui/react/switch';
import { Tabs } from '@briar-ui/react/tabs';
import { ChevronDownIcon } from '@briar-ui/react/icons';

/** The switch, set on one element. Everything inside follows it. */
function token(on: boolean) {
  return { '--briar-internal-motion': on ? 1 : 0 } as React.CSSProperties;
}

/** The same demo twice: once as Briar ships, once with internal motion on. */
export function Pair({ hint, children }: { hint: string; children: (on: boolean) => React.ReactNode }) {
  return (
    <figure className="pair">
      <div className="pair-sides">
        <div className="pair-side">
          <div className="pair-label">Off</div>
          <div className="pair-stage">{children(false)}</div>
        </div>
        <div className="pair-side">
          <div className="pair-label">On</div>
          <div className="pair-stage">{children(true)}</div>
        </div>
      </div>
      <figcaption>{hint}</figcaption>
    </figure>
  );
}

/**
 * Slows every Briar duration on the page to a quarter speed, so the difference can be
 * watched. It scales --briar-motion, which is the same token that turns motion off.
 */
export function SlowMotion() {
  const [slow, setSlow] = React.useState(false);
  React.useEffect(() => {
    const root = document.documentElement;
    if (slow) root.style.setProperty('--briar-motion', '4');
    else root.style.removeProperty('--briar-motion');
    return () => {
      root.style.removeProperty('--briar-motion');
    };
  }, [slow]);

  return (
    <label className="slow-motion">
      <Switch.Root checked={slow} onCheckedChange={setSlow}>
        <Switch.Thumb />
      </Switch.Root>
      Quarter speed, to watch it happen
    </label>
  );
}

const actions = ['Rename', 'Duplicate', 'Move', 'Share', 'Archive', 'Delete'];

export function MenuPair() {
  return (
    <Pair hint="Open both, then run the pointer down each list. Arrow keys never travel in either.">
      {(on) => (
        <Menu.Root>
          <Menu.Trigger>
            Options
            <ChevronDownIcon />
          </Menu.Trigger>
          <Menu.Portal>
            {/* A popup is portaled out of the page, so the switch goes on its positioner. */}
            <Menu.Positioner style={token(on)}>
              <Menu.Popup>
                {actions.map((action) => (
                  <Menu.Item key={action}>{action}</Menu.Item>
                ))}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      )}
    </Pair>
  );
}

const tabs = ['Overview', 'Activity', 'Members', 'Settings'];

export function TabsPair() {
  return (
    <Pair hint="Choose a tab that is not next to the current one.">
      {(on) => (
        <Tabs.Root defaultValue="Overview" style={token(on)}>
          <Tabs.List>
            {tabs.map((tab) => (
              <Tabs.Tab key={tab} value={tab}>
                {tab}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      )}
    </Pair>
  );
}

const sections = [
  { title: 'Guides', links: ['Quick start', 'Tokens', 'Motion', 'Icons'] },
  { title: 'Components', links: ['Button', 'Menu'] },
  { title: 'Project', links: ['Changelog', 'Licence', 'Source'] },
];

export function NavigationPair() {
  return (
    <Pair hint="Point at one title, then slide along to the next.">
      {(on) => (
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
                      <li key={link}>
                        <NavigationMenu.Link href="#navigation">{link}</NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner style={token(on)}>
              <NavigationMenu.Popup>
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
      )}
    </Pair>
  );
}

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

/** The same demo twice: once as Briar ships, once with internal motion on. `touch` is what to do without a pointer that hovers. */
export function Pair({ hint, touch, children }: { hint: string; touch?: string; children: (on: boolean) => React.ReactNode }) {
  return (
    <figure className="off-on">
      {[false, true].map((on) => (
        <div key={String(on)} className="tray" role="group" aria-label={on ? 'On' : 'Off'}>
          <strong>{on ? 'On' : 'Off'}</strong>
          <div className="off-on-stage">{children(on)}</div>
        </div>
      ))}
      <figcaption>
        <span className={touch && 'if-hover'}>{hint}</span>
        {touch ? <span className="if-touch">{touch}</span> : null}
      </figcaption>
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
    if (!slow) return;
    const root = document.documentElement;
    root.style.setProperty('--briar-motion', '4');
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
    <Pair
      hint="Open one and run the pointer down the list, then do the same in the other. Moved with the arrow keys, the highlight jumps in both."
      touch="This one is for a mouse or a trackpad: a finger highlights no rows."
    >
      {(on) => (
        <Menu.Root>
          <Menu.Trigger>
            Options
            <ChevronDownIcon />
          </Menu.Trigger>
          <Menu.Portal>
            {/* A popup is portalled out of the page, so the switch goes on its positioner. */}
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
    <Pair hint="Point at one title, then slide along to the next." touch="Tap one title, then the next.">
      {(on) => (
        <NavigationMenu.Root aria-label={`Example, internal motion ${on ? 'on' : 'off'}`}>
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

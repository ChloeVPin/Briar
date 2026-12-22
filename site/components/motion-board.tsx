'use client';

import type { ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { Dialog } from '@briar-ui/react/dialog';
import { ChevronDownIcon } from '@briar-ui/react/icons';
import { Menu } from '@briar-ui/react/menu';
import { Popover } from '@briar-ui/react/popover';
import { Rich } from './rich';

/**
 * What there is to try, from the most used to the least. Each is timed by the first row of the
 * table that starts with its name, and opens upwards, so that it does not cover its own timing.
 */
const parts: Record<string, ReactNode> = {
  Button: <Button variant="primary">Save</Button>,
  Menu: (
    <Menu.Root>
      <Menu.Trigger>
        Page
        <ChevronDownIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="top">
          <Menu.Popup>
            <Menu.Item>Insert…</Menu.Item>
            <Menu.Item>Move…</Menu.Item>
            <Menu.Item>Rotate</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  ),
  Popover: (
    <Popover.Root>
      <Popover.Trigger>Notifications</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="top">
          <Popover.Popup>
            <Popover.Title>Notifications</Popover.Title>
            <Popover.Description>You are all caught up.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  ),
  Dialog: (
    <Dialog.Root>
      <Dialog.Trigger>Publish…</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Publish this page?</Dialog.Title>
          <Dialog.Description>Everyone with the link will be able to read it.</Dialog.Description>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginBlockStart: '0.75rem' }}>
            <Dialog.Close>Cancel</Dialog.Close>
            <Dialog.Close data-variant="primary">Publish</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};

/** Parts to try, each over its name and its timing. The timings come from the table that lists them all. */
export function MotionBoard({ head: [, comes, goes], rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="tray motion-board">
      {Object.entries(parts).map(([name, part]) => {
        const [, arrival, exit] = rows.find(([surface]) => surface.startsWith(name))!;
        return (
          <div key={name} className="specimen" role="group" aria-label={name}>
            <div className="specimen-row">{part}</div>
            <p>
              <strong>{name}</strong>
            </p>
            <dl>
              <dt>{comes}</dt>
              <dd>
                <Rich text={arrival} />
              </dd>
              <dt>{goes}</dt>
              <dd>
                <Rich text={exit} />
              </dd>
            </dl>
          </div>
        );
      })}
      <p className="with-less-motion">
        Your system asks for less motion, so the popover and the dialog do not grow or rise. They only fade.
      </p>
    </div>
  );
}

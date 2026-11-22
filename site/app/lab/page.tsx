'use client';

import * as React from 'react';
import { Button } from '@briar-ui/react/button';
import { Input } from '@briar-ui/react/input';
import { Field } from '@briar-ui/react/field';
import { Checkbox } from '@briar-ui/react/checkbox';
import { Radio } from '@briar-ui/react/radio';
import { RadioGroup } from '@briar-ui/react/radio-group';
import { Switch } from '@briar-ui/react/switch';
import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';
import { Select } from '@briar-ui/react/select';
import { Menu } from '@briar-ui/react/menu';
import { Dialog } from '@briar-ui/react/dialog';
import { Popover } from '@briar-ui/react/popover';
import { Tooltip } from '@briar-ui/react/tooltip';
import { Tabs } from '@briar-ui/react/tabs';
import { Separator } from '@briar-ui/react/separator';
import { CopyIcon, SearchIcon, PlusIcon } from '@briar-ui/react/icons';

const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' };

export default function Lab() {
  return (
    <main id="content" tabIndex={-1} style={{ padding: 48, display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 880 }}>
      <div style={row} data-lab="buttons">
        <Button variant="primary">Save</Button>
        <Button>Cancel</Button>
        <Button variant="danger">Delete</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
        <Button><PlusIcon /> New file</Button>
        <Button data-icon-only aria-label="Copy"><CopyIcon /></Button>
      </div>
      <div style={row} data-lab="sizes">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
        <Input placeholder="Small" data-size="sm" style={{ width: 120 }} />
        <Input placeholder="Medium" style={{ width: 120 }} />
        <Input placeholder="Large" data-size="lg" style={{ width: 120 }} />
      </div>
      <div style={row} data-lab="band">
        <span style={{ fontSize: 13 }}>Name</span>
        <Input defaultValue="Briar" style={{ width: 140 }} />
        <Button variant="primary">Save</Button>
        <Select.Root defaultValue="medium" items={[{ value: 'small', label: 'Small' }, { value: 'medium', label: 'Medium' }, { value: 'large', label: 'Large' }]}>
          <Select.Trigger>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                {['small', 'medium', 'large'].map((v) => (
                  <Select.Item key={v} value={v}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{v[0]!.toUpperCase() + v.slice(1)}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <label style={{ display: 'flex', gap: 8, fontSize: 13, lineHeight: '28px' }}>
          <Checkbox.Root defaultChecked>
            <Checkbox.Indicator />
          </Checkbox.Root>
          Remember
        </label>
        <label style={{ display: 'flex', gap: 8, fontSize: 13, lineHeight: '28px' }}>
          <Switch.Root defaultChecked>
            <Switch.Thumb />
          </Switch.Root>
          Notify
        </label>
      </div>
      <div style={row} data-lab="field">
        <Field.Root>
          <Field.Label>Project name</Field.Label>
          <Field.Control placeholder="Untitled" style={{ width: 240 }} />
          <Field.Description>Shown in the sidebar.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label>Email</Field.Label>
          <Field.Control defaultValue="not-an-email" style={{ width: 240 }} />
          <Field.Error match>Enter a full address.</Field.Error>
        </Field.Root>
      </div>
      <div style={{ ...row, alignItems: 'flex-start' }} data-lab="choices">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, lineHeight: '19px', width: 220 }}>
          <label style={{ display: 'flex', gap: 8 }}>
            <Checkbox.Root defaultChecked><Checkbox.Indicator /></Checkbox.Root>
            Email me when someone replies to a thread I started
          </label>
          <label style={{ display: 'flex', gap: 8 }}>
            <Checkbox.Root><Checkbox.Indicator /></Checkbox.Root>
            Weekly summary
          </label>
          <label style={{ display: 'flex', gap: 8 }}>
            <Checkbox.Root indeterminate><Checkbox.Indicator /></Checkbox.Root>
            Mixed
          </label>
          <label style={{ display: 'flex', gap: 8 }}>
            <Checkbox.Root disabled defaultChecked><Checkbox.Indicator /></Checkbox.Root>
            Disabled
          </label>
        </div>
        <RadioGroup defaultValue="team" style={{ fontSize: 13, lineHeight: '19px' }}>
          {['private', 'team', 'public'].map((v) => (
            <label key={v} style={{ display: 'flex', gap: 8 }}>
              <Radio.Root value={v}><Radio.Indicator /></Radio.Root>
              {v[0]!.toUpperCase() + v.slice(1)}
            </label>
          ))}
        </RadioGroup>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, lineHeight: '19px' }}>
          <label style={{ display: 'flex', gap: 8 }}><Switch.Root><Switch.Thumb /></Switch.Root>Off</label>
          <label style={{ display: 'flex', gap: 8 }}><Switch.Root defaultChecked><Switch.Thumb /></Switch.Root>On</label>
          <label style={{ display: 'flex', gap: 8 }}><Switch.Root disabled><Switch.Thumb /></Switch.Root>Disabled</label>
        </div>
      </div>
      <div style={row} data-lab="toggles">
        <Toggle aria-label="Bold" defaultPressed>Bold</Toggle>
        <ToggleGroup defaultValue={['week']}>
          <Toggle value="day">Day</Toggle>
          <Toggle value="week">Week</Toggle>
          <Toggle value="month">Month</Toggle>
        </ToggleGroup>
      </div>
      <div style={row} data-lab="overlays">
        <Menu.Root>
          <Menu.Trigger>Options</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>Rename</Menu.Item>
                <Menu.Item>Duplicate</Menu.Item>
                <Menu.Item disabled>Move</Menu.Item>
                <Menu.Separator />
                <Menu.SubmenuRoot>
                  <Menu.SubmenuTrigger>Share</Menu.SubmenuTrigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Item>Copy link</Menu.Item>
                        <Menu.Item>Email</Menu.Item>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.SubmenuRoot>
                <Menu.Item>Archive</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Menu.Root>
          <Menu.Trigger>View</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem defaultChecked>
                  <Menu.CheckboxItemIndicator />
                  Show sidebar
                </Menu.CheckboxItem>
                <Menu.CheckboxItem>
                  <Menu.CheckboxItemIndicator />
                  Show minimap
                </Menu.CheckboxItem>
                <Menu.Separator />
                <Menu.Group>
                  <Menu.GroupLabel>Density</Menu.GroupLabel>
                  <Menu.RadioGroup defaultValue="regular">
                    <Menu.RadioItem value="compact"><Menu.RadioItemIndicator />Compact</Menu.RadioItem>
                    <Menu.RadioItem value="regular"><Menu.RadioItemIndicator />Regular</Menu.RadioItem>
                  </Menu.RadioGroup>
                </Menu.Group>
                <Menu.Separator />
                <Menu.Item>Reset layout</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Popover.Root>
          <Popover.Trigger>Popover</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup>
                <Popover.Title>Notifications</Popover.Title>
                <Popover.Description>You are all caught up.</Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
        <Tooltip.Provider>
          <Tooltip.Root>
            <Tooltip.Trigger data-icon-only aria-label="Search"><SearchIcon /></Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Search</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
          <Tooltip.Root>
            <Tooltip.Trigger data-icon-only aria-label="Copy link"><CopyIcon /></Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Copy link</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
        <Dialog.Root>
          <Dialog.Trigger>Delete…</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Popup>
              <Dialog.Title>Delete project?</Dialog.Title>
              <Dialog.Description>This removes the project and its history. It can't be undone.</Dialog.Description>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 10 }}>
                <Dialog.Close>Cancel</Dialog.Close>
                <Dialog.Close data-variant="danger">Delete</Dialog.Close>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      <Tabs.Root defaultValue="preview" data-lab="tabs">
        <Tabs.List>
          <Tabs.Tab value="preview">Preview</Tabs.Tab>
          <Tabs.Tab value="code">Code</Tabs.Tab>
          <Tabs.Tab value="styles">Styles</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="preview" style={{ padding: '12px 0', fontSize: 13 }}>Preview panel</Tabs.Panel>
        <Tabs.Panel value="code" style={{ padding: '12px 0', fontSize: 13 }}>Code panel</Tabs.Panel>
        <Tabs.Panel value="styles" style={{ padding: '12px 0', fontSize: 13 }}>Styles panel</Tabs.Panel>
      </Tabs.Root>
      <Separator />
    </main>
  );
}

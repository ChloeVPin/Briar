'use client';

import type { ReactNode } from 'react';
import { Button } from '@briar-ui/react/button';
import { Checkbox } from '@briar-ui/react/checkbox';
import { Combobox } from '@briar-ui/react/combobox';
import { Field } from '@briar-ui/react/field';
import { Input } from '@briar-ui/react/input';
import { Menu } from '@briar-ui/react/menu';
import { Radio } from '@briar-ui/react/radio';
import { Switch } from '@briar-ui/react/switch';
import { CopyIcon, PlusIcon } from '@briar-ui/react/icons';

const variants = ['default', 'primary', 'danger', 'ghost'] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const people = ['Ada', 'Grace', 'Katherine', 'Margaret', 'Radia', 'Barbara', 'Frances'];

function Row({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div data-lab={name} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
      {children}
    </div>
  );
}

/** Every variant, size and state side by side, where a difference between two can be seen. */
export function States() {
  return (
    <>
      {[false, true].map((disabled) => (
        <Row key={String(disabled)} name={disabled ? 'buttons-disabled' : 'buttons'}>
          {variants.map((variant) => (
            <Button key={variant} variant={variant} disabled={disabled}>
              <PlusIcon /> {variant}
            </Button>
          ))}
          <Button data-icon-only aria-label="Copy" disabled={disabled}>
            <CopyIcon />
          </Button>
        </Row>
      ))}
      {sizes.map((size) => (
        <Row key={size} name={`band-${size}`}>
          <Button size={size}>{size}</Button>
          <Input data-size={size} placeholder={size} />
          <Input data-size={size} defaultValue="Invalid" aria-invalid />
          <Input data-size={size} defaultValue="Disabled" disabled />
        </Row>
      ))}
      {[{}, { invalid: true }, { disabled: true }].map((field, index) => (
        <Row key={index} name={`choices-${Object.keys(field)[0] ?? 'rest'}`}>
          {[{}, { defaultChecked: true }, { indeterminate: true }].map((state, key) => (
            <Field.Root key={key} {...field}>
              <Checkbox.Root {...state} aria-label="Checkbox">
                <Checkbox.Indicator />
              </Checkbox.Root>
            </Field.Root>
          ))}
          {[false, true].map((on) => (
            <Field.Root key={String(on)} {...field}>
              <Switch.Root defaultChecked={on} aria-label="Switch">
                <Switch.Thumb />
              </Switch.Root>
              <Radio.Root value="on" aria-label="Radio">
                <Radio.Indicator />
              </Radio.Root>
            </Field.Root>
          ))}
          <Field.Root {...field}>
            <Field.Label>Name</Field.Label>
            <Field.Control defaultValue="Briar" />
            <Field.Description>Shown in the sidebar.</Field.Description>
            <Field.Error match={'invalid' in field}>Choose another.</Field.Error>
          </Field.Root>
        </Row>
      ))}
      <Row name="menu">
        <Menu.Root>
          <Menu.Trigger>View</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.CheckboxItem defaultChecked>
                  <Menu.CheckboxItemIndicator />
                  Show sidebar
                </Menu.CheckboxItem>
                <Menu.RadioGroup defaultValue="regular">
                  {['compact', 'regular'].map((density) => (
                    <Menu.RadioItem key={density} value={density}>
                      <Menu.RadioItemIndicator />
                      {density}
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
                <Menu.Separator />
                <Menu.Item>Reset layout</Menu.Item>
                <Menu.Item disabled>Move</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Row>
      <Row name="chips">
        <Combobox.Root items={people} multiple defaultValue={['Ada', 'Grace']}>
          <Combobox.Chips>
            <Combobox.Value>
              {(value: string[]) => (
                <>
                  {value.map((person) => (
                    <Combobox.Chip key={person} aria-label={person}>
                      {person}
                      <Combobox.ChipRemove />
                    </Combobox.Chip>
                  ))}
                  <Combobox.Input placeholder={value.length ? '' : 'Add people'} aria-label="People" />
                </>
              )}
            </Combobox.Value>
          </Combobox.Chips>
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Empty>Nobody by that name.</Combobox.Empty>
                <Combobox.List>
                  {(person: string) => (
                    <Combobox.Item key={person} value={person}>
                      <Combobox.ItemIndicator />
                      {person}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      </Row>
    </>
  );
}

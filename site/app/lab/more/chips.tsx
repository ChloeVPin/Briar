'use client';

import { Combobox } from '@briar-ui/react/combobox';

const people = ['Ada', 'Grace', 'Katherine', 'Margaret', 'Radia', 'Barbara', 'Frances'];

export function Chips() {
  return (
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
  );
}

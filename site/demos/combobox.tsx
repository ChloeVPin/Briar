'use client';

import { Combobox } from '@briar-ui/react/combobox';
import { Field } from '@briar-ui/react/field';

const people = ['Ada Park', 'Iris Lam', 'Noor Haddad', 'Tomas Lind'];
const credits = { Words: 'Iris Lam', Pictures: 'Noor Haddad' };

export default function ComboboxDemo() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <strong>Dry stone walls, page 12</strong>
      {Object.entries(credits).map(([credit, person]) => (
        <Field.Root key={credit}>
          <Field.Label>{credit}</Field.Label>
          <Combobox.Root items={people} defaultValue={person}>
            <Combobox.InputGroup>
              <Combobox.Input />
              <Combobox.Clear />
              <Combobox.Trigger />
            </Combobox.InputGroup>
            <Combobox.Portal>
              <Combobox.Positioner>
                <Combobox.Popup>
                  <Combobox.Empty>Nobody by that name.</Combobox.Empty>
                  <Combobox.List aria-label={credit}>
                    {(name: string) => (
                      <Combobox.Item key={name} value={name}>
                        <Combobox.ItemIndicator />
                        {name}
                      </Combobox.Item>
                    )}
                  </Combobox.List>
                </Combobox.Popup>
              </Combobox.Positioner>
            </Combobox.Portal>
          </Combobox.Root>
        </Field.Root>
      ))}
    </div>
  );
}

'use client';

import { Combobox } from '@briar-ui/react/combobox';

const typefaces = ['Allo', 'Caslon', 'Franklin Gothic', 'Garamond', 'Helvetica', 'Inter', 'Times', 'Univers'];

export default function ComboboxDemo() {
  return (
    <Combobox.Root items={typefaces} defaultValue="Allo">
      <Combobox.InputGroup>
        <Combobox.Input placeholder="Choose a typeface" aria-label="Typeface" />
        <Combobox.Clear />
        <Combobox.Trigger />
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.Empty>No typeface by that name.</Combobox.Empty>
            <Combobox.List>
              {(typeface: string) => (
                <Combobox.Item key={typeface} value={typeface}>
                  <Combobox.ItemIndicator />
                  {typeface}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

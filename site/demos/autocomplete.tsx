'use client';

import { Autocomplete } from '@briar-ui/react/autocomplete';
import { Field } from '@briar-ui/react/field';

const subjects = ['Deltas', 'Deserts', 'Dunes', 'Estuaries', 'Glaciers', 'Rivers'];

export default function AutocompleteDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <img src="/earth-studies/dunes-thumb.webp" alt="" width={100} height={64} />
      <Field.Root>
        <Field.Label>What is in the picture?</Field.Label>
        <Autocomplete.Root items={subjects}>
          <Autocomplete.InputGroup>
            <Autocomplete.Input placeholder="Start typing" />
            <Autocomplete.Clear />
          </Autocomplete.InputGroup>
          <Autocomplete.Portal>
            <Autocomplete.Positioner>
              <Autocomplete.Popup>
                <Autocomplete.Empty>Not in the index yet.</Autocomplete.Empty>
                <Autocomplete.List aria-label="Subjects">
                  {(subject: string) => (
                    <Autocomplete.Item key={subject} value={subject}>
                      {subject}
                    </Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Positioner>
          </Autocomplete.Portal>
        </Autocomplete.Root>
        <Field.Description>Readers will find it in the index.</Field.Description>
      </Field.Root>
    </div>
  );
}

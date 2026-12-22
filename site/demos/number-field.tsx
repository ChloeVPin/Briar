'use client';

import { Field } from '@briar-ui/react/field';
import { NumberField } from '@briar-ui/react/number-field';

const run = [
  { label: 'Copies', value: 3000, step: 100, note: 'By the hundred.' },
  { label: 'Pages', value: 64, step: 4, note: 'In sheets of four.' },
];

export default function NumberFieldDemo() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      {run.map(({ label, value, step, note }) => (
        <Field.Root key={label}>
          <Field.Label>{label}</Field.Label>
          <NumberField.Root defaultValue={value} min={step} step={step}>
            <NumberField.Group>
              <NumberField.Decrement />
              <NumberField.Input />
              <NumberField.Increment />
            </NumberField.Group>
          </NumberField.Root>
          <Field.Description>{note}</Field.Description>
        </Field.Root>
      ))}
    </div>
  );
}

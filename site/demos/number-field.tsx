'use client';

import { NumberField } from '@briar-ui/react/number-field';
import { Field } from '@briar-ui/react/field';

export default function NumberFieldDemo() {
  return (
    <Field.Root>
      <Field.Label>Seats</Field.Label>
      <NumberField.Root defaultValue={4} min={1} max={99}>
        <NumberField.Group>
          <NumberField.Decrement />
          <NumberField.Input />
          <NumberField.Increment />
        </NumberField.Group>
      </NumberField.Root>
    </Field.Root>
  );
}

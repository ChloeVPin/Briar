'use client';

import { Field } from '@briar-ui/react/field';
import { Fieldset } from '@briar-ui/react/fieldset';

const paper = { Width: '170 mm', Height: '240 mm', Weight: '90 gsm', Coating: 'None' };

export default function FieldsetDemo() {
  return (
    <Fieldset.Root style={{ width: 'min(18rem, 100%)' }}>
      <Fieldset.Legend>Paper</Fieldset.Legend>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {Object.entries(paper).map(([name, value]) => (
          <Field.Root key={name}>
            <Field.Label>{name}</Field.Label>
            <Field.Control defaultValue={value} style={{ width: '100%' }} />
          </Field.Root>
        ))}
      </div>
    </Fieldset.Root>
  );
}

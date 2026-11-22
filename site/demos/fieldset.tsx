'use client';

import { Fieldset } from '@briar-ui/react/fieldset';
import { Field } from '@briar-ui/react/field';

export default function FieldsetDemo() {
  return (
    <Fieldset.Root style={{ inlineSize: '16rem' }}>
      <Fieldset.Legend>Billing address</Fieldset.Legend>
      <Field.Root style={{ inlineSize: '100%' }}>
        <Field.Label>Street</Field.Label>
        <Field.Control placeholder="12 Briar Lane" style={{ inlineSize: '100%' }} />
      </Field.Root>
      <Field.Root style={{ inlineSize: '100%' }}>
        <Field.Label>City</Field.Label>
        <Field.Control placeholder="Bristol" style={{ inlineSize: '100%' }} />
      </Field.Root>
    </Fieldset.Root>
  );
}

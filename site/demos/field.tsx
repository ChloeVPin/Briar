'use client';

import { Field } from '@briar-ui/react/field';

export default function FieldDemo() {
  return (
    <div style={{ display: 'grid', gap: 16, width: 'min(16rem, 100%)' }}>
      <Field.Root validationMode="onBlur">
        <Field.Label>Title</Field.Label>
        <Field.Control required defaultValue="Field notes" style={{ width: '100%' }} />
        <Field.Description>Printed on the cover.</Field.Description>
        <Field.Error match="valueMissing">A magazine needs a title.</Field.Error>
      </Field.Root>
      <Field.Root>
        <Field.Label>Strapline</Field.Label>
        <Field.Control placeholder="Optional" style={{ width: '100%' }} />
        <Field.Description>Printed under the title, in small type.</Field.Description>
      </Field.Root>
    </div>
  );
}

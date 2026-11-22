'use client';

import { Field } from '@briar-ui/react/field';

export default function FieldDemo() {
  return (
    <Field.Root style={{ inlineSize: '16rem' }}>
      <Field.Label>Project name</Field.Label>
      <Field.Control required placeholder="Untitled project" style={{ inlineSize: '100%' }} />
      <Field.Description>Shown in the sidebar.</Field.Description>
      <Field.Error match="valueMissing">Give the project a name.</Field.Error>
    </Field.Root>
  );
}

'use client';

import { useState } from 'react';
import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { Form } from '@briar-ui/react/form';

const check = (pages: unknown) =>
  Number(pages) % 4 ? 'Use a multiple of four.' : null;

export default function FormDemo() {
  const [sent, setSent] = useState(false);

  return (
    <Form
      onFormSubmit={() => setSent(true)}
      style={{ display: 'grid', width: 'min(18rem, 100%)' }}
    >
      <Field.Root name="issue">
        <Field.Label>Issue</Field.Label>
        <Field.Control required defaultValue="Autumn" style={{ width: '100%' }} />
        <Field.Error match="valueMissing">Say which issue it is.</Field.Error>
      </Field.Root>
      <Field.Root name="pages" validate={check}>
        <Field.Label>Pages</Field.Label>
        <Field.Control defaultValue="62" style={{ width: '100%' }} />
        <Field.Error />
      </Field.Root>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button type="submit" variant="primary">
          Send to print
        </Button>
        <span role="status">{sent && 'Copies arrive on Friday.'}</span>
      </div>
    </Form>
  );
}

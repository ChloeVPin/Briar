'use client';

import { Form } from '@briar-ui/react/form';
import { Field } from '@briar-ui/react/field';
import { Button } from '@briar-ui/react/button';

export default function FormDemo() {
  return (
    <Form style={{ inlineSize: '16rem' }} onFormSubmit={() => {}}>
      <Field.Root name="email" style={{ inlineSize: '100%' }}>
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" required placeholder="you@example.com" style={{ inlineSize: '100%' }} />
        <Field.Error match="valueMissing">Enter your email address.</Field.Error>
        <Field.Error match="typeMismatch">That is not a full address.</Field.Error>
      </Field.Root>
      <Button type="submit" variant="primary">
        Subscribe
      </Button>
    </Form>
  );
}

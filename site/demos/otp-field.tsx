'use client';

import { Button } from '@briar-ui/react/button';
import { Field } from '@briar-ui/react/field';
import { OTPField } from '@briar-ui/react/otp-field';

export default function OTPFieldDemo() {
  return (
    <Field.Root>
      <Field.Label>Code from your email</Field.Label>
      <OTPField.Root length={6}>
        <OTPField.Input />
        <OTPField.Input aria-label="Character 2 of 6" />
        <OTPField.Input aria-label="Character 3 of 6" />
        <OTPField.Separator />
        <OTPField.Input aria-label="Character 4 of 6" />
        <OTPField.Input aria-label="Character 5 of 6" />
        <OTPField.Input aria-label="Character 6 of 6" />
      </OTPField.Root>
      <Field.Description>Sent to ada@example.com a minute ago.</Field.Description>
      <Button style={{ marginTop: 8 }}>Send another</Button>
    </Field.Root>
  );
}

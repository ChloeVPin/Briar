'use client';

import { OTPField } from '@briar-ui/react/otp-field';

export default function OTPFieldDemo() {
  return (
    <OTPField.Root length={6} aria-label="Verification code">
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Separator />
      <OTPField.Input />
      <OTPField.Input />
      <OTPField.Input />
    </OTPField.Root>
  );
}

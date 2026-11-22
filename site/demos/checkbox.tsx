'use client';

import { Checkbox } from '@briar-ui/react/checkbox';

export default function CheckboxDemo() {
  return (
    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', maxInlineSize: '15rem' }}>
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator />
      </Checkbox.Root>
      Email me when someone replies to a thread I started
    </label>
  );
}

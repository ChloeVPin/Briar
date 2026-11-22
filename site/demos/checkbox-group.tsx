'use client';

import { CheckboxGroup } from '@briar-ui/react/checkbox-group';
import { Checkbox } from '@briar-ui/react/checkbox';

const channels = [
  { value: 'email', label: 'Email' },
  { value: 'push', label: 'Push notifications' },
  { value: 'digest', label: 'Weekly digest' },
];

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup defaultValue={['email']} aria-label="Notify me by">
      {channels.map((channel) => (
        <label key={channel.value} style={{ display: 'flex', gap: '0.5rem', fontSize: 'var(--briar-font)', lineHeight: '1.1875rem' }}>
          <Checkbox.Root value={channel.value}>
            <Checkbox.Indicator />
          </Checkbox.Root>
          {channel.label}
        </label>
      ))}
    </CheckboxGroup>
  );
}

'use client';

import { Switch } from '@briar-ui/react/switch';

export default function SwitchDemo() {
  return (
    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
      <Switch.Root defaultChecked>
        <Switch.Thumb />
      </Switch.Root>
      Notifications
    </label>
  );
}

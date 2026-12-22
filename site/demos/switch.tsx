'use client';

import { Separator } from '@briar-ui/react/separator';
import { Switch } from '@briar-ui/react/switch';

export default function SwitchDemo() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(18rem, 100%)' }}>
      <label style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>
          <strong>New issues</strong>
          <br />
          An email when one is printed
        </span>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </label>
      <Separator />
      <label style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>
          <strong>Letters</strong>
          <br />
          An email when a reader writes
        </span>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
      </label>
    </div>
  );
}

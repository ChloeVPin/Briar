'use client';

import { Checkbox } from '@briar-ui/react/checkbox';

export default function CheckboxDemo() {
  return (
    <div style={{ display: 'grid', gap: 16, width: 'min(18rem, 100%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <img src="/earth-studies/delta-thumb.webp" alt="" width={100} height={64} />
        <div>
          <strong>Spring</strong>
          <div>One copy, posted on Friday</div>
        </div>
      </div>
      <label style={{ display: 'flex', gap: 8 }}>
        <Checkbox.Root defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
        This is a gift. Put a card in the envelope and leave out the receipt.
      </label>
    </div>
  );
}

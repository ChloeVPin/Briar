'use client';

import { Separator } from '@briar-ui/react/separator';

export default function SeparatorDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', blockSize: '1.25rem' }}>
      <span>Edit</span>
      <Separator orientation="vertical" />
      <span>View</span>
      <Separator orientation="vertical" />
      <span>History</span>
    </div>
  );
}

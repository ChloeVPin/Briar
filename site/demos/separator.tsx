'use client';

import { Separator } from '@briar-ui/react/separator';

export default function SeparatorDemo() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div>
        <strong>Spring</strong>
        <div>Rivers, seen from orbit</div>
      </div>
      <Separator />
      <div style={{ display: 'flex', gap: 12 }}>
        <span>64 pages</span>
        <Separator orientation="vertical" />
        <span>170 × 240 mm</span>
        <Separator orientation="vertical" />
        <span>3,000 copies</span>
      </div>
    </div>
  );
}

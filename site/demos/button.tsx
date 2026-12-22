'use client';

import { Button } from '@briar-ui/react/button';
import { PlusIcon } from '@briar-ui/react/icons';

export default function ButtonDemo() {
  return (
    <div style={{ display: 'grid', gap: 24, width: 'min(22rem, 100%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <strong>Summer</strong>
          <div>64 pages, not yet printed</div>
        </div>
        <Button>
          <PlusIcon />
          Add pages
        </Button>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="danger">Delete</Button>
        <Button variant="ghost" style={{ marginInlineStart: 'auto' }}>
          Cancel
        </Button>
        <Button variant="primary">Publish</Button>
      </div>
    </div>
  );
}

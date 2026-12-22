'use client';

import { Collapsible } from '@briar-ui/react/collapsible';

const contents = [
  { title: 'Letters', page: 4 },
  { title: 'Dry stone walls', page: 12 },
  { title: 'Above the tree line', page: 28 },
  { title: 'Index', page: 62 },
];

export default function CollapsibleDemo() {
  return (
    <div style={{ display: 'grid', gap: 12, width: 'min(18rem, 100%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <img src="/earth-studies/delta-thumb.webp" alt="" width={125} height={80} />
        <div>
          <strong>Spring</strong>
          <div>Rivers, 64 pages</div>
        </div>
      </div>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>In this issue</Collapsible.Trigger>
        <Collapsible.Panel>
          {contents.map(({ title, page }) => (
            <div key={title} style={{ display: 'flex' }}>
              <span style={{ flex: 1 }}>{title}</span>
              {page}
            </div>
          ))}
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}

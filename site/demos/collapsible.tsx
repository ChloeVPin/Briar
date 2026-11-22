'use client';

import { Collapsible } from '@briar-ui/react/collapsible';

export default function CollapsibleDemo() {
  return (
    <Collapsible.Root style={{ inlineSize: '16rem' }}>
      <Collapsible.Trigger>Recovery codes</Collapsible.Trigger>
      <Collapsible.Panel>
        <div style={{ fontVariantNumeric: 'tabular-nums', paddingBlockEnd: '0.25rem' }}>
          4821 9930
          <br />
          7715 0264
          <br />
          3098 5512
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

'use client';

import { useState } from 'react';
import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';

const views = {
  Cover: ['delta'],
  Spread: ['delta', 'dunes'],
  Pages: ['delta', 'dunes', 'fans'],
};

export default function ToggleGroupDemo() {
  const [view, setView] = useState<(keyof typeof views)[]>(['Spread']);

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
      <ToggleGroup
        aria-label="View"
        value={view}
        onValueChange={(next) => next.length && setView(next)}
      >
        <Toggle value="Cover">Cover</Toggle>
        <Toggle value="Spread">Spread</Toggle>
        <Toggle value="Pages">Pages</Toggle>
      </ToggleGroup>
      <div style={{ display: 'flex', gap: 2 }}>
        {views[view[0]].map((name) => (
          <img
            key={name}
            src={`/earth-studies/${name}-thumb.webp`}
            alt=""
            width={93}
            height={60}
          />
        ))}
      </div>
    </div>
  );
}

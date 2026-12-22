'use client';

import { Meter } from '@briar-ui/react/meter';

const issues = [
  { name: 'Winter', sold: 91 },
  { name: 'Spring', sold: 61 },
  { name: 'Summer', sold: 22 },
];

export default function MeterDemo() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <strong>Copies sold</strong>
      {issues.map(({ name, sold }) => (
        <Meter.Root key={name} value={sold}>
          <Meter.Label>{name}</Meter.Label>
          <Meter.Value />
          <Meter.Track>
            <Meter.Indicator />
          </Meter.Track>
        </Meter.Root>
      ))}
    </div>
  );
}

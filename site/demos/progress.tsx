'use client';

import { Progress } from '@briar-ui/react/progress';

export default function ProgressDemo() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <strong>Autumn, on its way to the printer</strong>
      <Progress.Root value={41} max={64}>
        <Progress.Label>Sending pages</Progress.Label>
        <Progress.Value>{(_, page) => `${page} of 64`}</Progress.Value>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Progress.Root value={null}>
        <Progress.Label>Checking colours</Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </div>
  );
}

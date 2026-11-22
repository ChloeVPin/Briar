'use client';

import { Toggle } from '@briar-ui/react/toggle';
import { ToggleGroup } from '@briar-ui/react/toggle-group';

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup defaultValue={['week']} aria-label="Range">
      <Toggle value="day">Day</Toggle>
      <Toggle value="week">Week</Toggle>
      <Toggle value="month">Month</Toggle>
    </ToggleGroup>
  );
}

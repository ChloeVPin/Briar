'use client';

import { Radio } from '@briar-ui/react/radio';
import { RadioGroup } from '@briar-ui/react/radio-group';

const options = ['Private', 'Team', 'Public'];

export default function RadioDemo() {
  return (
    <RadioGroup defaultValue="Team" aria-label="Visibility">
      {options.map((option) => (
        <label key={option} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
          <Radio.Root value={option}>
            <Radio.Indicator />
          </Radio.Root>
          {option}
        </label>
      ))}
    </RadioGroup>
  );
}

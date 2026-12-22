'use client';

import { Checkbox } from '@briar-ui/react/checkbox';
import { CheckboxGroup } from '@briar-ui/react/checkbox-group';

const issues = [
  { name: 'Spring', subject: 'Rivers' },
  { name: 'Summer', subject: 'High ground' },
  { name: 'Autumn', subject: 'Woodland' },
  { name: 'Winter', subject: 'The coast' },
];

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup
      aria-label="Issues to send"
      allValues={issues.map((issue) => issue.name)}
      defaultValue={['Spring', 'Summer']}
      style={{ alignItems: 'stretch', width: '14rem' }}
    >
      <label style={{ display: 'flex', gap: 8 }}>
        <Checkbox.Root parent>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <strong>The whole year</strong>
      </label>
      {issues.map(({ name, subject }) => (
        <label key={name} style={{ display: 'flex', gap: 8, marginInlineStart: 24 }}>
          <Checkbox.Root value={name}>
            <Checkbox.Indicator />
          </Checkbox.Root>
          {name}
          <span style={{ marginInlineStart: 'auto' }}>{subject}</span>
        </label>
      ))}
    </CheckboxGroup>
  );
}

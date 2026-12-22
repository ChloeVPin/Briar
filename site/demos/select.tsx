'use client';

import { Select } from '@briar-ui/react/select';

const settings = {
  Published: ['Quarterly', 'Monthly', 'Yearly'],
  Paper: ['Uncoated', 'Silk', 'Gloss'],
  Binding: ['Sewn', 'Glued', 'Stapled'],
};

export default function SelectDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '6rem 10rem', gap: 12 }}>
      {Object.entries(settings).map(([setting, options]) => (
        <Select.Root key={setting} defaultValue={options[0]}>
          <Select.Label style={{ alignSelf: 'center' }}>{setting}</Select.Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup aria-label={setting}>
                {options.map((option) => (
                  <Select.Item key={option} value={option}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{option}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))}
    </div>
  );
}

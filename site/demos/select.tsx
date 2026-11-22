'use client';

import { Select } from '@briar-ui/react/select';

const sizes = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

export default function SelectDemo() {
  return (
    <Select.Root items={sizes} defaultValue="medium">
      <Select.Trigger aria-label="Size">
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            {sizes.map((size) => (
              <Select.Item key={size.value} value={size.value}>
                <Select.ItemIndicator />
                <Select.ItemText>{size.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

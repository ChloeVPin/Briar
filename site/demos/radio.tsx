'use client';

import { Fieldset } from '@briar-ui/react/fieldset';
import { Radio } from '@briar-ui/react/radio';
import { RadioGroup } from '@briar-ui/react/radio-group';

const papers = [
  { name: 'Uncoated', note: 'Soft, and takes a pencil' },
  { name: 'Silk', note: 'Smooth, with a slight sheen' },
  { name: 'Gloss', note: 'Bright, and shows every thumb' },
];

export default function RadioDemo() {
  return (
    <Fieldset.Root render={<RadioGroup defaultValue="Uncoated" />}>
      <Fieldset.Legend>Paper</Fieldset.Legend>
      {papers.map(({ name, note }) => (
        <label key={name} style={{ display: 'flex', gap: 8 }}>
          <Radio.Root value={name}>
            <Radio.Indicator />
          </Radio.Root>
          <span>
            <strong>{name}</strong>
            <br />
            {note}
          </span>
        </label>
      ))}
    </Fieldset.Root>
  );
}

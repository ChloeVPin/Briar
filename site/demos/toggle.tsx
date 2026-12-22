'use client';

import { Toggle } from '@briar-ui/react/toggle';

const topics = ['Rivers', 'Birds', 'Maps', 'Moss', 'Walks', 'Food', 'Letters', 'Stars'];

export default function ToggleDemo() {
  return (
    <div style={{ width: 'min(18rem, 100%)' }}>
      <strong>What do you like to read about?</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        {topics.map((topic) => (
          <Toggle key={topic} defaultPressed={topic === 'Rivers' || topic === 'Food'}>
            {topic}
          </Toggle>
        ))}
      </div>
    </div>
  );
}

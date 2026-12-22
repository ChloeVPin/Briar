'use client';

import { ScrollArea } from '@briar-ui/react/scroll-area';

const index = [
  'Heather, 28',
  'Hedgehogs, 14',
  'Lapwing, 31',
  'Larch, 30',
  'Lichen, 14–17',
  'Limestone, 13, 22',
  'Merlin, 31, 50',
  'Moss, 16, 26',
  'Oxbow lakes, 22',
];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea.Root
      style={{
        width: '14rem',
        height: '8.75rem',
        border: '1px solid var(--briar-edge)',
        borderRadius: 'var(--briar-radius)',
      }}
    >
      <ScrollArea.Viewport role="region" aria-label="Index">
        <ScrollArea.Content style={{ padding: '8px 12px', lineHeight: '24px' }}>
          {index.map((entry) => (
            <div key={entry}>{entry}</div>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

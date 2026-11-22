'use client';

import { ScrollArea } from '@briar-ui/react/scroll-area';

const lines = [
  'Light comes from straight above the screen.',
  'A raised part says press me.',
  'A recessed part says fill me.',
  'A floating part says I am temporary.',
  'Everything else is the page.',
  'State is a change of posture.',
  'Nothing shifts when you point at it.',
  'What is used constantly appears at once.',
  'What interrupts may make an entrance.',
  'Leave faster than you came.',
];

export default function ScrollAreaDemo() {
  return (
    <ScrollArea.Root
      style={{
        inlineSize: '16rem',
        blockSize: '8rem',
        border: '1px solid var(--briar-edge)',
        borderRadius: 'var(--briar-radius)',
      }}
    >
      <ScrollArea.Viewport>
        <ScrollArea.Content
          style={{ padding: '0.5rem 0.75rem', fontSize: 'var(--briar-font)', lineHeight: '1.5rem' }}
        >
          {lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
